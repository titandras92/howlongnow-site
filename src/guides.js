// How-to guides (English only). Each one explains the built-in Android or in-app way first,
// then where How Long Now helps. Facts checked against the official help pages linked in each
// guide on 12 December 2026. Re-check them when Android, Instagram, TikTok or YouTube change.

const UPDATED = "12 December 2026";
const ISO = "2026-12-12";
const S = (n) => `/img/play/shot-0${n}.jpg`;

// What How Long Now actually does, kept in one place so every guide says the same thing.
const HLN = [
  "When you open an app you chose, How Long Now appears first and asks how long you want to stay: 5 to 30 minutes, or a one minute quick check.",
  "A thin bar at the top of the screen shows the time left. When it runs out, the app checks in: take a break, go to your home screen, or add a little more time. From the second extra round in a day there is a short wait first.",
  "<strong>Soft Mode</strong> (the default) asks you to stop and leaves the choice with you. <strong>Hard Mode</strong> closes the app and starts a break of 3 to 15 minutes before you can go back."
];

const related = (...slugs) => ({ t: "related", v: slugs });

const pages = [
  {
    slug: "guides",
    searchTitle: "Screen time guides for Android | How Long Now",
    description:
      "Short, honest guides to limiting screen time on Android: app timers, Instagram, TikTok and YouTube limits, and how to stop doomscrolling.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "Screen time guides.",
      sub: "Plain how-tos for taking back some time on an Android phone. Each one starts with what your phone and your apps can already do for free, then says where How Long Now fits, if it fits at all."
    },
    body: [
      { t: "guidelist", v: [
        "guides/limit-screen-time-android",
        "guides/limit-instagram-time-android",
        "guides/limit-tiktok-time-android",
        "guides/limit-youtube-shorts-time",
        "guides/app-timer-not-working",
        "guides/stop-doomscrolling"
      ]}
    ]
  },

  {
    slug: "guides/limit-screen-time-android",
    card: "Every way to limit screen time on Android, from app timers to Focus mode and Bedtime mode.",
    searchTitle: "How to limit screen time on Android (2026 guide)",
    description:
      "How to set a screen time limit on Android with Digital Wellbeing app timers, Focus mode and Bedtime mode, and what to try when a timer is not enough.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "How to limit screen time on Android.",
      sub: "Android already has free tools for this. Here is what each one does, how to set it up, and what to do when a daily limit isn't the kind of help you need."
    },
    body: [
      { t: "h2", v: "1. Look at your screen time first" },
      { t: "p", v: "Open <strong>Settings › Digital Wellbeing</strong> (on Samsung: <strong>Digital Wellbeing and parental controls</strong>). The chart shows today's screen time, how many times you unlocked the phone and which apps took the most time. Tap the chart for a day by day view. Two or three apps usually account for most of it, and those are the ones worth limiting." },
      { t: "h2", v: "2. Set an app timer" },
      { t: "ol", v: [
        "Open <strong>Settings › Digital Wellbeing</strong>.",
        "Tap <strong>App timers</strong> (on some phones you tap the chart, then the app).",
        "Next to the app, tap the timer icon and choose a daily limit.",
        "Tap <strong>OK</strong>."
      ]},
      { t: "p", v: "When the time runs out, Android closes the app and greys out its icon until midnight, when the timer resets. If you need the app before then, you have to delete the timer. If you want the limit to be harder to remove, Google's help page describes an optional <strong>App limits PIN</strong>." },
      { t: "h2", v: "3. Pause apps when you need to focus" },
      { t: "p", v: "<strong>Focus mode</strong> (in Digital Wellbeing, called Focus or Modes on some phones) pauses the apps you choose and silences their notifications while it is on. You can turn it on by hand or on a schedule, for example during work hours." },
      { t: "h2", v: "4. Wind down at night" },
      { t: "p", v: "<strong>Bedtime mode</strong> can turn the screen grey, keep it dark and turn on Do Not Disturb at a set time or while the phone charges. Greyscale on its own makes feeds noticeably less appealing." },
      { t: "h2", v: "5. Use the limits inside the apps" },
      { t: "p", v: "Instagram, TikTok and YouTube each have their own time settings. They are reminders rather than locks, but they are free and take a minute to set. See the guides for <a href=\"/guides/limit-instagram-time-android\">Instagram</a>, <a href=\"/guides/limit-tiktok-time-android\">TikTok</a> and <a href=\"/guides/limit-youtube-shorts-time\">YouTube and Shorts</a>." },
      { t: "h2", v: "When a daily limit isn't enough" },
      { t: "p", v: "A daily app timer counts down in the background and only steps in when the whole day's allowance is gone. Many people find the problem isn't the total. It is the dozens of times a day they open an app without deciding to, and the one session that stretches from five minutes to forty." },
      { t: "p", v: "That is the gap How Long Now is built for. Instead of one budget for the day, it asks before each visit:" },
      { t: "ul", v: HLN },
      { t: "shot", src: S(1), alt: "How long now? screen with session lengths from 5 to 30 minutes and a one minute quick check" },
      { t: "p", v: "You can use both: an app timer as a ceiling for the day, and How Long Now to decide each visit. It is free, with no ads and no account." },
      { t: "cta", medium: "guide_screen_time" },
      { t: "sources", v: [
        ["Google: Manage how you spend time on your Android phone with Digital Wellbeing", "https://support.google.com/android/answer/9346420"]
      ]},
      related("guides/app-timer-not-working", "guides/stop-doomscrolling")
    ]
  },

  {
    slug: "guides/limit-instagram-time-android",
    card: "Instagram's own daily limit, an Android app timer, and a pause before each visit.",
    searchTitle: "How to limit Instagram time on Android",
    description:
      "Three ways to limit Instagram on Android: Instagram's daily limit reminder, a Digital Wellbeing app timer, and choosing a length each time you open it.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "How to limit Instagram time on Android.",
      sub: "Instagram has a built-in daily limit, Android has app timers, and both are free. Here is how to set each one up, and what each one actually does when your time is up."
    },
    body: [
      { t: "h2", v: "Option 1: Instagram's daily limit" },
      { t: "ol", v: [
        "Open Instagram and go to your profile.",
        "Tap the menu in the top right.",
        "Under <strong>How you use Instagram</strong>, tap <strong>Time management</strong>.",
        "Tap <strong>Daily limit</strong> and choose an amount of time."
      ]},
      { t: "p", v: "This is a reminder, not a lock. When you reach the limit Instagram tells you, and you can dismiss it and carry on. The same Time management screen shows how much time you have spent in the app. Teen Accounts are set to a one hour daily limit by default." },
      { t: "h2", v: "Option 2: an Android app timer" },
      { t: "ol", v: [
        "Open <strong>Settings › Digital Wellbeing</strong> (on Samsung: <strong>Digital Wellbeing and parental controls</strong>).",
        "Tap <strong>App timers</strong>, then the timer next to Instagram.",
        "Choose a daily limit and tap <strong>OK</strong>."
      ]},
      { t: "p", v: "This one is firmer. When the time is used up, Android closes Instagram and greys out its icon until midnight. To get back in early you have to go into Settings and delete the timer, which is often enough friction to stop." },
      { t: "p", v: "One gap: the timer covers the Instagram app, not instagram.com in your browser. In Chrome you can add a separate site timer from Digital Wellbeing (tap the chart, then Chrome, then Show sites)." },
      { t: "h2", v: "Option 3: decide before each visit" },
      { t: "p", v: "Both options above work on a daily total. If your Instagram time comes from many short visits that turn into long ones, a daily budget only steps in once most of the day is gone. How Long Now works at the moment you open the app instead:" },
      { t: "ul", v: HLN },
      { t: "shot", src: S(2), alt: "A thin timer bar at the top of the screen over another app" },
      { t: "p", v: "If you also open Instagram in a browser, you can add the browser app to How Long Now as well. It times the whole app, so Reels, Stories and messages all count towards the same session." },
      { t: "cta", medium: "guide_instagram" },
      { t: "sources", v: [
        ["Instagram Help Centre: Set a daily limit on Instagram", "https://help.instagram.com/2049425491975359"],
        ["Google: Digital Wellbeing on Android", "https://support.google.com/android/answer/9346420"]
      ]},
      related("guides/limit-tiktok-time-android", "guides/stop-doomscrolling")
    ]
  },

  {
    slug: "guides/limit-tiktok-time-android",
    card: "TikTok's daily screen time and sleep reminders, Android app timers, and what each one does.",
    searchTitle: "How to limit TikTok screen time on Android",
    description:
      "How to set TikTok's daily screen time limit and sleep reminders, add an Android app timer, and stop short TikTok checks turning into an hour.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "How to limit TikTok screen time on Android.",
      sub: "TikTok has its own daily limit and sleep reminders. Android can add a firmer timer on top. Here is how to set both, and how they differ."
    },
    body: [
      { t: "h2", v: "Option 1: TikTok's daily screen time" },
      { t: "ol", v: [
        "Open TikTok and tap <strong>Profile</strong>.",
        "Tap the menu at the top, then <strong>Settings and privacy</strong>.",
        "Tap <strong>Time and well-being</strong>, then <strong>Screen time</strong>.",
        "Turn on <strong>Daily screen time</strong> and choose a limit."
      ]},
      { t: "p", v: "When you reach it, TikTok asks you to close the app or enter an on screen passcode to keep watching. It is a pause rather than a lock, since the passcode is shown to you. For 13 to 17 year olds it is on by default at one hour. The same screen has <strong>Sleep hours</strong>, which mutes TikTok's notifications at night and reminds you to stop when your sleep time starts, and a weekly screen time update." },
      { t: "h2", v: "Option 2: an Android app timer" },
      { t: "ol", v: [
        "Open <strong>Settings › Digital Wellbeing</strong> (on Samsung: <strong>Digital Wellbeing and parental controls</strong>).",
        "Tap <strong>App timers</strong>, then the timer next to TikTok.",
        "Choose a daily limit and tap <strong>OK</strong>."
      ]},
      { t: "p", v: "When the time is used up, Android closes TikTok and greys out the icon until midnight. Removing the timer takes a trip into Settings, which makes it firmer than TikTok's own limit." },
      { t: "h2", v: "Option 3: decide before each visit" },
      { t: "p", v: "TikTok is built so that one more video always looks short. Daily limits help with the total, but the hour usually comes from one visit that was meant to be five minutes. How Long Now asks how long before you go in:" },
      { t: "ul", v: HLN },
      { t: "shot", src: S(3), alt: "Time is up screen offering a break, the home screen, or a little more time" },
      { t: "p", v: "If evenings are the problem, set TikTok's sleep reminder or Android's Bedtime mode as well. They work fine together." },
      { t: "cta", medium: "guide_tiktok" },
      { t: "sources", v: [
        ["TikTok Help Centre: Screen time", "https://support.tiktok.com/en/account-and-privacy/account-information/screen-time"],
        ["Google: Digital Wellbeing on Android", "https://support.google.com/android/answer/9346420"]
      ]},
      related("guides/limit-instagram-time-android", "guides/stop-doomscrolling")
    ]
  },

  {
    slug: "guides/limit-youtube-shorts-time",
    card: "YouTube's Shorts feed limit and break reminders, plus a timer for the whole app.",
    searchTitle: "How to limit YouTube and Shorts time on Android",
    description:
      "Use YouTube's Shorts feed limit and take a break reminder, set an Android app timer, or pick a session length each time you open YouTube.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "How to limit YouTube and Shorts time on Android.",
      sub: "YouTube now lets you cap the Shorts feed, and it has break and bedtime reminders. Android can time the whole app. Here is how each works."
    },
    body: [
      { t: "h2", v: "Option 1: limit the Shorts feed" },
      { t: "ol", v: [
        "Open YouTube and tap the <strong>You</strong> tab.",
        "Tap <strong>Settings</strong>, then <strong>Time management</strong>.",
        "Tap <strong>Shorts feed limit</strong> and pick a time. You can set it to zero."
      ]},
      { t: "p", v: "When you reach the limit in the Shorts feed, YouTube shows a reminder that you can dismiss. It only covers Shorts, so long videos are unaffected. If you don't see the option, update the YouTube app." },
      { t: "h2", v: "Option 2: take a break reminders" },
      { t: "p", v: "In YouTube <strong>Settings</strong> (under <strong>General</strong> or <strong>Time management</strong>, depending on your version), turn on <strong>Remind me to take a break</strong> and choose how often. The reminder pauses the video until you dismiss it. It resets if you close the app or pause for more than 30 minutes. There is also a bedtime reminder in the same place." },
      { t: "h2", v: "Option 3: an Android app timer" },
      { t: "p", v: "In <strong>Settings › Digital Wellbeing › App timers</strong>, set a daily limit next to YouTube. When it is used up, Android closes YouTube and greys out the icon until midnight. This covers everything in the app, Shorts included." },
      { t: "h2", v: "Option 4: decide before each visit" },
      { t: "p", v: "YouTube is often the app people open on purpose for one video and leave an hour later. How Long Now asks for a length at the start, while you still know what you came for:" },
      { t: "ul", v: HLN },
      { t: "shot", src: S(1), alt: "How long now? screen with session lengths from 5 to 30 minutes and a one minute quick check" },
      { t: "p", v: "To be clear about what it does not do: How Long Now times the YouTube app as a whole. It does not time Shorts separately. If Shorts are the main problem, set YouTube's Shorts feed limit to zero and use How Long Now for the rest." },
      { t: "cta", medium: "guide_youtube" },
      { t: "sources", v: [
        ["YouTube Help: Set a Shorts feed limit", "https://support.google.com/youtube/answer/16671528"],
        ["YouTube Help: Take a break reminder", "https://support.google.com/youtube/answer/9012523"],
        ["Google: Digital Wellbeing on Android", "https://support.google.com/android/answer/9346420"]
      ]},
      related("guides/limit-screen-time-android", "guides/stop-doomscrolling")
    ]
  },

  {
    slug: "guides/app-timer-not-working",
    card: "Why a Digital Wellbeing app timer seems to do nothing, and what to check.",
    searchTitle: "Digital Wellbeing app timer not working? What to check",
    description:
      "Why an Android Digital Wellbeing app timer may not stop an app, from midnight resets and work profiles to browsers, and what to check on your phone.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "Digital Wellbeing app timer not working?",
      sub: "Usually the timer is working as designed, just not the way you expected. Here are the common reasons, in the order worth checking."
    },
    body: [
      { t: "h2", v: "1. The timer reset at midnight" },
      { t: "p", v: "App timers are daily. They reset at midnight, so if you are on your phone late, a fresh allowance starts at 00:00. If your evenings run past midnight, Bedtime mode is a better fit than a timer." },
      { t: "h2", v: "2. The timer was deleted or changed" },
      { t: "p", v: "When an app is paused, the quick way back in is to delete or raise the timer. It is easy to do that half asleep and forget. Check <strong>Settings › Digital Wellbeing › App timers</strong> to see whether the timer is still there and at the length you set. Google's help page describes an optional <strong>App limits PIN</strong> that makes this harder to change." },
      { t: "h2", v: "3. You are using the app somewhere else" },
      { t: "p", v: "A timer on the Instagram, TikTok or YouTube app does not cover the website in a browser. In Chrome, Digital Wellbeing can set a separate site timer: tap the chart, then Chrome, then <strong>Show sites</strong>. Other browsers are only covered as a whole app." },
      { t: "h2", v: "4. A work profile or school account" },
      { t: "p", v: "Google notes that some work and school accounts don't work with app timers. Apps in a work profile can also be counted separately from the personal copy of the same app." },
      { t: "h2", v: "5. The phone's software is out of date" },
      { t: "p", v: "Digital Wellbeing is part of Android, and on many phones it is also updated through the Play Store. Install pending system and Play Store updates, then restart the phone. On Samsung, the menus are under <strong>Digital Wellbeing and parental controls</strong> and can look different from Google's instructions." },
      { t: "h2", v: "If the timer works but you don't" },
      { t: "p", v: "Sometimes the timer is fine and the real problem is that a daily total is the wrong tool. It waits until the day's time is gone, then blocks everything at once, and by then many people have learned to remove it." },
      { t: "p", v: "How Long Now takes a different approach. It doesn't wait for a budget to run out. It asks before every visit:" },
      { t: "ul", v: HLN },
      { t: "p", v: "You can also choose when your day starts (midnight, or 2, 3, 4 or 5 am), so late nights don't hand you a fresh session at 00:00." },
      { t: "cta", medium: "guide_timer" },
      { t: "sources", v: [
        ["Google: Manage how you spend time on your Android phone with Digital Wellbeing", "https://support.google.com/android/answer/9346420"]
      ]},
      related("guides/limit-screen-time-android", "guides/stop-doomscrolling")
    ]
  },

  {
    slug: "guides/stop-doomscrolling",
    card: "Practical ways to stop doomscrolling and opening apps on autopilot, at night and during the day.",
    searchTitle: "How to stop doomscrolling: a practical guide",
    description:
      "Practical ways to stop doomscrolling and opening apps on autopilot: notifications, your home screen, Bedtime mode, and deciding how long before you start.",
    updated: UPDATED, iso: ISO,
    hero: {
      heading: "How to stop doomscrolling.",
      sub: "Doomscrolling rarely starts as a decision. It starts as a reflex: an idle moment, a thumb, an app. Most of what helps is about putting a small pause back into that reflex."
    },
    body: [
      { t: "h2", v: "Notice when it starts" },
      { t: "p", v: "For a day or two, just notice the moments you reach for your phone. Waiting for the kettle, after a hard email, in bed. Patterns show up quickly, and once you know your usual triggers, the rest of this list gets easier." },
      { t: "h2", v: "Make the first tap slower" },
      { t: "ul", v: [
        "<strong>Move the apps off your home screen.</strong> Put them in a folder on the last page, or open them from search. A few extra seconds is often enough to notice what you are doing.",
        "<strong>Turn off their notifications.</strong> Long press a notification, or go to <strong>Settings › Notifications</strong>. Fewer pings means fewer invitations back in.",
        "<strong>Sign out of the app you scroll most.</strong> Typing a password is a real pause."
      ]},
      { t: "h2", v: "Doomscrolling at night" },
      { t: "ul", v: [
        "Set <strong>Bedtime mode</strong> in <strong>Settings › Digital Wellbeing</strong>. Greyscale and Do Not Disturb at a set time make late scrolling duller and quieter.",
        "Charge the phone outside the bedroom, or at least out of reach of the bed.",
        "Use the apps' own night settings: TikTok's sleep reminder and YouTube's bedtime reminder."
      ]},
      { t: "h2", v: "Doomscrolling in the morning" },
      { t: "p", v: "If the first thing you do is open a feed, give the phone one job first: an alarm in another room, or a podcast. Focus mode on a morning schedule can pause chosen apps until a set time." },
      { t: "h2", v: "Decide how long before you start" },
      { t: "p", v: "Most doomscrolling sessions have no planned end. Deciding a length up front, while you still feel clear, gives the session an end before it begins. You can do this with a kitchen timer. How Long Now does it at the exact moment you open the app:" },
      { t: "ul", v: HLN },
      { t: "p", v: "From the second week you can also turn on a short question: why are you opening this app? Boredom, stress, habit, work, connection, or your own reason. Seeing the same answer several times a day tends to make the pattern hard to ignore." },
      { t: "shot", src: S(7), alt: "Why are you opening this app? screen with reasons such as boredom, stress, habit, work and connection" },
      { t: "h2", v: "Be kind about it" },
      { t: "p", v: "A day where you scrolled too long isn't a failure; it is information. Lowering the number of automatic opens, a little at a time, is usually what lasts. If scrolling is tied to low mood or anxiety that doesn't lift, talking to someone you trust or a GP can help more than any app." },
      { t: "cta", medium: "guide_doomscrolling" },
      { t: "sources", v: [
        ["Google: Digital Wellbeing, Focus mode and Bedtime mode", "https://support.google.com/android/answer/9346420"],
        ["TikTok Help Centre: Sleep reminders", "https://support.tiktok.com/en/account-and-privacy/account-information/screen-time"],
        ["YouTube Help: Take a break reminder", "https://support.google.com/youtube/answer/9012523"]
      ]},
      related("guides/limit-instagram-time-android", "guides/limit-screen-time-android")
    ]
  }
];

module.exports = pages;
