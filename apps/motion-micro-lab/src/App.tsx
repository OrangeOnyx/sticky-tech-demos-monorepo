import { useState } from "react"
import { MotionConfig } from "motion/react"
import { LeasingKanban } from "@/components/leasing-kanban"
import { MetricCards } from "@/components/metric-cards"
import { ScrollHeader } from "@/components/scroll-header"
import { SegmentedTabs } from "@/components/segmented-tabs"
import { SpringTuner } from "@/components/spring-tuner"
import { TenantExpand } from "@/components/tenant-expand"
import { TenantReflow } from "@/components/tenant-reflow"
import { ToastStack } from "@/components/toast-stack"
import { PROPERTY } from "@/lib/sample"
import { DEFAULT_SPRING, springTransition, type SpringSettings } from "@/lib/spring"

export default function App() {
  const [spring, setSpring] = useState<SpringSettings>(DEFAULT_SPRING)
  const [reducedMotion, setReducedMotion] = useState(false)

  return (
    <MotionConfig
      reducedMotion={reducedMotion ? "always" : "never"}
      transition={springTransition(spring)}
    >
      <div className="min-h-screen pb-16">
        <ScrollHeader />
        <div className="px-4 pt-4">
          <SpringTuner
            spring={spring}
            reducedMotion={reducedMotion}
            onSpringChange={setSpring}
            onReducedMotionChange={setReducedMotion}
          />

          <main className="mx-auto grid max-w-6xl gap-8 py-6">
            <p className="max-w-2xl text-sm text-muted-foreground">
              {PROPERTY.desk}. Tune the spring, then try each interaction. Sample
              tenants, leases, and figures are invented.
            </p>
            <MetricCards spring={spring} />
            <SegmentedTabs spring={spring} />
            <TenantReflow spring={spring} />
            <TenantExpand spring={spring} />
            <LeasingKanban spring={spring} />
            <ToastStack spring={spring} />
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}
