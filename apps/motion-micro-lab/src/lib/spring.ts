export type SpringSettings = {
  stiffness: number
  damping: number
  mass: number
}

export type SpringPresetId = "snappy" | "smooth" | "bouncy"

export const SPRING_PRESETS: Record<SpringPresetId, SpringSettings> = {
  snappy: { stiffness: 520, damping: 34, mass: 0.7 },
  smooth: { stiffness: 180, damping: 26, mass: 1 },
  bouncy: { stiffness: 320, damping: 12, mass: 0.85 },
}

export const DEFAULT_SPRING: SpringSettings = SPRING_PRESETS.smooth

export function clampSpring(settings: SpringSettings): SpringSettings {
  return {
    stiffness: clamp(settings.stiffness, 40, 800),
    damping: clamp(settings.damping, 4, 60),
    mass: clamp(settings.mass, 0.3, 3),
  }
}

export function springTransition(settings: SpringSettings) {
  const spring = clampSpring(settings)
  return {
    type: "spring" as const,
    stiffness: spring.stiffness,
    damping: spring.damping,
    mass: spring.mass,
  }
}

export function formatSpringNumber(value: number, digits: number) {
  return value.toFixed(digits).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1")
}

export function buildSpringSnippet(settings: SpringSettings) {
  const spring = clampSpring(settings)
  return [
    `transition={{`,
    `  type: "spring",`,
    `  stiffness: ${formatSpringNumber(spring.stiffness, 0)},`,
    `  damping: ${formatSpringNumber(spring.damping, 0)},`,
    `  mass: ${formatSpringNumber(spring.mass, 2)},`,
    `}}`,
  ].join("\n")
}

export function matchingPreset(settings: SpringSettings): SpringPresetId | null {
  const spring = clampSpring(settings)
  for (const [id, preset] of Object.entries(SPRING_PRESETS) as [
    SpringPresetId,
    SpringSettings,
  ][]) {
    if (
      preset.stiffness === spring.stiffness &&
      preset.damping === spring.damping &&
      preset.mass === spring.mass
    ) {
      return id
    }
  }
  return null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
