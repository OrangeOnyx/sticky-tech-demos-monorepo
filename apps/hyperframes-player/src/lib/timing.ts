export const SCENE_IDS = [
  "intro",
  "highlight-1",
  "highlight-2",
  "highlight-3",
  "stat",
  "cta",
] as const;

export type SceneId = (typeof SCENE_IDS)[number];

export const SCENE_LABELS: Record<SceneId, string> = {
  intro: "Intro",
  "highlight-1": "Highlight 1",
  "highlight-2": "Highlight 2",
  "highlight-3": "Highlight 3",
  stat: "Stat",
  cta: "CTA",
};

export const MIN_SCENE_SECONDS = 0.8;
export const MAX_SCENE_SECONDS = 12;

export type SceneTiming = {
  id: SceneId;
  label: string;
  start: number;
  duration: number;
};

export function clampDuration(value: number): number {
  if (!Number.isFinite(value)) return MIN_SCENE_SECONDS;
  const clamped = Math.min(MAX_SCENE_SECONDS, Math.max(MIN_SCENE_SECONDS, value));
  return Math.round(clamped * 10) / 10;
}

export function buildTimeline(durations: Record<SceneId, number>): SceneTiming[] {
  let cursorMs = 0;
  return SCENE_IDS.map((id) => {
    const durationMs = Math.round(clampDuration(durations[id]) * 1000);
    const scene: SceneTiming = {
      id,
      label: SCENE_LABELS[id],
      start: cursorMs / 1000,
      duration: durationMs / 1000,
    };
    cursorMs += durationMs;
    return scene;
  });
}

export function totalDuration(scenes: readonly SceneTiming[]): number {
  const last = scenes[scenes.length - 1];
  if (!last) return 0;
  return Math.round((last.start + last.duration) * 1000) / 1000;
}

export function sceneAt(scenes: readonly SceneTiming[], time: number): SceneId {
  const safe = Number.isFinite(time) ? time : 0;
  const match = scenes.find((scene, index) => {
    const end = scene.start + scene.duration;
    const isLast = index === scenes.length - 1;
    return safe >= scene.start && (safe < end || isLast);
  });
  return match?.id ?? "intro";
}

export function formatClock(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  const minutes = Math.floor(safe / 60);
  const rest = safe - minutes * 60;
  return `${minutes}:${rest.toFixed(1).padStart(4, "0")}`;
}
