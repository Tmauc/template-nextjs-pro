import { describe, expect, it } from "vitest";
import enSections from "@/content/en/sections.json";
import frSections from "@/content/fr/sections.json";
import { getSections, SECTION_PATHS } from "@/lib/data/sections";

describe("getSections", () => {
  it("hydrates section seeds with localized French content", () => {
    const sections = getSections("fr");

    expect(sections).toHaveLength(SECTION_PATHS.length);
    expect(sections[0]).toMatchObject({
      href: "/about",
      label: frSections["/about"].label,
      desc: frSections["/about"].desc,
      tag: frSections["/about"].tag,
      highlight: frSections["/about"].highlight,
    });
  });

  it("falls back to English copy for unknown locales", () => {
    const sections = getSections("ja");

    expect(sections[1]).toMatchObject({
      href: "/features",
      label: enSections["/features"].label,
      desc: enSections["/features"].desc,
      tag: enSections["/features"].tag,
      highlight: enSections["/features"].highlight,
    });
  });
});
