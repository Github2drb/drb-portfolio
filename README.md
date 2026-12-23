# D. Ramesh Babu: portfolio website

A one-page portfolio built with Vite, React, TypeScript and Tailwind CSS, using the Elias editorial hero
(`src/components/ui/elias-author-hero.tsx`).

## Change the words

All the text lives in `src/content.ts`: intro, stats, experience, projects, skills, certifications, education,
awards, social links and contact. Lines marked `TODO` still need your input:

- `PORTRAIT`: your photo. Use a cut-out (transparent background, cropped at the waist, about 1072 x 1336 px),
  put it in `public/` (for example `public/portrait.webp`) and set
  `{ src: './portrait.webp', alt: 'D. Ramesh Babu', width: 1072, height: 1336 }`.
- `AWARDS`: add entries and the Awards section appears.
- `CONTACT`: email and phone appear only if you fill them in.

## Add certificate images

Upload images to the `certificates` folder (on GitHub: open the folder, **Add file > Upload files**, then
**Commit changes**). Then in Render open **drb-portfolio** and click **Manual Deploy > Deploy latest commit**; they appear in the Credentials section about a minute later. See `certificates/README.md`.

## Build it (Windows, macOS or Linux)

1. Install Node.js LTS from nodejs.org.
2. In this folder run `npm install` once, then `npm run dev` to see it at http://localhost:5173.
3. Run `npm run build`. The finished site is in the `dist` folder.
4. For a review copy that shows the "To add" boxes: `VITE_SHOW_PLACEHOLDERS=1 npm run build`
   (in Windows PowerShell: `$env:VITE_SHOW_PLACEHOLDERS=1; npm run build`).

## Hosting on Render

The site is a free Render static site built from this repository. After a change, rebuild it in Render with **Manual Deploy > Deploy latest commit**.

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

## Put it on any other host

Upload the contents of `dist` to the host's web root (for example `public_html`). The site uses relative paths,
so it also works from a sub-folder.
