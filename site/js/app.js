(function () {
  "use strict";

  var STORAGE_KEY = "ivy-curriculum-progress-v1";
  var catalog = null;
  var pagesBySlug = {};

  var app = document.getElementById("app");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function parseHash() {
    var hash = location.hash.replace(/^#/, "") || "/";
    if (hash.charAt(0) !== "/") hash = "/" + hash;
    var parts = hash.split("?");
    var path = parts[0].replace(/\/+$/, "") || "/";
    var params = new URLSearchParams(parts[1] || "");
    var segs = path.split("/").filter(Boolean);
    return { path: path, segs: segs, params: params };
  }

  function setNav(name) {
    var links = nav.querySelectorAll("a");
    for (var i = 0; i < links.length; i += 1) {
      if (links[i].getAttribute("data-nav") === name) {
        links[i].setAttribute("aria-current", "page");
      } else {
        links[i].removeAttribute("aria-current");
      }
    }
  }

  function chip(text) {
    return '<span class="chip">' + escapeHtml(text) + "</span>";
  }

  function statusBadge(status) {
    if (!status) return "";
    var kind = /CONTESTED/i.test(status) ? "contested" : "keep";
    var label = /CONTESTED/i.test(status) ? "Contested" : /KEEP/i.test(status) ? "Keep" : "Note";
    return '<span class="badge ' + kind + '">' + label + "</span>";
  }

  function pageHref(slug) {
    return "#/page/" + encodeURIComponent(slug);
  }

  function matchesFilters(item, params) {
    var college = params.get("college");
    var discipline = params.get("discipline");
    var level = params.get("level");
    var topic = params.get("topic");
    var kind = params.get("kind");
    if (college && item.college !== college) return false;
    if (discipline && item.discipline !== discipline) return false;
    if (level && item.level !== level) return false;
    if (kind && item.kind !== kind) return false;
    if (topic) {
      var topics = item.topics || (item.topic ? [item.topic] : []);
      if (topics.indexOf(topic) === -1) return false;
    }
    return true;
  }

  function filterBar(params, extras) {
    extras = extras || {};
    var html = '<form class="filter-bar" id="filter-form">';
    function select(name, label, values) {
      html += "<label>" + label + '<select name="' + name + '"><option value="">All</option>';
      values.forEach(function (value) {
        html +=
          '<option value="' +
          escapeHtml(value) +
          '"' +
          (params.get(name) === value ? " selected" : "") +
          ">" +
          escapeHtml(value.replace(/-/g, " ")) +
          "</option>";
      });
      html += "</select></label>";
    }
    select("college", "College", catalog.filters.colleges);
    select("discipline", "Discipline", catalog.filters.disciplines);
    select("level", "Level", catalog.filters.levels);
    select("topic", "Topic", catalog.filters.topics);
    if (extras.kinds) select("kind", "Kind", catalog.filters.kinds);
    html += "</form>";
    return html;
  }

  function bindFilters(basePath) {
    var form = document.getElementById("filter-form");
    if (!form) return;
    form.addEventListener("change", function () {
      var data = new FormData(form);
      var params = new URLSearchParams();
      data.forEach(function (value, key) {
        if (value) params.set(key, value);
      });
      var query = params.toString();
      location.hash = "#" + basePath + (query ? "?" + query : "");
    });
  }

  function renderHome() {
    setNav("home");
    var counts = catalog.counts;
    var html = "";
    html += '<section class="hero">';
    html += "<div>";
    html += '<p class="kicker">Opened sources only</p>';
    html += "<h1>The Ivy League Curriculum, Self-Taught</h1>";
    html +=
      '<p class="lede">What an Ivy core actually requires, and how a reader might rebuild one from the lecture videos, syllabi, and public-domain texts those colleges publish.</p>';
    html += '<div class="button-row">';
    html += '<a class="button primary" href="#/syllabi">Open the syllabi</a>';
    html += '<a class="button" href="#/page/self-taught-ivy-core">Read the self-taught core</a>';
    html += "</div></div>";
    html += '<aside class="hero-panel"><h2>Catalog</h2><div class="stat-row">';
    html += '<div class="stat"><strong>' + counts.pages + "</strong><span>Wiki pages</span></div>";
    html += '<div class="stat"><strong>' + counts.syllabi + "</strong><span>Syllabi</span></div>";
    html += '<div class="stat"><strong>' + counts.readings + "</strong><span>Reading entries</span></div>";
    html += '<div class="stat"><strong>' + counts.syntheses + "</strong><span>Syntheses</span></div>";
    html += "</div></aside></section>";

    html += '<section class="section"><div class="section-head"><h2>Eight questions</h2><a href="#/page/research-brief">Full brief</a></div><div class="grid">';
    catalog.briefQuestions.forEach(function (question) {
      html += '<article class="card"><p class="kicker">Question ' + question.n + "</p><p>" + escapeHtml(question.text) + "</p></article>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>A sequence a reader can start</h2><a href="#/page/self-taught-ivy-core">Source synthesis</a></div>';
    html += '<ol class="sequence">';
    catalog.sequence.forEach(function (step) {
      html += "<li>" + escapeHtml(step.text) + "</li>";
    });
    html += "</ol></section>";

    html += '<section class="section"><div class="section-head"><h2>Colleges</h2><a href="#/colleges">All colleges</a></div><div class="grid">';
    catalog.colleges.forEach(function (college) {
      html +=
        '<article class="card"><h3><a href="#/college/' +
        college.id +
        '">' +
        escapeHtml(college.name) +
        "</a></h3><p>" +
        escapeHtml(college.blurb) +
        "</p></article>";
    });
    html += "</div></section>";
    app.innerHTML = html;
  }

  function renderColleges() {
    setNav("colleges");
    var html = '<p class="kicker">Eight colleges</p><h1>Requirements, one campus at a time</h1>';
    html += '<p class="lede">There is no single eight-school core. Columbia and Yale print shared books. The other colleges print distribution rules.</p>';
    html += '<div class="grid">';
    catalog.colleges.forEach(function (college) {
      html +=
        '<article class="card"><h3><a href="#/college/' +
        college.id +
        '">' +
        escapeHtml(college.name) +
        "</a></h3><p>" +
        escapeHtml(college.blurb) +
        '</p><div class="chips">' +
        chip(college.short) +
        "</div></article>";
    });
    html += "</div>";
    app.innerHTML = html;
  }

  function renderCollege(id) {
    setNav("colleges");
    var college = catalog.colleges.filter(function (item) { return item.id === id; })[0];
    if (!college) {
      app.innerHTML = '<p class="error">That college is not in the catalog.</p>';
      return;
    }
    var relatedSyllabi = catalog.syllabi.filter(function (item) { return item.college === id; });
    var html = '<p class="kicker">' + escapeHtml(college.short) + "</p>";
    html += "<h1>" + escapeHtml(college.name) + "</h1>";
    html += '<p class="lede">' + escapeHtml(college.blurb) + "</p>";
    html += '<div class="button-row">';
    html += '<a class="button primary" href="' + pageHref(college.synthesis) + '">College synthesis</a>';
    html += '<a class="button" href="' + pageHref(college.concept) + '">Requirement concept</a>';
    html += '<a class="button" href="' + pageHref(college.entity) + '">College page</a>';
    html += "</div>";
    if (relatedSyllabi.length) {
      html += '<section class="section"><h2>Syllabi</h2><div class="grid">';
      relatedSyllabi.forEach(function (syllabus) {
        html +=
          '<article class="card"><h3><a href="#/syllabus/' +
          syllabus.id +
          '">' +
          escapeHtml(syllabus.title) +
          "</a></h3><p>" +
          escapeHtml(syllabus.summary) +
          "</p></article>";
      });
      html += "</div></section>";
    }
    app.innerHTML = html;
  }

  function renderSyllabi(params) {
    setNav("syllabi");
    var html = '<p class="kicker">Courses and programs</p><h1>Syllabi</h1>';
    html += '<p class="lede">Columbia Core seminars, Yale Directed Studies, Harvard General Education, and the free CS50x syllabus.</p>';
    html += filterBar(params);
    html += '<div class="grid">';
    var shown = 0;
    catalog.syllabi.forEach(function (syllabus) {
      var item = {
        college: syllabus.college,
        discipline: syllabus.discipline,
        level: syllabus.level,
        topic: syllabus.topic,
        topics: [syllabus.topic],
      };
      if (!matchesFilters(item, params)) return;
      shown += 1;
      html +=
        '<article class="card"><h3><a href="#/syllabus/' +
        syllabus.id +
        '">' +
        escapeHtml(syllabus.title) +
        "</a></h3><p>" +
        escapeHtml(syllabus.summary) +
        '</p><div class="chips">' +
        chip(syllabus.college) +
        chip(syllabus.discipline) +
        chip(syllabus.level) +
        "</div></article>";
    });
    html += "</div>";
    if (!shown) html += '<p class="empty">No syllabi match those filters.</p>';
    app.innerHTML = html;
    bindFilters("/syllabi");
  }

  function renderSyllabus(id) {
    setNav("syllabi");
    var syllabus = catalog.syllabi.filter(function (item) { return item.id === id; })[0];
    if (!syllabus) {
      app.innerHTML = '<p class="error">That syllabus is not in the catalog.</p>';
      return;
    }
    var progress = loadProgress();
    var html = '<article class="reader">';
    html += '<header class="reader-header">';
    html += '<p class="kicker">' + escapeHtml(syllabus.college) + " · " + escapeHtml(syllabus.discipline) + "</p>";
    html += "<h1>" + escapeHtml(syllabus.title) + "</h1>";
    html += "<p>" + escapeHtml(syllabus.summary) + "</p>";
    html +=
      '<label><input class="check" type="checkbox" data-progress="syllabus:' +
      syllabus.id +
      '"' +
      (progress["syllabus:" + syllabus.id] ? " checked" : "") +
      " /> Mark this syllabus studied</label>";
    html += "</header>";
    syllabus.pages.forEach(function (slug) {
      var page = pagesBySlug[slug];
      if (!page) return;
      html += "<section class=\"prose\"><h2>" + escapeHtml(page.title) + "</h2>" + page.html + "</section>";
    });
    html += "</article>";
    app.innerHTML = html;
    bindProgress();
  }

  function renderReadings(params) {
    setNav("readings");
    var progress = loadProgress();
    var html = '<p class="kicker">Bookshelves and public texts</p><h1>Reading lists</h1>';
    html += '<p class="lede">Titles as printed on opened Columbia, Yale, and Gutenberg pages. Spellings stay as the source printed them.</p>';
    html += filterBar(params);
    var shown = 0;
    var currentList = "";
    catalog.readings.forEach(function (reading) {
      if (!matchesFilters(reading, params)) return;
      if (reading.list !== currentList) {
        if (currentList) html += "</section>";
        currentList = reading.list;
        html += '<section class="section"><h2>' + escapeHtml(reading.list) + "</h2>";
      }
      shown += 1;
      html += '<div class="reading-item">';
      html +=
        '<input class="check" type="checkbox" data-progress="reading:' +
        reading.id +
        '"' +
        (progress["reading:" + reading.id] ? " checked" : "") +
        " />";
      html += "<div><h3>" + escapeHtml(reading.title) + "</h3>";
      if (reading.note) html += "<p>" + escapeHtml(reading.note) + "</p>";
      html += '<div class="chips">' + chip(reading.college) + chip(reading.discipline) + chip(reading.level) + "</div></div>";
      html += '<div><a href="' + pageHref(reading.page) + '">Source</a>';
      if (reading.href) {
        html += ' · <a href="' + escapeHtml(reading.href) + '" target="_blank" rel="noopener noreferrer">Text</a>';
      }
      html += "</div></div>";
    });
    if (currentList) html += "</section>";
    if (!shown) html += '<p class="empty">No readings match those filters.</p>';
    app.innerHTML = html;
    bindFilters("/readings");
    bindProgress();
  }

  function renderSyntheses() {
    setNav("syntheses");
    var html = '<p class="kicker">Compiled answers</p><h1>Syntheses</h1>';
    html += '<p class="lede">Six synthesis pages answer the research brief from opened sources, including contested claims that stay on both sides.</p>';
    html += '<div class="grid">';
    catalog.syntheses.forEach(function (item) {
      html +=
        '<article class="card"><h3><a href="' +
        pageHref(item.slug) +
        '">' +
        escapeHtml(item.title) +
        "</a></h3><p>" +
        escapeHtml(item.summary) +
        "</p></article>";
    });
    html += "</div>";
    app.innerHTML = html;
  }

  function renderWiki(params) {
    setNav("wiki");
    var html = '<p class="kicker">Sources, concepts, entities</p><h1>Research wiki</h1>';
    html += '<p class="lede">Every published page from the compiled wiki, rendered without raw markdown.</p>';
    html += filterBar(params, { kinds: true });
    var shown = 0;
    html += '<div class="grid">';
    catalog.pages.forEach(function (page) {
      if (!matchesFilters(page, params)) return;
      shown += 1;
      html +=
        '<article class="card"><div class="badge-row">' +
        chip(page.kind) +
        statusBadge(page.status) +
        "</div><h3><a href=\"" +
        pageHref(page.slug) +
        '">' +
        escapeHtml(page.title) +
        "</a></h3><p>" +
        escapeHtml(page.summary) +
        "</p></article>";
    });
    html += "</div>";
    if (!shown) html += '<p class="empty">No pages match those filters.</p>';
    app.innerHTML = html;
    bindFilters("/wiki");
  }

  function headingToc(html) {
    var matches = html.match(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g) || [];
    if (!matches.length) return "";
    var toc = '<nav class="toc" aria-label="On this page"><strong>On this page</strong>';
    matches.forEach(function (block) {
      var id = (block.match(/id="([^"]+)"/) || [])[1];
      var text = block.replace(/<[^>]+>/g, "");
      toc += '<a href="#/page/' + encodeURIComponent(currentSlug()) + "?h=" + encodeURIComponent(id) + '">' + escapeHtml(text) + "</a>";
    });
    toc += "</nav>";
    return toc;
  }

  function currentSlug() {
    var route = parseHash();
    return route.segs[1] || "";
  }

  function renderPage(slug, params) {
    setNav("wiki");
    var page = pagesBySlug[slug];
    if (!page) {
      app.innerHTML = '<p class="error">No page is filed under that name.</p>';
      return;
    }
    document.title = page.title + " · Ivy League Curriculum";
    var html = '<div class="reader-layout"><article class="reader">';
    html += '<header class="reader-header">';
    html += '<p class="kicker">' + escapeHtml(page.kind) + " · " + escapeHtml(page.college) + "</p>";
    html += "<h1>" + escapeHtml(page.title) + "</h1>";
    html += '<div class="badge-row">' + statusBadge(page.status) + chip(page.discipline) + chip(page.level) + "</div>";
    html += "</header>";
    html += '<div class="prose">' + page.html + "</div></article>";
    html += "<aside>" + headingToc(page.html);
    if (page.links && page.links.length) {
      html += '<nav class="related"><strong>Linked pages</strong>';
      page.links.slice(0, 16).forEach(function (link) {
        var linked = pagesBySlug[link];
        if (linked) html += '<a href="' + pageHref(link) + '">' + escapeHtml(linked.title) + "</a>";
      });
      html += "</nav>";
    }
    html += "</aside></div>";
    app.innerHTML = html;
    var target = params.get("h");
    if (target) {
      var node = document.getElementById(target);
      if (node) node.scrollIntoView();
    }
  }

  function searchCatalog(query) {
    var q = query.trim().toLowerCase();
    if (!q) return [];
    var terms = q.split(/\s+/);
    var results = [];
    catalog.pages.forEach(function (page) {
      var hay = (page.title + " " + page.summary + " " + page.text).toLowerCase();
      var score = 0;
      terms.forEach(function (term) {
        if (page.title.toLowerCase().indexOf(term) !== -1) score += 8;
        if (page.summary.toLowerCase().indexOf(term) !== -1) score += 4;
        if (hay.indexOf(term) !== -1) score += 1;
      });
      if (score) results.push({ type: "page", score: score, title: page.title, href: pageHref(page.slug), summary: page.summary, kind: page.kind });
    });
    catalog.readings.forEach(function (reading) {
      var hay = (reading.title + " " + reading.note + " " + reading.list).toLowerCase();
      var score = 0;
      terms.forEach(function (term) {
        if (hay.indexOf(term) !== -1) score += 3;
      });
      if (score) {
        results.push({
          type: "reading",
          score: score,
          title: reading.title,
          href: pageHref(reading.page),
          summary: reading.list,
          kind: "reading",
        });
      }
    });
    catalog.syllabi.forEach(function (syllabus) {
      var hay = (syllabus.title + " " + syllabus.summary).toLowerCase();
      var score = 0;
      terms.forEach(function (term) {
        if (hay.indexOf(term) !== -1) score += 5;
      });
      if (score) {
        results.push({
          type: "syllabus",
          score: score,
          title: syllabus.title,
          href: "#/syllabus/" + syllabus.id,
          summary: syllabus.summary,
          kind: "syllabus",
        });
      }
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, 60);
  }

  function renderSearch(params) {
    setNav("");
    var query = params.get("q") || searchInput.value || "";
    searchInput.value = query;
    var results = searchCatalog(query);
    var html = '<p class="kicker">Instant search</p><h1>Search</h1>';
    html += "<p class=\"lede\">" + (query ? results.length + " matches for “" + escapeHtml(query) + "”." : "Type a title, author, college, or course.") + "</p>";
    results.forEach(function (result) {
      html += '<article class="result-item"><div></div><div><h3><a href="' + result.href + '">' + escapeHtml(result.title) + "</a></h3><p>" + escapeHtml(result.summary) + "</p></div><div class=\"chips\">" + chip(result.kind) + "</div></article>";
    });
    if (query && !results.length) html += '<p class="empty">No matches.</p>';
    app.innerHTML = html;
  }

  function renderProgress() {
    setNav("progress");
    var progress = loadProgress();
    var items = [];
    catalog.syllabi.forEach(function (syllabus) {
      items.push({ id: "syllabus:" + syllabus.id, title: syllabus.title, group: "Syllabi", href: "#/syllabus/" + syllabus.id });
    });
    catalog.readings.forEach(function (reading) {
      items.push({ id: "reading:" + reading.id, title: reading.title, group: reading.list, href: "#/readings" });
    });
    var done = items.filter(function (item) { return progress[item.id]; }).length;
    var pct = items.length ? Math.round((done / items.length) * 100) : 0;
    var html = '<p class="kicker">Local only</p><h1>Self-study progress</h1>';
    html += '<p class="lede">Marks stay in this browser. Nothing is sent to a server.</p>';
    html += '<div class="progress-card reader"><p><strong>' + done + "</strong> of " + items.length + " marked · " + pct + "%</p>";
    html += '<div class="progress-meter" aria-hidden="true"><span style="width:' + pct + '%"></span></div>';
    html += '<div class="button-row"><button class="button" type="button" id="clear-progress">Clear marks</button></div></div>';
    var group = "";
    items.forEach(function (item) {
      if (item.group !== group) {
        group = item.group;
        html += '<section class="section"><h2>' + escapeHtml(group) + "</h2>";
      }
      html += '<div class="progress-row"><input class="check" type="checkbox" data-progress="' + item.id + '"' + (progress[item.id] ? " checked" : "") + " /><div><h3><a href=\"" + item.href + '">' + escapeHtml(item.title) + "</a></h3></div></div>";
    });
    app.innerHTML = html;
    bindProgress();
    var clear = document.getElementById("clear-progress");
    if (clear) {
      clear.addEventListener("click", function () {
        saveProgress({});
        renderProgress();
      });
    }
  }

  function bindProgress() {
    var boxes = app.querySelectorAll("[data-progress]");
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].addEventListener("change", function (event) {
        var progress = loadProgress();
        var id = event.target.getAttribute("data-progress");
        if (event.target.checked) progress[id] = true;
        else delete progress[id];
        saveProgress(progress);
      });
    }
  }

  function render() {
    if (!catalog) return;
    document.title = "The Ivy League Curriculum, Self-Taught";
    var route = parseHash();
    var view = route.segs[0] || "";
    if (!view) renderHome();
    else if (view === "colleges") renderColleges();
    else if (view === "college") renderCollege(route.segs[1]);
    else if (view === "syllabi") renderSyllabi(route.params);
    else if (view === "syllabus") renderSyllabus(route.segs[1]);
    else if (view === "readings") renderReadings(route.params);
    else if (view === "syntheses") renderSyntheses();
    else if (view === "wiki") renderWiki(route.params);
    else if (view === "page") renderPage(decodeURIComponent(route.segs[1] || ""), route.params);
    else if (view === "search") renderSearch(route.params);
    else if (view === "progress") renderProgress();
    else renderHome();
    nav.classList.remove("open");
    searchForm.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.getElementById("main").focus({ preventScroll: true });
  }

  function boot() {
    fetch("./data/catalog.json")
      .then(function (response) {
        if (!response.ok) throw new Error("Catalog failed to load");
        return response.json();
      })
      .then(function (data) {
        catalog = data;
        catalog.pages.forEach(function (page) {
          pagesBySlug[page.slug] = page;
        });
        render();
      })
      .catch(function () {
        app.innerHTML = '<p class="error">The catalog could not be opened. Build the site with <code>node scripts/build.js</code>.</p>';
      });
  }

  document.querySelector(".skip-link").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("main").focus();
  });

  toggle.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    searchForm.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(searchInput.value.trim());
  });

  var searchTimer = null;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      if (searchInput.value.trim()) {
        location.hash = "#/search?q=" + encodeURIComponent(searchInput.value.trim());
      }
    }, 180);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement !== searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  window.addEventListener("hashchange", render);
  boot();
})();
