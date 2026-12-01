from pydantic import BaseModel, Field
from typing import Optional


class CalculoNPKRequest(BaseModel):
    area: float = Field(..., gt=0, description="Superficie a fertilizar en hectáreas")
    unidad_area: str = Field(default="ha", description="Unidad de superficie")
    fertilizante_id: str = Field(..., min_length=1)
    fertilizante_nombre: str = Field(default="Fertilizante")
    pct_n: float = Field(default=0.0, ge=0, le=100)
    pct_p: float = Field(default=0.0, ge=0, le=100)
    pct_k: float = Field(default=0.0, ge=0, le=100)
    nitrogeno: float = Field(default=0.0, ge=0)
    fosforo: float = Field(default=0.0, ge=0)
    potasio: float = Field(default=0.0, ge=0)


class LaborSyncItem(BaseModel):
    id: str = Field(..., min_length=1)
    predio: str = Field(..., min_length=1)
    tipo: str = Field(..., min_length=1)
    insumo: Optional[str] = ""
    qty: float = Field(default=0.0, ge=0)
    obs: Optional[str] = ""
    date: str = Field(default="")


class PredioCreate(BaseModel):
    name: str = Field(..., min_length=1)
    comuna: str = Field(..., min_length=1)
    area: float = Field(..., gt=0)
    crop: str = Field(..., min_length=1)
    obs: Optional[str] = ""
    lat: Optional[float] = None
    lng: Optional[float] = None
