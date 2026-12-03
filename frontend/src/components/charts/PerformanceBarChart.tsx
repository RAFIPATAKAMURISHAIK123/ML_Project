import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PERFORMANCE_BARS } from "@/lib/metrics";

export function PerformanceBarChart() {
  const chartHeight = Math.max(420, PERFORMANCE_BARS.length * 26);
  return (
    <div className="chart-scroll-region h-[420px] min-w-0 overflow-y-auto overflow-x-hidden pr-2">
      <div style={{ height: chartHeight, minWidth: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={PERFORMANCE_BARS} layout="vertical" margin={{ top: 12, right: 20, bottom: 12, left: 4 }} barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.08)" />
            <XAxis type="number" orientation="top" domain={[0, 100]} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" width={96} interval={0} tickFormatter={(name: string) => `Subject ${name.replace(/^subject/i, "")}`} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "oklch(0.20 0.04 270)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
            <Legend verticalAlign="top" height={30} wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Precision" fill="oklch(0.65 0.22 250)" radius={[0, 6, 6, 0]} />
            <Bar dataKey="Recall" fill="oklch(0.70 0.20 290)" radius={[0, 6, 6, 0]} />
            <Bar dataKey="F1" fill="oklch(0.72 0.18 320)" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
