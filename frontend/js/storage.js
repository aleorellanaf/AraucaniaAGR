'use strict';

    /**
     * 2. CAPA DE PERSISTENCIA LOCAL (StorageService)
     */
    const StorageService = {
      load() {
        const base = JSON.parse(JSON.stringify(AppConfig.DEFAULT_STATE));
        try {
          const raw = localStorage.getItem(AppConfig.STORAGE_KEY);
          if (!raw) return base;
          const parsed = JSON.parse(raw);
          return {
            ...base,
            ...parsed,
            productor: { ...base.productor, ...(parsed.productor || {}) },
            agronomo: { ...base.agronomo, ...(parsed.agronomo || {}) },
            thresholds: { ...base.thresholds, ...(parsed.thresholds || {}) },
            parcels: Array.isArray(parsed.parcels) && parsed.parcels.length ? parsed.parcels : base.parcels,
            insumos: Array.isArray(parsed.insumos) && parsed.insumos.length ? parsed.insumos : base.insumos,
            movimientos: Array.isArray(parsed.movimientos) ? parsed.movimientos : base.movimientos,
            labores: Array.isArray(parsed.labores) ? parsed.labores : base.labores,
            recetas: Array.isArray(parsed.recetas) ? parsed.recetas : base.recetas,
            auditorias: Array.isArray(parsed.auditorias) ? parsed.auditorias : base.auditorias,
            seguimientos: Array.isArray(parsed.seguimientos) ? parsed.seguimientos : base.seguimientos,
            trazabilidadTecnica: Array.isArray(parsed.trazabilidadTecnica) ? parsed.trazabilidadTecnica : base.trazabilidadTecnica
          };
        } catch (err) {
          console.warn('Error leyendo caché local, usando estado base:', err);
          return base;
        }
      },

      save(currentState) {
        try {
          localStorage.setItem(AppConfig.STORAGE_KEY, JSON.stringify(currentState));
        } catch (err) {
          console.warn('No se pudo persistir en localStorage:', err);
        }
      }
    };

    let state = StorageService.load();
