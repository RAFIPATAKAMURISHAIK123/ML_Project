import axios from "axios";

export const API_BASE_URL = "http://127.0.0.1:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export type PredictionResult = {
  category: string;
  confidence: number;
  processingTime: number;
  probabilities: Record<string, number>;
};

export async function predictLive(blob: Blob): Promise<PredictionResult> {
  const form = new FormData();
  form.append("image", blob, "frame.jpg");
  return api.post<PredictionResult>("/predict-live", form).then((r) => r.data);
}

export async function predictSingle(file: File): Promise<PredictionResult> {
  const form = new FormData();
  form.append("image", file);
  return api.post<PredictionResult>("/predict-single", form).then((r) => r.data);
}

export type BatchPrediction = PredictionResult & { name: string };

export async function predictMultiple(files: File[]): Promise<BatchPrediction[]> {
  const form = new FormData();
  files.forEach((f) => form.append("images", f));
  return api.post<BatchPrediction[]>("/predict-multiple", form).then((r) => r.data);
}
