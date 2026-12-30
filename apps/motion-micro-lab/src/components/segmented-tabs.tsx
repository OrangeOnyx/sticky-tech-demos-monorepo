import { useState } from "react"
import { LayoutGroup, motion } from "motion/react"
import { springTransition, type SpringSettings } from "@/lib/spring"

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "tenants", label: "Tenants" },
  { id: "pipeline", label: "Pipeline" },
] as const

type TabId = (typeof TABS)[number]["id"]

const COPY: Record<TabId, string> = {
  overview: "Desk snapshot for Hearth & Pine Commons. Figures are invented.",
  tenants: "Six sample occupants. Filter and expand them in the cards below.",
  pipeline: "Inquiry, tour, and lease-out cards live on the kanban.",
}

export function SegmentedTabs({ spring }: { spring: SpringSettings }) {
  const [tab, setTab] = useState<TabId>("overview")
  const transition = springTransition(spring)

  return (
    <section className="rounded-xl bg-card p-4 ring-1 ring-foreground/10" data-testid="segmented-tabs">
      <LayoutGroup id="lab-tabs">
        <div className="inline-flex rounded-lg bg-muted p-1">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`tab-${item.id}`}
              className="relative rounded-md px-3 py-1.5 text-sm"
              onClick={() => setTab(item.id)}
            >
              {tab === item.id ? (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-md bg-card shadow-sm"
                  transition={transition}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <motion.p
        key={tab}
        className="mt-3 text-sm text-muted-foreground"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        {COPY[tab]}
      </motion.p>
    </section>
  )
}
