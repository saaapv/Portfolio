import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ locale }: { locale: string }) => {
    const dict: Record<string, Record<string, string>> = {
      es: { siteName: "Santiago Pantoja", title: "Santiago Pantoja — Ingeniero y artista", titleTemplate: "%s · Santiago Pantoja", description: "Descripción del sitio" },
      en: { siteName: "Santiago Pantoja", title: "Santiago Pantoja — Engineer and artist", titleTemplate: "%s · Santiago Pantoja", description: "Site description" },
    };
    return (key: string) => dict[locale][key];
  },
}));

// `lib/i18n` arrastra next-intl/navigation (necesita el runtime de Next): solo hacen falta los locales.
vi.mock("@/lib/i18n", () => ({ locales: ["es", "en"] }));

import { buildMetadata, fitDescription, ogImageUrl } from "@/lib/seo";

describe("buildMetadata", () => {
  beforeEach(() => vi.resetModules());

  it("usa título y descripción del sitio en la home", async () => {
    const meta = await buildMetadata({ locale: "es" });
    expect(meta.title).toEqual({ default: "Santiago Pantoja — Ingeniero y artista", template: "%s · Santiago Pantoja" });
    expect(meta.description).toBe("Descripción del sitio");
    expect(meta.alternates?.canonical).toBe("/es");
  });

  it("usa el título y la descripción de la página y su canonical", async () => {
    const meta = await buildMetadata({ locale: "en", page: "/about", title: "About", description: "About page" });
    expect(meta.title).toBe("About");
    expect(meta.description).toBe("About page");
    expect(meta.alternates?.canonical).toBe("/en/about");
  });

  it("genera hreflang es, en y x-default apuntando a la misma página", async () => {
    const meta = await buildMetadata({ locale: "en", page: "/projects/wifi-audit", title: "T" });
    expect(meta.alternates?.languages).toEqual({
      es: "/es/projects/wifi-audit",
      en: "/en/projects/wifi-audit",
      "x-default": "/es/projects/wifi-audit",
    });
  });

  it("declara Open Graph y Twitter con imagen 1200×630 y alt", async () => {
    const meta = await buildMetadata({ locale: "es", page: "/art", title: "Arte" });
    const og = meta.openGraph as { images: { url: string; width: number; height: number; alt: string }[]; locale: string; alternateLocale: string[] };
    expect(og.images[0]).toMatchObject({ url: "/og?locale=es&page=art", width: 1200, height: 630, alt: "Arte" });
    expect(og.locale).toBe("es_CO");
    expect(og.alternateLocale).toEqual(["en_US"]);
    expect((meta.twitter as { card: string }).card).toBe("summary_large_image");
  });

  it("respeta una imagen explícita", async () => {
    const meta = await buildMetadata({ locale: "es", image: "/x.png" });
    expect((meta.openGraph as { images: { url: string }[] }).images[0].url).toBe("/x.png");
  });
});

describe("ogImageUrl", () => {
  it("home, sección y proyecto", () => {
    expect(ogImageUrl("es")).toBe("/og?locale=es&page=home");
    expect(ogImageUrl("en", "/tech")).toBe("/og?locale=en&page=tech");
    expect(ogImageUrl("en", "/projects/pulso")).toBe("/og?locale=en&page=project&slug=pulso");
  });
});

describe("fitDescription", () => {
  it("no toca textos que caben", () => {
    expect(fitDescription("  hola   mundo ")).toBe("hola mundo");
  });

  it("corta en palabra, añade … y no pasa de 160", () => {
    const out = fitDescription("palabra ".repeat(60));
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith("…")).toBe(true);
    expect(out).not.toMatch(/palabr…$/);
  });
});
