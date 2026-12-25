import posthog from "posthog-js";

let posthogInitialized = false;

export const isPostHogEnabled = () => Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY);

export const initPostHog = (): boolean => {
  if (typeof window === "undefined") return false;
  if (posthogInitialized) return true;

  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!posthogKey) return false;

  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";
  posthog.init(posthogKey, {
    api_host: posthogHost,
    person_profiles: "identified_only",
    capture_pageview: false, // Tracked manually in PostHogPageView for App Router SPA navigations
    capture_pageleave: true,
    autocapture: true,
    capture_performance: true,
    capture_dead_clicks: true,
    session_recording: {
      maskAllInputs: true,
      maskInputOptions: {
        password: true,
      },
    },
  });
  posthogInitialized = true;
  return true;
};

export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  if (typeof window === "undefined") return;
  try {
    if (!initPostHog()) return;
    posthog.capture(eventName, properties);
  } catch (err) {
    console.warn(`[Analytics] Failed to track ${eventName}:`, err);
  }
};
