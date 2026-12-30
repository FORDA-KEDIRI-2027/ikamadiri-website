# Contributing Guide — IKAMADIRI 2027

## Branching Workflow

We follow a structured three-tier branching model:

1. **`main`** — Production branch (auto-deploys to Vercel). Never commit directly to `main`.
2. **`develop`** — Integration / staging branch. All completed features merge here first for review.
3. **Feature branches (`feat/<feature-name>`, `fix/<issue-name>`)** — Always branch off `develop` for a single page, section, or fix.

### Example Workflow

```bash
# 1. Start from the latest develop branch
git checkout develop
git pull origin develop

# 2. Create a branch for one specific feature or page
git checkout -b feat/events-page

# 3. Make small, clear commits step by step
git add src/data/site.ts
git commit -m "data: add 2027 event schedule details"

git add src/app/acara/page.tsx
git commit -m "feat: create events timeline page"

# 4. Push your branch and open a Pull Request into `develop`
git push -u origin feat/events-page
```

## Commit Message Convention

- `feat:` New page, section, or user-facing feature
- `fix:` Bug fix or layout correction
- `data:` Content updates in `src/data/`
- `style:` Visual styling or Tailwind adjustments without logic changes
- `docs:` Documentation updates (`README.md`, `CONTRIBUTING.md`)
- `chore:` Config, dependencies, or tooling maintenance

## Before Opening a PR

Run these two checks locally and make sure both pass:

```bash
npm run lint
npm run build
```
