// Static site generator for howlongnow.app.
// Reads src/content.js, writes dist/. Everything in dist/ is generated,
// edit src/content.js instead.

const fs = require("fs");
const path = require("path");
const { site, pages: contentPages } = require("./src/content.js");
// Developer blog (English only): index, posts and release notes. See src/blog.js.
const blogPages = fs.existsSync(path.join(__dirname, "src", "blog.js")) ? require("./src/blog.js") : [];
const enPages = contentPages.concat(blogPages);
// Blog posts, newest first (the index and the feed use this).
const POSTS = blogPages.filter((p) => p.blog).sort((a, b) => b.iso.localeCompare(a.iso));
// Translated pages (home and how it works) live in src/i18n/<lang>.js and are served under /<lang>/.
const LANGS = ["de", "es", "fr", "it", "pt-br", "nl", "pl"]
  .filter((l) => fs.existsSync(path.join(__dirname, "src", "i18n", `${l}.js`)))
  .map((l) => require(`./src/i18n/${l}.js`));
const EN_UI = {
  code: "en", hreflang: "en", name: "English", hl: "en",
  nav: { home: "Home", how: "How it works", about: "About" },
  foot: { get: "Get How Long Now on Google Play", privacy: "Privacy", terms: "Terms", del: "Delete your data", contact: "Contact",
          made: "Made by", indep: "is an independent app, not affiliated with Google.", updated: "Last updated" }
};
enPages.forEach((p) => { p.ui = EN_UI; p.path = p.slug; });
LANGS.forEach((L) => L.pages.forEach((p) => { p.ui = L.ui; p.path = p.slug ? `${L.ui.code}/${p.slug}` : L.ui.code; }));
const pages = enPages.concat(...LANGS.map((L) => L.pages));
const UIS = [EN_UI].concat(LANGS.map((L) => L.ui));

const OUT = path.join(__dirname, "dist");
const warnings = [];

const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (p) => site.url + (p.startsWith("/") ? p : "/" + p);
const pageUrl = (p) => (p ? `${site.url}/${p}/` : `${site.url}/`);
// Same page in every language that has it (matched by slug), for hreflang and the language links.
const versions = (page) => pages.filter((q) => q.slug === page.slug && (q.ui.code === "en" || LANGS.some((L) => L.ui === q.ui)));
// GitHub Pages serves /slug/index.html and 301-redirects /slug to /slug/, so every internal link,
// canonical and sitemap entry uses the trailing slash to avoid redirect hops for crawlers.
const SLUGS = pages.map((p) => p.path).filter(Boolean);
const slashLinks = (html) => html.replace(new RegExp(`href="/(${SLUGS.join("|")})"`, "g"), 'href="/$1/"');
const playLink = (medium, ui) => `${site.playUrl}${ui && ui.code !== "en" ? `&amp;hl=${ui.hl}` : ""}&amp;referrer=${encodeURIComponent(`utm_source=howlongnow.app&utm_medium=${medium}${ui && ui.code !== "en" ? "_" + ui.code : ""}`)}`;

function jsonLd(page) {
  const org = {
    "@type": "Organization",
    "@id": `${site.url}/#org`,
    name: site.name,
    url: `${site.url}/`,
    logo: abs(site.logo),
    description: site.description,
    founder: {
      "@type": "Person",
      name: site.author.name,
      jobTitle: site.author.role,
      sameAs: site.author.sameAs
    }
  };
  const web = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: `${site.name}: ${site.tagline}`,
    url: `${site.url}/`,
    publisher: { "@id": `${site.url}/#org` }
  };
  const graph = [org, web];
  if (!page.slug) {
    graph.push({
      "@type": "MobileApplication",
      "@id": `${site.url}/#app`,
      name: site.name,
      alternateName: `${site.name}: ${site.tagline}`,
      description: site.description,
      operatingSystem: "Android",
      applicationCategory: "HealthApplication",
      url: `${site.url}/`,
      downloadUrl: site.playUrl,
      installUrl: site.playUrl,
      image: abs(site.ogImage),
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      author: { "@id": `${site.url}/#org` },
      publisher: { "@id": `${site.url}/#org` }
    });
  }
  if (page.slug) {
    graph.push({
      "@type": page.blog ? "BlogPosting" : "Article",
      "@id": `${pageUrl(page.path)}#article`,
      ...(page.image ? { image: abs(page.image) } : {}),
      headline: page.searchTitle,
      description: page.description,
      url: pageUrl(page.path), inLanguage: page.ui.hreflang,
      ...(page.iso ? { datePublished: page.iso, dateModified: page.iso } : {}),
      author: { "@type": "Person", name: site.author.name, sameAs: site.author.sameAs },
      publisher: { "@id": `${site.url}/#org` }
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function renderBlocks(blocks) {
  return blocks.map((b) => {
    switch (b.t) {
      case "h2": return `<h2>${esc(b.v)}</h2>`;
      case "p": return `<p>${b.v}</p>`;
      case "ul": return `<ul>${b.v.map((li) => `<li>${li}</li>`).join("")}</ul>`;
      case "callout": return `<p class="callout">${b.v}</p>`;
      case "ol": return `<ol>${b.v.map((li) => `<li>${li}</li>`).join("")}</ol>`;
      case "cta": return `<p class="callout">How Long Now is free on Google Play, with no ads and no account.</p>\n      <p><a class="btn" href="${playLink(b.medium)}">Get How Long Now on Google Play</a></p>`;
      case "sources": return `<h2>Sources</h2><ul class="sources">${b.v.map(([t, u]) => `<li><a href="${u}" rel="nofollow noopener">${esc(t)}</a></li>`).join("")}</ul>`;
      case "related": case "guidelist": {
        const items = b.v.map((s) => enPages.find((p) => p.slug === s)).filter(Boolean);
        const list = `<ul class="guide-list">${items.map((p) => `<li><a href="/${p.slug}"><strong>${esc(p.hero.heading.replace(/\.$/, ""))}</strong></a><br>${esc(p.card || p.description)}</li>`).join("")}</ul>`;
        return b.t === "related" ? `<h2>More guides</h2>${list}<p><a href="/guides">All guides</a></p>` : list;
      }
      case "postlist":
        return `<ul class="post-list">${POSTS.map((p) => `<li><time datetime="${p.iso}">${esc(p.date)}</time><a href="/${p.slug}"><strong>${esc(p.hero.heading.replace(/\.$/, ""))}</strong></a><br>${esc(p.card || p.description)}</li>`).join("")}</ul>`;
      case "ba": {
        // Before and after pair: same screen, old look left, new look right.
        const fig = (i, label) => `<figure><img src="${i.src}" alt="${esc(i.alt)}" loading="lazy" width="720" height="1600"><figcaption>${label}</figcaption></figure>`;
        return `<div class="ba">${fig(b.before, b.beforeLabel || "Before (November 2026)")}${fig(b.after, b.afterLabel || "After (December 2026)")}</div>${b.note ? `<p class="ba-note">${esc(b.note)}</p>` : ""}`;
      }
      case "shot":
        return `<figure class="shot"><img src="${b.src}" alt="${esc(b.alt)}" loading="lazy" width="1080" height="1920"></figure>`;
      case "shots":
        return `<div class="shots">${b.items.map((i) =>
          `<figure><img src="${i.src}" alt="${esc(i.alt)}" loading="lazy" width="${i.w || 1080}" height="${i.h || 1920}"><figcaption>${esc(i.cap)}</figcaption></figure>`
        ).join("")}</div>`;
      case "author": {
        // Only render the photo if the file actually exists. A missing real photo
        // is better than a placeholder. Stock or generated author photos get sites flagged.
        const photoPath = path.join(__dirname, "static", site.author.photo);
        const img = fs.existsSync(photoPath)
          ? `<img src="${site.author.photo}" alt="${esc(site.author.name)}" width="120" height="120">`
          : "";
        if (!img) warnings.push(`author photo missing: static${site.author.photo}`);
        return `<div class="author-card">${img}<div><strong>${esc(site.author.name)}</strong><span>${esc(site.author.role)}</span></div></div>`;
      }
      default: return "";
    }
  }).join("\n      ");
}

const NAV = [
  ["/", "Home"],
  ["/how-it-works", "How it works"],
  ["/about", "About"]
];

function renderPage(page) {
  const title = page.searchTitle;
  if (title.length > 60) warnings.push(`TITLE ${title.length} chars (>60): ${title}`);
  if (page.description.length > 160) warnings.push(`DESC ${page.description.length} chars (>160): /${page.slug}`);

  // House style: no em or en dashes anywhere in the copy. Use full stops,
  // commas or colons instead. Checked at build time so it cannot drift back in.
  const { ui: _ui, ...copy } = page;
  const dash = JSON.stringify(copy).match(/[–—]/g);
  if (dash) warnings.push(`DASH ${dash.length} em/en dash(es) in /${page.path} copy`);

  const ui = page.ui;
  const base = ui.code === "en" ? "" : `/${ui.code}`;
  const navItems = [[`${base}/`, ui.nav.home, ""], [`${base}/how-it-works/`, ui.nav.how, "how-it-works"]]
    .concat(ui.code === "en" ? [["/guides/", "Guides", "guides"], ["/blog/", "Blog", "blog"]] : [], [["/about/", ui.nav.about, "about"]]);
  const nav = navItems.map(([href, label, slug]) =>
    `<a href="${href}"${(page.slug === slug || ((slug === "guides" || slug === "blog") && page.slug.startsWith(slug + "/"))) && (slug === "about" ? ui.code === "en" : true) ? ' aria-current="page"' : ""}>${esc(label)}</a>`
  ).join("");
  const vers = versions(page);
  const alternates = vers.length > 1
    ? vers.map((v) => `<link rel="alternate" hreflang="${v.ui.hreflang}" href="${pageUrl(v.path)}">`).join("\n") +
      `\n<link rel="alternate" hreflang="x-default" href="${pageUrl(page.slug)}">`
    : "";
  const langLinks = vers.length > 1
    ? `<p class="langs">${vers.map((v) => v.ui === ui ? `<strong>${esc(v.ui.name)}</strong>` : `<a href="/${v.path ? v.path + "/" : ""}" hreflang="${v.ui.hreflang}" lang="${v.ui.hreflang}">${esc(v.ui.name)}</a>`).join(" · ")}</p>`
    : "";

  return `<!doctype html>
<html lang="${ui.hreflang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${pageUrl(page.path)}">
${alternates}
<meta property="og:type" content="${page.blog ? "article" : "website"}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${pageUrl(page.path)}">
<meta property="og:image" content="${abs(page.image || site.ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="${site.logo.replace(".png", "-192.png")}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/style.css">
${page.slug === "blog" || page.blog ? `<link rel="alternate" type="application/atom+xml" title="${esc(site.name)} developer blog" href="/blog/feed.xml">` : ""}
<script type="application/ld+json">${jsonLd(page)}</script>
</head>
<body>
<header class="site-head">
  <a class="brand" href="${base}/"><img src="${site.logo.replace(".png", "-192.png")}" alt="" width="32" height="32"><span>${esc(site.name)}</span></a>
  <nav>${nav}</nav>
</header>
<main>
  <section class="hero">
    <h1>${esc(page.hero.heading)}</h1>
    ${page.hero.sub ? `<p class="lede">${page.hero.sub}</p>` : ""}
    ${page.hero.cta ? `<a class="btn" href="${playLink("hero", ui)}">${esc(page.hero.cta)}</a>` : ""}
    ${page.updated ? `<p class="updated">${ui.foot.updated} ${esc(page.updated)}</p>` : ""}
    ${page.blog ? `<p class="updated">${page.updatedNote ? "Last updated" : "Posted"} <time datetime="${page.iso}">${esc(page.date)}</time> · By ${esc(page.byline)}</p>` : ""}
  </section>
  <section class="prose">
      ${renderBlocks(page.body)}
  </section>
</main>
<footer class="site-foot">
  <p><a class="btn btn-sm" href="${playLink("footer", ui)}">${esc(ui.foot.get)}</a></p>
  <nav><a href="${base}/">${esc(ui.nav.home)}</a><a href="${base}/how-it-works/">${esc(ui.nav.how)}</a>${ui.code === "en" ? '<a href="/guides/">Guides</a><a href="/blog/">Blog</a>' : ""}<a href="/about/">${esc(ui.nav.about)}</a><a href="/privacy/">${esc(ui.foot.privacy)}</a><a href="/terms/">${esc(ui.foot.terms)}</a><a href="/delete-data/">${esc(ui.foot.del)}</a><a href="/contact/">${esc(ui.foot.contact)}</a></nav>
  ${langLinks}
  <p class="fine">${esc(ui.foot.made)} <a href="https://linktr.ee/titas_tales">${esc(site.author.name)}</a>. ${esc(site.name)} ${esc(ui.foot.indep)}</p>
</footer>
</body>
</html>
`;
}

// --- write ---
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const page of pages) {
  const dir = page.path ? path.join(OUT, page.path) : OUT;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), slashLinks(renderPage(page)));
}

// static assets
const staticDir = path.join(__dirname, "static");
if (fs.existsSync(staticDir)) fs.cpSync(staticDir, OUT, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${pageUrl(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.path ? "0.8" : "1.0"}</priority></url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(OUT, "robots.txt"),
`User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

// Atom feed for the blog, so updates can be followed in a reader.
if (POSTS.length) {
  const x = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  fs.writeFileSync(path.join(OUT, "blog", "feed.xml"),
`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${x(site.name)} developer blog</title>
  <link href="${site.url}/blog/"/>
  <link rel="self" href="${site.url}/blog/feed.xml"/>
  <id>${site.url}/blog/</id>
  <updated>${POSTS[0].iso}T12:00:00Z</updated>
  <author><name>${x(site.author.name)}</name></author>
${POSTS.map((p) => `  <entry>
    <title>${x(p.hero.heading.replace(/\.$/, ""))}</title>
    <link href="${pageUrl(p.slug)}"/>
    <id>${pageUrl(p.slug)}</id>
    <updated>${p.iso}T12:00:00Z</updated>
    <summary>${x(p.card || p.description)}</summary>
  </entry>`).join("\n")}
</feed>
`);
}

console.log(`Built ${pages.length} pages -> dist/`);
pages.forEach((p) => console.log(`  ${pageUrl(p.path)}  [title ${p.searchTitle.length}, desc ${p.description.length}]`));
if (warnings.length) { console.log("\nWARNINGS:"); warnings.forEach((w) => console.log("  ! " + w)); }
else console.log("\nAll titles <=60 and descriptions <=160.");
