import { describe, expect, it } from "vitest";
import { DECORATIVE_EFFECTS_EVENT, DECORATIVE_EFFECTS_STORAGE_KEY } from "@/lib/accessibility";

describe("accessibility constants", () => {
  it("keeps the decorative effects keys stable", () => {
    expect(DECORATIVE_EFFECTS_STORAGE_KEY).toBe("acme.decorative-effects-enabled");
    expect(DECORATIVE_EFFECTS_EVENT).toBe("acme:decorative-effects-preference");
  });
});
