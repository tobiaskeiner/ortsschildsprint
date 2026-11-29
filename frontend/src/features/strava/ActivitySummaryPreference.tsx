import { LocalIcon } from "../../components/LocalIcon";
import { FormattedMessage, useIntl } from "react-intl";
import {
  activitySummaryLanguages,
  activitySummaryPresets,
  formatActivitySummary,
  type ActivitySummaryLanguage,
  type ActivitySummaryPreset,
} from "../../../../shared/activitySummary";

// Sample count used to preview each summary text.
const PREVIEW_SIGN_COUNT = 3;

export interface ActivitySummaryPreferenceChange {
  appendSignSummary?: boolean;
  summaryPreset?: ActivitySummaryPreset;
  summaryLanguage?: ActivitySummaryLanguage;
}

interface ActivitySummaryPreferenceProps {
  canWriteActivities: boolean;
  error?: string;
  isSaving: boolean;
  onChange: (change: ActivitySummaryPreferenceChange) => void;
  appendSignSummary: boolean;
  summaryPreset: ActivitySummaryPreset;
  summaryLanguage: ActivitySummaryLanguage;
}

export const ActivitySummaryPreference = ({
  appendSignSummary,
  canWriteActivities,
  error,
  isSaving,
  onChange,
  summaryLanguage,
  summaryPreset,
}: ActivitySummaryPreferenceProps) => {
  const intl = useIntl();

  return (
    <section className="strava-operation">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] bg-town-sign text-[#171716]">
            <LocalIcon name={appendSignSummary ? "note" : "noteOff"} />
          </span>
          <div>
            <h2 className="font-headline text-base font-black text-on-surface">
              <FormattedMessage id="strava.preference.title" />
            </h2>
            <p className="mt-0.5 text-sm text-secondary">
              <FormattedMessage
                id={
                  appendSignSummary
                    ? "strava.preference.enabled.description"
                    : "strava.preference.disabled.description"
                }
              />
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          {canWriteActivities ? (
            <>
              <span
                aria-live="polite"
                className="min-w-9 text-right font-headline text-xs font-black tracking-wide text-secondary uppercase"
              >
                <FormattedMessage
                  id={
                    isSaving
                      ? "strava.preference.saving"
                      : appendSignSummary
                        ? "strava.preference.on"
                        : "strava.preference.off"
                  }
                />
              </span>
              <button
                aria-busy={isSaving}
                aria-checked={appendSignSummary}
                aria-label={intl.formatMessage({
                  id: appendSignSummary
                    ? "strava.preference.disable"
                    : "strava.preference.enable",
                })}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition-colors duration-200 hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface disabled:cursor-wait disabled:opacity-60 ${
                  appendSignSummary
                    ? "bg-on-surface"
                    : "bg-surface-container-highest"
                }`}
                disabled={isSaving}
                onClick={() =>
                  onChange({ appendSignSummary: !appendSignSummary })
                }
                role="switch"
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${
                    appendSignSummary ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </>
          ) : (
            <a
              className="rounded-full bg-on-surface px-4 py-2.5 font-headline text-xs font-black text-surface transition-[opacity,transform] hover:scale-[1.02] hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
              href="/api/strava/connect?activity_summary=1"
            >
              <FormattedMessage id="strava.preference.reconnect" />
            </a>
          )}
        </div>
      </div>
      {canWriteActivities && appendSignSummary && (
        <div className="mt-4">
          <div className="flex items-center justify-between gap-3">
            <h3
              className="font-headline text-sm font-black text-on-surface"
              id="activity-summary-text-title"
            >
              <FormattedMessage id="strava.preference.text.title" />
            </h3>
            <div
              aria-label={intl.formatMessage({
                id: "strava.preference.language.label",
              })}
              className="flex shrink-0 rounded-full bg-surface-container-high p-0.5"
              role="radiogroup"
            >
              {activitySummaryLanguages.map((language) => {
                const isSelected = language === summaryLanguage;
                return (
                  <button
                    aria-checked={isSelected}
                    aria-label={intl.formatMessage({
                      id: `strava.preference.language.${language}`,
                    })}
                    className={`min-h-8 min-w-10 rounded-full px-3 font-headline text-xs font-black uppercase transition-colors hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface disabled:cursor-wait ${
                      isSelected
                        ? "bg-on-surface text-surface"
                        : "text-secondary hover:text-on-surface"
                    }`}
                    disabled={isSaving}
                    key={language}
                    onClick={() =>
                      !isSelected && onChange({ summaryLanguage: language })
                    }
                    role="radio"
                    type="button"
                  >
                    {language}
                  </button>
                );
              })}
            </div>
          </div>
          <div
            aria-labelledby="activity-summary-text-title"
            className="mt-3 grid gap-2"
            role="radiogroup"
          >
            {activitySummaryPresets.map((preset) => {
              const isSelected = preset === summaryPreset;
              return (
                <label
                  className="strava-connect-choice flex cursor-pointer items-center gap-3 rounded-[1rem] px-3.5 py-3 text-on-surface transition-[border-color,background-color] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-town-sign"
                  data-selected={isSelected}
                  key={preset}
                >
                  <input
                    checked={isSelected}
                    className="sr-only"
                    disabled={isSaving}
                    name="activity-summary-preset"
                    onChange={() => onChange({ summaryPreset: preset })}
                    type="radio"
                    value={preset}
                  />
                  <span
                    className="min-w-0 flex-1 text-sm leading-snug break-words"
                    lang={summaryLanguage}
                  >
                    {formatActivitySummary(
                      preset,
                      summaryLanguage,
                      PREVIEW_SIGN_COUNT,
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-town-sign bg-town-sign text-[#171716]"
                        : "border-outline-variant bg-surface-container-lowest"
                    }`}
                  >
                    {isSelected && <LocalIcon name="check" size={13} />}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-secondary">
            <FormattedMessage id="strava.preference.text.hint" />
          </p>
        </div>
      )}
      {!canWriteActivities && (
        <p className="mt-3 text-xs text-secondary">
          <FormattedMessage id="strava.preference.permission" />
        </p>
      )}
      {error && <p className="mt-3 text-sm text-error">{error}</p>}
    </section>
  );
};
