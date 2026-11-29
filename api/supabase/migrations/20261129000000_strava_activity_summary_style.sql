-- Riders can pick how the sign summary on their Strava activities reads.
-- Existing athletes keep the original English "classic" text.
alter table public.strava_athletes
  add column if not exists sign_summary_preset text not null default 'classic',
  add column if not exists sign_summary_language text not null default 'en';

alter table public.strava_athletes
  drop constraint if exists strava_athletes_sign_summary_preset_check,
  add constraint strava_athletes_sign_summary_preset_check
    check (sign_summary_preset in ('classic', 'compact', 'sprint', 'link')),
  drop constraint if exists strava_athletes_sign_summary_language_check,
  add constraint strava_athletes_sign_summary_language_check
    check (sign_summary_language in ('en', 'de'));
