# Fleur & Form

A responsive, single-page website for a boutique floral studio. The design pairs warm neutrals, editorial typography, botanical details, and floral photography.

## Features

- Intro loader with falling petals, a heart-shaped frame, and an animated blush fill. Visitors can skip it, and reduced-motion preferences are respected.
- Responsive navigation and layouts for phone, tablet, and desktop screens.
- Collections, studio story, wedding films, image gallery, testimonials, and a page-turning portfolio.
- Inquiry form validation that opens WhatsApp with a prefilled message. The visitor reviews and sends the message in WhatsApp.
- Lazy-loaded imagery and deferred wedding-video posters to reduce initial loading work.
- Newsletter signup is a visual preview and is not connected to a mailing service.

## Technology

- HTML
- CSS
- Vanilla JavaScript

There is no build step or package installation. Fonts, photos, and videos are loaded from external services, so an internet connection is needed for those assets.

## Run locally

Open `index.html` in a browser, or start a local static server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project files

- `index.html` — page structure and content
- `styles.css` — styling, responsive layouts, and animations
- `app.js` — navigation, loader, inquiry form, testimonials, and media behavior
- `favicon.svg` — botanical browser-tab icon

## Deployment

Deploy the files in this folder to any static web host. Keep the project files together and retain their filenames.
