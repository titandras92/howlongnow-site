// Static site generator for howlongnow.app.
// Reads src/content.js, writes dist/. Everything in dist/ is generated,
// edit src/content.js instead.

const fs = require("fs");
const path = require("path");
const { site, pages } = require("./src/content.js");

const OUT = path.join(__dirname, "dist");
const warnings = [];

const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (p) => site.url + (p.startsWith("/") ? p : "/" + p);
const pageUrl = (slug) => (slug ? `${site.url}/${slug}/` : `${site.url}/`);
// GitHub Pages serves /slug/index.html and 301-redirects /slug to /slug/, so every internal link,
// canonical and sitemap entry uses the trailing slash to avoid redirect hops for crawlers.
const SLUGS = pages.map((p) => p.slug).filter(Boolean);
const slashLinks = (html) => html.replace(new RegExp(`href="/(${SLUGS.join("|")})"`, "g"), 'href="/$1/"');
const playLink = (medium) => `${site.playUrl}&amp;referrer=${encodeURIComponent(`utm_source=howlongnow.app&utm_medium=${medium}`)}`;

function jsonLd(page) {
  const org = {
    "@type": "Organization",
    "@id": `${site.url}/#org`,
    name: site.name,
    url: `${site.url}/`,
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
      image: `${site.url}/img/feature.jpg`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      author: { "@id": `${site.url}/#org` },
      publisher: { "@id": `${site.url}/#org` }
    });
  }
  if (page.slug) {
    graph.push({
      "@type": "Article",
      "@id": `${pageUrl(page.slug)}#article`,
      headline: page.searchTitle,
      description: page.description,
      url: pageUrl(page.slug),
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
      case "shot":
        return `<figure class="shot"><img src="${b.src}" alt="${esc(b.alt)}" loading="lazy" width="1080" height="1920"></figure>`;
      case "shots":
        return `<div class="shots">${b.items.map((i) =>
          `<figure><img src="${i.src}" alt="${esc(i.alt)}" loading="lazy" width="1080" height="1920"><figcaption>${esc(i.cap)}</figcaption></figure>`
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
  const dash = JSON.stringify(page).match(/[–—]/g);
  if (dash) warnings.push(`DASH ${dash.length} em/en dash(es) in /${page.slug} copy`);

  const nav = NAV.map(([href, label]) =>
    `<a href="${href}"${(href === "/" ? page.slug === "" : "/" + page.slug === href) ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${pageUrl(page.slug)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${pageUrl(page.slug)}">
<meta property="og:image" content="${abs(site.ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icon.png">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${jsonLd(page)}</script>
</head>
<body>
<header class="site-head">
  <a class="brand" href="/"><img src="/img/icon.png" alt="" width="32" height="32"><span>${esc(site.name)}</span></a>
  <nav>${nav}</nav>
</header>
<main>
  <section class="hero">
    <h1>${esc(page.hero.heading)}</h1>
    ${page.hero.sub ? `<p class="lede">${page.hero.sub}</p>` : ""}
    ${page.hero.cta ? `<a class="btn" href="${playLink("hero")}">${esc(page.hero.cta)}</a>` : ""}
    ${page.updated ? `<p class="updated">Last updated ${esc(page.updated)}</p>` : ""}
  </section>
  <section class="prose">
      ${renderBlocks(page.body)}
  </section>
</main>
<footer class="site-foot">
  <p><a class="btn btn-sm" href="${playLink("footer")}">Get How Long Now on Google Play</a></p>
  <nav><a href="/">Home</a><a href="/how-it-works">How it works</a><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/delete-data">Delete your data</a><a href="/contact">Contact</a></nav>
  <p class="fine">Made by <a href="https://linktr.ee/titas_tales">${esc(site.author.name)}</a>. ${esc(site.name)} is an independent app, not affiliated with Google.</p>
</footer>
</body>
</html>
`;
}

// --- write ---
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const page of pages) {
  const dir = page.slug ? path.join(OUT, page.slug) : OUT;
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
${pages.map((p) => `  <url><loc>${pageUrl(p.slug)}</loc><lastmod>${today}</lastmod><priority>${p.slug ? "0.8" : "1.0"}</priority></url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(OUT, "robots.txt"),
`User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

console.log(`Built ${pages.length} pages -> dist/`);
pages.forEach((p) => console.log(`  ${pageUrl(p.slug)}  [title ${p.searchTitle.length}, desc ${p.description.length}]`));
if (warnings.length) { console.log("\nWARNINGS:"); warnings.forEach((w) => console.log("  ! " + w)); }
else console.log("\nAll titles <=60 and descriptions <=160.");
