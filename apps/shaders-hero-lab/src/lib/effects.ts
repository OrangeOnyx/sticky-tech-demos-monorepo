export const COLOR_SPACES = ["linear", "oklch", "oklab"] as const

export type ColorSpace = (typeof COLOR_SPACES)[number]

export type EffectId = "gradient" | "grain" | "glow" | "mesh"

export type GradientSettings = {
  colorA: string
  colorB: string
  angle: number
  colorSpace: ColorSpace
}

export type GrainSettings = {
  colorA: string
  colorB: string
  angle: number
  strength: number
  bias: number
  animated: boolean
}

export type GlowSettings = {
  fieldA: string
  fieldB: string
  angle: number
  color: string
  radius: number
  softness: number
  smoothing: number
}

export type MeshSettings = {
  speed: number
  swirl: number
  drift: number
}

export type Settings = {
  effect: EffectId
  gradient: GradientSettings
  grain: GrainSettings
  glow: GlowSettings
  mesh: MeshSettings
}

export const EFFECTS: { id: EffectId; label: string; detail: string }[] = [
  { id: "gradient", label: "Gradient", detail: "Two-color linear wash" },
  { id: "grain", label: "Film grain", detail: "Grain laid over a gradient" },
  { id: "glow", label: "Cursor glow", detail: "A soft light that follows the pointer" },
  { id: "mesh", label: "Mesh", detail: "A drifting three-color field" },
]

export const MESH_STOPS = [
  { color: "#07140f", position: 0 },
  { color: "#1f6b4a", position: 0.42 },
  { color: "#e7c27a", position: 1 },
] as const

export const defaultSettings: Settings = {
  effect: "gradient",
  gradient: {
    colorA: "#0c2419",
    colorB: "#c6a15a",
    angle: 128,
    colorSpace: "oklch",
  },
  grain: {
    colorA: "#07140f",
    colorB: "#245c45",
    angle: 160,
    strength: 0.45,
    bias: 2,
    animated: true,
  },
  glow: {
    fieldA: "#07140f",
    fieldB: "#163528",
    angle: 140,
    color: "#e7c27a",
    radius: 0.42,
    softness: 1,
    smoothing: 0.16,
  },
  mesh: {
    speed: 0.6,
    swirl: 0.22,
    drift: 0.35,
  },
}

export function formatNumber(value: number, digits: number): string {
  const factor = 10 ** digits
  const rounded = Math.round(value * factor) / factor
  return String(rounded)
}

function cssAngle(angle: number): string {
  return `${formatNumber(angle, 0)}deg`
}

export function fallbackBackground(settings: Settings): string {
  switch (settings.effect) {
    case "gradient":
      return `linear-gradient(${cssAngle(settings.gradient.angle)}, ${settings.gradient.colorA}, ${settings.gradient.colorB})`
    case "grain":
      return `linear-gradient(${cssAngle(settings.grain.angle)}, ${settings.grain.colorA}, ${settings.grain.colorB})`
    case "glow":
      return `radial-gradient(circle at 32% 38%, ${settings.glow.color}, transparent 58%), linear-gradient(${cssAngle(settings.glow.angle)}, ${settings.glow.fieldA}, ${settings.glow.fieldB})`
    case "mesh":
      return `linear-gradient(128deg, ${MESH_STOPS[0].color}, ${MESH_STOPS[1].color} 42%, ${MESH_STOPS[2].color})`
  }
}

function importLine(names: string[]): string {
  return `import { ${names.join(", ")} } from "shaders/react"`
}

function gradientJsx(gradient: GradientSettings, indent: string): string {
  return [
    `${indent}<LinearGradient`,
    `${indent}  colorA="${gradient.colorA}"`,
    `${indent}  colorB="${gradient.colorB}"`,
    `${indent}  angle={${formatNumber(gradient.angle, 0)}}`,
    `${indent}  colorSpace="${gradient.colorSpace}"`,
    `${indent}/>`,
  ].join("\n")
}

export function buildSnippet(settings: Settings): string {
  const body = (() => {
    switch (settings.effect) {
      case "gradient":
        return gradientJsx(settings.gradient, "      ")
      case "grain": {
        const grain = settings.grain
        return [
          "      <FilmGrain",
          `        strength={${formatNumber(grain.strength, 2)}}`,
          `        bias={${formatNumber(grain.bias, 1)}}`,
          `        animated={${grain.animated ? "true" : "false"}}`,
          "      >",
          gradientJsx(
            {
              colorA: grain.colorA,
              colorB: grain.colorB,
              angle: grain.angle,
              colorSpace: "oklch",
            },
            "        ",
          ),
          "      </FilmGrain>",
        ].join("\n")
      }
      case "glow": {
        const glow = settings.glow
        return [
          gradientJsx(
            {
              colorA: glow.fieldA,
              colorB: glow.fieldB,
              angle: glow.angle,
              colorSpace: "oklch",
            },
            "      ",
          ),
          "      <Circle",
          `        color="${glow.color}"`,
          `        radius={${formatNumber(glow.radius, 2)}}`,
          `        softness={${formatNumber(glow.softness, 2)}}`,
          '        blendMode="screen"',
          "        center={{",
          '          type: "mouse-position",',
          `          smoothing: ${formatNumber(glow.smoothing, 2)},`,
          "        }}",
          "      />",
        ].join("\n")
      }
      case "mesh": {
        const mesh = settings.mesh
        const stops = MESH_STOPS.map(
          (stop) =>
            `          { color: "${stop.color}", position: ${formatNumber(stop.position, 2)} },`,
        ).join("\n")
        return [
          "      <MeshGradient",
          "        stops={[",
          stops,
          "        ]}",
          '        colorSpace="oklab"',
          "        count={3}",
          `        speed={${formatNumber(mesh.speed, 2)}}`,
          `        swirl={${formatNumber(mesh.swirl, 2)}}`,
          `        drift={${formatNumber(mesh.drift, 2)}}`,
          "      />",
        ].join("\n")
      }
    }
  })()

  const names = (() => {
    switch (settings.effect) {
      case "gradient":
        return ["LinearGradient", "Shader"]
      case "grain":
        return ["FilmGrain", "LinearGradient", "Shader"]
      case "glow":
        return ["Circle", "LinearGradient", "Shader"]
      case "mesh":
        return ["MeshGradient", "Shader"]
    }
  })()

  return `${importLine(names)}

export function HeroBackground() {
  return (
    <Shader className="absolute inset-0 h-full w-full">
${body}
    </Shader>
  )
}
`
}
