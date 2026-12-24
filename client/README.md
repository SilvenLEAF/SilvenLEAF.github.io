# Client

This portfolio uses React, TypeScript, and Vite.

Use Node.js 22.12+, 24, or 26+ (including Node 22.17), then run:

```sh
npm ci
npm start
```

The development server runs at http://localhost:3000. Run `npm test` for the test suite and `npm run build` for a type-checked production build in `build/`. GitHub Pages deployment continues to use that directory. `npm run deploy` publishes it using gh-pages.

## Roadmap

The roadmap is in `src/data/roadmap.json`. Edit `accessCode` to set the password, and edit the chapters and milestones to make it your own. Each milestone supports `title`, `description`, `tag`, and `status`; statuses are `planned`, `in-progress`, `completed`, and `wish`.

To reveal My Dream, drag the star next to the landing logo onto the “Dream. Build. Repeat.” badge. With a keyboard, focus the star, press Enter, then press Enter on “Dream. Build. Repeat.”. The link disappears after five seconds or when selected. Open it and enter the access code from the JSON file.

This is a client-side gate for casual visitors, not security: the JSON and access code are public and can be inspected or bypassed. Do not use a password you use elsewhere or include confidential information.

Each milestone has an `id` and a `checklist` of groups, each with an `id`, `title`, and `items` containing `id`, `label`, and `done`. Keep IDs stable when editing labels so existing progress stays attached to the correct item. The JSON `done` value sets the initial state; changes made on the page are stored locally in that browser and take precedence. Progress does not sync between devices and can be lost if browser data is cleared.

The three future-skills cards are configured separately in `src/data/dreamskills.json`. Edit the section titles, icons, and skill lists there.

## Local performance diagnostics

In development, LCP, INP, and CLS appear in the browser console. To inspect those metrics in a production build without sending them to a service, add `?vitals` to the page URL (or `&vitals` if the URL already has a query string). Lighthouse can be used separately to establish mobile and desktop baselines.

The service worker caches an offline fallback for navigation failures; it does not cache the application for full offline use. After deployment, an existing browser tab may continue using the previous service worker until all tabs controlled by it are closed.
