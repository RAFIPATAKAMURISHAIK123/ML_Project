import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CATEGORY_COUNTS, CATEGORY_COLORS } from "@/lib/metrics";

export function CategoryPieChart() {
  const chartHeight = Math.max(420, CATEGORY_COUNTS.length * 22);
  return (
    <div className="chart-scroll-region h-[420px] min-w-0 overflow-y-auto overflow-x-hidden pr-2">
      <div style={{ height: chartHeight, minWidth: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={CATEGORY_COUNTS} layout="vertical" margin={{ top: 8, right: 20, bottom: 8, left: 4 }} barSize={12}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.08)" />
            <XAxis type="number" orientation="top" allowDecimals={false} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" width={96} interval={0} tickFormatter={(name: string) => `Subject ${name.replace(/^subject/i, "")}`} stroke="oklch(0.72 0.04 270)" tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "oklch(0.20 0.04 270)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8 }} />
            <Bar dataKey="value" name="Test images" radius={[0, 6, 6, 0]}>
              {CATEGORY_COUNTS.map((row) => <Cell key={row.name} fill={CATEGORY_COLORS[row.name] ?? "oklch(0.70 0.20 290)"} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
