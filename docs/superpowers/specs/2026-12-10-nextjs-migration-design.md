# Next.js Migration Design

## Intent

Turn the existing Apple-style Daily single-page site into a maintainable Next.js application while preserving its current presentation and demo experience. The current project is one self-contained `index.html` with inline CSS and a small browser script; it has no package manifest, runtime dependencies, backend, or deployment configuration.

## Goals

- Make the page a real Next.js App Router route.
- Preserve the current Chinese copy, visual treatment, responsive layout, and static demo values.
- Preserve browser-local date display, scroll reveal behavior, hover effects, reduced-motion support, and the readable fallback when backdrop blur is unavailable.
- Use TypeScript, npm, and native CSS without adding a styling framework or product dependencies.
- Provide standard Next.js development and production scripts.

## Non-goals and anti-goals

- Do not add data fetching, persistence, editable tasks, authentication, API routes, or backend services.
- Do not redesign the page or replace its demo content.
- Do not preserve the requirement to open the site by double-clicking `index.html`; the app will run through the Next.js development or production server.
- Do not add unnecessary runtime libraries.

## Constraints

- Use the App Router and a `src`-based project layout unless the existing repository structure makes that impossible.
- Use TypeScript and npm.
- Keep the existing page content and static demo data.
- Display the date using the browser's local timezone and keep its machine-readable date aligned with that local calendar date.
- The reveal effect must degrade to visible content when reduced motion is requested or `IntersectionObserver` is unavailable.
- Preserve responsive behavior down to narrow mobile widths and the existing blur fallback.

## Approaches

1. **Move the page into the App Router (selected):** convert the existing markup to a React page, place the CSS in the global stylesheet, and isolate date/reveal behavior in a small client component. This makes the page a normal Next.js route and keeps the app structure simple.
2. **Serve the original HTML from `public/`:** this retains the single file almost unchanged, but bypasses the App Router and leaves the page outside React. It does not meet the selected goal of a real Next.js page.
3. **Use the Pages Router:** valid for Next.js, but it conflicts with the user's selected App Router.

The user selected the App Router, TypeScript, npm, and native global CSS, and approved migrating the page into `app/page.tsx` rather than serving the original HTML unchanged.

## Implementation decisions

- Use a root layout for document metadata and global CSS.
- Keep mostly static content in a server-rendered route; place browser-only date formatting and reveal observation in a narrow client component or equivalent isolated client boundary.
- Use semantic HTML and preserve the existing labels, heading hierarchy, section names, and card content.
- Use the current page as the source of truth for design tokens, spacing, color, type scale, responsive breakpoint, and animation timing.
- Add the minimal npm scripts and Next.js/React/TypeScript configuration required to develop, build, and start the app.
- Remove the obsolete standalone `index.html` once its content has been migrated.

## Verification expectations

- A clean npm install succeeds from the committed lockfile.
- TypeScript checking and the production Next.js build succeed.
- The rendered route contains the current page sections and demo copy.
- Browser behavior uses the local date, reveals sections as they enter view, and leaves all content visible for reduced-motion or unsupported observer cases.
- The layout remains a two-column card grid on wide screens and a single-column layout on narrow screens.

## Remaining builder calls

- Choose exact Next.js and React versions compatible with the available Node runtime and generate a matching npm lockfile.
- Choose the smallest practical verification setup for the behavior above; no test framework currently exists.
- Decide the exact component/file split while keeping the browser-only behavior isolated from the static page.
