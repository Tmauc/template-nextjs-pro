import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { PAGE_ACCENTS, ARCHITECTURE_PILLARS } from "@/lib/config";
import { getSections } from "@/lib/data/sections";
import type { SupportedLocale } from "@/types/app";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://acme.example";

const HOME_METADATA_COPY: Record<
  SupportedLocale,
  {
    title: string;
    description: string;
  }
> = {
  en: {
    title: "Acme Pro",
    description:
      "A reusable Next.js template with localized routing, structured content, strong defaults, and production-ready tooling.",
  },
  fr: {
    title: "Acme Pro",
    description:
      "Un template Next.js reutilisable avec routage localise, contenu structure, bons standards et outillage pret pour la production.",
  },
};

interface Props {
  params: Promise<{ locale: string }>;
}

const HOME_LOCALE_LABELS: Record<string, string> = {
  en: "English",
  fr: "Français",
};

function withLocalePrefix(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const copy = HOME_METADATA_COPY[resolvedLocale as SupportedLocale];

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: new URL(withLocalePrefix(resolvedLocale, "/"), BASE_URL).toString(),
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tConfig = await getTranslations("config");
  const sections = getSections(locale);
  const pageStyle = {
    "--page-accent": PAGE_ACCENTS.home,
  } as CSSProperties;

  return (
    <main style={pageStyle}>
      <section className="page-shell flex min-h-screen flex-col justify-between py-8 sm:py-10">
        <div className="flex justify-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-2 py-2 shadow-[0_12px_32px_rgba(25,38,54,0.08)] backdrop-blur">
            {routing.locales.map((item) => {
              const isCurrent = item === locale;

              return (
                <Link
                  key={item}
                  href="/"
                  locale={item}
                  className={`rounded-full px-3 py-1.5 text-[0.68rem] font-mono uppercase tracking-[0.2em] transition-colors ${
                    isCurrent ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {HOME_LOCALE_LABELS[item] ?? item.toUpperCase()}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-16 max-w-4xl sm:mt-20">
          <p className="eyebrow animate-fade-in-up">{t("eyebrow")}</p>
          <h1
            className="hero-title mt-5 animate-fade-in-up"
            style={{ "--entry-i": 1 } as CSSProperties}
          >
            {t("title")}
          </h1>
          <p
            className="mt-6 max-w-2xl animate-fade-in-up text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ "--entry-i": 2 } as CSSProperties}
          >
            {t("subtitle")}
          </p>

          <div
            className="mt-8 flex flex-wrap gap-3 animate-fade-in-up"
            style={{ "--entry-i": 3 } as CSSProperties}
          >
            <Link
              href="/about"
              className="rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-[var(--accent-cobalt)]"
            >
              {t("primaryCta")}
            </Link>
            <Link
              href="/features"
              className="rounded-full border border-line-strong bg-panel px-5 py-3 text-sm text-ink transition-colors hover:border-ink hover:text-ink"
            >
              {t("secondaryCta")}
            </Link>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="max-w-3xl">
            <p className="eyebrow">{t("sectionsHeading")}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t("sectionsLead")}
            </p>
          </div>

          <div className="section-grid mt-8">
            {sections.map((section, index) => (
              <Link
                key={section.href}
                href={section.href}
                className="panel animate-fade-in-up group flex h-full flex-col gap-4 p-6 transition-transform duration-300 hover:-translate-y-1"
                style={{ "--entry-i": index + 4 } as CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{section.tag}</span>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[0.7rem] font-mono"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--paper) 60%, white)",
                      color: section.accent,
                    }}
                  >
                    {section.icon}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-3xl text-ink">{section.label}</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">{section.desc}</p>
                </div>

                <p className="mt-auto border-t border-line pt-4 text-sm leading-relaxed text-ink">
                  {section.highlight}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell pb-16 sm:pb-20">
        <div className="panel p-8 sm:p-10">
          <div className="max-w-3xl">
            <p className="eyebrow">{t("pillarsHeading")}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t("pillarsLead")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <article
                key={pillar.key}
                className="rounded-[1.5rem] border border-line bg-paper p-5"
              >
                <div
                  className="mb-4 h-1.5 w-14 rounded-full"
                  style={{ backgroundColor: pillar.accent }}
                />
                <h2 className="font-display text-2xl text-ink">{tConfig(pillar.labelKey)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {tConfig(pillar.descKey)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
