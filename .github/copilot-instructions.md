# GitHub Copilot Instructions for Portfolio UI (Line Mode Browser)

This project is a Node.js server that simulates the original CERN Line Mode Browser to display resume pages. It serves static HTML files but transforms them on-the-fly to strip modern styling and inject a command-line interface.

## Architecture Overview

The application is built on `connect` and uses a custom middleware stack to serve and transform content.

### Core Components

- **Server Entry (`index.js`):** Sets up the `connect` app with middleware.

  - **Middleware Order:**
    1. Referrer Redirect (`/www/referer`)
    2. **Transforming File Server:** `serve("/www/", "public", inject)` - Serves HTML from `public/` mapped to `/www/` and applies the `inject` function.
    3. **Static Asset Server:** `serveStatic("public")` - Serves raw assets (CSS, JS, fonts) without transformation.
    4. **Proxy:** `proxy` middleware handles `/www/proxy` to fetch and "line-mode-ify" external URLs.
    5. **404 Handler:** Serves `public/Error404.html`.

- **Content Transformation (`prepare.js`):**

  - Uses `cheerio` to parse and manipulate HTML.
  - **Stripping:** Removes `style`, `iframe`, `img`, `video`, and `link[rel=stylesheet]`.
  - **Injection:** Adds `commandline.js`, `blocker.js`, and `keyboardSounds.js`.
  - **Formatting:** Appends `[End]` to the body and numbers all links (e.g., `[1]`, `[2]`) for keyboard navigation.
  - **Link Rewriting:** Rewrites `href` attributes to go through the `/www/proxy` endpoint if `location` is provided.

- **Custom File Server (`serve.js`):**

  - A wrapper around `fs` to serve files.
  - Accepts a `handler` callback (used for `inject`) to modify content before sending the response.
  - **Quirk:** Has a hardcoded check mapping `public/www/` to `public/www/index.html`.

- **Client-Side Logic (`public/js/commandline.js`):**
  - Simulates a terminal prompt in the browser.
  - Intercepts keyboard input to allow navigation by typing link numbers (e.g., typing "1" and Enter follows the first link).

## Developer Workflow

- **Start Server:** `pnpm dev` (runs `node .`).
- **Default Port:** 8000 (override with `PORT=3000 pnpm dev`).
- **Resume Files:** Located in `public/www/resume/`. These are standard HTML files that get transformed by the server.
- **Testing:** There are currently no automated tests. Manual verification involves checking the "line mode" rendering and link navigation.

## Coding Conventions & Patterns

- **"Inject" Pattern:** When serving HTML content that needs the line-mode treatment, always pass it through the `inject` function (defined in `index.js`), which calls `prepare.js`.
- **Cheerio for DOM:** Use `cheerio` for all server-side HTML manipulation.
- **Proxy Restrictions:** The proxy logic in `index.js` contains specific checks for `cern.ch` domains. Be aware of these if modifying the proxy behavior.
- **Hardcoded Paths:** Be cautious of hardcoded paths in `serve.js` and `prepare.js`.

## Key Directories

- `public/www/resume/`: Source HTML for resume pages.
- `public/css/`: Stylesheets (mostly `linemode.css` is relevant for the simulated look).
- `public/js/`: Client-side scripts for the terminal simulation.
