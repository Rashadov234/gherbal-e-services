# Government e-services in Lebanon

A searchable directory of Lebanese government e-services, built with React and Vite.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer. Open this folder in VS Code, then open a terminal (Terminal > New Terminal) and run:

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173. The page refreshes as you save files.

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the site for development           |
| `npm run build`   | Builds the final site into `dist/`        |
| `npm run preview` | Shows the built site, to check it locally |

## Put it on Vercel

**From GitHub:** push this folder to a GitHub repository. On vercel.com choose Add New > Project and import it. Vercel detects Vite by itself, so keep the default settings and press Deploy.

**From the terminal:** run `npx vercel` in this folder and follow the questions. Then run `npx vercel --prod` to publish.

## Where things are

```
public/logos/            Administration logos
src/
  main.jsx               Starts the app
  App.jsx                Puts the page together
  config.js              Language (from the address) and chart year
  components/            One folder per part of the page, with its own CSS
    Hero/                Title and the four summary numbers
    SectionNav/          Shortcuts with round icons
    FilterPanel/         Search and filter
    AdministrationGrid/  Wall of logos
    MonthChart/          Services stacked by month
    ServiceList/         Sort menu, CSV export and the cards
    ServiceCard/         One card and its drop-down details
    SlideTransition/     Slides items into place when a list changes
    AnimatedNumber/      Counts up or down to a new number
    Icon/                Line icons
  hooks/
    useServiceFilters.js Filters, sort order and the resulting services
    useServiceCards.js   Which cards are open or highlighted
  utils/                 Search, filtering, sorting, counting, CSV (no React)
  data/                  Services, administrations and search synonyms
  i18n/                  Interface texts in English and Arabic
  styles/global.css      Colors, base styles and shared classes
```

## Common changes

**Add or edit a service:** edit `src/data/services.json`. The counts, chart and filters update by themselves.

```json
{
  "id": 33,
  "administrationIds": ["finance"],
  "name": { "en": "Service name", "ar": "اسم الخدمة" },
  "launchDate": "2026-12-30",
  "links": [{ "url": "https://example.gov.lb", "label": null }],
  "isLinkBroken": false,
  "accessChannels": null,
  "notes": { "en": "A note", "ar": "ملاحظة" },
  "sources": [{ "url": "https://example.com/news", "label": null }]
}
```

- `id` must be unique.
- `launchDate` is `YYYY-MM-DD`, or `null` when unknown.
- `label`, `accessChannels` and `notes` can be `null`.

**Add an administration:** put its logo in `public/logos/` and add it to `src/data/administrations.json`.

**Change a text:** edit `src/i18n/en.js` (and `ar.js`).

**Languages:** the page is in English at `/en/` and in Arabic at `/ar/` (right-to-left). Any other address goes to the browser's language. The link in the top bar switches between them. `vercel.json` serves both addresses on Vercel.

**Change the chart year:** edit `CHART_YEAR` in `src/config.js`.
