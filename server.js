import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const STATIC_DIR = path.join(__dirname, "lab.neofamily.ru");
const UPSTREAM = "https://lab.neofamily.ru";

// Collect valid published simulation slugs and subject slugs from the catalog at boot
const READY_SLUGS = new Set();
const BIO_SLUGS = new Set();
const CHEM_SLUGS = new Set();
const RUS_SLUGS = new Set();
try {
  const indexHtml = fs.readFileSync(path.join(STATIC_DIR, "index.html"), "utf8");
  for (const m of indexHtml.matchAll(/<a\b[^>]*class="[^"]*\bsim\b[^"]*"[^>]*>/g)) {
    const tag = m[0];
    if (!/\bdata-ready\b/.test(tag)) continue;
    const hm = /href="https:\/\/lab\.neofamily\.ru\/([^"\/]+)\/"/.exec(tag);
    if (!hm) continue;
    READY_SLUGS.add(hm[1]);
    if (/data-subject="bio"/.test(tag)) BIO_SLUGS.add(hm[1]);
    else if (/data-subject="chem"/.test(tag)) CHEM_SLUGS.add(hm[1]);
    else if (/data-subject="rus"/.test(tag)) RUS_SLUGS.add(hm[1]);
  }
} catch (err) {
  console.warn("Could not index READY_SLUGS:", err.message);
}

// Simple bounded in-memory cache for upstream simulation HTML and assets
const cache = new Map();
const MAX_CACHE = 400;
function cacheSet(key, value) {
  if (cache.size >= MAX_CACHE) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, value);
}

async function fetchUpstream(upstreamPath) {
  const cached = cache.get(upstreamPath);
  if (cached) return cached;

  const url = `${UPSTREAM}${upstreamPath}`;
  const resp = await fetch(url, {
    headers: {
      "User-Agent": "EduSAT-Academy/1.0",
      "Accept-Encoding": "identity"
    }
  });
  if (!resp.ok) return null;

  const contentType = resp.headers.get("content-type") || "application/octet-stream";
  const buf = Buffer.from(await resp.arrayBuffer());
  const entry = { contentType, buf };
  cacheSet(upstreamPath, entry);
  return entry;
}

const SIM_BRIDGE_HTML = `
<style data-theme-skip>
  .telegram-link, a[href*="t.me"], a[href*="vk.com"], a[href*="wikipedia.org"], lab-open-app, .lab-open-in { display: none !important; }
  .ed-sim-brand { display: inline-flex; align-items: center; gap: 6px; pointer-events: none; user-select: none; }
</style>
<script>
(function(){
  var CSS_HIDE = '.telegram-link, a[href*="t.me"], a[href*="vk.com"], a[href*="wikipedia.org"], lab-open-app, .lab-open-in { display: none !important; } .ed-sim-brand { pointer-events: none; user-select: none; }';
  function isInCatalogModal() {
    try {
      return !!(window.parent && window.parent !== window && window.parent.document && window.parent.document.getElementById('simModal'));
    } catch (e) {
      return false;
    }
  }
  function cleanDoc(doc) {
    if (!doc || !doc.documentElement) return;
    try {
      if (!doc.getElementById('ed-sim-clean-css')) {
        var st = doc.createElement('style');
        st.id = 'ed-sim-clean-css';
        st.setAttribute('data-theme-skip', '');
        st.textContent = CSS_HIDE;
        (doc.head || doc.documentElement).appendChild(st);
      }
      doc.querySelectorAll('.telegram-link, a[href*="t.me"], a[href*="vk.com"]').forEach(function(el) {
        el.remove();
      });
      doc.querySelectorAll('a.back').forEach(function(back) {
        var lang = 'ru';
        try { lang = (window.EDUSAT_SIM_LANG && window.EDUSAT_SIM_LANG.get()) || localStorage.getItem('edusat-lang') || 'ru'; } catch (e) {}
        back.removeAttribute('target');
        back.setAttribute('href', lang === 'uz' ? '/?lang=uz' : '/');
        if (back.textContent && /NeoFamily/i.test(back.textContent)) {
          back.textContent = back.textContent.replace(/Лаборатория\\s+NeoFamily|NeoFamily/gi, 'EduSAT Academy');
        }
        if (!back.__edHooked) {
          back.__edHooked = true;
          back.addEventListener('click', function(e) {
            var curLang = 'ru';
            try { curLang = (window.EDUSAT_SIM_LANG && window.EDUSAT_SIM_LANG.get()) || localStorage.getItem('edusat-lang') || 'ru'; } catch (err) {}
            var targetUrl = curLang === 'uz' ? '/?lang=uz' : '/';
            back.removeAttribute('target');
            back.setAttribute('href', targetUrl);
            if (isInCatalogModal()) {
              e.preventDefault();
              window.parent.postMessage({ type: 'edusat:close-sim' }, '*');
            } else {
              e.preventDefault();
              window.location.href = targetUrl;
            }
          });
        }
      });
      doc.querySelectorAll('a[href*="neofamily.ru"]').forEach(function(a) {
        a.removeAttribute('href');
        a.classList.add('ed-sim-brand');
      });
      doc.querySelectorAll('img').forEach(function(img) {
        var s = img.getAttribute('src') || '';
        if (s.indexOf('iVBORw0KGgoAAAANSUhEUgAAAZAAAABU') >= 0 || /neofamily\\.png/i.test(s) || /NeoFamily/i.test(img.alt || '')) {
          img.src = '/assets/edusat-sim-brand.svg';
          img.alt = 'EduSAT Academy';
        }
      });
    } catch (e) {}
  }
  function attachNested() {
    document.querySelectorAll('iframe').forEach(function(fr) {
      if (fr.__edWatched) return;
      fr.__edWatched = true;
      var run = function() {
        try {
          if (!fr.contentDocument) return;
          cleanDoc(fr.contentDocument);
          if (window.MutationObserver && !fr.contentDocument.__edMo) {
            var mo = new MutationObserver(function() { cleanDoc(fr.contentDocument); });
            fr.contentDocument.__edMo = mo;
            mo.observe(fr.contentDocument.documentElement, { childList: true, subtree: true });
            setTimeout(function() { mo.disconnect(); }, 4000);
          }
        } catch (e) {}
      };
      fr.addEventListener('load', run);
      run();
    });
  }
  cleanDoc(document);
  attachNested();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { cleanDoc(document); attachNested(); });
  }
  window.addEventListener('load', function() { cleanDoc(document); attachNested(); });
})();
</script>`;

function getSubjectLangScripts(slug) {
  const prefix = BIO_SLUGS.has(slug)
    ? "edusat-sim-lang-bio"
    : CHEM_SLUGS.has(slug)
      ? "edusat-sim-lang-chem"
      : RUS_SLUGS.has(slug)
        ? "edusat-sim-lang-rus"
        : "";
  if (!prefix) return "";
  try {
    const assetsDir = path.join(STATIC_DIR, "assets");
    return fs
      .readdirSync(assetsDir)
      .filter((f) => f.startsWith(prefix) && f.endsWith(".js"))
      .sort()
      .map((f) => `<script src="/assets/${f}"></script>`)
      .join("");
  } catch {
    return "";
  }
}

function transformSimulationHtml(rawHtml, slug) {
  let html = rawHtml;
  // Remove external Telegram links inside the simulation header
  html = html.replace(/<a\b[^>]*class="[^"]*\btelegram-link\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi, "");
  // Remove external neofamily brand anchor wrapper (keep brand box non-navigating & EduSAT branded)
  html = html.replace(
    /<a\b([^>]*?)href="https?:\/\/neofamily\.ru\/?"([^>]*)>([\s\S]*?)<\/a>/gi,
    (_m, pre, post, inner) => {
      const cleaned = inner
        .replace(/src="data:image\/png;base64,[^"]*"/gi, 'src="/assets/edusat-sim-brand.svg"')
        .replace(/src="neofamily\.png"/gi, 'src="/assets/edusat-sim-brand.svg"')
        .replace(/alt="NeoFamily"/gi, 'alt="EduSAT Academy"');
      return `<span class="brand ed-sim-brand">${cleaned}</span>`;
    }
  );
  // Rewrite base64 or relative NeoFamily brand images anywhere else in header
  html = html.replace(/src="data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAABU[^"]*"/gi, 'src="/assets/edusat-sim-brand.svg"');
  html = html.replace(/src="neofamily\.png"/gi, 'src="/assets/edusat-sim-brand.svg"');
  // Rewrite simulation subpaths vs bare root accurately BEFORE replacing brand name
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/(assets\/[^"<\s]*)/gi, "/$1");
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/([a-z0-9-]+(?:\/[^"<\s]*)?)/gi, "/sim/$1");
  html = html.replace(/href="https?:\/\/lab\.neofamily\.ru\/?"/gi, 'href="/"');
  html = html.replace(/https?:\/\/lab\.neofamily\.ru\/?/gi, "/");
  html = html.replace(/lab\.neofamily\.ru(?:\/[a-z0-9-]*)?/gi, "EduSAT Academy");
  html = html.replace(/Лаборатория\s+NeoFamily/gi, "EduSAT Academy");
  html = html.replace(/NeoFamily/gi, "EduSAT Academy");
  // Inject runtime bilingual engine synchronously right after theme.js (or <head>) before sim scripts execute
  const subjectBundle = getSubjectLangScripts(slug);
  const langScripts = `<script>window.__EDUSAT_SIM_SLUG=${JSON.stringify(slug)};</script><script src="/assets/edusat-sim-lang.js"></script>${subjectBundle}`;
  if (/<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>/i.test(html)) {
    html = html.replace(/(<script[^>]+src=["']\/assets\/theme\.js["'][^>]*>\s*<\/script>)/i, `$1\n${langScripts}`);
  } else if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/(<head[^>]*>)/i, `$1\n${langScripts}`);
  } else {
    html = `${langScripts}\n${html}`;
  }
  // Inject parent modal bridge & link cleanup just before </body>
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${SIM_BRIDGE_HTML}</body>`);
  } else {
    html += SIM_BRIDGE_HTML;
  }
  return html;
}

// Crisp SVG favicon fallback so /favicon.svg does not fall through to HTML
app.get("/favicon.svg", (_req, res) => {
  res.sendFile(path.join(STATIC_DIR, "assets", "edusat-sim-brand.svg"));
});

// Serve static files cleanly from lab.neofamily.ru/
app.use(express.static(STATIC_DIR, { fallthrough: true }));

// Fallback proxy for /assets/* files missing locally (e.g. /assets/dpr.js used by simulations)
app.get("/assets/{*assetPath}", async (req, res) => {
  const rawPath = req.path;
  if (rawPath.includes("..")) return res.status(400).end();
  try {
    const asset = await fetchUpstream(rawPath);
    if (!asset) return res.status(404).end();
    res.setHeader("Content-Type", asset.contentType);
    res.setHeader("Cache-Control", "public, max-age=3600");
    return res.send(asset.buf);
  } catch (err) {
    return res.status(502).end();
  }
});

// Missing local /previews/* should fail cleanly with 404 (so card SVG live previews activate immediately)
app.get("/previews/{*assetPath}", (_req, res) => {
  res.status(404).end();
});

// Same-origin Simulation Page route (redirect missing trailing slash so relative assets resolve)
app.get("/sim/:slug", async (req, res) => {
  const slug = req.params.slug;
  if (!/^[a-z0-9-]+$/i.test(slug)) return res.status(400).send("Invalid simulation slug");
  if (!req.path.endsWith("/")) {
    const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    return res.redirect(302, `/sim/${encodeURIComponent(slug)}/${qs}`);
  }
  try {
    const page = await fetchUpstream(`/${slug}/`);
    if (!page) return res.status(404).send("Simulation not found");
    const html = transformSimulationHtml(page.buf.toString("utf8"), slug);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    return res.send(html);
  } catch (err) {
    console.error("Simulation proxy error:", slug, err.message);
    return res.status(502).send("Could not load simulation");
  }
});

// Simulation-local assets (e.g. /sim/replication/engine.js)
app.get("/sim/:slug/{*assetPath}", async (req, res) => {
  const slug = req.params.slug;
  if (!/^[a-z0-9-]+$/i.test(slug)) return res.status(400).end();
  const tail = Array.isArray(req.params.assetPath) ? req.params.assetPath.join("/") : (req.params.assetPath || "");
  if (!tail || tail.includes("..")) return res.status(400).end();
  if (tail === "neofamily.png") {
    return res.sendFile(path.join(STATIC_DIR, "assets", "edusat-sim-brand.svg"));
  }
  try {
    const asset = await fetchUpstream(`/${slug}/${tail}`);
    if (!asset) return res.status(404).end();
    res.setHeader("Content-Type", asset.contentType);
    res.setHeader("Cache-Control", "public, max-age=3600");
    return res.send(asset.buf);
  } catch (err) {
    return res.status(502).end();
  }
});

// Redirect root-level known simulation paths (e.g. /centrifugation/) to /sim/:slug/
app.get("/:slug", (req, res, next) => {
  if (READY_SLUGS.has(req.params.slug)) {
    const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    return res.redirect(302, `/sim/${encodeURIComponent(req.params.slug)}/${qs}`);
  }
  return next();
});

// Fallback to main catalog
app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(STATIC_DIR, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${PORT} (${READY_SLUGS.size} ready simulations indexed)`);
  // Warm cache asynchronously for featured hero/top simulations so first click is instant
  Promise.allSettled(
    ["/assets/dpr.js", "/centrifugation/", "/osmosis/", "/atom-structure/", "/stress/", "/replication/"].map((p) => fetchUpstream(p))
  ).catch(() => {});
});
