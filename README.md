# dinhanhhuy.com

Huy Dinh's one-page site. Next.js 15, TypeScript, Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Editing content

All text lives in `src/data/`:

| File | What it holds |
|---|---|
| `about.ts` | First screen, About, Education, Experience (with teaching), Skills |
| `research.ts` | Selected research; unpublished work as broad topics only, images only for published work |
| `updates.ts` | Latest updates, newest first (the first 4 show, the rest are under "Earlier updates") |
| `publications.ts` | Papers; `href` links the title to the paper; write authors as initials + family name |
| `patents.ts` | Patents |
| `service.ts` | Reviewing and volunteering |
| `awards.ts` | Awards |
| `projects.ts` | Kept for later, not shown on the site |

- **Colors (light and dark):** top of `src/app/globals.css`
- **Section order:** `src/app/page.tsx`, and the menu in `src/components/Nav.tsx`
- **CV:** replace `public/Huy_CV.pdf`
- **Portrait and logos:** `public/images/`

Old page addresses such as `/about` redirect to the matching section (`next.config.ts`).

## Going back to the previous design

The multi-page dark site is kept on the branch `backup/before-one-page`.
