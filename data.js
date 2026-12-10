// Monster-Tracker Angebotsdaten. Wird wöchentlich (Mo. früh) automatisch ersetzt.
// preis = Preis je 0,5-l-Dose (bei Paketen umgerechnet), zzgl. 0,25 € Pfand je Dose.
// typ: super | getraenke | gross. bed: "" | app | menge | gewerbe
// paket: {stueck, preis} bei Festpreis-Paketen. von: erster Gültigkeitstag (optional).
// dresden: true = Angebot gilt in Dresden (geprüft über meinprospekt.de/dresden).
// quelle: Domain, auf der das Angebot geprüft wurde; offiziell: true = Website/Prospekt des Händlers selbst.
window.MONSTER = {
  stand: "2026-12-11",
  kw: 50,
  naechsteAktualisierung: "2026-12-14",
  uvp: 1.59,
  angebote: [
    { markt: "Lidl", dresden: true, typ: "super", preis: 0.75, von: "2026-12-10", bis: "2026-12-12", bed: "", hinweis: "Prospekt „Lidl lohnt sich“, Seite 72–74", quelle: "meinprospekt.de", offiziell: false },
    { markt: "Aldi Nord", dresden: true, typ: "super", preis: 0.80, paket: { stueck: 10, preis: 7.99 }, von: "2026-12-10", bis: "2026-12-12", bed: "menge", hinweis: "10 Dosen für 7,99 € statt 9,99 €, verschiedene Sorten, solange der Vorrat reicht", quelle: "aldi-nord.de", offiziell: true },
    { markt: "Kaufland", dresden: true, typ: "super", preis: 0.88, bis: "2026-12-12", bed: "", hinweis: "", quelle: "marktguru.de", offiziell: false },
    { markt: "Feneberg", dresden: false, typ: "super", preis: 0.88, bis: "2026-12-12", bed: "", hinweis: "regionale Kette in Süddeutschland", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Penny", dresden: true, typ: "super", preis: 0.99, appPreis: 0.88, von: "2026-12-10", bis: "2026-12-12", bed: "app", hinweis: "0,88 € nur mit Penny-App, Aktion Donnerstag bis Samstag", quelle: "penny.de", offiziell: true },
    { markt: "REWE", dresden: true, typ: "super", preis: 0.89, bis: "2026-12-12", bed: "", hinweis: "mit REWE-App zusätzlich 10 ct Bonus", quelle: "marktguru.de", offiziell: false },
    { markt: "nahkauf", dresden: true, typ: "super", preis: 0.89, bis: "2026-12-12", bed: "", hinweis: "mit REWE-App zusätzlich 10 ct Bonus", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Netto Marken-Discount", dresden: true, typ: "super", preis: 0.99, bis: "2026-12-12", bed: "", hinweis: "", quelle: "marktguru.de", offiziell: false },
    { markt: "Netto (Scottie)", dresden: true, typ: "super", preis: 0.99, von: "2026-12-11", bis: "2026-12-12", bed: "", hinweis: "gilt nur Freitag und Samstag", quelle: "energy-angebote.de", offiziell: false },
    { markt: "famila", dresden: false, typ: "super", preis: 0.99, bis: "2026-12-12", bed: "", hinweis: "regional in Nord- und Ostdeutschland", quelle: "rabatt-kompass.de", offiziell: false },
    { markt: "Konsum Leipzig", dresden: false, typ: "super", preis: 1.15, bis: "2026-12-12", bed: "", hinweis: "regional in Sachsen", quelle: "energy-angebote.de", offiziell: false },
    { markt: "trinkgut", dresden: false, typ: "getraenke", preis: 0.95, bis: "2026-12-12", bed: "", hinweis: "", quelle: "marktguru.de", offiziell: false },
    { markt: "Getränke Quelle", dresden: false, typ: "getraenke", preis: 0.99, bis: "2026-12-12", bed: "", hinweis: "statt 1,79 €", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Alldrink", dresden: false, typ: "getraenke", preis: 0.99, bis: "2026-12-19", bed: "", hinweis: "", quelle: "energy-angebote.de", offiziell: false },
    { markt: "inkoop", dresden: false, typ: "getraenke", preis: 0.99, bis: "2026-12-12", bed: "", hinweis: "regional in Norddeutschland", quelle: "prospektangebote.de", offiziell: false },
    { markt: "Getränke Hoffmann", dresden: false, typ: "getraenke", preis: 1.11, bis: "2026-12-12", bed: "", hinweis: "", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Logo Getränkemarkt", dresden: false, typ: "getraenke", preis: 0.99, von: "2026-12-14", bis: "2026-12-19", bed: "", hinweis: "", quelle: "prospektangebote.de", offiziell: false },
    { markt: "C+C Großmarkt", dresden: false, typ: "gross", preis: 0.89, bis: "2026-12-16", bed: "gewerbe", hinweis: "nur mit Gewerbeausweis, ab 24 Dosen", quelle: "energy-angebote.de", offiziell: false },
    { markt: "Handelshof", dresden: false, typ: "gross", preis: 0.89, von: "2026-12-10", bis: "2026-12-16", bed: "gewerbe", hinweis: "nur mit Gewerbeausweis", quelle: "energy-angebote.de", offiziell: false }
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
  ohneAngebot: ["Edeka", "Aldi Süd", "Norma", "Müller"],
  prognose: [
    { markt: "Lidl", von: "2026-12-14", bis: "2027-01-05" },
    { markt: "Norma", von: "2026-12-18", bis: "2026-12-28" },
    { markt: "REWE", von: "2026-12-21", bis: "2027-01-09" },
    { markt: "Penny", von: "2026-12-24", bis: "2027-01-10" },
    { markt: "Aldi Nord", von: "2026-12-27", bis: "2027-01-03" },
    { markt: "Netto (Scottie)", von: "2026-12-31", bis: "2027-01-08" }
  ],
  quellen: [
    { name: "meinprospekt.de (Dresden)", url: "https://www.meinprospekt.de/dresden/angebote/monster-energy" },
    { name: "aldi-nord.de", url: "https://www.aldi-nord.de/angebote.html" },
    { name: "penny.de", url: "https://www.penny.de/angebote" },
    { name: "marktguru.de", url: "https://www.marktguru.de/b/monster-energy" },
    { name: "energy-angebote.de", url: "https://energy-angebote.de/monster-energy-0-5l" },
    { name: "kaufDA", url: "https://www.kaufda.de/Angebote/Monster-Energy" }
  ]
};
