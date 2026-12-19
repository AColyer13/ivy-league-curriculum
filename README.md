# The Ivy League Curriculum, Self-Taught

What an Ivy League core curriculum actually requires, and how a reader might rebuild one from the lecture videos and course materials those colleges publish.

The app is a shell: a home page and a layout. It does not serve the research. Notes, sources, and the syllabus synthesis live in `research/`.

## Run locally

```bash
npm install
npm run dev
```

The app is Next.js (App Router) and TypeScript. To check that it builds:

```bash
npm run build
```

## Research

`research/` uses the same method as the sibling research repositories. `research/AGENTS.md` is the schema. `research/program.md` is `DRAFT` / `BLOCKED`. The lab scripts stay unconfigured and are not run. The brief is `research/research-brief.md`.
