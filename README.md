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

Photos are stand-ins from Unsplash until the school's own are added. They do not show Nibras students, so keep captions general.

## Choosing a theme

The site is being tested in two colour themes, green and blue. Add `?theme=blue` or `?theme=green` to a link to open that one.

When one is chosen:

1. In `src/themes.css`, keep that theme's block under `:root` and delete the other.
2. Delete `src/components/ThemeButton.tsx` and its uses in `Header.tsx` and `Shell.tsx`.
3. Remove the `.theme-btn` rules from `src/styles.css`.
