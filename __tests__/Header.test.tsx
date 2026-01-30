import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/Header";
import { LocaleProvider } from "@/lib/i18n/locale-context";

function renderWithLocale(ui: React.ReactElement) {
  return render(<LocaleProvider>{ui}</LocaleProvider>);
}

describe("Header", () => {
  it("renders site name", () => {
    renderWithLocale(<Header />);
    expect(screen.getByText("Cool Service")).toBeInTheDocument();
  });

  it("renders nav links for all pages", () => {
    renderWithLocale(<Header />);
    expect(screen.getByRole("link", { name: /inicio|home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /servicios|services/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /contacto|contact/i })).toBeInTheDocument();
  });

  it("has language toggle buttons", () => {
    renderWithLocale(<Header />);
    expect(screen.getByRole("button", { name: /español/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /english/i })).toBeInTheDocument();
  });
});
