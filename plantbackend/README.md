# Plant 项目说明

## 目录结构

```text
plant/
├─ frontend/
│  ├─ index.html
│  ├─ app.js
│  └─ style.css
└─ plantbackend/
   ├─ app.py
   ├─ config.py
   ├─ model_service.py
   ├─ schemas.py
   ├─ class_names.json
   ├─ requirements.txt
   ├─ .env.example
   └─ models/
      ├─ best.onnx
      └─ best(1).onnx
```

## 启动顺序

1. 先启动后端 `8000`
2. 再启动前端 `5500`
3. 浏览器打开前端网址
4. 在页面中选择文件识别、摄像头识别或录屏识别
5. 如需切换模型，在前端页面选择对应 AI 模型后再识别

---

## Windows 版

### 1. 启动后端

进入后端目录：

```powershell
cd C:\Users\36451\Desktop\plant\plantbackend
```

第一次使用先创建虚拟环境并安装依赖：

```powershell
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
```

启动后端：

```powershell
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

后端访问地址：

- 后端首页：http://127.0.0.1:8000/
- 健康检查：http://127.0.0.1:8000/health
- 接口文档：http://127.0.0.1:8000/docs
- 模型列表：http://127.0.0.1:8000/models

### 2. 启动前端

进入前端目录：

```powershell
cd C:\Users\36451\Desktop\plant\frontend
```

启动静态页面服务：

```powershell
python -m http.server 5500
```

前端访问地址：

- 前端页面：http://127.0.0.1:5500

---

## WSL/linux 版

### 1. 启动后端

进入后端目录：

```bash
cd /mnt/c/Users/36451/Desktop/plant/plantbackend
```

第一次使用先创建虚拟环境并安装依赖：

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
```

启动后端：

```bash
python3 -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

后端访问地址：

- 后端首页：http://127.0.0.1:8000/
- 健康检查：http://127.0.0.1:8000/health
- 接口文档：http://127.0.0.1:8000/docs
- 模型列表：http://127.0.0.1:8000/models

### 2. 启动前端

进入前端目录：

```bash
cd /mnt/c/Users/36451/Desktop/plant/frontend
```

启动静态页面服务：

```bash
python3 -m http.server 5500
```

前端访问地址：

- 前端页面：http://127.0.0.1:5500

---

## 配置说明

后端主要配置在 `plantbackend/.env.example` 对应的环境变量里：

- `MODEL_PATH`：默认模型路径
- `MODELS_DIR`：模型目录
- `CLASS_NAMES_PATH`：类别名称 JSON 路径
- `ALLOWED_ORIGINS`：允许访问后端的前端地址
- `MODEL_INPUT_WIDTH` / `MODEL_INPUT_HEIGHT`：模型输入尺寸
- `CONFIDENCE_THRESHOLD`：置信度阈值
- `IOU_THRESHOLD`：NMS 阈值

## 说明

- 前端现在已经从 `plantbackend` 中移出，放在 `plant/frontend`
- 前后端是分开启动的，不要直接双击 HTML 文件
- 请通过 `http.server` 打开前端，否则脚本和接口请求容易出问题
- 如果模型文件为空，或模型类别数与 `class_names.json` 不匹配，预测会失败
