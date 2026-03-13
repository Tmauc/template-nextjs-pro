import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import AccessibilityPreferencesSync from "@/components/AccessibilityPreferencesSync";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import { routing } from "@/i18n/routing";
import type { SupportedLocale } from "@/types/app";
import "../globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://acme.example";
const SITE_TITLE = "Acme Pro";

const METADATA_COPY: Record<
  SupportedLocale,
  {
    description: string;
    shortDescription: string;
    keywords: string[];
  }
> = {
  en: {
    description:
      "Acme Pro is a production-ready Next.js template with locale-aware routing, structured content, metadata, testing, and CI already wired.",
    shortDescription: "A production-ready Next.js template with i18n, metadata, tests, and CI.",
    keywords: [
      "Acme Pro",
      "Next.js template",
      "React 19 starter",
      "next-intl",
      "Tailwind CSS",
      "Playwright",
    ],
  },
  fr: {
    description:
      "Acme Pro est un template Next.js pret pour la production avec routage multilingue, contenu structure, metadata, tests et CI deja relies.",
    shortDescription:
      "Un template Next.js pret pour la production avec i18n, metadata, tests et CI.",
    keywords: [
      "Acme Pro",
      "template Next.js",
      "starter React 19",
      "next-intl",
      "Tailwind CSS",
      "Playwright",
    ],
  },
};

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

function withLocalePrefix(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

function getDirection(locale: string): "ltr" | "rtl" {
  const rtlLocales = ["ar", "he", "fa", "ur"];
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const copy = METADATA_COPY[resolvedLocale as SupportedLocale];
  const localeUrl = new URL(withLocalePrefix(resolvedLocale, "/"), BASE_URL).toString();
  const languages = Object.fromEntries(
    routing.locales.map((item) => [
      item,
      new URL(withLocalePrefix(item, "/"), BASE_URL).toString(),
    ]),
  );

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: SITE_TITLE,
      template: `%s | ${SITE_TITLE}`,
    },
    description: copy.description,
    keywords: [...copy.keywords],
    authors: [{ name: "Acme" }],
    creator: "Acme",
    alternates: {
      canonical: localeUrl,
      languages,
    },
    openGraph: {
      type: "website",
      url: localeUrl,
      locale: resolvedLocale,
      siteName: SITE_TITLE,
      title: SITE_TITLE,
      description: copy.shortDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: copy.shortDescription,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f7f1e6",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html lang={locale} dir={getDirection(locale)}>
      <body className="bg-paper text-ink antialiased">
        <NextIntlClientProvider>
          <AccessibilityPreferencesSync />
          <TopBar />
          <div className="min-h-screen pb-24">{children}</div>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
