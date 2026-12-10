# Niyati Trivedi — Portfolio

A static site with no build step, deployed by Vercel. Every change merged into the `main` branch on GitHub goes live at https://niyatitrivedi.vercel.app automatically; every pull request gets its own Vercel preview link first.

## How the site fits together

| What | Where | Edit it when… |
|---|---|---|
| Home page | `index.html`, `css/`, `js/` | you change the home page itself |
| **Project list** | `js/projects.js` | you add, remove, reorder or retitle a project |
| Each case study | `casestudy/<name>/` | you change that project's content or design |
| Shared nav, closing note, previous/next links, footer | `casestudy/portfolio-bar.js` + `casestudy/portfolio-frame.css` | you want to change them on every case study at once |

- The home page **Selected Work** cards (`kind: 'featured'`) and **Short projects** strip (`kind: 'short'`) are built from `js/projects.js`.
- Every case study gets **Previous / Next case study** links built from the same list, in the same order.
- Each case study page is otherwise completely its own: edit it directly or replace it with a fresh Claude Design export. The shared parts are added on top by one script line, so they don't break.

## Adding a new project

1. Export the page from Claude Design and put the files in a new folder, `casestudy/<name>/`, with the page saved as `index.html`. Use a short lowercase name, e.g. `casestudy/acme/`.
2. Paste this line just before `</body>` in that `index.html`:
   ```html
   <script src="/casestudy/portfolio-bar.js"></script>
   ```
3. Add an entry for it in `js/projects.js` (copy an existing one and change the fields). Put the card image in `uploads/`.

That's it: the home card, the nav, and the previous/next links on the neighbouring pages all update themselves.

## Updating an existing project

- **Content or design of the page:** edit or re-export `casestudy/<name>/index.html`. If you replace it with a new export, check the script line from step 2 is still there before `</body>`.
- **Its title, summary or tile on the home page and in previous/next links:** edit its entry in `js/projects.js`.
- **The closing note on one page:** add `data-note="Your text"` to that page's script line.

## Notes

- Links use root paths (`/casestudy/...`), so the site must be served from the domain root (Vercel's default).
- `/casestudy/fis/` also has the clickable prototypes `landing.html`, `apis.html`, `reference.html`, `documentation.html` and `search-results.html`.
