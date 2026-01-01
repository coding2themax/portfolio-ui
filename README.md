# Resume UI

A small Node.js server that hosts my resume pages (static HTML) from the `public/www/` directory.

The resume versions live in `public/www/resume/` (e.g. Deloitte, State Farm, US Army) and are accessible under `/www/resume/` when the server is running.

## What’s in here

- Resume pages: `public/www/resume/*.html`
- Landing page: `public/www/resume/index.html`
- Local server entrypoint: `index.js`

## Prerequisites

- Node.js `>=16`
- pnpm `>=8` (recommended; the repo is pinned via `packageManager` in `package.json`)

## Run locally

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the server:

   ```bash
   pnpm dev
   ```

3. Open in your browser:

- Resume index: http://localhost:8000/www/resume/
- Example page: http://localhost:8000/www/resume/deloitte.html

> The server listens on port `8000` by default. You can override with `PORT=3000 pnpm dev`.

## Available scripts

- `pnpm dev` - start the local server
- `pnpm start` - start the local server (same as `dev`)

## Project structure

```
portfolio-ui/
├── index.js                 # Connect server + routes
├── serve.js                 # Static file serving middleware
├── prepare.js               # HTML rewriting/injection helpers
├── public/
│   └── www/
│       └── resume/
│           ├── index.html
│           ├── TheResume.html
│           ├── deloitte.html
│           ├── state-farm.html
│           ├── us-army.html
│           └── banner-health.html
└── package.json
```

## Notes

- Requests under `/www/` are served from `public/`.
- Some HTML is post-processed on the way out (see `index.js` + `prepare.js`).

## Acknowledgements

This project is based on the [CERN Line Mode Browser](https://gitlab.cern.ch/web-team-developers/line_mode) simulation by Brian LeRoux and Remy Sharp.
