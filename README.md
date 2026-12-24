# Columbus Telangana Association website

React + Vite + Tailwind CSS v4 + React Router + Framer Motion + Lucide.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Editing content
- `src/data/*.json`: events, goals, benefits, fees, leadership, sponsors, contact details
- `public/images/`: photos, posters, portraits and logos
- `src/lib/site.js`: menu links and shared text
- `src/lib/gallery.js`: gallery photos and categories

Events move from "Upcoming" to "Past" automatically, based on `isoDate` (Columbus time).

## Forms
There is no backend. The contact, subscribe and membership forms open the visitor's email app
with the message filled in. No data is stored and no payment is taken. Connect a form service
or API before launch if submissions should arrive automatically.

## Hosting
`vercel.json` sends all routes to `index.html`. Other hosts need the same rewrite.
