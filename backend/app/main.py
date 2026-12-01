from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import productor, agronomo

app = FastAPI(
    title="AraucaníaAGR API",
    description="Backend modular Offline-First para Productores y Agrónomos de La Araucanía",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(productor.router)
app.include_router(agronomo.router)


@app.get("/")
def health_check():
    return {
        "status": "online",
        "servicio": "AraucaníaAGR API",
        "modulos": ["Productor", "Agrónomo", "Calculadora NPK"]
    }
