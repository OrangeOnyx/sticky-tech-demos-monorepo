import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { escapeHtml, renderComposition, RENDER_COMMAND } from "./composition.ts";
import { SAMPLE_BRIEF, type Brief } from "./sample.ts";
import { buildTimeline, clampDuration, formatClock, sceneAt, totalDuration } from "./timing.ts";

const BANNED = [/on the boulevard/i, /orange ocean/i, /\batlas\b/i];

describe("scene timing", () => {
  it("places scenes back to back and sums their durations", () => {
    const scenes = buildTimeline(SAMPLE_BRIEF.durations);
    assert.deepEqual(
      scenes.map((scene) => scene.id),
      ["intro", "highlight-1", "highlight-2", "highlight-3", "stat", "cta"],
    );
    assert.equal(scenes[0]?.start, 0);
    for (let i = 1; i < scenes.length; i += 1) {
      const prev = scenes[i - 1];
      const next = scenes[i];
      assert.ok(prev && next);
      assert.equal(next.start, Math.round((prev.start + prev.duration) * 1000) / 1000);
    }
    assert.equal(totalDuration(scenes), 14.6);
    assert.equal(sceneAt(scenes, 0), "intro");
    assert.equal(sceneAt(scenes, 2.6), "highlight-1");
    assert.equal(sceneAt(scenes, 14.6), "cta");
  });

  it("clamps edited durations before they reach the composition", () => {
    const durations = { ...SAMPLE_BRIEF.durations, intro: 0.1, cta: 40 };
    const scenes = buildTimeline(durations);
    assert.equal(scenes[0]?.duration, 0.8);
    assert.equal(scenes[5]?.duration, 12);
    assert.equal(clampDuration(Number.NaN), 0.8);
    assert.equal(formatClock(2.6), "0:02.6");
  });
});

describe("composition html", () => {
  it("uses the HyperFrames timing contract and a paused GSAP registry", () => {
    const html = renderComposition(SAMPLE_BRIEF, "paper");
    assert.match(html, /data-composition-id="main"/);
    assert.match(html, /data-duration="14\.600"/);
    for (const id of ["intro", "highlight-1", "highlight-2", "highlight-3", "stat", "cta"]) {
      assert.match(html, new RegExp(`data-composition-id="${id}"`));
      assert.match(html, new RegExp(`scene\\("${id}"`));
    }
    assert.match(html, /window\.__timelines\[key\] = tl/);
    assert.match(html, /window\.__timelines\.main = main/);
    assert.match(html, /gsap\.timeline\(\{ paused: true \}\)/);
    assert.match(html, /https:\/\/cdn\.jsdelivr\.net\/npm\/gsap@3\.14\.2\/dist\/gsap\.min\.js/);
    assert.match(html, /Millwork Exchange/);
    assert.match(html, /18,600 SF/);
    assert.match(html, /Schedule a tour/);
  });

  it("switches Paper, Ink, and Terra colors", () => {
    const paper = renderComposition(SAMPLE_BRIEF, "paper");
    const ink = renderComposition(SAMPLE_BRIEF, "ink");
    const terra = renderComposition(SAMPLE_BRIEF, "terra");
    assert.match(paper, /class="template-paper"/);
    assert.match(paper, /--bg: #ede8dc/);
    assert.match(paper, /--accent: #5c6b3e/);
    assert.match(ink, /--bg: #07070a/);
    assert.match(ink, /--accent: #c16a34/);
    assert.match(terra, /background: #c16a34/);
    assert.match(terra, /--accent: #5c6b3e/);
    assert.notEqual(paper, ink);
  });

  it("escapes text that would otherwise become markup", () => {
    const hostile: Brief = {
      ...SAMPLE_BRIEF,
      propertyName: `<script>alert(1)</script>`,
      address: `180 "Cedar" & Vine`,
    };
    const html = renderComposition(hostile, "ink");
    assert.equal(html.includes("<script>alert(1)</script>"), false);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
    assert.match(html, /180 &quot;Cedar&quot; &amp; Vine/);
    assert.equal(escapeHtml(`<b>`), "&lt;b&gt;");
  });

  it("keeps invented sample copy free of real brokerage data", () => {
    const blob = JSON.stringify(SAMPLE_BRIEF);
    for (const pattern of BANNED) {
      assert.equal(pattern.test(blob), false, pattern.source);
      assert.equal(pattern.test(renderComposition()), false, pattern.source);
    }
  });

  it("documents the CLI render because the player does not encode MP4", () => {
    assert.equal(RENDER_COMMAND, "npx hyperframes render --output spotlight.mp4");
  });
});
