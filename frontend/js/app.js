'use strict';

    /**
     * 3. UTILIDADES DE INTERFAZ Y SANITIZACIÓN (UI)
     */
    const UI = {
      toastTimer: null,

      escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      },

      parseNum(rawValue, fallback = 0) {
        const parsed = parseFloat(rawValue);
        return Number.isFinite(parsed) ? parsed : fallback;
      },

      showToast(msg) {
        const el = document.getElementById('toastMsg');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('opacity-0');
        el.classList.add('opacity-100');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
          el.classList.remove('opacity-100');
          el.classList.add('opacity-0');
        }, 3200);
      },

      openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === 'modalSqlInspector') SyncEngine.renderSqlInspector();
        if (id === 'modalNuevaReceta') AgronomoModule.populateRecetaParcels();
        if (id === 'modalMovimientoBodega') BodegaModule.populateMovementSelect();
        if (id === 'modalUmbrales') {
          document.getElementById('threshFrost').value = state.thresholds.frost;
          document.getElementById('threshHeat').value = state.thresholds.heat;
          document.getElementById('threshRain').value = state.thresholds.rain;
          document.getElementById('threshWind').value = state.thresholds.wind;
        }
        el.classList.remove('hidden');
        el.classList.add('flex');
      },

      closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('hidden');
        el.classList.remove('flex');
      },

      updatePillGroup(selector, attrName, activeVal, activeClass, inactiveClass) {
        document.querySelectorAll(selector).forEach(btn => {
          const isMatch = btn.getAttribute(attrName) === activeVal;
          btn.className = isMatch ? activeClass : inactiveClass;
        });
      },

      buildLogoSvg(uidPrefix) {
        return `
          <svg style="display:none;" viewBox="0 0 200 200" class="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="skyLogo_${uidPrefix}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#c9e8f5"/>
                <stop offset="65%" stop-color="#eaf6fb"/>
                <stop offset="100%" stop-color="#ffffff"/>
              </linearGradient>
              <clipPath id="circleClip_${uidPrefix}">
                <circle cx="100" cy="100" r="88"/>
              </clipPath>
            </defs>
            <rect width="200" height="200" fill="#050806"/>
            <circle cx="100" cy="100" r="91" fill="#163c24" stroke="#689a38" stroke-width="5"/>
            <g clip-path="url(#circleClip_${uidPrefix})">
              <rect x="10" y="10" width="180" height="125" fill="url(#skyLogo_${uidPrefix})"/>
              <polygon points="10,115 48,74 88,115" fill="#92b5c9"/>
              <polygon points="38,85 48,74 58,85 52,88 48,83 44,88" fill="#ffffff"/>
              <polygon points="118,115 154,84 190,115" fill="#9ebdcf"/>
              <path d="M 10 112 Q 55 108 100 116 L 100 145 L 10 145 Z" fill="#f2b638"/>
              <path d="M 100 116 Q 148 110 190 114 L 190 145 L 100 145 Z" fill="#f2b638"/>
              <rect x="96" y="34" width="4" height="90" fill="#2b5a34"/>
              <rect x="100" y="34" width="4" height="90" fill="#153922"/>
              <g fill="none" stroke-width="5.5" stroke-linecap="round">
                <path d="M 98 40 Q 76 24 66 36 M 98 48 Q 68 30 56 44 M 98 56 Q 64 42 52 56" stroke="#2b5a34"/>
                <path d="M 102 40 Q 124 24 134 36 M 102 48 Q 132 30 144 44 M 102 56 Q 136 42 148 56" stroke="#153922"/>
              </g>
              <path d="M 48 92 H 74 V 107 H 48 Z" fill="#599838" stroke="#153922" stroke-width="3"/>
              <rect x="65" y="77" width="18" height="16" rx="2.5" fill="#f7c844" stroke="#153922" stroke-width="3"/>
              <circle cx="52" cy="111" r="7" fill="#153922"/>
              <circle cx="78" cy="108" r="11" fill="#153922"/>
              <rect x="115" y="79" width="16" height="14" rx="2" fill="#e6f5fb" stroke="#153922" stroke-width="3"/>
              <path d="M 115 93 H 148 V 107 H 115 Z" fill="#1a4e36"/>
              <path d="M 136 74 A 12 12 0 0 1 148 86 M 136 65 A 21 21 0 0 1 157 86" fill="none" stroke="#36a6d1" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M 14 142 Q 52 112 100 112 L 100 155 L 14 155 Z" fill="#63963c"/>
              <path d="M 100 112 Q 148 112 186 142 L 186 155 L 100 155 Z" fill="#123420"/>
              <circle cx="115" cy="109" r="9" fill="#123420" stroke="#4cc0e8" stroke-width="3.5"/>
              <circle cx="144" cy="111" r="6" fill="#123420" stroke="#4cc0e8" stroke-width="3"/>
              <path d="M 130 130 H 160 M 126 138 H 152" fill="none" stroke="#4cc0e8" stroke-width="3.5" stroke-linecap="round"/>
              <path d="M 28 162 Q 100 198 172 162 L 152 186 L 48 186 Z" fill="#63963c"/>
            </g>
            <rect x="18" y="138" width="164" height="27" rx="10" fill="#133821"/>
            <text x="100" y="156.5" text-anchor="middle" font-family="Inter, sans-serif" font-size="16.5" font-weight="800" fill="#ffffff">
              Araucanía<tspan fill="#7cb942">AGR</tspan>
            </text>
          </svg>
        `;
      },

      hydrateBrandLogos() {
        document.querySelectorAll('[data-brand-logo]').forEach((container, index) => {
          const uid = `${container.getAttribute('data-brand-logo')}_${index}`;
          container.innerHTML = `
            <img src="img/logo.png" alt="Logo Oficial AraucaníaAGR" class="w-full h-full object-contain"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            ${this.buildLogoSvg(uid)}
          `;
        });
      }
    };

    /**
     * 5. MÓDULO DE AUTENTICACIÓN Y NAVEGACIÓN POR ROL (AuthModule)
     */
    const AuthModule = {
      goToLogin() {
        document.getElementById('welcomeScreen').classList.add('hidden-screen');
        document.getElementById('loginScreen').classList.remove('hidden-screen');
        this.selectLoginRole(state.selectedLoginRole || 'AGRICULTOR');
      },

      backToWelcome() {
        document.getElementById('mainAppShell').style.display = 'none';
        document.getElementById('loginScreen').classList.add('hidden-screen');
        document.getElementById('welcomeScreen').classList.remove('hidden-screen');
      },

      selectLoginRole(role) {
        state.selectedLoginRole = role;
        const isAgro = role === 'AGRONOMO';

        const cardAgri = document.getElementById('roleCardAgricultor');
        const cardAgro = document.getElementById('roleCardAgronomo');
        const chkAgri = document.getElementById('checkRoleAgricultor');
        const chkAgro = document.getElementById('checkRoleAgronomo');
        const emailInput = document.getElementById('loginEmailInput');
        const submitLabel = document.getElementById('loginSubmitLabel');

        if (cardAgri && cardAgro) {
          cardAgri.className = !isAgro
            ? 'w-full rounded-2xl p-3.5 border transition text-left bg-[#B2E32A]/15 border-[#B2E32A] shadow-lg'
            : 'w-full rounded-2xl p-3.5 border transition text-left bg-white/5 border-white/15 hover:bg-white/10';
          cardAgro.className = isAgro
            ? 'w-full rounded-2xl p-3.5 border transition text-left bg-[#B2E32A]/15 border-[#B2E32A] shadow-lg'
            : 'w-full rounded-2xl p-3.5 border transition text-left bg-white/5 border-white/15 hover:bg-white/10';
        }
        if (chkAgri && chkAgro) {
          chkAgri.className = !isAgro
            ? 'w-5 h-5 rounded-full bg-[#B2E32A] text-[#0d1f12] text-xs font-extrabold flex items-center justify-center'
            : 'w-5 h-5 rounded-full border border-white/30 text-transparent text-xs font-extrabold flex items-center justify-center';
          chkAgro.className = isAgro
            ? 'w-5 h-5 rounded-full bg-[#B2E32A] text-[#0d1f12] text-xs font-extrabold flex items-center justify-center'
            : 'w-5 h-5 rounded-full border border-white/30 text-transparent text-xs font-extrabold flex items-center justify-center';
        }
        if (emailInput) {
          emailInput.value = isAgro ? state.agronomo.email : state.productor.email;
        }
        if (submitLabel) {
          submitLabel.textContent = isAgro ? 'Ingresar como Agrónomo' : 'Ingresar como Agricultor';
        }
        StorageService.save(state);
      },

      login(e) {
        if (e) e.preventDefault();
        const role = state.selectedLoginRole || 'AGRICULTOR';
        const emailVal = (document.getElementById('loginEmailInput')?.value || '').trim();

        state.rolActivo = role;
        if (role === 'AGRONOMO' && emailVal) state.agronomo.email = emailVal;
        if (role !== 'AGRONOMO' && emailVal) state.productor.email = emailVal;

        // Cumplimiento Ley N° 19.628: sesión local sin contraseñas en texto plano
        const sesionSegura = {
          rol: role,
          nombre: role === 'AGRONOMO' ? state.agronomo.name : state.productor.name,
          email: emailVal || (role === 'AGRONOMO' ? state.agronomo.email : state.productor.email),
          ultimaValidacion: new Date().toISOString()
        };
        state.sesionActiva = sesionSegura;
        try {
          localStorage.setItem(AppConfig.SESSION_KEY, JSON.stringify(sesionSegura));
        } catch (err) {}

        StorageService.save(state);
        document.getElementById('welcomeScreen').classList.add('hidden-screen');
        document.getElementById('loginScreen').classList.add('hidden-screen');
        document.getElementById('mainAppShell').style.display = 'block';

        this.applyRoleUI(role);
        renderAll();
        UI.showToast(`Bienvenido/a, ${sesionSegura.nombre}`);
      },

      logout() {
        state.sesionActiva = null;
        try {
          localStorage.removeItem(AppConfig.SESSION_KEY);
        } catch (err) {}
        StorageService.save(state);
        document.getElementById('mainAppShell').style.display = 'none';
        document.getElementById('loginScreen').classList.remove('hidden-screen');
        UI.showToast('Sesión cerrada correctamente.');
      },

      applyRoleUI(role) {
        const isAgro = role === 'AGRONOMO';
        const badge = document.getElementById('headerRoleBadge');
        const subtitle = document.getElementById('headerUserSubtitle');
        if (badge) badge.textContent = isAgro ? 'Agrónomo' : 'Agricultor';
        if (subtitle) {
          subtitle.textContent = isAgro
            ? `${state.agronomo.name} · Técnico`
            : `${state.productor.name} · Productor`;
        }

        const navItems = isAgro
          ? [
              { id: 'agronomo', icon: '👨‍🌾', label: 'Técnico' },
              { id: 'predio', icon: '🏡', label: 'Predio' },
              { id: 'bitacora', icon: '📝', label: 'Bitácora' },
              { id: 'bodega', icon: '📦', label: 'Bodega' },
              { id: 'dosis', icon: '🧪', label: 'Dosis NPK' }
            ]
          : [
              { id: 'predio', icon: '🏡', label: 'Predio' },
              { id: 'bitacora', icon: '📝', label: 'Bitácora' },
              { id: 'bodega', icon: '📦', label: 'Bodega' },
              { id: 'dosis', icon: '🧪', label: 'Dosis NPK' }
            ];

        const navEl = document.getElementById('bottomNav');
        if (navEl) {
          navEl.style.gridTemplateColumns = `repeat(${navItems.length}, minmax(0, 1fr))`;
          navEl.innerHTML = navItems.map(item => `
            <button type="button" onclick="AuthModule.switchTab('${item.id}')" data-nav-tab="${item.id}"
                    class="flex flex-col items-center justify-center gap-0.5 py-1 text-white/65 hover:text-white transition">
              <span class="text-lg leading-none">${item.icon}</span>
              <span class="text-[10.5px] font-bold tracking-tight">${item.label}</span>
            </button>
          `).join('');
        }

        this.switchTab(isAgro ? 'agronomo' : 'predio');
      },

      switchTab(tabId) {
        state.activeTab = tabId;
        document.querySelectorAll('.tab-view').forEach(view => {
          view.classList.toggle('active', view.id === `view-${tabId}`);
        });
        document.querySelectorAll('[data-nav-tab]').forEach(btn => {
          const isCurrent = btn.getAttribute('data-nav-tab') === tabId;
          btn.className = isCurrent
            ? 'flex flex-col items-center justify-center gap-0.5 py-1 text-[#B2E32A] transition'
            : 'flex flex-col items-center justify-center gap-0.5 py-1 text-white/65 hover:text-white transition';
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    /**
     * 6. MÓDULO DE PREDIOS, GPS Y CLIMA (PrediosClimaModule)
     */
    const PrediosClimaModule = {
      currentFormGps: null,
      isForecastOpen: false,
      currentViewedParcelId: null,
      parcelIdToDelete: null,

      latLngToTileCoords(lat, lng, zoom) {
        const n = Math.pow(2, zoom);
        const x = Math.floor(((lng + 180) / 360) * n);
        const latRad = (lat * Math.PI) / 180;
        const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
        return { x, y };
      },

      renderGpsMarkerMap(containerId, lat, lng, zoom = 14) {
        const box = document.getElementById(containerId);
        if (!box) return;

        const tile = this.latLngToTileCoords(lat, lng, zoom);
        const tileHtml = state.isOnline
          ? `<img src="https://tile.openstreetmap.org/${zoom}/${tile.x}/${tile.y}.png" alt="Mapa cartográfico de la zona"
                  class="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity pointer-events-none"
                  onerror="this.style.display='none';">`
          : '';

        box.innerHTML = `
          ${tileHtml}
          <div class="absolute inset-0 bg-gradient-to-t from-[#0b1811]/85 via-transparent to-[#0b1811]/70 pointer-events-none"></div>
          <div class="absolute inset-0 flex flex-col justify-between p-2.5 pointer-events-none z-10">
            <div class="flex justify-between items-center text-[9.5px] font-mono text-[#d7e7c8]/90">
              <span>LAT ${lat.toFixed(5)}</span>
              <span>${state.isOnline ? 'OSM + GPS' : 'GRILLA OFFLINE'}</span>
            </div>
            <div class="flex justify-between items-center text-[9.5px] font-mono text-white/70">
              <span>WGS84 · ARAUCANÍA</span>
              <span>LNG ${lng.toFixed(5)}</span>
            </div>
          </div>
          <div class="gps-marker-halo"></div>
          <div class="gps-marker-pin text-3xl">📍</div>
        `;
      },

      toggleForecastPanel() {
        this.isForecastOpen = !this.isForecastOpen;
        const panel = document.getElementById('forecastCollapsible');
        const btn = document.getElementById('btnToggleForecast');
        const lbl = document.getElementById('btnToggleForecastLabel');
        const arrow = document.getElementById('btnToggleForecastArrow');
        if (!panel || !btn) return;

        panel.style.display = this.isForecastOpen ? 'block' : 'none';
        btn.setAttribute('aria-expanded', String(this.isForecastOpen));
        if (lbl) lbl.textContent = this.isForecastOpen ? 'Ocultar pronóstico' : 'Ver pronóstico';
        if (arrow) arrow.textContent = this.isForecastOpen ? '▲' : '▼';
      },

      renderParcels() {
        const select = document.getElementById('parcelSelect');
        const listEl = document.getElementById('farmerPrediosList');
        if (!select || !listEl) return;

        if (!state.parcels.some(p => p.id === state.activeParcelId) && state.parcels.length > 0) {
          state.activeParcelId = state.parcels[0].id;
        }

        select.innerHTML = state.parcels.map(p =>
          `<option value="${UI.escapeHtml(p.id)}" ${p.id === state.activeParcelId ? 'selected' : ''}>${UI.escapeHtml(p.name)} (${p.area} ha · ${UI.escapeHtml(p.crop)})</option>`
        ).join('');

        const active = state.parcels.find(p => p.id === state.activeParcelId) || state.parcels[0];
        if (active) {
          document.getElementById('activeParcelAreaBadge').textContent = `${active.area} ha · ${active.crop}`;
          document.getElementById('weatherLocationPill').textContent = `📍 ${active.name}`;
          const laborPredio = document.getElementById('laborPredioInput');
          if (laborPredio) laborPredio.value = active.name;
          const npkHa = document.getElementById('npkHectareas');
          if (npkHa) npkHa.value = active.area;
        }

        listEl.innerHTML = state.parcels.map(p => `
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3.5 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <strong class="text-xs font-bold text-white block">${UI.escapeHtml(p.name)}</strong>
                <span class="text-[11px] text-[#d7e7c8]">🌱 ${UI.escapeHtml(p.crop)} · 📐 ${p.area} ha · ${UI.escapeHtml(p.comuna)}</span>
              </div>
              <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full ${p.synced ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}">
                ${p.synced ? '✓ Sincronizado' : '⏳ Pendiente sync'}
              </span>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
              <span class="text-[10.5px] text-white/60">${p.lat ? `🛰️ ${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}` : 'Sin punto GPS'}</span>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="PrediosClimaModule.viewLocation('${UI.escapeHtml(p.id)}')"
                        class="text-[11px] font-bold bg-[#B2E32A]/20 hover:bg-[#B2E32A]/30 border border-[#B2E32A]/45 text-[#d7e7c8] px-3 py-1 rounded-full transition">
                  📍 Ver ubicación
                </button>
                <button type="button" onclick="PrediosClimaModule.openEditModal('${UI.escapeHtml(p.id)}')"
                        class="text-[11px] font-bold bg-white/10 hover:bg-white/15 text-white px-2.5 py-1 rounded-full transition" title="Editar predio">
                  ✏️
                </button>
              </div>
            </div>
          </div>
        `).join('');

        this.renderWeather();
      },

      handleParcelChange(id) {
        state.activeParcelId = id;
        StorageService.save(state);
        this.renderParcels();
      },

      getThreeDayForecast(w) {
        const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const mesesCortos = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const perfiles = [
          { icon: '⛅', cond: 'Parcialmente nublado', rain: Math.max(10, w.rain - 5), wind: w.wind, minOffset: -8, maxOffset: 1 },
          { icon: '☀️', cond: 'Despejado y templado', rain: 5, wind: Math.max(8, w.wind - 3), minOffset: -7, maxOffset: 3 },
          { icon: '🌧️', cond: 'Lluvias moderadas', rain: 70, wind: w.wind + 8, minOffset: -9, maxOffset: -3 }
        ];

        return perfiles.map((perfil, idx) => {
          const fecha = new Date();
          fecha.setDate(fecha.getDate() + idx + 1);
          const nombreDia = idx === 0 ? 'Mañana' : diasSemana[fecha.getDay()];
          const fechaTexto = `${fecha.getDate()} ${mesesCortos[fecha.getMonth()]}`;
          return {
            dayDate: `${nombreDia} · ${fechaTexto}`,
            icon: perfil.icon,
            cond: perfil.cond,
            rain: `${perfil.rain}%`,
            wind: `${perfil.wind} km/h`,
            min: w.temp + perfil.minOffset,
            max: w.temp + perfil.maxOffset
          };
        });
      },

      renderWeather() {
        const active = state.parcels.find(p => p.id === state.activeParcelId) || state.parcels[0];
        const comuna = active ? active.comuna : 'Temuco';
        const w = AppConfig.WEATHER_PROFILES[comuna] || AppConfig.WEATHER_PROFILES.Temuco;

        document.getElementById('wTemp').textContent = `${w.temp}°`;
        document.getElementById('wCondition').textContent = w.cond;
        document.getElementById('wBigIcon').textContent = w.icon;
        document.getElementById('wRain').textContent = `${w.rain}%`;
        document.getElementById('wHumidity').textContent = `${w.hum}%`;
        document.getElementById('wWind').textContent = `${w.wind} km/h`;
        document.getElementById('wSoil').textContent = w.soil;
        document.getElementById('lblFrostThresh').textContent = state.thresholds.frost;
        document.getElementById('wLastUpdate').textContent = state.isOnline ? 'En vivo · Ahora' : 'Caché Offline';

        const alerts = [];
        let hayCondicionDesfavorable = false;

        if (w.temp <= state.thresholds.frost) {
          hayCondicionDesfavorable = true;
          alerts.push({
            level: 'sky',
            title: `❄️ Riesgo de Heladas (${w.temp}°C)`,
            text: `Temperatura igual o menor a ${state.thresholds.frost}°C. Protege brotes sensibles y evita regar al anochecer.`
          });
        }
        if (w.temp >= state.thresholds.heat) {
          hayCondicionDesfavorable = true;
          alerts.push({
            level: 'amber',
            title: `🌡️ Altas Temperaturas (${w.temp}°C)`,
            text: `Supera los ${state.thresholds.heat}°C. Programa el riego temprano en la mañana o al atardecer.`
          });
        }
        if (w.rain >= state.thresholds.rain) {
          hayCondicionDesfavorable = true;
          alerts.push({
            level: 'amber',
            title: `🌧️ Lluvias Intensas (${w.rain}% prob.)`,
            text: 'Alta probabilidad de precipitación. Posterga fertilizaciones y aplicaciones foliares para evitar lavado de insumos.'
          });
        }
        if (w.wind >= state.thresholds.wind) {
          hayCondicionDesfavorable = true;
          alerts.push({
            level: 'amber',
            title: `💨 Vientos Fuertes (${w.wind} km/h)`,
            text: `Supera el límite de ${state.thresholds.wind} km/h. Suspende fumigaciones por riesgo de deriva.`
          });
        }

        if (hayCondicionDesfavorable) {
          alerts.push({
            level: 'red',
            title: '⚠️ Condiciones Desfavorables para Labores Químicas',
            text: 'Prioriza tareas de bodega, mantenimiento o revisión de drenajes hasta que mejore la ventana climática.'
          });
        } else {
          alerts.push({
            level: 'green',
            title: '✅ Condiciones Favorables para Labores Agrícolas',
            text: 'Clima estable sin riesgo inmediato de heladas, lluvia intensa ni viento fuerte. Buen momento para fertilizar o sembrar.'
          });
        }

        const styleMap = {
          green: { box: 'bg-[#B2E32A]/12 border-[#B2E32A]/35', title: 'text-[#B2E32A]' },
          sky: { box: 'bg-sky-500/15 border-sky-400/35', title: 'text-sky-200' },
          amber: { box: 'bg-amber-500/15 border-amber-400/35', title: 'text-amber-200' },
          red: { box: 'bg-red-500/15 border-red-400/35', title: 'text-red-200' }
        };

        document.getElementById('weatherAlertsContainer').innerHTML = alerts.map(a => {
          const st = styleMap[a.level] || styleMap.amber;
          return `
            <div class="${st.box} border rounded-2xl p-3">
              <strong class="text-xs font-bold ${st.title} block">${a.title}</strong>
              <p class="text-[11px] text-white/80 mt-0.5 leading-relaxed">${a.text}</p>
            </div>
          `;
        }).join('');

        const forecast3Days = this.getThreeDayForecast(w);
        document.getElementById('forecastContainer').innerHTML = forecast3Days.map(f => `
          <div class="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="text-2xl shrink-0">${f.icon}</span>
              <div class="min-w-0">
                <strong class="text-xs font-bold text-white block truncate">${f.dayDate}</strong>
                <span class="text-[11px] text-[#d7e7c8] block truncate">${f.cond}</span>
                <div class="flex items-center gap-2.5 mt-0.5 text-[10.5px] text-white/70">
                  <span class="text-sky-300 font-semibold">💧 ${f.rain}</span>
                  <span>💨 ${f.wind}</span>
                </div>
              </div>
            </div>
            <div class="text-right shrink-0">
              <span class="block text-[10px] text-white/55">Mín / Máx</span>
              <strong class="text-xs font-bold text-white">${f.min}° / <span class="text-[#B2E32A]">${f.max}°</span></strong>
            </div>
          </div>
        `).join('');
      },

      saveThresholds(e) {
        e.preventDefault();
        state.thresholds.frost = UI.parseNum(document.getElementById('threshFrost').value, 2);
        state.thresholds.heat = UI.parseNum(document.getElementById('threshHeat').value, 28);
        state.thresholds.rain = UI.parseNum(document.getElementById('threshRain').value, 60);
        state.thresholds.wind = UI.parseNum(document.getElementById('threshWind').value, 25);
        StorageService.save(state);
        UI.closeModal('modalUmbrales');
        this.renderWeather();
        UI.showToast('⚙️ Umbrales climáticos actualizados.');
      },

      openNewModal() {
        document.getElementById('editParcelId').value = '';
        document.getElementById('modalParcelaTitle').textContent = '+ Registrar nuevo predio';
        document.getElementById('modalParcelaSubmitBtn').textContent = 'Guardar Predio';
        document.getElementById('newParcelName').value = '';
        document.getElementById('newParcelArea').value = '3.0';
        document.getElementById('newParcelCrop').value = '';
        document.getElementById('newParcelComuna').value = 'Temuco';
        document.getElementById('newParcelObs').value = '';
        this.currentFormGps = null;
        document.getElementById('formGpsPreviewWrapper').style.display = 'none';
        document.getElementById('gpsFallbackAction').style.display = 'none';
        document.getElementById('gpsStatusText').textContent = 'Toca el botón para capturar las coordenadas del predio con el GPS de tu dispositivo.';
        UI.openModal('modalNuevaParcela');
      },

      openEditModal(id) {
        const p = state.parcels.find(item => item.id === id);
        if (!p) return;
        document.getElementById('editParcelId').value = p.id;
        document.getElementById('modalParcelaTitle').textContent = '✏️ Editar Predio';
        document.getElementById('modalParcelaSubmitBtn').textContent = 'Actualizar Predio';
        document.getElementById('newParcelName').value = p.name;
        document.getElementById('newParcelArea').value = p.area;
        document.getElementById('newParcelCrop').value = p.crop;
        document.getElementById('newParcelComuna').value = p.comuna || 'Temuco';
        document.getElementById('newParcelObs').value = p.obs || '';
        if (p.lat && p.lng) {
          this.currentFormGps = { lat: p.lat, lng: p.lng, date: p.gpsDate || 'Hoy' };
          this.showGpsPreview(this.currentFormGps);
        } else {
          this.currentFormGps = null;
          document.getElementById('formGpsPreviewWrapper').style.display = 'none';
        }
        UI.openModal('modalNuevaParcela');
      },

      captureGps() {
        const statusEl = document.getElementById('gpsStatusText');
        statusEl.textContent = '🛰️ Obteniendo ubicación...';
        if (!navigator.geolocation) {
          statusEl.textContent = '⚠️ Geolocalización no soportada en este navegador.';
          document.getElementById('gpsFallbackAction').style.display = 'block';
          return;
        }
        navigator.geolocation.getCurrentPosition(
          pos => {
            this.currentFormGps = {
              lat: Number(pos.coords.latitude.toFixed(6)),
              lng: Number(pos.coords.longitude.toFixed(6)),
              date: new Date().toLocaleDateString('es-CL')
            };
            statusEl.textContent = '✅ Ubicación GPS capturada correctamente.';
            document.getElementById('gpsFallbackAction').style.display = 'none';
            this.showGpsPreview(this.currentFormGps);
          },
          err => {
            let detail = 'Permiso GPS restringido o no disponible.';
            if (err.code === 1) detail = 'Acceso a ubicación rechazado. Habilita el permiso en tu navegador.';
            else if (err.code === 3) detail = 'Tiempo de espera agotado al consultar el GPS.';
            statusEl.textContent = `⚠️ ${detail} Puedes usar un punto de referencia local:`;
            document.getElementById('gpsFallbackAction').style.display = 'block';
          },
          { enableHighAccuracy: true, timeout: 7000 }
        );
      },

      useReferenceGps() {
        const comuna = document.getElementById('newParcelComuna').value;
        const base = AppConfig.COMUNAS_COORDS[comuna] || AppConfig.COMUNAS_COORDS.Temuco;
        const jitter = () => (Math.random() - 0.5) * 0.01;
        this.currentFormGps = {
          lat: Number((base.lat + jitter()).toFixed(6)),
          lng: Number((base.lng + jitter()).toFixed(6)),
          date: new Date().toLocaleDateString('es-CL')
        };
        document.getElementById('gpsStatusText').textContent = `✅ Punto GPS registrado en sector ${comuna}.`;
        this.showGpsPreview(this.currentFormGps);
      },

      showGpsPreview(gps) {
        document.getElementById('formGpsPreviewWrapper').style.display = 'block';
        document.getElementById('previewLatVal').textContent = gps.lat.toFixed(4);
        document.getElementById('previewLngVal').textContent = gps.lng.toFixed(4);
        document.getElementById('previewDateVal').textContent = gps.date;
        this.renderGpsMarkerMap('formGpsPreviewMap', gps.lat, gps.lng, 14);
      },

      saveParcel(e) {
        e.preventDefault();
        const editId = document.getElementById('editParcelId').value;
        const name = document.getElementById('newParcelName').value.trim();
        const area = UI.parseNum(document.getElementById('newParcelArea').value, 0);
        const crop = document.getElementById('newParcelCrop').value.trim();
        const comuna = document.getElementById('newParcelComuna').value;
        const obs = document.getElementById('newParcelObs').value.trim();

        if (!name || !crop || area <= 0) {
          UI.showToast('⚠️ Completa nombre, cultivo y una superficie mayor a 0 ha.');
          return;
        }

        if (editId) {
          const idx = state.parcels.findIndex(p => p.id === editId);
          if (idx !== -1) {
            state.parcels[idx] = {
              ...state.parcels[idx],
              name,
              area,
              crop,
              comuna,
              obs,
              lat: this.currentFormGps ? this.currentFormGps.lat : state.parcels[idx].lat,
              lng: this.currentFormGps ? this.currentFormGps.lng : state.parcels[idx].lng,
              gpsDate: this.currentFormGps ? this.currentFormGps.date : state.parcels[idx].gpsDate,
              synced: state.isOnline
            };
          }
          UI.showToast('✅ Predio actualizado correctamente.');
        } else {
          const newId = 'p' + Date.now();
          state.parcels.unshift({
            id: newId,
            name,
            area,
            crop,
            comuna,
            obs,
            lat: this.currentFormGps ? this.currentFormGps.lat : null,
            lng: this.currentFormGps ? this.currentFormGps.lng : null,
            gpsDate: this.currentFormGps ? this.currentFormGps.date : null,
            owner: state.productor.name,
            synced: state.isOnline
          });
          state.activeParcelId = newId;
          UI.showToast(state.isOnline
            ? '✅ Nuevo predio registrado y enviado a SQL Server.'
            : '📡 Sin conexión: predio guardado como "Pendiente de sincronización".');
        }

        if (state.isOnline) {
          SyncEngine.postToApi('/predios', {
            name,
            comuna,
            area,
            crop,
            obs,
            lat: this.currentFormGps ? this.currentFormGps.lat : null,
            lng: this.currentFormGps ? this.currentFormGps.lng : null
          });
          SyncEngine.logTransaction('POST /api/predios', `INSERT INTO dbo.Predios (nombre_predio, comuna, superficie_hectareas) VALUES (N'${name}', N'${comuna}', ${area});`, false);
        } else {
          SyncEngine.logTransaction('LOCAL_CACHE /predios', `Encolado offline: ${name} (${area} ha)`, true);
        }

        this.currentFormGps = null;
        StorageService.save(state);
        UI.closeModal('modalNuevaParcela');
        renderAll();
      },

      viewLocation(id) {
        const p = state.parcels.find(item => item.id === id);
        if (!p) return;
        this.currentViewedParcelId = id;
        document.getElementById('viewLocTitle').textContent = p.name;
        document.getElementById('viewLocOwner').textContent = `🚜 Agricultor: ${p.owner || state.productor.name}`;
        document.getElementById('viewLocBasics').textContent = `🌱 ${p.crop} · 📐 ${p.area} ha · ${p.comuna}`;
        document.getElementById('viewLocObs').textContent = p.obs || 'Sin observaciones registradas.';

        const syncBadge = document.getElementById('viewLocSyncBadge');
        syncBadge.textContent = p.synced ? '✓ Sincronizado' : '⏳ Pendiente de sincronización';
        syncBadge.className = `text-[10px] font-bold px-2.5 py-0.5 rounded-full ${p.synced ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}`;

        if (p.lat && p.lng) {
          document.getElementById('viewLocMapWrapper').style.display = 'block';
          document.getElementById('viewLocEmptyGps').style.display = 'none';
          document.getElementById('viewLocLat').textContent = p.lat.toFixed(5);
          document.getElementById('viewLocLng').textContent = p.lng.toFixed(5);
          document.getElementById('viewLocDate').textContent = p.gpsDate || 'Registrado';
          this.renderGpsMarkerMap('viewGpsMapContainer', p.lat, p.lng, 14);
        } else {
          document.getElementById('viewLocMapWrapper').style.display = 'none';
          document.getElementById('viewLocEmptyGps').style.display = 'block';
          document.getElementById('btnCaptureMissingGps').onclick = () => {
            UI.closeModal('modalVerUbicacion');
            this.openEditModal(p.id);
          };
        }
        UI.openModal('modalVerUbicacion');
      },

      editFromLocationModal() {
        if (!this.currentViewedParcelId) return;
        UI.closeModal('modalVerUbicacion');
        this.openEditModal(this.currentViewedParcelId);
      },

      requestDelete(id) {
        const p = state.parcels.find(item => item.id === id);
        if (!p) return;
        this.parcelIdToDelete = id;
        document.getElementById('delParcelName').textContent = p.name;
        UI.openModal('modalEliminarParcela');
      },

      confirmDelete() {
        if (!this.parcelIdToDelete) return;
        const target = state.parcels.find(p => p.id === this.parcelIdToDelete);
        if (target && state.isOnline) {
          SyncEngine.postToApi(`/predios/${encodeURIComponent(target.name)}`, null, 'DELETE');
          SyncEngine.logTransaction('DELETE /api/predios', `UPDATE dbo.Predios SET estado = 'INACTIVO' WHERE nombre_predio = N'${target.name}';`, false);
        }
        state.parcels = state.parcels.filter(p => p.id !== this.parcelIdToDelete);
        this.parcelIdToDelete = null;
        StorageService.save(state);
        UI.closeModal('modalEliminarParcela');
        renderAll();
        UI.showToast('🗑️ Parcela eliminada del catálogo.');
      }
    };

    /**
     * 7. MÓDULO DE BITÁCORA OFFLINE-FIRST (BitacoraModule)
     */
    const BitacoraModule = {
      register(e) {
        e.preventDefault();
        const predio = document.getElementById('laborPredioInput').value;
        const tipo = document.getElementById('laborTipoSelect').value;
        const insumoId = document.getElementById('laborInsumoSelect').value;
        const qty = UI.parseNum(document.getElementById('laborQtyInput').value, 0);
        const obs = document.getElementById('laborObsInput').value.trim();

        let insumoName = '';
        if (insumoId) {
          const ins = state.insumos.find(i => i.id === insumoId);
          if (ins) {
            if (qty <= 0) {
              UI.showToast('⚠️ Indica una cantidad mayor a 0 para descontar el insumo.');
              return;
            }
            if (qty > ins.stock) {
              UI.showToast(`⚠️ Stock insuficiente de ${ins.name} (Disponible: ${ins.stock} ${ins.unit}).`);
              return;
            }
            insumoName = `${ins.name} (${ins.unit})`;
            ins.stock = Number((ins.stock - qty).toFixed(2));
            state.movimientos.unshift({
              id: 'm' + Date.now(),
              insumo: ins.name,
              tipo: 'Salida',
              qty,
              unit: ins.unit,
              motivo: `${tipo} · ${predio}`,
              date: 'Hoy · Ahora',
              synced: state.isOnline
            });
          }
        }

        const now = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
        const nuevaLabor = {
          id: 'l' + Date.now(),
          predio,
          agricultor: state.productor.name,
          tipo,
          insumo: insumoName,
          qty,
          obs,
          date: `Hoy · ${now}`,
          synced: state.isOnline,
          sugerencia: null,
          historialSugerencias: []
        };
        state.labores.unshift(nuevaLabor);

        if (state.isOnline) {
          SyncEngine.postToApi('/labores/sincronizar', [nuevaLabor]);
          SyncEngine.logTransaction('POST /api/labores/sincronizar', `INSERT INTO dbo.Labores (id_local_offline, tipo_labor) VALUES ('${nuevaLabor.id}', N'${tipo}');`, false);
        } else {
          SyncEngine.logTransaction('LOCAL_CACHE /labores', `Encolado offline: ${tipo} en ${predio}`, true);
        }

        document.getElementById('laborQtyInput').value = '';
        document.getElementById('laborObsInput').value = '';
        StorageService.save(state);
        renderAll();
        UI.showToast(state.isOnline ? '✅ Labor guardada y sincronizada con SQL Server.' : '📡 Labor guardada en caché local offline.');
      },

      render() {
        const insSelect = document.getElementById('laborInsumoSelect');
        if (insSelect) {
          insSelect.innerHTML = '<option value="">Sin insumo asociado</option>' +
            state.insumos.filter(i => i.active).map(i => `<option value="${UI.escapeHtml(i.id)}">${UI.escapeHtml(i.name)} (${i.stock} ${UI.escapeHtml(i.unit)})</option>`).join('');
        }

        const pending = SyncEngine.getPendingItems();
        const queueEl = document.getElementById('syncQueueList');
        if (queueEl) {
          queueEl.innerHTML = pending.length === 0
            ? '<p class="text-[11px] text-white/55">✓ Todos los registros están sincronizados con el servidor.</p>'
            : pending.map(item => `
                <div class="bg-amber-500/12 border border-amber-400/30 rounded-xl p-2.5 flex items-center justify-between text-xs">
                  <div>
                    <strong class="text-amber-200 block">[${UI.escapeHtml(item.type)}] ${UI.escapeHtml(item.label)}</strong>
                    <span class="text-[10px] text-white/65">ID Caché: ${UI.escapeHtml(item.id)} · ${UI.escapeHtml(item.date)}</span>
                  </div>
                  <span class="text-[10px] font-bold text-amber-200">Pendiente</span>
                </div>
              `).join('');
        }

        document.getElementById('laboresTotalBadge').textContent = `${state.labores.length} registro(s)`;
        document.getElementById('laboresList').innerHTML = state.labores.map(l => `
          <div class="glass-card rounded-2xl p-3.5 space-y-1.5">
            <div class="flex items-center justify-between">
              <strong class="text-xs font-bold text-white">${UI.escapeHtml(l.tipo)}</strong>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${l.synced ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}">
                ${l.synced ? '✓ Sincronizado' : '⏳ Caché Offline'}
              </span>
            </div>
            <p class="text-[11px] text-[#d7e7c8]">📍 ${UI.escapeHtml(l.predio)} · ${UI.escapeHtml(l.date)}</p>
            ${l.insumo ? `<p class="text-[11px] text-sky-300">🧪 ${UI.escapeHtml(l.insumo)} · Cant: ${l.qty}</p>` : ''}
            ${l.obs ? `<p class="text-[11px] text-white/65">${UI.escapeHtml(l.obs)}</p>` : ''}
            ${l.sugerencia && l.sugerencia.texto ? `
              <div class="mt-2 bg-[#B2E32A]/12 border border-[#B2E32A]/35 rounded-xl p-2.5 space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[10px] font-bold text-[#B2E32A]">👨‍🌾 Sugerencia de ${UI.escapeHtml(l.sugerencia.autor || 'Agrónomo')}</span>
                  <span class="text-[9.5px] text-white/60">${UI.escapeHtml(l.sugerencia.fecha || '')}</span>
                </div>
                <p class="text-[11px] text-white/90 leading-relaxed">${UI.escapeHtml(l.sugerencia.texto)}</p>
              </div>
            ` : ''}
          </div>
        `).join('');
      }
    };

    /**
     * 8. MÓDULO DE BODEGA E INVENTARIO RF-07 (BodegaModule)
     */
    const BodegaModule = {
      filter: 'ALL',
      insumoIdToDelete: null,

      setFilter(f) {
        this.filter = f;
        UI.updatePillGroup(
          '.bodega-filter-btn',
          'data-bfilter',
          f,
          'bodega-filter-btn text-[10.5px] font-bold px-3 py-1 rounded-full bg-[#B2E32A] text-[#0d1f12]',
          'bodega-filter-btn text-[10.5px] font-semibold px-3 py-1 rounded-full bg-white/10 text-white/75'
        );
        this.render();
      },

      openNewModal() {
        document.getElementById('editInsId').value = '';
        document.getElementById('modalInsumoTitle').textContent = '+ Registrar Insumo';
        document.getElementById('modalInsumoSubmitBtn').textContent = 'Agregar a Bodega';
        document.getElementById('newInsName').value = '';
        document.getElementById('newInsCat').value = 'Fertilizantes';
        document.getElementById('newInsExpiry').value = '';
        document.getElementById('newInsStock').value = '100';
        document.getElementById('newInsMin').value = '25';
        document.getElementById('newInsUnit').value = 'kg';
        document.getElementById('newInsN').value = '15';
        document.getElementById('newInsP').value = '0';
        document.getElementById('newInsK').value = '14';
        UI.openModal('modalNuevoInsumo');
      },

      openEditModal(id) {
        const ins = state.insumos.find(item => item.id === id);
        if (!ins) return;
        document.getElementById('editInsId').value = ins.id;
        document.getElementById('modalInsumoTitle').textContent = '✏️ Editar Insumo';
        document.getElementById('modalInsumoSubmitBtn').textContent = 'Guardar Cambios';
        document.getElementById('newInsName').value = ins.name;
        document.getElementById('newInsCat').value = ins.category;
        document.getElementById('newInsExpiry').value = ins.expiry || '';
        document.getElementById('newInsStock').value = ins.stock;
        document.getElementById('newInsMin').value = ins.min;
        document.getElementById('newInsUnit').value = ins.unit;
        document.getElementById('newInsN').value = ins.n ?? 0;
        document.getElementById('newInsP').value = ins.p ?? 0;
        document.getElementById('newInsK').value = ins.k ?? 0;
        UI.openModal('modalNuevoInsumo');
      },

      saveInsumo(e) {
        e.preventDefault();
        const editId = document.getElementById('editInsId').value;
        const name = document.getElementById('newInsName').value.trim();
        const category = document.getElementById('newInsCat').value;
        const expiry = document.getElementById('newInsExpiry').value || '';
        const stock = UI.parseNum(document.getElementById('newInsStock').value, -1);
        const min = UI.parseNum(document.getElementById('newInsMin').value, 0);
        const unit = document.getElementById('newInsUnit').value;
        const n = UI.parseNum(document.getElementById('newInsN').value, 0);
        const p = UI.parseNum(document.getElementById('newInsP').value, 0);
        const k = UI.parseNum(document.getElementById('newInsK').value, 0);

        if (!name || stock < 0 || min < 0 || n < 0 || n > 100 || p < 0 || p > 100 || k < 0 || k > 100) {
          UI.showToast('⚠️ Verifica nombre, stock no negativo y porcentajes NPK (0–100%).');
          return;
        }

        const payload = { name, category, expiry, stock, min, unit, n, p, k };

        if (editId) {
          const idx = state.insumos.findIndex(i => i.id === editId);
          if (idx !== -1) {
            state.insumos[idx] = { ...state.insumos[idx], ...payload, synced: state.isOnline };
          }
          UI.showToast('✅ Insumo actualizado en bodega.');
        } else {
          state.insumos.unshift({
            id: 'i' + Date.now(),
            ...payload,
            active: true,
            synced: state.isOnline
          });
          if (stock > 0) {
            state.movimientos.unshift({
              id: 'm' + Date.now(),
              insumo: name,
              tipo: 'Entrada',
              qty: stock,
              unit,
              motivo: 'Alta inicial en bodega',
              date: 'Hoy · Ahora',
              synced: state.isOnline
            });
          }
          UI.showToast('✅ Insumo agregado a bodega.');
        }

        if (state.isOnline) {
          SyncEngine.postToApi('/insumos', payload);
          SyncEngine.logTransaction('POST /api/insumos', `MERGE dbo.Insumos (nombre: N'${name}', stock: ${stock} ${unit});`, false);
        } else {
          SyncEngine.logTransaction('LOCAL_CACHE /insumos', `Guardado offline: ${name} (${stock} ${unit})`, true);
        }

        StorageService.save(state);
        UI.closeModal('modalNuevoInsumo');
        renderAll();
      },

      adjustQuickStock(id, delta) {
        const ins = state.insumos.find(i => i.id === id);
        if (!ins) return;
        if (ins.stock + delta < 0) {
          UI.showToast('⚠️ El stock no puede quedar negativo.');
          return;
        }
        const tipoMov = delta >= 0 ? 'Entrada' : 'Salida';
        const qtyMov = Math.abs(delta);
        ins.stock = Number((ins.stock + delta).toFixed(2));
        state.movimientos.unshift({
          id: 'm' + Date.now(),
          insumo: ins.name,
          tipo: tipoMov,
          qty: qtyMov,
          unit: ins.unit,
          motivo: 'Ajuste rápido en bodega',
          date: 'Hoy · Ahora',
          synced: state.isOnline
        });
        if (state.isOnline) {
          SyncEngine.postToApi('/movimientos', { insumo: ins.name, tipo: tipoMov, qty: qtyMov, motivo: 'Ajuste rápido en bodega' });
          SyncEngine.logTransaction('POST /api/movimientos', `INSERT INTO dbo.Movimientos_Inventario (${tipoMov.toUpperCase()}, ${qtyMov} ${ins.unit}) -> N'${ins.name}';`, false);
        } else {
          SyncEngine.logTransaction('LOCAL_CACHE /movimientos', `Encolado offline: ${tipoMov} ${qtyMov} ${ins.unit} de ${ins.name}`, true);
        }
        StorageService.save(state);
        renderAll();
      },

      toggleStatus(id) {
        const ins = state.insumos.find(i => i.id === id);
        if (!ins) return;
        ins.active = !ins.active;
        StorageService.save(state);
        renderAll();
        UI.showToast(ins.active ? '✅ Insumo reactivado.' : '🚫 Insumo desactivado (historial conservado).');
      },

      requestDelete(id) {
        const ins = state.insumos.find(i => i.id === id);
        if (!ins) return;
        this.insumoIdToDelete = id;
        document.getElementById('delInsumoName').textContent = ins.name;
        UI.openModal('modalEliminarInsumo');
      },

      confirmDelete() {
        if (!this.insumoIdToDelete) return;
        const target = state.insumos.find(i => i.id === this.insumoIdToDelete);
        if (target && state.isOnline) {
          SyncEngine.postToApi(`/insumos/${encodeURIComponent(target.name)}`, null, 'DELETE');
          SyncEngine.logTransaction('DELETE /api/insumos', `UPDATE dbo.Insumos SET estado = 'INACTIVO' WHERE nombre = N'${target.name}';`, false);
        }
        state.insumos = state.insumos.filter(i => i.id !== this.insumoIdToDelete);
        this.insumoIdToDelete = null;
        StorageService.save(state);
        UI.closeModal('modalEliminarInsumo');
        renderAll();
        UI.showToast('🗑️ Insumo eliminado de bodega.');
      },

      populateMovementSelect() {
        const sel = document.getElementById('movInsumoSelect');
        if (!sel) return;
        sel.innerHTML = state.insumos.filter(i => i.active).map(i =>
          `<option value="${UI.escapeHtml(i.id)}">${UI.escapeHtml(i.name)} (Stock: ${i.stock} ${UI.escapeHtml(i.unit)})</option>`
        ).join('');
      },

      registerManualMovement(e) {
        e.preventDefault();
        const id = document.getElementById('movInsumoSelect').value;
        const tipo = document.getElementById('movTipoSelect').value;
        const qty = UI.parseNum(document.getElementById('movCantidadInput').value, 0);
        const motivo = document.getElementById('movMotivoInput').value.trim();
        const ins = state.insumos.find(i => i.id === id);
        if (!ins) return;

        if (qty <= 0 || !motivo) {
          UI.showToast('⚠️ Ingresa una cantidad válida y el motivo del movimiento.');
          return;
        }
        if (tipo === 'Salida' && qty > ins.stock) {
          UI.showToast('⚠️ No hay stock suficiente para esta salida.');
          return;
        }
        if (tipo === 'Salida') ins.stock = Number((ins.stock - qty).toFixed(2));
        else if (tipo === 'Entrada') ins.stock = Number((ins.stock + qty).toFixed(2));
        else ins.stock = Number(qty.toFixed(2));

        state.movimientos.unshift({
          id: 'm' + Date.now(),
          insumo: ins.name,
          tipo,
          qty,
          unit: ins.unit,
          motivo,
          date: 'Hoy · Ahora',
          synced: state.isOnline
        });

        if (state.isOnline) {
          SyncEngine.postToApi('/movimientos', { insumo: ins.name, tipo, qty, motivo });
          SyncEngine.logTransaction('POST /api/movimientos', `INSERT INTO dbo.Movimientos_Inventario (${tipo.toUpperCase()}, ${qty}) -> N'${ins.name}';`, false);
        } else {
          SyncEngine.logTransaction('LOCAL_CACHE /movimientos', `Encolado offline: ${tipo} ${qty} ${ins.unit} de ${ins.name}`, true);
        }

        document.getElementById('movCantidadInput').value = '';
        document.getElementById('movMotivoInput').value = '';
        StorageService.save(state);
        UI.closeModal('modalMovimientoBodega');
        renderAll();
        UI.showToast('✅ Movimiento registrado en trazabilidad.');
      },

      render() {
        const q = (document.getElementById('bodegaSearchInput')?.value || '').toLowerCase();
        const listEl = document.getElementById('insumosList');
        if (!listEl) return;

        const filtered = state.insumos.filter(i => {
          const matchesText = i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q);
          if (!matchesText) return false;
          if (this.filter === 'LOW') return i.active && i.stock <= i.min;
          if (this.filter === 'EXP') return i.active && Boolean(i.expiry);
          if (this.filter === 'INACTIVE') return !i.active;
          return i.active;
        });

        listEl.innerHTML = filtered.length === 0
          ? '<div class="glass-card rounded-2xl p-4 text-center text-xs text-white/60">No hay insumos que coincidan con el filtro.</div>'
          : filtered.map(i => {
              const isLow = i.stock <= i.min;
              return `
                <div class="glass-card rounded-2xl p-3.5 space-y-2 ${!i.active ? 'opacity-65' : ''}">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <strong class="text-sm font-bold text-white">${UI.escapeHtml(i.name)}</strong>
                        <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/75">${UI.escapeHtml(i.category)}</span>
                      </div>
                      <p class="text-[11px] text-[#d7e7c8] mt-0.5">
                        NPK: ${i.n}-${i.p}-${i.k} ${i.expiry ? `· Vence: ${UI.escapeHtml(i.expiry)}` : ''}
                      </p>
                    </div>
                    <span class="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${isLow ? 'bg-amber-500/20 text-amber-200 border border-amber-400/35' : 'bg-[#B2E32A]/15 text-[#B2E32A]'}">
                      ${i.stock} ${UI.escapeHtml(i.unit)}
                    </span>
                  </div>

                  <div class="flex items-center justify-between pt-1 border-t border-white/10">
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="BodegaModule.adjustQuickStock('${UI.escapeHtml(i.id)}', -5)" class="bg-white/10 hover:bg-white/15 text-white text-xs font-bold px-2.5 py-1 rounded-lg">−5</button>
                      <button type="button" onclick="BodegaModule.adjustQuickStock('${UI.escapeHtml(i.id)}', 5)" class="bg-white/10 hover:bg-white/15 text-white text-xs font-bold px-2.5 py-1 rounded-lg">+5</button>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="BodegaModule.openEditModal('${UI.escapeHtml(i.id)}')" class="bg-white/10 hover:bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg" title="Editar">✏️</button>
                      <button type="button" onclick="BodegaModule.toggleStatus('${UI.escapeHtml(i.id)}')" class="bg-white/10 hover:bg-white/15 text-white text-xs px-2.5 py-1 rounded-lg" title="Activar/Desactivar">${i.active ? '🚫' : '✅'}</button>
                      <button type="button" onclick="BodegaModule.requestDelete('${UI.escapeHtml(i.id)}')" class="bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs px-2.5 py-1 rounded-lg" title="Eliminar">🗑️</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('');

        document.getElementById('movimientosList').innerHTML = state.movimientos.slice(0, 8).map(m => `
          <div class="py-2 flex items-center justify-between text-xs">
            <div>
              <strong class="text-white block">${UI.escapeHtml(m.insumo)} (${UI.escapeHtml(m.tipo)})</strong>
              <span class="text-[10.5px] text-white/60">${UI.escapeHtml(m.motivo)} · ${UI.escapeHtml(m.date)}</span>
            </div>
            <span class="font-bold ${m.tipo === 'Salida' ? 'text-amber-300' : 'text-[#B2E32A]'}">
              ${m.tipo === 'Salida' ? '−' : '+'}${m.qty} ${UI.escapeHtml(m.unit)}
            </span>
          </div>
        `).join('');

        CalculadoraModule.populateSelectors();
      }
    };

    /**
     * 10. MÓDULO AGRÓNOMO: SUPERVISIÓN, AUDITORÍAS, SEGUIMIENTOS Y RECETAS (AgronomoModule)
     */
    const AgronomoModule = {
      subTab: 'auditorias',
      auditoriaFilter: 'ALL',
      sugFilter: 'ALL',

      setSubTab(sub) {
        this.subTab = sub;
        UI.updatePillGroup(
          '.agro-sub-btn',
          'data-agro-sub',
          sub,
          'agro-sub-btn text-[10.5px] font-bold py-2 px-1.5 rounded-xl bg-[#B2E32A] text-[#0d1f12] transition',
          'agro-sub-btn text-[10.5px] font-semibold py-2 px-1.5 rounded-xl text-white/75 hover:bg-white/10 transition'
        );
        document.querySelectorAll('.agro-sub-panel').forEach(panel => {
          panel.style.display = panel.id === `agroPanel-${sub}` ? 'block' : 'none';
        });
      },

      logTrazabilidad(tipo, referencia, detalle) {
        const now = new Date();
        const stamp = `${now.toLocaleDateString('es-CL')} ${now.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}`;
        state.trazabilidadTecnica.unshift({
          id: 'tr' + Date.now(),
          tipo,
          referencia,
          detalle,
          autor: state.agronomo.name,
          fecha: stamp
        });
        if (state.trazabilidadTecnica.length > 40) state.trazabilidadTecnica.pop();
        return stamp;
      },

      render() {
        document.getElementById('agroProfileName').textContent = state.agronomo.name;
        document.getElementById('agroProfileSpec').textContent = state.agronomo.spec;
        document.getElementById('agroProfileZone').textContent = state.agronomo.zone;
        document.getElementById('agroProfileReg').textContent = state.agronomo.reg;

        const totalAud = state.auditorias.length;
        const totalSeg = state.seguimientos.length;
        const totalSug = state.labores.filter(l => l.sugerencia && l.sugerencia.texto).length;

        document.getElementById('agronomoAuditList').innerHTML = `
          <div onclick="AgronomoModule.setSubTab('auditorias')" class="cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-2.5 flex flex-col items-center justify-center transition">
            <span class="text-[10.5px] font-medium text-white/65">Auditorías</span>
            <strong class="text-lg font-extrabold text-[#B2E32A] mt-0.5">${totalAud}</strong>
          </div>
          <div onclick="AgronomoModule.setSubTab('seguimientos')" class="cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-2.5 flex flex-col items-center justify-center transition">
            <span class="text-[10.5px] font-medium text-white/65">Seguimientos</span>
            <strong class="text-lg font-extrabold text-sky-300 mt-0.5">${totalSeg}</strong>
          </div>
          <div onclick="AgronomoModule.setSubTab('sugerencias')" class="cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-2.5 flex flex-col items-center justify-center transition">
            <span class="text-[10.5px] font-medium text-white/65">Sugerencias</span>
            <strong class="text-lg font-extrabold text-amber-200 mt-0.5">${totalSug}/${state.labores.length}</strong>
          </div>
        `;

        this.renderAuditorias();
        this.renderSeguimientos();
        this.renderSugerenciasLabores();
        this.renderTrazabilidad();

        document.getElementById('agronomoParcelasList').innerHTML = state.parcels.map(p => `
          <div class="bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs">
            <div>
              <strong class="text-white block">${UI.escapeHtml(p.name)}</strong>
              <span class="text-[10.5px] text-white/65">🌱 ${UI.escapeHtml(p.crop)} · ${p.area} ha · ${UI.escapeHtml(p.comuna)}</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" onclick="PrediosClimaModule.viewLocation('${UI.escapeHtml(p.id)}')" class="bg-white/10 px-2 py-1 rounded-lg">📍</button>
              <button type="button" onclick="PrediosClimaModule.openEditModal('${UI.escapeHtml(p.id)}')" class="bg-white/10 px-2 py-1 rounded-lg">✏️</button>
              <button type="button" onclick="PrediosClimaModule.requestDelete('${UI.escapeHtml(p.id)}')" class="bg-red-500/20 text-red-200 px-2 py-1 rounded-lg">🗑️</button>
            </div>
          </div>
        `).join('');

        const renderRecetaCard = (r, isFarmerView) => `
          <div class="bg-white/5 border border-white/10 rounded-xl p-2.5 space-y-1 text-xs">
            <div class="flex items-center justify-between">
              <strong class="text-white">${UI.escapeHtml(r.title)} · ${r.doseHa} kg/ha</strong>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${r.status === 'EJECUTADA' ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}">
                ${UI.escapeHtml(r.status)}
              </span>
            </div>
            <p class="text-[10.5px] text-[#d7e7c8]">📍 ${UI.escapeHtml(r.parcelName)} · Fecha: ${UI.escapeHtml(r.date)}</p>
            <p class="text-[10.5px] text-white/65">${UI.escapeHtml(r.notes)}</p>
            ${isFarmerView && r.status === 'PENDIENTE' ? `
              <button type="button" onclick="AgronomoModule.markRecetaExecuted('${UI.escapeHtml(r.id)}')" class="btn-sage-pill text-[10.5px] font-bold px-3 py-1 rounded-full mt-1">
                ✓ Marcar como ejecutada
              </button>
            ` : ''}
          </div>
        `;

        document.getElementById('agronomoRecetasList').innerHTML = state.recetas.map(r => renderRecetaCard(r, false)).join('');
        document.getElementById('farmerRecetasList').innerHTML = state.recetas.map(r => renderRecetaCard(r, true)).join('');

        const pend = state.recetas.filter(r => r.status === 'PENDIENTE').length;
        document.getElementById('farmerRecetasBadge').textContent = `${pend} Pendiente(s)`;

        const laboresConSug = state.labores.filter(l => l.sugerencia && l.sugerencia.texto);
        const farmerSugListEl = document.getElementById('farmerLaborSuggestionsList');
        if (farmerSugListEl) {
          farmerSugListEl.innerHTML = laboresConSug.length === 0
            ? '<p class="text-[11px] text-white/55">Aún no hay sugerencias registradas sobre tus labores diarias.</p>'
            : laboresConSug.slice(0, 3).map(l => `
                <div class="bg-[#B2E32A]/10 border border-[#B2E32A]/30 rounded-2xl p-2.5 text-xs space-y-1">
                  <div class="flex items-center justify-between gap-1">
                    <strong class="text-white">${UI.escapeHtml(l.tipo)} · ${UI.escapeHtml(l.predio)}</strong>
                    <span class="text-[9.5px] text-white/60">${UI.escapeHtml(l.sugerencia.fecha || '')}</span>
                  </div>
                  <p class="text-[11px] text-white/85 leading-relaxed">${UI.escapeHtml(l.sugerencia.texto)}</p>
                </div>
              `).join('');
        }
      },

      setAuditoriaFilter(f) {
        this.auditoriaFilter = f;
        UI.updatePillGroup(
          '.aud-filter-btn',
          'data-audfilter',
          f,
          'aud-filter-btn text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#B2E32A] text-[#0d1f12]',
          'aud-filter-btn text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/75'
        );
        this.renderAuditorias();
      },

      populateAuditoriaTargets(selectedVal = '') {
        const type = document.getElementById('audTargetType').value;
        const sel = document.getElementById('audTargetSelect');
        if (!sel) return;
        sel.innerHTML = type === 'Predio'
          ? state.parcels.map(p => `<option value="${UI.escapeHtml(p.id)}|${UI.escapeHtml(p.name)}" ${selectedVal.startsWith(p.id + '|') ? 'selected' : ''}>🏡 ${UI.escapeHtml(p.name)} (${UI.escapeHtml(p.crop)})</option>`).join('')
          : state.labores.map(l => `<option value="${UI.escapeHtml(l.id)}|${UI.escapeHtml(l.tipo)} · ${UI.escapeHtml(l.predio)}" ${selectedVal.startsWith(l.id + '|') ? 'selected' : ''}>📝 ${UI.escapeHtml(l.tipo)} · ${UI.escapeHtml(l.predio)} (${UI.escapeHtml(l.date)})</option>`).join('');
      },

      openNewAuditoriaModal() {
        document.getElementById('editAuditoriaId').value = '';
        document.getElementById('modalAuditoriaTitle').textContent = '🔍 Nueva Auditoría Técnica';
        document.getElementById('modalAuditoriaSubmitBtn').textContent = 'Guardar Auditoría';
        document.getElementById('audTargetType').value = 'Predio';
        document.getElementById('audEstadoSelect').value = 'EN_REVISION';
        document.getElementById('audFechaInput').value = new Date().toISOString().slice(0, 10);
        document.getElementById('audHallazgosInput').value = '';
        document.getElementById('audAccionesInput').value = '';
        this.populateAuditoriaTargets();
        UI.openModal('modalAuditoria');
      },

      openEditAuditoriaModal(id) {
        const aud = state.auditorias.find(a => a.id === id);
        if (!aud) return;
        document.getElementById('editAuditoriaId').value = aud.id;
        document.getElementById('modalAuditoriaTitle').textContent = '✏️ Editar Auditoría';
        document.getElementById('modalAuditoriaSubmitBtn').textContent = 'Actualizar Auditoría';
        document.getElementById('audTargetType').value = aud.targetType;
        document.getElementById('audEstadoSelect').value = aud.estado;
        document.getElementById('audFechaInput').value = aud.fecha;
        document.getElementById('audHallazgosInput').value = aud.hallazgos;
        document.getElementById('audAccionesInput').value = aud.accionesCorrectivas || '';
        this.populateAuditoriaTargets(`${aud.targetId}|${aud.targetName}`);
        UI.openModal('modalAuditoria');
      },

      saveAuditoria(e) {
        e.preventDefault();
        const editId = document.getElementById('editAuditoriaId').value;
        const targetType = document.getElementById('audTargetType').value;
        const rawTarget = document.getElementById('audTargetSelect').value;
        const [targetId, ...nameParts] = rawTarget.split('|');
        const targetName = nameParts.join('|');
        const estado = document.getElementById('audEstadoSelect').value;
        const fecha = document.getElementById('audFechaInput').value;
        const hallazgos = document.getElementById('audHallazgosInput').value.trim();
        const accionesCorrectivas = document.getElementById('audAccionesInput').value.trim();

        if (!targetId || !hallazgos) {
          UI.showToast('⚠️ Selecciona el elemento auditado y describe los hallazgos.');
          return;
        }

        const stamp = this.logTrazabilidad('AUDITORÍA', `${targetType}: ${targetName}`, `Estado: ${estado} · ${hallazgos}`);

        if (editId) {
          const idx = state.auditorias.findIndex(a => a.id === editId);
          if (idx !== -1) {
            const prevHist = Array.isArray(state.auditorias[idx].historial) ? state.auditorias[idx].historial : [];
            state.auditorias[idx] = {
              ...state.auditorias[idx],
              targetType,
              targetId,
              targetName,
              fecha,
              estado,
              hallazgos,
              accionesCorrectivas,
              synced: state.isOnline,
              historial: [{ fecha: stamp, accion: `Actualizada · Estado: ${estado}` }, ...prevHist]
            };
          }
          UI.showToast('✅ Auditoría actualizada y trazabilidad registrada.');
        } else {
          state.auditorias.unshift({
            id: 'aud' + Date.now(),
            targetType,
            targetId,
            targetName,
            fecha,
            estado,
            hallazgos,
            accionesCorrectivas,
            auditor: state.agronomo.name,
            synced: state.isOnline,
            historial: [{ fecha: stamp, accion: `Auditoría creada · Estado: ${estado}` }]
          });
          UI.showToast('✅ Nueva auditoría técnica guardada.');
        }

        StorageService.save(state);
        UI.closeModal('modalAuditoria');
        renderAll();
      },

      renderAuditorias() {
        const container = document.getElementById('agronomoAuditoriasContainer');
        if (!container) return;

        const filtered = state.auditorias.filter(a => this.auditoriaFilter === 'ALL' || a.estado === this.auditoriaFilter);
        const badgeStyles = {
          APROBADA: { cls: 'bg-[#B2E32A]/15 text-[#B2E32A] border-[#B2E32A]/35', label: '✅ Aprobada' },
          EN_REVISION: { cls: 'bg-sky-500/20 text-sky-200 border-sky-400/35', label: '⏳ En Revisión' },
          OBSERVADA: { cls: 'bg-amber-500/20 text-amber-200 border-amber-400/35', label: '⚠️ Observada' }
        };

        container.innerHTML = filtered.length === 0
          ? '<p class="text-xs text-white/60 text-center py-3">No hay auditorías registradas con este filtro.</p>'
          : filtered.map(a => {
              const st = badgeStyles[a.estado] || badgeStyles.EN_REVISION;
              return `
                <div class="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1.5 text-xs">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <span class="text-[9.5px] font-bold uppercase tracking-wider text-white/55">${UI.escapeHtml(a.targetType)} · ${UI.escapeHtml(a.fecha)}</span>
                      <strong class="text-white block mt-0.5">${UI.escapeHtml(a.targetName)}</strong>
                    </div>
                    <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${st.cls}">${st.label}</span>
                  </div>
                  <p class="text-[11px] text-white/80 leading-relaxed">${UI.escapeHtml(a.hallazgos)}</p>
                  ${a.accionesCorrectivas ? `<p class="text-[10.5px] text-[#d7e7c8]">📌 Acción: ${UI.escapeHtml(a.accionesCorrectivas)}</p>` : ''}
                  <div class="flex items-center justify-between pt-1 border-t border-white/10">
                    <span class="text-[10px] text-white/55">👨‍🌾 ${UI.escapeHtml(a.auditor)}</span>
                    <button type="button" onclick="AgronomoModule.openEditAuditoriaModal('${UI.escapeHtml(a.id)}')"
                            class="text-[10.5px] font-bold bg-white/10 hover:bg-white/15 text-white px-2.5 py-1 rounded-full transition">
                      ✏️ Editar / Estado
                    </button>
                  </div>
                </div>
              `;
            }).join('');
      },

      populateSeguimientoModalSelects(predioId = '', laborId = '') {
        const pSel = document.getElementById('segPredioSelect');
        const lSel = document.getElementById('segLaborSelect');
        if (pSel) {
          pSel.innerHTML = state.parcels.map(p =>
            `<option value="${UI.escapeHtml(p.id)}" ${p.id === predioId ? 'selected' : ''}>${UI.escapeHtml(p.name)} (${UI.escapeHtml(p.crop)})</option>`
          ).join('');
        }
        if (lSel) {
          lSel.innerHTML = '<option value="">Sin labor específica vinculada</option>' + state.labores.map(l =>
            `<option value="${UI.escapeHtml(l.id)}" ${l.id === laborId ? 'selected' : ''}>${UI.escapeHtml(l.tipo)} · ${UI.escapeHtml(l.predio)} (${UI.escapeHtml(l.date)})</option>`
          ).join('');
        }
      },

      openNewSeguimientoModal() {
        document.getElementById('editSeguimientoId').value = '';
        document.getElementById('modalSeguimientoTitle').textContent = '📈 Nuevo Seguimiento';
        document.getElementById('modalSeguimientoSubmitBtn').textContent = 'Guardar Seguimiento';
        document.getElementById('segEstadoSelect').value = 'ÓPTIMO';
        document.getElementById('segFechaInput').value = new Date().toISOString().slice(0, 10);
        document.getElementById('segObsInput').value = '';
        document.getElementById('segProximaInput').value = '';
        this.populateSeguimientoModalSelects();
        UI.openModal('modalSeguimiento');
      },

      openEditSeguimientoModal(id) {
        const seg = state.seguimientos.find(s => s.id === id);
        if (!seg) return;
        document.getElementById('editSeguimientoId').value = seg.id;
        document.getElementById('modalSeguimientoTitle').textContent = '✏️ Editar Seguimiento';
        document.getElementById('modalSeguimientoSubmitBtn').textContent = 'Actualizar Seguimiento';
        document.getElementById('segEstadoSelect').value = seg.estadoAvance;
        document.getElementById('segFechaInput').value = seg.fecha;
        document.getElementById('segObsInput').value = seg.observaciones;
        document.getElementById('segProximaInput').value = seg.proximaRevision || '';
        this.populateSeguimientoModalSelects(seg.predioId, seg.laborId || '');
        UI.openModal('modalSeguimiento');
      },

      saveSeguimiento(e) {
        e.preventDefault();
        const editId = document.getElementById('editSeguimientoId').value;
        const predioId = document.getElementById('segPredioSelect').value;
        const laborId = document.getElementById('segLaborSelect').value;
        const estadoAvance = document.getElementById('segEstadoSelect').value;
        const fecha = document.getElementById('segFechaInput').value;
        const observaciones = document.getElementById('segObsInput').value.trim();
        const proximaRevision = document.getElementById('segProximaInput').value;

        const parcel = state.parcels.find(p => p.id === predioId);
        const labor = state.labores.find(l => l.id === laborId);
        if (!parcel || !observaciones) {
          UI.showToast('⚠️ Selecciona el predio e ingresa las observaciones.');
          return;
        }

        const laborRef = labor ? `${labor.tipo} · ${labor.date}` : '';
        const stamp = this.logTrazabilidad('SEGUIMIENTO', parcel.name, `Avance: ${estadoAvance} · ${observaciones}`);

        if (editId) {
          const idx = state.seguimientos.findIndex(s => s.id === editId);
          if (idx !== -1) {
            const prevHist = Array.isArray(state.seguimientos[idx].historial) ? state.seguimientos[idx].historial : [];
            state.seguimientos[idx] = {
              ...state.seguimientos[idx],
              predioId,
              predioName: parcel.name,
              laborId,
              laborRef,
              fecha,
              estadoAvance,
              observaciones,
              proximaRevision,
              synced: state.isOnline,
              historial: [{ fecha: stamp, accion: `Actualizado · Estado: ${estadoAvance}` }, ...prevHist]
            };
          }
          UI.showToast('✅ Seguimiento actualizado.');
        } else {
          state.seguimientos.unshift({
            id: 'seg' + Date.now(),
            predioId,
            predioName: parcel.name,
            laborId,
            laborRef,
            fecha,
            estadoAvance,
            observaciones,
            proximaRevision,
            responsable: state.agronomo.name,
            synced: state.isOnline,
            historial: [{ fecha: stamp, accion: `Seguimiento creado · Estado: ${estadoAvance}` }]
          });
          UI.showToast('✅ Seguimiento registrado con trazabilidad.');
        }

        StorageService.save(state);
        UI.closeModal('modalSeguimiento');
        renderAll();
      },

      renderSeguimientos() {
        const filterSel = document.getElementById('seguimientoPredioFilter');
        const container = document.getElementById('agronomoSeguimientosContainer');
        if (!filterSel || !container) return;

        const currentFilter = filterSel.value || 'ALL';
        filterSel.innerHTML = '<option value="ALL">Todos los predios monitoreados</option>' +
          state.parcels.map(p => `<option value="${UI.escapeHtml(p.id)}" ${p.id === currentFilter ? 'selected' : ''}>${UI.escapeHtml(p.name)}</option>`).join('');

        const filtered = state.seguimientos.filter(s => currentFilter === 'ALL' || s.predioId === currentFilter);
        const stateBadges = {
          'ÓPTIMO': { cls: 'bg-[#B2E32A]/15 text-[#B2E32A] border-[#B2E32A]/35', label: '✅ Óptimo' },
          'EN_OBSERVACIÓN': { cls: 'bg-sky-500/20 text-sky-200 border-sky-400/35', label: '👁️ En Observación' },
          'REQUIERE_ACCIÓN': { cls: 'bg-amber-500/20 text-amber-200 border-amber-400/35', label: '⚠️ Requiere Acción' }
        };

        container.innerHTML = filtered.length === 0
          ? '<p class="text-xs text-white/60 text-center py-3">Aún no hay seguimientos para el predio seleccionado.</p>'
          : filtered.map(s => {
              const st = stateBadges[s.estadoAvance] || stateBadges['ÓPTIMO'];
              return `
                <div class="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1.5 text-xs">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <strong class="text-white block">${UI.escapeHtml(s.predioName)}</strong>
                      <span class="text-[10px] text-white/60">📅 ${UI.escapeHtml(s.fecha)} ${s.laborRef ? `· Vinculado a: ${UI.escapeHtml(s.laborRef)}` : ''}</span>
                    </div>
                    <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${st.cls}">${st.label}</span>
                  </div>
                  <p class="text-[11px] text-white/80 leading-relaxed">${UI.escapeHtml(s.observaciones)}</p>
                  <div class="flex items-center justify-between pt-1 border-t border-white/10">
                    <span class="text-[10px] text-[#d7e7c8]">${s.proximaRevision ? `📆 Próx. control: ${UI.escapeHtml(s.proximaRevision)}` : 'Seguimiento continuo'}</span>
                    <button type="button" onclick="AgronomoModule.openEditSeguimientoModal('${UI.escapeHtml(s.id)}')"
                            class="text-[10.5px] font-bold bg-white/10 hover:bg-white/15 text-white px-2.5 py-1 rounded-full transition">
                      ✏️ Editar
                    </button>
                  </div>
                </div>
              `;
            }).join('');
      },

      setSugFilter(f) {
        this.sugFilter = f;
        UI.updatePillGroup(
          '.sug-filter-btn',
          'data-sugfilter',
          f,
          'sug-filter-btn text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#B2E32A] text-[#0d1f12]',
          'sug-filter-btn text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/75'
        );
        this.renderSugerenciasLabores();
      },

      renderSugerenciasLabores() {
        const listEl = document.getElementById('agronomoLaboresSugerenciasList');
        const badgeEl = document.getElementById('agroPendingSugBadge');
        if (!listEl) return;

        const sinSugCount = state.labores.filter(l => !(l.sugerencia && l.sugerencia.texto)).length;
        if (badgeEl) badgeEl.textContent = `${sinSugCount} Sin revisar`;

        const filtered = state.labores.filter(l => {
          const hasSug = Boolean(l.sugerencia && l.sugerencia.texto);
          if (this.sugFilter === 'WITHOUT') return !hasSug;
          if (this.sugFilter === 'WITH') return hasSug;
          return true;
        });

        listEl.innerHTML = filtered.length === 0
          ? '<p class="text-xs text-white/60 text-center py-3">No hay labores en esta categoría.</p>'
          : filtered.map(l => {
              const hasSug = Boolean(l.sugerencia && l.sugerencia.texto);
              return `
                <div class="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-2 text-xs">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <strong class="text-white block">${UI.escapeHtml(l.tipo)} · ${UI.escapeHtml(l.predio)}</strong>
                      <span class="text-[10.5px] text-white/65">🚜 ${UI.escapeHtml(l.agricultor || state.productor.name)} · ${UI.escapeHtml(l.date)}</span>
                    </div>
                    <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${hasSug ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}">
                      ${hasSug ? '✓ Con sugerencia' : '⏳ Sin revisar'}
                    </span>
                  </div>
                  ${l.obs ? `<p class="text-[11px] text-white/75">Nota agricultor: "${UI.escapeHtml(l.obs)}"</p>` : ''}
                  ${hasSug ? `
                    <div class="bg-[#B2E32A]/10 border border-[#B2E32A]/30 rounded-xl p-2.5 space-y-1">
                      <span class="text-[10px] font-bold text-[#B2E32A] block">Tu sugerencia (${UI.escapeHtml(l.sugerencia.fecha || '')}):</span>
                      <p class="text-[11px] text-white/90">${UI.escapeHtml(l.sugerencia.texto)}</p>
                    </div>
                  ` : ''}
                  <div class="flex justify-end pt-0.5">
                    <button type="button" onclick="AgronomoModule.openSugerenciaModal('${UI.escapeHtml(l.id)}')"
                            class="${hasSug ? 'bg-white/10 hover:bg-white/15 text-white' : 'btn-sage-pill'} text-[11px] font-bold px-3.5 py-1.5 rounded-full transition">
                      ${hasSug ? '✏️ Editar Sugerencia' : '💬 Entregar Sugerencia'}
                    </button>
                  </div>
                </div>
              `;
            }).join('');
      },

      openSugerenciaModal(laborId) {
        const labor = state.labores.find(l => l.id === laborId);
        if (!labor) return;
        document.getElementById('sugLaborIdInput').value = labor.id;
        document.getElementById('modalSugerenciaTitle').textContent = labor.sugerencia ? '✏️ Editar Sugerencia Técnica' : '💬 Entregar Sugerencia Técnica';

        document.getElementById('sugLaborContextCard').innerHTML = `
          <strong class="text-white block">${UI.escapeHtml(labor.tipo)} · ${UI.escapeHtml(labor.predio)}</strong>
          <span class="text-[10.5px] text-[#d7e7c8] block">🚜 ${UI.escapeHtml(labor.agricultor || state.productor.name)} · ${UI.escapeHtml(labor.date)}</span>
          ${labor.obs ? `<p class="text-[10.5px] text-white/70 mt-1">Detalle: ${UI.escapeHtml(labor.obs)}</p>` : ''}
        `;

        document.getElementById('sugPrioridadSelect').value = (labor.sugerencia && labor.sugerencia.prioridad) || 'NORMAL';
        document.getElementById('sugTextoInput').value = (labor.sugerencia && labor.sugerencia.texto) || '';

        const histBox = document.getElementById('sugHistorialBox');
        const histList = document.getElementById('sugHistorialList');
        const histArr = Array.isArray(labor.historialSugerencias) ? labor.historialSugerencias : [];
        if (histArr.length > 0) {
          histBox.style.display = 'block';
          histList.innerHTML = histArr.map(h => `
            <div class="border-b border-white/10 pb-1 last:border-b-0">
              <span class="text-[#B2E32A] font-semibold">${UI.escapeHtml(h.fecha)} · ${UI.escapeHtml(h.accion)}:</span>
              <span class="block text-white/80">${UI.escapeHtml(h.texto)}</span>
            </div>
          `).join('');
        } else {
          histBox.style.display = 'none';
        }

        UI.openModal('modalSugerenciaLabor');
      },

      saveSugerenciaLabor(e) {
        e.preventDefault();
        const laborId = document.getElementById('sugLaborIdInput').value;
        const prioridad = document.getElementById('sugPrioridadSelect').value;
        const texto = document.getElementById('sugTextoInput').value.trim();
        const labor = state.labores.find(l => l.id === laborId);
        if (!labor || !texto) return;

        const isEdit = Boolean(labor.sugerencia && labor.sugerencia.texto);
        const stamp = this.logTrazabilidad('SUGERENCIA', `${labor.tipo} · ${labor.predio}`, `${isEdit ? 'Sugerencia actualizada' : 'Sugerencia emitida'}: ${texto}`);

        if (!Array.isArray(labor.historialSugerencias)) labor.historialSugerencias = [];
        labor.historialSugerencias.unshift({
          fecha: stamp,
          autor: state.agronomo.name,
          prioridad,
          accion: isEdit ? 'Sugerencia editada' : 'Sugerencia emitida',
          texto
        });

        labor.sugerencia = {
          texto,
          prioridad,
          autor: state.agronomo.name,
          fecha: stamp
        };

        StorageService.save(state);
        UI.closeModal('modalSugerenciaLabor');
        renderAll();
        UI.showToast('✅ Sugerencia técnica guardada y visible para el agricultor.');
      },

      renderTrazabilidad() {
        const filterVal = document.getElementById('trazabilidadTipoFilter')?.value || 'ALL';
        const listEl = document.getElementById('agronomoTrazabilidadList');
        if (!listEl) return;

        const filtered = state.trazabilidadTecnica.filter(t => filterVal === 'ALL' || t.tipo === filterVal);
        const colorMap = {
          'AUDITORÍA': 'text-sky-300',
          'SEGUIMIENTO': 'text-[#B2E32A]',
          'SUGERENCIA': 'text-amber-200'
        };

        listEl.innerHTML = filtered.length === 0
          ? '<p class="text-[11px] text-white/55">Sin registros en esta categoría.</p>'
          : filtered.map(t => `
              <div class="bg-white/5 border border-white/10 rounded-xl p-2.5 text-[11px] space-y-0.5">
                <div class="flex items-center justify-between gap-1">
                  <strong class="${colorMap[t.tipo] || 'text-white'}">[${UI.escapeHtml(t.tipo)}] ${UI.escapeHtml(t.referencia)}</strong>
                  <span class="text-[9.5px] text-white/55 shrink-0">${UI.escapeHtml(t.fecha)}</span>
                </div>
                <p class="text-white/80 leading-snug">${UI.escapeHtml(t.detalle)}</p>
              </div>
            `).join('');
      },

      populateRecetaParcels() {
        const sel = document.getElementById('recParcelSelect');
        if (!sel) return;
        sel.innerHTML = state.parcels.map(p => `<option value="${UI.escapeHtml(p.id)}">${UI.escapeHtml(p.name)}</option>`).join('');
      },

      createReceta(e) {
        e.preventDefault();
        const parcelId = document.getElementById('recParcelSelect').value;
        const parcel = state.parcels.find(p => p.id === parcelId);
        const title = document.getElementById('recTitle').value.trim();
        const doseHa = UI.parseNum(document.getElementById('recDoseHa').value, 0);
        const date = document.getElementById('recDate').value;
        const notes = document.getElementById('recNotes').value.trim();

        if (!parcel || !title || doseHa <= 0) {
          UI.showToast('⚠️ Completa la parcela, insumo y dosis válida.');
          return;
        }

        state.recetas.unshift({
          id: 'r' + Date.now(),
          parcelId,
          parcelName: parcel.name,
          title,
          doseHa,
          date,
          notes,
          status: 'PENDIENTE',
          synced: state.isOnline
        });
        this.logTrazabilidad('SUGERENCIA', `Receta: ${parcel.name}`, `Receta publicada: ${title} (${doseHa} kg/ha) para ${date}`);
        StorageService.save(state);
        UI.closeModal('modalNuevaReceta');
        renderAll();
        UI.showToast('📋 Receta agronómica publicada.');
      },

      markRecetaExecuted(id) {
        const r = state.recetas.find(item => item.id === id);
        if (!r) return;
        r.status = 'EJECUTADA';
        this.logTrazabilidad('SEGUIMIENTO', `Receta ejecutada: ${r.parcelName}`, `El agricultor marcó como ejecutada la receta ${r.title}.`);
        StorageService.save(state);
        renderAll();
        UI.showToast('✅ Receta marcada como ejecutada.');
      },

      openEditProfileModal() {
        document.getElementById('editAgroName').value = state.agronomo.name;
        document.getElementById('editAgroSpec').value = state.agronomo.spec;
        document.getElementById('editAgroZone').value = state.agronomo.zone;
        document.getElementById('editAgroReg').value = state.agronomo.reg;
        document.getElementById('editAgroEmail').value = state.agronomo.email;
        UI.openModal('modalEditarPerfil');
      },

      saveProfile(e) {
        e.preventDefault();
        state.agronomo.name = document.getElementById('editAgroName').value.trim();
        state.agronomo.spec = document.getElementById('editAgroSpec').value.trim();
        state.agronomo.zone = document.getElementById('editAgroZone').value.trim();
        state.agronomo.reg = document.getElementById('editAgroReg').value.trim();
        state.agronomo.email = document.getElementById('editAgroEmail').value.trim();
        StorageService.save(state);
        UI.closeModal('modalEditarPerfil');
        AuthModule.applyRoleUI(state.rolActivo);
        renderAll();
        UI.showToast('✅ Perfil profesional actualizado.');
      }
    };

    /**
     * 11. ORQUESTADOR DE RENDERIZADO Y CICLO DE VIDA (Bootstrap)
     */
    function renderAll() {
      SyncEngine.updateNetworkUI();
      PrediosClimaModule.renderParcels();
      BitacoraModule.render();
      BodegaModule.render();
      AgronomoModule.render();
      SyncEngine.renderSqlInspector();
    }

    document.addEventListener('DOMContentLoaded', () => {
      UI.hydrateBrandLogos();

      const recDateInput = document.getElementById('recDate');
      if (recDateInput) recDateInput.value = new Date().toISOString().slice(0, 10);

      // Escuchar eventos reales de red del navegador (Offline-First)
      window.addEventListener('online', () => {
        state.isOnline = true;
        StorageService.save(state);
        SyncEngine.updateNetworkUI();
        PrediosClimaModule.renderWeather();
        UI.showToast('🟢 Conexión a Internet detectada. Sincronizando...');
        SyncEngine.syncAll();
      });

      window.addEventListener('offline', () => {
        state.isOnline = false;
        StorageService.save(state);
        SyncEngine.updateNetworkUI();
        PrediosClimaModule.renderWeather();
        UI.showToast('📡 Conexión perdida: operando en modo Offline-First.');
      });

      // Restaurar sesión activa automáticamente si el usuario ya había ingresado
      try {
        const savedSessionRaw = localStorage.getItem(AppConfig.SESSION_KEY);
        if (savedSessionRaw) {
          const savedSession = JSON.parse(savedSessionRaw);
          if (savedSession && savedSession.rol) {
            state.sesionActiva = savedSession;
            state.rolActivo = savedSession.rol;
            document.getElementById('welcomeScreen').classList.add('hidden-screen');
            document.getElementById('loginScreen').classList.add('hidden-screen');
            document.getElementById('mainAppShell').style.display = 'block';
            AuthModule.applyRoleUI(savedSession.rol);
          }
        }
      } catch (err) {}

      renderAll();
    });
