import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function KpiCard({
  label,
  value,
  suffix,
  icon: Icon,
  delay = 0,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  icon: LucideIcon;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card relative min-w-0 overflow-hidden rounded-2xl p-5"
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
      <div className="flex items-center justify-between">
        <span className="min-w-0 flex-1 break-words pr-2 text-sm leading-tight text-muted-foreground">{label}</span>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-3 flex min-w-0 items-baseline gap-1 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        <span className="min-w-0 break-words text-gradient">{value}</span>
        {suffix && <span className="shrink-0 text-base text-muted-foreground">{suffix}</span>}
      </div>
    </motion.div>
  );
}
