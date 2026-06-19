import type { CampsiteConfig } from "../types";

const IMG = "/campsites/campingtraube";

const campingtraube: CampsiteConfig = {
  name: "Camping Traube Braz",
  shortName: "Traube Braz",
  slug: "campingtraube",
  ort: "Braz bei Bludenz",
  region: "Vorarlberg",
  brandKind: "Ganzjahres-Camping",
  regionLong: "Klostertal · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Ganzjahrescamping am Eingang zum Klostertal",
  claimEmphasis: "am Eingang zum Klostertal",
  emailDetail: "der direkte Zugang zum Atrium Spa im Hotel nebenan",
  intro:
    "Terrassenförmig in die Berge gebaut, nur 7 km von Bludenz: Auf dem Ganzjahrescampingplatz Traube Braz campst du Sommer wie Winter mitten in der Natur — mit Spa, Restaurant und Skibus gleich nebenan.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Traube Braz Logo" },

  statement: {
    text: "Hier campst du in freier Natur — und genießt den Komfort des 4-Sterne-Hotels gleich nebenan.",
    emphasis: "4-Sterne-Hotels",
  },

  pillars: [
    {
      title: "Bergpanorama ringsum",
      text: "Der Platz liegt terrassenförmig am Eingang zum Klostertal — rundum die Berge Vorarlbergs.",
      image: { src: `${IMG}/stellplatz-berge.webp`, alt: "Stellplätze des Camping Traube Braz vor der Bergkulisse" },
    },
    {
      title: "Komfort vom 4-Sterne-Hotel",
      text: "Das angrenzende 4-Sterne-Hotel Traube Braz öffnet dir Restaurant, Zimmer und Wellness.",
      image: { src: `${IMG}/hotel-traube.webp`, alt: "Angrenzendes 4-Sterne-Hotel Traube Braz am Campingplatz" },
    },
    {
      title: "Auszeit im Atrium Spa",
      text: "1.000 m² Wellness mit Hallenbad, Außenpool und Sauna — für Campinggäste ermäßigt.",
      image: { src: `${IMG}/atrium-spa.webp`, alt: "Hallenbad im Atrium Spa der Traube Braz" },
    },
  ],

  usps: [
    "Ganzjahrescamping",
    "Atrium Spa & Hallenbad",
    "Restaurant im Hotel",
    "Gratis Skibus zur Piste",
    "WLAN gratis",
    "Gästekarte inklusive",
  ],

  trust: {
    heading: "Camping mit Hotelkomfort",
    headingEmphasis: "Hotelkomfort",
    intro:
      "Am Eingang zum Klostertal verbindet die Traube Braz freies Naturcamping mit dem Komfort eines 4-Sterne-Hotels: Spa, Restaurant und Skibus gehören einfach dazu — im Sommer wie im Winter.",
  },

  awards: [],

  saison: { von: "Januar", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/hero-bergpanorama.webp`, alt: "Beeindruckendes Bergpanorama über dem Camping Traube Braz" },
  },

  camping: {
    heading: "Campen an der Traube Braz",
    intro:
      "80 terrassierte Stellplätze für Wohnwagen, Wohnmobil und Zelt — Sommer wie Winter, mit Sanitärhaus, WLAN und dem 4-Sterne-Hotel direkt nebenan.",
    features: [
      {
        title: "Terrassierte Stellplätze",
        text: "80 Plätze für Wohnwagen, Wohnmobil und Zelt — viele mit Stromanschluss (6 Ampere).",
        image: { src: `${IMG}/camping-sommer.webp`, alt: "Sommercamping auf den Stellplätzen der Traube Braz" },
      },
      {
        title: "Gewachsene Alpenidylle",
        text: "Gepflegte Wege, junge Bäume und ein kleines Marterle — ein Platz mit echtem Charakter.",
        image: { src: `${IMG}/marterle.webp`, alt: "Kleines Marterle zwischen den Stellplätzen vor den Bergen" },
      },
      {
        title: "Wintercamping mit Skibus",
        text: "Im Winter bringt dich der gratis Skibus direkt vom Platz zu Sonnenkopf und Arlberg.",
        image: { src: `${IMG}/wintercamping.webp`, alt: "Verschneiter Campingplatz Traube Braz im Winter" },
      },
    ],
  },

  anreise: {
    heading: "Anreise ins Klostertal",
    modes: [
      { title: "Mit dem Auto", text: "Über die A14 bis Bludenz, dann Richtung Klostertal/Arlberg — nach rund 7 km erreichst du Braz." },
      { title: "Mit der Bahn", text: "Bahnhof Bludenz ist gut 7 km entfernt; weiter mit Bus oder Taxi ins Klostertal." },
      { title: "Mit dem Flugzeug", text: "Friedrichshafen rund eine Stunde, Innsbruck etwa anderthalb Stunden mit dem Auto." },
    ],
  },

  galerie: {
    heading: "Berge, Wiesen, weite Aussicht",
    headingEmphasis: "weite Aussicht",
    intro:
      "Vom Mountainbike-Gipfel bis zur stillen Bergwiese im Klostertal — ein paar Eindrücke rund um den Platz.",
    tag: "Klostertal · Vorarlberg",
    images: [
      { src: `${IMG}/bergwiese.webp`, alt: "Sonnige Bergwiese mit Holzhütte im Klostertal" },
      { src: `${IMG}/mountainbike.webp`, alt: "Mountainbiker mit Bergpanorama am Sonnenkopf" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Klostertal",
    headingEmphasis: "im Klostertal",
    intro:
      "Wähle Zeitraum und Personen — das Traube Braz-Team meldet sich persönlich mit deiner Verfügbarkeit für Sommer- oder Wintercamping.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise Sommer 2026 · Stellplatz für 2 Personen · zzgl. Ortstaxe € 4 pro Person/Nacht ab 14 J. · Wintertarife abweichend",
    highlight: {
      title: "Atrium Spa nebenan",
      text: "Campinggäste wellnessen zum ermäßigten Tarif im 4-Sterne-Hotel direkt am Platz.",
    },
    categories: [
      { id: "stellplatz-strom", label: "Stellplatz mit Strom", perNight: 46, perExtraGuest: 12 },
      { id: "stellplatz", label: "Stellplatz ohne Strom", perNight: 40, perExtraGuest: 12 },
      { id: "kleinzelt", label: "Kleinzelt & Motorrad", perNight: 44, perExtraGuest: 12 },
    ],
  },

  kontakt: {
    coords: { lat: 47.146872, lng: 9.895077 },
    tel: "+43 5552 28103",
    telHref: "tel:+43555228103",
    mail: "office@traubebraz.at",
    facebook: "https://www.facebook.com/Hotel.Traube.Braz/",
    adresse: "Klostertalerstraße 12 · 6751 Braz bei Bludenz · Vorarlberg",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Preise", href: "#booking" },
    ]},
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default campingtraube;
