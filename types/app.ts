export type SupportedLocale = "en" | "fr";

export type LocalizedString = string | Partial<Record<SupportedLocale, string>>;

export function resolve(value: LocalizedString, locale: string): string {
  if (typeof value === "string") return value;

  return value[locale as SupportedLocale] ?? value.en ?? value.fr ?? "";
}

export interface SectionContent {
  label: string;
  desc: string;
  tag: string;
  highlight: string;
}

export interface AppSection {
  href: `/${string}`;
  icon: string;
  accent: string;
  label: string;
  desc: string;
  tag: string;
  highlight: string;
}
