export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const dictionary = {
  fr: {
    nav: {
      services: "Services",
      gallery: "Galerie",
      blog: "Blogue",
      about: "À propos",
    },
    call: "Appeler",
    text: "Texto",
    quote: "Demander une soumission",
    langSwitchLabel: "EN",
    footer: {
      serviceAreas: "Zones desservies",
      contact: "Contact",
      site: "Site",
      home: "Accueil",
      services: "Services",
      gallery: "Galerie",
      getQuote: "Obtenir une soumission",
      faq: "FAQ",
      blog: "Blogue",
      contactLink: "Contact",
      description:
        "Pellicule de fenêtre qui réduit la chaleur et bloque les UV pour les maisons et les entreprises. Pièces plus fraîches, meubles protégés, plus d'intimité, sans perdre votre vue.",
      badge1: "Garantie d'installation de 5 ans",
      badge2: "Dessert la région depuis 2024",
      copyright: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      services: "Services",
      gallery: "Gallery",
      blog: "Blog",
      about: "About",
    },
    call: "Call",
    text: "Text",
    quote: "Request a Quote",
    langSwitchLabel: "FR",
    footer: {
      serviceAreas: "Service areas",
      contact: "Contact",
      site: "Site",
      home: "Home",
      services: "Services",
      gallery: "Gallery",
      getQuote: "Get a Quote",
      faq: "FAQ",
      blog: "Blog",
      contactLink: "Contact",
      description:
        "Heat-reducing, UV-blocking window film for homes and businesses. Cooler rooms, protected furniture, more privacy, without losing your view.",
      badge1: "5-Year Installation Warranty",
      badge2: "Serving the region since 2024",
      copyright: "All rights reserved.",
    },
  },
} as const;

export type Dictionary = typeof dictionary.fr;
