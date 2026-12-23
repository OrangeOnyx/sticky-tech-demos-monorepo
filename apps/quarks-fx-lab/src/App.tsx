import { useCallback, useState } from "react"
import { FxControls } from "@/components/fx-controls"
import { JsonPanel } from "@/components/json-panel"
import { SceneCanvas } from "@/components/scene-canvas"
import { Button } from "@/components/ui/button"
import { defaultConfig, type LabConfig } from "@/lib/presets"
import { SAMPLE } from "@/lib/sample"

export default function App() {
  const [config, setConfig] = useState<LabConfig>(defaultConfig)
  const [replayNonce, setReplayNonce] = useState(0)
  const [webgl, setWebgl] = useState<"ready" | "unavailable">("ready")
  const [dark, setDark] = useState(false)

  const onUnavailable = useCallback(() => setWebgl("unavailable"), [])

  return (
    <div className={dark ? "dark min-h-screen bg-background text-foreground" : "min-h-screen bg-background text-foreground"}>
      <header className="border-b border-border bg-card/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="size-8" />
            <div>
              <p className="text-sm font-medium">{SAMPLE.brand}</p>
              <p className="text-xs text-muted-foreground">{SAMPLE.product}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <p className="hidden text-xs text-muted-foreground sm:block">
              three.quarks particle presets on a sample property
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="theme-toggle"
              onClick={() => setDark((value) => !value)}
            >
              {dark ? "Light" : "Dark"}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="order-2 grid gap-4 lg:order-1">
          <FxControls
            config={config}
            onChange={setConfig}
            onReplay={() => {
              setConfig((current) => ({
                ...current,
                active: "confetti",
                enabled: { ...current.enabled, confetti: true },
              }))
              setReplayNonce((value) => value + 1)
            }}
          />
          <JsonPanel config={config} onImport={setConfig} />
        </aside>

        <section className="order-1 grid min-w-0 gap-3 lg:order-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-xl font-medium">{SAMPLE.building}</h1>
              <p className="text-sm text-muted-foreground">{SAMPLE.address}</p>
            </div>
            <p className="text-xs text-muted-foreground">{SAMPLE.note}</p>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-xl bg-[#8aa0a8] ring-1 ring-foreground/10 lg:min-h-[620px]">
            {webgl === "ready" ? (
              <SceneCanvas
                config={config}
                replayNonce={replayNonce}
                onUnavailable={onUnavailable}
              />
            ) : (
              <div className="flex h-full min-h-[420px] items-center justify-center px-6 text-center text-sm text-white">
                This browser has no WebGL context, so the 3D property and particles cannot draw.
                The preset controls and JSON export still work.
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Drag to orbit. Scroll to zoom. Sample tenants: {SAMPLE.tenants.join(", ")}.
          </p>
        </section>
      </main>
    </div>
  )
}
