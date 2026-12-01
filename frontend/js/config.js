'use strict';

    /**
     * 1. CONFIGURACIÓN GLOBAL Y DATOS INICIALES (Config)
     */
    const AppConfig = Object.freeze({
      STORAGE_KEY: 'araucania_agr_state_v5',
      SESSION_KEY: 'araucania_sesion_local',
      API_BASE_URL: 'http://localhost:8000/api',
      COMUNAS_COORDS: {
        Temuco: { lat: -38.7359, lng: -72.5904 },
        Labranza: { lat: -38.7654, lng: -72.7521 },
        Boyeco: { lat: -38.6882, lng: -72.6425 },
        Vilcún: { lat: -38.6686, lng: -72.2261 }
      },
      WEATHER_PROFILES: {
        Temuco: { temp: 18, cond: 'Parcialmente nublado', icon: '⛅', rain: 20, hum: 68, wind: 14, soil: 'Óptimo' },
        Labranza: { temp: 17, cond: 'Nublado parcial', icon: '🌥️', rain: 25, hum: 72, wind: 16, soil: 'Húmedo' },
        Boyeco: { temp: 16, cond: 'Brisa fresca', icon: '🌦️', rain: 65, hum: 82, wind: 26, soil: 'Saturado' },
        Vilcún: { temp: 2, cond: 'Despejado frío', icon: '❄️', rain: 10, hum: 64, wind: 11, soil: 'Frío' }
      },
      // Requerimientos referenciales configurables por cultivo (editable en BD/Agrónomo)
      CROP_PRESETS: [
        {
          id: 'crop_papa',
          name: 'Papa (Solanum tuberosum)',
          reqN: 120,
          reqP: 90,
          reqK: 140,
          unit: 'kg/ha',
          stage: 'Siembra y Aporca',
          notes: 'Valores referenciales configurables. Ajustar según análisis de suelo del predio.'
        },
        {
          id: 'crop_trigo',
          name: 'Trigo de Invierno / Primavera',
          reqN: 140,
          reqP: 60,
          reqK: 40,
          unit: 'kg/ha',
          stage: 'Macolla / Encañado',
          notes: 'Fraccionar nitrógeno en cobertura evitando lluvias intensas para reducir lixiviación.'
        },
        {
          id: 'crop_avena',
          name: 'Avena Forrajera / Grano',
          reqN: 90,
          reqP: 45,
          reqK: 30,
          unit: 'kg/ha',
          stage: 'Establecimiento',
          notes: 'Parámetros referenciales iniciales; calibrar con recomendación del agrónomo.'
        },
        {
          id: 'crop_hortalizas',
          name: 'Hortalizas de Hoja / Invernadero',
          reqN: 100,
          reqP: 50,
          reqK: 80,
          unit: 'kg/ha',
          stage: 'Desarrollo Vegetativo',
          notes: 'Parámetros base configurables según especie hortícola y riego.'
        }
      ],
      DEFAULT_STATE: {
        isOnline: true,
        rolActivo: 'AGRICULTOR',
        selectedLoginRole: 'AGRICULTOR',
        sesionActiva: null,
        activeTab: 'predio',
        activeParcelId: 'p1',
        productor: {
          name: 'José González',
          email: 'jgonzalez@prediorobles.cl',
          comuna: 'Temuco'
        },
        agronomo: {
          name: 'Ing. Duane Fuentes',
          spec: 'Cultivos Anuales y Fertilización',
          zone: 'Temuco · Labranza',
          reg: 'SAG-ARA-2048',
          email: 'dfuentes@araucaniaagr.cl'
        },
        thresholds: { frost: 2, heat: 28, rain: 60, wind: 25 },
        parcels: [
          {
            id: 'p1',
            name: 'Fundo Los Robles · Temuco',
            area: 4.5,
            crop: 'Papa',
            comuna: 'Temuco',
            obs: 'Suelo franco-arenoso con buen drenaje, sector norte.',
            lat: -38.7359,
            lng: -72.5904,
            gpsDate: '20/11/2026',
            owner: 'José González',
            synced: true
          },
          {
            id: 'p2',
            name: 'Parcela Santa Elena · Labranza',
            area: 3.2,
            crop: 'Trigo',
            comuna: 'Labranza',
            obs: 'Cuartel plano con acceso por camino principal.',
            lat: -38.7654,
            lng: -72.7521,
            gpsDate: '21/11/2026',
            owner: 'José González',
            synced: true
          },
          {
            id: 'p3',
            name: 'Hijuela El Maitén · Boyeco',
            area: 2.8,
            crop: 'Avena',
            comuna: 'Boyeco',
            obs: 'Terreno cercano a estero, vigilar humedad en invierno.',
            lat: -38.6882,
            lng: -72.6425,
            gpsDate: '22/11/2026',
            owner: 'José González',
            synced: true
          }
        ],
        insumos: [
          {
            id: 'i1',
            name: 'Urea Granulada 46%',
            category: 'Fertilizantes',
            stock: 350,
            min: 80,
            unit: 'kg',
            n: 46,
            p: 0,
            k: 0,
            expiry: '2027-08-15',
            active: true,
            synced: true
          },
          {
            id: 'i2',
            name: 'Superfosfato Triple',
            category: 'Fertilizantes',
            stock: 65,
            min: 75,
            unit: 'kg',
            n: 0,
            p: 46,
            k: 0,
            expiry: '2027-05-10',
            active: true,
            synced: true
          },
          {
            id: 'i3',
            name: 'Semilla Papa Karú INIA',
            category: 'Semillas',
            stock: 18,
            min: 10,
            unit: 'sacos',
            n: 0,
            p: 0,
            k: 0,
            expiry: '2026-12-20',
            active: true,
            synced: true
          }
        ],
        movimientos: [
          {
            id: 'm1',
            insumo: 'Urea Granulada 46%',
            tipo: 'Salida',
            qty: 50,
            unit: 'kg',
            motivo: 'Fertilización · Fundo Los Robles · Temuco',
            date: 'Ayer · 10:15',
            synced: true
          },
          {
            id: 'm2',
            insumo: 'Superfosfato Triple',
            tipo: 'Entrada',
            qty: 100,
            unit: 'kg',
            motivo: 'Compra distribuidor regional',
            date: '22/11/2026',
            synced: true
          }
        ],
        labores: [
          {
            id: 'l1',
            predio: 'Fundo Los Robles · Temuco',
            agricultor: 'José González',
            tipo: 'Fertilización',
            insumo: 'Urea Granulada 46% (kg)',
            qty: 50,
            obs: 'Aplicación parcial en cobertura con humedad adecuada.',
            date: 'Ayer · 10:15',
            synced: true,
            sugerencia: {
              texto: 'Excelente ventana de aplicación. Realizar un riego suave en las próximas 24 horas para favorecer la incorporación del nitrógeno.',
              prioridad: 'NORMAL',
              autor: 'Ing. Duane Fuentes',
              fecha: 'Ayer · 14:20'
            },
            historialSugerencias: [
              {
                fecha: 'Ayer · 14:20',
                autor: 'Ing. Duane Fuentes',
                prioridad: 'NORMAL',
                accion: 'Sugerencia emitida',
                texto: 'Excelente ventana de aplicación. Realizar un riego suave en las próximas 24 horas para favorecer la incorporación del nitrógeno.'
              }
            ]
          },
          {
            id: 'l2',
            predio: 'Parcela Santa Elena · Labranza',
            agricultor: 'José González',
            tipo: 'Siembra',
            insumo: '',
            qty: 0,
            obs: 'Siembra directa completada sin novedades.',
            date: '21/11/2026',
            synced: true,
            sugerencia: null,
            historialSugerencias: []
          }
        ],
        recetas: [
          {
            id: 'r1',
            parcelId: 'p1',
            parcelName: 'Fundo Los Robles · Temuco',
            title: 'Urea Granulada 46%',
            doseHa: 120,
            date: '2026-11-28',
            notes: 'Aplicar en horas de la mañana con viento bajo 15 km/h y suelo húmedo.',
            status: 'PENDIENTE',
            synced: true
          }
        ],
        auditorias: [
          {
            id: 'aud1',
            targetType: 'Predio',
            targetId: 'p1',
            targetName: 'Fundo Los Robles · Temuco',
            fecha: '2026-11-25',
            estado: 'APROBADA',
            hallazgos: 'Drenaje operativo y registros de fertilización al día según protocolo técnico.',
            accionesCorrectivas: 'Mantener monitoreo de humedad tras precipitaciones.',
            auditor: 'Ing. Duane Fuentes',
            synced: true,
            historial: [{ fecha: '25/11/2026 11:30', accion: 'Auditoría creada · Estado: Aprobada' }]
          },
          {
            id: 'aud2',
            targetType: 'Labor',
            targetId: 'l2',
            targetName: 'Siembra · Parcela Santa Elena · Labranza',
            fecha: '2026-11-26',
            estado: 'EN_REVISION',
            hallazgos: 'Verificando densidad de semilla utilizada y humedad de cama de siembra.',
            accionesCorrectivas: 'Confirmar dosis de semilla en próxima visita.',
            auditor: 'Ing. Duane Fuentes',
            synced: true,
            historial: [{ fecha: '26/11/2026 09:00', accion: 'Auditoría iniciada · Estado: En Revisión' }]
          }
        ],
        seguimientos: [
          {
            id: 'seg1',
            predioId: 'p1',
            predioName: 'Fundo Los Robles · Temuco',
            laborId: 'l1',
            laborRef: 'Fertilización · Ayer · 10:15',
            fecha: '2026-11-26',
            estadoAvance: 'ÓPTIMO',
            observaciones: 'Vigor foliar uniforme tras fertilización parcial con Urea 46%. Sin síntomas de estrés hídrico.',
            proximaRevision: '2026-12-03',
            responsable: 'Ing. Duane Fuentes',
            synced: true,
            historial: [{ fecha: '26/11/2026 10:05', accion: 'Seguimiento registrado · Estado: Óptimo' }]
          }
        ],
        trazabilidadTecnica: [
          {
            id: 'tr1',
            tipo: 'AUDITORÍA',
            referencia: 'Fundo Los Robles · Temuco',
            detalle: 'Auditoría aprobada: Drenaje operativo y registros de fertilización al día.',
            autor: 'Ing. Duane Fuentes',
            fecha: '25/11/2026 11:30'
          },
          {
            id: 'tr2',
            tipo: 'SUGERENCIA',
            referencia: 'Labor Fertilización · Fundo Los Robles',
            detalle: 'Sugerencia enviada al agricultor sobre riego ligero post-fertilización.',
            autor: 'Ing. Duane Fuentes',
            fecha: '25/11/2026 14:20'
          },
          {
            id: 'tr3',
            tipo: 'SEGUIMIENTO',
            referencia: 'Fundo Los Robles · Temuco',
            detalle: 'Seguimiento registrado (Estado: Óptimo) asociado a labor de fertilización.',
            autor: 'Ing. Duane Fuentes',
            fecha: '26/11/2026 10:05'
          }
        ]
      }
    });
