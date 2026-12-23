import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { TOAST_TEMPLATES, type LabToast } from "@/lib/sample"
import { springTransition, type SpringSettings } from "@/lib/spring"

export function ToastStack({ spring }: { spring: SpringSettings }) {
  const [toasts, setToasts] = useState<LabToast[]>([])
  const transition = springTransition(spring)

  function pushToast() {
    const template = TOAST_TEMPLATES[toasts.length % TOAST_TEMPLATES.length]
    const toast: LabToast = {
      ...template,
      id: `${template.kind}-${Date.now()}`,
    }
    setToasts((current) => [toast, ...current].slice(0, 4))
  }

  function dismiss(id: string) {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  return (
    <section className="grid gap-3" data-testid="toast-stack">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-medium">Toast stack</h2>
          <p className="text-sm text-muted-foreground">
            Fire a leasing or maintenance alert. `AnimatePresence` handles the exit.
          </p>
        </div>
        <div className="flex gap-1.5">
          <Button type="button" size="sm" data-testid="push-toast" onClick={pushToast}>
            Trigger alert
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="clear-toasts"
            onClick={() => setToasts([])}
          >
            Clear
          </Button>
        </div>
      </div>

      <div className="relative min-h-28 rounded-xl bg-muted/50 p-3">
        <AnimatePresence initial={false}>
          {toasts.map((toast, index) => (
            <motion.article
              key={toast.id}
              layout
              data-testid="toast-item"
              className="mb-2 rounded-lg bg-card p-3 shadow-sm ring-1 ring-foreground/10"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.96 }}
              transition={transition}
              style={{ zIndex: toasts.length - index }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{toast.title}</p>
                  <p className="text-xs text-muted-foreground">{toast.body}</p>
                </div>
                <Button
                  type="button"
                  size="xs"
                  variant="ghost"
                  data-testid="dismiss-toast"
                  onClick={() => dismiss(toast.id)}
                >
                  Dismiss
                </Button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
        {toasts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No alerts on the desk.</p>
        ) : null}
      </div>
    </section>
  )
}
