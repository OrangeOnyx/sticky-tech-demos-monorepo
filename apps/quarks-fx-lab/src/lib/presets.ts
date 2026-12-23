export const PRESET_IDS = [
  "confetti",
  "flare",
  "fireflies",
  "smoke",
  "fountain",
] as const

export type PresetId = (typeof PRESET_IDS)[number]

export type PresetParams = {
  emissionRate: number
  color: string
  size: number
  lifetime: number
}

export type LabConfig = {
  version: 1
  active: PresetId
  enabled: Record<PresetId, boolean>
  params: Record<PresetId, PresetParams>
}

export type PresetMeta = {
  id: PresetId
  label: string
  hint: string
  looping: boolean
  emissionLabel: string
  emissionMin: number
  emissionMax: number
  emissionStep: number
  sizeMin: number
  sizeMax: number
  sizeStep: number
  lifeMin: number
  lifeMax: number
  lifeStep: number
}

export const PRESETS: PresetMeta[] = [
  {
    id: "confetti",
    label: "Leased!",
    hint: "One-shot confetti burst over the roof.",
    looping: false,
    emissionLabel: "Burst count",
    emissionMin: 20,
    emissionMax: 180,
    emissionStep: 5,
    sizeMin: 0.12,
    sizeMax: 0.7,
    sizeStep: 0.01,
    lifeMin: 0.8,
    lifeMax: 4,
    lifeStep: 0.1,
  },
  {
    id: "flare",
    label: "Alert flare",
    hint: "Maintenance beacon sparks on the roof corner.",
    looping: true,
    emissionLabel: "Emission rate",
    emissionMin: 4,
    emissionMax: 80,
    emissionStep: 1,
    sizeMin: 0.1,
    sizeMax: 0.7,
    sizeStep: 0.01,
    lifeMin: 0.3,
    lifeMax: 2.4,
    lifeStep: 0.05,
  },
  {
    id: "fireflies",
    label: "Walkway fireflies",
    hint: "Slow motes drifting over the path.",
    looping: true,
    emissionLabel: "Emission rate",
    emissionMin: 2,
    emissionMax: 40,
    emissionStep: 1,
    sizeMin: 0.08,
    sizeMax: 0.45,
    sizeStep: 0.01,
    lifeMin: 1.5,
    lifeMax: 8,
    lifeStep: 0.1,
  },
  {
    id: "smoke",
    label: "Chimney smoke",
    hint: "Soft plume from the rooftop vent.",
    looping: true,
    emissionLabel: "Emission rate",
    emissionMin: 4,
    emissionMax: 50,
    emissionStep: 1,
    sizeMin: 0.4,
    sizeMax: 2.2,
    sizeStep: 0.02,
    lifeMin: 1.2,
    lifeMax: 6,
    lifeStep: 0.1,
  },
  {
    id: "fountain",
    label: "Fountain mist",
    hint: "Welcome shimmer at the entry fountain.",
    looping: true,
    emissionLabel: "Emission rate",
    emissionMin: 8,
    emissionMax: 90,
    emissionStep: 1,
    sizeMin: 0.08,
    sizeMax: 0.45,
    sizeStep: 0.01,
    lifeMin: 0.4,
    lifeMax: 2.8,
    lifeStep: 0.05,
  },
]

export const DEFAULT_PARAMS: Record<PresetId, PresetParams> = {
  confetti: { emissionRate: 110, color: "#e4c48a", size: 0.32, lifetime: 2.4 },
  flare: { emissionRate: 36, color: "#ff7a3a", size: 0.28, lifetime: 0.9 },
  fireflies: { emissionRate: 18, color: "#d6f08a", size: 0.2, lifetime: 4.2 },
  smoke: { emissionRate: 22, color: "#d8d2c6", size: 1.05, lifetime: 3.4 },
  fountain: { emissionRate: 48, color: "#d7eef2", size: 0.16, lifetime: 1.1 },
}

export function defaultConfig(): LabConfig {
  return {
    version: 1,
    active: "fireflies",
    enabled: {
      confetti: false,
      flare: true,
      fireflies: true,
      smoke: true,
      fountain: true,
    },
    params: structuredClone(DEFAULT_PARAMS),
  }
}

export function presetMeta(id: PresetId): PresetMeta {
  const meta = PRESETS.find((preset) => preset.id === id)
  if (!meta) throw new Error(`Unknown preset ${id}`)
  return meta
}

export function clampParams(id: PresetId, params: PresetParams): PresetParams {
  const meta = presetMeta(id)
  return {
    emissionRate: clamp(params.emissionRate, meta.emissionMin, meta.emissionMax),
    color: normalizeHex(params.color),
    size: clamp(params.size, meta.sizeMin, meta.sizeMax),
    lifetime: clamp(params.lifetime, meta.lifeMin, meta.lifeMax),
  }
}

export function exportConfig(config: LabConfig): string {
  return `${JSON.stringify(config, null, 2)}\n`
}

export function parseConfig(raw: string): LabConfig {
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    throw new Error("JSON could not be parsed.")
  }
  if (!isRecord(data)) throw new Error("Preset JSON must be an object.")
  if (data.version !== 1) throw new Error("Unsupported preset version.")
  if (!isPresetId(data.active)) throw new Error("Unknown active preset.")
  if (!isRecord(data.enabled) || !isRecord(data.params)) {
    throw new Error("Preset JSON is missing enabled flags or params.")
  }

  const enabled = {} as Record<PresetId, boolean>
  const params = {} as Record<PresetId, PresetParams>
  for (const id of PRESET_IDS) {
    enabled[id] = Boolean(data.enabled[id])
    const entry = data.params[id]
    if (!isRecord(entry)) throw new Error(`Missing params for ${id}.`)
    params[id] = clampParams(id, {
      emissionRate: asNumber(entry.emissionRate, `${id} emissionRate`),
      color: asString(entry.color, `${id} color`),
      size: asNumber(entry.size, `${id} size`),
      lifetime: asNumber(entry.lifetime, `${id} lifetime`),
    })
  }

  return { version: 1, active: data.active, enabled, params }
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = normalizeHex(hex)
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16) / 255,
    g: Number.parseInt(normalized.slice(3, 5), 16) / 255,
    b: Number.parseInt(normalized.slice(5, 7), 16) / 255,
  }
}

export function formatNumber(value: number, digits: number): string {
  return value.toFixed(digits)
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function normalizeHex(value: string): string {
  const hex = value.trim()
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
    throw new Error(`Color must be a 6-digit hex value, got ${value}`)
  }
  return hex.toLowerCase()
}

function isPresetId(value: unknown): value is PresetId {
  return typeof value === "string" && (PRESET_IDS as readonly string[]).includes(value)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function asNumber(value: unknown, label: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${label} must be a finite number.`)
  }
  return value
}

function asString(value: unknown, label: string): string {
  if (typeof value !== "string") throw new Error(`${label} must be a string.`)
  return value
}
