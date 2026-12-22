// SINGLE CONTENT SOURCE. Every page, the sitemap and robots.txt are generated
// from this file by build.js. Do not hand-edit anything in dist/.
// Screens under /img/play/ are the Play Store images (draft 2, 2026-12-11).

const site = {
  name: "How Long Now",
  url: "https://howlongnow.app",
  tagline: "Mindful app timer for Android",
  description:
    "An Android app that asks how long you want to stay before you open an app, then keeps a quiet timer. Decided up front, not tracked afterwards.",
  playUrl: "https://play.google.com/store/apps/details?id=com.titastales.howlongnow",
  // New file name whenever the logo or share image changes: browsers and link previews cache by name.
  logo: "/img/logo-2026-12.png",
  ogImage: "/img/feature-2026.jpg",
  contactEmail: "titandras@gmail.com",
  author: {
    name: "Andrea Bolognese",
    role: "Designer, writer and developer",
    photo: "/img/andrea.png",
    sameAs: [
      "https://instagram.com/Titas_Tales",
      "https://linktr.ee/titas_tales"
    ]
  }
};

const S = (n) => `/img/play/shot-0${n}.jpg`;

const pages = [
  {
    slug: "",
    searchTitle: "How Long Now: mindful app timer for Android",
    description:
      "Decide how long before you open an app. A quiet timer keeps count and checks in when time is up. No ads, no accounts. Free on Google Play.",
    hero: {
      heading: "Decide how long before you open an app.",
      sub: "How Long Now steps in when you open an app you have chosen and asks how long you want to stay. A quiet timer keeps count, and when your time is up it checks in. Screen time you decide before it starts, not a number you read afterwards.",
      cta: "Get it on Google Play"
    },
    body: [
      { t: "shots", items: [
        { src: S(1), alt: "How long now? screen with session lengths from 5 to 30 minutes and a one minute quick check", cap: "Pick a length before you go in." },
        { src: S(2), alt: "A thin timer bar at the top of the screen over another app", cap: "A quiet bar keeps count." },
        { src: S(3), alt: "Time is up screen offering a break, the home screen, or a little more time", cap: "It tells you when time is up." }
      ]},
      { t: "h2", v: "How it works" },
      { t: "p", v: "Pick the apps you want to be deliberate about. When you open one, How Long Now appears first and asks how long you want to spend. Five minutes, half an hour, or a one minute quick check. Then you go in." },
      { t: "p", v: "A thin bar sits at the top of the screen while you use the app. No interruptions, no nagging. Just the limit you set for yourself, always in view. When the session ends, the app checks in: take a break, go to your home screen, or add a little more time." },
      { t: "p", v: "From your second week you can add one more step if you want it: a short question asking why you are opening the app. Naming the reason is often enough to change it. If you would rather keep the timer only, that is fine too." },
      { t: "h2", v: "Two modes" },
      { t: "ul", v: [
        "<strong>Soft Mode</strong> asks whether you are ready to stop. A nudge, not a punishment. You stay in control.",
        "<strong>Hard Mode</strong> closes the app when your session expires and starts a short break before you can go back. You set the rule up front and it holds you to it."
      ]},
      { t: "h2", v: "See the minutes come down" },
      { t: "shots", items: [
        { src: S(4), alt: "Home screen with a ring showing 59 minutes today split by app", cap: "Your day at a glance, split by app." },
        { src: S(5), alt: "Usage overview comparing daily use before and after starting", cap: "Before and after, on your monitored apps." },
        { src: S(8), alt: "Home screen widget showing today's time in a ring", cap: "A small widget for your home screen." }
      ]},
      { t: "p", v: "Home shows today's time on the apps you chose, how many times you paused, and how today compares with yesterday. The usage overview compares your daily average now with the month before you started, so you can see whether it is actually working." },
      { t: "h2", v: "Why this is different" },
      { t: "p", v: "Most screen time apps show you what you have already done. How Long Now changes what you do next. There are no points to earn and no shame. Just a decision between impulse and action." },
      { t: "p", v: "It isn't a blocker. It isn't a digital detox. It's for people who want to reduce screen time without being managed by something else." },
      { t: "callout", v: "No ads. No accounts. Free, with nothing to unlock." }
    ]
  },
  {
    slug: "about",
    searchTitle: "About How Long Now and Andrea Bolognese",
    description:
      "Who makes How Long Now, and why. Built by Andrea Bolognese after failing to find a mindful app timer that worked before the scrolling, not after.",
    hero: {
      heading: "Why I built this.",
      sub: "How Long Now is made by one person, not a company."
    },
    body: [
      { t: "p", v: "You know when you pick up your phone for comfort, forty minutes later you surface, and that feeling in your stomach tells you something went wrong." },
      { t: "p", v: "I know that feeling. That's why I built this." },
      { t: "author" },
      { t: "p", v: "Ciao, I'm Andrea. I'm a designer, writer and developer, and I made How Long Now because I couldn't find a mindful app timer that helped me be honest with myself <em>before</em> reaching for my phone. Everything I tried counted the damage afterwards. A weekly report telling me I'd spent nine hours somewhere I didn't mean to be." },
      { t: "p", v: "That never changed anything. Knowing the number after the fact is not the same as making a decision in the moment. So I built the thing I actually wanted: a pause, a length I choose myself, and, if I want it, one honest question." },
      { t: "h2", v: "What it isn't" },
      { t: "p", v: "It's not a blocker, not a parental control, and not a productivity game. There's nothing to win and nothing to buy. If it helps you, good. If you outgrow it, that's the point." },
      { t: "h2", v: "Get in touch" },
      { t: "p", v: "If something's broken, or the app did something you didn't expect, I'd genuinely like to know. You can reach me on <a href=\"https://instagram.com/Titas_Tales\">Instagram</a>, through my <a href=\"https://linktr.ee/titas_tales\">Linktree</a>, or on the <a href=\"/contact\">contact page</a>." }
    ]
  },
  {
    slug: "how-it-works",
    searchTitle: "How Long Now: how the pause and timer work",
    description:
      "A walkthrough of How Long Now: choosing apps, picking a session length, the quiet timer, time is up, Hard Mode breaks and the optional question.",
    hero: {
      heading: "The whole flow, start to finish.",
      sub: "A few steps, none of which take more than a few seconds."
    },
    body: [
      { t: "h2", v: "1. You pick the apps" },
      { t: "p", v: "Nothing is monitored until you choose. Setup suggests your most used apps, and you pick the ones that deserve a pause. Usually the two or three you open without deciding to." },
      { t: "h2", v: "2. You choose how long" },
      { t: "shot", src: S(1), alt: "How long now? screen with 5 to 30 minute options, a comparison with yesterday and a quick check button" },
      { t: "p", v: "When you open one of those apps, How Long Now gets there first. Pick five to thirty minutes while you are still thinking clearly, rather than an hour later when you are not. Just checking something? The one minute quick check closes by itself when you leave the app." },
      { t: "h2", v: "3. A quiet timer" },
      { t: "shot", src: S(2), alt: "Thin session bar at the top of the screen over another app" },
      { t: "p", v: "A thin bar sits at the top of the screen while you use the app, showing how much time is left. Tap it any time to end early." },
      { t: "h2", v: "4. Time is up" },
      { t: "shot", src: S(3), alt: "Time is up screen showing today's minutes and three choices" },
      { t: "p", v: "When your time runs out, the app checks in. It shows how long you have spent today and, if you gave one, the reason you opened it. Then you choose: take a break, go to your home screen, or add a little more time. Adding time more than once in a day comes with a short wait, so it is a choice rather than a reflex." },
      { t: "h2", v: "5. Hard Mode, for a firm stop" },
      { t: "shot", src: S(6), alt: "Take a break screen with a countdown and break length options" },
      { t: "p", v: "In Soft Mode the app asks whether you are ready to stop. In Hard Mode it closes the app and starts a short break before you can go back. You choose the break length: three, five, ten or fifteen minutes." },
      { t: "h2", v: "6. Ask yourself why, if you want to" },
      { t: "shot", src: S(7), alt: "Why are you opening this app? screen with reasons such as boredom, stress, habit, work and connection" },
      { t: "p", v: "The first week is timer only. From the second week you can add a short question before the timer: why are you opening this app? Boredom, stress, habit, work, connection, or a reason of your own. It takes a second, and seeing \"boredom\" four times in a day lands differently than seeing \"2h 14m\". You can switch it on or off in Settings." },
      { t: "h2", v: "Make it fit your day" },
      { t: "ul", v: [
        "<strong>One timer for all apps.</strong> Share a single session across every app you monitor, instead of a timer per app.",
        "<strong>When your day starts.</strong> If you are up late, leftover session time can reset at 2, 3, 4 or 5 am instead of midnight.",
        "<strong>Remembered lengths.</strong> Each app starts on the length you picked last time."
      ]},
      { t: "h2", v: "Seeing the pattern" },
      { t: "shot", src: S(5), alt: "Usage overview with a weekly chart, a before and after comparison and days kept to time" },
      { t: "p", v: "The usage overview shows your week or month, compares your daily average with the 30 days before you started, and counts the days you kept to the time you set. All of it is worked out on your phone." }
    ]
  }
];

const legalPages = require("./pages-legal.js");

const guidePages = require("./guides.js");

module.exports = { site, pages: pages.concat(guidePages, legalPages) };
