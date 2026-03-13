"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { DECORATIVE_EFFECTS_EVENT, DECORATIVE_EFFECTS_STORAGE_KEY } from "@/lib/accessibility";

const FOOTER_COPY = {
  en: {
    prefix: "ACME",
    suffix: "Template · 2026 · Starter configuration",
    accessibility: "Accessibility",
    dialogTitle: "Accessibility preferences",
    dialogBody:
      "Toggle decorative effects for this template. The preference is stored locally so it survives reloads.",
    effectsLabel: "Decorative effects",
    close: "Close",
  },
  fr: {
    prefix: "ACME",
    suffix: "Template · 2026 · Configuration de depart",
    accessibility: "Accessibilite",
    dialogTitle: "Preferences d'accessibilite",
    dialogBody:
      "Activez ou desactivez les effets decoratifs du template. La preference est stockee localement pour etre conservee apres rechargement.",
    effectsLabel: "Effets decoratifs",
    close: "Fermer",
  },
} as const;

export default function Footer() {
  const pathname = usePathname();
  const locale = useLocale() as keyof typeof FOOTER_COPY;
  const [open, setOpen] = useState(false);
  const [effectsEnabled, setEffectsEnabled] = useState(() => {
    if (typeof window === "undefined") return true;

    try {
      const storedValue = window.localStorage.getItem(DECORATIVE_EFFECTS_STORAGE_KEY);
      return storedValue !== "false";
    } catch {
      return true;
    }
  });
  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const trapFocus = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) return;

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    window.addEventListener("keydown", trapFocus);
    const triggerElement = triggerRef.current;
    const dialog = dialogRef.current;

    if (dialog) {
      const firstFocusable = dialog.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      firstFocusable?.focus();
    }

    return () => {
      window.removeEventListener("keydown", trapFocus);
      triggerElement?.focus();
    };
  }, [open, trapFocus]);

  if (pathname === "/") return null;

  const copy = FOOTER_COPY[locale] ?? FOOTER_COPY.en;

  const handleEffectsToggle = () => {
    const nextValue = !effectsEnabled;
    setEffectsEnabled(nextValue);

    try {
      window.localStorage.setItem(DECORATIVE_EFFECTS_STORAGE_KEY, String(nextValue));
    } catch {
      // Ignore storage failures so the UI remains usable in restricted contexts.
    }

    window.dispatchEvent(
      new CustomEvent(DECORATIVE_EFFECTS_EVENT, {
        detail: { enabled: nextValue },
      }),
    );
  };

  return (
    <>
      <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[rgba(247,241,230,0.88)] backdrop-blur-md">
        <div className="page-shell flex items-center justify-between gap-4 py-3">
          <p className="min-w-0 text-[0.62rem] font-mono uppercase tracking-[0.18em] text-ink-soft">
            {copy.prefix} · {copy.suffix}
          </p>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 text-[0.62rem] font-mono uppercase tracking-[0.18em] text-ink transition-colors hover:text-[var(--page-accent,var(--accent-cobalt))]"
          >
            {copy.accessibility}
          </button>
        </div>
      </footer>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(20,24,34,0.42)] px-4"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            className="w-full max-w-lg rounded-[2rem] border border-line bg-panel-strong p-6 shadow-[0_32px_80px_rgba(25,38,54,0.16)] backdrop-blur"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{copy.accessibility}</p>
                <h2 id={dialogTitleId} className="mt-3 font-display text-3xl text-ink">
                  {copy.dialogTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.close}
                className="text-[0.62rem] font-mono uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-ink"
              >
                {copy.close}
              </button>
            </div>

            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
              {copy.dialogBody}
            </p>

            <label className="mt-8 flex items-center justify-between gap-4 rounded-[1.5rem] border border-line bg-paper px-5 py-4">
              <span className="text-sm text-ink">{copy.effectsLabel}</span>

              <button
                type="button"
                role="switch"
                aria-checked={effectsEnabled}
                onClick={handleEffectsToggle}
                className={`relative h-8 w-14 rounded-full border transition-colors ${
                  effectsEnabled
                    ? "border-transparent bg-[rgba(33,81,209,0.18)]"
                    : "border-line-strong bg-[rgba(31,36,48,0.08)]"
                }`}
              >
                <span
                  className={`absolute top-1 h-5.5 w-5.5 rounded-full transition-all ${
                    effectsEnabled
                      ? "left-7 bg-[var(--accent-cobalt)]"
                      : "left-1.5 bg-[rgba(31,36,48,0.45)]"
                  }`}
                />
              </button>
            </label>
          </div>
        </div>
      )}
    </>
  );
}
