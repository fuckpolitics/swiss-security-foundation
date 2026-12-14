# Swiss Security Foundation

[Open the interactive portfolio](https://fuckpolitics.github.io/swiss-security-foundation/)

An independent interface study of Swiss Security Foundation. No affiliation with that organisation. All people pictured are synthetic and all ledger data is simulated. The portal control explains the scope of the prototype. There is no authentication, account service or contact form.

## One-minute tour

1. Drag the first 3D object. Switch scenes with the numbered buttons or arrow keys while the controls have focus.
2. Choose **Explore a case** and replay the timeline. Match a refund notice to a posted credit in the buyer’s account. Save the findings and a checklist.
3. Switch to German or light mode. Try the search shortcut **Ctrl/⌘ K**.

## Local development

Serve this directory with any static HTTP server. For example, run `python3 -m http.server 8080` and open [localhost](http://localhost:8080).

Run `node --test tests/ledger.test.cjs` with Node.js 20 or later. Tests cover reference linkage, booking status and amount reconciliation.

With Playwright and Chrome installed, run `node tests/flow.cjs` to verify the source records, credit selection, reset, keyboard input, export and replay in both languages. Pass a URL to check a deployed build.

## Architecture

- `scenes.js` projects procedural 3D geometry onto Canvas 2D and handles pointer input, visibility and reduced motion.
- `ledger.js` reconciles a simulated payment without reading or mutating the UI.
- `content.js` holds the section index, fictional profiles and publication metadata.
- `app.js` handles local navigation, presentation, filtering and exports. Reading selections use browser storage when available.

The site uses no external runtime dependencies or analytics. Assets are hosted locally. See Credits in the footer for source links, image modifications and font licenses. City photography by kuhnmi under CC BY 2.0. Fictional portraits from Narkis. Manrope and Newsreader are distributed under SIL OFL 1.1. Publication titles and dates are reference metadata. The annotations are editorial summaries.
