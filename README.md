# IKAMADIRI 2027 × INI LHO ITS! 2027 Website

Official information portal for **IKAMADIRI 2027** (Ikatan Mahasiswa Kediri — Forum Daerah ITS untuk wilayah Kediri) in collaboration with **INI LHO ITS! 2027 (ILITS)**.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, TypeScript, `src/` directory)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** [Vercel](https://vercel.com/) (static-first pre-rendering, ready for dynamic APIs/CMS in 2028+)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & production build check**
   ```bash
   npm run lint
   npm run build
   ```

## Project Structure

```text
src/
├── app/                # Next.js App Router pages & global styles
│   ├── layout.tsx      # Root layout (Navbar + Footer shell)
│   ├── page.tsx        # Landing page (/)
│   ├── not-found.tsx   # Custom 404 page
│   └── globals.css     # Tailwind v4 theme tokens & base styles
├── components/         # Reusable UI & section components
│   ├── layout/         # Navbar, Footer
│   └── sections/       # Landing page sections
└── data/               # Structured content files (edit text/links here)
    └── site.ts         # Org info, navigation, events, ITS highlights, contacts
```

## Updating Content (For Staff)

Most copy, links, event schedules, and contact details live in `src/data/site.ts` so content updates do not require editing page layouts.

## Handoff Notes (2027 → 2028)

- This project uses standard Next.js App Router without `output: 'export'` so it deploys seamlessly on Vercel with `<Image />` optimization.
- When **IKAMADIRI 2028** needs dynamic features (e.g., registration forms, ranking search, or a CMS), you can add Route Handlers (`src/app/api/`) or Server Actions directly without rewriting the frontend.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the Git branching and pull request workflow.
