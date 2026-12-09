# Howard M. Shore — Next.js site

## Development

```bash
npm install
npm run content:sync   # merge scraped JSON + overrides, migrate blog MDX
npm run dev
```

## Build

```bash
npm run build
npm start
```

Content sources:
- `data/scraped/` — WebDopplegang export
- `public/` — images and assets
- `content/overrides/` — gap-report YAML patches
- `content/blog/` — admin-ready MDX posts (generated + editable)