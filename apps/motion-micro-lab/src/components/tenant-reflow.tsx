import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { TENANTS, type TenantUse } from "@/lib/sample"
import { springTransition, type SpringSettings } from "@/lib/spring"

type ViewMode = "grid" | "list"
type SortKey = "name" | "rent"
type Filter = "All" | TenantUse

export function TenantReflow({ spring }: { spring: SpringSettings }) {
  const [filter, setFilter] = useState<Filter>("All")
  const [sort, setSort] = useState<SortKey>("name")
  const [view, setView] = useState<ViewMode>("grid")
  const transition = springTransition(spring)

  const tenants = useMemo(() => {
    const next = TENANTS.filter((tenant) => filter === "All" || tenant.use === filter)
    next.sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : b.rent - a.rent))
    return next
  }, [filter, sort])

  return (
    <section className="grid gap-3" data-testid="tenant-reflow">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-medium">Layout reflow</h2>
          <p className="text-sm text-muted-foreground">
            Filter, sort, and switch grid or list. Cards keep their place with `layout`.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Retail", "Office", "Studio"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={filter === item ? "default" : "outline"}
              data-testid={`filter-${item.toLowerCase()}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
          <Button
            type="button"
            size="sm"
            variant="secondary"
            data-testid="sort-tenants"
            onClick={() => setSort((current) => (current === "name" ? "rent" : "name"))}
          >
            Sort: {sort === "name" ? "name" : "rent"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            data-testid="toggle-view"
            onClick={() => setView((current) => (current === "grid" ? "list" : "grid"))}
          >
            {view === "grid" ? "List" : "Grid"}
          </Button>
        </div>
      </div>

      <motion.ul
        layout
        className={
          view === "grid"
            ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            : "grid gap-2"
        }
      >
        <AnimatePresence mode="popLayout">
          {tenants.map((tenant) => (
            <motion.li
              key={tenant.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={transition}
              className="rounded-xl bg-card p-4 ring-1 ring-foreground/10"
            >
              <motion.div layout="position">
                <p className="font-medium">{tenant.name}</p>
                <p className="text-xs text-muted-foreground">
                  Suite {tenant.suite} · {tenant.use} · ${tenant.rent.toLocaleString()}
                </p>
              </motion.div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
