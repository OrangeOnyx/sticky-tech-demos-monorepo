import { useEffect, useState } from "react"
import { getWebGPUSupport } from "shaders/core"
import { CodePanel } from "@/components/code-panel"
import { EffectControls } from "@/components/effect-controls"
import { ListingStage } from "@/components/listing-stage"
import { defaultSettings, type Settings } from "@/lib/effects"

type GpuState = "pending" | "ready" | "unavailable"

export default function App() {
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [gpu, setGpu] = useState<GpuState>("pending")

  useEffect(() => {
    let cancelled = false
    void getWebGPUSupport().then((info) => {
      if (cancelled) return
      setGpu(info.supported ? "ready" : "unavailable")
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <img src="/favicon.svg" alt="" className="size-8" />
            <div>
              <p className="text-sm font-medium">Cypress Command</p>
              <p className="text-xs text-muted-foreground">Hero builder</p>
            </div>
          </div>
          <p className="hidden text-xs text-muted-foreground sm:block">
            WebGPU backgrounds from the shaders library
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="order-2 lg:order-1">
          <EffectControls settings={settings} onChange={setSettings} />
        </aside>
        <div className="order-1 grid min-w-0 gap-6 lg:order-2">
          <ListingStage
            settings={settings}
            gpuReady={gpu === "ready"}
            unavailable={gpu === "unavailable"}
            onUnavailable={() => setGpu("unavailable")}
          />
          <CodePanel settings={settings} />
        </div>
      </main>
    </div>
  )
}
