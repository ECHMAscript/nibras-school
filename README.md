# Nibras Al-Iman Private School

The school's new website, in English and Arabic. Built with React, TypeScript and Vite.

```bash
npm install
npm run dev
```

- `src/content.ts` holds all text (English and Arabic), links, photos and videos.
- `src/styles.css` holds the colours, patterns and layout.
- `src/components/` holds the page sections.

The gallery is a separate page, at `gallery/index.html`.

Photos currently load from the school's existing website. Copy them into this project before that site is switched off. Set `VITE_PHOTO_BASE` to load them from another place.
