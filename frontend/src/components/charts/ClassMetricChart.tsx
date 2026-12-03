import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PERFORMANCE_BARS } from "@/lib/metrics";

export function ClassMetricChart({ metric, color }: { metric: "Precision" | "Recall" | "F1"; color: string }) {
  const chartHeight = Math.max(420, PERFORMANCE_BARS.length * 24);
  return (
    <div className="chart-scroll-region h-[420px] min-w-0 overflow-y-auto overflow-x-hidden pr-2">
      <div style={{ height: chartHeight, minWidth: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={PERFORMANCE_BARS} layout="vertical" margin={{ top: 8, right: 20, bottom: 8, left: 4 }} barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.08)" />
            <XAxis type="number" orientation="top" domain={[0, 100]} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" width={96} interval={0} tickFormatter={(name: string) => `Subject ${name.replace(/^subject/i, "")}`} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "oklch(0.20 0.04 270)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
            <Bar dataKey={metric} fill={color} radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
