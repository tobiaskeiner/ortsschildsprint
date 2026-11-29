// Sign summaries appended to Strava activity descriptions. Shared so the API
// writes exactly the text the dashboard previews.

export const activitySummaryPresets = [
  "classic",
  "compact",
  "sprint",
  "link",
] as const;
export type ActivitySummaryPreset = (typeof activitySummaryPresets)[number];

export const activitySummaryLanguages = ["en", "de"] as const;
export type ActivitySummaryLanguage = (typeof activitySummaryLanguages)[number];

export const DEFAULT_ACTIVITY_SUMMARY_PRESET: ActivitySummaryPreset = "classic";
export const DEFAULT_ACTIVITY_SUMMARY_LANGUAGE: ActivitySummaryLanguage = "en";

type Formatter = (count: number) => string;

const formatters: Record<
  ActivitySummaryLanguage,
  Record<ActivitySummaryPreset, Formatter>
> = {
  en: {
    classic: (n) =>
      `🪧 Ortsschildsprint: ${n} new city limit ${n === 1 ? "sign" : "signs"} collected.`,
    compact: (n) =>
      `🪧 +${n} city limit ${n === 1 ? "sign" : "signs"} · Ortsschildsprint`,
    sprint: (n) =>
      `🪧 Sprinted past ${n} new city limit ${n === 1 ? "sign" : "signs"}! #Ortsschildsprint`,
    link: (n) =>
      `🪧 ${n} new city limit ${n === 1 ? "sign" : "signs"} collected – ortsschildsprint.com`,
  },
  de: {
    classic: (n) =>
      `🪧 Ortsschildsprint: ${n} ${n === 1 ? "neues Ortsschild" : "neue Ortsschilder"} gesammelt.`,
    compact: (n) =>
      `🪧 +${n} ${n === 1 ? "Ortsschild" : "Ortsschilder"} · Ortsschildsprint`,
    sprint: (n) =>
      `🪧 ${n} ${n === 1 ? "neues Ortsschild" : "neue Ortsschilder"} ersprintet! #Ortsschildsprint`,
    link: (n) =>
      `🪧 ${n} ${n === 1 ? "neues Ortsschild" : "neue Ortsschilder"} gesammelt – ortsschildsprint.com`,
  },
};

export const formatActivitySummary = (
  preset: ActivitySummaryPreset,
  language: ActivitySummaryLanguage,
  newSignCount: number,
) => formatters[language][preset](newSignCount);

// Matches a previously appended summary in any preset or language (and the
// historic "Ortschildsprint" misspelling), so it can be replaced rather than
// duplicated.
export const ACTIVITY_SUMMARY_PATTERN = /\n*🪧[^\n]*orts?schildsprint.*$/is;

export const isActivitySummaryPreset = (
  value: unknown,
): value is ActivitySummaryPreset =>
  activitySummaryPresets.includes(value as ActivitySummaryPreset);

export const isActivitySummaryLanguage = (
  value: unknown,
): value is ActivitySummaryLanguage =>
  activitySummaryLanguages.includes(value as ActivitySummaryLanguage);
