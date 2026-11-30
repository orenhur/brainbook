# Oren’s Brainbook

A Vite ePortfolio for Miami University’s CCA 220 AMAE course.

## Run locally

Use Node.js 22.12 or newer. From the repository root, run `npm ci` and `npm run dev`. For a production check, run `npm run build` and `npm run preview`.

## Add the original materials

Keep photos in `public/images/` and edit `src/content.js`. Image entries use the shape `{ src: '/images/example.jpg', alt: 'A description of the page' }`. Use high-resolution, correctly oriented exports with accessible descriptions. The reader preserves aspect ratio and uses the full image in the enlargement dialog.

- Add two to four physical Brainbook photographs to `overview`, and set `headshot` to the professional portrait.
- Fill the fifteen `submissions` entries in order. Each entry has `title`, `summary`, `goals`, and a `pages` array. Use goal keys `creative`, `critical`, `collaboration`, and `communication`. Review each photo before writing its metadata, and include each photographed page in order.
- Add project artifacts through a project’s optional `artifacts` array containing `{ href, label }` objects. Review contribution details and the draft learning-goal examples and closing reflection before submission.

The original green cover and the first five photographed spreads are in `src/brainbook-pages/`. Keep additional submission photographs, physical overview photos, and the professional headshot in `public/images/` and link them in `src/content.js`.

## Deploy and embed

1. Push the project to GitHub and import the repository into Vercel. Use the Vite preset, the repository root, and the supplied settings. Vercel builds the site into `dist`.
2. Open the deployed HTTPS URL and check the reader on desktop and mobile.
3. In Google Sites, open **Pages**, choose **Add**, then **Full page embed**. Enter the Vercel URL, insert it, and preview before publishing. An existing page can also use **Insert → Embed → By URL**.
4. Check the published Google Site with the intended viewer account. The embedded reader handles keyboard input after it receives focus.

The repository sets no iframe-blocking headers. Public Vercel hosting makes its direct URL accessible independently of Google Sites sharing restrictions and may not satisfy a program’s internal-access requirements. Verify the course’s access policy before uploading photos or publishing. If restricted access is required, use an institution-approved host and confirm its authentication works inside a Google Sites iframe.
