import type { ReactNode } from "react"
import { Shader } from "shaders/react"
import { fallbackBackground, type Settings } from "@/lib/effects"
import { EffectLayers } from "@/components/effect-layers"

export function ShaderFrame({
  settings,
  gpuReady,
  onUnavailable,
  className,
  children,
  testId,
}: {
  settings: Settings
  gpuReady: boolean
  onUnavailable: () => void
  className?: string
  children: ReactNode
  testId: string
}) {
  return (
    <div
      data-testid={testId}
      className={className}
      style={{ background: fallbackBackground(settings) }}
    >
      {gpuReady ? (
        <Shader
          key={settings.effect}
          className="absolute inset-0 h-full w-full"
          disableTelemetry
          onUnavailable={onUnavailable}
        >
          <EffectLayers settings={settings} />
        </Shader>
      ) : null}
      {children}
    </div>
  )
}
