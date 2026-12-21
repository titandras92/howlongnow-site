// Developer blog (English only, like the guides). Newest post first is worked out by build.js from `iso`.
// One post per release or bigger change. The release notes page is a running list: add a section at the top
// for every version that reaches Google Play, and move items out of "Coming next" when they ship.
// Be honest about status: only say a feature is on Google Play once that version is live there.

const B = (f) => `/img/blog/${f}`;

const BYLINE = "Andrea Bolognese";
// Andrea's own rule: be open about AI help.
const AI_NOTE = { t: "p", v: "<em>Written with help from an AI assistant, which also helps build the app. Questions and replies go to Andrea: <a href=\"mailto:hello@howlongnow.app\">hello@howlongnow.app</a>.</em>" };

const posts = [
  {
    slug: "blog",
    searchTitle: "Developer blog | How Long Now",
    description:
      "Updates from the person making How Long Now: what changed in each release, what is being tested now, and why.",
    hero: {
      heading: "Developer blog.",
      sub: "How Long Now is made by one person, in the open. This is where each update is written up: what changed, what is still being tested, and why."
    },
    body: [
      { t: "postlist" },
      { t: "p", v: "Looking for the short version? The <a href=\"/blog/release-notes\">release notes</a> list every version and its date. New posts are also in the <a href=\"/blog/feed.xml\">feed</a>." }
    ]
  },

  {
    slug: "blog/before-and-after-december-2026",
    blog: true,
    iso: "2026-12-21", date: "21 December 2026", byline: BYLINE,
    image: B("after-home.jpg"),
    card: "The same app, a month apart. A new look, a weekly report, a morning recap and a daily allowance.",
    searchTitle: "How Long Now before and after: December 2026",
    description:
      "How Long Now in November next to how it looks now: a new clay look, a weekly report, a morning recap of yesterday and an optional daily allowance.",
    hero: {
      heading: "Before and after: the app a month apart.",
      sub: "The idea hasn't changed since the first version: you pick a time before you open an app. What changed in the last month is how it looks and how much it tells you about your day."
    },
    body: [
      { t: "callout", v: "Where this stands: everything below runs on my own phone and is being tested now. It comes to Google Play in the next update. The version on Google Play today is 2.8.3, from 12 December." },

      { t: "h2", v: "Home" },
      { t: "ba", before: { src: B("before-home.jpg"), alt: "Home screen in November 2026: a split ring of today's time by app, with pauses and days in a row underneath" },
                 after: { src: B("after-home.jpg"), alt: "Home screen in December 2026: a dark green ring with today's total against a usual day, each app on its own bar, pauses and days in a row" } },
      { t: "p", v: "The old Home put every app into one ring. The new one keeps the ring for a single number, today against your usual day, and gives each app its own bar underneath. The line under the ring compares the last seven days with your use before you started, using Android's own records from before you installed the app." },

      { t: "h2", v: "A look that matches the icon" },
      { t: "p", v: "The new icon is my own drawing: a dark green disc with a pause sign and a hand. The whole app now follows it. Cards look like pieces of clay, the rings are green felt, and every piece is lit from the same corner. It sounds like decoration, but it makes the app calmer to open, and that matters for something you see many times a day." },
      { t: "ba", before: { src: B("before-time-pick.jpg"), alt: "How long now? screen in November with session lengths from 5 to 30 minutes" },
                 after: { src: B("after-time-pick.jpg"), alt: "How long now? screen in December in the new clay look, with yesterday against today and session lengths" },
                 note: "The question you see when you open an app you chose." },
      { t: "ba", before: { src: B("before-times-up.jpg"), alt: "Time is up screen in November" },
                 after: { src: B("after-times-up.jpg"), alt: "Time is up screen in December, with the ring showing this app against your other apps and what is left of a usual day" },
                 note: "When the time you picked runs out." },

      { t: "h2", v: "Your week" },
      { t: "p", v: "Every Monday the app now sends one short note about the week before. Tap it and you get a full report: each day against your usual for that weekday, the hours when you use your apps most, each app against the week before, and how often you stopped when the time was up. It also shows what share of your phone time went to the apps you chose, from Android's own records." },
      { t: "shots", items: [
        { src: B("after-your-week.jpg"), alt: "Your week screen with daily average, share of screen time, top category and a bar for each day", cap: "Your week. Sample data.", w: 720, h: 1600 },
        { src: B("after-yesterday.jpg"), alt: "Yesterday screen with time on your apps against your usual for that day and the busiest hours", cap: "Yesterday, top half. Sample data.", w: 720, h: 1000 }
      ]},

      { t: "h2", v: "Yesterday, first thing in the morning" },
      { t: "p", v: "The first time you unlock your phone after your day starts, one line tells you how yesterday went. Tap it to see the day against your usual and the hour you used your apps most. It also points out when an app you don't track took up the slack." },
      { t: "p", v: "Building this showed me a real bug: the app had never asked for permission to send notifications, which newer versions of Android require. Its morning and weekly notes were silently blocked for some people. The next update asks during setup and shows a card on Home if notifications are off." },

      { t: "h2", v: "A daily allowance, if you want one" },
      { t: "p", v: "You can now give an app, or all your apps together, a daily allowance, from 15 minutes to 3 hours. It is off unless you turn it on. The time picker only offers what is left, and when the allowance is used up, Soft Mode asks you to wait a little longer before adding time, while Hard Mode keeps the app closed until the next day starts." },

      { t: "h2", v: "Stats" },
      { t: "ba", before: { src: B("before-stats.jpg"), alt: "Stats screen in November" },
                 after: { src: B("after-stats.jpg"), alt: "Stats screen in December with a link to Your week, the week's bars and the before and after card" } },

      { t: "h2", v: "What did not change" },
      { t: "ul", v: [
        "No ads and no account.",
        "Your history stays on your phone. Usage analytics go to Google Firebase, and you can turn them off in Settings. The <a href=\"/privacy\">privacy page</a> has the details.",
        "Soft Mode still leaves the choice with you. Hard Mode is still there for when you want the app to be firm."
      ]},
      { t: "p", v: "If you try the update, I would like to hear what works and what doesn't. The day start hour and the single timer in the <a href=\"/blog/release-notes\">release notes</a> both started as a message from someone using the app." },
      { t: "cta", medium: "blog_before_after" },
      AI_NOTE
    ]
  },

  {
    slug: "blog/release-notes",
    blog: true,
    iso: "2026-12-21", date: "21 December 2026", byline: BYLINE, updatedNote: true,
    card: "Every version of How Long Now and what it changed, newest first.",
    searchTitle: "How Long Now release notes",
    description:
      "Every version of How Long Now on Google Play and what it changed, newest first, plus what is being tested for the next update.",
    hero: {
      heading: "Release notes.",
      sub: "Every version on Google Play, newest first. Updated with each release."
    },
    body: [
      { t: "h2", v: "Coming next (in testing)" },
      { t: "ul", v: [
        "New look across the whole app, to match the new icon.",
        "New Home: today against your usual day, and a bar for each app.",
        "Your week: a Monday report with day by day bars, your busiest hours and each app against the week before.",
        "Yesterday: one line the first time you unlock your phone in the morning, with a full recap behind it.",
        "Daily allowance per app or for all apps together. Optional, off by default.",
        "Asks for notification permission during setup, and says so on Home when notifications are off.",
        "Separate notification channels, so the background monitoring note can be hidden on its own.",
        "\"Before you started\" now comes from Android's own records, so it shows from day one.",
        "Sound from videos pauses behind the pause screens."
      ]},

      { t: "h2", v: "2.8.3, 12 December 2026" },
      { t: "ul", v: [
        "The app in 8 languages: English, Spanish, German, French, Italian, Brazilian Portuguese, Dutch and Polish, with a language choice in Settings.",
        "An optional note while you wait for more time: how you feel, and why you want more. It stays on your phone.",
        "A notice when pauses have stopped working, for example after a permission was turned off, with a button that opens the right setting.",
        "You can rate the app from inside it. It only asks after a good moment."
      ]},

      { t: "h2", v: "2.8.2, November 2026" },
      { t: "ul", v: [
        "A softer, tactile look.",
        "One timer for all your apps, if you prefer that to a timer per app.",
        "Choose when your day starts (midnight to 5 am), so leftover time doesn't reset in the middle of your evening.",
        "The question about why you are opening an app is now a choice you make after the first week.",
        "The time's up screen shows this app against your other apps and your usual day.",
        "Tracking keeps going through screen rotation, the keyboard and links that open in another app.",
        "Adding more time returns you to the app instead of the home screen."
      ]},

      { t: "h2", v: "2.7.0, 15 November 2026" },
      { t: "ul", v: [
        "A timer only first week: no questions, just pick a time.",
        "Faster setup that suggests the apps you use most.",
        "Your past week is imported during setup, so before and after works from the start.",
        "A Home tab with a ring of today's time, and a home screen widget.",
        "The Samsung keyboard no longer counts as leaving the app."
      ]},
      AI_NOTE
    ]
  }
];

module.exports = posts;
