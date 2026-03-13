"use client";

import { useEffect } from "react";
import { DECORATIVE_EFFECTS_EVENT, DECORATIVE_EFFECTS_STORAGE_KEY } from "@/lib/accessibility";

function applyPreference(enabled: boolean) {
  document.documentElement.dataset.decorativeEffects = enabled ? "on" : "off";
}

function getInitialPreference() {
  if (typeof window === "undefined") return true;

  try {
    return window.localStorage.getItem(DECORATIVE_EFFECTS_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export default function AccessibilityPreferencesSync() {
  useEffect(() => {
    applyPreference(getInitialPreference());

    const handlePreferenceChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ enabled?: boolean }>;
      applyPreference(customEvent.detail?.enabled !== false);
    };

    window.addEventListener(DECORATIVE_EFFECTS_EVENT, handlePreferenceChange as EventListener);

    return () => {
      window.removeEventListener(DECORATIVE_EFFECTS_EVENT, handlePreferenceChange as EventListener);
    };
  }, []);

  return null;
}
