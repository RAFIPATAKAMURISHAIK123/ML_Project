# NeuroFace AI frontend

The frontend is a React 19 application built with TanStack Start, TanStack Router, Vite, TypeScript, Tailwind CSS, and Recharts. It provides the UI for the NeuroFace face identity classifier and calls the FastAPI backend.

## Requirements

- Node.js and npm
- The backend running at `http://127.0.0.1:8000` for predictions

## Development

From this directory, install dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite normally serves the app at `http://localhost:5173`. Build and preview a production bundle with:

```sh
npm run build
npm run preview
```

Other available scripts are `npm run lint` and `npm run format` (Prettier writes formatted files).

## Pages

| Route | Description |
| --- | --- |
| `/` | Overview, project metrics, charts, and links to prediction tools |
| `/about` | Model methodology and evaluation information |
| `/analytics` | Aggregate and per-identity evaluation charts and report |
| `/live` | Capture a webcam frame and submit it for prediction |
| `/single` | Upload and predict one image |
| `/multiple` | Batch prediction, result filtering, pagination, and CSV export |

Routes are file-based and live in `src/routes/`. Shared charts, metric cards, and UI components are under `src/components/`.

## Backend connection

The Axios client is configured in `src/services/api.ts` and currently uses:

```text
http://127.0.0.1:8000
```

It submits multipart requests to `/predict-live`, `/predict-single`, and `/predict-multiple`. If the backend URL changes, update `API_BASE_URL` in that service. The backend must allow the frontend's origin through its `FRONTEND_URL` CORS setting.

## Model and evaluation scope

The app represents the actual saved model: a closed-set classifier over 130 known identity labels (`subject1`–`subject130`). It does not detect genuine, fake, masked, or deepfake categories, and an unknown person may be assigned a known label. Evaluation data in `src/lib/metrics.ts` is derived from the notebook report: 7,215 total images, 1,443 test images, and 97.85% test accuracy. The random image split may place images of the same identity in both train and test sets.

The prediction trend chart has no historical series because no time-series prediction data is stored with the model. Batch prediction results can be exported as CSV; the current frontend does not implement PDF export or dataset downloads.
