# NeuroFace face identity backend

This API loads the saved SVM, StandardScaler, and LabelEncoder, extracts embeddings with the same FaceNet VGGFace2 InceptionResnetV1 model used in the training notebook, and returns an identity label such as `subject56`.

## Important model scope

The downloaded SVM is a closed-set identity classifier trained on 130 labels (`subject1` through `subject130`). It does **not** detect Genuine/Fake/Masked/Deepfake. It always chooses a known subject, so an unregistered person may be assigned the closest identity. The ArcFace/AdaFace reference pickle files are separate two-image verification examples and are not used by this SVM classifier.

## Global installation (Windows PowerShell; no virtual environment)

Use Python 3.12 and install dependencies into the global Python installation:

```powershell
cd "C:\Users\SK.B.MAHABOOB BASHA\Desktop\New folder\ML_Project\backend"
python --version
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

On first startup, `facenet-pytorch` downloads the pretrained MTCNN and VGGFace2 FaceNet weights into the global PyTorch cache. Keep internet access available for that first startup.

## Start backend

```powershell
cd "C:\Users\SK.B.MAHABOOB BASHA\Desktop\New folder\ML_Project\backend"
$env:FRONTEND_URL = "http://localhost:8080"
$env:MAX_FILE_SIZE_MB = "10"
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Frontend: `http://localhost:8080`  
API docs: `http://127.0.0.1:8000/docs`  
Health: `http://127.0.0.1:8000/health`

If Uvicorn reports that port 8000 cannot be bound, stop the other backend terminal with Ctrl+C before starting another copy.

## Endpoints

- `GET /`, `GET /health`, `GET /model-info`
- `GET /metrics`, `GET /analytics`
- `POST /predict-single`, multipart field `image`
- `POST /predict-live`, multipart field `image`
- `POST /predict-multiple`, repeated multipart field `images`

Predictions include the identity, confidence percentage, top-five SVM probabilities, and processing time in milliseconds. Batch results preserve upload order and report per-file errors. Uploads are validated in memory for extension, MIME type, size, image dimensions, and readability. CORS uses comma-separated `FRONTEND_URL` origins; defaults include localhost ports 5173 and 8080.

The notebook's reported test accuracy was 97.85% over 1,443 test images. Its random image split can put photos of the same subjects in train and test, so this figure is not an identity-independent generalization estimate.
