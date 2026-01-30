import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageToggle } from "@/components/LanguageToggle";
import { LocaleProvider } from "@/lib/i18n/locale-context";

function renderWithLocale(ui: React.ReactElement) {
  return render(<LocaleProvider>{ui}</LocaleProvider>);
}

describe("LanguageToggle", () => {
  it("renders ES and EN buttons", () => {
    renderWithLocale(<LanguageToggle />);
    expect(screen.getByRole("button", { name: /español/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /english/i })).toBeInTheDocument();
  });

  it("ES button has aria-pressed when locale is es", () => {
    renderWithLocale(<LanguageToggle />);
    const esButton = screen.getByRole("button", { name: /español/i });
    expect(esButton).toHaveAttribute("aria-pressed", "true");
  });

  it("clicking EN switches to English", async () => {
    const user = userEvent.setup();
    renderWithLocale(<LanguageToggle />);
    const enButton = screen.getByRole("button", { name: /english/i });
    await user.click(enButton);
    expect(enButton).toHaveAttribute("aria-pressed", "true");
  });
});
