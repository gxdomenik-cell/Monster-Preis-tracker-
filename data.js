// Monster-Tracker Angebotsdaten. Wird wöchentlich (Mo. früh) automatisch ersetzt.
// preis = Preis je 0,5-l-Dose (bei Paketen umgerechnet), zzgl. 0,25 € Pfand je Dose.
// typ: super | getraenke | gross. bed: "" | app | menge | gewerbe
// paket: {stueck, preis} bei Festpreis-Paketen. von: erster Gültigkeitstag (optional).
// dresden: true = Angebot gilt in Dresden (geprüft über meinprospekt.de/dresden).
// quelle: Domain, auf der das Angebot geprüft wurde; offiziell: true = Website/Prospekt des Händlers selbst.
window.MONSTER = {
  stand: "2026-12-20",
  kw: 51,
  naechsteAktualisierung: "2026-12-21",
  uvp: 1.59,
  angebote: [
    { markt: "Norma", dresden: true, typ: "super", preis: 0.75, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "statt 1,59 €, nur in der Filiale; laut Portalen, auf norma-online.de nicht bestätigt", quelle: "discounto.de", offiziell: false },
    { markt: "Aldi Nord", dresden: true, typ: "super", preis: 0.85, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "statt 1,59 €, versch. Sorten", quelle: "aldi-nord.de", offiziell: true },
    { markt: "Edeka", dresden: true, typ: "super", preis: 0.88, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "statt 1,59 €, Sorte Juiced; auch E center", quelle: "meinprospekt.de", offiziell: false },
    { markt: "Konsum Dresden", dresden: true, typ: "super", preis: 0.88, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "statt 1,59 €", quelle: "meinprospekt.de", offiziell: false },
    { markt: "diska", dresden: true, typ: "super", preis: 0.88, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "statt 1,59 €, Sorte Juiced", quelle: "meinprospekt.de", offiziell: false },
    { markt: "GetränkeLand Mayer", dresden: true, typ: "getraenke", preis: 1.39, von: "2026-12-14", bis: "2027-01-02", bed: "", hinweis: "Prospekt „Die Getränkekönner“", quelle: "meinprospekt.de", offiziell: false },
    { markt: "Globus", dresden: false, typ: "super", preis: 0.79, von: "2026-12-21", bis: "2026-12-24", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Finkbeiner", dresden: false, typ: "getraenke", preis: 1.11, bis: "2026-12-31", bed: "", hinweis: "regional", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Getränke Arena", dresden: false, typ: "getraenke", preis: 1.19, von: "2026-12-14", bis: "2026-12-26", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Getränke Hörl", dresden: false, typ: "getraenke", preis: 1.35, von: "2026-12-19", bis: "2026-12-23", bed: "", hinweis: "regional in Bayern", quelle: "prospektangebote.de", offiziell: false }
  ],
  dresdenMaerkte: [
    { markt: "Aldi Nord", typ: "super" }, { markt: "Lidl", typ: "super" }, { markt: "Kaufland", typ: "super" },
    { markt: "REWE", typ: "super" }, { markt: "Penny", typ: "super" }, { markt: "Netto Marken-Discount", typ: "super" },
    { markt: "Netto (Scottie)", typ: "super" }, { markt: "nahkauf", typ: "super" }, { markt: "Edeka", typ: "super", hinweis: "auch E center" },
    { markt: "Konsum Dresden", typ: "super" }, { markt: "Norma", typ: "super" }, { markt: "diska", typ: "super" }, { markt: "Simmel", typ: "super" },
    { markt: "Fristo", typ: "getraenke" }, { markt: "Getränkewelt", typ: "getraenke" }, { markt: "GetränkeLand Mayer", typ: "getraenke" },
    { markt: "Nuck Getränke", typ: "getraenke" }, { markt: "Netto Getränke-Markt", typ: "getraenke" },
    { markt: "Rossmann", typ: "sonst" }, { markt: "dm", typ: "sonst" }, { markt: "Müller", typ: "sonst" },
    { markt: "Action", typ: "sonst" }, { markt: "Thomas Philipps", typ: "sonst" }, { markt: "Mäc-Geiz", typ: "sonst", hinweis: "im Insolvenzverfahren, Angebote unsicher" },
    { markt: "Metro", typ: "gross", hinweis: "nur mit Kundenkarte" }, { markt: "Selgros", typ: "gross", hinweis: "nur mit Kundenkarte" }
  ],
  ohneAngebot: ["Lidl", "Penny", "Netto Marken-Discount", "REWE"],
  prognose: [
    { markt: "REWE", von: "2026-12-21", bis: "2027-01-09" },
    { markt: "Penny", von: "2026-12-24", bis: "2027-01-10" },
    { markt: "Netto (Scottie)", von: "2026-12-31", bis: "2027-01-08" },
    { markt: "Lidl", von: "2027-01-03", bis: "2027-01-27" },
    { markt: "Netto Marken-Discount", von: "2026-12-14", bis: "2027-02-03" },
    { markt: "Kaufland", von: "2027-01-15", bis: "2027-02-13" }
  ],
  // verlauf: günstigster Dresdner Einzelpreis ohne Bedingung je Tag (ohne Angebot: uvp). Wird bei jedem Update fortgeschrieben.
  verlauf: [
    {"d":"2026-12-11","p":0.75},
    {"d":"2026-12-12","p":0.75},
    {"d":"2026-12-13","p":1.59},
    {"d":"2026-12-14","p":1.39},
    {"d":"2026-12-15","p":1.39},
    {"d":"2026-12-16","p":1.39},
    {"d":"2026-12-17","p":1.39},
    {"d":"2026-12-18","p":1.39},
    {"d":"2026-12-19","p":1.39},
    {"d":"2026-12-20","p":1.39},
    {"d":"2026-12-21","p":0.75}
  ],
  quellen: [
    { name: "meinprospekt.de (Dresden)", url: "https://www.meinprospekt.de/dresden/angebote/monster-energy" },
    { name: "kaufda.de (Dresden)", url: "https://www.kaufda.de/Dresden/Angebote/Energydrink" },
    { name: "energy-angebote.de", url: "https://energy-angebote.de/monster-energy-0-5l" },
    { name: "marktguru.de", url: "https://www.marktguru.de/b/monster-energy" },
    { name: "prospektangebote.de", url: "https://www.prospektangebote.de/angebote/monster" },
    { name: "kaufda.de", url: "https://www.kaufda.de/Angebote/Monster-Energy" },
    { name: "discounto.de", url: "https://www.discounto.de/Aktuelle-Angebote/Monster-Energy/Angebot-Gruppe:Energy-Drinks/" },
    { name: "aldi-nord.de", url: "https://www.aldi-nord.de/angebote.html" },
    { name: "penny.de", url: "https://www.penny.de/angebote" },
    { name: "norma-online.de", url: "https://www.norma-online.de/de/angebote/" },
    { name: "edeka.de", url: "https://www.edeka.de/eh/angebote.jsp" },
    { name: "rewe.de", url: "https://www.rewe.de/angebote/" }
  ]
};
