import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/common/SectionHeader";
import { KpiGrid } from "@/components/metrics/KpiGrid";
import { PerformanceBarChart } from "@/components/charts/PerformanceBarChart";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import { ClassMetricChart } from "@/components/charts/ClassMetricChart";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { ClassificationTable } from "@/components/metrics/ClassificationTable";
import { ProgressBar } from "@/components/metrics/ProgressBar";
import { METRICS } from "@/lib/metrics";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Identity Analytics — NeuroFace AI" }, { name: "description", content: "Identity model metrics, per-subject test results, and dataset statistics." }] }),
  component: Analytics,
});

const accPrec = [
  { name: "Accuracy", value: METRICS.accuracy },
  { name: "Precision", value: METRICS.precision },
  { name: "Recall", value: METRICS.recall },
  { name: "F1", value: METRICS.f1 },
];

function Analytics() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Dashboard" title="Identity Analytics Dashboard" description="Notebook-reported model performance, per-subject test metrics, and dataset composition." />

      <div className="mt-10"><KpiGrid /></div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Performance Comparison</h4>
          <PerformanceBarChart />
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Test Identity Distribution</h4>
          <CategoryPieChart />
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Accuracy vs Precision vs Recall vs F1</h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={accPrec}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.08)" />
              <XAxis dataKey="name" stroke="oklch(0.72 0.04 270)" />
              <YAxis domain={[80, 100]} stroke="oklch(0.72 0.04 270)" />
              <Tooltip contentStyle={{ background: "oklch(0.20 0.04 270)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="value" name="Score (%)" fill="oklch(0.70 0.20 290)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Prediction Trends</h4>
          <TrendLineChart />
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Class-wise Precision</h4>
          <ClassMetricChart metric="Precision" color="oklch(0.65 0.22 250)" />
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Class-wise Recall</h4>
          <ClassMetricChart metric="Recall" color="oklch(0.70 0.20 290)" />
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6 lg:col-span-2">
          <h4 className="mb-4 text-base font-semibold">Class-wise F1 Score</h4>
          <ClassMetricChart metric="F1" color="oklch(0.72 0.18 320)" />
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Animated Progress Indicators</h4>
          <div className="space-y-4">
            <ProgressBar label="Accuracy" value={METRICS.accuracy} />
            <ProgressBar label="Precision" value={METRICS.precision} />
            <ProgressBar label="Recall" value={METRICS.recall} />
            <ProgressBar label="F1 Score" value={METRICS.f1} />
          </div>
        </div>
        <div className="glass-card min-w-0 rounded-2xl p-6">
          <h4 className="mb-4 text-base font-semibold">Training and Test Statistics</h4>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Training Images", value: METRICS.totalSamples.toLocaleString() },
              { label: "Test Images", value: METRICS.evaluationSamples.toLocaleString() },
              { label: "Known Identities", value: METRICS.categories.toLocaleString() },
            ].map((item) => (
              <div key={item.label} className="min-w-0 rounded-xl border border-border/60 bg-muted/30 p-4">
                <div className="break-words text-xs leading-snug text-muted-foreground">{item.label}</div>
                <div className="mt-2 break-words text-2xl font-bold tabular-nums text-gradient">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Test metrics use the notebook's random image split; photos of one identity may appear in both splits.</p>
        </div>
      </div>

      <div className="mt-10">
        <h4 className="mb-4 text-base font-semibold">Per-Identity Classification Report</h4>
        <ClassificationTable />
      </div>

      <div className="mt-10 glass-card rounded-2xl p-8">
        <h3 className="text-xl font-bold">Model Performance Insights</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>• The model predicts among 130 known subject identities.</li>
          <li>• The notebook reports 97.85% test accuracy on 1,443 images.</li>
          <li>• The random image split can include the same identities in both training and test data.</li>
        </ul>
      </div>
    </div>
  );
}
