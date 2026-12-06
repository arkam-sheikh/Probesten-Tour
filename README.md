# ProBesten Tours

Use Node 22.12 or newer and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` for local development. Run `npm run lint`, `npm test` and `npm run build` to check the application. Use `npm run preview` to review the generated site.

Deploy the contents of `dist/` at the root of the website. Serve directory index files and configure the host's missing-page handler to serve `404.html` with status 404. The build emits HTML for catalogue pages, both policies, contact, home, aliases, the UK campaign and the workspace entry point. Keep the workspace behind any required hosting access controls. The robots directives control indexing only.

Enquiries open a review step followed by a WhatsApp handoff. The traveller sends the message in WhatsApp. There is no direct CRM submission endpoint configured. The optional Instagram integration requires server-side variables from `.env.example`. See [Instagram setup](INSTAGRAM.md) for hosting details.

See the [architecture](docs/ARCHITECTURE.md), [route inventory](docs/ROUTE-AUDIT.md) and [photography record](TRAVEL-PHOTOGRAPHY.md).

Run `npm run audit` after building to check generated routes and local asset links. To run the browser suite, install Chromium with `npx playwright install chromium` and run `npm run test:browser`. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Chrome installation.
