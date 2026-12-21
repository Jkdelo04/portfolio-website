# Repository rules

## Structure and code

The static site lives at the repository root. `index.html` loads `projects.js`, followed by `site.js`, and `style.css`. Keep paths relative so the site works under a GitHub Pages repository path. Keep project data in `projects.js` and interaction logic in `site.js`. Consult the [site guide](../../README.md) for assets and checks.

## Documentation

Keep guidance consistent with the implementation and link to the authoritative page for each topic. Check references when files are moved or renamed. Follow the file-creation question in [AGENTS.md](../../AGENTS.md).

## Visual styling and accessibility

`style.css` defines the current colors, layout, and responsive behavior. Preserve existing accessible labels and keyboard interactions; check navigation and dialogs at desktop and mobile widths when changing the UI.

## Workflow

Check dependencies before implementation and use installed skills where appropriate for planning, domain modeling, tests, debugging, and review. See the [tracker](../agents/issue-tracker.md) and [domain guide](../agents/domain.md). After all tickets for a spec are complete, verify them and ask the owner: “Are you ready to run a codebase architecture review?” If confirmed, invoke `improve-codebase-architecture` when available and present its report; otherwise keep the review pending.
