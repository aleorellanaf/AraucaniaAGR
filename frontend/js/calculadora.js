'use strict';

    /**
     * 9. CALCULADORA DE FERTILIZACIÓN Y DOSIS NPK / POR CULTIVO (CalculadoraModule)
     * Fórmula agronómica: Cantidad (kg) = (Nutriente requerido kg/ha × Área ha × 100) / %Nutriente
     */
    const CalculadoraModule = {
      mode: 'NPK',
      lastCalculation: null,

      setMode(mode) {
        this.mode = mode;
        UI.updatePillGroup(
          '.calc-mode-btn',
          'data-calc-mode',
          mode,
          'calc-mode-btn text-xs font-bold py-2 px-3 rounded-xl bg-[#B2E32A] text-[#0d1f12] transition',
          'calc-mode-btn text-xs font-semibold py-2 px-3 rounded-xl text-white/75 hover:bg-white/10 transition'
        );
        const cropPanel = document.getElementById('calcCropPanel');
        if (cropPanel) {
          cropPanel.style.display = mode === 'CULTIVO' ? 'block' : 'none';
          if (mode === 'CULTIVO') {
            const cropSel = document.getElementById('npkCultivoSelect');
            if (cropSel && cropSel.value) this.handleCropChange(cropSel.value);
          }
        }
      },

      populateSelectors() {
        const insSel = document.getElementById('npkInsumoSelect');
        if (insSel) {
          const prevVal = insSel.value;
          const activeFertilizers = state.insumos.filter(i => i.active);
          insSel.innerHTML = activeFertilizers.map(i =>
            `<option value="${UI.escapeHtml(i.id)}">${UI.escapeHtml(i.name)} (${i.n}-${i.p}-${i.k} · Stock: ${i.stock} ${UI.escapeHtml(i.unit)})</option>`
          ).join('');
          if (prevVal && activeFertilizers.some(i => i.id === prevVal)) {
            insSel.value = prevVal;
          } else if (activeFertilizers.length > 0) {
            this.handleInsumoChange(activeFertilizers[0].id);
          }
        }

        const cropSel = document.getElementById('npkCultivoSelect');
        if (cropSel && cropSel.options.length === 0) {
          cropSel.innerHTML = AppConfig.CROP_PRESETS.map(c =>
            `<option value="${UI.escapeHtml(c.id)}">${UI.escapeHtml(c.name)} (${c.reqN}-${c.reqP}-${c.reqK} ${c.unit})</option>`
          ).join('');
        }
      },

      handleInsumoChange(id) {
        const ins = state.insumos.find(i => i.id === id);
        if (!ins) return;
        document.getElementById('npkPctN').value = ins.n;
        document.getElementById('npkPctP').value = ins.p;
        document.getElementById('npkPctK').value = ins.k;
      },

      handleCropChange(cropId) {
        const crop = AppConfig.CROP_PRESETS.find(c => c.id === cropId);
        if (!crop) return;
        document.getElementById('npkReqN').value = crop.reqN;
        document.getElementById('npkReqP').value = crop.reqP;
        document.getElementById('npkReqK').value = crop.reqK;
        document.getElementById('cropPhenologyBadge').textContent = crop.stage;
        document.getElementById('cropNotesDisplay').textContent = crop.notes;
      },

      calculate(e) {
        e.preventDefault();
        const insId = document.getElementById('npkInsumoSelect').value;
        const area = UI.parseNum(document.getElementById('npkHectareas').value, 0);
        const reqN = UI.parseNum(document.getElementById('npkReqN').value, -1);
        const reqP = UI.parseNum(document.getElementById('npkReqP').value, -1);
        const reqK = UI.parseNum(document.getElementById('npkReqK').value, -1);
        const pctN = UI.parseNum(document.getElementById('npkPctN').value, -1);
        const pctP = UI.parseNum(document.getElementById('npkPctP').value, -1);
        const pctK = UI.parseNum(document.getElementById('npkPctK').value, -1);

        // Validaciones estrictas
        if (area <= 0) {
          UI.showToast('⚠️ Ingresa una superficie válida mayor a 0 hectáreas.');
          return;
        }
        if (reqN < 0 || reqP < 0 || reqK < 0 || (reqN === 0 && reqP === 0 && reqK === 0)) {
          UI.showToast('⚠️ Ingresa al menos un requerimiento nutricional (N, P o K) mayor a 0 kg/ha.');
          return;
        }
        if (pctN < 0 || pctN > 100 || pctP < 0 || pctP > 100 || pctK < 0 || pctK > 100) {
          UI.showToast('⚠️ Los porcentajes NPK del fertilizante deben estar entre 0% y 100%.');
          return;
        }

        // Evaluación por nutriente evitando división por cero
        const candidates = [];
        const uncovered = [];

        if (reqN > 0) {
          if (pctN > 0) candidates.push({ nutrient: 'Nitrógeno (N)', kg: (reqN * area * 100) / pctN });
          else uncovered.push('Nitrógeno (N)');
        }
        if (reqP > 0) {
          if (pctP > 0) candidates.push({ nutrient: 'Fósforo (P)', kg: (reqP * area * 100) / pctP });
          else uncovered.push('Fósforo (P)');
        }
        if (reqK > 0) {
          if (pctK > 0) candidates.push({ nutrient: 'Potasio (K)', kg: (reqK * area * 100) / pctK });
          else uncovered.push('Potasio (K)');
        }

        if (candidates.length === 0) {
          UI.showToast('⚠️ El fertilizante seleccionado tiene 0% de los nutrientes requeridos (evitando división por cero).');
          return;
        }

        // Seleccionar nutriente limitante / principal calculado
        candidates.sort((a, b) => b.kg - a.kg);
        const primary = candidates[0];
        const totalKg = Number(primary.kg.toFixed(2));

        const aporteN = Number(((totalKg * pctN) / 100).toFixed(1));
        const aporteP = Number(((totalKg * pctP) / 100).toFixed(1));
        const aporteK = Number(((totalKg * pctK) / 100).toFixed(1));

        const ins = state.insumos.find(i => i.id === insId);
        const unitLabel = ins ? ins.unit : 'kg';
        const okStock = ins ? ins.stock >= totalKg : true;

        this.lastCalculation = {
          insumoId: insId,
          insumoName: ins ? ins.name : 'Fertilizante',
          totalKg,
          area,
          nutrientCalculated: primary.nutrient
        };

        document.getElementById('npkResultCard').style.display = 'block';
        document.getElementById('npkTotalProducto').textContent = `${totalKg} ${unitLabel}`;
        document.getElementById('npkCalcBasis').textContent = `Base: ${primary.nutrient}`;
        document.getElementById('npkAporteEfectivo').textContent = `${aporteN} N · ${aporteP} P · ${aporteK} K (kg)`;
        document.getElementById('npkAreaSummary').textContent = `Superficie: ${area} ha · Req: ${reqN}-${reqP}-${reqK} kg/ha`;

        const badge = document.getElementById('npkStockCheckBadge');
        badge.textContent = okStock ? '✓ Stock disponible' : '⚠️ Stock insuficiente';
        badge.className = `text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${okStock ? 'bg-[#B2E32A]/15 text-[#B2E32A]' : 'bg-amber-500/20 text-amber-200'}`;

        const alertBox = document.getElementById('npkMultiNutrientAlert');
        if (uncovered.length > 0 || candidates.length > 1) {
          alertBox.style.display = 'block';
          const parts = [];
          if (uncovered.length > 0) {
            parts.push(`Este fertilizante no aporta <strong>${uncovered.join(' ni ')}</strong> (0%). Deberás complementar con otra fuente.`);
          }
          if (candidates.length > 1) {
            parts.push(`La dosis se dimensionó según el requerimiento limitante de <strong>${primary.nutrient}</strong>.`);
          }
          alertBox.innerHTML = `ℹ️ ${parts.join(' ')}`;
        } else {
          alertBox.style.display = 'none';
        }

        if (state.isOnline) {
          SyncEngine.postToApi('/fertilizacion/calcular', {
            area,
            unidad_area: 'ha',
            fertilizante_id: insId,
            nitrogeno: reqN,
            fosforo: reqP,
            potasio: reqK
          });
          SyncEngine.logTransaction('POST /api/fertilizacion/calcular', `CALC NPK (${reqN}-${reqP}-${reqK} kg/ha * ${area} ha) -> ${totalKg} ${unitLabel}`, false);
        }
      },

      reset() {
        const activeParcel = state.parcels.find(p => p.id === state.activeParcelId);
        document.getElementById('npkHectareas').value = activeParcel ? activeParcel.area : 2;
        document.getElementById('npkReqN').value = 100;
        document.getElementById('npkReqP').value = 0;
        document.getElementById('npkReqK').value = 0;
        const insSel = document.getElementById('npkInsumoSelect');
        if (insSel && insSel.value) this.handleInsumoChange(insSel.value);
        document.getElementById('npkResultCard').style.display = 'none';
        this.lastCalculation = null;
        UI.showToast('🔄 Calculadora reiniciada a valores iniciales.');
      },

      sendToBitacora() {
        if (!this.lastCalculation) return;
        AuthModule.switchTab('bitacora');
        document.getElementById('laborTipoSelect').value = 'Fertilización';
        if (this.lastCalculation.insumoId) {
          document.getElementById('laborInsumoSelect').value = this.lastCalculation.insumoId;
        }
        document.getElementById('laborQtyInput').value = this.lastCalculation.totalKg;
        document.getElementById('laborObsInput').value = `Dosis calculada (${this.lastCalculation.nutrientCalculated}) para ${this.lastCalculation.area} ha`;
        UI.showToast('📋 Cálculo cargado en el formulario de Bitácora.');
      }
    };
