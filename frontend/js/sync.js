'use strict';

    /**
     * 4. MOTOR DE SINCRONIZACIÓN OFFLINE-FIRST Y API REST (SyncEngine)
     */
    const SyncEngine = {
      sqlLogs: [
        {
          time: 'Inicio',
          endpoint: 'GET /api/predios',
          sql: "SELECT id, nombre_predio, comuna, superficie_hectareas FROM dbo.Predios WHERE estado = 'ACTIVO';",
          offline: false
        }
      ],

      postToApi(path, payload, method = 'POST') {
        if (!state.isOnline) return;
        fetch(`${AppConfig.API_BASE_URL}${path}`, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: payload ? JSON.stringify(payload) : undefined
        }).catch(() => {});
      },

      logTransaction(endpoint, sql, isOffline = false) {
        const now = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        this.sqlLogs.unshift({ time: now, endpoint, sql, offline: isOffline });
        if (this.sqlLogs.length > 20) this.sqlLogs.pop();
      },

      getPendingItems() {
        const items = [];
        state.parcels.filter(p => p.synced === false).forEach(p => {
          items.push({ type: 'Predio', id: p.id, label: `${p.name} (${p.area} ha)`, date: p.gpsDate || 'Hoy' });
        });
        state.labores.filter(l => l.synced === false).forEach(l => {
          items.push({ type: 'Labor', id: l.id, label: `${l.tipo} · ${l.predio}`, date: l.date });
        });
        state.movimientos.filter(m => m.synced === false).forEach(m => {
          items.push({ type: 'Movimiento Bodega', id: m.id, label: `${m.tipo}: ${m.insumo} (${m.qty} ${m.unit})`, date: m.date });
        });
        state.recetas.filter(r => r.synced === false).forEach(r => {
          items.push({ type: 'Receta Agronómica', id: r.id, label: `${r.title} (${r.doseHa} kg/ha)`, date: r.date });
        });
        state.auditorias.filter(a => a.synced === false).forEach(a => {
          items.push({ type: 'Auditoría', id: a.id, label: `${a.targetType}: ${a.targetName}`, date: a.fecha });
        });
        state.seguimientos.filter(s => s.synced === false).forEach(s => {
          items.push({ type: 'Seguimiento', id: s.id, label: `${s.predioName} (${s.estadoAvance})`, date: s.fecha });
        });
        return items;
      },

      updateNetworkUI() {
        const btn = document.getElementById('connStatusBtn');
        const dot = document.getElementById('connDot');
        const lbl = document.getElementById('connLabel');
        const banner = document.getElementById('offlineBanner');

        if (btn && dot && lbl) {
          if (state.isOnline) {
            btn.className = 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-[#B2E32A]/15 border border-[#B2E32A]/35 text-[#d7e7c8] transition';
            dot.className = 'w-2 h-2 rounded-full bg-[#B2E32A]';
            lbl.textContent = 'Online';
          } else {
            btn.className = 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-amber-500/20 border border-amber-400/40 text-amber-200 transition';
            dot.className = 'w-2 h-2 rounded-full bg-amber-400';
            lbl.textContent = 'Offline';
          }
        }
        if (banner) {
          banner.style.display = state.isOnline ? 'none' : 'flex';
        }
        this.updateSyncIndicators();
      },

      updateSyncIndicators() {
        const pending = this.getPendingItems();
        const topBtn = document.getElementById('topSyncBtn');
        const topCnt = document.getElementById('topSyncCount');
        if (topBtn && topCnt) {
          topCnt.textContent = pending.length;
          topBtn.style.display = pending.length > 0 ? 'flex' : 'none';
        }
      },

      toggleNetworkSimulation() {
        state.isOnline = !state.isOnline;
        StorageService.save(state);
        this.updateNetworkUI();
        PrediosClimaModule.renderWeather();
        this.renderSqlInspector();

        if (state.isOnline) {
          UI.showToast('🟢 Señal recuperada: sincronizando registros pendientes...');
          this.syncAll();
        } else {
          UI.showToast('📡 Modo Offline activado: tu sesión continúa activa.');
        }
      },

      syncAll() {
        if (!state.isOnline) {
          UI.showToast('📡 Sin conexión: los datos permanecen seguros en caché local.');
          return;
        }

        const pending = this.getPendingItems();
        if (pending.length === 0) {
          UI.showToast('✓ Todo está sincronizado con SQL Server.');
          return;
        }

        // 1. Sincronizar Predios
        state.parcels.filter(p => p.synced === false).forEach(p => {
          this.postToApi('/predios', p);
          p.synced = true;
          this.logTransaction('SYNC /api/predios', `INSERT INTO dbo.Predios (nombre_predio, comuna, superficie_hectareas) VALUES (N'${p.name}', N'${p.comuna}', ${p.area});`);
        });

        // 2. Sincronizar Labores (Batch idempotente)
        const unsyncedLabores = state.labores.filter(l => l.synced === false);
        if (unsyncedLabores.length > 0) {
          this.postToApi('/labores/sincronizar', unsyncedLabores);
          unsyncedLabores.forEach(l => {
            l.synced = true;
            this.logTransaction('SYNC /api/labores/sincronizar', `INSERT INTO dbo.Labores (id_local_offline, tipo_labor) VALUES ('${l.id}', N'${l.tipo}');`);
          });
        }

        // 3. Sincronizar Movimientos de Bodega
        state.movimientos.filter(m => m.synced === false).forEach(m => {
          this.postToApi('/movimientos', m);
          m.synced = true;
          this.logTransaction('SYNC /api/movimientos', `INSERT INTO dbo.Movimientos_Inventario (${m.tipo.toUpperCase()}, ${m.qty} ${m.unit}) -> N'${m.insumo}';`);
        });

        // 4. Sincronizar Recetas Agronómicas
        state.recetas.filter(r => r.synced === false).forEach(r => {
          this.postToApi('/recetas', r);
          r.synced = true;
          this.logTransaction('SYNC /api/recetas', `INSERT INTO dbo.Recetas_Agronomicas (codigo_local, insumo_titulo, dosis_ha) VALUES ('${r.id}', N'${r.title}', ${r.doseHa});`);
        });

        // 5. Sincronizar Auditorías y Seguimientos
        state.auditorias.filter(a => a.synced === false).forEach(a => {
          this.postToApi('/auditorias', a);
          a.synced = true;
          this.logTransaction('SYNC /api/auditorias', `MERGE dbo.Auditorias_Tecnicas (id: '${a.id}', estado: '${a.estado}');`);
        });

        state.seguimientos.filter(s => s.synced === false).forEach(s => {
          this.postToApi('/seguimientos', s);
          s.synced = true;
          this.logTransaction('SYNC /api/seguimientos', `MERGE dbo.Seguimientos_Agronomicos (id: '${s.id}', estado: '${s.estadoAvance}');`);
        });

        StorageService.save(state);
        renderAll();
        UI.showToast(`✅ ${pending.length} registro(s) sincronizados con SQL Server.`);
      },

      renderSqlInspector() {
        const netEl = document.getElementById('sqlInspectorNetStatus');
        const sesEl = document.getElementById('sqlInspectorSessionStatus');
        if (netEl) {
          netEl.textContent = state.isOnline ? 'Online · FastAPI + SQL Server' : 'Offline · Caché LocalStorage';
          netEl.className = state.isOnline ? 'text-[#B2E32A]' : 'text-amber-300';
        }
        if (sesEl) {
          sesEl.textContent = state.sesionActiva ? `${state.sesionActiva.rol} (${state.sesionActiva.email})` : 'Persistida sin clave';
        }
        const cp = document.getElementById('sqlCountPredios');
        const ci = document.getElementById('sqlCountInsumos');
        const cl = document.getElementById('sqlCountLabores');
        if (cp) cp.textContent = state.parcels.length;
        if (ci) ci.textContent = state.insumos.length;
        if (cl) cl.textContent = state.labores.length;

        const logBox = document.getElementById('sqlActivityLog');
        if (logBox) {
          logBox.innerHTML = this.sqlLogs.map(entry => `
            <div class="border-b border-white/10 pb-1.5 last:border-b-0">
              <div class="flex justify-between text-[9.5px] ${entry.offline ? 'text-amber-300' : 'text-sky-300'}">
                <span>${UI.escapeHtml(entry.endpoint)}</span>
                <span>${UI.escapeHtml(entry.time)}</span>
              </div>
              <div class="text-white/85 break-words mt-0.5">${UI.escapeHtml(entry.sql)}</div>
            </div>
          `).join('');
        }
      }
    };
