import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Footer from "@/components/Footer";
import { DECORATIVE_EFFECTS_EVENT, DECORATIVE_EFFECTS_STORAGE_KEY } from "@/lib/accessibility";

const { mockUseLocale, mockUsePathname } = vi.hoisted(() => ({
  mockUseLocale: vi.fn(),
  mockUsePathname: vi.fn(),
}));

vi.mock("next-intl", () => ({
  useLocale: () => mockUseLocale(),
}));

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

describe("Footer", () => {
  beforeEach(() => {
    mockUseLocale.mockReturnValue("en");
    mockUsePathname.mockReturnValue("/features");
  });

  it("opens the accessibility dialog and persists the decorative effects preference", async () => {
    const user = userEvent.setup();
    const dispatchEventSpy = vi.spyOn(window, "dispatchEvent");

    render(<Footer />);

    await user.click(screen.getByRole("button", { name: "Accessibility" }));

    expect(
      screen.getByRole("dialog", {
        name: "Accessibility preferences",
      }),
    ).toBeInTheDocument();

    const effectsSwitch = screen.getByRole("switch");
    expect(effectsSwitch).toHaveAttribute("aria-checked", "true");

    await user.click(effectsSwitch);

    expect(effectsSwitch).toHaveAttribute("aria-checked", "false");
    expect(window.localStorage.getItem(DECORATIVE_EFFECTS_STORAGE_KEY)).toBe("false");

    const dispatchedEvent = dispatchEventSpy.mock.calls.at(-1)?.[0] as CustomEvent<{
      enabled?: boolean;
    }>;
    expect(dispatchedEvent.type).toBe(DECORATIVE_EFFECTS_EVENT);
    expect(dispatchedEvent.detail).toEqual({ enabled: false });
  });

  it("does not render on the home route", () => {
    mockUsePathname.mockReturnValue("/");

    const { container } = render(<Footer />);

    expect(container).toBeEmptyDOMElement();
  });
});
