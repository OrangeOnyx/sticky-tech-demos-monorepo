import type { SceneId } from "./timing.ts";

export type TemplateId = "paper" | "ink" | "terra";

export type Brief = {
  propertyName: string;
  address: string;
  highlights: [string, string, string];
  statLabel: string;
  statValue: string;
  callToAction: string;
  durations: Record<SceneId, number>;
};

export const TEMPLATES: { id: TemplateId; name: string; note: string }[] = [
  {
    id: "paper",
    name: "Paper",
    note: "Warm off-white field, ink type, olive rule",
  },
  {
    id: "ink",
    name: "Ink",
    note: "Near-black field, cream type, terracotta bar",
  },
  {
    id: "terra",
    name: "Terra",
    note: "Terracotta panel, olive labels, ink type",
  },
];

/** Invented listing. Not a real property, tenant, or brokerage record. */
export const SAMPLE_BRIEF: Brief = {
  propertyName: "Millwork Exchange",
  address: "180 Cedar Wharf, Millford",
  highlights: [
    "Corner glass on the streetcar line",
    "Grade-level doors at the loading court",
    "Roof deck facing the mill pond",
  ],
  statLabel: "Available",
  statValue: "18,600 SF",
  callToAction: "Schedule a tour",
  durations: {
    intro: 2.6,
    "highlight-1": 2.2,
    "highlight-2": 2.2,
    "highlight-3": 2.2,
    stat: 2.6,
    cta: 2.8,
  },
};

export function textOr(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}
