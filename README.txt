PORTFOLIO: Mohamad Shazwan Haikal
Live site: https://eqal11.github.io/ShazwanHaikal_portfolio/

FILES
  index.html                    page structure, meta tags, JSON-LD
  portfolio-v20261128.css       all styling (single stylesheet)
  portfolio-app-v20261128.js    project and certificate data, cards, filters,
                                search, project dialog, image viewer
  portfolio-ui-v20261128.js     header, navigation, mobile menu, contact form
  favicon.svg, assets/og-image.jpg   browser icon and social preview image

The version suffix (v20261128) is there so browsers fetch fresh files after an
update. When you change the CSS or JS, rename the file with a new date and
update the matching <link> or <script> tag in index.html.

ADDING OR EDITING PROJECTS
  Open portfolio-app-v20261128.js. Projects live in three places:
    ENGINEERING_PROJECTS  Geospatial Engineering & Web GIS (featured, shown first)
    PROJECTS              academic projects, then AI-assisted studio projects
  Cards, filter counts, the status line and the stats section are all
  generated from this data, so counts never need editing by hand.
  The static list inside #projects-grid in index.html is only a fallback for
  visitors without JavaScript; keep its titles in step when you add a project.

IMAGES
  Originals:   assets/projects/<project>/...
  Thumbnails:  assets/thumbs/projects/<project>/<name>.webp (max 960 px)
  Cards and the project dialog load the thumbnail; the image viewer loads the
  original. After adding a new raster image, create its thumbnail, e.g. with
  Python + Pillow:
    from PIL import Image
    im = Image.open("assets/projects/x/y.png"); im.thumbnail((960, 960))
    im.save("assets/thumbs/projects/x/y.webp", "WEBP", quality=78)
  SVG covers (assets/projects/new-projects/*.svg) are used directly. A designed
  cover must keep the caption "Designed project cover, not a screenshot."

LOCAL PREVIEW
  python -m http.server   then open http://localhost:8000
