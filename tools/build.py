"""Static generator for the portfolio.

Reads data/portfolio.json (the single source of truth for projects and
certificates) and tools/malaysia-map.json, then writes:

  * the generated regions of index.html (between <!-- build:NAME --> markers)
  * one static page per project at projects/<id>/index.html
  * sitemap.xml
  * any missing WebP thumbnails under assets/thumbs/

Run from the repository root after editing the data:

    python tools/build.py

Requires Python 3.10+ and Pillow. Nothing runs at deploy time: the output is
plain HTML that GitHub Pages serves as is.
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
VERSION = "20261212b"
CSS = f"portfolio-v{VERSION}.css"
JS = f"portfolio-v{VERSION}.js"

data = json.loads((ROOT / "data/portfolio.json").read_text(encoding="utf-8"))
SITE = data["site"]
PROJECTS = data["projects"]
BY_ID = {p["id"]: p for p in PROJECTS}


# ---------------------------------------------------------------- helpers
def esc(s) -> str:
    return html.escape(str(s), quote=True)


def href(path: str, prefix: str = "") -> str:
    """Local asset path -> URL-encoded, HTML-escaped href."""
    return esc(prefix + quote(path, safe="/"))


def thumb_of(src: str) -> str:
    if src.endswith(".svg"):
        return src
    rel = src[len("assets/"):]
    t = "assets/thumbs/" + rel.rsplit(".", 1)[0] + ".webp"
    tp, sp = ROOT / t, ROOT / src
    if not tp.exists() and sp.exists():
        tp.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(sp).convert("RGB")
        im.thumbnail((960, 960), Image.LANCZOS)
        im.save(tp, "WEBP", quality=78, method=6)
        print("  thumb", t)
    return t


_sizes: dict[str, tuple[int, int]] = {}


def size_of(path: str) -> tuple[int, int]:
    if path not in _sizes:
        p = ROOT / path
        if path.endswith(".svg"):
            m = re.search(r'width="(\d+)"\s+height="(\d+)"', p.read_text(encoding="utf-8")[:400])
            _sizes[path] = (int(m.group(1)), int(m.group(2))) if m else (1200, 640)
        else:
            with Image.open(p) as im:
                _sizes[path] = im.size
    return _sizes[path]


def img(src: str, alt: str, prefix: str = "", cls: str = "", lazy: bool = True, sizes: str = "", srcset: str = "") -> str:
    w, h = size_of(src)
    attrs = [f'src="{href(src, prefix)}"', f'width="{w}"', f'height="{h}"', f'alt="{esc(alt)}"', 'decoding="async"']
    if lazy:
        attrs.append('loading="lazy"')
    if cls:
        attrs.append(f'class="{cls}"')
    if srcset:
        attrs.append(f'srcset="{srcset}"')
    if sizes:
        attrs.append(f'sizes="{sizes}"')
    return "<img " + " ".join(attrs) + ">"


def shown_gallery(p):
    return [g for g in p["gallery"] if not g.get("pending")]


def cover_of(p):
    return shown_gallery(p)[0]


def alt_for(p, g) -> str:
    kind = "Screenshot" if g.get("screenshot") else ("Designed cover" if g["src"].endswith(".svg") else "Figure")
    return f"{kind} from {p['title']}: {g['label']}"


def filters_for(p) -> list[str]:
    c, out = p["categories"], []
    if "web-gis" in c:
        out.append("web-gis")
    if "gis" in c or "spatial-analysis" in c:
        out.append("spatial")
    for k in ("remote-sensing", "environmental"):
        if k in c:
            out.append(k)
    out.append({"engineering": "development", "academic": "academic", "studio": "ai-assisted"}[p["collection"]])
    return out


def summary_of(p) -> str:
    return p.get("summary") or p["description"]


def tags_of(p) -> list[str]:
    return p.get("tags") or p["tools"][:4]


def first_sentence(text: str, limit: int = 158) -> str:
    s = re.split(r"(?<=[.!?])\s", text, 1)[0]
    if len(s) > limit:
        s = s[: limit - 1].rsplit(" ", 1)[0] + "…"
    return s


ICON = lambda name: f'<svg class="icon" aria-hidden="true"><use href="#i-{name}"></use></svg>'
NEW_TAB = '<span class="sr-only"> (opens in a new tab)</span>'


def link_buttons(p, prefix="", small=True) -> str:
    sm = " btn-sm" if small else ""
    out = []
    links = p.get("links", {})
    if "Go to Site" in links:
        out.append(f'<a class="btn btn-quiet{sm}" href="{esc(links["Go to Site"])}" target="_blank" rel="noopener">{ICON("external")}Live demo{NEW_TAB}</a>')
    if "View Code" in links:
        out.append(f'<a class="btn btn-quiet{sm}" href="{esc(links["View Code"])}" target="_blank" rel="noopener">{ICON("github")}GitHub{NEW_TAB}</a>')
    elif p.get("codeNote"):
        out.append(f'<span class="code-note">{esc(p["codeNote"])}</span>')
    return "".join(out)


# ---------------------------------------------------------------- index regions
def build_filters() -> str:
    out = []
    for f in data["filters"]:
        n = len(PROJECTS) if f["id"] == "all" else sum(f["id"] in filters_for(p) for p in PROJECTS)
        pressed = "true" if f["id"] == "all" else "false"
        out.append(f'<button class="chip-btn" type="button" data-filter="{f["id"]}" aria-pressed="{pressed}">{esc(f["label"])} <span class="count">{n}</span></button>')
    return "\n".join(out)


def card_size(p, idx_in_group: int) -> str:
    """Bento layout on the 4-column grid: one 2x2 feature, then a wide card,
    so each collection fills its rows without gaps."""
    if p["collection"] == "engineering":
        return {0: "card--feature", 1: "card--wide"}.get(idx_in_group, "")
    if p["id"] in ("lenggong", "wind-sarawak"):
        return "card--wide"
    if p["collection"] == "studio" and idx_in_group < 3:
        return "card--wide"
    return ""


def card_links(p) -> str:
    out = []
    links = p.get("links", {})
    if "Go to Site" in links:
        out.append(f'<a class="card-link" href="{esc(links["Go to Site"])}" target="_blank" rel="noopener">{ICON("external")}Live demo{NEW_TAB}</a>')
    if "View Code" in links:
        out.append(f'<a class="card-link" href="{esc(links["View Code"])}" target="_blank" rel="noopener">{ICON("github")}GitHub{NEW_TAB}</a>')
    elif p.get("codeNote"):
        out.append(f'<span class="code-note">{esc(p["codeNote"])}</span>')
    return "".join(out)


def build_card(p, idx: int) -> str:
    g = cover_of(p)
    t = thumb_of(g["src"])
    size = card_size(p, idx)
    contain = " card-media--contain" if not g.get("screenshot") else ""
    chips = "".join(f"<li>{esc(t_)}</li>" for t_ in tags_of(p))
    meta = [p.get("date") or p["year"]]
    if p.get("location"):
        meta.append(p["location"])
    subject = f'<p class="card-subject">Subject: {esc(p["subject"])}</p>' if p.get("subject") else ""
    sizes = "(min-width: 1100px) 50vw, (min-width: 700px) 50vw, 100vw" if size else "(min-width: 1100px) 25vw, (min-width: 700px) 50vw, 100vw"
    srcset = ""
    if size == "card--feature" and not g["src"].endswith(".svg"):
        # The feature card is full width on desktop: offer the original capture too.
        srcset = f"{href(t)} {size_of(t)[0]}w, {href(g['src'])} {size_of(g['src'])[0]}w"
        sizes = "(min-width: 1260px) 1200px, 100vw"
    return f"""<article class="card {size}" id="card-{p['id']}" data-filters="{' '.join(filters_for(p))}">
  <div class="card-media{contain}">
    <button class="card-media-btn" type="button" data-preview="{p['id']}" aria-label="Quick preview: {esc(p['title'])}">
      {img(t, alt_for(p, g), sizes=sizes, srcset=srcset)}
      <span class="card-hint" aria-hidden="true">{ICON('image')}Quick preview</span>
    </button>
    <p class="card-meta">{esc(' / '.join(meta))}</p>
  </div>
  <div class="card-body">
    <h4 class="card-title"><a href="projects/{p['id']}/">{esc(p['title'])}</a></h4>
    <p class="card-cat">{esc(p['categoryLabel'])}</p>
    {subject}
    <p class="card-desc">{esc(summary_of(p))}</p>
    <ul class="chips" aria-label="Technologies">{chips}</ul>
    <div class="card-actions">
      <div class="card-links">{card_links(p)}</div>
      <a class="card-go" href="projects/{p['id']}/">{ICON('arrow-right')}<span class="sr-only">View project: {esc(p['title'])}</span></a>
    </div>
  </div>
</article>"""


def build_projects() -> str:
    out = []
    for c in data["collections"]:
        items = [p for p in PROJECTS if p["collection"] == c["id"]]
        cards = "\n".join(build_card(p, i) for i, p in enumerate(items))
        out.append(f"""<section class="group" data-group="{c['id']}" aria-labelledby="group-{c['id']}">
  <div class="group-head">
    <h3 id="group-{c['id']}">{esc(c['title'])}</h3>
    <p>{esc(c['note'])}</p>
  </div>
  <div class="bento">
{cards}
  </div>
</section>""")
    return "\n".join(out)


def build_certs() -> str:
    out = []
    for c in data["certificates"]:
        kind = "PDF" if c["file"].endswith(".pdf") else "image"
        out.append(f"""<li class="cert">
  <a class="cert-link" href="{href(c['file'])}" target="_blank" rel="noopener">
    <span class="cert-thumb">{img(c['thumb'], '', sizes='(min-width: 900px) 33vw, 100vw')}</span>
    <span class="cert-body"><span class="cert-name">{esc(c['name'])}</span><span class="cert-year">{esc(c['year'])}, view certificate ({kind})</span></span>{NEW_TAB}
  </a>
</li>""")
    return "\n".join(out)


def build_map() -> str:
    m = json.loads((ROOT / "tools/malaysia-map.json").read_text(encoding="utf-8"))
    K, top = m["pxPerDegree"], m["latTop"]
    ML, MT, MR, MB = 34, 6, 6, 26
    W, H = m["width"] + ML + MR, m["height"] + MT + MB
    parts = [f'<svg class="map-svg" viewBox="0 0 {W:.1f} {H:.1f}" role="img" aria-labelledby="map-title map-desc" focusable="false">',
             '<title id="map-title">Map of Malaysia with project locations</title>',
             '<desc id="map-desc">Peninsular Malaysia and East Malaysia drawn side by side at the same scale, with the South China Sea between them shortened. Markers show where projects in this portfolio are located.</desc>',
             "<defs>"]
    for p in m["panels"]:
        parts.append(f'<clipPath id="clip-{p["id"]}"><rect x="{p["x"]}" y="0" width="{p["w"]}" height="{p["h"]}"/></clipPath>')
    parts.append("</defs>")
    parts.append(f'<g transform="translate({ML} {MT})">')
    for p in m["panels"]:
        x0, w, h = p["x"], p["w"], p["h"]
        grid = []
        lon = int(p["lon0"]) + 1
        while lon < p["lon1"]:
            gx = x0 + (lon - p["lon0"]) * K
            grid.append(f"M{gx:.1f} 0V{h:.1f}")
            lon += 1
        lat = int(top)
        while lat > m["latBottom"]:
            gy = (top - lat) * K
            if gy > 0:
                grid.append(f"M{x0:.1f} {gy:.1f}H{x0 + w:.1f}")
            lat -= 1
        parts.append(f'<g class="map-panel" data-panel="{p["id"]}" data-lon0="{p["lon0"]}" data-x="{x0}" data-w="{w}">')
        parts.append(f'<rect class="map-sea" x="{x0}" y="0" width="{w}" height="{h}"/>')
        parts.append(f'<g clip-path="url(#clip-{p["id"]})"><path class="map-grid" d="{"".join(grid)}"/>')
        parts.append(f'<path class="map-nb" d="{p["neighbours"]}"/><path class="map-my" pathLength="1" d="{p["malaysia"]}"/></g>')
        parts.append(f'<rect class="map-frame" x="{x0}" y="0" width="{w}" height="{h}"/>')
        parts.append(f'<text class="map-label" x="{x0 + 8}" y="16">{esc(p["label"])}</text>')
        # longitude ticks along the bottom
        lon = int(p["lon0"]) + 1
        while lon < p["lon1"]:
            if lon % 2 == 0:
                gx = x0 + (lon - p["lon0"]) * K
                parts.append(f'<text class="map-tick" x="{gx:.1f}" y="{h + 16:.1f}" text-anchor="middle">{lon}°E</text>')
            lon += 1
        parts.append("</g>")
    # latitude ticks on the left of the first panel
    lat = int(top)
    while lat > m["latBottom"]:
        if lat % 2 == 0 or lat == 1:
            gy = (top - lat) * K
            parts.append(f'<text class="map-tick" x="-6" y="{gy + 3.5:.1f}" text-anchor="end">{lat}°N</text>')
        lat -= 1
    gap_x = m["panels"][0]["x"] + m["panels"][0]["w"] + (m["panels"][1]["x"] - m["panels"][0]["x"] - m["panels"][0]["w"]) / 2
    parts.append(f'<path class="map-break" d="M{gap_x - 3:.1f} 0l6 8-6 8 6 8-6 8M{gap_x - 3:.1f} {m["height"] - 32:.1f}l6 8-6 8 6 8-6 8"/>')
    parts.append(f'<text class="map-gap" transform="translate({gap_x + 3.5:.1f} {m["height"] / 2:.1f}) rotate(-90)" text-anchor="middle">South China Sea, not to scale</text>')
    parts.append("</g></svg>")

    # Marker buttons, positioned in percentages of the SVG box.
    pins = []
    for pl in data["places"]:
        projs = [p for p in PROJECTS if p.get("place") == pl["id"]]
        if not projs:
            continue
        panel = next(p for p in m["panels"] if p["lon0"] <= pl["lon"] <= p["lon1"])
        x = ML + panel["x"] + (pl["lon"] - panel["lon0"]) * K
        y = MT + (top - pl["lat"]) * K
        n = len(projs)
        label = f'{pl["name"]}: {n} project{"s" if n > 1 else ""}'
        pins.append(f'<button class="pin" type="button" style="--x:{x / W * 100:.2f}%;--y:{y / H * 100:.2f}%" data-place="{pl["id"]}" aria-expanded="false" aria-controls="map-pop" aria-label="{esc(label)}"><span class="pin-dot" aria-hidden="true"></span><span class="pin-n" aria-hidden="true">{n}</span></button>')
    geo = json.dumps({"ml": ML, "mt": MT, "w": W, "h": H, "k": K, "top": top,
                      "panels": [{"x": p["x"], "w": p["w"], "h": p["h"], "lon0": p["lon0"]} for p in m["panels"]]},
                     separators=(",", ":"))
    return (f'<div class="map-canvas" style="aspect-ratio:{W:.1f}/{H:.1f}" data-geo=\'{geo}\'>\n' + "\n".join(parts) + "\n"
            + "\n".join(pins) + "\n</div>")


def build_data() -> str:
    places = {pl["id"]: pl["name"] for pl in data["places"]}
    rows = []
    for p in PROJECTS:
        g = cover_of(p)
        t = thumb_of(g["src"])
        w, h = size_of(t)
        rows.append({
            "id": p["id"], "title": p["title"], "cat": p["categoryLabel"],
            "meta": " / ".join(x for x in [p.get("date") or p["year"], p.get("location", "")] if x),
            "desc": p["description"], "tools": p["tools"], "links": p.get("links", {}),
            "codeNote": p.get("codeNote"), "img": t, "imgW": w, "imgH": h, "alt": alt_for(p, g),
            "imgNote": g["caption"], "place": p.get("place"), "shot": bool(g.get("screenshot")),
        })
    payload = {"projects": rows, "places": places}
    text = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<script type="application/json" id="portfolio-data">{text}</script>'


def build_feature_award() -> str:
    sc = data["showcases"][0]
    h = sc["hero"]
    return f"""<li class="award award--lead award--photo" data-reveal>
        <a class="award-photo" href="achievements/{sc['id']}/" tabindex="-1" aria-hidden="true">{img(thumb_of(h['src']), h['alt'], sizes='(min-width: 1000px) 40vw, 100vw')}</a>
        <div class="award-text">
          <p class="award-mark">1st</p>
          <h3>GeoStars 2025, First Place</h3>
          <p>Grab GeoStars Competition, with my team, Group 6. Field mapping with Avenza Maps, Overpass Turbo and OpenStreetMap.</p>
          <a class="btn btn-primary btn-sm" href="achievements/{sc['id']}/">See the GeoStars story</a>
        </div>
      </li>"""


def replace_region(src: str, name: str, content: str) -> str:
    pat = re.compile(rf"(<!-- build:{name} -->)(.*?)(<!-- /build:{name} -->)", re.S)
    if not pat.search(src):
        sys.exit(f"index.html is missing the build:{name} markers")
    return pat.sub(lambda m: m.group(1) + "\n" + content + "\n" + m.group(3), src, count=1)


# ---------------------------------------------------------------- project pages
SPRITE = (ROOT / "tools/partials/sprite.html").read_text(encoding="utf-8")


def theme_boot() -> str:
    return ("<script>(function(){try{var t=localStorage.getItem('theme');"
            "if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}"
            "document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}"
            "document.documentElement.classList.add('js');})();</script>")


def figure(p, g, prefix) -> str:
    if g.get("pending"):
        return f"""<figure class="shot shot--pending">
  <div class="shot-placeholder" role="img" aria-label="Screenshot not added yet: {esc(g['caption'])}">
    {ICON('image')}<span>Screenshot to be added</span>
  </div>
  <figcaption>{esc(g['caption'])}</figcaption>
</figure>"""
    t = thumb_of(g["src"])
    return f"""<figure class="shot">
  <a class="shot-link" href="{href(g['src'], prefix)}" data-lightbox data-caption="{esc(g['label'] + '. ' + g['caption'])}">{img(t, alt_for(p, g), prefix, sizes='(min-width: 900px) 50vw, 100vw')}<span class="sr-only"> (open full size image)</span></a>
  <figcaption><strong>{esc(g['label'])}.</strong> {esc(g['caption'])}</figcaption>
</figure>"""


def section(title: str, body: str, sid: str) -> str:
    return f'<section class="cs-section" aria-labelledby="{sid}"><h2 id="{sid}">{esc(title)}</h2>{body}</section>'


def ul(items) -> str:
    return '<ul class="cs-list">' + "".join(f"<li>{esc(i)}</li>" for i in items) + "</ul>"


def page(p, prev, nxt) -> str:
    prefix = "../../"
    url = f'{SITE["url"]}projects/{p["id"]}/'
    desc = first_sentence(summary_of(p))
    cover = cover_of(p)
    og = SITE["url"] + quote(cover["src"] if not cover["src"].endswith(".svg") else "assets/og-image.jpg", safe="/")
    meta_rows = [("Year", p.get("date") or p["year"])]
    if p.get("location"):
        meta_rows.append(("Location", p["location"]))
    meta_rows.append(("Category", p["categoryLabel"]))
    if p.get("subject"):
        meta_rows.append(("Subject", p["subject"]))
    meta = "".join(f"<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>" for k, v in meta_rows)

    secs = []
    if p.get("caseStudy"):
        for i, s in enumerate(p["caseStudy"]):
            body = "".join(f"<p>{esc(b)}</p>" for b in s.get("body", []))
            if s.get("items"):
                body += '<dl class="cs-items">' + "".join(f"<div><dt>{esc(a)}</dt><dd>{esc(b)}</dd></div>" for a, b in s["items"]) + "</dl>"
            secs.append(section(s["heading"], body, f"s-{i}"))
        secs.append(section("Role", f"<p>{esc(p['role'])}</p>", "s-role"))
    else:
        overview = f"<p>{esc(p['description'])}</p>"
        if p.get("dataNote"):
            overview += f'<p class="note">{ICON("info")}<span>{esc(p["dataNote"])}</span></p>'
        secs.append(section("Overview", overview, "s-overview"))
        secs.append(section("My role", f"<p>{esc(p['role'])}</p>", "s-role"))
        if p.get("methodology"):
            secs.append(section("Methods and workflow", ul(p["methodology"]), "s-method"))
        if p.get("outputs"):
            secs.append(section("Results and outputs", ul(p["outputs"]), "s-results"))
    if p.get("dataSources"):
        secs.append(section("Data sources", ul(p["dataSources"]), "s-data"))
    tools = '<ul class="chips chips--lg">' + "".join(f"<li>{esc(t)}</li>" for t in p["tools"]) + "</ul>"
    if p.get("keywords"):
        tools += '<h3 class="cs-sub">Keywords</h3><ul class="chips">' + "".join(f"<li>{esc(t)}</li>" for t in p["keywords"]) + "</ul>"
    secs.append(section("Tools and technologies", tools, "s-tools"))
    gal = p["gallery"][1:] if len(p["gallery"]) > 1 else []
    if gal:
        title = "Screenshots" if all(g.get("screenshot") or g.get("pending") for g in gal) else "Maps and figures"
        secs.append(section(title, '<div class="shots">' + "".join(figure(p, g, prefix) for g in gal) + "</div>", "s-gallery"))
    if p.get("learned"):
        secs.append(section("What I learned", f"<p>{esc(p['learned'])}</p>", "s-learned"))

    actions = link_buttons(p, prefix, small=False)
    lead = f'<p class="cs-lead">{esc(p["summary"])}</p>' if p.get("summary") else ""
    collection = next(c["title"] for c in data["collections"] if c["id"] == p["collection"])
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "CreativeWork", "name": p["title"], "description": desc, "url": url, "image": og,
             "dateCreated": p["year"], "keywords": ", ".join(p.get("keywords") or p["tools"]),
             "author": {"@type": "Person", "name": SITE["fullName"], "url": SITE["url"]}},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Portfolio", "item": SITE["url"]},
                {"@type": "ListItem", "position": 2, "name": "Projects", "item": SITE["url"] + "#projects"},
                {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]},
        ],
    }
    ld_text = json.dumps(ld, ensure_ascii=False, indent=1).replace("</", "<\\/")
    short = p["title"].split(":")[0].split("|")[0].strip()

    article = f"""  <article class="wrap cs">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{prefix}">Portfolio</a></li><li><a href="{prefix}#projects">Projects</a></li><li aria-current="page">{esc(short)}</li></ol></nav>
    <header class="cs-head">
      <p class="cs-collection">{esc(collection)}</p>
      <h1>{esc(p['title'])}</h1>
      {lead}
      <dl class="cs-meta">{meta}</dl>
      <div class="cs-actions">{actions}<a class="btn btn-quiet" href="{prefix}#projects">{ICON('arrow-left')}Back to projects</a></div>
    </header>
    <figure class="cs-hero">
      <a class="shot-link" href="{href(cover['src'], prefix)}" data-lightbox data-caption="{esc(cover['label'] + '. ' + cover['caption'])}">{img(thumb_of(cover['src']), alt_for(p, cover), prefix, lazy=False)}<span class="sr-only"> (open full size image)</span></a>
      <figcaption><strong>{esc(cover['label'])}.</strong> {esc(cover['caption'])}</figcaption>
    </figure>
    <div class="cs-body">
{chr(10).join(secs)}
    </div>
    <nav class="cs-pager" aria-label="More projects">
      <a href="{prefix}projects/{prev['id']}/"><span>Previous project</span>{esc(prev['title'])}</a>
      <a href="{prefix}projects/{nxt['id']}/"><span>Next project</span>{esc(nxt['title'])}</a>
    </nav>
  </article>"""
    return shell(prefix, f"{short} | Mohamad Shazwan Haikal, GIS portfolio", desc, url, og, ld_text,
                 f'<a class="nav-link" href="{prefix}#projects">All projects</a>', article)


def shell(prefix, title, desc, url, og, ld_text, nav_extra, article) -> str:
    """Head, navigation, footer and lightbox shared by every sub-page."""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="color-scheme" content="dark light">
<link rel="canonical" href="{esc(url)}">
<link rel="icon" href="{prefix}favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Mohamad Shazwan Haikal">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{esc(url)}">
<meta property="og:image" content="{esc(og)}">
<meta name="twitter:card" content="summary_large_image">
{theme_boot()}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap">
<link rel="stylesheet" href="{prefix}{CSS}">
<script type="application/ld+json">
{ld_text}
</script>
</head>
<body class="page-project">
<a class="skip-link" href="#main">Skip to content</a>
{SPRITE}
<header class="nav-shell">
  <nav class="nav" aria-label="Main">
    <a class="nav-brand" href="{prefix}#home">Shazwan Haikal</a>
    {nav_extra}
    <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme"><svg class="icon icon-sun" aria-hidden="true"><use href="#i-sun"></use></svg><svg class="icon icon-moon" aria-hidden="true"><use href="#i-moon"></use></svg></button>
  </nav>
</header>
<main id="main" tabindex="-1">
{article}
</main>
<footer class="site-footer"><div class="wrap"><p>© 2026 Mohamad Shazwan Haikal</p><p><a href="{prefix}#contact">Contact</a></p></div></footer>
<dialog class="lightbox" id="lightbox" aria-label="Image viewer">
  <button class="icon-btn lb-close" type="button" data-close aria-label="Close image viewer">{ICON('x')}</button>
  <figure><img id="lb-img" alt=""><figcaption id="lb-caption"></figcaption></figure>
</dialog>
<script src="{prefix}{JS}" defer></script>
</body>
</html>
"""


# ---------------------------------------------------------------- achievement showcases
def photo(g, prefix, cls="") -> str:
    t = thumb_of(g["src"])
    w, h = size_of(t)
    shape = "is-portrait" if h > w * 1.1 else ("is-landscape" if w > h * 1.1 else "is-square")
    return f"""<figure class="ph {shape} {cls}">
  <a class="shot-link" href="{href(g['src'], prefix)}" data-lightbox data-caption="{esc(g['label'] + '. ' + g['caption'])}">{img(t, g['alt'], prefix, sizes='(min-width: 900px) 50vw, 100vw')}<span class="sr-only"> (open full size image)</span></a>
  <figcaption><strong>{esc(g['label'])}.</strong> {esc(g['caption'])}</figcaption>
</figure>"""


def logo_tile(t, prefix) -> str:
    dark = " logo-tile--dark" if t.get("tile") == "dark" else ""
    return f'<span class="logo-tile{dark}"><img src="{href(t["logo"], prefix)}" alt="{esc(t["name"])} logo" height="28" loading="lazy" decoding="async"></span>'


def showcase_page(sc) -> str:
    prefix = "../../"
    url = f'{SITE["url"]}achievements/{sc["id"]}/'
    desc = first_sentence(sc["summary"])
    og = SITE["url"] + quote(sc["hero"]["src"], safe="/")
    meta = "".join(f"<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>" for k, v in sc["meta"])
    rec, fw = sc["recognition"], sc["fieldwork"]
    tools = "".join(f"""<li class="tool">{logo_tile(t, prefix)}<div><h3>{esc(t['name'])}</h3><p>{esc(t['text'])}</p></div></li>""" for t in fw["tools"])
    hero = sc["hero"]
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "name": sc["title"], "description": desc, "url": url, "image": og,
         "about": {"@type": "Event", "name": "GeoStars x UTM 2025", "endDate": "2025-06-17",
                   "organizer": {"@type": "Organization", "name": "Grab"}},
         "author": {"@type": "Person", "name": SITE["fullName"], "url": SITE["url"]}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Portfolio", "item": SITE["url"]},
            {"@type": "ListItem", "position": 2, "name": "Achievements", "item": SITE["url"] + "#achievements"},
            {"@type": "ListItem", "position": 3, "name": sc["title"], "item": url}]}]}
    ld_text = json.dumps(ld, ensure_ascii=False, indent=1).replace("</", "<\\/")
    post_btn = f'<a class="btn btn-primary" href="{esc(sc["post"])}" target="_blank" rel="noopener">{ICON("linkedin")}Read Grab\'s post on LinkedIn{NEW_TAB}</a>'
    article = f"""  <article class="wrap cs sc">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{prefix}">Portfolio</a></li><li><a href="{prefix}#achievements">Achievements</a></li><li aria-current="page">{esc(sc['short'])}</li></ol></nav>
    <header class="cs-head">
      <p class="cs-collection">Achievement</p>
      <h1>{esc(sc['title'])}</h1>
      <p class="cs-lead">{esc(sc['summary'])}</p>
      <dl class="cs-meta">{meta}</dl>
      <div class="cs-actions">{post_btn}<a class="btn btn-quiet" href="{prefix}#achievements">{ICON('arrow-left')}Back to achievements</a></div>
    </header>
    <figure class="cs-hero sc-hero">
      <a class="shot-link" href="{href(hero['src'], prefix)}" data-lightbox data-caption="{esc(hero['label'] + '. ' + hero['caption'])}">{img(hero['src'], hero['alt'], prefix, lazy=False)}<span class="sr-only"> (open full size image)</span></a>
      <figcaption><strong>{esc(hero['label'])}.</strong> {esc(hero['caption'])}</figcaption>
    </figure>
    <div class="cs-body">
      <section class="cs-section" aria-labelledby="s-rec"><h2 id="s-rec">Official recognition</h2>
        <div class="sc-rec">
          <div class="sc-rec-text">{''.join(f'<p>{esc(b)}</p>' for b in rec['body'])}
            <p class="sc-org"><span class="logo-tile">{f'<img src="{href(sc["organiser"]["logo"], prefix)}" alt="Grab logo" height="28" loading="lazy" decoding="async">'}</span><span>Programme organiser</span></p>
            {post_btn.replace('btn-primary', 'btn-quiet')}
          </div>
          {photo(rec | {'alt': rec['alt']}, prefix, 'sc-post')}
        </div>
      </section>
      <section class="cs-section" aria-labelledby="s-field"><h2 id="s-field">Fieldwork</h2>
        {''.join(f'<p>{esc(b)}</p>' for b in fw['body'])}
        <h3 class="cs-sub">Tools we used</h3>
        <ul class="tools">{tools}</ul>
        <div class="ph-grid">{''.join(photo(g, prefix) for g in fw['images'])}</div>
      </section>
      <section class="cs-section" aria-labelledby="s-exp"><h2 id="s-exp">Competition experience</h2>
        <div class="ph-grid">{''.join(photo(g, prefix) for g in sc['experience'])}</div>
      </section>
      <section class="cs-section" aria-labelledby="s-take"><h2 id="s-take">What I took away</h2><p>{esc(sc['takeaway'])}</p></section>
      <section class="cs-section sc-credits" aria-labelledby="s-credits"><h2 id="s-credits">Credits</h2><ul class="cs-list">{''.join(f'<li>{esc(c)}</li>' for c in sc['credits'])}</ul></section>
    </div>
  </article>"""
    return shell(prefix, f"{sc['title']} | Mohamad Shazwan Haikal", desc, url, og, ld_text,
                 f'<a class="nav-link" href="{prefix}#achievements">Achievements</a>', article)


# ---------------------------------------------------------------- main
def main():
    idx_path = ROOT / "index.html"
    src = idx_path.read_text(encoding="utf-8")
    src = replace_region(src, "map", build_map())
    src = replace_region(src, "filters", build_filters())
    src = replace_region(src, "projects", build_projects())
    src = replace_region(src, "certs", build_certs())
    src = replace_region(src, "data", build_data())
    src = replace_region(src, "feature-award", build_feature_award())
    src = replace_region(src, "sprite", SPRITE)
    src = re.sub(r"(<!-- build:count -->).*?(<!-- /build:count -->)", lambda m: f"{m.group(1)}{len(PROJECTS)}{m.group(2)}", src)
    idx_path.write_text(src, encoding="utf-8", newline="\n")
    print("index.html updated")

    order = [p for c in data["collections"] for p in PROJECTS if p["collection"] == c["id"]]
    for i, p in enumerate(order):
        out = ROOT / "projects" / p["id"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page(p, order[i - 1], order[(i + 1) % len(order)]), encoding="utf-8", newline="\n")
    print(f"{len(order)} project pages written")

    for sc in data.get("showcases", []):
        out = ROOT / "achievements" / sc["id"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(showcase_page(sc), encoding="utf-8", newline="\n")
        print("showcase page", sc["id"])

    urls = [SITE["url"]] + [f'{SITE["url"]}projects/{p["id"]}/' for p in order]
    urls += [f'{SITE["url"]}achievements/{sc["id"]}/' for sc in data.get("showcases", [])]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    sm += "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n"
    (ROOT / "sitemap.xml").write_text(sm, encoding="utf-8", newline="\n")
    print("sitemap.xml written")


if __name__ == "__main__":
    main()
