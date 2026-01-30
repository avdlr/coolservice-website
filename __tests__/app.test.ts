import { getTranslation, defaultLocale, translations } from "@/lib/i18n/translations";

describe("Cool Service app", () => {
  it("default locale is es", () => {
    expect(defaultLocale).toBe("es");
  });

  it("getTranslation returns correct nav.home for es and en", () => {
    expect(getTranslation("es", "nav.home")).toBe("Inicio");
    expect(getTranslation("en", "nav.home")).toBe("Home");
  });

  it("translations have es and en keys", () => {
    expect(translations.es).toBeDefined();
    expect(translations.en).toBeDefined();
    expect(translations.es["nav.home"]).toBe("Inicio");
    expect(translations.en["nav.home"]).toBe("Home");
  });
});
