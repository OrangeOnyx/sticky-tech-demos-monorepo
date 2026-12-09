import { Circle, FilmGrain, LinearGradient, MeshGradient } from "shaders/react"
import { MESH_STOPS, type Settings } from "@/lib/effects"

export function EffectLayers({ settings }: { settings: Settings }) {
  switch (settings.effect) {
    case "gradient":
      return (
        <LinearGradient
          colorA={settings.gradient.colorA}
          colorB={settings.gradient.colorB}
          angle={settings.gradient.angle}
          colorSpace={settings.gradient.colorSpace}
        />
      )
    case "grain":
      return (
        <FilmGrain
          strength={settings.grain.strength}
          bias={settings.grain.bias}
          animated={settings.grain.animated}
        >
          <LinearGradient
            colorA={settings.grain.colorA}
            colorB={settings.grain.colorB}
            angle={settings.grain.angle}
            colorSpace="oklch"
          />
        </FilmGrain>
      )
    case "glow":
      return (
        <>
          <LinearGradient
            colorA={settings.glow.fieldA}
            colorB={settings.glow.fieldB}
            angle={settings.glow.angle}
            colorSpace="oklch"
          />
          <Circle
            color={settings.glow.color}
            radius={settings.glow.radius}
            softness={settings.glow.softness}
            blendMode="screen"
            center={{
              type: "mouse-position",
              smoothing: settings.glow.smoothing,
            }}
          />
        </>
      )
    case "mesh":
      return (
        <MeshGradient
          stops={MESH_STOPS.map((stop) => ({ ...stop }))}
          colorSpace="oklab"
          count={3}
          speed={settings.mesh.speed}
          swirl={settings.mesh.swirl}
          drift={settings.mesh.drift}
        />
      )
  }
}
