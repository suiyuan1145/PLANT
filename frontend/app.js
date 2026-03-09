const CURRENT_HOST = window.location.hostname || "127.0.0.1";
const API_BASE_URL = `http://${CURRENT_HOST}:8000`;
const MAX_UPLOAD_EDGE = 1280;
const REALTIME_INTERVAL_MS = 900;
const REALTIME_UPLOAD_EDGE = 768;

const CLASS_NAME_MAP = {
  "Apple Scab Leaf": "苹果黑星病叶",
  "Apple leaf": "苹果健康叶",
  "Apple rust leaf": "苹果锈病叶",
  "Bell_pepper leaf": "甜椒健康叶",
  "Bell_pepper leaf spot": "甜椒叶斑病",
  "Blueberry leaf": "蓝莓叶片",
  "Cherry leaf": "樱桃叶片",
  "Corn Gray leaf spot": "玉米灰斑病",
  "Corn leaf blight": "玉米叶枯病",
  "Corn rust leaf": "玉米锈病叶",
  "Peach leaf": "桃树叶片",
  "Potato leaf": "马铃薯健康叶",
  "Potato leaf early blight": "马铃薯早疫病",
  "Potato leaf late blight": "马铃薯晚疫病",
  "Raspberry leaf": "覆盆子叶片",
  "Soyabean leaf": "大豆叶片",
  "Soybean leaf": "黄豆叶片",
  "Squash Powdery mildew leaf": "南瓜白粉病叶",
  "Strawberry leaf": "草莓叶片",
  "Tomato Early blight leaf": "番茄早疫病",
  "Tomato Septoria leaf spot": "番茄斑点病",
  "Tomato leaf": "番茄健康叶",
  "Tomato leaf bacterial spot": "番茄细菌性斑点病",
  "Tomato leaf late blight": "番茄晚疫病",
  "Tomato leaf mosaic virus": "番茄花叶病毒病",
  "Tomato leaf yellow virus": "番茄黄化病毒病",
  "Tomato mold leaf": "番茄霉叶病",
  "Tomato two spotted spider mites leaf": "番茄二斑叶螨",
  "grape leaf": "葡萄健康叶",
  "grape leaf black rot": "葡萄黑腐病",
  "No detection": "未检测到明显病害目标"
};

const DISEASE_INFO = {
  "Apple Scab Leaf": { summary: "苹果黑星病会导致叶片出现暗色病斑，严重时影响叶片光合作用和果实品质。", advice: ["及时清理病叶和落叶，减少病源残留。", "保持果园通风，避免高湿环境持续。", "在发病初期按说明使用针对性杀菌剂。"] },
  "Apple rust leaf": { summary: "苹果锈病常表现为叶片橙黄色病斑，扩展后影响叶片正常生长。", advice: ["移除病叶，降低病原传播机会。", "加强通风和光照管理。", "在病害初期采取针对性药剂防治。"] },
  "Bell_pepper leaf spot": { summary: "甜椒叶斑病会在叶片形成斑点和坏死区域，影响植株长势。", advice: ["避免叶面长期积水。", "及时摘除严重病叶。", "合理轮作并做好病害预防。"] },
  "Corn Gray leaf spot": { summary: "玉米灰斑病会形成灰褐色长条状病斑，严重时会降低产量。", advice: ["控制种植密度，改善田间通风。", "发病后清除病残体。", "必要时使用适合玉米的杀菌措施。"] },
  "Corn leaf blight": { summary: "玉米叶枯病会导致叶片干枯、病斑扩展，影响光合作用。", advice: ["及时清理病叶和残株。", "合理施肥，增强植株抗病力。", "根据田间情况采取药剂防治。"] },
  "Corn rust leaf": { summary: "玉米锈病常见橙褐色孢子堆，严重时会削弱植株生长。", advice: ["加强田间巡查，及早处理病叶。", "避免偏施氮肥。", "在高发期提前做好病害预防。"] },
  "Potato leaf early blight": { summary: "马铃薯早疫病会在叶片形成同心轮纹病斑，影响叶片功能。", advice: ["及时清除病叶和病株。", "避免长期高湿和积水。", "轮作种植并做好杀菌管理。"] },
  "Potato leaf late blight": { summary: "马铃薯晚疫病扩展快、危害重，叶片会迅速坏死。", advice: ["发现后尽快隔离严重病株。", "减少田间湿度和积水。", "及时采取针对性防治措施。"] },
  "Squash Powdery mildew leaf": { summary: "白粉病会在叶片表面形成白色粉状层，影响植株养分积累。", advice: ["及时清理病叶。", "改善通风和透光条件。", "必要时喷施针对白粉病的药剂。"] },
  "Tomato Early blight leaf": { summary: "番茄早疫病常见褐色轮纹病斑，严重时会导致叶片提前脱落。", advice: ["及时摘除病叶。", "避免叶片长期潮湿。", "发病初期及时处理，防止扩展。"] },
  "Tomato Septoria leaf spot": { summary: "番茄斑点病会造成密集小斑点，影响叶片活力。", advice: ["减少叶面喷水。", "及时清除病叶残体。", "做好轮作和病害预防。"] },
  "Tomato leaf bacterial spot": { summary: "番茄细菌性斑点病会导致小型水渍状病斑，严重时叶片发黄。", advice: ["避免机械损伤和雨后操作。", "加强种苗卫生管理。", "及时清除病残体并注意防护。"] },
  "Tomato leaf late blight": { summary: "番茄晚疫病扩展迅速，叶片常出现大面积水渍状坏死。", advice: ["发现早期症状后尽快处理。", "降低湿度并加强通风。", "重病植株及时隔离。"] },
  "Tomato leaf mosaic virus": { summary: "番茄花叶病毒病常造成叶片斑驳、皱缩和长势减弱。", advice: ["及时移除疑似病株。", "工具消毒，减少接触传播。", "加强媒介昆虫防控。"] },
  "Tomato leaf yellow virus": { summary: "番茄黄化病毒病会引起叶片发黄卷曲，影响开花结果。", advice: ["优先控制白粉虱等传播媒介。", "及时清理病株，防止扩散。", "加强田间卫生和隔离管理。"] },
  "Tomato mold leaf": { summary: "番茄霉叶病多在高湿环境下发生，叶片背面常见霉层。", advice: ["降低棚内湿度。", "保证通风换气。", "发病初期及时采取处理措施。"] },
  "Tomato two spotted spider mites leaf": { summary: "二斑叶螨会导致叶片失绿、斑驳，严重时叶片干枯。", advice: ["重点检查叶片背面虫害。", "清除受害严重叶片。", "根据情况采取螨类防治措施。"] },
  "grape leaf black rot": { summary: "葡萄黑腐病会引起叶片和果实病斑，影响产量与品质。", advice: ["及时清除病残枝叶和落果。", "加强果园通风透光。", "发病季节做好预防性管理。"] },
  "No detection": { summary: "当前图片中未检测到明显的病害目标，可能是图片不清晰、叶片过小或目标不在模型识别范围内。", advice: ["尽量拍摄清晰、近距离的叶片照片。", "保证光线充足，避免严重反光。", "可更换角度后重新识别。"] }
};

const DEFAULT_INFO = {
  summary: "当前类别暂无详细说明，可结合叶片病斑颜色、形态和扩散情况进行人工复核。",
  advice: ["建议重新拍摄更清晰的叶片图片。", "结合植株整体状态进行判断。", "必要时咨询农业技术人员。"]
};

const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const resultImage = document.getElementById("resultImage");
const overlayCanvas = document.getElementById("overlayCanvas");
const heatmapCanvas = document.getElementById("heatmapCanvas");
const uploadPlaceholder = document.getElementById("uploadPlaceholder");
const predictButton = document.getElementById("predictButton");
const resetButton = document.getElementById("resetButton");
const thresholdSlider = document.getElementById("thresholdSlider");
const thresholdValue = document.getElementById("thresholdValue");
const viewBoxesButton = document.getElementById("viewBoxesButton");
const viewHeatmapButton = document.getElementById("viewHeatmapButton");
const visualNote = document.getElementById("visualNote");
const statusText = document.getElementById("statusText");
const resultSection = document.getElementById("resultSection");
const resultCard = document.querySelector(".result-card");
const resultLabel = document.getElementById("resultLabel");
const resultEnglish = document.getElementById("resultEnglish");
const resultConfidence = document.getElementById("resultConfidence");
const resultFilename = document.getElementById("resultFilename");
const resultModelName = document.getElementById("resultModelName");
const topPredictions = document.getElementById("topPredictions");
const diseaseSummaryTitle = document.getElementById("diseaseSummaryTitle");
const diseaseSummaryText = document.getElementById("diseaseSummaryText");
const adviceList = document.getElementById("adviceList");
const cameraPreview = document.getElementById("cameraPreview");
const cameraPlaceholder = document.getElementById("cameraPlaceholder");
const cameraCaptureCanvas = document.getElementById("cameraCaptureCanvas");
const startCameraButton = document.getElementById("startCameraButton");
const captureCameraButton = document.getElementById("captureCameraButton");
const startCameraRealtimeButton = document.getElementById("startCameraRealtimeButton");
const stopCameraRealtimeButton = document.getElementById("stopCameraRealtimeButton");
const stopCameraButton = document.getElementById("stopCameraButton");
const screenPreview = document.getElementById("screenPreview");
const screenPlaceholder = document.getElementById("screenPlaceholder");
const screenCaptureCanvas = document.getElementById("screenCaptureCanvas");
const startScreenButton = document.getElementById("startScreenButton");
const captureScreenButton = document.getElementById("captureScreenButton");
const startScreenRealtimeButton = document.getElementById("startScreenRealtimeButton");
const stopScreenRealtimeButton = document.getElementById("stopScreenRealtimeButton");
const startRecordingButton = document.getElementById("startRecordingButton");
const stopRecordingButton = document.getElementById("stopRecordingButton");
const stopScreenButton = document.getElementById("stopScreenButton");
const recordingDownloadLink = document.getElementById("recordingDownloadLink");
const modeButtons = Array.from(document.querySelectorAll(".mode-button"));
const filePanel = document.getElementById("filePanel");
const cameraPanel = document.getElementById("cameraPanel");
const screenPanel = document.getElementById("screenPanel");
const modelSelect = document.getElementById("modelSelect");
const refreshModelsButton = document.getElementById("refreshModelsButton");
const pipToggleButton = document.getElementById("pipToggleButton");

let selectedFile = null;
let selectedImageUrl = "";
let lastResultData = null;
let currentView = "boxes";
let currentMode = "file";
let currentModelName = "";
let cameraStream = null;
let screenStream = null;
let mediaRecorder = null;
let recordingChunks = [];
let recordingUrl = "";
let isPredicting = false;
let cameraRealtimeTimer = null;
let screenRealtimeTimer = null;
let availableModels = [];
let modelDisplayMap = {};
let pipWindowRef = null;
let pipElements = null;
let pipVisualDirty = true;
let pipLastImageSrc = "";
let pipSyncScheduled = false;
let pipAutoEnabled = false;
let pipAutoSuppressed = false;
let pipInteractionLockUntil = 0;

// 读取当前阈值滑块，并转换成 0-1 的置信度过滤阈值。
function getDisplayThreshold() {
  return Number(thresholdSlider.value) / 100;
}

// 同步刷新主页面阈值文本显示。
function updateThresholdLabel() {
  thresholdValue.textContent = `${thresholdSlider.value}%`;
}

// 将模型原始英文类别映射成前端展示用的中文名称。
function translateLabel(label) { return CLASS_NAME_MAP[label] || label; }

// 根据识别标签取出病害说明和处理建议，没有命中时回退默认说明。
function getDiseaseInfo(label) { return DISEASE_INFO[label] || DEFAULT_INFO; }

// 用 requestAnimationFrame 合并多次小窗刷新请求，避免连续重绘。
function queuePictureInPictureSync() {
  if (pipSyncScheduled) {
    return;
  }
  pipSyncScheduled = true;
  window.requestAnimationFrame(() => {
    pipSyncScheduled = false;
    syncPictureInPictureWindow();
  });
}

// 标记小窗可视化图已过期，下一次同步时需要重新生成。
function markPictureInPictureVisualDirty() {
  pipVisualDirty = true;
  queuePictureInPictureSync();
}

// 在画中画窗口交互后临时加锁，避免下一帧同步立即覆盖用户操作。
function lockPictureInPictureInteraction(duration = REALTIME_INTERVAL_MS + 600) {
  pipInteractionLockUntil = Date.now() + duration;
  window.setTimeout(() => {
    if (Date.now() >= pipInteractionLockUntil) {
      queuePictureInPictureSync();
    }
  }, duration + 40);
}

// 判断当前画中画窗口是否仍处于交互保护时间内。
function isPictureInPictureInteractionLocked() {
  return Date.now() < pipInteractionLockUntil;
}

// 统一更新顶部状态提示，并同步到画中画小窗。
function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
  queuePictureInPictureSync();
}

// 把模型文件名转换成更友好的展示名称。
function getModelDisplayName(modelName) {
  return modelDisplayMap[modelName] || modelName || "-";
}

// 根据当前视图状态返回“检测框”或“热力图”文本。
function getCurrentVisualizationLabel() {
  return currentView === "boxes" ? "检测框" : "热力图";
}

// 把当前结果图和覆盖层合成为一张图片，供画中画窗口显示。
function buildVisualizationDataUrl() {
  const fallbackSrc = resultImage.currentSrc || resultImage.getAttribute("src") || selectedImageUrl || "";
  if (!fallbackSrc) {
    return "";
  }

  if (!resultImage.complete || !resultImage.naturalWidth) {
    return fallbackSrc;
  }

  const composedCanvas = document.createElement("canvas");
  composedCanvas.width = resultImage.naturalWidth;
  composedCanvas.height = resultImage.naturalHeight;
  const ctx = composedCanvas.getContext("2d");
  ctx.drawImage(resultImage, 0, 0, composedCanvas.width, composedCanvas.height);

  const activeOverlay = currentView === "boxes" ? overlayCanvas : heatmapCanvas;
  if (activeOverlay.width && activeOverlay.height) {
    ctx.drawImage(activeOverlay, 0, 0, composedCanvas.width, composedCanvas.height);
  }

  return composedCanvas.toDataURL("image/png");
}

// 判断当前浏览器是否支持网页画中画结果窗。
function isPictureInPictureSupported() {
  return Boolean(window.documentPictureInPicture && window.documentPictureInPicture.requestWindow);
}

// 更新主页面结果卡在不同布局下的浮动状态。
function updateFloatingResultCard() {
  resultCard.classList.remove("is-floating");
}

// 根据画中画窗口是否打开，刷新主页面按钮文案和禁用状态。
function updatePipToggleButton() {
  const active = Boolean(pipWindowRef && !pipWindowRef.closed);
  pipToggleButton.disabled = !isPictureInPictureSupported();
  pipToggleButton.textContent = active ? "关闭画中画结果窗" : "打开画中画结果窗";
  pipToggleButton.title = isPictureInPictureSupported()
    ? "将识别结果显示在浏览器画中画小窗中"
    : "当前浏览器不支持网页画中画结果窗";
}

// 清理画中画窗口引用和缓存状态，避免关闭后残留旧对象。
function cleanupPictureInPictureWindow() {
  pipElements = null;
  pipWindowRef = null;
  pipLastImageSrc = "";
  pipVisualDirty = true;
  updatePipToggleButton();
}

// 收集当前结果区的关键信息，作为同步到小窗的数据快照。
function buildPictureInPictureSnapshot() {
  const hasResult = !resultSection.hidden;
  const adviceItems = Array.from(adviceList.querySelectorAll("li")).map((item) => item.textContent.trim()).filter(Boolean);
  const predictionItems = Array.from(topPredictions.querySelectorAll("li")).map((item) => item.textContent.replace(/\s+/g, " ").trim()).filter(Boolean);
  return {
    status: statusText.textContent,
    statusError: statusText.classList.contains("error"),
    hasResult,
    label: resultLabel.textContent,
    english: resultEnglish.textContent,
    confidence: resultConfidence.textContent,
    filename: resultFilename.textContent,
    modelName: resultModelName.textContent,
    threshold: thresholdValue.textContent,
    viewLabel: getCurrentVisualizationLabel(),
    visualNote: visualNote.textContent,
    summaryTitle: diseaseSummaryTitle.textContent,
    summaryText: diseaseSummaryText.textContent,
    adviceItems,
    predictionItems
  };
}

// 仅在文本变化时更新小窗节点，减少无效 DOM 改动。
function setPictureInPictureText(element, value) {
  if (element.textContent !== value) {
    element.textContent = value;
  }
}

// 仅在列表内容变化时重建小窗列表，降低闪烁。
function setPictureInPictureList(element, items) {
  const currentItems = Array.from(element.children).map((child) => child.textContent);
  if (currentItems.length === items.length && currentItems.every((item, index) => item === items[index])) {
    return;
  }

  element.innerHTML = "";
  items.forEach((item) => {
    const li = pipWindowRef.document.createElement("li");
    li.textContent = item;
    element.appendChild(li);
  });
}

// 小窗内容刷新后恢复之前的滚动位置。
function restorePictureInPictureScroll(top, left) {
  if (!pipWindowRef || pipWindowRef.closed) {
    return;
  }
  pipWindowRef.requestAnimationFrame(() => {
    pipWindowRef.scrollTo(left, top);
  });
}

// 把主页面的结果、阈值、视图和说明同步到画中画窗口。
function syncPictureInPictureWindow() {
  if (!pipWindowRef || pipWindowRef.closed || !pipElements) {
    return;
  }

  const snapshot = buildPictureInPictureSnapshot();
  const activeElement = pipWindowRef.document.activeElement;
  const interactingWithSlider = activeElement === pipElements.thresholdSlider;
  const interactionLocked = isPictureInPictureInteractionLocked();
  const scrollTop = pipWindowRef.scrollY;
  const scrollLeft = pipWindowRef.scrollX;

  setPictureInPictureText(pipElements.status, snapshot.status);
  pipElements.status.className = snapshot.statusError ? "pip-status error" : "pip-status";
  pipElements.result.hidden = !snapshot.hasResult;
  pipElements.empty.hidden = snapshot.hasResult;
  if (!snapshot.hasResult) {
    restorePictureInPictureScroll(scrollTop, scrollLeft);
    return;
  }

  if (!interactionLocked && (pipVisualDirty || !pipLastImageSrc)) {
    pipLastImageSrc = buildVisualizationDataUrl();
    pipVisualDirty = false;
  }

  if (pipLastImageSrc) {
    pipElements.image.hidden = false;
    if (pipElements.image.src !== pipLastImageSrc) {
      pipElements.image.src = pipLastImageSrc;
    }
  } else {
    pipElements.image.hidden = true;
    pipElements.image.removeAttribute("src");
    pipLastImageSrc = "";
  }

  setPictureInPictureText(pipElements.label, snapshot.label);
  setPictureInPictureText(pipElements.english, snapshot.english);
  setPictureInPictureText(pipElements.confidence, snapshot.confidence);
  setPictureInPictureText(pipElements.filename, snapshot.filename);
  setPictureInPictureText(pipElements.model, snapshot.modelName);
  setPictureInPictureText(pipElements.thresholdValue, snapshot.threshold);
  if (!interactingWithSlider) {
    const sliderValue = String(Number.parseInt(snapshot.threshold, 10) || 0);
    if (pipElements.thresholdSlider.value !== sliderValue) {
      pipElements.thresholdSlider.value = sliderValue;
    }
  }
  setPictureInPictureText(pipElements.viewLabel, snapshot.viewLabel);
  setPictureInPictureText(pipElements.visualNote, snapshot.visualNote);
  pipElements.viewBoxesButton.classList.toggle("active", currentView === "boxes");
  pipElements.viewHeatmapButton.classList.toggle("active", currentView === "heatmap");
  pipElements.viewBoxesButton.disabled = false;
  pipElements.viewHeatmapButton.disabled = false;
  setPictureInPictureText(pipElements.summaryTitle, snapshot.summaryTitle);
  setPictureInPictureText(pipElements.summaryText, snapshot.summaryText);

  setPictureInPictureList(pipElements.advice, snapshot.adviceItems);
  setPictureInPictureList(pipElements.predictions, snapshot.predictionItems);
  restorePictureInPictureScroll(scrollTop, scrollLeft);
}

// 创建画中画结果窗，并绑定里面的阈值、视图和模型切换事件。
async function openPictureInPictureWindow() {
  if (!isPictureInPictureSupported()) {
    setStatus("当前浏览器不支持网页画中画结果窗，建议使用新版 Edge 或 Chrome。", true);
    return;
  }

  pipAutoEnabled = true;
  pipAutoSuppressed = false;

  if (pipWindowRef && !pipWindowRef.closed) {
    queuePictureInPictureSync();
    return;
  }

  const pipWindow = await window.documentPictureInPicture.requestWindow({ width: 480, height: 820 });
  pipWindowRef = pipWindow;
  pipWindow.document.write(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>识别结果小窗</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Segoe UI", "Microsoft YaHei", sans-serif; background: #f5f9f3; color: #203526; padding: 14px; }
    button, input, select { font: inherit; }
    .pip-shell { display: grid; gap: 12px; }
    .pip-status { padding: 12px 14px; border-radius: 16px; background: #e3f1e1; color: #245434; line-height: 1.5; font-size: 14px; }
    .pip-status.error { background: rgba(163,63,52,0.12); color: #a33f34; }
    .pip-card { background: rgba(255,255,255,0.96); border: 1px solid rgba(54,94,60,0.12); border-radius: 18px; padding: 14px; box-shadow: 0 12px 30px rgba(30, 63, 35, 0.08); }
    .pip-card h1 { margin: 0 0 6px; font-size: 24px; line-height: 1.15; }
    .pip-card p { margin: 0; color: #5f7262; line-height: 1.55; }
    .pip-controls { display: grid; gap: 10px; margin-bottom: 10px; }
      .pip-model-row { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
      .pip-model-select { width: 100%; border: 1px solid rgba(54,94,60,0.14); border-radius: 12px; padding: 10px 12px; background: #fff; color: #203526; }
      .pip-model-button { border: 0; border-radius: 12px; padding: 10px 12px; background: #edf5ea; color: #245434; font-weight: 700; cursor: pointer; }
    .pip-view-switcher { display: flex; gap: 8px; }
    .pip-view-button { flex: 1; border: 0; border-radius: 999px; padding: 10px 14px; background: #eef6eb; color: #245434; font-weight: 700; cursor: pointer; }
    .pip-view-button.active { background: #2e6c3d; color: #fff; }
    .pip-view-button:disabled { opacity: 0.55; cursor: not-allowed; }
    .pip-threshold { padding: 12px; border-radius: 14px; background: #f7faf6; border: 1px solid rgba(54,94,60,0.12); }
    .pip-threshold-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; color: #4b6252; font-size: 13px; font-weight: 700; }
    .pip-threshold input { width: 100%; accent-color: #2e6c3d; }
    .pip-visual-meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px; color: #46624d; font-size: 13px; font-weight: 700; }
    .pip-image { width: 100%; border-radius: 16px; display: block; margin-bottom: 10px; background: #edf3ea; max-height: 260px; object-fit: contain; border: 1px solid rgba(54,94,60,0.12); }
    .pip-meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
    .pip-meta-item { background: #f7faf6; border: 1px solid rgba(54,94,60,0.12); border-radius: 14px; padding: 10px; }
    .pip-meta-item span { display: block; font-size: 12px; color: #718471; margin-bottom: 6px; }
    .pip-meta-item strong { display: block; font-size: 15px; word-break: break-word; }
    .pip-section { margin-top: 12px; }
    .pip-section h2 { margin: 0 0 8px; font-size: 15px; }
    .pip-section ul { margin: 0; padding-left: 18px; color: #304536; line-height: 1.6; }
    .pip-empty { padding: 18px; border-radius: 16px; background: rgba(255,255,255,0.92); border: 1px dashed rgba(54,94,60,0.18); color: #5f7262; line-height: 1.6; }
    .pip-note { margin-top: 8px; font-size: 13px; color: #5f7262; }
  </style>
</head>
<body>
  <div class="pip-shell">
    <div id="pipStatus" class="pip-status"></div>
    <div id="pipResult" class="pip-card" hidden>
      <div class="pip-controls">
        <div class="pip-model-row">
          <select id="pipModelSelect" class="pip-model-select"></select>
          <button id="pipRefreshModelsButton" type="button" class="pip-model-button">刷新模型</button>
        </div>
        <div class="pip-view-switcher">
          <button id="pipViewBoxesButton" type="button" class="pip-view-button ${currentView === "boxes" ? "active" : ""}">检测框</button>
          <button id="pipViewHeatmapButton" type="button" class="pip-view-button ${currentView === "heatmap" ? "active" : ""}">热力图</button>
        </div>
        <div class="pip-threshold">
          <div class="pip-threshold-head">
            <span>显示阈值</span>
            <strong id="pipThresholdValue">${thresholdSlider.value}%</strong>
          </div>
          <input id="pipThresholdSlider" type="range" min="0" max="100" step="1" value="${thresholdSlider.value}">
        </div>
      </div>
      <div class="pip-visual-meta">
        <span id="pipView">${getCurrentVisualizationLabel()}</span>
        <span>当前可视化结果</span>
      </div>
      <img id="pipImage" class="pip-image" alt="识别图片" hidden>
      <p id="pipVisualNote" class="pip-note">${visualNote.textContent}</p>
      <h1 id="pipLabel">-</h1>
      <p id="pipEnglish">英文标签: -</p>
      <div class="pip-meta">
        <div class="pip-meta-item"><span>识别置信度</span><strong id="pipConfidence">-</strong></div>
        <div class="pip-meta-item"><span>图片文件名</span><strong id="pipFilename">-</strong></div>
        <div class="pip-meta-item"><span>当前AI模型</span><strong id="pipModel">-</strong></div>
      </div>
      <div class="pip-section">
        <h2 id="pipSummaryTitle">待识别</h2>
        <p id="pipSummaryText">识别后将在这里显示病害说明。</p>
      </div>
      <div class="pip-section">
        <h2>处理建议</h2>
        <ul id="pipAdvice"></ul>
      </div>
      <div class="pip-section">
        <h2>候选结果</h2>
        <ul id="pipPredictions"></ul>
      </div>
    </div>
    <div id="pipEmpty" class="pip-empty">当前还没有识别结果。开始识别后，小窗会自动同步当前可视化图、主要结果、建议和候选项。</div>
  </div>
</body>
</html>`);
  pipWindow.document.close();
  pipElements = {
    status: pipWindow.document.getElementById("pipStatus"),
    result: pipWindow.document.getElementById("pipResult"),
    empty: pipWindow.document.getElementById("pipEmpty"),
    image: pipWindow.document.getElementById("pipImage"),
    label: pipWindow.document.getElementById("pipLabel"),
    english: pipWindow.document.getElementById("pipEnglish"),
    confidence: pipWindow.document.getElementById("pipConfidence"),
    filename: pipWindow.document.getElementById("pipFilename"),
    model: pipWindow.document.getElementById("pipModel"),
    modelSelect: pipWindow.document.getElementById("pipModelSelect"),
    refreshModelsButton: pipWindow.document.getElementById("pipRefreshModelsButton"),
    thresholdValue: pipWindow.document.getElementById("pipThresholdValue"),
    thresholdSlider: pipWindow.document.getElementById("pipThresholdSlider"),
    viewLabel: pipWindow.document.getElementById("pipView"),
    viewBoxesButton: pipWindow.document.getElementById("pipViewBoxesButton"),
    viewHeatmapButton: pipWindow.document.getElementById("pipViewHeatmapButton"),
    visualNote: pipWindow.document.getElementById("pipVisualNote"),
    summaryTitle: pipWindow.document.getElementById("pipSummaryTitle"),
    summaryText: pipWindow.document.getElementById("pipSummaryText"),
    advice: pipWindow.document.getElementById("pipAdvice"),
    predictions: pipWindow.document.getElementById("pipPredictions")
  };
  pipElements.modelSelect.addEventListener("change", (event) => {
    lockPictureInPictureInteraction(500);
    applyModelSelection(event.target.value);
  });
  pipElements.refreshModelsButton.addEventListener("click", () => {
    lockPictureInPictureInteraction(500);
    loadAvailableModels(false);
  });
  syncModelSelectors();
  pipElements.viewBoxesButton.addEventListener("click", () => {
    lockPictureInPictureInteraction();
    updateView("boxes");
  });
  pipElements.viewHeatmapButton.addEventListener("click", () => {
    lockPictureInPictureInteraction();
    updateView("heatmap");
  });
  pipElements.thresholdSlider.addEventListener("input", (event) => {
    lockPictureInPictureInteraction();
    thresholdSlider.value = event.target.value;
    updateThresholdLabel();
    if (lastResultData) {
      renderResult(lastResultData);
      renderVisuals();
    } else {
      queuePictureInPictureSync();
    }
  });
  pipWindow.addEventListener("scroll", () => lockPictureInPictureInteraction(REALTIME_INTERVAL_MS + 400), { passive: true });
  pipWindow.addEventListener("pagehide", cleanupPictureInPictureWindow, { once: true });
  queuePictureInPictureSync();
  updatePipToggleButton();
}

// 主动关闭画中画窗口，并进入自动拉起抑制状态。
function closePictureInPictureWindow() {
  pipAutoSuppressed = true;
  if (pipWindowRef && !pipWindowRef.closed) {
    pipWindowRef.close();
  }
  cleanupPictureInPictureWindow();
}

// 在打开/关闭画中画窗口之间切换。
async function togglePictureInPictureWindow() {
  if (pipWindowRef && !pipWindowRef.closed) {
    closePictureInPictureWindow();
    return;
  }

  try {
    await openPictureInPictureWindow();
  } catch (error) {
    setStatus(`画中画结果窗开启失败：${error.message || "请检查浏览器支持情况"}`, true);
  }
}


// 在切屏等时机自动尝试恢复画中画结果窗。
async function ensurePictureInPictureWindow() {
  if (!isPictureInPictureSupported() || !pipAutoEnabled || pipAutoSuppressed || document.visibilityState !== "hidden" || resultSection.hidden) {
    return;
  }
  if (pipWindowRef && !pipWindowRef.closed) {
    return;
  }
  try {
    await openPictureInPictureWindow();
  } catch (_) {
    // Ignore automatic PiP failures caused by browser gesture restrictions.
  }
}


// 根据当前是否实时识别，刷新主页面视图说明文字。
function updateViewSwitcherLock() {
  const realtimeRunning = Boolean(cameraRealtimeTimer || screenRealtimeTimer);
  [viewBoxesButton, viewHeatmapButton].forEach((button) => {
    button.disabled = false;
    button.classList.remove("locked");
  });
  if (realtimeRunning) {
    visualNote.textContent = currentView === "boxes"
      ? "实时识别进行中，当前显示检测框视图。"
      : "实时识别进行中，当前显示热力图视图。";
  } else {
    visualNote.textContent = currentView === "boxes"
      ? "当前显示检测框视图，用于标出模型识别到的重点区域。"
      : "当前显示热力图视图，颜色越偏红代表该区域置信度越高。";
  }
}

// 释放上一次选中图片的对象 URL，避免内存泄漏。
function revokeSelectedImageUrl() {
  if (selectedImageUrl) {
    URL.revokeObjectURL(selectedImageUrl);
    selectedImageUrl = "";
  }
}

// 清空录屏下载链接和对应的对象 URL。
function clearRecordingLink() {
  if (recordingUrl) {
    URL.revokeObjectURL(recordingUrl);
    recordingUrl = "";
  }
  recordingDownloadLink.hidden = true;
  recordingDownloadLink.removeAttribute("href");
}

// 切回上传占位态，隐藏图片预览。
function showEmptyPreview() {
  previewImage.hidden = true;
  previewImage.removeAttribute("src");
  uploadPlaceholder.hidden = false;
  uploadPlaceholder.classList.remove("is-hidden");
}

// 使用当前选中的图片文件更新左侧预览。
function showPreviewFromSelectedFile() {
  previewImage.src = selectedImageUrl;
  previewImage.hidden = false;
  uploadPlaceholder.hidden = true;
  uploadPlaceholder.classList.add("is-hidden");
}

// 清空病害说明和处理建议，恢复为待识别状态。
function resetAdvice() {
  diseaseSummaryTitle.textContent = "待识别";
  diseaseSummaryText.textContent = "识别后将在这里显示病害的中文说明。";
  adviceList.innerHTML = "<li>识别后将在这里显示处理建议。</li>";
}

// 擦除指定 canvas 上的所有内容。
function clearCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// 按结果图片当前显示尺寸重设覆盖层 canvas 的宽高。
function resizeCanvasToImage(canvas) {
  const rect = resultImage.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  return rect;
}

// 切换检测框/热力图视图，并同步主页面和小窗按钮状态。
function updateView(view) {
  currentView = view;
  const showBoxes = view === "boxes";
  overlayCanvas.classList.toggle("is-visible", showBoxes);
  overlayCanvas.classList.toggle("is-hidden", !showBoxes);
  heatmapCanvas.classList.toggle("is-visible", !showBoxes);
  heatmapCanvas.classList.toggle("is-hidden", showBoxes);
  viewBoxesButton.classList.toggle("active", showBoxes);
  viewHeatmapButton.classList.toggle("active", !showBoxes);
  if (lastResultData) {
    if (showBoxes) {
      drawDetections(lastResultData.detections || []);
    } else {
      drawHeatmap(lastResultData.detections || []);
    }
    markPictureInPictureVisualDirty();
  }
  updateViewSwitcherLock();
  queuePictureInPictureSync();
}

// 按当前阈值过滤检测结果和候选结果。
function getVisibleItems(items) {
  if (!Array.isArray(items)) return [];
  const threshold = getDisplayThreshold();
  return items.filter((item) => item.confidence >= threshold);
}

// 清空当前识别结果；可按需要保留当前视图而不回到检测框。
function resetResult(preserveView = false) {
  resultSection.hidden = true;
  resultLabel.textContent = "-";
  resultEnglish.textContent = "英文标签: -";
  resultConfidence.textContent = "-";
  resultFilename.textContent = "-";
  resultModelName.textContent = getModelDisplayName(currentModelName);
  topPredictions.innerHTML = "";
  lastResultData = null;
  clearCanvas(overlayCanvas);
  clearCanvas(heatmapCanvas);
  resetAdvice();
  if (!preserveView) {
    updateView("boxes");
  }
  queuePictureInPictureSync();
}

// 把 0-1 的概率值格式化成百分比文本。
function formatConfidence(value) { return `${(value * 100).toFixed(2)}%`; }

// 在覆盖层上绘制检测框和类别标签。
function drawDetections(detections) {
  if (!resultImage.complete || !resultImage.naturalWidth) return;
  const rect = resizeCanvasToImage(overlayCanvas);
  const ctx = overlayCanvas.getContext("2d");
  ctx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
  ctx.lineWidth = 2;
  ctx.font = '14px "Segoe UI"';
  const scaleX = rect.width / resultImage.naturalWidth;
  const scaleY = rect.height / resultImage.naturalHeight;

  getVisibleItems(detections).forEach((item, index) => {
    if (!item.bbox || item.bbox.length !== 4) return;
    const [x1, y1, x2, y2] = item.bbox;
    const drawX = x1 * scaleX;
    const drawY = y1 * scaleY;
    const drawW = (x2 - x1) * scaleX;
    const drawH = (y2 - y1) * scaleY;
    const color = index === 0 ? "#f28a2e" : "#2e6c3d";
    const text = `${translateLabel(item.label)} ${formatConfidence(item.confidence)}`;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.strokeRect(drawX, drawY, drawW, drawH);
    const textWidth = ctx.measureText(text).width;
    const textY = Math.max(18, drawY - 8);
    ctx.fillRect(drawX, textY - 16, textWidth + 12, 22);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(text, drawX + 6, textY);
  });
}

// 根据检测框和置信度在覆盖层上绘制热力图。
function drawHeatmap(detections) {
  if (!resultImage.complete || !resultImage.naturalWidth) return;
  const rect = resizeCanvasToImage(heatmapCanvas);
  const ctx = heatmapCanvas.getContext("2d");
  ctx.clearRect(0, 0, heatmapCanvas.width, heatmapCanvas.height);
  const scaleX = rect.width / resultImage.naturalWidth;
  const scaleY = rect.height / resultImage.naturalHeight;

  getVisibleItems(detections).forEach((item) => {
    if (!item.bbox || item.bbox.length !== 4) return;
    const [x1, y1, x2, y2] = item.bbox;
    const boxWidth = (x2 - x1) * scaleX;
    const boxHeight = (y2 - y1) * scaleY;
    const centerX = x1 * scaleX + boxWidth / 2;
    const centerY = y1 * scaleY + boxHeight / 2;
    const radius = Math.max(boxWidth, boxHeight) * 0.65;
    const alpha = Math.min(0.75, 0.22 + item.confidence * 0.55);
    const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.12, centerX, centerY, radius);
    gradient.addColorStop(0, `rgba(255, 0, 0, ${alpha})`);
    gradient.addColorStop(0.35, `rgba(255, 140, 0, ${alpha * 0.92})`);
    gradient.addColorStop(0.68, `rgba(255, 230, 0, ${alpha * 0.52})`);
    gradient.addColorStop(1, "rgba(255, 255, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(Math.max(0, centerX - radius), Math.max(0, centerY - radius), radius * 2, radius * 2);
  });
}

// 重绘当前视图需要的覆盖层，并通知画中画更新可视化图片。
function renderVisuals() {
  if (!lastResultData) return;
  if (currentView === "boxes") {
    drawDetections(lastResultData.detections || []);
  } else {
    drawHeatmap(lastResultData.detections || []);
  }
  updateViewSwitcherLock();
  markPictureInPictureVisualDirty();
  queuePictureInPictureSync();
}

// 根据主结果刷新病害说明和处理建议区域。
function renderAdvice(label) {
  const info = getDiseaseInfo(label);
  diseaseSummaryTitle.textContent = translateLabel(label);
  diseaseSummaryText.textContent = info.summary;
  adviceList.innerHTML = "";
  info.advice.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    adviceList.appendChild(li);
  });
}

// 用后端返回的数据刷新主结果、候选结果和说明区域。
function renderResult(data) {
  lastResultData = data;
  const visibleTopPredictions = getVisibleItems(data.top_predictions || []);
  const primary = visibleTopPredictions[0] || (data.top_predictions || [])[0] || { label: "No detection", confidence: 0 };

  resultLabel.textContent = translateLabel(primary.label);
  resultEnglish.textContent = `英文标签: ${primary.label}`;
  resultConfidence.textContent = formatConfidence(primary.confidence || 0);
  resultFilename.textContent = data.filename;
  resultModelName.textContent = getModelDisplayName(data.model_name || currentModelName);

  if (selectedImageUrl) {
    resultImage.src = selectedImageUrl;
  }

  renderAdvice(primary.label);
  topPredictions.innerHTML = "";
  if (!visibleTopPredictions.length) {
    const li = document.createElement("li");
    li.innerHTML = `<div class="candidate-main"><strong>暂无候选结果</strong><span>当前阈值过高，已隐藏低于 ${thresholdSlider.value}% 的结果</span></div><span class="candidate-score">0.00%</span>`;
    topPredictions.appendChild(li);
  } else {
    visibleTopPredictions.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<div class="candidate-main"><strong>${translateLabel(item.label)}</strong><span>${item.label}</span></div><span class="candidate-score">${formatConfidence(item.confidence)}</span>`;
      topPredictions.appendChild(li);
    });
  }
  resultSection.hidden = false;
  queuePictureInPictureSync();
}

// 根据摄像头/录屏实时识别状态启用或禁用对应按钮。
function updateRealtimeButtons() {
  const cameraRealtimeRunning = Boolean(cameraRealtimeTimer);
  const screenRealtimeRunning = Boolean(screenRealtimeTimer);
  startCameraRealtimeButton.disabled = !cameraStream || cameraRealtimeRunning;
  stopCameraRealtimeButton.disabled = !cameraRealtimeRunning;
  startScreenRealtimeButton.disabled = !screenStream || screenRealtimeRunning;
  stopScreenRealtimeButton.disabled = !screenRealtimeRunning;
}

// 为模型列表生成“模型1/模型2（原）”这类显示名映射。
function buildModelDisplayMap(models) {
  const mapping = {};
  models.forEach((modelName, index) => {
    const suffix = modelName === "best(1).onnx" ? "（原）" : "";
    mapping[modelName] = `模型${index + 1}${suffix}`;
  });
  return mapping;
}

// 向指定下拉框填充模型选项。
function populateSelectOptions(selectElement, models, current) {
  if (!selectElement) return;
  selectElement.innerHTML = "";
  if (!models.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "未发现可用模型";
    selectElement.appendChild(option);
    selectElement.disabled = true;
    return;
  }

  models.forEach((modelName) => {
    const option = document.createElement("option");
    option.value = modelName;
    option.textContent = getModelDisplayName(modelName);
    selectElement.appendChild(option);
  });
  selectElement.disabled = false;
  selectElement.value = current && models.includes(current) ? current : models[0];
}

// 同步主页面和画中画窗口里的模型下拉框状态。
function syncModelSelectors() {
  populateSelectOptions(modelSelect, availableModels, currentModelName);
  if (pipElements?.modelSelect) {
    populateSelectOptions(pipElements.modelSelect, availableModels, currentModelName);
  }
  resultModelName.textContent = getModelDisplayName(currentModelName);
}

// 应用模型切换结果，并统一更新主页面和小窗展示。
function applyModelSelection(modelName, silent = false) {
  if (!availableModels.length) {
    currentModelName = "";
  } else {
    currentModelName = availableModels.includes(modelName) ? modelName : availableModels[0];
  }
  syncModelSelectors();
  if (!silent) {
    setStatus(`当前已切换到模型：${getModelDisplayName(currentModelName)}。`, false);
  }
}

// 根据后端返回的模型列表刷新当前可用模型状态。
function populateModelOptions(models, current) {
  availableModels = Array.isArray(models) ? models : [];
  currentModelName = current && availableModels.includes(current) ? current : (availableModels[0] || "");
  syncModelSelectors();
}

// 从后端读取可用模型列表，并更新前端下拉框。
async function loadAvailableModels(silent = false) {
  try {
    const response = await fetch(`${API_BASE_URL}/models`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "模型列表获取失败");
    availableModels = payload.data.available_models || [];
      modelDisplayMap = buildModelDisplayMap(availableModels);
    populateModelOptions(availableModels, payload.data.current_model || "");
    if (!silent) {
      setStatus(`已加载 ${payload.data.available_models.length} 个模型，当前模型：${getModelDisplayName(currentModelName)}。`, false);
    }
  } catch (error) {
    populateModelOptions([], "");
    if (!silent) {
      setStatus(error.message || "模型列表获取失败", true);
    }
  }
}

// 返回当前前端应当用于识别请求的模型名。
function getSelectedModelName() {
  return currentModelName || modelSelect.value || "";
}

// 记录当前待识别图片，重置结果区并刷新预览。
function useSelectedFile(file, successMessage, options = {}) {
  selectedFile = file;
  resetResult(Boolean(options.preserveView));
  revokeSelectedImageUrl();
  selectedImageUrl = URL.createObjectURL(file);
  showPreviewFromSelectedFile();
  setStatus(successMessage);
}

// 把 canvas 内容导出为 Blob，供截图和实时识别上传使用。
function blobFromCanvas(canvas, quality = 0.9) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("截图失败，请重试"));
        return;
      }
      resolve(blob);
    }, "image/jpeg", quality);
  });
}

// 把文件加载成 Image 对象，供后续缩放处理。
function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("图片加载失败"));
    };
    image.src = url;
  });
}

// 在上传前按最大边限制缩放图片，减少网络和推理压力。
async function resizeImageFile(file, maxEdge = MAX_UPLOAD_EDGE) {
  if (!file.type.startsWith("image/")) return file;
  const image = await loadImageFromFile(file);
  const longestEdge = Math.max(image.width, image.height);
  if (longestEdge <= maxEdge) return file;
  const scale = maxEdge / longestEdge;
  const targetWidth = Math.round(image.width * scale);
  const targetHeight = Math.round(image.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  canvas.getContext("2d").drawImage(image, 0, 0, targetWidth, targetHeight);
  const blob = await blobFromCanvas(canvas, 0.9);
  const extSafeName = file.name.replace(/\.[^.]+$/, "") || "resized_image";
  return new File([blob], `${extSafeName}_resized.jpg`, { type: "image/jpeg" });
}

// 从视频流截取一帧，压缩后生成可上传的图片文件。
async function createFileFromVideoFrame(video, canvas, filename, maxEdge = MAX_UPLOAD_EDGE, quality = 0.9) {
  if (!video.videoWidth || !video.videoHeight) {
    throw new Error("视频画面尚未准备好，请稍后再试");
  }
  const longestEdge = Math.max(video.videoWidth, video.videoHeight);
  const scale = longestEdge > maxEdge ? maxEdge / longestEdge : 1;
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await blobFromCanvas(canvas, quality);
  return new File([blob], filename, { type: "image/jpeg" });
}

// 根据摄像头是否开启刷新摄像头面板按钮和占位态。
function updateCameraUI(active) {
  cameraPreview.hidden = !active;
  cameraPlaceholder.hidden = active;
  startCameraButton.disabled = active;
  captureCameraButton.disabled = !active;
  stopCameraButton.disabled = !active;
  updateRealtimeButtons();
}

// 根据屏幕共享是否开启刷新录屏面板按钮和占位态。
function updateScreenUI(active) {
  screenPreview.hidden = !active;
  screenPlaceholder.hidden = active;
  startScreenButton.disabled = active;
  captureScreenButton.disabled = !active;
  startRecordingButton.disabled = !active || Boolean(mediaRecorder && mediaRecorder.state === "recording");
  stopRecordingButton.disabled = !(mediaRecorder && mediaRecorder.state === "recording");
  stopScreenButton.disabled = !active;
  updateRealtimeButtons();
  updateFloatingResultCard();
}

// 停止摄像头实时识别定时循环。
function stopCameraRealtime() {
  if (cameraRealtimeTimer) {
    clearTimeout(cameraRealtimeTimer);
    cameraRealtimeTimer = null;
  }
  updateRealtimeButtons();
}

// 停止录屏实时识别定时循环。
function stopScreenRealtime() {
  if (screenRealtimeTimer) {
    clearTimeout(screenRealtimeTimer);
    screenRealtimeTimer = null;
  }
  updateRealtimeButtons();
}

// 关闭摄像头流，并同步停止摄像头实时识别。
function stopCamera() {
  stopCameraRealtime();
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  cameraPreview.srcObject = null;
  updateCameraUI(false);
}

// 停止浏览器录屏录制。
function stopRecording() {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
  }
}

// 结束屏幕共享，并停止录屏和实时识别。
function stopScreenShare() {
  stopScreenRealtime();
  stopRecording();
  if (screenStream) {
    screenStream.getTracks().forEach((track) => track.stop());
    screenStream = null;
  }
  screenPreview.srcObject = null;
  updateScreenUI(false);
}

// 在文件识别、摄像头识别和录屏识别三种输入方式之间切换。
function setMode(mode) {
  currentMode = mode;
  modeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  filePanel.classList.toggle("is-active", mode === "file");
  cameraPanel.classList.toggle("is-active", mode === "camera");
  screenPanel.classList.toggle("is-active", mode === "screen");
  updateFloatingResultCard();

  if (mode === "file") {
    setStatus(selectedFile ? `当前为文件识别，可直接点击“开始识别”。当前模型：${getSelectedModelName() || "未选择"}。` : "当前为文件识别，请先选择一张叶片图片。", false);
  } else if (mode === "camera") {
    setStatus(`当前为摄像头识别，请先打开摄像头后拍照，或直接开启实时识别。当前模型：${getSelectedModelName() || "未选择"}。`, false);
  } else {
    setStatus(`当前为录屏识别，请先共享屏幕后截帧，或直接开启实时识别。当前模型：${getSelectedModelName() || "未选择"}。`, false);
  }
}

// 请求打开设备摄像头，并在成功后自动尝试开启实时识别。
async function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setStatus("当前浏览器不支持实时摄像头调用。手机端可直接切回文件识别并点击上传区调系统相机。", true);
    return;
  }

  const secureCameraContext = window.isSecureContext || ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (!secureCameraContext) {
    setStatus("当前页面不是安全上下文，浏览器通常会阻止摄像头。电脑本机请用 127.0.0.1 打开；手机局域网访问建议改用 HTTPS。", true);
    return;
  }

  try {
    stopCamera();
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 960 }, height: { ideal: 540 }, frameRate: { ideal: 20, max: 24 } },
      audio: false
    });
    cameraPreview.srcObject = cameraStream;
    updateCameraUI(true);
    startCameraRealtime();
    setStatus("摄像头已开启，已自动尝试开始实时识别。若只需要单帧图片，也可以直接拍照识别。", false);
  } catch (error) {
    setStatus(`摄像头开启失败：${error.message || "请检查权限设置"}`, true);
  }
}

// 从摄像头当前画面截取一张图片作为待识别文件。
async function captureFromCamera() {
  try {
    const file = await createFileFromVideoFrame(cameraPreview, cameraCaptureCanvas, `camera_capture_${Date.now()}.jpg`);
    imageInput.value = "";
    useSelectedFile(file, `已从摄像头截取图片：${file.name}，可以开始识别。`);
  } catch (error) {
    setStatus(error.message || "摄像头截图失败", true);
  }
}

// 请求共享屏幕/标签页，并在成功后自动尝试开启实时识别和画中画。
async function startScreenShare() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    setStatus("当前浏览器不支持屏幕共享或录屏。", true);
    return;
  }

  try {
    stopScreenShare();
    clearRecordingLink();
    screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: { ideal: 24, max: 36 } },
      audio: false
    });
    const [videoTrack] = screenStream.getVideoTracks();
    if (videoTrack) {
      videoTrack.addEventListener("ended", () => {
        stopScreenShare();
        setStatus("屏幕共享已结束。若需要识别新的画面，请重新共享屏幕。", false);
      }, { once: true });
    }
    screenPreview.srcObject = screenStream;
    updateScreenUI(true);
    startScreenRealtime();
    if (isPictureInPictureSupported()) {
      try {
        await openPictureInPictureWindow();
      } catch (_) {
        // Ignore automatic PiP failures caused by browser restrictions.
      }
    }
    const pipHint = isPictureInPictureSupported() ? "；并已自动尝试打开画中画结果窗，如果浏览器拦截，也可手动点击右上角按钮开启" : "";
    setStatus(`屏幕共享已开启，已自动尝试开始实时识别${pipHint}。`, false);
  } catch (error) {
    setStatus(`屏幕共享失败：${error.message || "请检查浏览器权限"}`, true);
  }
}

// 从共享屏幕当前画面截取一张图片作为待识别文件。
async function captureFromScreen() {
  try {
    const file = await createFileFromVideoFrame(screenPreview, screenCaptureCanvas, `screen_capture_${Date.now()}.jpg`);
    imageInput.value = "";
    useSelectedFile(file, `已截取屏幕当前画面：${file.name}，可以开始识别。`);
  } catch (error) {
    setStatus(error.message || "屏幕截图失败", true);
  }
}

// 开始浏览器录屏，并在结束后生成下载链接。
function startRecording() {
  if (!screenStream) {
    setStatus("请先共享屏幕，再开始录屏。", true);
    return;
  }

  if (typeof MediaRecorder === "undefined") {
    setStatus("当前浏览器不支持 MediaRecorder，无法录屏。", true);
    return;
  }

  clearRecordingLink();
  recordingChunks = [];

  try {
    mediaRecorder = new MediaRecorder(screenStream, { mimeType: "video/webm;codecs=vp9,opus" });
  } catch (_) {
    try {
      mediaRecorder = new MediaRecorder(screenStream, { mimeType: "video/webm" });
    } catch (error) {
      setStatus(`录屏初始化失败：${error.message || "当前浏览器不支持所需编码"}`, true);
      mediaRecorder = null;
      return;
    }
  }

  mediaRecorder.addEventListener("dataavailable", (event) => {
    if (event.data && event.data.size > 0) {
      recordingChunks.push(event.data);
    }
  });

  mediaRecorder.addEventListener("stop", () => {
    updateScreenUI(Boolean(screenStream));
    if (!recordingChunks.length) {
      setStatus("录屏已停止，但没有生成可下载的数据。", true);
      return;
    }
    clearRecordingLink();
    const blob = new Blob(recordingChunks, { type: mediaRecorder.mimeType || "video/webm" });
    recordingUrl = URL.createObjectURL(blob);
    recordingDownloadLink.href = recordingUrl;
    recordingDownloadLink.hidden = false;
    setStatus("录屏已停止，已生成下载链接。你也可以截取其中某一帧继续识别。", false);
  }, { once: true });

  mediaRecorder.start();
  updateScreenUI(true);
  setStatus("录屏已开始。需要识别当前屏幕内容时，可随时点“截取当前画面识别”或开启实时识别。", false);
}

// 把图片发送到后端预测接口，并用返回结果刷新页面。
async function sendFileForPrediction(file, statusPrefix = "正在识别") {
  const preparedFile = await resizeImageFile(file);
  const formData = new FormData();
  formData.append("file", preparedFile);
  const params = new URLSearchParams();
  const selectedModel = getSelectedModelName();
  if (selectedModel) {
    params.set("model_name", selectedModel);
  }
  const predictUrl = `${API_BASE_URL}/predict${params.toString() ? `?${params.toString()}` : ""}`;
  const response = await fetch(predictUrl, { method: "POST", body: formData });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.detail || "识别失败");
  if (payload.data && payload.data.model_name) {
    currentModelName = payload.data.model_name;
    applyModelSelection(currentModelName, true);
  }
  renderResult(payload.data);
  if (resultImage.complete) {
    renderVisuals();
  }
  setStatus(`${statusPrefix}完成，当前模型：${currentModelName || "未选择"}，当前实时显示阈值为 ${thresholdSlider.value}% 及以上的结果。`, false);
}

// 手动触发当前选中图片的识别流程。
async function predictCurrentFile() {
  if (!selectedFile) {
    setStatus("当前还没有可识别的图片。请先上传图片、拍照，或从屏幕截取一帧。", true);
    return;
  }

  if (isPredicting) return;
  isPredicting = true;
  predictButton.disabled = true;
  setStatus(`正在自动缩放并上传图片，请稍候... 当前模型：${getSelectedModelName() || "未选择"}，当前连接后端：${API_BASE_URL}`, false);

  try {
    await sendFileForPrediction(selectedFile, "识别");
  } catch (error) {
    resetResult();
    setStatus(`${error.message || "请求失败"}。当前请求地址：${API_BASE_URL}`, true);
  } finally {
    isPredicting = false;
    predictButton.disabled = false;
    updateRealtimeButtons();
  }
}

// 以串行方式循环截取摄像头帧并发送到后端做实时识别。
function startCameraRealtime() {
  if (!cameraStream || cameraRealtimeTimer) return;
  setStatus(`摄像头实时识别已开启，将每 ${(REALTIME_INTERVAL_MS / 1000).toFixed(1)} 秒识别一帧，当前模型：${getModelDisplayName(getSelectedModelName())}。`, false);

  const runFrame = async () => {
    if (!cameraStream || !cameraRealtimeTimer) return;
    if (isPredicting) {
      cameraRealtimeTimer = setTimeout(runFrame, REALTIME_INTERVAL_MS);
      return;
    }

    try {
      const frameFile = await createFileFromVideoFrame(
        cameraPreview,
        cameraCaptureCanvas,
        `camera_realtime_${Date.now()}.jpg`,
        REALTIME_UPLOAD_EDGE,
        0.82
      );
      selectedFile = frameFile;
      revokeSelectedImageUrl();
      selectedImageUrl = URL.createObjectURL(frameFile);
      showPreviewFromSelectedFile();
      isPredicting = true;
      predictButton.disabled = true;
      await sendFileForPrediction(frameFile, "摄像头实时识别");
    } catch (error) {
      setStatus(error.message || "摄像头实时识别失败", true);
    } finally {
      isPredicting = false;
      predictButton.disabled = false;
      if (cameraStream && cameraRealtimeTimer) {
        cameraRealtimeTimer = setTimeout(runFrame, REALTIME_INTERVAL_MS);
      }
      updateRealtimeButtons();
    }
  };

  cameraRealtimeTimer = setTimeout(runFrame, 120);
  updateRealtimeButtons();
}

// 以串行方式循环截取共享屏幕帧并发送到后端做实时识别。
function startScreenRealtime() {
  if (!screenStream || screenRealtimeTimer) return;
  setStatus(`录屏实时识别已开启，将每 ${(REALTIME_INTERVAL_MS / 1000).toFixed(1)} 秒识别一帧，当前模型：${getModelDisplayName(getSelectedModelName())}。`, false);

  const runFrame = async () => {
    if (!screenStream || !screenRealtimeTimer) return;
    if (isPredicting) {
      screenRealtimeTimer = setTimeout(runFrame, REALTIME_INTERVAL_MS);
      return;
    }

    try {
      const frameFile = await createFileFromVideoFrame(
        screenPreview,
        screenCaptureCanvas,
        `screen_realtime_${Date.now()}.jpg`,
        REALTIME_UPLOAD_EDGE,
        0.8
      );
      selectedFile = frameFile;
      revokeSelectedImageUrl();
      selectedImageUrl = URL.createObjectURL(frameFile);
      showPreviewFromSelectedFile();
      isPredicting = true;
      predictButton.disabled = true;
      await sendFileForPrediction(frameFile, "录屏实时识别");
    } catch (error) {
      setStatus(error.message || "录屏实时识别失败", true);
    } finally {
      isPredicting = false;
      predictButton.disabled = false;
      if (screenStream && screenRealtimeTimer) {
        screenRealtimeTimer = setTimeout(runFrame, REALTIME_INTERVAL_MS);
      }
      updateRealtimeButtons();
    }
  };

  screenRealtimeTimer = setTimeout(runFrame, 120);
  updateRealtimeButtons();
}

imageInput.addEventListener("change", (event) => {
  const [file] = event.target.files || [];
  resetResult();

  if (!file) {
    selectedFile = null;
    revokeSelectedImageUrl();
    showEmptyPreview();
    setStatus("请选择一张叶片图片后开始识别。", false);
    return;
  }

  useSelectedFile(file, `已选择图片：${file.name}，识别时会先自动缩放再上传。`);
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

modelSelect.addEventListener("change", () => {
  applyModelSelection(modelSelect.value);
});

refreshModelsButton.addEventListener("click", () => {
  loadAvailableModels(false);
});
pipToggleButton.addEventListener("click", () => {
  togglePictureInPictureWindow();
});

resultImage.addEventListener("load", () => renderVisuals());
window.addEventListener("resize", () => { if (!resultSection.hidden) renderVisuals(); updateFloatingResultCard(); });
viewBoxesButton.addEventListener("click", () => updateView("boxes"));
viewHeatmapButton.addEventListener("click", () => updateView("heatmap"));
thresholdSlider.addEventListener("input", () => {
  updateThresholdLabel();
  if (lastResultData) {
    renderResult(lastResultData);
    renderVisuals();
  }
});

predictButton.addEventListener("click", predictCurrentFile);
startCameraButton.addEventListener("click", startCamera);
captureCameraButton.addEventListener("click", captureFromCamera);
startCameraRealtimeButton.addEventListener("click", startCameraRealtime);
stopCameraRealtimeButton.addEventListener("click", () => {
  stopCameraRealtime();
  setStatus("摄像头实时识别已停止。", false);
});
stopCameraButton.addEventListener("click", () => {
  stopCamera();
  setStatus("摄像头已关闭。当前保留已选图片，可直接继续识别。", false);
});
startScreenButton.addEventListener("click", startScreenShare);
captureScreenButton.addEventListener("click", captureFromScreen);
startScreenRealtimeButton.addEventListener("click", startScreenRealtime);
stopScreenRealtimeButton.addEventListener("click", () => {
  stopScreenRealtime();
  setStatus("录屏实时识别已停止。", false);
});
startRecordingButton.addEventListener("click", startRecording);
stopRecordingButton.addEventListener("click", stopRecording);
stopScreenButton.addEventListener("click", () => {
  stopScreenShare();
  setStatus("屏幕共享已结束。当前保留已选图片，可继续识别。", false);
});

resetButton.addEventListener("click", () => {
  selectedFile = null;
  imageInput.value = "";
  revokeSelectedImageUrl();
  showEmptyPreview();
  resultImage.removeAttribute("src");
  resetResult();
  clearRecordingLink();
  stopCameraRealtime();
  stopScreenRealtime();
  setMode(currentMode);
});

window.addEventListener("beforeunload", () => {
  stopCamera();
  stopScreenShare();
  clearRecordingLink();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    ensurePictureInPictureWindow();
  }
});
window.addEventListener("blur", () => {
  if (!pipAutoSuppressed) {
    ensurePictureInPictureWindow();
  }
});
window.addEventListener("pagehide", () => {
  if (!pipAutoSuppressed) {
    ensurePictureInPictureWindow();
  }
});

updateThresholdLabel();
updateCameraUI(false);
updateScreenUI(false);
showEmptyPreview();
updatePipToggleButton();
loadAvailableModels(true);
setMode("file");
















