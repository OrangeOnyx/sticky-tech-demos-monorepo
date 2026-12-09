import {
  COLOR_SPACES,
  EFFECTS,
  formatNumber,
  type ColorSpace,
  type EffectId,
  type Settings,
} from "@/lib/effects"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

function ColorControl({
  id,
  label,
  value,
  onChange,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">{value}</span>
        <input
          id={id}
          data-testid={id}
          type="color"
          value={value}
          aria-label={label}
          className="size-8 cursor-pointer rounded-md border border-border bg-transparent p-0.5"
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  )
}

export function EffectControls({
  settings,
  onChange,
}: {
  settings: Settings
  onChange: (settings: Settings) => void
}) {
  function choose(effect: EffectId) {
    onChange({ ...settings, effect })
  }

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Background</CardTitle>
          <CardDescription>One effect, live on the hero and the pricing card.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          {EFFECTS.map((effect) => {
            const selected = settings.effect === effect.id
            return (
              <button
                key={effect.id}
                type="button"
                data-testid={`effect-${effect.id}`}
                aria-pressed={selected}
                onClick={() => choose(effect.id)}
                className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-muted"
                }`}
              >
                <span className="block text-sm font-medium">{effect.label}</span>
                <span className={`block text-xs ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {effect.detail}
                </span>
              </button>
            )
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Changes update the preview and the code together.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {settings.effect === "gradient" ? (
            <>
              <ColorControl
                id="gradient-color-a"
                label="Color A"
                value={settings.gradient.colorA}
                onChange={(colorA) =>
                  onChange({ ...settings, gradient: { ...settings.gradient, colorA } })
                }
              />
              <ColorControl
                id="gradient-color-b"
                label="Color B"
                value={settings.gradient.colorB}
                onChange={(colorB) =>
                  onChange({ ...settings, gradient: { ...settings.gradient, colorB } })
                }
              />
              <RangeControl
                id="gradient-angle"
                label="Angle"
                value={settings.gradient.angle}
                min={0}
                max={360}
                step={1}
                digits={0}
                onChange={(angle) =>
                  onChange({ ...settings, gradient: { ...settings.gradient, angle } })
                }
              />
              <ColorSpaceControl
                id="gradient-color-space"
                value={settings.gradient.colorSpace}
                onChange={(colorSpace) =>
                  onChange({ ...settings, gradient: { ...settings.gradient, colorSpace } })
                }
              />
            </>
          ) : null}

          {settings.effect === "grain" ? (
            <>
              <ColorControl
                id="grain-color-a"
                label="Color A"
                value={settings.grain.colorA}
                onChange={(colorA) => onChange({ ...settings, grain: { ...settings.grain, colorA } })}
              />
              <ColorControl
                id="grain-color-b"
                label="Color B"
                value={settings.grain.colorB}
                onChange={(colorB) => onChange({ ...settings, grain: { ...settings.grain, colorB } })}
              />
              <RangeControl
                id="grain-angle"
                label="Angle"
                value={settings.grain.angle}
                min={0}
                max={360}
                step={1}
                digits={0}
                onChange={(angle) => onChange({ ...settings, grain: { ...settings.grain, angle } })}
              />
              <RangeControl
                id="grain-strength"
                label="Strength"
                value={settings.grain.strength}
                min={0}
                max={1}
                step={0.01}
                digits={2}
                onChange={(strength) =>
                  onChange({ ...settings, grain: { ...settings.grain, strength } })
                }
              />
              <RangeControl
                id="grain-bias"
                label="Shadow bias"
                value={settings.grain.bias}
                min={0}
                max={10}
                step={0.1}
                digits={1}
                onChange={(bias) => onChange({ ...settings, grain: { ...settings.grain, bias } })}
              />
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="grain-animated">Animated</Label>
                <Switch
                  id="grain-animated"
                  data-testid="grain-animated"
                  checked={settings.grain.animated}
                  onCheckedChange={(animated) =>
                    onChange({ ...settings, grain: { ...settings.grain, animated } })
                  }
                />
              </div>
            </>
          ) : null}

          {settings.effect === "glow" ? (
            <>
              <ColorControl
                id="glow-color"
                label="Glow"
                value={settings.glow.color}
                onChange={(color) => onChange({ ...settings, glow: { ...settings.glow, color } })}
              />
              <ColorControl
                id="glow-field-a"
                label="Field A"
                value={settings.glow.fieldA}
                onChange={(fieldA) => onChange({ ...settings, glow: { ...settings.glow, fieldA } })}
              />
              <ColorControl
                id="glow-field-b"
                label="Field B"
                value={settings.glow.fieldB}
                onChange={(fieldB) => onChange({ ...settings, glow: { ...settings.glow, fieldB } })}
              />
              <RangeControl
                id="glow-radius"
                label="Radius"
                value={settings.glow.radius}
                min={0.1}
                max={1.2}
                step={0.01}
                digits={2}
                onChange={(radius) => onChange({ ...settings, glow: { ...settings.glow, radius } })}
              />
              <RangeControl
                id="glow-softness"
                label="Softness"
                value={settings.glow.softness}
                min={0}
                max={1}
                step={0.01}
                digits={2}
                onChange={(softness) =>
                  onChange({ ...settings, glow: { ...settings.glow, softness } })
                }
              />
              <RangeControl
                id="glow-smoothing"
                label="Follow lag"
                value={settings.glow.smoothing}
                min={0}
                max={1}
                step={0.01}
                digits={2}
                onChange={(smoothing) =>
                  onChange({ ...settings, glow: { ...settings.glow, smoothing } })
                }
              />
              <p className="text-xs text-muted-foreground">
                Move the pointer across the hero. The circle follows it with a mouse-position driver.
              </p>
            </>
          ) : null}

          {settings.effect === "mesh" ? (
            <>
              <RangeControl
                id="mesh-speed"
                label="Speed"
                value={settings.mesh.speed}
                min={0}
                max={3}
                step={0.05}
                digits={2}
                onChange={(speed) => onChange({ ...settings, mesh: { ...settings.mesh, speed } })}
              />
              <RangeControl
                id="mesh-swirl"
                label="Swirl"
                value={settings.mesh.swirl}
                min={-1}
                max={1}
                step={0.01}
                digits={2}
                onChange={(swirl) => onChange({ ...settings, mesh: { ...settings.mesh, swirl } })}
              />
              <RangeControl
                id="mesh-drift"
                label="Drift"
                value={settings.mesh.drift}
                min={0}
                max={1}
                step={0.01}
                digits={2}
                onChange={(drift) => onChange({ ...settings, mesh: { ...settings.mesh, drift } })}
              />
              <p className="text-xs text-muted-foreground">
                Cypress, leaf, and brass stays fixed. Speed, swirl, and drift are the live controls.
              </p>
            </>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}

function ColorSpaceControl({
  id,
  value,
  onChange,
}: {
  id: string
  value: ColorSpace
  onChange: (value: ColorSpace) => void
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>Color space</Label>
      <select
        id={id}
        data-testid={id}
        value={value}
        className="h-8 rounded-lg border border-input bg-background px-2 text-sm"
        onChange={(event) => onChange(event.target.value as ColorSpace)}
      >
        {COLOR_SPACES.map((space) => (
          <option key={space} value={space}>
            {space}
          </option>
        ))}
      </select>
    </div>
  )
}
