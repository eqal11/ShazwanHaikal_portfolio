PORTFOLIO: Mohamad Shazwan Haikal
Live site: https://eqal11.github.io/ShazwanHaikal_portfolio/

A static site served by GitHub Pages straight from the main branch. There is
no build step on the server: every HTML file in the repository is the finished
page. A small Python script regenerates the repeated parts from one data file.

FILES
  index.html                  home page (hero map, about, skills, projects,
                              experience, achievements, certificates, contact)
  projects/<id>/index.html    one page per project            (generated)
  achievements/<id>/index.html  achievement showcase pages    (generated)
  sitemap.xml                                                  (generated)
  portfolio-v20261212b.css    all styling, dark and light themes
  portfolio-v20261212b.js     theme switch, navigation, filters, project
                              preview, map pins, copy email, image viewer
  data/portfolio.json         ALL project, certificate, map and showcase data
  tools/build.py              regenerates the pages from data/portfolio.json
  tools/partials/sprite.html  SVG icons
  tools/malaysia-map.json     hero map outlines (made by tools/make-map.py
                              from Natural Earth 1:50m, public domain)

The version suffix (v20261212b) makes browsers fetch fresh files after an
update. If you rename the CSS or JS, change VERSION at the top of
tools/build.py and the <link>/<script> tags in index.html.

EDITING CONTENT
  1. Edit data/portfolio.json (projects, certificates, map places, the
     GeoStars showcase under "showcases").
  2. Run, from the repository root:
         python tools/build.py
     This needs Python 3 with Pillow (pip install pillow). It rewrites the
     marked regions of index.html (between <!-- build:NAME --> comments),
     every project page, the showcase page and sitemap.xml, and creates any
     missing thumbnails.
  3. Commit and push. GitHub Pages publishes within a minute or two.
  Text outside the build markers in index.html (about, skills, experience,
  achievements, contact) is edited directly in index.html.

IMAGES
  Originals:   assets/projects/<project>/...  and  assets/achievements/...
  Thumbnails:  assets/thumbs/... (max 960 px WebP, created by build.py)
  Gallery items marked "screenshot": true are real captures. SVG covers keep
  the caption "Designed project cover, not a screenshot."

ADDING THE MALAYSIA TRANSIT LIVE SCREENSHOTS
  Four gallery items in data/portfolio.json are marked "pending": true. Save
  each image (WebP or PNG) at the path already given in its "src":
    assets/projects/malaysia-transit-live/journey-planner-mobile.webp
    assets/projects/malaysia-transit-live/station-timetable.webp
    assets/projects/malaysia-transit-live/3d-xray-city-core.webp
    assets/projects/malaysia-transit-live/dive-under-tunnel.webp
  then replace "pending": true with "screenshot": true and run build.py.

GEOSTARS SHOWCASE
  Data: "showcases" in data/portfolio.json. Photos are the team's own,
  stored in assets/achievements/grab-geostars-2025/. To add building
  front-view photos, save them there and add entries to
  showcases[0].fieldwork.images (src, label, caption, alt), then run build.py.
  Logos in assets/logos/ are third-party trademarks, credited on the page:
    grab.svg            Grab Holdings Inc., via Wikimedia Commons
    avenza-maps.svg     Blue Marble Geographics (bluemarblegeo.com)
    overpass-turbo.svg  overpass-turbo project, Martin Raifer, MIT License
    openstreetmap.svg   OpenStreetMap Foundation, via Wikimedia Commons,
                        CC BY-SA 3.0

LOCAL PREVIEW
  python -m http.server   then open http://localhost:8000
