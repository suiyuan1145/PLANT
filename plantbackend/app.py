from typing import Optional

from fastapi import FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from model_service import ModelService
from schemas import (
    HealthData,
    HealthResponse,
    ModelsData,
    ModelsResponse,
    PredictData,
    PredictResponse,
)


# 创建 FastAPI 应用，前端会通过这里暴露的接口访问后端。
app = FastAPI(
    title=settings.api_title,
    version=settings.api_version,
    description="Backend service for plant disease classification with ONNX.",
)

# 配置跨域，允许前端页面从其他地址访问这个后端。
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model_service = ModelService()


def build_health_response() -> HealthResponse:
    # 健康检查接口统一返回当前服务状态和模型加载状态。
    available_models = model_service.available_models()
    return HealthResponse(
        success=True,
        message="service available",
        data=HealthData(
            status="ok",
            model_loaded=model_service.is_ready,
            model_error=model_service.load_error,
            current_model=model_service.current_model_name,
            available_models=available_models,
        ),
    )


def build_models_response(message: str = "models available") -> ModelsResponse:
    return ModelsResponse(
        success=True,
        message=message,
        data=ModelsData(
            current_model=model_service.current_model_name,
            available_models=model_service.available_models(),
        ),
    )


@app.get("/", response_model=HealthResponse)
def root() -> HealthResponse:
    return build_health_response()


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return build_health_response()


@app.get("/models", response_model=ModelsResponse)
def list_models() -> ModelsResponse:
    return build_models_response()


@app.post("/models/select", response_model=ModelsResponse)
def select_model(model_name: str = Query(..., description="Model filename in models directory")) -> ModelsResponse:
    try:
        selected_model = model_service.set_active_model(model_name)
    except RuntimeError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return build_models_response(message=f"selected model: {selected_model}")


@app.post("/predict", response_model=PredictResponse)
async def predict(
    file: UploadFile = File(...),
    model_name: Optional[str] = Query(default=None, description="Optional model filename override"),
) -> PredictResponse:
    # 这里只接收图片文件，前端通过 FormData 的 file 字段上传。
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image uploads are supported.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        # 调用模型服务完成预处理、推理和结果整理。
        prediction = model_service.predict(image_bytes, model_name=model_name)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    # 返回统一结构，方便前端直接显示文件名、类别、置信度和检测框。
    return PredictResponse(
        success=True,
        message="prediction completed",
        data=PredictData(
            filename=file.filename or "unknown",
            model_name=prediction.get("model_name"),
            predicted_class=prediction["predicted_class"],
            predicted_index=prediction["predicted_index"],
            confidence=prediction["confidence"],
            top_predictions=prediction["top_predictions"],
            detections=prediction["detections"],
        ),
    )
