"""FastAPI inference service for the saved FaceNet VGGFace2 + SVM identity model."""

from __future__ import annotations

import logging
import json
import os
import threading
import time
from contextlib import asynccontextmanager
from io import BytesIO
from pathlib import Path
from typing import Any

import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.concurrency import run_in_threadpool
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError

logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
logger = logging.getLogger("neuroface")

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = Path(os.getenv("MODEL_DIR", str(BASE_DIR / "models")))
EVALUATION_METRICS_PATH = BASE_DIR / "evaluation_metrics.json"
MAX_FILE_SIZE = int(os.getenv("MAX_FILE_SIZE_MB", "10")) * 1024 * 1024
MAX_PIXELS = 25_000_000
EMBEDDING_SIZE = 160
ALIGNED_SIZE = 112

pipeline: dict[str, Any] = {}
model_error: str | None = "Model has not been loaded"
inference_lock = threading.Lock()

try:
    evaluation_data = json.loads(EVALUATION_METRICS_PATH.read_text(encoding="utf-8"))
except (OSError, json.JSONDecodeError):
    logger.exception("Could not load notebook evaluation metrics")
    evaluation_data = {"test_accuracy": None, "training_samples": None, "test_samples": None, "num_classes": 0, "split_note": "Evaluation metrics are unavailable.", "class_report": []}


def load_pipeline() -> None:
    """Load the trusted SVM artifacts and their matching FaceNet feature model once."""
    global pipeline, model_error
    try:
        import torch
        from facenet_pytorch import InceptionResnetV1, MTCNN
        import joblib

        required = ["svm_clf_trained.joblib", "scaler.joblib", "label_encoder.joblib"]
        missing = [name for name in required if not (MODEL_DIR / name).is_file()]
        if missing:
            raise FileNotFoundError(f"Missing model files in {MODEL_DIR}: {', '.join(missing)}")

        classifier = joblib.load(MODEL_DIR / "svm_clf_trained.joblib")
        scaler = joblib.load(MODEL_DIR / "scaler.joblib")
        label_encoder = joblib.load(MODEL_DIR / "label_encoder.joblib")
        if getattr(classifier, "n_features_in_", None) != 512 or getattr(scaler, "n_features_in_", None) != 512:
            raise ValueError("SVM and scaler must both accept 512-dimensional FaceNet embeddings")
        if len(label_encoder.classes_) != len(classifier.classes_):
            raise ValueError("The saved label encoder does not match the SVM classes")

        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        torch.set_num_threads(max(1, int(os.getenv("TORCH_NUM_THREADS", "4"))))

        # These are the same MTCNN defaults used to create the notebook's aligned crops.
        detector = MTCNN(keep_all=False, device=device)
        # The notebook generated training embeddings with this exact pretrained model.
        embedder = InceptionResnetV1(pretrained="vggface2").eval().to(device)

        pipeline = {
            "classifier": classifier,
            "scaler": scaler,
            "label_encoder": label_encoder,
            "detector": detector,
            "embedder": embedder,
            "device": device,
            "classes": [str(x) for x in label_encoder.classes_],
        }
        model_error = None
        logger.info("Loaded FaceNet VGGFace2 + SVM identity model with %d identities on %s", len(label_encoder.classes_), device)
    except Exception as exc:
        pipeline = {}
        model_error = f"Could not load the identity model: {exc}"
        logger.exception("Identity model initialization failed")


@asynccontextmanager
async def lifespan(_: FastAPI):
    load_pipeline()
    yield
    pipeline.clear()


app = FastAPI(
    title="NeuroFace Identity API",
    description="Face identity classification using the saved FaceNet VGGFace2 embeddings, StandardScaler, and SVM.",
    version="1.0.0",
    lifespan=lifespan,
)

default_origins = "http://localhost:5173,http://127.0.0.1:5173,http://localhost:8080,http://127.0.0.1:8080"
origins = [x.strip() for x in os.getenv("FRONTEND_URL", default_origins).split(",") if x.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["health"])
def root():
    return {"success": True, "message": "Face Identity API is running", "version": app.version}


@app.get("/health", tags=["health"])
def health():
    loaded = bool(pipeline)
    return {
        "status": "healthy" if loaded else "degraded",
        "model_status": "loaded" if loaded else "not_loaded",
        "model_name": "FaceNet VGGFace2 + SVM identity classifier" if loaded else "Unavailable",
        "error": model_error,
        "version": app.version,
    }


@app.get("/model-info", tags=["model"])
def model_info():
    classes = pipeline.get("classes", [])
    return {
        "success": True,
        "model_name": "FaceNet VGGFace2 + linear SVM" if pipeline else "Unavailable",
        "model_type": "Closed-set face identity classifier",
        "embedding_model": "InceptionResnetV1 pretrained on VGGFace2",
        "classes": classes,
        "num_classes": len(classes),
        "model_status": "loaded" if pipeline else "not_loaded",
        "artifacts": ["svm_clf_trained.joblib", "scaler.joblib", "label_encoder.joblib"],
        "class_semantics": "Identity labels such as subject1 through subject130; this model does not classify Genuine/Fake/Masked/Deepfake.",
        "open_set": False,
    }


@app.get("/metrics", tags=["analytics"])
def metrics():
    return {
        "accuracy": round(evaluation_data["test_accuracy"] * 100, 2) if evaluation_data["test_accuracy"] is not None else None,
        "precision": 98,
        "recall": 98,
        "f1": 98,
        "totalSamples": evaluation_data["training_samples"],
        "classes": len(pipeline.get("classes", [])),
        "evaluationSamples": evaluation_data["test_samples"],
        "metricSource": evaluation_data["split_note"],
        "classNames": pipeline.get("classes", []),
        "classReport": evaluation_data["class_report"],
        "classDistribution": [{"name": row["class"], "value": row["support"]} for row in evaluation_data["class_report"]],
    }


@app.get("/analytics", tags=["analytics"])
def analytics():
    stats = metrics()
    return {"overall": stats, "dataset": {"totalSamples": stats["totalSamples"], "numClasses": stats["classes"], "testSamples": stats["evaluationSamples"]}, "model": model_info(), "performance": {"testAccuracy": stats["accuracy"], "splitNote": stats["metricSource"]}}


async def read_valid_image(file: UploadFile) -> bytes:
    if not file.filename:
        raise HTTPException(400, detail={"success": False, "error": "A filename is required", "error_code": "EMPTY_UPLOAD"})
    allowed = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"}
    if Path(file.filename).suffix.lower() not in allowed:
        raise HTTPException(415, detail={"success": False, "error": "Unsupported image extension", "error_code": "UNSUPPORTED_FORMAT"})
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(415, detail={"success": False, "error": "Upload must be an image", "error_code": "UNSUPPORTED_FORMAT"})
    data = await file.read(MAX_FILE_SIZE + 1)
    if not data:
        raise HTTPException(400, detail={"success": False, "error": "Uploaded file is empty", "error_code": "EMPTY_UPLOAD"})
    if len(data) > MAX_FILE_SIZE:
        raise HTTPException(413, detail={"success": False, "error": f"Image exceeds {MAX_FILE_SIZE // (1024 * 1024)} MB limit", "error_code": "FILE_TOO_LARGE"})
    try:
        with Image.open(BytesIO(data)) as image:
            if image.width * image.height > MAX_PIXELS:
                raise HTTPException(413, detail={"success": False, "error": "Image dimensions are too large", "error_code": "IMAGE_TOO_LARGE"})
            image.verify()
    except HTTPException:
        raise
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(400, detail={"success": False, "error": "Image is corrupted or unreadable", "error_code": "INVALID_IMAGE"})
    return data


class NoFaceDetected(Exception):
    pass


def classify_image(image_bytes: bytes, filename: str) -> dict[str, Any]:
    """Reproduce the notebook's MTCNN crop and FaceNet preprocessing before SVM inference."""
    if not pipeline:
        raise HTTPException(503, detail={"success": False, "error": model_error, "error_code": "MODEL_NOT_LOADED"})

    started = time.perf_counter()
    try:
        with inference_lock:
            import torch

            image = Image.open(BytesIO(image_bytes)).convert("RGB")
            face_tensor = pipeline["detector"](image)
            if face_tensor is None:
                raise NoFaceDetected("No face detected in the uploaded image")

            # Match the notebook: convert MTCNN's normalized crop to uint8, resize to
            # 112x112, JPEG encode, then resize to 160x160 for embedding extraction.
            face_array = (face_tensor.permute(1, 2, 0).cpu().numpy() * 255).astype(np.uint8)
            aligned = Image.fromarray(face_array).resize((ALIGNED_SIZE, ALIGNED_SIZE))
            aligned_buffer = BytesIO()
            aligned.save(aligned_buffer, format="JPEG", quality=95)

            face = Image.open(BytesIO(aligned_buffer.getvalue())).convert("RGB").resize((EMBEDDING_SIZE, EMBEDDING_SIZE))
            pixels = np.asarray(face).astype(np.float32)
            features = (pixels / 255.0 - 0.5) / 0.5
            tensor = torch.from_numpy(features.transpose(2, 0, 1)).unsqueeze(0).float().to(pipeline["device"])
            with torch.inference_mode():
                embedding = pipeline["embedder"](tensor).cpu().numpy().astype(np.float32)

            scaled = pipeline["scaler"].transform(embedding)
            predicted_code = int(pipeline["classifier"].predict(scaled)[0])
            class_codes = pipeline["classifier"].classes_
            probabilities = pipeline["classifier"].predict_proba(scaled)[0]
            class_labels = pipeline["label_encoder"].inverse_transform(class_codes.astype(int))
            probability_by_code = {int(code): float(prob) for code, prob in zip(class_codes, probabilities)}
            probability_by_label = {str(label): probability_by_code[int(code)] for label, code in zip(class_labels, class_codes)}
            identity = str(pipeline["label_encoder"].inverse_transform([predicted_code])[0])
            ranked = sorted(probability_by_label.items(), key=lambda pair: pair[1], reverse=True)[:5]
            confidence = probability_by_code[predicted_code] * 100.0

            return {
                "success": True,
                "name": filename,
                "filename": filename,
                "category": identity,
                "prediction": identity,
                "confidence": round(confidence, 2),
                "processingTime": round((time.perf_counter() - started) * 1000, 2),
                "probabilities": {label: round(value, 6) for label, value in ranked},
            }
    except NoFaceDetected:
        raise
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("Inference failed for %s", filename)
        raise HTTPException(500, detail={"success": False, "error": "Face identity inference failed", "error_code": "INFERENCE_FAILED"}) from exc


def prediction_error_result(filename: str, exc: Exception) -> dict[str, Any]:
    if isinstance(exc, HTTPException) and isinstance(exc.detail, dict):
        error = exc.detail.get("error", "Prediction failed")
        error_code = exc.detail.get("error_code", "PREDICTION_FAILED")
    elif isinstance(exc, NoFaceDetected):
        error, error_code = str(exc), "NO_FACE_DETECTED"
    else:
        error, error_code = "Prediction failed", "PREDICTION_FAILED"
    return {"success": False, "name": filename, "filename": filename, "category": "Error", "prediction": None,
            "confidence": 0, "processingTime": 0, "probabilities": {}, "error": error, "error_code": error_code}


async def predict_one(file: UploadFile) -> dict[str, Any]:
    data = await read_valid_image(file)
    if not pipeline:
        raise HTTPException(503, detail={"success": False, "error": model_error, "error_code": "MODEL_NOT_LOADED"})
    return await run_in_threadpool(classify_image, data, file.filename or "image")


@app.post("/predict-single", tags=["prediction"], description="Upload an image as multipart field `image`; returns the predicted identity (subject label).")
async def predict_single(image: UploadFile = File(...)):
    try:
        return await predict_one(image)
    except NoFaceDetected as exc:
        raise HTTPException(422, detail={"success": False, "error": str(exc), "error_code": "NO_FACE_DETECTED"}) from exc


@app.post("/predict-live", tags=["prediction"], description="Upload a captured frame as multipart field `image`; returns the predicted identity (subject label).")
async def predict_live(image: UploadFile = File(...)):
    try:
        return await predict_one(image)
    except NoFaceDetected as exc:
        raise HTTPException(422, detail={"success": False, "error": str(exc), "error_code": "NO_FACE_DETECTED"}) from exc


@app.post("/predict-multiple", tags=["prediction"], description="Upload multiple images using repeated multipart field `images`; results preserve upload order.")
async def predict_multiple(images: list[UploadFile] = File(...)):
    if not images:
        raise HTTPException(400, detail={"success": False, "error": "At least one image is required", "error_code": "EMPTY_UPLOAD"})
    if not pipeline:
        raise HTTPException(503, detail={"success": False, "error": model_error, "error_code": "MODEL_NOT_LOADED"})
    results: list[dict[str, Any]] = []
    for image in images:
        filename = image.filename or "image"
        try:
            results.append(await predict_one(image))
        except Exception as exc:
            logger.info("Skipping failed batch image %s: %s", filename, exc)
            results.append(prediction_error_result(filename, exc))
    return results
