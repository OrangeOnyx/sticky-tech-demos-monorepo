import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  SPRING_PRESETS,
  buildSpringSnippet,
  formatSpringNumber,
  matchingPreset,
  type SpringPresetId,
  type SpringSettings,
} from "@/lib/spring"

const PRESET_LABELS: { id: SpringPresetId; label: string }[] = [
  { id: "snappy", label: "Snappy" },
  { id: "smooth", label: "Smooth" },
  { id: "bouncy", label: "Bouncy" },
]

export function SpringTuner({
  spring,
  reducedMotion,
  onSpringChange,
  onReducedMotionChange,
}: {
  spring: SpringSettings
  reducedMotion: boolean
  onSpringChange: (next: SpringSettings) => void
  onReducedMotionChange: (next: boolean) => void
}) {
  const [copied, setCopied] = useState(false)
  const activePreset = matchingPreset(spring)
  const snippet = buildSpringSnippet(spring)

  async function copySnippet() {
    await navigator.clipboard.writeText(snippet)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <motion.aside
      layout
      data-testid="spring-tuner"
      className="sticky top-[4.75rem] z-30 mx-auto w-full max-w-6xl rounded-2xl border border-border bg-card/95 p-3 shadow-sm backdrop-blur"
    >
      <div className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {PRESET_LABELS.map((preset) => (
              <Button
                key={preset.id}
                type="button"
                size="sm"
                variant={activePreset === preset.id ? "default" : "outline"}
                data-testid={`preset-${preset.id}`}
                onClick={() => onSpringChange(SPRING_PRESETS[preset.id])}
              >
                {preset.label}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Switch
                id="reduced-motion"
                data-testid="reduced-motion"
                checked={reducedMotion}
                onCheckedChange={onReducedMotionChange}
              />
              <Label htmlFor="reduced-motion" className="text-xs whitespace-nowrap">
                Reduced motion
              </Label>
            </div>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              data-testid="copy-spring"
              onClick={() => void copySnippet()}
            >
              {copied ? "Copied" : "Copy spring"}
            </Button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <TunerSlider
            id="stiffness"
            label="Stiffness"
            value={spring.stiffness}
            min={40}
            max={800}
            step={10}
            digits={0}
            onChange={(stiffness) => onSpringChange({ ...spring, stiffness })}
          />
          <TunerSlider
            id="damping"
            label="Damping"
            value={spring.damping}
            min={4}
            max={60}
            step={1}
            digits={0}
            onChange={(damping) => onSpringChange({ ...spring, damping })}
          />
          <TunerSlider
            id="mass"
            label="Mass"
            value={spring.mass}
            min={0.3}
            max={3}
            step={0.05}
            digits={2}
            onChange={(mass) => onSpringChange({ ...spring, mass })}
          />
        </div>
      </div>
      <pre className="mt-2 overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
        {snippet}
      </pre>
    </motion.aside>
  )
}

function TunerSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  digits,
  onChange,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  digits: number
  onChange: (value: number) => void
}) {
  return (
    <div className="grid min-w-36 flex-1 gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-xs">
          {label}
        </Label>
        <span className="font-mono text-[11px] text-muted-foreground">
          {formatSpringNumber(value, digits)}
        </span>
      </div>
      <Slider
        id={id}
        data-testid={`slider-${id}`}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(next) => onChange(next[0] ?? value)}
      />
    </div>
  )
}
