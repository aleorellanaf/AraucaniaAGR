from fastapi import APIRouter, HTTPException
from app.schemas import CalculoNPKRequest

router = APIRouter(prefix="/api", tags=["Módulo Agrónomo"])

CULTIVOS_CONFIGURABLES = [
    {
        "id": "crop_papa",
        "cultivo": "Papa (Solanum tuberosum)",
        "requerimiento_n": 120.0,
        "requerimiento_p": 90.0,
        "requerimiento_k": 140.0,
        "unidad": "kg/ha",
        "etapa_fenologica": "Siembra y Aporca",
        "observaciones": "Valores referenciales configurables desde base de datos."
    },
    {
        "id": "crop_trigo",
        "cultivo": "Trigo de Invierno / Primavera",
        "requerimiento_n": 140.0,
        "requerimiento_p": 60.0,
        "requerimiento_k": 40.0,
        "unidad": "kg/ha",
        "etapa_fenologica": "Macolla / Encañado",
        "observaciones": "Fraccionar nitrógeno evitando lluvias intensas."
    }
]


@router.get("/cultivos")
def listar_cultivos():
    return {"status": "success", "cultivos": CULTIVOS_CONFIGURABLES}


@router.post("/fertilizacion/calcular")
def calcular_fertilizacion(req: CalculoNPKRequest):
    """
    Fórmula base:
    Cantidad de fertilizante (kg) = (Nutriente requerido kg/ha * Área ha * 100) / % Nutriente
    """
    if req.nitrogeno == 0 and req.fosforo == 0 and req.potasio == 0:
        raise HTTPException(
            status_code=400,
            detail="Debe ingresar al menos un requerimiento nutricional (N, P o K) mayor a 0."
        )

    candidatos = []
    no_cubiertos = []

    if req.nitrogeno > 0:
        if req.pct_n > 0:
            candidatos.append(("N", (req.nitrogeno * req.area * 100.0) / req.pct_n))
        else:
            no_cubiertos.append("N")

    if req.fosforo > 0:
        if req.pct_p > 0:
            candidatos.append(("P", (req.fosforo * req.area * 100.0) / req.pct_p))
        else:
            no_cubiertos.append("P")

    if req.potasio > 0:
        if req.pct_k > 0:
            candidatos.append(("K", (req.potasio * req.area * 100.0) / req.pct_k))
        else:
            no_cubiertos.append("K")

    if not candidatos:
        raise HTTPException(
            status_code=422,
            detail="El fertilizante seleccionado tiene 0% en los nutrientes requeridos (división por cero evitada)."
        )

    candidatos.sort(key=lambda x: x[1], reverse=True)
    nutriente_principal, cantidad_kg = candidatos[0]
    cantidad_redondeada = round(cantidad_kg, 2)

    return {
        "status": "success",
        "fertilizante": req.fertilizante_nombre,
        "area": req.area,
        "unidad_area": req.unidad_area,
        "cantidad_kg": cantidad_redondeada,
        "nutriente_calculado": nutriente_principal,
        "nutrientes_no_cubiertos": no_cubiertos,
        "aporte_efectivo_kg": {
            "N": round((cantidad_redondeada * req.pct_n) / 100.0, 2),
            "P": round((cantidad_redondeada * req.pct_p) / 100.0, 2),
            "K": round((cantidad_redondeada * req.pct_k) / 100.0, 2)
        }
    }
