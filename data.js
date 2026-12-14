// Monster-Tracker Angebotsdaten. Wird wöchentlich (Mo. früh) automatisch ersetzt.
// preis = Preis je 0,5-l-Dose (bei Paketen umgerechnet), zzgl. 0,25 € Pfand je Dose.
// typ: super | getraenke | gross. bed: "" | app | menge | gewerbe
// paket: {stueck, preis} bei Festpreis-Paketen. von: erster Gültigkeitstag (optional).
// dresden: true = Angebot gilt in Dresden (geprüft über meinprospekt.de/dresden).
// quelle: Domain, auf der das Angebot geprüft wurde; offiziell: true = Website/Prospekt des Händlers selbst.
window.MONSTER = {
  stand: "2026-12-14",
  kw: 51,
  naechsteAktualisierung: "2026-12-21",
  uvp: 1.59,
  angebote: [
    { markt: "GetränkeLand Mayer", dresden: true, typ: "getraenke", preis: 1.39, von: "2026-12-14", bis: "2027-01-02", bed: "", hinweis: "Prospekt „Die Getränkekönner“", quelle: "meinprospekt.de", offiziell: false },
    { markt: "Metro", dresden: true, typ: "gross", preis: 1.13, von: "2026-12-14", bis: "2026-12-19", bed: "gewerbe", hinweis: "nur mit Kundenkarte, 12er-Tray ab 13,55 €; ab 3 Trays 11,39 € je Tray (0,95 €/Dose)", quelle: "meinprospekt.de", offiziell: false },
    { markt: "Aldi Nord", dresden: true, typ: "super", preis: 0.85, von: "2026-12-21", bis: "2026-12-26", bed: "", hinweis: "statt 1,59 €, versch. Sorten; laut Portal, auf aldi-nord.de noch nicht bestätigt", quelle: "prospektangebote.de", offiziell: false },
    { markt: "HOL'AB", dresden: false, typ: "getraenke", preis: 0.83, von: "2026-12-14", bis: "2026-12-19", bed: "menge", hinweis: "beim Kauf eines 12er-Packs (10,00 €)", quelle: "energy-angebote.de", offiziell: false },
    { markt: "C+C Großmarkt", dresden: false, typ: "gross", preis: 0.89, bis: "2026-12-16", bed: "gewerbe", hinweis: "nur mit Gewerbeausweis, ab 24 Dosen", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Handelshof", dresden: false, typ: "gross", preis: 0.89, von: "2026-12-10", bis: "2026-12-16", bed: "gewerbe", hinweis: "nur mit Gewerbeausweis", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Markant", dresden: false, typ: "super", preis: 0.89, bis: "2026-12-19", bed: "", hinweis: "statt 1,59 €, regional", quelle: "prospektangebote.de", offiziell: false },
    { markt: "AEZ", dresden: false, typ: "super", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "statt 1,59 €, regional in Oberbayern", quelle: "prospektangebote.de", offiziell: false },
    { markt: "HIT", dresden: false, typ: "super", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Nah & Frisch", dresden: false, typ: "super", preis: 0.99, bis: "2026-12-19", bed: "", hinweis: "regional", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Logo Getränkemarkt", dresden: false, typ: "getraenke", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Getränke Oase", dresden: false, typ: "getraenke", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "statt 1,98 €", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Getränke Heurich", dresden: false, typ: "getraenke", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "regional", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Alldrink", dresden: false, typ: "getraenke", preis: 0.99, bis: "2026-12-19", bed: "", hinweis: "", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Finkbeiner", dresden: false, typ: "getraenke", preis: 1.11, bis: "2026-12-31", bed: "", hinweis: "regional", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Getränke Arena", dresden: false, typ: "getraenke", preis: 1.19, von: "2026-12-14", bis: "2026-12-26", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Getränke Hörl", dresden: false, typ: "getraenke", preis: 1.35, von: "2026-12-10", bis: "2026-12-16", bed: "", hinweis: "regional in Bayern", quelle: "prospektangebote.de", offiziell: false }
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
  ohneAngebot: ["Aldi Nord", "Lidl", "Penny", "Netto Marken-Discount", "Norma", "Edeka", "REWE"],
  prognose: [
    { markt: "Norma", von: "2026-12-21", bis: "2026-12-27" },
    { markt: "REWE", von: "2026-12-21", bis: "2027-01-09" },
    { markt: "Penny", von: "2026-12-24", bis: "2027-01-10" },
    { markt: "Netto (Scottie)", von: "2026-12-31", bis: "2027-01-08" },
    { markt: "Lidl", von: "2027-01-03", bis: "2027-01-27" },
    { markt: "Netto Marken-Discount", von: "2026-12-14", bis: "2027-02-03" },
    { markt: "Kaufland", von: "2027-01-15", bis: "2027-02-13" }
  ],
  quellen: [
    { name: "meinprospekt.de (Dresden)", url: "https://www.meinprospekt.de/dresden/angebote/monster-energy" },
    { name: "energy-angebote.de", url: "https://energy-angebote.de/monster-energy-0-5l" },
    { name: "marktguru.de", url: "https://www.marktguru.de/b/monster-energy" },
    { name: "prospektangebote.de", url: "https://www.prospektangebote.de/angebote/monster" },
    { name: "kaufda.de", url: "https://www.kaufda.de/Angebote/Monster-Energy" },
    { name: "aldi-nord.de", url: "https://www.aldi-nord.de/angebote.html" },
    { name: "penny.de", url: "https://www.penny.de/angebote" },
    { name: "norma-online.de", url: "https://www.norma-online.de/de/angebote/" },
    { name: "edeka.de", url: "https://www.edeka.de/eh/angebote.jsp" },
    { name: "rewe.de", url: "https://www.rewe.de/angebote/" }
  ]
};
