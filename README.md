# 387 Social: bilingual demo landing page

**English** · [Русский](README.ru.md) · [Español](README.es.md)

Demo landing page for **387 Social**, a fictional social media studio in Sarajevo, Bosnia and
Herzegovina. Built as a hand-written static site with no build step and no runtime dependencies.

- Live (Bosnian, default): <https://wnselin.github.io/smmAgency/>
- Live (English): <https://wnselin.github.io/smmAgency/en/>
- Repository: <https://github.com/wnselin/smmAgency>

![Preview of the Bosnian homepage](docs/preview.jpg)

## What this is

Two static pages with the same structure: Bosnian at `/index.html` (`lang="bs"`) and English at
`/en/index.html` (`lang="en"`). Both describe what the studio does, the three steps of its process,
a labelled illustrative monthly content plan with four typographic tiles, who it fits, three FAQ
items and how to get in touch.

The agency, its clients and its results are invented. Every contact detail is a placeholder:

- Email: `hello@387social.example` (reserved `.example` domain)
- Phone: `+387 33 000 000`
- Address: `Ulica fikcije 387, 71000 Sarajevo, Bosna i Hercegovina`
- Hours: `Pon–Pet, 09:00–17:00` / `Mon–Fri, 09:00–17:00 (CET)`

The footer of each page states this once in the page's own language. There is no contact form,
newsletter, analytics, cookie banner, tracking pixel or third-party embed. The only actions are
`mailto:` and `tel:` links.

## Features

- **Editorial design.** "Sarajevo poster meets newsroom ledger": ink, warm paper and one green
  sampled from the supplied logo, expanded grotesque headlines, a green middle line in the hero and
  one diagonal cut. Headings are literal section names; there is no decorative `01 / 02 / 03`
  numbering. Services, process phases and fit criteria are set as editorial blocks and prose rather
  than repeated lists.
- **Copy that carries information.** Every sentence states a fact, an instruction or a clear
  opinion. No sentence is repeated across sections, and no heading is a poetic pairing. The FAQ has
  three distinct questions, and the contact instructions match what the studio needs to hear.
- **One photo, one placement.** The licensed Shutter Speed photo is converted to ink-to-mint
  duotone and appears once, in the hero. The sample monthly plan uses four typographic tiles
  (carousel, post, reel, poll) and is labelled `Ilustrativni primjer` / `Illustrative example`, not
  a client result.
- **No external requests at runtime.** Fonts, styles, scripts and images are all served from this
  repository.
- **Self-hosted fonts.** Archivo Expanded and Archivo as subset WOFF2 files (65,752 bytes total),
  covering Bosnian Latin `č ć đ š ž` and their uppercase forms. The licence text ships in
  `assets/fonts/licenses/`.
- **Responsive and accessible.** Semantic landmarks, skip link, visible `:focus-visible` styles,
  native `<details>` for the FAQ and mobile menu, labels on the language switch, reduced-motion
  support, 44 px minimum touch targets and meaningful alt text. The page works without JavaScript;
  the small script only closes the open mobile menu on link click, Escape, outside click or resize.
- **SEO metadata.** Unique titles and descriptions, canonical URLs, `hreflang` for `bs`, `en` and
  `x-default`, Open Graph and Twitter cards with a 1200×630 cover, `sitemap.xml`, `robots.txt` and a
  web manifest. JSON-LD describes the fictional `ProfessionalService`, the `WebSite` and the
  visible `FAQPage`; it contains no ratings, reviews, prices or awards.

## Project structure

```text
.
├── index.html                 Bosnian homepage (root locale)
├── en/index.html              English homepage
├── 404.html                   Bilingual 404 page (production subpath links)
├── assets/
│   ├── css/styles.css         Single stylesheet, all design tokens
│   ├── js/main.js             Mobile menu enhancement (719 bytes)
│   ├── fonts/                 Subset WOFF2 files + licenses/ (OFL)
│   └── img/                   Logo mark, icons, duotone hero photo variants, OG cover
├── docs/preview.jpg           Screenshot used in this README
├── README.md, README.ru.md, README.es.md
├── robots.txt, sitemap.xml, site.webmanifest, .nojekyll
├── favicon.ico, favicon-32.png, apple-touch-icon.png
├── .gitignore                 Keeps local inputs and internal notes out of git
└── LICENSE                    MIT
```

Local working inputs and internal project notes are excluded by `.gitignore` and never published.
Only the derived files in `assets/img/` are committed.

## Run locally

No build step is needed. Serve the repository root and open the pages:

```sh
python3 -m http.server 8080
# http://localhost:8080/        Bosnian
# http://localhost:8080/en/     English
```

`404.html` uses absolute `/smmAgency/...` paths because GitHub Pages can serve it from any depth.
To preview it locally under the same subpath:

```sh
mkdir -p /tmp/site && ln -s "$PWD" /tmp/site/smmAgency
(cd /tmp/site && python3 -m http.server 8081)
# http://localhost:8081/smmAgency/404.html
```

## Assets and credits

- **Fonts:** Archivo by Omnibus-Type under the SIL Open Font License 1.1. The licence text is in
  `assets/fonts/licenses/`.
- **Photo:** "Shutter Speed", Pexels #15406294, used under the Pexels License. Converted to an
  ink-to-mint duotone and placed once in the hero.
- **Logo:** supplied by the project owner for this demo. The removal of its dark background keeps
  the white "387" and the green shape intact.
- **Brand:** "387 Social" is a fictional demo brand. Nothing on the site represents a real agency,
  client or result.

## License

Code is released under the MIT License, `Copyright (c) 2026 wnselin`. See [LICENSE](LICENSE).
Third-party fonts and the photo keep their own licences as listed above.
