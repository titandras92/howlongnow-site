// German pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/de/shot-0${n}.jpg`;
const ui = {
  code: "de", hreflang: "de", name: "Deutsch", hl: "de",
  nav: { home: "Start", how: "So funktioniert's", about: "Über mich (EN)" },
  foot: { get: "How Long Now bei Google Play laden", privacy: "Datenschutz", terms: "Nutzungsbedingungen", del: "Deine Daten löschen", contact: "Kontakt",
          made: "Gemacht von", indep: "ist eine unabhängige App und nicht mit Google verbunden.", updated: "Zuletzt aktualisiert" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: achtsamer App-Timer für Android",
    description: "Entscheide, wie lange, bevor du eine App öffnest. Ein leiser Timer zählt mit und meldet sich, wenn die Zeit um ist. Keine Werbung, kein Konto. Kostenlos.",
    hero: {
      heading: "Entscheide, wie lange, bevor du eine App öffnest.",
      sub: "How Long Now meldet sich, wenn du eine App deiner Wahl öffnest, und fragt, wie lange du bleiben willst. Ein leiser Timer zählt mit, und wenn die Zeit um ist, sagt er es dir. Bildschirmzeit, die du vorher festlegst, statt einer Zahl, die du hinterher liest.",
      cta: "Bei Google Play laden"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Bildschirm Wie lange jetzt? mit Längen von 5 bis 30 Minuten und einem kurzen Reinschauen von 1 Minute", cap: "Wähl eine Länge, bevor du reingehst." },
        { src: S(2), alt: "Ein dünner Timer-Balken oben über einer anderen App", cap: "Ein leiser Balken zählt mit." },
        { src: S(3), alt: "Bildschirm Zeit um mit Pause, Startbildschirm oder etwas mehr Zeit", cap: "Er sagt dir, wenn die Zeit um ist." }
      ]},
      { t: "h2", v: "So funktioniert's" },
      { t: "p", v: "Wähl die Apps, bei denen du bewusster sein willst. Wenn du eine davon öffnest, kommt How Long Now zuerst und fragt, wie lange du bleiben willst. Fünf Minuten, eine halbe Stunde oder kurz reinschauen für eine Minute. Dann geht's los." },
      { t: "p", v: "Ein dünner Balken oben zeigt, wie viel Zeit noch bleibt. Keine Unterbrechungen, kein Nörgeln. Nur das Limit, das du dir selbst gesetzt hast, immer im Blick. Ist die Sitzung vorbei, fragt die App nach: Pause machen, zum Startbildschirm oder etwas mehr Zeit." },
      { t: "p", v: "Ab der zweiten Woche kannst du einen Schritt dazunehmen, wenn du willst: eine kurze Frage, warum du die App öffnest. Den Grund zu benennen reicht oft schon, um ihn zu ändern. Wenn dir der Timer allein lieber ist, ist das auch in Ordnung." },
      { t: "h2", v: "Zwei Modi" },
      { t: "ul", v: [
        "<strong>Sanfter Modus</strong> fragt, ob du aufhören willst. Ein Anstoß, keine Strafe. Du behältst die Kontrolle.",
        "<strong>Strenger Modus</strong> schließt die App, wenn die Sitzung abläuft, und startet eine kurze Pause, bevor du zurückkannst. Du legst die Regel vorher fest, und die App hält dich daran."
      ]},
      { t: "h2", v: "Sieh die Minuten sinken" },
      { t: "shots", items: [
        { src: S(4), alt: "Startseite mit einem Ring, der 59 Minuten heute nach App aufgeteilt zeigt", cap: "Dein Tag auf einen Blick, nach App." },
        { src: S(5), alt: "Nutzungsübersicht mit dem Vergleich vorher und nachher", cap: "Vorher und nachher, für deine Apps." },
        { src: S(8), alt: "Widget auf dem Startbildschirm mit der heutigen Zeit in einem Ring", cap: "Ein kleines Widget für den Startbildschirm." }
      ]},
      { t: "p", v: "Die Startseite zeigt die heutige Zeit in den gewählten Apps, wie oft du pausiert hast und den Vergleich mit gestern. Die Nutzungsübersicht vergleicht deinen Tagesschnitt jetzt mit dem Monat vor dem Start. So siehst du, ob es wirklich wirkt." },
      { t: "h2", v: "Was anders ist" },
      { t: "p", v: "Die meisten Bildschirmzeit-Apps zeigen dir, was du schon getan hast. How Long Now ändert, was du als Nächstes tust. Keine Punkte, keine Scham. Nur eine Entscheidung zwischen Impuls und Handlung." },
      { t: "p", v: "Es ist kein Blocker. Kein Digital Detox. Es ist für Menschen, die weniger Zeit am Handy verbringen wollen, ohne sich von etwas anderem steuern zu lassen." },
      { t: "callout", v: "Keine Werbung. Kein Konto. Kostenlos, ohne etwas freizuschalten." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: so funktionieren Pause und Timer",
    description: "So funktioniert How Long Now: Apps wählen, Länge festlegen, der leise Timer, wenn die Zeit um ist, Pausen im strengen Modus und die freiwillige Frage.",
    hero: {
      heading: "Der ganze Ablauf, von Anfang bis Ende.",
      sub: "Ein paar Schritte, keiner dauert länger als ein paar Sekunden."
    },
    body: [
      { t: "h2", v: "1. Du wählst die Apps" },
      { t: "p", v: "Nichts wird beobachtet, bevor du wählst. Die Einrichtung schlägt deine meistgenutzten Apps vor, und du wählst die, die eine Pause verdienen. Meist sind es die zwei oder drei, die du öffnest, ohne dich dafür zu entscheiden." },
      { t: "h2", v: "2. Du wählst, wie lange" },
      { t: "shot", src: S(1), alt: "Bildschirm Wie lange jetzt? mit 5 bis 30 Minuten, dem Vergleich mit gestern und kurz reinschauen" },
      { t: "p", v: "Wenn du eine dieser Apps öffnest, ist How Long Now zuerst da. Wähl fünf bis dreißig Minuten, solange du noch klar denkst, statt eine Stunde später. Nur kurz etwas nachsehen? Kurz reinschauen für eine Minute schließt sich von selbst, wenn du die App verlässt." },
      { t: "h2", v: "3. Ein leiser Timer" },
      { t: "shot", src: S(2), alt: "Dünner Sitzungsbalken oben über einer anderen App" },
      { t: "p", v: "Ein dünner Balken oben zeigt, wie viel Zeit noch bleibt. Tipp ihn an, um früher aufzuhören." },
      { t: "h2", v: "4. Die Zeit ist um" },
      { t: "shot", src: S(3), alt: "Bildschirm Zeit um mit den heutigen Minuten und drei Möglichkeiten" },
      { t: "p", v: "Wenn die Zeit abläuft, fragt die App nach. Sie zeigt, wie lange du heute schon warst, und, falls du einen angegeben hast, den Grund, warum du sie geöffnet hast. Dann entscheidest du: Pause machen, zum Startbildschirm oder etwas mehr Zeit. Wer mehr als einmal am Tag verlängert, wartet kurz. So bleibt es eine Entscheidung und kein Reflex." },
      { t: "h2", v: "5. Strenger Modus, für einen klaren Stopp" },
      { t: "shot", src: S(6), alt: "Bildschirm Mach eine Pause mit Countdown und Pausenlänge" },
      { t: "p", v: "Im sanften Modus fragt die App, ob du aufhören willst. Im strengen Modus schließt sie die App und startet eine kurze Pause, bevor du zurückkannst. Die Pausenlänge wählst du: drei, fünf, zehn oder fünfzehn Minuten." },
      { t: "h2", v: "6. Frag dich nach dem Warum, wenn du willst" },
      { t: "shot", src: S(7), alt: "Bildschirm Warum öffnest du diese App? mit Gründen wie Langeweile, Stress, Gewohnheit, Arbeit und Kontakt" },
      { t: "p", v: "In der ersten Woche gibt es nur den Timer. Ab der zweiten kannst du eine kurze Frage davorsetzen: Warum öffnest du diese App? Langeweile, Stress, Gewohnheit, Arbeit, Kontakt oder ein eigener Grund. Das dauert eine Sekunde, und viermal am Tag \"Langeweile\" zu lesen wirkt anders als \"2 Std. 14 Min.\". Du kannst die Frage in den Einstellungen ein- und ausschalten." },
      { t: "h2", v: "Passend zu deinem Tag" },
      { t: "ul", v: [
        "<strong>Ein Timer für alle Apps.</strong> Eine gemeinsame Sitzung für alle beobachteten Apps statt eines Timers pro App.",
        "<strong>Wann dein Tag beginnt.</strong> Wenn du lange wach bist, kann übrige Zeit um 2, 3, 4 oder 5 Uhr statt um Mitternacht zurückgesetzt werden.",
        "<strong>Gemerkte Längen.</strong> Jede App startet mit der Länge, die du zuletzt gewählt hast."
      ]},
      { t: "h2", v: "Das Muster sehen" },
      { t: "shot", src: S(5), alt: "Nutzungsübersicht mit Wochendiagramm, Vorher-nachher-Vergleich und eingehaltenen Tagen" },
      { t: "p", v: "Die Nutzungsübersicht zeigt deine Woche oder deinen Monat, vergleicht deinen Tagesschnitt mit den 30 Tagen vor dem Start und zählt die Tage, an denen du deine Zeit eingehalten hast. Alles wird auf deinem Handy berechnet." }
    ]
  }
];
module.exports = { ui, pages };
