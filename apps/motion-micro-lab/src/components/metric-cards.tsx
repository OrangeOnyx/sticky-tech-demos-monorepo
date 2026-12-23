import { motion } from "motion/react"
import { METRICS } from "@/lib/sample"
import { springTransition, type SpringSettings } from "@/lib/spring"

export function MetricCards({ spring }: { spring: SpringSettings }) {
  const transition = springTransition(spring)

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-testid="metric-cards">
      {METRICS.map((metric) => (
        <motion.button
          key={metric.id}
          type="button"
          className="rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10"
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.96, y: 1 }}
          transition={transition}
        >
          <p className="text-xs text-muted-foreground">{metric.label}</p>
          <p className="mt-1 text-2xl font-medium tracking-tight">{metric.value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
        </motion.button>
      ))}
    </section>
  )
}
