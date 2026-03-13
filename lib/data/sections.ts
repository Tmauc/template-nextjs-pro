import enContent from "@/content/en/sections.json";
import frContent from "@/content/fr/sections.json";
import type { AppSection, SectionContent } from "@/types/app";

type SectionSeed = Omit<AppSection, "label" | "desc" | "tag" | "highlight">;

const SECTION_SEEDS: SectionSeed[] = [
  {
    href: "/about",
    icon: "01",
    accent: "var(--accent-teal)",
  },
  {
    href: "/features",
    icon: "02",
    accent: "var(--accent-amber)",
  },
];

const EN_SECTIONS = enContent as Record<string, SectionContent>;
const FR_SECTIONS = frContent as Record<string, SectionContent>;

const SECTION_CONTENT_BY_LOCALE: Record<string, Record<string, SectionContent>> = {
  en: EN_SECTIONS,
  fr: FR_SECTIONS,
};

function getSectionContent(locale: string, href: string): SectionContent {
  const localizedContent = SECTION_CONTENT_BY_LOCALE[locale] ?? EN_SECTIONS;

  return localizedContent[href] ?? EN_SECTIONS[href] ?? FR_SECTIONS[href];
}

export function getSections(locale: string): AppSection[] {
  return SECTION_SEEDS.map((section) => {
    const content = getSectionContent(locale, section.href);

    return {
      ...section,
      label: content.label,
      desc: content.desc,
      tag: content.tag,
      highlight: content.highlight,
    };
  });
}

export function getSectionByHref(locale: string, href: string) {
  return getSections(locale).find((section) => section.href === href);
}

export const SECTION_PATHS = SECTION_SEEDS.map((section) => section.href);
