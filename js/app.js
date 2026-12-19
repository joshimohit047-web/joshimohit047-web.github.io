// MoJo Store client logic
"use strict";

let APPLICATIONS = [];

function ic(c) {
  if (!c) return "";
  return "https://api.dicebear.com/7.x/shapes/svg?seed=" + encodeURIComponent(c);
}

function el(name) { return document.getElementById(name); }

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (m) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m];
  });
}

function versionInfo(app) {
  if (app.version) return "ver " + app.version;
  return "";
}

function createCard(app) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = "detail.html?slug=" + encodeURIComponent(app.slug);
  const iconPath = (app.icon && app.icon.startsWith("http"))
    ? app.icon
    : (app.icon ? ic(app.icon) : ic(app.name));

  card.innerHTML =
    '<div class="top">' +
      '<img class="app-icon" src="' + esc(iconPath) + '" alt="' + esc(app.name) + '" loading="lazy" onerror="this.style.display=\'none\'">' +
      '<div><h3>' + esc(app.name) + '</h3>' +
      '<div class="sub">' + esc(app.developer || "Developer") + '</div></div>' +
    '</div>' +
    '<span class="ver">' + esc(versionInfo(app)) + '</span>' +
    '<p class="desc">' + esc(app.description || "") + '</p>' +
    '<div class="mt"><span class="btn">Get</span></div>';
  return card;
}

function renderGrid() {
  const q = (el("searchInput").value || "").trim().toLowerCase();
  const cat = document.querySelector(".chip.active");
  const catVal = cat ? cat.getAttribute("data-cat") : "all";

  const filtered = APPLICATIONS.filter(function (app) {
    const inCat = catVal === "all" || (app.category || "").toLowerCase() === catVal;
    const inQ = !q ||
      app.name.toLowerCase().includes(q) ||
      (app.description || "").toLowerCase().includes(q) ||
      (app.developer || "").toLowerCase().includes(q);
    return inCat && inQ;
  });

  const grid = el("grid");
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty"><div class="big">😕</div><p>No apps found. Try a different search.</p></div>';
    return;
  }
  grid.innerHTML = "";
  filtered.forEach(function (app) { grid.appendChild(createCard(app)); });
}

function buildCategories() {
  const set = ("all").split(",");
  APPLICATIONS.forEach(function (a) {
    const c = a.category || "Tools";
    if (set.indexOf(c) === -1) { set.push(c); }
  });
  const box = el("cats");
  box.innerHTML = "";
  const cats = set.map(function (c) {
    const count = APPLICATIONS.filter(function (a) { return (a.category || "Tools") === c; }).length;
    return { name: c, count: count };
  });
  cats.forEach(function (c) {
    const btn = document.createElement("button");
    btn.className = "chip" + (c.name === "all" ? " active" : "");
    btn.setAttribute("data-cat", c.name);
    btn.textContent = c.name === "all" ? "All" : (c.name + " (" + c.count + ")");
    btn.onclick = function () {
      document.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("active"); });
      btn.classList.add("active");
      renderGrid();
    };
    box.appendChild(btn);
  });
}

function buildCounts() {
  const total = APPLICATIONS.length;
  const countEl = el("totalCount");
  if (countEl) countEl.textContent = total;
}

// Counter functions
async function fetchVisitCount() {
  try {
    const res = await fetch("https://hits.sh/joshimohit047-web.github.io/visits.svg?label=Visits");
    const svg = await res.text();
    const m = svg.match(/aria-label="[^"]*?([0-9]+)/);
    if (m) el("visitCount").textContent = m[1];
  } catch (e) { console.warn("visit count fetch failed", e); }
}

async function fetchTotalDownloads() {
  try {
    const res = await fetch("https://abacus.jasoncameron.dev/get/mojostore/total-downloads");
    if (res.ok) {
      const data = await res.json();
      el("downloadCount").textContent = data.value || 0;
    } else {
      // initialize
      await fetch("https://abacus.jasoncameron.dev/hit/mojostore/total-downloads");
      el("downloadCount").textContent = "1";
    }
  } catch (e) { console.warn("download count fetch failed", e); el("downloadCount").textContent = "—"; }
}

function initHome() {
  el("searchInput").addEventListener("input", renderGrid);
  el("searchBtn").addEventListener("click", renderGrid);
  fetchVisitCount();
  fetchTotalDownloads();
}

fetch("data/apps.json")
  .then(function (r) { return r.json(); })
  .then(function (data) {
    APPLICATIONS = data.apps || [];
    buildCategories();
    buildCounts();
    renderGrid();
    if (initHome) initHome();
  })
  .catch(function (e) { console.error(e); });
