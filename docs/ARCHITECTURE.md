# Frontend architecture

The public React entry point mounts the travel experience. The workspace loads its own entry point and styles. The UK campaign is a standalone landing page in public/uk-ppc. Vite serves the campaign in development and copies its assets into the production output.

The application composes the shared header, route content, footer and enquiry dialog. The homepage lives in pages/Home. Navigation data owns menu labels, hierarchy, canonical paths and legacy aliases. Each catalogue page in pages/catalog uses a directory path matching its public URL. The route registry discovers these pages with Vite. Page-specific copy lives in the corresponding data/catalog directory. The shared travel page template selects editorial sections, collection links and the itinerary planner from those data. Legal content has its own layout.

To add a destination, add the menu entry in src/data/siteNavigationData.js, create its page and content files following an adjacent route, and include verified local photography with attribution. Run the checks in the README. The production build renders React on the server at build time and writes a directory index for each route and an XML sitemap from the navigation tree.

Manrope and brand colour tokens live in src/styles/travel.css. Section-specific styles live alongside the relevant component. The itinerary planner uses a CSS Module. Instagram configuration belongs to the server process.
