from typing import List, Optional

from pydantic import BaseModel, Field


# 单个候选分类项，前端会用它展示 Top 预测列表和检测框。
class PredictionItem(BaseModel):
    label: str
    confidence: float
    bbox: Optional[List[float]] = None


# 健康检查接口中的 data 部分。
class HealthData(BaseModel):
    status: str = Field(..., examples=["ok"])
    model_loaded: bool = Field(..., examples=[True])
    model_error: Optional[str] = Field(default=None, examples=[None])
    current_model: Optional[str] = Field(default=None, examples=["best.onnx"])
    available_models: List[str] = Field(default_factory=list)


# 健康检查接口的统一返回格式。
class HealthResponse(BaseModel):
    success: bool
    message: str
    data: HealthData


# 模型列表接口中的 data 部分。
class ModelsData(BaseModel):
    current_model: Optional[str]
    available_models: List[str]


class ModelsResponse(BaseModel):
    success: bool
    message: str
    data: ModelsData


# 图片识别接口中的 data 部分。
class PredictData(BaseModel):
    filename: str
    model_name: Optional[str] = None
    predicted_class: str
    predicted_index: int
    confidence: float
    top_predictions: List[PredictionItem]
    detections: List[PredictionItem]


# 图片识别接口的统一返回格式。
class PredictResponse(BaseModel):
    success: bool
    message: str
    data: PredictData
