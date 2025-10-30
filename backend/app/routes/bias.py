# backend/app/routes/bias.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.bias_service import detect_stereoset_bias

router = APIRouter(prefix="/bias", tags=["Bias Detection"])

class BiasRequest(BaseModel):
    text: str


@router.post("/detect")
async def detect_bias(request: BiasRequest):
    try:
        result = detect_stereoset_bias(request.text)
        return {"input": request.text, "bias_result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/health")
async def health_check():
    return {"status": "ok", "message": "StereoSet bias model is loaded and ready!"}
