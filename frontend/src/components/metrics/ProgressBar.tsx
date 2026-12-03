import { motion } from "framer-motion";

export function ProgressBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex min-w-0 items-start justify-between gap-3 text-sm">
        <span className="min-w-0 break-words leading-tight text-muted-foreground">{label}</span>
        <span className="shrink-0 font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-primary shadow-glow"
        />
      </div>
    </div>
  );
}
