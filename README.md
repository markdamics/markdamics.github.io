# Mark Damics, personal website

Built with React, TypeScript and Vite. Runs on GitHub Pages at https://markdamics.github.io/

## Run it

```sh
npm ci
npm run dev      # local site with live reload
npm run build    # type check and production build into dist/
```

Pushing to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

## Change the content

| What | Where |
| --- | --- |
| All text in English | `src/i18n/en.ts` |
| All text in Hungarian | `src/i18n/hu.ts` |
| Links, contact form key, screenshots, code samples | `src/data/site.ts` |
| "Available now" badge on or off | `available` in `src/data/site.ts` |
| Menu order and page addresses | `src/data/routes.ts` |
| Photo, screenshots and CV | `public/` |

## Languages

The site opens in the visitor's browser language, or in English when there is no translation. The EN / HU
switch in the top bar and the `en` and `hu` commands change it, and the choice is remembered.

Change a text in both `en.ts` and `hu.ts`. `npm run build` fails when one of them misses a text. To add a
language, copy `en.ts`, translate it and register it in `src/i18n/index.tsx`.

## How it is organised

- `src/i18n`: the language files and the code that picks one
- `src/components/Shell.tsx`: top bar, left menu and command bar around every page
- `src/components/TabBar.tsx`: the menu at the bottom on phones and tablets
- `src/components/Window.tsx`: the terminal window card
- `src/components/CommandBar.tsx`: the commands
- `src/components/Intro.tsx`: the logo intro, shown on the first visit only
- `src/lib/stackScene.ts`: the animation on the home page
- `src/components/ds`, `src/styles/ds`: the design system

To see the intro again, run `localStorage.removeItem('intro-seen')` in the browser console and reload.
