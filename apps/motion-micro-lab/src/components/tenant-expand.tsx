import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { TENANTS, type Tenant } from "@/lib/sample"
import { springTransition, type SpringSettings } from "@/lib/spring"

export function TenantExpand({ spring }: { spring: SpringSettings }) {
  const [selected, setSelected] = useState<Tenant | null>(null)
  const transition = springTransition(spring)

  return (
    <section className="grid gap-3" data-testid="tenant-expand">
      <div>
        <h2 className="text-base font-medium">Shared-element expand</h2>
        <p className="text-sm text-muted-foreground">
          Click a tenant card. It grows into a detail drawer with `layoutId`.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TENANTS.map((tenant) =>
          selected?.id === tenant.id ? (
            <div key={tenant.id} className="min-h-28 rounded-xl bg-muted/60" />
          ) : (
            <motion.button
              key={tenant.id}
              type="button"
              layoutId={`tenant-${tenant.id}`}
              data-testid={`tenant-card-${tenant.id}`}
              className="rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10"
              style={{ borderRadius: 12 }}
              transition={transition}
              onClick={() => setSelected(tenant)}
            >
              <motion.p layout="position" className="font-medium">
                {tenant.name}
              </motion.p>
              <motion.p layout="position" className="text-xs text-muted-foreground">
                Suite {tenant.suite} · {tenant.status}
              </motion.p>
            </motion.button>
          ),
        )}
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-foreground/25 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.article
              layoutId={`tenant-${selected.id}`}
              data-testid="tenant-drawer"
              className="w-full max-w-lg rounded-2xl bg-card p-5 shadow-xl ring-1 ring-foreground/10"
              style={{ borderRadius: 16 }}
              transition={transition}
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-xs text-muted-foreground">Suite {selected.suite}</p>
              <h3 className="mt-1 text-xl font-medium">{selected.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{selected.note}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Use</dt>
                  <dd>{selected.use}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Status</dt>
                  <dd>{selected.status}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Rent</dt>
                  <dd>${selected.rent.toLocaleString()} / mo</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Lease end</dt>
                  <dd>{selected.leaseEnd}</dd>
                </div>
              </dl>
              <Button
                type="button"
                className="mt-5"
                data-testid="close-tenant-drawer"
                onClick={() => setSelected(null)}
              >
                Close
              </Button>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
