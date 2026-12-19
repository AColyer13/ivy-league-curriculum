# The Ivy League Curriculum, Self-Taught

A static study site for the research wiki in `research/`. It presents the eight colleges, Core and Directed Studies syllabi, reading lists, syntheses, and the compiled wiki pages as a searchable reader.

The site is vanilla HTML, CSS, and JavaScript. A Node.js script with no packages parses the markdown, writes an allowlisted `_site/` directory, and checks that internal links resolve and that lab, log, and other internal files stay out of the published output.

## Build locally

```bash
node scripts/build.js
```

Serve `_site/` with any static file server. Hash routes such as `#/syllabi` and `#/page/literature-humanities` work on GitHub Pages.

## Live site

https://acolyer13.github.io/ivy-league-curriculum/

## Research

`research/` holds the wiki and method files. `research/AGENTS.md` is the schema. The brief is `research/research-brief.md`. The published site reads the wiki; it does not publish `research/lab/`, `research/raw/`, `research/program.md`, or `research/wiki/log.md`.
