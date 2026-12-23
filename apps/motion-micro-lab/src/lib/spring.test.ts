import assert from "node:assert/strict"
import { test } from "node:test"
import { SAMPLE_STRINGS, TENANTS } from "./sample.ts"
import {
  DEFAULT_SPRING,
  SPRING_PRESETS,
  buildSpringSnippet,
  clampSpring,
  matchingPreset,
  springTransition,
} from "./spring.ts"

test("smooth is the default spring", () => {
  assert.deepEqual(DEFAULT_SPRING, SPRING_PRESETS.smooth)
  assert.equal(matchingPreset(DEFAULT_SPRING), "smooth")
})

test("presets stay inside the tuner range", () => {
  for (const preset of Object.values(SPRING_PRESETS)) {
    assert.deepEqual(clampSpring(preset), preset)
  }
})

test("clampSpring keeps values inside the sliders", () => {
  assert.deepEqual(clampSpring({ stiffness: 12, damping: 90, mass: 9 }), {
    stiffness: 40,
    damping: 60,
    mass: 3,
  })
})

test("snippet prints the current spring", () => {
  const code = buildSpringSnippet({ stiffness: 520, damping: 34, mass: 0.7 })
  assert.match(code, /type: "spring"/)
  assert.match(code, /stiffness: 520/)
  assert.match(code, /damping: 34/)
  assert.match(code, /mass: 0.7/)
})

test("moving a slider changes the snippet", () => {
  const before = buildSpringSnippet(DEFAULT_SPRING)
  const after = buildSpringSnippet({ ...DEFAULT_SPRING, stiffness: 410 })
  assert.notEqual(before, after)
  assert.match(after, /stiffness: 410/)
})

test("springTransition uses the clamped values", () => {
  assert.deepEqual(springTransition({ stiffness: 900, damping: 1, mass: 0.1 }), {
    type: "spring",
    stiffness: 800,
    damping: 4,
    mass: 0.3,
  })
})

test("sample copy stays invented", () => {
  const blob = SAMPLE_STRINGS.join(" ")
  assert.match(blob, /Hearth & Pine Commons/)
  assert.match(blob, /Marrow Coffee/)
  assert.equal(TENANTS.length, 6)
  assert.doesNotMatch(blob, /On The Boulevard|Atlas|Orange Ocean/i)
})
