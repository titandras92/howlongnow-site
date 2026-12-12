// Brazilian Portuguese pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/pt-br/shot-0${n}.jpg`;
const ui = {
  code: "pt-br", hreflang: "pt-BR", name: "Português (Brasil)", hl: "pt-BR",
  nav: { home: "Início", how: "Como funciona", about: "Sobre mim (EN)" },
  foot: { get: "Baixe o How Long Now no Google Play", privacy: "Privacidade", terms: "Termos", del: "Apagar seus dados", contact: "Contato",
          made: "Feito por", indep: "é um app independente, sem ligação com o Google.", updated: "Última atualização" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: timer consciente de apps para Android",
    description: "Decida quanto tempo antes de abrir um app. Um timer discreto conta o tempo e avisa quando ele acaba. Sem anúncios, sem conta. Grátis.",
    hero: {
      heading: "Decida quanto tempo antes de abrir um app.",
      sub: "O How Long Now aparece quando você abre um app que escolheu e pergunta quanto tempo você quer ficar. Um timer discreto conta o tempo e, quando ele acaba, avisa você. Tempo de tela que você decide antes, não um número que você lê depois.",
      cta: "Baixe no Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Tela Quanto tempo agora? com durações de 5 a 30 minutos e uma olhada rápida de 1 minuto", cap: "Escolha uma duração antes de entrar." },
        { src: S(2), alt: "Uma barra fina de timer no topo, sobre outro app", cap: "Uma barra discreta conta o tempo." },
        { src: S(3), alt: "Tela de tempo esgotado com pausa, tela inicial ou mais um pouco", cap: "Ele avisa quando o tempo acaba." }
      ]},
      { t: "h2", v: "Como funciona" },
      { t: "p", v: "Escolha os apps com que você quer ser mais consciente. Quando você abre um deles, o How Long Now aparece primeiro e pergunta quanto tempo você quer passar ali. Cinco minutos, meia hora ou uma olhada rápida de um minuto. Depois você entra." },
      { t: "p", v: "Enquanto você usa o app, uma barra fina no topo mostra o tempo que falta. Sem interrupções, sem sermão. Só o limite que você mesmo definiu, sempre à vista. Quando a sessão termina, o app pergunta: fazer uma pausa, ir para a tela inicial ou adicionar mais um pouco." },
      { t: "p", v: "A partir da segunda semana, você pode adicionar um passo, se quiser: uma pergunta curta sobre por que está abrindo o app. Dar nome ao motivo muitas vezes já basta para mudá-lo. Se preferir só o timer, tudo bem também." },
      { t: "h2", v: "Dois modos" },
      { t: "ul", v: [
        "<strong>Modo suave</strong> pergunta se você está pronto para parar. Um empurrãozinho, não um castigo. Você continua no controle.",
        "<strong>Modo rígido</strong> fecha o app quando a sessão acaba e começa uma pausa curta antes de você poder voltar. Você define a regra antes, e o app faz você cumpri-la."
      ]},
      { t: "h2", v: "Veja os minutos diminuírem" },
      { t: "shots", items: [
        { src: S(4), alt: "Início com um anel mostrando 59 minutos hoje, por app", cap: "Seu dia num relance, por app." },
        { src: S(5), alt: "Visão geral do uso comparando o uso diário antes e depois", cap: "Antes e depois, nos seus apps." },
        { src: S(8), alt: "Widget da tela inicial com o tempo de hoje em um anel", cap: "Um pequeno widget para a tela inicial." }
      ]},
      { t: "p", v: "O Início mostra o tempo de hoje nos apps que você escolheu, quantas pausas você fez e a comparação com ontem. A visão geral do uso compara sua média diária de agora com o mês antes de você começar, para você ver se está funcionando de verdade." },
      { t: "h2", v: "Por que é diferente" },
      { t: "p", v: "A maioria dos apps de tempo de tela mostra o que você já fez. O How Long Now muda o que você faz em seguida. Sem pontos para ganhar e sem culpa. Só uma decisão entre o impulso e a ação." },
      { t: "p", v: "Não é um bloqueador. Não é um detox digital. É para quem quer passar menos tempo no celular sem ser controlado por outra coisa." },
      { t: "callout", v: "Sem anúncios. Sem conta. Grátis, sem nada para desbloquear." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: como funcionam a pausa e o timer",
    description: "Como funciona o How Long Now: escolher os apps, a duração, o timer discreto, o fim do tempo, as pausas do modo rígido e a pergunta opcional.",
    hero: {
      heading: "O caminho todo, do começo ao fim.",
      sub: "Poucos passos, nenhum leva mais do que alguns segundos."
    },
    body: [
      { t: "h2", v: "1. Você escolhe os apps" },
      { t: "p", v: "Nada é monitorado até você escolher. A configuração sugere os apps que você mais usa, e você escolhe os que merecem uma pausa. Normalmente são os dois ou três que você abre sem decidir." },
      { t: "h2", v: "2. Você escolhe quanto tempo" },
      { t: "shot", src: S(1), alt: "Tela Quanto tempo agora? com opções de 5 a 30 minutos, a comparação com ontem e a olhada rápida" },
      { t: "p", v: "Quando você abre um desses apps, o How Long Now chega primeiro. Escolha entre cinco e trinta minutos enquanto ainda está pensando com clareza, não uma hora depois. Só vai conferir uma coisa? A olhada rápida de um minuto fecha sozinha quando você sai do app." },
      { t: "h2", v: "3. Um timer discreto" },
      { t: "shot", src: S(2), alt: "Barra fina da sessão no topo, sobre outro app" },
      { t: "p", v: "Enquanto você usa o app, uma barra fina no topo mostra quanto tempo falta. Toque nela quando quiser para terminar antes." },
      { t: "h2", v: "4. O tempo acabou" },
      { t: "shot", src: S(3), alt: "Tela de tempo esgotado com os minutos de hoje e três opções" },
      { t: "p", v: "Quando o tempo acaba, o app pergunta. Ele mostra quanto tempo você já passou hoje e, se você informou, o motivo pelo qual abriu o app. Aí você escolhe: uma pausa, a tela inicial ou mais um pouco. Adicionar tempo mais de uma vez por dia tem uma espera curta, para ser uma escolha e não um reflexo." },
      { t: "h2", v: "5. Modo rígido, para uma parada firme" },
      { t: "shot", src: S(6), alt: "Tela Faça uma pausa com contagem regressiva e duração da pausa" },
      { t: "p", v: "No modo suave, o app pergunta se você está pronto para parar. No modo rígido, ele fecha o app e começa uma pausa curta antes de você poder voltar. Você escolhe a duração: três, cinco, dez ou quinze minutos." },
      { t: "h2", v: "6. Pergunte a si mesmo por quê, se quiser" },
      { t: "shot", src: S(7), alt: "Tela Por que você está abrindo o app? com motivos como tédio, estresse, hábito, trabalho e conexão" },
      { t: "p", v: "Na primeira semana, só existe o timer. A partir da segunda, você pode colocar uma pergunta curta antes dele: por que você está abrindo este app? Tédio, estresse, hábito, trabalho, conexão ou um motivo seu. Leva um segundo, e ler \"tédio\" quatro vezes num dia pesa diferente de \"2 h 14 min\". Você pode ligar ou desligar nas Configurações." },
      { t: "h2", v: "Do jeito do seu dia" },
      { t: "ul", v: [
        "<strong>Um timer para todos os apps.</strong> Uma sessão compartilhada entre todos os apps monitorados, em vez de um timer por app.",
        "<strong>Quando seu dia começa.</strong> Se você dorme tarde, o tempo que sobrou pode zerar às 2, 3, 4 ou 5 h em vez de meia-noite.",
        "<strong>Durações lembradas.</strong> Cada app começa com a duração que você escolheu da última vez."
      ]},
      { t: "h2", v: "Ver o padrão" },
      { t: "shot", src: S(5), alt: "Visão geral do uso com gráfico da semana, comparação antes e depois e dias cumpridos" },
      { t: "p", v: "A visão geral do uso mostra sua semana ou seu mês, compara sua média diária com os 30 dias antes de você começar e conta os dias em que você cumpriu o tempo definido. Tudo é calculado no seu celular." }
    ]
  }
];
module.exports = { ui, pages };
