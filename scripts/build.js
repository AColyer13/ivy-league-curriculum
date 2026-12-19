#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const WIKI = path.join(RESEARCH, "wiki");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const PAGE_DIRS = [
  { dir: "syntheses", kind: "synthesis" },
  { dir: "concepts", kind: "concept" },
  { dir: "entities", kind: "entity" },
  { dir: "sources", kind: "source" },
];

const FORBIDDEN_SOURCE_NAMES = new Set([
  "log.md",
  "index.md",
  "program.md",
  "findings.tsv",
  "findings-log.md",
  "AGENTS.md",
  "CLAUDE.md",
  "prepare.py",
  "train.py",
  "results.tsv",
]);

const ALLOWED_OUTPUT = new Set([
  ".nojekyll",
  "index.html",
  "css/site.css",
  "js/app.js",
  "data/catalog.json",
  "favicon.svg",
]);

const LEAK_PATTERNS = [
  /(?:^|\/)lab(?:\/|$)/i,
  /(?:^|\/)raw(?:\/|$)/i,
  /(?:^|\/)log\.md$/i,
  /program\.md$/i,
  /findings/i,
  /AGENTS\.md$/i,
  /CLAUDE\.md$/i,
  /prepare\.py$/i,
  /train\.py$/i,
  /results\.tsv$/i,
  /\.md$/i,
];

const COLLEGES = [
  {
    id: "columbia",
    name: "Columbia College",
    short: "Columbia",
    synthesis: "columbia-shared-core",
    entity: "columbia-college",
    concept: "columbia-core-curriculum",
    blurb:
      "A shared Core with named seminars, point values, and a first-year sequence. Literature Humanities, Contemporary Civilization, the arts courses, Frontiers of Science, and University Writing.",
  },
  {
    id: "harvard",
    name: "Harvard College",
    short: "Harvard",
    synthesis: "harvard-college-curriculum",
    entity: "harvard-college",
    concept: "harvard-general-education",
    blurb:
      "Four General Education courses, divisional distribution, Quantitative Reasoning with Data, Expository Writing, language, and 128 credits.",
  },
  {
    id: "yale",
    name: "Yale College",
    short: "Yale",
    synthesis: "yale-distribution-and-directed-studies",
    entity: "yale-college",
    concept: "yale-distributional-requirements",
    blurb:
      "Distribution across humanities, sciences, and social sciences, plus optional Directed Studies: three year-long first-year courses with printed bookshelves.",
  },
  {
    id: "princeton",
    name: "Princeton University",
    short: "Princeton",
    synthesis: "five-college-requirements",
    entity: "princeton-university",
    concept: "princeton-general-education-requirement",
    blurb:
      "A writing seminar, language, and named distribution areas. No required course sits inside a distribution area.",
  },
  {
    id: "brown",
    name: "Brown University",
    short: "Brown",
    synthesis: "five-college-requirements",
    entity: "brown-university",
    concept: "brown-open-curriculum-concept",
    blurb:
      "The Open Curriculum: no general core, with degree obligations of credits, a concentration, writing, and residence.",
  },
  {
    id: "penn",
    name: "University of Pennsylvania",
    short: "Penn",
    synthesis: "five-college-requirements",
    entity: "penn-college",
    concept: "penn-college-general-education",
    blurb:
      "Foundational Approaches and seven Sectors of Knowledge, each filled by a separate letter-graded course.",
  },
  {
    id: "cornell",
    name: "Cornell University",
    short: "Cornell",
    synthesis: "five-college-requirements",
    entity: "cornell-university",
    concept: "cornell-arts-sciences-distribution",
    blurb:
      "Arts and Sciences: 120 credits, two writing seminars, language, and eight courses across ten distribution categories.",
  },
  {
    id: "dartmouth",
    name: "Dartmouth College",
    short: "Dartmouth",
    synthesis: "five-college-requirements",
    entity: "dartmouth-college",
    concept: "dartmouth-general-education",
    blurb:
      "Thirty-five courses, writing, a first-year seminar, language, world culture, and ten distributive courses.",
  },
];

const SYLLABI = [
  {
    id: "literature-humanities",
    title: "Literature Humanities",
    college: "columbia",
    discipline: "literature",
    level: "first-year",
    topic: "core",
    pages: [
      "literature-humanities",
      "columbia-literature-humanities-readings",
      "columbia-lit-hum-texts-1937",
    ],
    summary:
      "Columbia HUMA CC1001–CC1002. First-year seminar, four points a term, with the College readings page and the 1937–present title table.",
  },
  {
    id: "contemporary-civilization",
    title: "Contemporary Civilization",
    college: "columbia",
    discipline: "philosophy",
    level: "second-year",
    topic: "core",
    pages: [
      "contemporary-civilization",
      "columbia-cc-readings",
      "bulletin-contemporary-civilization-2026-2027",
    ],
    summary:
      "Columbia COCI CC1101–CC1102. Political and moral philosophy from Plato through contemporary debates, with the current author sentence and title table.",
  },
  {
    id: "art-humanities",
    title: "Art Humanities",
    college: "columbia",
    discipline: "arts",
    level: "through-junior-year",
    topic: "core",
    pages: [
      "art-humanities",
      "columbia-art-humanities-class",
      "core100-art-humanities",
      "bulletin-art-humanities-2026-2027",
    ],
    summary:
      "Columbia HUMA UN1121. Masterpieces of Western art from the Parthenon onward, with class-page units and the contested name strings.",
  },
  {
    id: "music-humanities",
    title: "Music Humanities",
    college: "columbia",
    discipline: "music",
    level: "through-junior-year",
    topic: "core",
    pages: [
      "music-humanities",
      "columbia-music-humanities-class",
      "core100-music-humanities",
      "bulletin-music-humanities-2026-2027",
    ],
    summary:
      "Columbia HUMA UN1123. Listening from the Middle Ages to the present. The class page names people; the Centennial syllabus names works.",
  },
  {
    id: "frontiers-of-science",
    title: "Frontiers of Science",
    college: "columbia",
    discipline: "science",
    level: "first-year",
    topic: "core",
    pages: ["frontiers-of-science", "columbia-frontiers-class", "columbia-bulletin-2026-2027"],
    summary:
      "Columbia SCNC CC1000, with discussion SCNC CC1100. First-year science, sample topics, and the contested grading mode of the discussion section.",
  },
  {
    id: "university-writing",
    title: "University Writing",
    college: "columbia",
    discipline: "writing",
    level: "first-year",
    topic: "core",
    pages: ["university-writing", "columbia-university-writing-class"],
    summary:
      "Columbia ENGL CC1010. First-year writing, sections capped at 16, no named book. Whether it counts inside the Core is contested.",
  },
  {
    id: "directed-studies-literature",
    title: "Directed Studies: Literature",
    college: "yale",
    discipline: "literature",
    level: "first-year",
    topic: "directed-studies",
    pages: [
      "directed-studies",
      "directed-studies-literature-syllabus",
      "directed-studies-week-syllabi",
    ],
    summary:
      "Yale DRST 0001–0002. Fall 2024 and Spring 2025 bookshelves, plus the week-by-week syllabus editions.",
  },
  {
    id: "directed-studies-philosophy",
    title: "Directed Studies: Philosophy",
    college: "yale",
    discipline: "philosophy",
    level: "first-year",
    topic: "directed-studies",
    pages: [
      "directed-studies",
      "directed-studies-philosophy-syllabus",
      "directed-studies-week-syllabi",
    ],
    summary:
      "Yale DRST 0003–0004. Ancient through modern philosophy, with bookshelf titles and the opened PDF edition lines.",
  },
  {
    id: "directed-studies-hpt",
    title: "Directed Studies: Historical and Political Thought",
    college: "yale",
    discipline: "history",
    level: "first-year",
    topic: "directed-studies",
    pages: ["directed-studies", "directed-studies-hpt-syllabus", "directed-studies-week-syllabi"],
    summary:
      "Yale DRST 0005–0006. Herodotus, Thucydides, political thought, and the Fall 2024 / Spring 2025 bookshelves.",
  },
  {
    id: "harvard-general-education",
    title: "Harvard General Education",
    college: "harvard",
    discipline: "general",
    level: "distribution",
    topic: "gen-ed",
    pages: [
      "harvard-general-education",
      "harvard-college-curriculum",
      "harvard-handbook-2026-2027",
    ],
    summary:
      "Four courses, one in each General Education category. The handbook names categories, and it does not name a shared reading list.",
  },
  {
    id: "cs50x-2026",
    title: "CS50x 2026",
    college: "harvard",
    discipline: "science",
    level: "free",
    topic: "free-courses",
    pages: ["cs50x-2026", "cs50x-2026-syllabus"],
    summary:
      "Harvard's free eleven-week introduction to computer science. Ten problem sets, a final project, and no required books.",
  },
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rimraf(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) rimraf(full);
    else fs.unlinkSync(full);
  }
  fs.rmdirSync(dir);
}

function walkFiles(dir, acc) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function isWikiSlug(value) {
  return /^[a-z][a-z0-9-]*$/.test(value);
}

function stripMarkdown(text) {
  return String(text)
    .replace(/\[\[([a-z][a-z0-9-]*)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderInline(text, pageSlugs) {
  const codes = [];
  let out = String(text).replace(/`([^`]+)`/g, function (_, code) {
    codes.push(code);
    return "\u0000CODE" + (codes.length - 1) + "\u0000";
  });

  out = escapeHtml(out);

  out = out.replace(/\[\[([a-z][a-z0-9-]*)\]\]/g, function (full, slug) {
    if (pageSlugs.has(slug)) {
      return (
        '<a class="wiki-link" href="#/page/' +
        slug +
        '">' +
        escapeHtml(humanizeSlug(slug, pageSlugs)) +
        "</a>"
      );
    }
    return full;
  });

  out = out.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, function (_, label, href) {
    return (
      '<a href="' +
      href +
      '" rel="noopener noreferrer" target="_blank">' +
      label +
      "</a>"
    );
  });

  out = out.replace(/(^|[\s(])((https?:\/\/)[^\s<]+)/g, function (_, lead, url) {
    const clean = url.replace(/[),.;:]+$/, "");
    const trail = url.slice(clean.length);
    return (
      lead +
      '<a href="' +
      clean +
      '" rel="noopener noreferrer" target="_blank">' +
      clean +
      "</a>" +
      trail
    );
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

  out = out.replace(/\u0000CODE(\d+)\u0000/g, function (_, index) {
    return "<code>" + escapeHtml(codes[Number(index)]) + "</code>";
  });

  return out;
}

const TITLE_BY_SLUG = new Map();

function humanizeSlug(slug, pageSlugs) {
  if (TITLE_BY_SLUG.has(slug)) return TITLE_BY_SLUG.get(slug);
  if (pageSlugs && !pageSlugs.has(slug)) return slug;
  return slug
    .split("-")
    .map(function (part) {
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

function parseMeta(markdown) {
  const meta = {};
  const lines = markdown.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^- ([A-Za-z][A-Za-z0-9 /'-]*):\s*(.*)$/);
    if (!match) {
      if (i > 0 && lines[i].trim() === "") continue;
      if (i > 2 && !lines[i].startsWith("- ")) break;
      continue;
    }
    meta[match[1].trim().toLowerCase()] = match[2].trim();
  }
  return meta;
}

function splitBody(markdown) {
  const lines = markdown.split(/\r?\n/);
  let i = 0;
  if (lines[0] && lines[0].startsWith("# ")) i = 1;
  while (i < lines.length && lines[i].trim() === "") i += 1;
  while (i < lines.length && (/^- /.test(lines[i]) || lines[i].trim() === "")) {
    if (lines[i].trim() === "") {
      const next = lines[i + 1] || "";
      if (!next.startsWith("- ")) break;
    }
    i += 1;
  }
  while (i < lines.length && lines[i].trim() === "") i += 1;
  return lines.slice(i).join("\n");
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|")) row = row.slice(0, -1);
  return row.split("|").map(function (cell) {
    return cell.trim();
  });
}

function renderMarkdown(markdown, pageSlugs) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let i = 0;

  function flushParagraph(buf) {
    if (!buf.length) return;
    html.push("<p>" + renderInline(buf.join(" "), pageSlugs) + "</p>");
    buf.length = 0;
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(stripMarkdown(text)) || "section";
      html.push(
        "<h" +
          level +
          ' id="' +
          id +
          '">' +
          renderInline(text, pageSlugs) +
          "</h" +
          level +
          ">"
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      html.push('<div class="table-wrap"><table><thead><tr>');
      headers.forEach(function (cell) {
        html.push("<th>" + renderInline(cell, pageSlugs) + "</th>");
      });
      html.push("</tr></thead><tbody>");
      rows.forEach(function (row) {
        html.push("<tr>");
        headers.forEach(function (_, index) {
          html.push("<td>" + renderInline(row[index] || "", pageSlugs) + "</td>");
        });
        html.push("</tr>");
      });
      html.push("</tbody></table></div>");
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      html.push("<ul>");
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        html.push(
          "<li>" + renderInline(lines[i].trim().replace(/^[-*]\s+/, ""), pageSlugs) + "</li>"
        );
        i += 1;
      }
      html.push("</ul>");
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      html.push("<ol>");
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        html.push(
          "<li>" + renderInline(lines[i].trim().replace(/^\d+\.\s+/, ""), pageSlugs) + "</li>"
        );
        i += 1;
      }
      html.push("</ol>");
      continue;
    }

    const para = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith("#") ||
        next.startsWith("|") ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      para.push(next);
      i += 1;
    }
    flushParagraph(para);
  }

  return html.join("\n");
}

function extractWikiLinks(markdown) {
  const links = [];
  const re = /\[\[([a-z][a-z0-9-]*)\]\]/g;
  let match;
  while ((match = re.exec(markdown))) {
    links.push(match[1]);
  }
  return links;
}

function parseIndexSummaries(indexText) {
  const summaries = {};
  const re = /\[\[([a-z][a-z0-9-]*)\]\]\s+[—-]\s+(.+)$/gm;
  let match;
  while ((match = re.exec(indexText))) {
    summaries[match[1]] = stripMarkdown(match[2]);
  }
  return summaries;
}

function inferCollege(page) {
  const hay = (page.slug + " " + page.title + " " + page.summary).toLowerCase();
  if (/\bcolumbia\b|lit hum|literature humanities|contemporary civilization|art humanities|music humanities|frontiers of science|university writing/.test(hay)) {
    return "columbia";
  }
  if (/\bharvard\b|harvardx|cs50/.test(hay)) return "harvard";
  if (/\byale\b|directed studies|open yale|oyc-/.test(hay) || page.slug.indexOf("oyc-") === 0) {
    return "yale";
  }
  if (/\bprinceton\b/.test(hay)) return "princeton";
  if (/\bbrown\b/.test(hay)) return "brown";
  if (/\bpenn\b|pennsylvania/.test(hay)) return "penn";
  if (/\bcornell\b/.test(hay)) return "cornell";
  if (/\bdartmouth\b/.test(hay)) return "dartmouth";
  return "shared";
}

function inferDiscipline(page) {
  const hay = (page.slug + " " + page.title + " " + page.summary + " " + page.text.slice(0, 400)).toLowerCase();
  if (/music|mozart|beethoven|handel|figaro|orfeo|musi /.test(hay)) return "music";
  if (/art humanities|parthenon|architecture|warhol|raphael|amiens/.test(hay)) return "arts";
  if (/literature|iliad|odyssey|dante|milton|homer|sappho|aeneid|novel|poetry/.test(hay)) return "literature";
  if (/philosophy|plato|aristotle|kant|ethics|phaedo|republic/.test(hay)) return "philosophy";
  if (/history|herodotus|thucydides|livy|tacitus|civil war|peloponnesian/.test(hay)) return "history";
  if (/political|hobbes|locke|rousseau|machiavelli|federalist|tocqueville/.test(hay)) return "political-thought";
  if (/science|physics|chem|cs50|frontiers of science|biology|astronomy/.test(hay)) return "science";
  if (/writing|expository/.test(hay)) return "writing";
  if (/quantitative|qrd/.test(hay)) return "quantitative";
  if (/bible|gospel|testament|qur|augustine|religion/.test(hay)) return "religion";
  if (/classic|greek|roman/.test(hay)) return "classics";
  return "general";
}

function inferLevel(page) {
  const hay = (page.slug + " " + page.title + " " + page.summary + " " + page.text.slice(0, 500)).toLowerCase();
  if (/first[- ]year|freshman|first year/.test(hay)) return "first-year";
  if (/sophomore|second year/.test(hay)) return "second-year";
  if (/directed studies/.test(hay)) return "first-year";
  if (/free|open yale|harvardx|mooc|coursera|edx|gutenberg|public domain/.test(hay)) return "free";
  if (/distribution|gen ed|general education|sector/.test(hay)) return "distribution";
  if (/junior/.test(hay)) return "through-junior-year";
  return "reference";
}

function inferTopics(page) {
  const hay = (page.slug + " " + page.title + " " + page.summary + " " + page.kind).toLowerCase();
  const topics = [];
  function add(topic, re) {
    if (re.test(hay) && topics.indexOf(topic) === -1) topics.push(topic);
  }
  add("core", /core|literature humanities|contemporary civilization|art humanities|music humanities|frontiers|university writing/);
  add("directed-studies", /directed studies|directed-studies|drst/);
  add("gen-ed", /gen ed|general education|distribution/);
  add("open-curriculum", /open curriculum|brown/);
  add("free-courses", /open yale|harvardx|cs50|free|edx|coursera|princeton online|mooc/);
  add("readings", /reading|bookshelf|syllabus|gutenberg|text/);
  add("editions", /warner|grene|translator|edition|penguin|1971|isbn/);
  add("requirements", /requirement|degree|credit|point|bulletin|handbook|catalog/);
  add("synthesis", /synthesis/);
  if (!topics.length) topics.push(page.kind === "synthesis" ? "synthesis" : "reference");
  return topics;
}

function parsePage(file, kind, summaries, pageSlugs) {
  const markdown = read(file);
  const slug = path.basename(file, ".md");
  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : slug;
  TITLE_BY_SLUG.set(slug, title);
  const meta = parseMeta(markdown);
  const body = splitBody(markdown);
  const html = renderMarkdown(body, pageSlugs);
  const text = stripMarkdown(body);
  const summary = summaries[slug] || text.slice(0, 220);
  const page = {
    slug: slug,
    title: title,
    kind: kind,
    status: meta.status || "",
    summary: summary,
    html: html,
    text: text,
    links: extractWikiLinks(markdown),
    sourcePath: path.relative(ROOT, file).replace(/\\/g, "/"),
  };
  page.college = inferCollege(page);
  page.discipline = inferDiscipline(page);
  page.level = inferLevel(page);
  page.topics = inferTopics(page);
  return page;
}

function parseBrief(pageSlugs) {
  const file = path.join(RESEARCH, "research-brief.md");
  const markdown = read(file);
  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : "Research brief";
  TITLE_BY_SLUG.set("research-brief", title);
  const body = markdown.replace(/^#\s+.+\n+/, "");
  const html = renderMarkdown(body, pageSlugs);
  const text = stripMarkdown(body);
  return {
    slug: "research-brief",
    title: title,
    kind: "brief",
    status: "",
    summary: text.slice(0, 240),
    html: html,
    text: text,
    links: extractWikiLinks(markdown),
    sourcePath: "research/research-brief.md",
    college: "shared",
    discipline: "general",
    level: "reference",
    topics: ["requirements", "synthesis"],
  };
}

function splitBookshelf(text) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  const tokens = cleaned.split(". ");
  const parts = [];
  let buf = "";
  tokens.forEach(function (token, index) {
    const piece = index === tokens.length - 1 ? token.replace(/\.$/, "") : token;
    if (
      buf &&
      (/(?:^|\s)[A-Z]$/.test(buf) ||
        /(?:[A-Z]\.)+[A-Z]$/.test(buf) ||
        /W\.E\.B$/.test(buf) ||
        /(?:Mr|Mrs|Ms|Dr|St)$/.test(buf))
    ) {
      buf += ". " + piece;
    } else {
      if (buf) parts.push(buf.replace(/\.$/, "").trim());
      buf = piece;
    }
  });
  if (buf) parts.push(buf.replace(/\.$/, "").trim());
  return parts.filter(Boolean);
}

function sectionAfter(markdown, heading) {
  const re = new RegExp("^##\\s+" + heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$", "m");
  const match = re.exec(markdown);
  if (!match) return "";
  const start = match.index + match[0].length;
  const rest = markdown.slice(start);
  const next = rest.search(/^##\s+/m);
  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

function parseBulletList(block) {
  return block
    .split(/\r?\n/)
    .map(function (line) {
      return line.trim();
    })
    .filter(function (line) {
      return /^[-*]\s+/.test(line);
    })
    .map(function (line) {
      return stripMarkdown(line.replace(/^[-*]\s+/, ""));
    });
}

function parseMarkdownTable(block) {
  const lines = block.split(/\r?\n/).filter(function (line) {
    return line.trim().startsWith("|");
  });
  if (lines.length < 2) return [];
  const headers = splitTableRow(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    if (isTableSeparator(lines[i])) continue;
    const cells = splitTableRow(lines[i]);
    const row = {};
    headers.forEach(function (header, index) {
      row[header] = cells[index] || "";
    });
    rows.push(row);
  }
  return rows;
}

function addReading(list, item) {
  list.push({
    id: item.id,
    title: item.title,
    author: item.author || "",
    work: item.work || item.title,
    list: item.list,
    college: item.college,
    discipline: item.discipline,
    level: item.level,
    topic: item.topic,
    note: item.note || "",
    page: item.page,
    href: item.href || "",
  });
}

function extractReadings() {
  const readings = [];

  const litHum = read(path.join(WIKI, "sources", "columbia-literature-humanities-readings.md"));
  const litSection = sectionAfter(litHum, "The Readings");
  const fallMatch = litSection.split(/Spring:/i);
  parseBulletList(fallMatch[0] || "").forEach(function (entry, index) {
    addReading(readings, {
      id: "columbia-lithum-fall-" + index,
      title: entry,
      work: entry,
      list: "Columbia Literature Humanities, fall",
      college: "columbia",
      discipline: "literature",
      level: "first-year",
      topic: "core",
      page: "columbia-literature-humanities-readings",
    });
  });
  parseBulletList(fallMatch[1] || "").forEach(function (entry, index) {
    addReading(readings, {
      id: "columbia-lithum-spring-" + index,
      title: entry,
      work: entry,
      list: "Columbia Literature Humanities, spring",
      college: "columbia",
      discipline: "literature",
      level: "first-year",
      topic: "core",
      page: "columbia-literature-humanities-readings",
    });
  });

  const cc = read(path.join(WIKI, "sources", "columbia-cc-readings.md"));
  const ccSection = sectionAfter(cc, "The Readings");
  const ccParts = ccSection.split(/Spring:/i);
  parseMarkdownTable(ccParts[0] || "").forEach(function (row, index) {
    const author = row.Author || "";
    const work = row.Text || "";
    addReading(readings, {
      id: "columbia-cc-fall-" + index,
      title: (author ? author + ", " : "") + work,
      author: author,
      work: work,
      list: "Columbia Contemporary Civilization, fall",
      college: "columbia",
      discipline: "philosophy",
      level: "second-year",
      topic: "core",
      note: row.Unit || "",
      page: "columbia-cc-readings",
    });
  });
  parseMarkdownTable(ccParts[1] || "").forEach(function (row, index) {
    const author = row.Author || "";
    const work = row.Text || "";
    addReading(readings, {
      id: "columbia-cc-spring-" + index,
      title: (author ? author + ", " : "") + work,
      author: author,
      work: work,
      list: "Columbia Contemporary Civilization, spring",
      college: "columbia",
      discipline: "philosophy",
      level: "second-year",
      topic: "core",
      note: row.Unit || "",
      page: "columbia-cc-readings",
    });
  });

  const shelves = [
    {
      file: "directed-studies-literature-syllabus.md",
      heading: "Fall 2024 DS Bookshelf",
      list: "Yale Directed Studies Literature, Fall 2024",
      discipline: "literature",
      prefix: "yale-ds-lit-fall",
    },
    {
      file: "directed-studies-literature-syllabus.md",
      heading: "Spring 2025 DS Bookshelf",
      list: "Yale Directed Studies Literature, Spring 2025",
      discipline: "literature",
      prefix: "yale-ds-lit-spring",
    },
    {
      file: "directed-studies-philosophy-syllabus.md",
      heading: "Fall 2024 DS Bookshelf",
      list: "Yale Directed Studies Philosophy, Fall 2024",
      discipline: "philosophy",
      prefix: "yale-ds-phil-fall",
    },
    {
      file: "directed-studies-philosophy-syllabus.md",
      heading: "Spring 2025 DS Bookshelf",
      list: "Yale Directed Studies Philosophy, Spring 2025",
      discipline: "philosophy",
      prefix: "yale-ds-phil-spring",
    },
    {
      file: "directed-studies-hpt-syllabus.md",
      heading: "Fall 2024 DS Bookshelf",
      list: "Yale Directed Studies Historical and Political Thought, Fall 2024",
      discipline: "history",
      prefix: "yale-ds-hpt-fall",
    },
    {
      file: "directed-studies-hpt-syllabus.md",
      heading: "Spring 2025 DS Bookshelf",
      list: "Yale Directed Studies Historical and Political Thought, Spring 2025",
      discipline: "history",
      prefix: "yale-ds-hpt-spring",
    },
  ];

  shelves.forEach(function (shelf) {
    const markdown = read(path.join(WIKI, "sources", shelf.file));
    const block = sectionAfter(markdown, shelf.heading)
      .split(/\n\s*\n/)[0]
      .replace(/\s+/g, " ")
      .trim();
    splitBookshelf(block).forEach(function (entry, index) {
      addReading(readings, {
        id: shelf.prefix + "-" + index,
        title: entry,
        work: entry,
        list: shelf.list,
        college: "yale",
        discipline: shelf.discipline,
        level: "first-year",
        topic: "directed-studies",
        page: shelf.file.replace(/\.md$/, ""),
      });
    });
  });

  const gutenberg = read(path.join(WIKI, "sources", "gutenberg-opened-texts.md"));
  parseMarkdownTable(gutenberg).forEach(function (row, index) {
    const work = row.Work || "";
    const url = row.URL || "";
    addReading(readings, {
      id: "gutenberg-" + index,
      title: work,
      work: work,
      list: "Opened public-domain texts",
      college: "shared",
      discipline: inferDiscipline({ slug: work, title: work, summary: row["What the page names"] || "", text: work }),
      level: "free",
      topic: "readings",
      note: stripMarkdown(row["What the page names"] || ""),
      page: "gutenberg-opened-texts",
      href: url,
    });
  });

  return readings;
}

function extractSequence() {
  const markdown = read(path.join(WIKI, "syntheses", "self-taught-ivy-core.md"));
  const section = sectionAfter(markdown, "Sequence a self-learner can actually start");
  const items = [];
  const re = /^(\d+)\.\s+([\s\S]*?)(?=^\d+\.\s+|\nLater open|\n## |\n*$)/gm;
  let match;
  while ((match = re.exec(section))) {
    const text = stripMarkdown(
      match[2].replace(/\[\[([a-z][a-z0-9-]*)\]\]/g, function (_, slug) {
        return TITLE_BY_SLUG.get(slug) || slug;
      })
    ).slice(0, 420);
    items.push({
      n: Number(match[1]),
      text: text,
    });
  }
  return items;
}

function extractBriefQuestions() {
  const markdown = read(path.join(RESEARCH, "research-brief.md"));
  const questions = [];
  const re = /^(\d+)\.\s+(.+)$/gm;
  let match;
  while ((match = re.exec(markdown))) {
    questions.push({ n: Number(match[1]), text: match[2].trim() });
  }
  return questions;
}

function copyFile(from, to) {
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data));
}

function collectOutputFiles(dir, prefix) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? prefix + "/" + entry.name : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push.apply(files, collectOutputFiles(full, rel));
    else files.push(rel.replace(/\\/g, "/"));
  }
  return files;
}

function validateCatalog(catalog) {
  if (!catalog.pages.length) fail("Parsed page list is empty.");
  if (!catalog.syllabi.length) fail("Syllabus list is empty.");
  if (!catalog.readings.length) fail("Reading list is empty.");
  if (!catalog.syntheses.length) fail("Synthesis list is empty.");
  if (!catalog.colleges.length) fail("College list is empty.");
  if (!catalog.briefQuestions.length) fail("Brief questions are empty.");

  const slugs = new Set(catalog.pages.map(function (page) { return page.slug; }));

  catalog.pages.forEach(function (page) {
    if (!page.slug) fail("A parsed page is missing a slug.");
    if (!page.title) fail("Page " + page.slug + " has an empty title.");
    if (!page.html || !String(page.html).trim()) fail("Page " + page.slug + " has empty rendered HTML.");
    if (!page.text || !String(page.text).trim()) fail("Page " + page.slug + " has empty text.");
    if (/\[\[[a-z][a-z0-9-]*\]\]/.test(page.html)) {
      fail("Page " + page.slug + " still contains raw wiki-link syntax.");
    }
    page.links.forEach(function (link) {
      if (!slugs.has(link)) fail("Page " + page.slug + " links to missing slug " + link + ".");
    });
    const hrefs = page.html.match(/href="#\/page\/([^"]+)"/g) || [];
    hrefs.forEach(function (href) {
      const slug = href.slice('href="#/page/'.length, -1);
      if (!slugs.has(slug)) fail("Page " + page.slug + " rendered a missing internal link to " + slug + ".");
    });
  });

  catalog.syllabi.forEach(function (syllabus) {
    if (!syllabus.pages.length) fail("Syllabus " + syllabus.id + " has no pages.");
    syllabus.pages.forEach(function (slug) {
      if (!slugs.has(slug)) fail("Syllabus " + syllabus.id + " points at missing page " + slug + ".");
    });
  });

  catalog.colleges.forEach(function (college) {
    ["synthesis", "entity", "concept"].forEach(function (key) {
      if (college[key] && !slugs.has(college[key])) {
        fail("College " + college.id + " points at missing " + key + " " + college[key] + ".");
      }
    });
  });

  catalog.readings.forEach(function (reading) {
    if (!reading.title) fail("A reading entry is missing a title.");
    if (/\[\[/.test(reading.title) || /\[\[/.test(reading.note || "")) {
      fail("Reading " + reading.id + " still contains raw wiki-link syntax.");
    }
    if (reading.page && !slugs.has(reading.page)) {
      fail("Reading " + reading.id + " points at missing page " + reading.page + ".");
    }
  });

  const requiredKinds = ["synthesis", "concept", "entity", "source", "brief"];
  requiredKinds.forEach(function (kind) {
    const count = catalog.pages.filter(function (page) { return page.kind === kind; }).length;
    if (!count) fail("No parsed pages of kind " + kind + ".");
  });
}

function validateOutput(catalog) {
  if (!fs.existsSync(OUT)) {
    fail("_site/ was not written.");
    return;
  }
  const files = collectOutputFiles(OUT, "");
  if (!files.length) fail("_site/ is empty.");
  files.forEach(function (rel) {
    if (!ALLOWED_OUTPUT.has(rel)) fail("Disallowed file in _site/: " + rel);
    LEAK_PATTERNS.forEach(function (pattern) {
      if (pattern.test(rel)) fail("Internal research file leaked into _site/: " + rel);
    });
  });
  ALLOWED_OUTPUT.forEach(function (rel) {
    if (files.indexOf(rel) === -1) fail("Missing required _site file: " + rel);
  });

  const indexHtml = read(path.join(OUT, "index.html"));
  if (!/href="\.\/css\/site\.css"/.test(indexHtml)) fail("index.html must load CSS with a relative ./ path.");
  if (!/src="\.\/js\/app\.js"/.test(indexHtml)) fail("index.html must load JS with a relative ./ path.");
  if (/href="\/(?!\/)/.test(indexHtml) || /src="\/(?!\/)/.test(indexHtml)) {
    fail("index.html contains a root-absolute path.");
  }
  if (/research\/(lab|raw|program)/.test(indexHtml)) fail("index.html references internal research paths.");

  const catalogPath = path.join(OUT, "data", "catalog.json");
  const rawCatalog = read(catalogPath);
  if (/"sourcePath":\s*"research\/(lab|raw|program|wiki\/log)/.test(rawCatalog)) {
    fail("catalog.json includes an internal research path.");
  }
  if (rawCatalog.indexOf("wiki/log.md") !== -1) fail("catalog.json includes the wiki log.");

  const appJs = read(path.join(OUT, "js", "app.js"));
  if (/fetch\(\s*['"]\//.test(appJs)) fail("app.js fetches a root-absolute path.");
  if (appJs.indexOf("./data/catalog.json") === -1) fail("app.js must load catalog.json from a relative ./ path.");

  const leakedNames = ["log.md", "program.md", "train.py", "prepare.py", "findings.tsv", "AGENTS.md"];
  leakedNames.forEach(function (name) {
    if (files.some(function (rel) { return rel.endsWith(name); })) {
      fail("Forbidden filename present in _site/: " + name);
    }
  });

  if (!catalog.pages.length) fail("Validation ran against an empty catalog.");
}

function build() {
  TITLE_BY_SLUG.clear();
  errors.length = 0;

  if (!fs.existsSync(WIKI)) {
    console.error("Missing research/wiki");
    process.exit(1);
  }

  const indexText = read(path.join(WIKI, "index.md"));
  const summaries = parseIndexSummaries(indexText);

  const files = [];
  PAGE_DIRS.forEach(function (group) {
    const dir = path.join(WIKI, group.dir);
    fs.readdirSync(dir)
      .filter(function (name) { return name.endsWith(".md"); })
      .sort()
      .forEach(function (name) {
        if (FORBIDDEN_SOURCE_NAMES.has(name)) return;
        files.push({ file: path.join(dir, name), kind: group.kind });
      });
  });

  const pageSlugs = new Set(files.map(function (item) { return path.basename(item.file, ".md"); }));
  pageSlugs.add("research-brief");

  files.forEach(function (item) {
    const markdown = read(item.file);
    const titleMatch = markdown.match(/^#\s+(.+)$/m);
    TITLE_BY_SLUG.set(path.basename(item.file, ".md"), titleMatch ? titleMatch[1].trim() : path.basename(item.file, ".md"));
  });

  const pages = files.map(function (item) {
    return parsePage(item.file, item.kind, summaries, pageSlugs);
  });
  pages.push(parseBrief(pageSlugs));

  const pageBySlug = {};
  pages.forEach(function (page) {
    pageBySlug[page.slug] = page;
  });

  const syllabi = SYLLABI.map(function (syllabus) {
    return Object.assign({}, syllabus, {
      pages: syllabus.pages.filter(function (slug) { return Boolean(pageBySlug[slug]); }),
    });
  });

  const readings = extractReadings();
  const sequence = extractSequence();
  const briefQuestions = extractBriefQuestions();

  const catalog = {
    title: "The Ivy League Curriculum, Self-Taught",
    generatedAt: new Date().toISOString(),
    liveUrl: "https://acolyer13.github.io/ivy-league-curriculum/",
    briefQuestions: briefQuestions,
    sequence: sequence,
    colleges: COLLEGES,
    syllabi: syllabi,
    readings: readings,
    syntheses: pages
      .filter(function (page) { return page.kind === "synthesis"; })
      .map(function (page) {
        return {
          slug: page.slug,
          title: page.title,
          summary: page.summary,
          college: page.college,
          discipline: page.discipline,
          topics: page.topics,
        };
      }),
    pages: pages.map(function (page) {
      return {
        slug: page.slug,
        title: page.title,
        kind: page.kind,
        status: page.status,
        summary: page.summary,
        html: page.html,
        text: page.text,
        links: page.links,
        college: page.college,
        discipline: page.discipline,
        level: page.level,
        topics: page.topics,
      };
    }),
    filters: {
      colleges: ["shared", "columbia", "harvard", "yale", "princeton", "brown", "penn", "cornell", "dartmouth"],
      disciplines: [
        "literature",
        "philosophy",
        "history",
        "political-thought",
        "classics",
        "religion",
        "arts",
        "music",
        "science",
        "writing",
        "quantitative",
        "general",
      ],
      levels: ["first-year", "second-year", "through-junior-year", "distribution", "free", "reference"],
      topics: [
        "core",
        "directed-studies",
        "gen-ed",
        "open-curriculum",
        "free-courses",
        "readings",
        "editions",
        "requirements",
        "synthesis",
        "reference",
      ],
      kinds: ["synthesis", "concept", "entity", "source", "brief"],
    },
    counts: {
      pages: pages.length,
      syntheses: pages.filter(function (page) { return page.kind === "synthesis"; }).length,
      concepts: pages.filter(function (page) { return page.kind === "concept"; }).length,
      entities: pages.filter(function (page) { return page.kind === "entity"; }).length,
      sources: pages.filter(function (page) { return page.kind === "source"; }).length,
      syllabi: syllabi.length,
      readings: readings.length,
    },
  };

  validateCatalog(catalog);

  rimraf(OUT);
  ensureDir(OUT);
  ensureDir(path.join(OUT, "css"));
  ensureDir(path.join(OUT, "js"));
  ensureDir(path.join(OUT, "data"));

  copyFile(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
  copyFile(path.join(SITE_SRC, "css", "site.css"), path.join(OUT, "css", "site.css"));
  copyFile(path.join(SITE_SRC, "js", "app.js"), path.join(OUT, "js", "app.js"));
  copyFile(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  writeJson(path.join(OUT, "data", "catalog.json"), catalog);

  validateOutput(catalog);

  if (errors.length) {
    console.error("Build failed with " + errors.length + " error(s):");
    errors.forEach(function (message) {
      console.error(" - " + message);
    });
    process.exit(1);
  }

  console.log(
    "Built _site/ with " +
      catalog.counts.pages +
      " pages, " +
      catalog.counts.syllabi +
      " syllabi, " +
      catalog.counts.readings +
      " readings."
  );
}

build();
