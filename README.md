# NeuroFace AI

NeuroFace AI is a face identity recognition project with a React and TanStack Start frontend and a FastAPI inference backend. Upload an image, capture a webcam frame, or submit a batch to predict the closest identity among 130 known subjects (`subject1`–`subject130`).

> **Model scope:** this is a closed-set identity classifier. It does not classify images as genuine, fake, masked, or deepfake, and it cannot reliably reject identities it was not trained on. Treat its prediction for an unfamiliar person as a nearest known identity, not a verified identification.

## Project structure

```text
backend/
  main.py                  FastAPI app and inference pipeline
  models/                  Saved SVM, scaler, label encoder, and reference artifacts
  evaluation_metrics.json  Notebook evaluation results
  requirements.txt
frontend/
  src/routes/              Home, about, analytics, and prediction pages
  src/services/api.ts      Backend API client
  src/lib/metrics.ts       Evaluation metrics used by the dashboard
  package.json
```

## Requirements

- Python 3.12 recommended
- Node.js and npm
- Internet access on the first backend startup so `facenet-pytorch` can download pretrained MTCNN and FaceNet VGGFace2 weights

## Run locally

Start the backend in one terminal:

```powershell
cd backend
python -m pip install -r requirements.txt
$env:FRONTEND_URL = "http://localhost:5173"
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Start the frontend in another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the frontend terminal (normally `http://localhost:5173`). The frontend API client currently uses `http://127.0.0.1:8000`; the backend allows the default Vite origins and localhost port 8080. Set `FRONTEND_URL` to a comma-separated list if the frontend runs on a different origin.

For a production frontend build:

```powershell
cd frontend
npm run build
npm run preview
```

## Features

- Single image prediction with drag-and-drop upload
- Webcam capture and prediction
- Batch image prediction with search, filtering, sorting, pagination, and CSV export
- Analytics dashboard with per-identity evaluation metrics
- API health, model information, metrics, and analytics endpoints

## API

Interactive API documentation is available at `http://127.0.0.1:8000/docs` while the backend is running.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Backend and model readiness |
| `GET` | `/model-info` | Model type and known identity labels |
| `GET` | `/metrics` | Notebook evaluation metrics |
| `GET` | `/analytics` | Combined model and evaluation summary |
| `POST` | `/predict-single` | Predict one uploaded image (`image` field) |
| `POST` | `/predict-live` | Predict one captured frame (`image` field) |
| `POST` | `/predict-multiple` | Predict uploaded images (`images` fields) |

The backend validates image type, size, dimensions, and readability. The default upload limit is 10 MB per image; change it with `MAX_FILE_SIZE_MB`. `MODEL_DIR` can point to a different directory containing the required `svm_clf_trained.joblib`, `scaler.joblib`, and `label_encoder.joblib` files.

## Evaluation

The saved notebook evaluation reports **97.85% accuracy** on 1,443 test images from a dataset of 7,215 images across 130 identities. The split was random by image, so images of the same identity may appear in both training and test sets; this score does not measure performance on identities absent from training. The analytics UI shows per-identity precision, recall, F1, and support from `backend/evaluation_metrics.json`.

The saved reference embedding pickle files are separate artifacts; the running SVM prediction endpoints use the SVM, scaler, label encoder, and FaceNet model described above.
