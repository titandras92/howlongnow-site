// Italian pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/it/shot-0${n}.jpg`;
const ui = {
  code: "it", hreflang: "it", name: "Italiano", hl: "it",
  nav: { home: "Home", how: "Come funziona", about: "Chi sono (EN)" },
  foot: { get: "Scarica How Long Now su Google Play", privacy: "Privacy", terms: "Termini", del: "Elimina i tuoi dati", contact: "Contatti",
          made: "Creata da", indep: "è un'app indipendente, non affiliata a Google.", updated: "Ultimo aggiornamento" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: timer consapevole per le app Android",
    description: "Decidi quanto tempo prima di aprire un'app. Un timer discreto tiene il conto e ti avvisa quando il tempo è finito. Niente pubblicità, niente account. Gratis.",
    hero: {
      heading: "Decidi quanto tempo prima di aprire un'app.",
      sub: "How Long Now interviene quando apri un'app che hai scelto e ti chiede quanto tempo vuoi restarci. Un timer discreto tiene il conto e, quando il tempo è finito, te lo dice. Il tempo davanti allo schermo lo decidi prima, non lo scopri dopo.",
      cta: "Scaricala su Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Schermata Quanto tempo? con durate da 5 a 30 minuti e un'occhiata veloce da 1 minuto", cap: "Scegli una durata prima di entrare." },
        { src: S(2), alt: "Una sottile barra del timer in alto sopra un'altra app", cap: "Una barra discreta tiene il conto." },
        { src: S(3), alt: "Schermata di fine tempo con pausa, schermata Home o un po' di tempo in più", cap: "Ti avvisa quando il tempo è finito." }
      ]},
      { t: "h2", v: "Come funziona" },
      { t: "p", v: "Scegli le app con cui vuoi essere più consapevole. Quando ne apri una, How Long Now arriva per primo e ti chiede quanto tempo vuoi dedicarle. Cinque minuti, mezz'ora o un'occhiata veloce da un minuto. Poi entri." },
      { t: "p", v: "Mentre usi l'app, una sottile barra in alto mostra il tempo che resta. Niente interruzioni, niente prediche. Solo il limite che hai scelto tu, sempre in vista. Alla fine della sessione l'app ti chiede cosa fare: una pausa, la schermata Home o un po' di tempo in più." },
      { t: "p", v: "Dalla seconda settimana puoi aggiungere un passo, se vuoi: una breve domanda sul perché stai aprendo l'app. Dare un nome al motivo spesso basta a cambiarlo. Se preferisci solo il timer, va benissimo così." },
      { t: "h2", v: "Due modalità" },
      { t: "ul", v: [
        "<strong>Modalità soft</strong> ti chiede se sei pronto a smettere. Una spinta gentile, non una punizione. Decidi tu.",
        "<strong>Modalità rigida</strong> chiude l'app quando la sessione finisce e fa partire una breve pausa prima che tu possa tornarci. La regola la fissi prima, e l'app la fa rispettare."
      ]},
      { t: "h2", v: "Guarda i minuti scendere" },
      { t: "shots", items: [
        { src: S(4), alt: "Home con un anello che mostra 59 minuti di oggi divisi per app", cap: "La tua giornata a colpo d'occhio, per app." },
        { src: S(5), alt: "Panoramica dell'uso che confronta l'uso giornaliero prima e dopo", cap: "Prima e dopo, sulle app che monitori." },
        { src: S(8), alt: "Widget per la schermata Home con il tempo di oggi in un anello", cap: "Un piccolo widget per la schermata Home." }
      ]},
      { t: "p", v: "La Home mostra il tempo di oggi sulle app che hai scelto, quante pause hai fatto e il confronto con ieri. La panoramica dell'uso confronta la tua media giornaliera di adesso con il mese prima di iniziare, così vedi se funziona davvero." },
      { t: "h2", v: "Perché è diversa" },
      { t: "p", v: "Quasi tutte le app per il tempo davanti allo schermo ti mostrano quello che hai già fatto. How Long Now cambia quello che fai dopo. Niente punti da guadagnare, niente sensi di colpa. Solo una decisione tra l'impulso e l'azione." },
      { t: "p", v: "Non è un blocco. Non è un digital detox. È per chi vuole passare meno tempo sul telefono senza farsi gestire da qualcos'altro." },
      { t: "callout", v: "Niente pubblicità. Niente account. Gratis, senza niente da sbloccare." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: come funzionano la pausa e il timer",
    description: "Come funziona How Long Now: scegliere le app, la durata, il timer discreto, la fine del tempo, le pause della modalità rigida e la domanda facoltativa.",
    hero: {
      heading: "Tutto il percorso, dall'inizio alla fine.",
      sub: "Pochi passi, nessuno dei quali richiede più di qualche secondo."
    },
    body: [
      { t: "h2", v: "1. Scegli le app" },
      { t: "p", v: "Niente viene monitorato finché non scegli tu. La configurazione suggerisce le app che usi di più, e tu scegli quelle che meritano una pausa. Di solito sono le due o tre che apri senza deciderlo." },
      { t: "h2", v: "2. Scegli quanto tempo" },
      { t: "shot", src: S(1), alt: "Schermata Quanto tempo? con opzioni da 5 a 30 minuti, il confronto con ieri e il pulsante per un'occhiata veloce" },
      { t: "p", v: "Quando apri una di quelle app, How Long Now arriva per primo. Scegli da cinque a trenta minuti finché hai la testa lucida, non un'ora dopo. Devi solo controllare una cosa? L'occhiata veloce da un minuto si chiude da sola quando esci dall'app." },
      { t: "h2", v: "3. Un timer discreto" },
      { t: "shot", src: S(2), alt: "Sottile barra della sessione in alto sopra un'altra app" },
      { t: "p", v: "Mentre usi l'app, una sottile barra in alto mostra quanto tempo resta. Toccala quando vuoi per finire prima." },
      { t: "h2", v: "4. Il tempo è finito" },
      { t: "shot", src: S(3), alt: "Schermata di fine tempo con i minuti di oggi e tre scelte" },
      { t: "p", v: "Quando il tempo finisce, l'app ti chiede cosa fare. Ti mostra quanto tempo hai passato oggi e, se l'hai indicato, il motivo per cui l'hai aperta. Poi scegli: una pausa, la schermata Home o un po' di tempo in più. Aggiungere tempo più di una volta al giorno comporta una breve attesa, così è una scelta e non un riflesso." },
      { t: "h2", v: "5. Modalità rigida, per uno stop deciso" },
      { t: "shot", src: S(6), alt: "Schermata Fai una pausa con il conto alla rovescia e la durata della pausa" },
      { t: "p", v: "In modalità soft l'app ti chiede se sei pronto a smettere. In modalità rigida chiude l'app e fa partire una breve pausa prima che tu possa tornarci. La durata della pausa la scegli tu: tre, cinque, dieci o quindici minuti." },
      { t: "h2", v: "6. Chiediti perché, se vuoi" },
      { t: "shot", src: S(7), alt: "Schermata Perché apri questa app? con motivi come noia, stress, abitudine, lavoro e contatto" },
      { t: "p", v: "La prima settimana c'è solo il timer. Dalla seconda puoi aggiungere una breve domanda prima del timer: perché apri questa app? Noia, stress, abitudine, lavoro, contatto o un motivo tuo. Ci vuole un secondo, e leggere \"noia\" quattro volte in un giorno fa un effetto diverso da \"2h 14min\". Puoi attivarla o disattivarla nelle Impostazioni." },
      { t: "h2", v: "Adattala alla tua giornata" },
      { t: "ul", v: [
        "<strong>Un solo timer per tutte le app.</strong> Una sessione condivisa tra tutte le app che monitori, invece di un timer per ciascuna.",
        "<strong>Quando inizia la tua giornata.</strong> Se fai tardi, il tempo avanzato può azzerarsi alle 2, 3, 4 o 5 invece che a mezzanotte.",
        "<strong>Durate ricordate.</strong> Ogni app parte dalla durata che hai scelto l'ultima volta."
      ]},
      { t: "h2", v: "Vedere l'andamento" },
      { t: "shot", src: S(5), alt: "Panoramica dell'uso con il grafico della settimana, il confronto prima e dopo e i giorni rispettati" },
      { t: "p", v: "La panoramica dell'uso mostra la tua settimana o il tuo mese, confronta la media giornaliera con i 30 giorni prima di iniziare e conta i giorni in cui hai rispettato il tempo che avevi scelto. Tutto viene calcolato sul tuo telefono." }
    ]
  }
];
module.exports = { ui, pages };
