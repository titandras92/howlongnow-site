// Privacy, terms and contact. Kept in their own file because they change on a
// different rhythm to the marketing pages, and because the privacy page must
// track what the app actually does, not what we would like it to do.
// Source of truth for the analytics list: app/.../utils/AnalyticsManager.kt and
// utils/RetentionSignals.kt in the app repo. Re-check both before every release.

module.exports = [
  {
    slug: "privacy",
    searchTitle: "How Long Now privacy policy",
    description:
      "What How Long Now keeps on your phone, what usage analytics it sends to Google Firebase, how to turn them off, and why each permission exists.",
    updated: "11 December 2026",
    hero: {
      heading: "Privacy policy",
      sub: "What stays on your phone, what gets sent to Google, and how to turn it off."
    },
    body: [
      { t: "callout", v: "Short version: your history stays on your phone. That means which apps you monitor, your sessions, the reasons you pick and anything you write. The app also sends usage analytics to Google Firebase so I can see how the app is used and where it goes wrong. Those include the name of a monitored app and how long a session lasted. You can turn them off in Settings. There is no account, no advertising ID, no ads, and nothing is sold to anyone." },

      { t: "h2", v: "Who is responsible" },
      { t: "p", v: "How Long Now is made by Andrea Bolognese, an independent developer. For anything on this page, write to <a href=\"mailto:titandras@gmail.com\">titandras@gmail.com</a>." },

      { t: "h2", v: "What stays on your phone" },
      { t: "p", v: "This is kept in the app&rsquo;s private storage on your device. It is not uploaded anywhere, because there is no How Long Now server to upload it to." },
      { t: "ul", v: [
        "The list of apps you choose to monitor.",
        "Your sessions: the length you picked, how long you actually used each app, and how many times you were paused each day.",
        "The reasons you pick on the question screen, any custom reasons you add, and anything you write in a reflection.",
        "Your settings: Soft or Hard Mode, break length, saved lengths per app, one timer for all apps, when your day starts, and whether the question is on.",
        "Your average daily use of the apps you monitor over the 30, 60 and 90 days before you started, read once from Android when you grant usage access, so the app can show you before and after."
      ]},
      { t: "p", v: "Uninstalling the app deletes all of it. There is no copy anywhere else." },

      { t: "h2", v: "What is sent to Google" },
      { t: "p", v: "How Long Now uses three Google Firebase services: Analytics, to understand how the app is used; Remote Config, to adjust settings without shipping an update; and Cloud Messaging, to send occasional notices such as a new version being available. Google acts as a data processor for these." },
      { t: "p", v: "While usage analytics are on, the app sends events with these details:" },
      { t: "ul", v: [
        "<strong>The display name of a monitored app</strong>, for example YouTube or Instagram, attached to session events. This does reveal which apps you have chosen to be deliberate about.",
        "<strong>Sessions.</strong> The length you picked, whether it was a quick check, how long the session actually ran, and how it ended: on time, ended early, or with more time added. When you write a reflection, only the fact that you wrote one is sent, never the text.",
        "<strong>What happens on each pause screen.</strong> Which choice you made, such as starting a session, closing the app or going home, which step you were on, and how many seconds the screen was open.",
        "<strong>A daily summary of the day before.</strong> Total minutes on your monitored apps as Android reports them and as the app counted them, how many pauses there were, and how many apps you monitor.",
        "<strong>Whether the app can do its job.</strong> Whether usage access, display over other apps and the accessibility service are on, whether the app is exempt from battery optimisation, whether notifications are allowed, and when monitoring stops working and starts again.",
        "<strong>Your setup and settings.</strong> Soft or Hard Mode, whether the question is on, whether you are in the timer only first week, how many days ago you installed, how many days you have used it, and rough ranges for how often the app has paused you.",
        "<strong>How you got around the app.</strong> Setup steps viewed, which permissions were granted or skipped, which buttons were tapped, and where you opened the app from, such as its icon, the widget or a notification.",
        "<strong>Prompts and replies.</strong> Whether a notice that your pauses have stopped was shown and fixed, whether a suggestion to share the app was shown, tapped or dismissed, your answer to the one time check-in question, and whether you tapped to rate, share or email. A note you send goes by email from your own mail app, not through analytics."
      ]},
      { t: "p", v: "Firebase also collects some things automatically: an app instance identifier, your device model, operating system and app version, country level location derived from your IP address, and standard events such as first open, app updates, uninstalls and screen views. Google&rsquo;s handling of that is covered by the <a href=\"https://firebase.google.com/support/privacy\">Firebase privacy documentation</a> and the <a href=\"https://policies.google.com/privacy\">Google privacy policy</a>." },

      { t: "h2", v: "How the analytics are used and kept" },
      { t: "p", v: "I use them to see whether the app works on different phones, where people get stuck, and whether it actually helps people spend less time in the apps they choose. They are not used for advertising and are not linked to your name or any account." },
      { t: "p", v: "Events are stored in Google Analytics and exported to Google BigQuery, stored in the EU, without advertising identifiers. I keep a backup of that export on my own computer so I can compare trends over months. That backup is not shared with anyone." },

      { t: "h2", v: "What is never collected" },
      { t: "ul", v: [
        "<strong>No advertising ID.</strong> The advertising ID and ad services permissions are explicitly removed from the app, so it cannot be used for ad tracking.",
        "<strong>Nothing you write.</strong> Custom reasons and reflections stay on your phone.",
        "<strong>No screen content, keystrokes or audio.</strong> See the accessibility section below.",
        "<strong>No account, name, email address or phone number.</strong> There is no sign up, so there is nothing to link any of this to you personally.",
        "<strong>No precise location.</strong>",
        "<strong>Nothing sold or shared with advertisers or data brokers.</strong> There are no ads in the app at all."
      ]},

      { t: "h2", v: "Permissions, and why each one exists" },
      { t: "ul", v: [
        "<strong>Usage access.</strong> To detect which app has come to the foreground, so the pause appears at the right moment, and to read how long you used your monitored apps.",
        "<strong>Display over other apps.</strong> To draw the pause screen and the thin session bar on top of the app you are using.",
        "<strong>Accessibility service.</strong> Required for Hard Mode, optional in Soft Mode. It detects when a monitored app opens, and in Hard Mode it closes the app when your session expires. In Soft Mode, if you turn it on, it does the detection instead of usage access.",
        "<strong>Foreground service.</strong> To keep monitoring running in Soft Mode when the accessibility service is off. This is the persistent notification you can see.",
        "<strong>Run at startup.</strong> To start monitoring again after your phone restarts.",
        "<strong>Notifications.</strong> For the daily and weekly summaries, a notice if your pauses have stopped working, a one time check-in question after you install, and occasional update notices."
      ]},

      { t: "h2", v: "About the accessibility service" },
      { t: "p", v: "Android shows a strong warning when you enable any accessibility service, and it is right to. Here is precisely what this one does: it reads foreground app change events, so it knows which app you have opened, and in Hard Mode it can close a monitored app when your time is up. It cannot read the content of your screen, see what you type, or record audio. It only acts on the apps you have chosen, in the mode you have chosen. It is required for Hard Mode. In Soft Mode it is optional: without it, the app uses usage access to notice when a monitored app opens." },

      { t: "h2", v: "Your choices" },
      { t: "ul", v: [
        "<strong>Turn analytics off.</strong> In the app, open Settings and set Usage analytics to Off. From then on nothing is sent to Firebase Analytics, and your stats keep working on your phone.",
        "<strong>Uninstall.</strong> This deletes everything on your phone and stops all collection.",
        "<strong>Ask me to delete it.</strong> See <a href=\"/delete-data\">Delete your data</a> for the steps, and for what is deleted and what is kept."
      ]},

      { t: "h2", v: "Children" },
      { t: "p", v: "How Long Now is not directed at children and does not knowingly collect anything from them beyond the anonymous analytics described above." },

      { t: "h2", v: "Changes" },
      { t: "p", v: "If what the app collects changes, this page changes with it. The date at the top is the last time it did." },

      { t: "h2", v: "Contact" },
      { t: "p", v: "Questions about any of this: <a href=\"mailto:titandras@gmail.com\">titandras@gmail.com</a>." }
    ]
  },

  {
    slug: "delete-data",
    searchTitle: "Delete your How Long Now data",
    description:
      "How to delete the data How Long Now keeps on your phone, how to ask for its analytics data to be deleted, and what is deleted or kept.",
    updated: "11 December 2026",
    hero: {
      heading: "Delete your data",
      sub: "How Long Now, by Andrea Bolognese. There is no account to close, so this is all it takes."
    },
    body: [
      { t: "h2", v: "1. Data on your phone" },
      { t: "p", v: "Your monitored apps, sessions, reasons, reflections and settings only exist on your phone. To delete all of it, do either of these:" },
      { t: "ul", v: [
        "Uninstall How Long Now.",
        "Or open Android Settings, then Apps, then How Long Now, then Storage, and tap Clear storage."
      ]},
      { t: "p", v: "Both delete everything straight away. There is no copy on any server." },

      { t: "h2", v: "2. Usage analytics sent to Google Firebase" },
      { t: "p", v: "To stop anything more being sent, open the app, go to Settings and set Usage analytics to Off, or uninstall the app." },
      { t: "p", v: "To ask for analytics that were already sent to be deleted:" },
      { t: "ul", v: [
        "Email <a href=\"mailto:titandras@gmail.com?subject=Delete%20my%20How%20Long%20Now%20data\">titandras@gmail.com</a> with the subject \"Delete my How Long Now data\".",
        "Include your phone model and roughly when you installed the app. Analytics are not linked to your name or email, so these details are how I look for your records.",
        "I will reply within 30 days to confirm what was found and deleted."
      ]},

      { t: "h2", v: "What is deleted and what is kept" },
      { t: "ul", v: [
        "<strong>Deleted:</strong> every analytics event and user property I can match to your app instance, from Google Analytics, from the BigQuery export, and from my own backup copy.",
        "<strong>Kept:</strong> totals that were already worked out across all users, such as how many people completed setup in a given week. These cannot be traced back to you.",
        "<strong>Nothing else is held:</strong> there is no account, name, email address or advertising ID to delete."
      ]},
      { t: "p", v: "More detail on what is collected is on the <a href=\"/privacy\">privacy page</a>." }
    ]
  },

  {
    slug: "terms",
    searchTitle: "How Long Now terms of use",
    description:
      "The plain-language terms for using How Long Now: what the app is, what it is not, and the limits of what it promises.",
    updated: "11 December 2026",
    hero: {
      heading: "Terms of use",
      sub: "Short, and in plain English."
    },
    body: [
      { t: "h2", v: "What this is" },
      { t: "p", v: "How Long Now is an Android app made by one person. It is free. There is no subscription, no account, and nothing to buy inside it." },

      { t: "h2", v: "What it does not promise" },
      { t: "p", v: "It is a tool for being more deliberate with your phone. It is not a medical device, not therapy, and not treatment for any condition. If your phone use is causing you real distress, please talk to someone qualified. An app is not a substitute for that." },
      { t: "p", v: "Hard Mode closes monitored apps when your session ends, but it relies on Android services that can be interrupted by the operating system, by battery optimisation, or by other apps. It is a commitment device, not a guarantee, and you should not depend on it as one." },

      { t: "h2", v: "Your data" },
      { t: "p", v: "Covered in full on the <a href=\"/privacy\">privacy page</a>. In short: your history stays on your device, usage analytics go to Google Firebase, and you can turn them off in Settings." },

      { t: "h2", v: "Liability" },
      { t: "p", v: "The app is provided as it is, without warranty. I am not liable for anything you miss, lose or forget while a monitored app is closed. You choose which apps to monitor and which mode to use, and you can change or remove them at any time." },

      { t: "h2", v: "Changes" },
      { t: "p", v: "These terms may change as the app changes. The date at the top shows when they last did." },

      { t: "h2", v: "Contact" },
      { t: "p", v: "<a href=\"mailto:titandras@gmail.com\">titandras@gmail.com</a>." }
    ]
  },

  {
    slug: "contact",
    searchTitle: "Contact How Long Now",
    description:
      "Get in touch about How Long Now: bug reports, feature suggestions, privacy questions, or anything the app did that you did not expect.",
    hero: {
      heading: "Get in touch.",
      sub: "One person reads these. That person is me."
    },
    body: [
      { t: "p", v: "Email: <a href=\"mailto:titandras@gmail.com\">titandras@gmail.com</a>" },

      { t: "h2", v: "Especially worth sending" },
      { t: "ul", v: [
        "<strong>Something broke.</strong> Tell me your phone model and Android version if you can. Monitoring behaves differently across manufacturers, and that detail usually explains it.",
        "<strong>The app did something you did not expect.</strong> These are the most useful messages I get.",
        "<strong>Privacy questions.</strong> Try the <a href=\"/privacy\">privacy page</a> first, then ask me anything it does not cover.",
        "<strong>An idea.</strong> No promises, but I read all of them."
      ]},

      { t: "h2", v: "Elsewhere" },
      { t: "p", v: "<a href=\"https://instagram.com/Titas_Tales\">Instagram</a> &middot; <a href=\"https://linktr.ee/titas_tales\">Linktree</a>" }
    ]
  }
];
