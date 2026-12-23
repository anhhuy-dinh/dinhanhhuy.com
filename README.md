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
| `about.ts` | First screen, About, Research interests, Education, Experience (with teaching), Skills |
| `research.ts` | Selected research: one card that opens to a video and abstract (published work only), plus simple cards (unpublished work as broad topics only) |
| `updates.ts` | Latest updates, newest first (the first 5 show, the rest are under "Earlier updates") |
| `publications.ts` | Papers; `href` links the title to the paper; write authors as one initial + family name |
| `patents.ts` | Patents |
| `service.ts` | Reviewing and volunteering |
| `awards.ts` | Awards |

- **Colors (light and dark):** top of `src/app/globals.css`
- **Section order:** `src/app/page.tsx`, and the menu in `src/components/Nav.tsx`
- **CV:** replace `public/Huy_CV.pdf`
- **Portrait and logos:** `public/images/`

Old page addresses such as `/about` redirect to the matching section (`next.config.ts`).

## Going back to the previous design

The multi-page dark site is kept on the branch `backup/before-one-page`.
