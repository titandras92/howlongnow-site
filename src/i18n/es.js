// Spanish pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/es/shot-0${n}.jpg`;
const ui = {
  code: "es", hreflang: "es", name: "Español", hl: "es",
  nav: { home: "Inicio", how: "Cómo funciona", about: "Sobre mí (EN)" },
  foot: { get: "Descarga How Long Now en Google Play", privacy: "Privacidad", terms: "Términos", del: "Borrar tus datos", contact: "Contacto",
          made: "Creada por", indep: "es una app independiente, sin relación con Google.", updated: "Última actualización" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: temporizador consciente para Android",
    description: "Decide cuánto tiempo antes de abrir una app. Un temporizador discreto lleva la cuenta y te avisa cuando se acaba. Sin anuncios, sin cuenta. Gratis.",
    hero: {
      heading: "Decide cuánto tiempo antes de abrir una app.",
      sub: "How Long Now aparece cuando abres una app que has elegido y te pregunta cuánto tiempo quieres quedarte. Un temporizador discreto lleva la cuenta y, cuando se acaba el tiempo, te lo dice. Tiempo de pantalla que decides antes, no un número que lees después.",
      cta: "Descárgala en Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Pantalla ¿Cuánto tiempo? con duraciones de 5 a 30 minutos y un vistazo rápido de 1 minuto", cap: "Elige una duración antes de entrar." },
        { src: S(2), alt: "Una barra fina del temporizador arriba, sobre otra app", cap: "Una barra discreta lleva la cuenta." },
        { src: S(3), alt: "Pantalla de tiempo agotado con descanso, pantalla de inicio o un poco más de tiempo", cap: "Te avisa cuando se acaba el tiempo." }
      ]},
      { t: "h2", v: "Cómo funciona" },
      { t: "p", v: "Elige las apps con las que quieres ser más consciente. Cuando abres una, How Long Now aparece primero y te pregunta cuánto tiempo quieres dedicarle. Cinco minutos, media hora o un vistazo rápido de un minuto. Luego entras." },
      { t: "p", v: "Mientras usas la app, una barra fina arriba muestra el tiempo que queda. Sin interrupciones ni sermones. Solo el límite que tú te pusiste, siempre a la vista. Al terminar la sesión, la app te pregunta: tomar un descanso, ir a la pantalla de inicio o añadir un poco más de tiempo." },
      { t: "p", v: "Desde la segunda semana puedes añadir un paso, si quieres: una breve pregunta sobre por qué abres la app. Ponerle nombre al motivo muchas veces basta para cambiarlo. Si prefieres solo el temporizador, también está bien." },
      { t: "h2", v: "Dos modos" },
      { t: "ul", v: [
        "<strong>Modo suave</strong> te pregunta si estás listo para parar. Un empujón, no un castigo. Tú decides.",
        "<strong>Modo estricto</strong> cierra la app cuando termina la sesión e inicia un breve descanso antes de que puedas volver. Tú pones la regla antes y la app la mantiene."
      ]},
      { t: "h2", v: "Mira cómo bajan los minutos" },
      { t: "shots", items: [
        { src: S(4), alt: "Inicio con un anillo que muestra 59 minutos de hoy por app", cap: "Tu día de un vistazo, por app." },
        { src: S(5), alt: "Resumen de uso que compara el uso diario antes y después", cap: "Antes y después, en tus apps." },
        { src: S(8), alt: "Widget de la pantalla de inicio con el tiempo de hoy en un anillo", cap: "Un pequeño widget para tu pantalla de inicio." }
      ]},
      { t: "p", v: "Inicio muestra el tiempo de hoy en las apps que elegiste, cuántas pausas hiciste y cómo va hoy frente a ayer. El resumen de uso compara tu media diaria de ahora con el mes antes de empezar, para que veas si de verdad funciona." },
      { t: "h2", v: "Por qué es diferente" },
      { t: "p", v: "Casi todas las apps de tiempo de pantalla te enseñan lo que ya has hecho. How Long Now cambia lo que haces a continuación. Sin puntos que ganar y sin culpa. Solo una decisión entre el impulso y la acción." },
      { t: "p", v: "No es un bloqueador. No es un detox digital. Es para quien quiere pasar menos tiempo con el móvil sin que otra cosa le gestione." },
      { t: "callout", v: "Sin anuncios. Sin cuenta. Gratis, sin nada que desbloquear." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: cómo funcionan la pausa y el temporizador",
    description: "Cómo funciona How Long Now: elegir apps, la duración, el temporizador discreto, el fin del tiempo, los descansos del modo estricto y la pregunta opcional.",
    hero: {
      heading: "Todo el recorrido, de principio a fin.",
      sub: "Unos pocos pasos, ninguno de más de unos segundos."
    },
    body: [
      { t: "h2", v: "1. Eliges las apps" },
      { t: "p", v: "No se controla nada hasta que eliges. La configuración te sugiere tus apps más usadas y tú eliges las que merecen una pausa. Suelen ser las dos o tres que abres sin decidirlo." },
      { t: "h2", v: "2. Eliges cuánto tiempo" },
      { t: "shot", src: S(1), alt: "Pantalla ¿Cuánto tiempo? con opciones de 5 a 30 minutos, la comparación con ayer y el vistazo rápido" },
      { t: "p", v: "Cuando abres una de esas apps, How Long Now llega primero. Elige entre cinco y treinta minutos mientras aún piensas con claridad, no una hora después. ¿Solo vas a mirar algo? El vistazo rápido de un minuto se cierra solo cuando sales de la app." },
      { t: "h2", v: "3. Un temporizador discreto" },
      { t: "shot", src: S(2), alt: "Barra fina de la sesión arriba, sobre otra app" },
      { t: "p", v: "Mientras usas la app, una barra fina arriba muestra cuánto tiempo queda. Tócala cuando quieras para terminar antes." },
      { t: "h2", v: "4. Se acabó el tiempo" },
      { t: "shot", src: S(3), alt: "Pantalla de tiempo agotado con los minutos de hoy y tres opciones" },
      { t: "p", v: "Cuando se acaba el tiempo, la app te pregunta. Te muestra cuánto llevas hoy y, si lo indicaste, el motivo por el que la abriste. Luego eliges: un descanso, la pantalla de inicio o un poco más de tiempo. Añadir tiempo más de una vez al día lleva una breve espera, para que sea una decisión y no un reflejo." },
      { t: "h2", v: "5. Modo estricto, para parar de verdad" },
      { t: "shot", src: S(6), alt: "Pantalla Tómate un descanso con cuenta atrás y duración del descanso" },
      { t: "p", v: "En modo suave la app te pregunta si estás listo para parar. En modo estricto cierra la app e inicia un breve descanso antes de que puedas volver. Tú eliges la duración: tres, cinco, diez o quince minutos." },
      { t: "h2", v: "6. Pregúntate por qué, si quieres" },
      { t: "shot", src: S(7), alt: "Pantalla ¿Por qué abres esta app? con motivos como aburrimiento, estrés, costumbre, trabajo y conexión" },
      { t: "p", v: "La primera semana solo hay temporizador. Desde la segunda puedes añadir una breve pregunta antes: ¿por qué abres esta app? Aburrimiento, estrés, costumbre, trabajo, conexión o un motivo propio. Tarda un segundo, y leer \"aburrimiento\" cuatro veces en un día impacta más que \"2h 14min\". Puedes activarla o desactivarla en Ajustes." },
      { t: "h2", v: "A la medida de tu día" },
      { t: "ul", v: [
        "<strong>Un temporizador para todas las apps.</strong> Una sesión compartida entre todas las apps que controlas, en vez de una por app.",
        "<strong>Cuándo empieza tu día.</strong> Si trasnochas, el tiempo sobrante puede reiniciarse a las 2, 3, 4 o 5 en lugar de a medianoche.",
        "<strong>Duraciones recordadas.</strong> Cada app empieza con la duración que elegiste la última vez."
      ]},
      { t: "h2", v: "Ver el patrón" },
      { t: "shot", src: S(5), alt: "Resumen de uso con gráfico semanal, comparación antes y después y días cumplidos" },
      { t: "p", v: "El resumen de uso muestra tu semana o tu mes, compara tu media diaria con los 30 días antes de empezar y cuenta los días en que cumpliste el tiempo que te pusiste. Todo se calcula en tu móvil." }
    ]
  }
];
module.exports = { ui, pages };
