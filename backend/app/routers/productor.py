from fastapi import APIRouter
from typing import List
from app.schemas import LaborSyncItem, PredioCreate
from app.database import get_db_connection

router = APIRouter(prefix="/api", tags=["Módulo Productor"])

MEMORIA_LABORES = []
MEMORIA_PREDIOS = []


@router.get("/predios")
def obtener_predios():
    conn = get_db_connection()
    if conn:
        try:
            cursor = conn.cursor()
            cursor.execute("SELECT id, nombre_predio, comuna, superficie_hectareas FROM dbo.Predios WHERE estado = 'ACTIVO';")
            rows = cursor.fetchall()
            return [
                {"id": r[0], "name": r[1], "comuna": r[2], "area": float(r[3])}
                for r in rows
            ]
        finally:
            conn.close()
    return MEMORIA_PREDIOS


@router.post("/predios")
def crear_predio(predio: PredioCreate):
    conn = get_db_connection()
    if conn:
        try:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO dbo.Predios (usuario_id, nombre_predio, comuna, superficie_hectareas, estado) VALUES (1, ?, ?, ?, 'ACTIVO');",
                (predio.name, predio.comuna, predio.area)
            )
            conn.commit()
            return {"status": "success", "persisted": "sqlserver"}
        finally:
            conn.close()
    MEMORIA_PREDIOS.append(predio.model_dump())
    return {"status": "success", "persisted": "memory"}


@router.post("/labores/sincronizar")
def sincronizar_labores(labores: List[LaborSyncItem]):
    conn = get_db_connection()
    sincronizados = 0
    if conn:
        try:
            cursor = conn.cursor()
            for item in labores:
                cursor.execute("SELECT COUNT(1) FROM dbo.Labores WHERE id_local_offline = ?;", (item.id,))
                exists = cursor.fetchone()[0]
                if not exists:
                    cursor.execute(
                        "INSERT INTO dbo.Labores (predio_id, id_local_offline, tipo_labor, observacion) VALUES (1, ?, ?, ?);",
                        (item.id, item.tipo, item.obs or "")
                    )
                    sincronizados += 1
            conn.commit()
            return {"status": "success", "sincronizados": sincronizados, "persisted": "sqlserver"}
        finally:
            conn.close()

    ids_existentes = {x["id"] for x in MEMORIA_LABORES}
    for item in labores:
        if item.id not in ids_existentes:
            MEMORIA_LABORES.append(item.model_dump())
            sincronizados += 1
    return {"status": "success", "sincronizados": sincronizados, "persisted": "memory"}
