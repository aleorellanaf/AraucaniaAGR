import sys
import os
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "backend")))
from app.main import app

client = TestClient(app)


def test_health_check():
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "online"


def test_calculo_urea_46_caso_control():
    """Caso de control: 2 ha, 100 kg/ha N, Urea 46% N -> 434.78 kg."""
    payload = {
        "area": 2,
        "unidad_area": "ha",
        "fertilizante_id": "i1",
        "fertilizante_nombre": "Urea Granulada 46%",
        "pct_n": 46,
        "pct_p": 0,
        "pct_k": 0,
        "nitrogeno": 100,
        "fosforo": 0,
        "potasio": 0
    }
    res = client.post("/api/fertilizacion/calcular", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data["cantidad_kg"] == 434.78
    assert data["nutriente_calculado"] == "N"


def test_evitar_division_por_cero():
    payload = {
        "area": 2,
        "fertilizante_id": "i1",
        "pct_n": 0,
        "nitrogeno": 100
    }
    res = client.post("/api/fertilizacion/calcular", json=payload)
    assert res.status_code == 422


def test_area_invalida_negativa():
    payload = {
        "area": -3,
        "fertilizante_id": "i1",
        "pct_n": 46,
        "nitrogeno": 100
    }
    res = client.post("/api/fertilizacion/calcular", json=payload)
    assert res.status_code == 422


def test_sincronizacion_idempotente_offline():
    paquete = [
        {"id": "off_101", "predio": "Fundo Los Robles", "tipo": "Fertilización", "qty": 50, "obs": "Sin señal"}
    ]
    r1 = client.post("/api/labores/sincronizar", json=paquete)
    r2 = client.post("/api/labores/sincronizar", json=paquete)
    assert r1.status_code == 200
    assert r1.json()["sincronizados"] == 1
    assert r2.json()["sincronizados"] == 0
