import os
from dataclasses import dataclass
from pathlib import Path
from typing import List, Optional


BASE_DIR = Path(__file__).resolve().parent


def _read_allowed_origins() -> List[str]:
    # 从环境变量里读取允许访问后端的前端地址，多个地址用逗号分隔。
    raw = os.getenv("ALLOWED_ORIGINS", "*")
    origins = [item.strip() for item in raw.split(",") if item.strip()]
    return origins or ["*"]


@dataclass(frozen=True)
class Settings:
    # 这些配置决定了接口标题、模型目录、默认模型、类别文件位置和输入尺寸。
    api_title: str = os.getenv("API_TITLE", "Plant Disease Detection API")
    api_version: str = os.getenv("API_VERSION", "1.0.0")
    models_dir: str = os.getenv(
        "MODELS_DIR",
        str(BASE_DIR / "models"),
    )
    default_model_name: str = os.getenv("DEFAULT_MODEL_NAME", "best.onnx")
    model_path: str = os.getenv(
        "MODEL_PATH",
        str(BASE_DIR / "models" / os.getenv("DEFAULT_MODEL_NAME", "best.onnx")),
    )
    class_names_path: str = os.getenv(
        "CLASS_NAMES_PATH",
        str(BASE_DIR / "class_names.json"),
    )
    input_width: int = int(os.getenv("MODEL_INPUT_WIDTH", "640"))
    input_height: int = int(os.getenv("MODEL_INPUT_HEIGHT", "640"))
    top_k: int = int(os.getenv("TOP_K", "3"))
    confidence_threshold: float = float(os.getenv("CONFIDENCE_THRESHOLD", "0.10"))
    iou_threshold: float = float(os.getenv("IOU_THRESHOLD", "0.45"))
    allowed_origins: Optional[List[str]] = None


# 统一导出 settings，其他文件直接导入使用即可。
settings = Settings(allowed_origins=_read_allowed_origins())
