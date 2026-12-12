// Dutch pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/nl/shot-0${n}.jpg`;
const ui = {
  code: "nl", hreflang: "nl", name: "Nederlands", hl: "nl",
  nav: { home: "Home", how: "Hoe het werkt", about: "Over mij (EN)" },
  foot: { get: "Download How Long Now op Google Play", privacy: "Privacy", terms: "Voorwaarden", del: "Je gegevens verwijderen", contact: "Contact",
          made: "Gemaakt door", indep: "is een onafhankelijke app, niet verbonden aan Google.", updated: "Laatst bijgewerkt" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: bewuste app timer voor Android",
    description: "Kies hoe lang voordat je een app opent. Een rustige timer telt af en zegt het als je tijd op is. Geen advertenties, geen account. Gratis.",
    hero: {
      heading: "Kies hoe lang, voordat je een app opent.",
      sub: "How Long Now verschijnt als je een app opent die je hebt gekozen en vraagt hoe lang je wilt blijven. Een rustige timer telt af en zegt het je als de tijd op is. Schermtijd die je vooraf kiest, geen getal dat je achteraf leest.",
      cta: "Download op Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Scherm Hoe lang nu? met duren van 5 tot 30 minuten en een snelle blik van 1 minuut", cap: "Kies een duur voordat je erin gaat." },
        { src: S(2), alt: "Een dunne timerbalk bovenaan, over een andere app", cap: "Een rustige balk telt af." },
        { src: S(3), alt: "Scherm tijd voorbij met pauze, startscherm of nog even", cap: "Hij zegt het als de tijd op is." }
      ]},
      { t: "h2", v: "Hoe het werkt" },
      { t: "p", v: "Kies de apps waar je bewuster mee om wilt gaan. Als je er een opent, verschijnt How Long Now eerst en vraagt hoe lang je er wilt blijven. Vijf minuten, een half uur of een snelle blik van een minuut. Daarna ga je verder." },
      { t: "p", v: "Terwijl je de app gebruikt, laat een dunne balk bovenaan zien hoeveel tijd er nog over is. Geen onderbrekingen, geen preek. Alleen de grens die je zelf hebt gekozen, steeds in beeld. Als je sessie voorbij is, vraagt de app: pauze nemen, naar het startscherm of nog even." },
      { t: "p", v: "Vanaf je tweede week kun je een stap toevoegen als je wilt: een korte vraag waarom je de app opent. De reden benoemen is vaak al genoeg om hem te veranderen. Wil je alleen de timer, dan is dat ook goed." },
      { t: "h2", v: "Twee modi" },
      { t: "ul", v: [
        "<strong>Zachte modus</strong> vraagt of je klaar bent om te stoppen. Een duwtje, geen straf. Jij houdt de controle.",
        "<strong>Strenge modus</strong> sluit de app als je sessie voorbij is en start een korte pauze voordat je terug kunt. Jij stelt de regel vooraf, en de app houdt je eraan."
      ]},
      { t: "h2", v: "Zie de minuten dalen" },
      { t: "shots", items: [
        { src: S(4), alt: "Home met een ring die 59 minuten vandaag toont, per app", cap: "Je dag in een oogopslag, per app." },
        { src: S(5), alt: "Gebruiksoverzicht dat dagelijks gebruik voor en na vergelijkt", cap: "Voor en na, voor je apps." },
        { src: S(8), alt: "Widget voor het startscherm met de tijd van vandaag in een ring", cap: "Een kleine widget voor je startscherm." }
      ]},
      { t: "p", v: "Home laat je tijd van vandaag zien in de apps die je hebt gekozen, hoeveel pauzes je hebt genomen en hoe het zich verhoudt tot gisteren. Het gebruiksoverzicht vergelijkt je daggemiddelde nu met de maand voordat je begon, zodat je kunt zien of het echt werkt." },
      { t: "h2", v: "Waarom het anders is" },
      { t: "p", v: "De meeste schermtijd apps laten zien wat je al hebt gedaan. How Long Now verandert wat je hierna doet. Geen punten om te verdienen en geen schuldgevoel. Alleen een beslissing tussen de impuls en de handeling." },
      { t: "p", v: "Het is geen blokker. Het is geen digitale detox. Het is voor mensen die minder tijd op hun telefoon willen zonder door iets anders gecontroleerd te worden." },
      { t: "callout", v: "Geen advertenties. Geen account. Gratis, zonder iets te ontgrendelen." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: zo werken de pauze en de timer",
    description: "Hoe How Long Now werkt: apps kiezen, de duur kiezen, de rustige timer, het einde van je tijd, pauzes in strenge modus en de optionele vraag.",
    hero: {
      heading: "Het hele verloop, van begin tot eind.",
      sub: "Een paar stappen, geen ervan duurt langer dan een paar seconden."
    },
    body: [
      { t: "h2", v: "1. Jij kiest de apps" },
      { t: "p", v: "Er wordt niets gevolgd totdat jij kiest. De installatie stelt je meest gebruikte apps voor, en jij kiest welke een pauze verdienen. Meestal zijn dat de twee of drie die je opent zonder te kiezen." },
      { t: "h2", v: "2. Jij kiest hoe lang" },
      { t: "shot", src: S(1), alt: "Scherm Hoe lang nu? met opties van 5 tot 30 minuten, de vergelijking met gisteren en de snelle blik" },
      { t: "p", v: "Als je een van die apps opent, komt How Long Now eerst. Kies tussen vijf en dertig minuten terwijl je nog helder nadenkt, niet een uur later. Even iets checken? De snelle blik van een minuut stopt vanzelf als je de app verlaat." },
      { t: "h2", v: "3. Een rustige timer" },
      { t: "shot", src: S(2), alt: "Dunne sessiebalk bovenaan, over een andere app" },
      { t: "p", v: "Terwijl je de app gebruikt, laat een dunne balk bovenaan zien hoeveel tijd er nog over is. Tik erop wanneer je wilt om eerder te stoppen." },
      { t: "h2", v: "4. Je tijd is op" },
      { t: "shot", src: S(3), alt: "Scherm tijd voorbij met de minuten van vandaag en drie opties" },
      { t: "p", v: "Als je tijd op is, vraagt de app het je. Hij laat zien hoeveel tijd je vandaag al hebt besteed en, als je het hebt opgegeven, waarom je de app opende. Dan kies je: een pauze, het startscherm of nog even. Meer dan eens per dag tijd toevoegen heeft een korte wachttijd, zodat het een keuze is en geen reflex." },
      { t: "h2", v: "5. Strenge modus, voor een vaste stop" },
      { t: "shot", src: S(6), alt: "Scherm Neem een pauze met aftelling en duur van de pauze" },
      { t: "p", v: "In zachte modus vraagt de app of je klaar bent om te stoppen. In strenge modus sluit hij de app en start een korte pauze voordat je terug kunt. Jij kiest de duur: drie, vijf, tien of vijftien minuten." },
      { t: "h2", v: "6. Vraag jezelf waarom, als je wilt" },
      { t: "shot", src: S(7), alt: "Scherm Waarom open je de app? met redenen als verveling, stress, gewoonte, werk en contact" },
      { t: "p", v: "In je eerste week is er alleen de timer. Vanaf je tweede week kun je er een korte vraag voor zetten: waarom open je deze app? Verveling, stress, gewoonte, werk, contact of je eigen reden. Het kost een seconde, en vier keer \"verveling\" lezen op een dag voelt anders dan \"2 u 14 min\". Je zet het aan of uit in Instellingen." },
      { t: "h2", v: "Zoals jouw dag loopt" },
      { t: "ul", v: [
        "<strong>Een timer voor alle apps.</strong> Een gedeelde sessie voor al je gevolgde apps, in plaats van een timer per app.",
        "<strong>Wanneer je dag begint.</strong> Ga je laat naar bed, dan kan je resterende tijd om 2, 3, 4 of 5 uur opnieuw beginnen in plaats van om middernacht.",
        "<strong>Onthouden duren.</strong> Elke app begint met de duur die je de vorige keer koos."
      ]},
      { t: "h2", v: "Het patroon zien" },
      { t: "shot", src: S(5), alt: "Gebruiksoverzicht met weekgrafiek, vergelijking voor en na en gehaalde dagen" },
      { t: "p", v: "Het gebruiksoverzicht toont je week of je maand, vergelijkt je daggemiddelde met de 30 dagen voordat je begon en telt de dagen waarop je binnen je gekozen tijd bleef. Alles wordt op je telefoon berekend." }
    ]
  }
];
module.exports = { ui, pages };
