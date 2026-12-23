import { PRESETS, formatNumber, presetMeta, type LabConfig, type PresetId } from "@/lib/presets"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

type FxControlsProps = {
  config: LabConfig
  onChange: (config: LabConfig) => void
  onReplay: () => void
}

export function FxControls({ config, onChange, onReplay }: FxControlsProps) {
  const meta = presetMeta(config.active)
  const params = config.params[config.active]

  const setActive = (id: PresetId) => {
    onChange({ ...config, active: id })
  }

  const setEnabled = (id: PresetId, enabled: boolean) => {
    onChange({
      ...config,
      active: id,
      enabled: { ...config.enabled, [id]: enabled },
    })
  }

  const patch = (partial: Partial<typeof params>) => {
    onChange({
      ...config,
      params: {
        ...config.params,
        [config.active]: { ...params, ...partial },
      },
    })
  }

  return (
    <Card className="overflow-visible">
      <CardHeader>
        <CardTitle>Presets</CardTitle>
        <CardDescription>Toggle a layer, then tune the active preset.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-2">
          {PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2"
            >
              <button
                type="button"
                data-testid={`preset-${preset.id}`}
                className="min-w-0 text-left"
                onClick={() => setActive(preset.id)}
              >
                <p className={preset.id === config.active ? "font-medium" : "text-muted-foreground"}>
                  {preset.label}
                </p>
                <p className="truncate text-xs text-muted-foreground">{preset.hint}</p>
              </button>
              {preset.looping ? (
                <Switch
                  className="shrink-0"
                  checked={config.enabled[preset.id]}
                  onCheckedChange={(checked) => setEnabled(preset.id, checked)}
                  aria-label={`Toggle ${preset.label}`}
                  data-testid={`toggle-${preset.id}`}
                />
              ) : (
                <Button
                  type="button"
                  size="sm"
                  className="shrink-0"
                  data-testid="replay-confetti"
                  onClick={() => {
                    setActive("confetti")
                    onReplay()
                  }}
                >
                  Replay
                </Button>
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-4">
          <p className="text-sm font-medium">{meta.label} controls</p>
          <RangeControl
            id="emission"
            label={meta.emissionLabel}
            value={params.emissionRate}
            min={meta.emissionMin}
            max={meta.emissionMax}
            step={meta.emissionStep}
            digits={0}
            onChange={(emissionRate) => patch({ emissionRate })}
          />
          <RangeControl
            id="size"
            label="Particle size"
            value={params.size}
            min={meta.sizeMin}
            max={meta.sizeMax}
            step={meta.sizeStep}
            digits={2}
            onChange={(size) => patch({ size })}
          />
          <RangeControl
            id="lifetime"
            label="Lifetime"
            value={params.lifetime}
            min={meta.lifeMin}
            max={meta.lifeMax}
            step={meta.lifeStep}
            digits={2}
            onChange={(lifetime) => patch({ lifetime })}
          />
          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="color">Color</Label>
              <span className="font-mono text-xs text-muted-foreground">{params.color}</span>
            </div>
            <input
              id="color"
              data-testid="color"
              type="color"
              value={params.color}
              onChange={(event) => patch({ color: event.target.value })}
              className="h-8 w-full cursor-pointer rounded-md border border-input bg-transparent"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RangeControl({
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
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        <span className="font-mono text-xs text-muted-foreground">{formatNumber(value, digits)}</span>
      </div>
      <Slider
        id={id}
        data-testid={id}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(next) => onChange(next[0] ?? value)}
      />
    </div>
  )
}
