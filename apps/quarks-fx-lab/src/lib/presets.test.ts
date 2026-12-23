import assert from "node:assert/strict"
import { test } from "node:test"
import { FORBIDDEN_COPY, SAMPLE } from "./sample.ts"
import {
  DEFAULT_PARAMS,
  PRESET_IDS,
  clampParams,
  defaultConfig,
  exportConfig,
  hexToRgb,
  parseConfig,
} from "./presets.ts"

test("default config enables looping presets and leaves confetti idle", () => {
  const config = defaultConfig()
  assert.equal(config.version, 1)
  assert.equal(config.active, "fireflies")
  assert.equal(config.enabled.confetti, false)
  for (const id of PRESET_IDS) {
    if (id === "confetti") continue
    assert.equal(config.enabled[id], true)
    assert.deepEqual(config.params[id], DEFAULT_PARAMS[id])
  }
})

test("export and import round-trip the lab config", () => {
  const config = defaultConfig()
  config.active = "smoke"
  config.params.smoke = { ...config.params.smoke, emissionRate: 22, size: 0.8 }
  const json = exportConfig(config)
  const parsed = parseConfig(json)
  assert.deepEqual(parsed, config)
  assert.match(json, /"active": "smoke"/)
})

test("import clamps out-of-range slider values", () => {
  const config = defaultConfig()
  config.params.flare.emissionRate = 999
  config.params.flare.size = 0.001
  const parsed = parseConfig(JSON.stringify(config))
  assert.equal(parsed.params.flare.emissionRate, 80)
  assert.equal(parsed.params.flare.size, 0.1)
})

test("import rejects malformed payloads", () => {
  assert.throws(() => parseConfig("{"), /could not be parsed/)
  assert.throws(() => parseConfig("[]"), /must be an object/)
  assert.throws(() => parseConfig(JSON.stringify({ version: 2 })), /Unsupported/)
  assert.throws(
    () => parseConfig(JSON.stringify({ ...defaultConfig(), active: "sparkler" })),
    /Unknown active preset/,
  )
})

test("clampParams keeps hex colors and finite ranges", () => {
  const next = clampParams("fountain", {
    emissionRate: 12,
    color: "#D7EEF2",
    size: 0.1,
    lifetime: 1,
  })
  assert.equal(next.color, "#d7eef2")
  assert.throws(
    () =>
      clampParams("fountain", {
        emissionRate: 12,
        color: "cyan",
        size: 0.1,
        lifetime: 1,
      }),
    /6-digit hex/,
  )
})

test("hexToRgb converts Cypress brass", () => {
  assert.deepEqual(hexToRgb("#e4c48a"), {
    r: 228 / 255,
    g: 196 / 255,
    b: 138 / 255,
  })
})

test("sample copy stays invented and on-brand", () => {
  const blob = JSON.stringify(SAMPLE)
  assert.match(blob, /Cypress Command/)
  assert.match(blob, /Marlow Yard/)
  for (const banned of FORBIDDEN_COPY) {
    assert.equal(blob.includes(banned), false)
  }
})
