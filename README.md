# Swiss Security Foundation

[Open the interactive portfolio](https://fuckpolitics.github.io/swiss-security-foundation/)

An independent interface study of Swiss Security Foundation. No affiliation with that organisation. All people pictured are synthetic and payment records are fictional. The portal control explains the scope of the prototype. There is no authentication, account service or contact form.

## One-minute tour

1. Drag the first 3D object. Switch scenes with the numbered buttons or arrow keys while the controls have focus.
2. Choose **Explore a case**. Follow a payment, compare the transfer amounts and match the debit to the credit.
3. Switch to German or light mode. Try the search shortcut **Ctrl/⌘ K**.

## Local development

Serve this directory with any static HTTP server. For example, run `python3 -m http.server 8080` and open [localhost](http://localhost:8080).


With Playwright and Chrome installed, run `node tests/flow.cjs` to verify the three investigation views and keyboard navigation in both languages. Pass a URL to check a deployed build.

Run `node tests/site.cjs` for desktop and touch navigation, profile, journal, search and dialog checks. Both browser tests accept an optional site URL.

## Architecture

- `scenes.js` projects procedural 3D geometry onto Canvas 2D and handles pointer input, visibility and reduced motion.
- `investigation.js` renders three views of one fictional transaction history.
- `content.js` holds the section index, fictional profiles and publication metadata.
- `app.js` handles local navigation, presentation, filtering and exports. Reading selections use browser storage when available.

The site uses no external runtime dependencies or analytics. Assets are hosted locally. See Credits in the footer for source links, image modifications and font licenses. City photography by kuhnmi under CC BY 2.0. Fictional portraits from Narkis. Manrope and Newsreader are distributed under SIL OFL 1.1. Publication titles and dates are reference metadata. The annotations are editorial summaries.
