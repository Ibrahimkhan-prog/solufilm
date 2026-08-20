export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

// A structural type built from `string` fields, not the FR object's own
// literal string values. Deriving Dictionary as `typeof dictionary.fr`
// would make TypeScript require the EN dictionary to contain the exact
// French strings (since `as const` narrows each value to its literal
// type), which is exactly what broke the build — "Gallery" isn't
// assignable to the literal type "Galerie". This shape only requires
// both dictionaries to have matching keys and string values.
export type Dictionary = {
  nav: {
    services: string;
    gallery: string;
    blog: string;
    about: string;
  };
  call: string;
  text: string;
  quote: string;
  langSwitchLabel: string;
  footer: {
    serviceAreas: string;
    contact: string;
    site: string;
    home: string;
    services: string;
    gallery: string;
    getQuote: string;
    faq: string;
    blog: string;
    contactLink: string;
    description: string;
    badge1: string;
    badge2: string;
    copyright: string;
  };
};

export const dictionary: Record<Locale, Dictionary> = {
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
};
