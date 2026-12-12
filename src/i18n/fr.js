// French pages. Same structure as the English home and how it works pages in src/content.js.
const S = (n) => `/img/play/fr/shot-0${n}.jpg`;
const ui = {
  code: "fr", hreflang: "fr", name: "Français", hl: "fr",
  nav: { home: "Accueil", how: "Comment ça marche", about: "À propos (EN)" },
  foot: { get: "Télécharger How Long Now sur Google Play", privacy: "Confidentialité", terms: "Conditions", del: "Supprimer tes données", contact: "Contact",
          made: "Créée par", indep: "est une appli indépendante, sans lien avec Google.", updated: "Dernière mise à jour" }
};
const pages = [
  {
    slug: "",
    searchTitle: "How Long Now : minuteur d'applis conscient Android",
    description: "Décide combien de temps avant d'ouvrir une appli. Un minuteur discret compte et te prévient quand c'est fini. Sans pub, sans compte. Gratuit.",
    hero: {
      heading: "Décide combien de temps avant d'ouvrir une appli.",
      sub: "How Long Now s'affiche quand tu ouvres une appli que tu as choisie et te demande combien de temps tu veux y rester. Un minuteur discret compte, et quand le temps est écoulé, il te le dit. Un temps d'écran que tu décides avant, pas un chiffre que tu lis après.",
      cta: "Télécharger sur Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "Écran Combien de temps ? avec des durées de 5 à 30 minutes et un coup d'œil d'une minute", cap: "Choisis une durée avant d'entrer." },
        { src: S(2), alt: "Une fine barre de minuteur en haut, par-dessus une autre appli", cap: "Une barre discrète compte le temps." },
        { src: S(3), alt: "Écran de fin de temps avec pause, écran d'accueil ou un peu plus de temps", cap: "Il te prévient quand le temps est écoulé." }
      ]},
      { t: "h2", v: "Comment ça marche" },
      { t: "p", v: "Choisis les applis avec lesquelles tu veux être plus conscient. Quand tu en ouvres une, How Long Now passe en premier et te demande combien de temps tu veux y consacrer. Cinq minutes, une demi-heure ou un coup d'œil d'une minute. Ensuite tu entres." },
      { t: "p", v: "Pendant que tu utilises l'appli, une fine barre en haut montre le temps qu'il reste. Pas d'interruptions, pas de sermons. Juste la limite que tu t'es fixée, toujours visible. À la fin de la session, l'appli te demande : faire une pause, aller à l'écran d'accueil ou ajouter un peu de temps." },
      { t: "p", v: "Dès la deuxième semaine, tu peux ajouter une étape si tu veux : une courte question sur la raison pour laquelle tu ouvres l'appli. Nommer la raison suffit souvent à la changer. Si tu préfères le minuteur seul, c'est très bien aussi." },
      { t: "h2", v: "Deux modes" },
      { t: "ul", v: [
        "<strong>Mode doux</strong> te demande si tu es prêt à arrêter. Un coup de pouce, pas une punition. Tu gardes la main.",
        "<strong>Mode strict</strong> ferme l'appli quand la session se termine et lance une courte pause avant que tu puisses y retourner. Tu fixes la règle avant, et l'appli la fait tenir."
      ]},
      { t: "h2", v: "Regarde les minutes baisser" },
      { t: "shots", items: [
        { src: S(4), alt: "Accueil avec un anneau montrant 59 minutes aujourd'hui, appli par appli", cap: "Ta journée en un coup d'œil, par appli." },
        { src: S(5), alt: "Aperçu de l'utilisation comparant l'usage quotidien avant et après", cap: "Avant et après, sur tes applis." },
        { src: S(8), alt: "Widget d'écran d'accueil avec le temps du jour dans un anneau", cap: "Un petit widget pour ton écran d'accueil." }
      ]},
      { t: "p", v: "L'accueil montre le temps du jour sur les applis choisies, combien de pauses tu as faites et la comparaison avec hier. L'aperçu de l'utilisation compare ta moyenne quotidienne actuelle avec le mois avant de commencer, pour voir si ça marche vraiment." },
      { t: "h2", v: "Ce qui change" },
      { t: "p", v: "La plupart des applis de temps d'écran te montrent ce que tu as déjà fait. How Long Now change ce que tu fais ensuite. Pas de points à gagner, pas de honte. Juste une décision entre l'impulsion et l'action." },
      { t: "p", v: "Ce n'est pas un bloqueur. Ce n'est pas une détox numérique. C'est pour celles et ceux qui veulent passer moins de temps sur leur téléphone sans se faire gérer par autre chose." },
      { t: "callout", v: "Pas de pub. Pas de compte. Gratuit, rien à débloquer." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now : comment marchent la pause et le minuteur",
    description: "Comment marche How Long Now : choisir les applis, la durée, le minuteur discret, la fin du temps, les pauses du mode strict et la question facultative.",
    hero: {
      heading: "Tout le parcours, du début à la fin.",
      sub: "Quelques étapes, aucune ne prend plus de quelques secondes."
    },
    body: [
      { t: "h2", v: "1. Tu choisis les applis" },
      { t: "p", v: "Rien n'est suivi tant que tu n'as pas choisi. La configuration propose tes applis les plus utilisées, et tu choisis celles qui méritent une pause. Souvent, ce sont les deux ou trois que tu ouvres sans l'avoir décidé." },
      { t: "h2", v: "2. Tu choisis combien de temps" },
      { t: "shot", src: S(1), alt: "Écran Combien de temps ? avec des choix de 5 à 30 minutes, la comparaison avec hier et le coup d'œil" },
      { t: "p", v: "Quand tu ouvres une de ces applis, How Long Now arrive en premier. Choisis entre cinq et trente minutes tant que tu as les idées claires, pas une heure plus tard. Juste vérifier un truc ? Le coup d'œil d'une minute se ferme tout seul quand tu quittes l'appli." },
      { t: "h2", v: "3. Un minuteur discret" },
      { t: "shot", src: S(2), alt: "Fine barre de session en haut, par-dessus une autre appli" },
      { t: "p", v: "Pendant que tu utilises l'appli, une fine barre en haut montre le temps qu'il reste. Touche-la quand tu veux pour arrêter plus tôt." },
      { t: "h2", v: "4. Le temps est écoulé" },
      { t: "shot", src: S(3), alt: "Écran de fin de temps avec les minutes du jour et trois choix" },
      { t: "p", v: "Quand le temps est écoulé, l'appli te demande. Elle montre combien de temps tu as passé aujourd'hui et, si tu l'as indiquée, la raison pour laquelle tu l'as ouverte. Puis tu choisis : une pause, l'écran d'accueil ou un peu plus de temps. Ajouter du temps plus d'une fois par jour demande une courte attente, pour que ce soit un choix et pas un réflexe." },
      { t: "h2", v: "5. Mode strict, pour un vrai stop" },
      { t: "shot", src: S(6), alt: "Écran Fais une pause avec compte à rebours et durée de la pause" },
      { t: "p", v: "En mode doux, l'appli te demande si tu es prêt à arrêter. En mode strict, elle ferme l'appli et lance une courte pause avant que tu puisses y retourner. Tu choisis la durée : trois, cinq, dix ou quinze minutes." },
      { t: "h2", v: "6. Demande-toi pourquoi, si tu veux" },
      { t: "shot", src: S(7), alt: "Écran Pourquoi ouvres-tu cette appli ? avec des raisons comme ennui, stress, habitude, travail et lien social" },
      { t: "p", v: "La première semaine, il n'y a que le minuteur. Dès la deuxième, tu peux ajouter une courte question avant : pourquoi ouvres-tu cette appli ? Ennui, stress, habitude, travail, lien social ou une raison à toi. Ça prend une seconde, et lire \"ennui\" quatre fois dans la journée ne fait pas le même effet que \"2h 14min\". Tu peux l'activer ou la désactiver dans les Réglages." },
      { t: "h2", v: "À ton rythme" },
      { t: "ul", v: [
        "<strong>Un seul minuteur pour toutes les applis.</strong> Une session partagée entre toutes les applis suivies, au lieu d'un minuteur par appli.",
        "<strong>Quand commence ta journée.</strong> Si tu te couches tard, le temps restant peut se remettre à zéro à 2, 3, 4 ou 5 h au lieu de minuit.",
        "<strong>Durées mémorisées.</strong> Chaque appli démarre avec la durée choisie la dernière fois."
      ]},
      { t: "h2", v: "Voir la tendance" },
      { t: "shot", src: S(5), alt: "Aperçu de l'utilisation avec graphique de la semaine, comparaison avant et après et jours tenus" },
      { t: "p", v: "L'aperçu de l'utilisation montre ta semaine ou ton mois, compare ta moyenne quotidienne aux 30 jours avant de commencer et compte les jours où tu as tenu le temps fixé. Tout est calculé sur ton téléphone." }
    ]
  }
];
module.exports = { ui, pages };
