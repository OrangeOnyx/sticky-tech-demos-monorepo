import { SAMPLE_BRIEF, textOr, type Brief, type TemplateId } from "./sample.ts";
import { buildTimeline, totalDuration, type SceneTiming } from "./timing.ts";

/** Pinned to the version in the HyperFrames HTML schema example. */
export const GSAP_URL = "https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js";

export const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,520;9..144,620&family=Outfit:wght@400;500;600&display=swap";

/**
 * CLI render, from the rendering guide. The download is a standalone
 * composition: save it as index.html, then run this in that folder.
 * Node >= 22.19 and FFmpeg are required. The browser player does not encode MP4.
 */
export const RENDER_COMMAND = "npx hyperframes render --output spotlight.mp4";

const PAPER = "#ede8dc";
const INK = "#07070a";
const INK_TYPE = "#17140e";
const CREAM = "#fff5d9";
const TERRA = "#c16a34";
const OLIVE = "#5c6b3e";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function normalizeBrief(input: Brief): Brief {
  return {
    propertyName: textOr(input.propertyName, "Untitled property"),
    address: textOr(input.address, "Address to come"),
    highlights: [
      textOr(input.highlights[0] ?? "", "Highlight one"),
      textOr(input.highlights[1] ?? "", "Highlight two"),
      textOr(input.highlights[2] ?? "", "Highlight three"),
    ],
    statLabel: textOr(input.statLabel, "Stat"),
    statValue: textOr(input.statValue, "—"),
    callToAction: textOr(input.callToAction, "Get in touch"),
    durations: { ...input.durations },
  };
}

function seconds(value: number): string {
  return value.toFixed(3);
}

function sceneOpen(scene: SceneTiming): string {
  return `<section
      id="scene-${scene.id}"
      class="clip scene scene-${scene.id}"
      data-composition-id="${scene.id}"
      data-label="${escapeHtml(scene.label)}"
      data-start="${seconds(scene.start)}"
      data-duration="${seconds(scene.duration)}"
      data-track-index="1"
      data-width="1920"
      data-height="1080"
    >`;
}

function frame(kickerId: string, kicker: string, titleId: string, title: string, subId: string, sub: string, ruleId: string): string {
  return `<div class="brand"><span class="mark" aria-hidden="true"></span>Cypress Command</div>
      <div class="pad">
        <p class="kicker" id="${kickerId}">${escapeHtml(kicker)}</p>
        <h1 id="${titleId}">${escapeHtml(title)}</h1>
        <div class="rule" id="${ruleId}"></div>
        <p class="sub" id="${subId}">${escapeHtml(sub)}</p>
      </div>`;
}

function scenesHtml(brief: Brief, scenes: SceneTiming[]): string {
  const byId = Object.fromEntries(scenes.map((scene) => [scene.id, scene])) as Record<
    SceneTiming["id"],
    SceneTiming
  >;
  return [
    sceneOpen(byId.intro),
    frame(
      "intro-kicker",
      "Property spotlight",
      "intro-title",
      brief.propertyName,
      "intro-sub",
      brief.address,
      "intro-rule",
    ),
    "</section>",
    sceneOpen(byId["highlight-1"]),
    frame(
      "hl1-kicker",
      "01  /  03",
      "hl1-title",
      brief.highlights[0],
      "hl1-sub",
      brief.propertyName,
      "hl1-rule",
    ),
    "</section>",
    sceneOpen(byId["highlight-2"]),
    frame(
      "hl2-kicker",
      "02  /  03",
      "hl2-title",
      brief.highlights[1],
      "hl2-sub",
      brief.propertyName,
      "hl2-rule",
    ),
    "</section>",
    sceneOpen(byId["highlight-3"]),
    frame(
      "hl3-kicker",
      "03  /  03",
      "hl3-title",
      brief.highlights[2],
      "hl3-sub",
      brief.propertyName,
      "hl3-rule",
    ),
    "</section>",
    sceneOpen(byId.stat),
    frame(
      "stat-kicker",
      brief.statLabel,
      "stat-value",
      brief.statValue,
      "stat-sub",
      brief.propertyName,
      "stat-rule",
    ),
    "</section>",
    sceneOpen(byId.cta),
    frame(
      "cta-kicker",
      "Cypress Command",
      "cta-title",
      brief.callToAction,
      "cta-sub",
      brief.address,
      "cta-rule",
    ),
    "</section>",
  ].join("\n");
}

function timelineScript(total: number): string {
  return `
    window.__timelines = window.__timelines || {};
    const main = gsap.timeline({ paused: true });
    main.to({}, { duration: ${seconds(total)} }, 0);
    window.__timelines.main = main;

    function scene(key, parts) {
      const tl = gsap.timeline({ paused: true });
      for (const part of parts) {
        tl.fromTo(part.sel, part.from, part.to, part.at);
      }
      window.__timelines[key] = tl;
    }

    const rise = { y: 18 };
    const rest = { y: 0, duration: 0.65, ease: "power3.out" };
    const grow = { scaleX: 0 };
    const drawn = { scaleX: 1, duration: 0.55, ease: "power2.out" };

    scene("intro", [
      { sel: "#intro-title", from: rise, to: rest, at: 0.12 },
      { sel: "#intro-rule", from: grow, to: drawn, at: 0.2 },
    ]);
    scene("highlight-1", [
      { sel: "#hl1-title", from: rise, to: rest, at: 0.1 },
      { sel: "#hl1-rule", from: grow, to: drawn, at: 0.18 },
    ]);
    scene("highlight-2", [
      { sel: "#hl2-title", from: rise, to: rest, at: 0.1 },
      { sel: "#hl2-rule", from: grow, to: drawn, at: 0.18 },
    ]);
    scene("highlight-3", [
      { sel: "#hl3-title", from: rise, to: rest, at: 0.1 },
      { sel: "#hl3-rule", from: grow, to: drawn, at: 0.18 },
    ]);
    scene("stat", [
      { sel: "#stat-value", from: { y: 28 }, to: { y: 0, duration: 0.65, ease: "power3.out" }, at: 0.1 },
      { sel: "#stat-rule", from: grow, to: drawn, at: 0.2 },
    ]);
    scene("cta", [
      { sel: "#cta-title", from: rise, to: rest, at: 0.1 },
      { sel: "#cta-rule", from: grow, to: drawn, at: 0.18 },
    ]);
  `;
}

export function renderComposition(input: Brief = SAMPLE_BRIEF, template: TemplateId = "paper"): string {
  const brief = normalizeBrief(input);
  const scenes = buildTimeline(brief.durations);
  const total = totalDuration(scenes);
  const title = escapeHtml(`${brief.propertyName} — Cypress Command`);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>${title}</title>
    <link rel="stylesheet" href="${FONT_URL}" />
    <script src="${GSAP_URL}"></script>
    <style>
      html, body { margin: 0; background: #000; }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        isolation: isolate;
        font-family: Outfit, "Avenir Next", sans-serif;
      }
      .clip { position: absolute; inset: 0; }
      .scene { overflow: hidden; color: var(--fg); background: var(--bg); }
      .brand {
        position: absolute;
        top: 72px;
        left: 104px;
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 22px;
        font-weight: 600;
        letter-spacing: 0.28em;
        text-transform: uppercase;
      }
      .mark {
        width: 18px;
        height: 30px;
        background: var(--mark);
        clip-path: polygon(50% 0, 100% 28%, 78% 100%, 22% 100%, 0 28%);
      }
      .pad {
        position: absolute;
        left: 104px;
        right: 120px;
        top: 250px;
      }
      .kicker {
        margin: 0 0 18px;
        font-size: 28px;
        font-weight: 600;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: var(--accent);
      }
      h1 {
        margin: 0;
        max-width: 1500px;
        font-family: Fraunces, Georgia, serif;
        font-weight: 560;
        font-size: 92px;
        line-height: 0.96;
        letter-spacing: -0.03em;
      }
      .scene-stat h1 {
        font-size: 168px;
        letter-spacing: -0.045em;
        color: var(--stat);
      }
      .rule {
        width: 180px;
        height: 4px;
        margin-top: 28px;
        background: var(--accent);
        transform-origin: left center;
      }
      .sub {
        margin: 22px 0 0;
        font-size: 36px;
        line-height: 1.3;
        color: var(--muted);
      }
      .template-paper {
        --bg: ${PAPER};
        --fg: ${INK_TYPE};
        --muted: rgba(23, 20, 14, 0.62);
        --accent: ${OLIVE};
        --mark: ${OLIVE};
        --stat: ${TERRA};
      }
      .template-paper .scene { box-shadow: inset 16px 0 0 ${OLIVE}; }
      .template-ink {
        --bg: ${INK};
        --fg: ${CREAM};
        --muted: rgba(237, 232, 220, 0.66);
        --accent: ${TERRA};
        --mark: ${TERRA};
        --stat: ${TERRA};
      }
      .template-ink .scene { box-shadow: inset 0 12px 0 ${TERRA}; }
      .template-terra {
        --bg: ${PAPER};
        --fg: ${INK_TYPE};
        --muted: rgba(23, 20, 14, 0.62);
        --accent: ${OLIVE};
        --mark: ${CREAM};
        --stat: ${TERRA};
      }
      .template-terra .scene::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 560px;
        background: ${TERRA};
      }
      .template-terra .brand { color: ${CREAM}; }
      .template-terra .pad { left: 640px; }
    </style>
  </head>
  <body>
    <div
      id="root"
      class="template-${template}"
      data-composition-id="main"
      data-start="0"
      data-duration="${seconds(total)}"
      data-width="1920"
      data-height="1080"
    >
      ${scenesHtml(brief, scenes)}
    </div>
    <script>${timelineScript(total)}</script>
  </body>
</html>
`;
}
