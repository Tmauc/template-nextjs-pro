import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ARCHITECTURE_PILLARS, PAGE_ACCENTS } from "@/lib/config";
import { getSectionByHref } from "@/lib/data/sections";
import { routing } from "@/i18n/routing";
import type { SupportedLocale } from "@/types/app";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://acme.example";

const ABOUT_METADATA_COPY: Record<
  SupportedLocale,
  {
    title: string;
    description: string;
  }
> = {
  en: {
    title: "About",
    description:
      "Understand the template philosophy, layout strategy, and content architecture behind Acme Pro.",
  },
  fr: {
    title: "A propos",
    description:
      "Comprenez la philosophie du template, la strategie de layout et l'architecture de contenu derriere Acme Pro.",
  },
};

interface Props {
  params: Promise<{ locale: string }>;
}

function withLocalePrefix(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const copy = ABOUT_METADATA_COPY[resolvedLocale as SupportedLocale];

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: new URL(withLocalePrefix(resolvedLocale, "/about"), BASE_URL).toString(),
    },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const section = getSectionByHref(locale, "/about");

  if (!section) notFound();

  const t = await getTranslations("about");
  const tConfig = await getTranslations("config");
  const pageStyle = {
    "--page-accent": PAGE_ACCENTS.about,
  } as CSSProperties;

  return (
    <main style={pageStyle}>
      <section className="page-shell pt-28 sm:pt-32">
        <div className="panel p-8 sm:p-10">
          <p className="eyebrow">{section.tag}</p>
          <h1 className="hero-title mt-4 max-w-3xl text-[clamp(3rem,6vw,5rem)]">{section.label}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{section.desc}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">{t("intro")}</p>

          <div className="mt-8 rounded-[1.75rem] border border-line bg-paper px-6 py-6">
            <p className="eyebrow">{t("highlightLabel")}</p>
            <p className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink">
              {section.highlight}
            </p>
          </div>
        </div>
      </section>

      <section className="page-shell py-8 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="panel p-8 sm:p-10">
            <p className="eyebrow">{t("principlesHeading")}</p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
              {t("principlesLead")}
            </p>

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

          <aside className="panel p-8 sm:p-10">
            <p className="eyebrow">{t("checklistHeading")}</p>
            <h2 className="mt-4 font-display text-3xl text-ink">{t("checklistTitle")}</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft">
              <li>{t("checklist.one")}</li>
              <li>{t("checklist.two")}</li>
              <li>{t("checklist.three")}</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
