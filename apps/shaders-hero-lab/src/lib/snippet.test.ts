import assert from "node:assert/strict"
import { test } from "node:test"
import {
  buildSnippet,
  defaultSettings,
  fallbackBackground,
  type EffectId,
} from "./effects.ts"

test("gradient snippet uses LinearGradient and the current angle", () => {
  const code = buildSnippet(defaultSettings)
  assert.match(code, /from "shaders\/react"/)
  assert.match(code, /<LinearGradient/)
  assert.match(code, /colorA="#0c2419"/)
  assert.match(code, /colorB="#c6a15a"/)
  assert.match(code, /angle=\{128\}/)
  assert.match(code, /colorSpace="oklch"/)
  assert.doesNotMatch(code, /FilmGrain|Circle|MeshGradient/)
})

test("film grain wraps the gradient and prints strength", () => {
  const code = buildSnippet({
    ...defaultSettings,
    effect: "grain",
    grain: { ...defaultSettings.grain, strength: 0.72, bias: 4.5, animated: false },
  })
  assert.match(code, /<FilmGrain/)
  assert.match(code, /strength=\{0\.72\}/)
  assert.match(code, /bias=\{4\.5\}/)
  assert.match(code, /animated=\{false\}/)
  assert.match(code, /<LinearGradient/)
  assert.match(code, /colorA="#07140f"/)
})

test("cursor glow follows the pointer", () => {
  const code = buildSnippet({
    ...defaultSettings,
    effect: "glow",
    glow: { ...defaultSettings.glow, radius: 0.55, smoothing: 0.3 },
  })
  assert.match(code, /<Circle/)
  assert.match(code, /radius=\{0\.55\}/)
  assert.match(code, /blendMode="screen"/)
  assert.match(code, /type: "mouse-position"/)
  assert.match(code, /smoothing: 0\.3/)
})

test("mesh snippet includes the palette and swirl", () => {
  const code = buildSnippet({
    ...defaultSettings,
    effect: "mesh",
    mesh: { ...defaultSettings.mesh, swirl: -0.4, speed: 1.25 },
  })
  assert.match(code, /<MeshGradient/)
  assert.match(code, /color: "#1f6b4a"/)
  assert.match(code, /swirl=\{-0\.4\}/)
  assert.match(code, /speed=\{1\.25\}/)
  assert.match(code, /count=\{3\}/)
})

test("moving a control changes only the matching snippet", () => {
  const before = buildSnippet(defaultSettings)
  const after = buildSnippet({
    ...defaultSettings,
    gradient: { ...defaultSettings.gradient, angle: 40, colorSpace: "oklab" },
  })
  assert.notEqual(before, after)
  assert.match(after, /angle=\{40\}/)
  assert.match(after, /colorSpace="oklab"/)
})

test("each effect has a static css fallback", () => {
  const ids: EffectId[] = ["gradient", "grain", "glow", "mesh"]
  for (const effect of ids) {
    const css = fallbackBackground({ ...defaultSettings, effect })
    assert.match(css, /#|rgb/)
    assert.match(css, /gradient/)
  }
  assert.match(fallbackBackground({ ...defaultSettings, effect: "glow" }), /radial-gradient/)
})
