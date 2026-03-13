"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const NAV_ITEMS = [
  {
    href: "/about",
    labels: {
      en: "About",
      fr: "A propos",
    },
  },
  {
    href: "/features",
    labels: {
      en: "Features",
      fr: "Fonctionnalites",
    },
  },
] as const;

const LOCALE_META: Record<string, { code: string; label: string }> = {
  en: { code: "EN", label: "English" },
  fr: { code: "FR", label: "Français" },
};

function LocaleDropdown() {
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const current = LOCALE_META[locale] ?? {
    code: locale.toUpperCase(),
    label: locale,
  };
  const others = routing.locales.filter((item) => item !== locale);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-2 text-[0.7rem] font-mono tracking-[0.22em] text-ink shadow-[0_12px_32px_rgba(25,38,54,0.08)] backdrop-blur"
      >
        <span>{current.code}</span>
        <svg
          width="8"
          height="6"
          viewBox="0 0 8 6"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1.25L4 4.25L7 1.25" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      <div
        role="listbox"
        aria-label="Language"
        className="absolute right-0 top-full mt-2 min-w-full origin-top-right overflow-hidden rounded-3xl border border-line bg-panel-strong shadow-[0_16px_40px_rgba(25,38,54,0.12)] backdrop-blur transition-all duration-200"
        style={{
          opacity: open ? 1 : 0,
          transform: open ? "scale(1)" : "scale(0.96)",
          visibility: open ? "visible" : "hidden",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {others.map((item) => {
          const meta = LOCALE_META[item] ?? {
            code: item.toUpperCase(),
            label: item,
          };

          return (
            <Link
              key={item}
              href={pathname || "/"}
              locale={item}
              role="option"
              aria-label={meta.label}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="flex w-full items-center gap-2 px-4 py-3 text-[0.72rem] font-mono tracking-[0.18em] text-ink transition-colors duration-150 hover:bg-paper-muted"
            >
              <span>{meta.code}</span>
              <span className="tracking-normal normal-case text-ink-soft">{meta.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function TopBar() {
  const pathname = usePathname();
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/") return null;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: scrolled ? "rgba(247, 241, 230, 0.9)" : "rgba(247, 241, 230, 0.68)",
        borderBottom: `1px solid ${scrolled ? "var(--line-strong)" : "transparent"}`,
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      <div className="page-shell flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-sm font-mono uppercase tracking-[0.28em] text-ink"
        >
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[0.8rem]"
            style={{ backgroundColor: "rgba(33, 81, 209, 0.12)", color: "var(--accent-cobalt)" }}
          >
            AC
          </span>
          <span className="hidden sm:inline">Acme Pro</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const label = item.labels[locale as "en" | "fr"] ?? item.labels.en;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <LocaleDropdown />
      </div>
    </header>
  );
}
