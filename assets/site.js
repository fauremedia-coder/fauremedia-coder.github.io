/* Shared behaviour for every page of the full site. Each part only runs if its elements are on the page. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

/* Process notes: the first lines show; hovering the shoot (or the button) reveals the rest */
$$(".pair").forEach(pair => {
  const note = pair.querySelector(".note"); if (!note) return;
  const body = note.querySelector(".note-body"), btn = note.querySelector(".more");
  let pinned = false;
  const set = (open) => {
    note.classList.toggle("open", open);
    body.style.maxHeight = open ? body.scrollHeight + "px" : "";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Show less" : "Read the process";
  };
  const checkFit = () => note.classList.toggle("fits", body.scrollHeight <= body.clientHeight + 2 && !note.classList.contains("open"));
  checkFit(); window.addEventListener("resize", checkFit);
  btn.addEventListener("click", () => { pinned = !note.classList.contains("open"); set(pinned); });
  pair.addEventListener("mouseenter", () => { if (canHover.matches && !note.classList.contains("fits")) set(true); });
  pair.addEventListener("mouseleave", () => { if (canHover.matches && !pinned) set(false); });
});

/* Text that opens on hover (or with its button) */
$$(".reveal").forEach(box => {
  const rest = box.querySelector(".reveal-rest"), btn = box.querySelector(".more-r");
  let pinned = false;
  const set = (open) => {
    box.classList.toggle("open", open);
    rest.style.maxHeight = open ? rest.scrollHeight + "px" : "";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Show less" : "Read more";
  };
  btn.addEventListener("click", () => { pinned = !box.classList.contains("open"); set(pinned); });
  box.addEventListener("mouseenter", () => { if (canHover.matches) set(true); });
  box.addEventListener("mouseleave", () => { if (canHover.matches && !pinned) set(false); });
});

/* Videos play while on screen and pause when scrolled away (saves battery and data).
   Files only download when they come near the screen; until then the poster image shows. */
const film = $("#film"), toggle = $("#film-toggle");
let filmWanted = !reduceMotion;
const vids = $$("video.loop"); if (film) vids.push(film);
const load = (v) => { if (!v.getAttribute("src") && v.dataset.src) { v.src = v.dataset.src; v.preload = "auto"; } };
const onScreen = new Set();
const sync = (v) => {
  const want = onScreen.has(v) && (v === film ? filmWanted : !reduceMotion);
  if (want) { load(v); if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause();
};
if ("IntersectionObserver" in window) {
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { load(e.target); near.unobserve(e.target); } }), { rootMargin: "600px 0px" });
  const seen = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target); sync(e.target); }), { threshold: .2 });
  vids.forEach(v => { near.observe(v); seen.observe(v); });
} else vids.forEach(v => { load(v); onScreen.add(v); sync(v); });
if (film && toggle) {
  const setToggle = () => {
    const on = !film.paused;
    toggle.querySelector("span").textContent = on ? "Pause the footage" : "Play the footage";
    toggle.querySelector("use").setAttribute("href", on ? "#i-pause" : "#i-play");
  };
  film.addEventListener("play", setToggle); film.addEventListener("pause", setToggle); setToggle();
  toggle.addEventListener("click", () => { filmWanted = film.paused; if (filmWanted) { load(film); film.play().catch(() => {}); } else film.pause(); });
}

/* Single photos that open large: data-set names the set, data-photo the index */
$$("[data-photo]").forEach(b => b.addEventListener("click", () => openLB(+b.dataset.photo, SETS[b.dataset.set || "jr"])));

/* Photo walls: justified rows that keep each photo's shape */
const walls = $$(".wall[data-set]");
walls.forEach(wall => {
  const set = SETS[wall.dataset.set], label = wall.dataset.label || "photo";
  set.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "shot"; b.type = "button"; b.dataset.ar = p.ar;
    b.setAttribute("aria-label", "View " + label + " " + (i + 1) + " large: " + p.alt);
    b.innerHTML = '<img src="' + p.sm + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async">';
    b.addEventListener("click", () => openLB(i, set));
    wall.appendChild(b);
  });
});
function layoutWall(wall) {
  const W = wall.clientWidth - 1, gap = parseFloat(getComputedStyle(wall).columnGap) || 6;
  const target = W < 520 ? 150 : W < 900 ? 220 : W < 1500 ? 300 : 360;
  const place = (row, sum, last) => {
    let h = (W - gap * (row.length - 1)) / sum;
    if (last && h > target * 1.25) h = target;
    row.forEach(el => { el.style.width = Math.floor(h * el.dataset.ar) + "px"; el.style.height = Math.floor(h) + "px"; });
  };
  const rowH = (n, sum) => (W - gap * (n - 1)) / sum;
  let row = [], sum = 0, prev = [], prevSum = 0;
  [...wall.children].forEach(el => {
    const ar = +el.dataset.ar;
    if (row.length && (sum + ar) * target + gap * row.length >= W) {
      if (Math.abs(rowH(row.length + 1, sum + ar) - target) < Math.abs(rowH(row.length, sum) - target)) {
        row.push(el); place(row, sum + ar); prev = row; prevSum = sum + ar; row = []; sum = 0; return;
      }
      place(row, sum); prev = row; prevSum = sum; row = []; sum = 0;
    }
    row.push(el); sum += ar;
  });
  /* a single photo left over joins the row above instead of sitting alone */
  if (row.length === 1 && prev.length) place(prev.concat(row), prevSum + sum);
  else if (row.length) place(row, sum, true);
}
walls.forEach(w => {
  layoutWall(w);
  if ("ResizeObserver" in window) new ResizeObserver(() => layoutWall(w)).observe(w); else window.addEventListener("resize", () => layoutWall(w));
});

/* Contact: copy the address */
const copyBtn = $("#copy-mail");
if (copyBtn) copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("fauremedia@gmail.com"); copyBtn.textContent = "Copied"; }
  catch (e) { copyBtn.textContent = "Select the address to copy it"; }
  setTimeout(() => { copyBtn.textContent = "Copy address"; }, 2400);
});

/* Lightbox */
let lbIndex = 0, lastFocus = null, lbSet = [];
const lb = $("#lightbox");
function showLB() {
  const im = $("#lb-img");
  if (im.getAttribute("src") !== lbSet[lbIndex].src) { im.classList.add("loading"); im.onload = im.onerror = () => im.classList.remove("loading"); }
  im.src = lbSet[lbIndex].src; im.alt = lbSet[lbIndex].alt;
  $("#lb-cap").textContent = lbSet[lbIndex].cap || "";
}
function openLB(i, set) { if (!lb || !set) return; lastFocus = document.activeElement; lbSet = set; lbIndex = i; showLB(); lb.classList.add("open"); document.documentElement.style.overflow = "hidden"; $("#lb-close").focus(); }
function closeLB() { lb.classList.remove("open"); document.documentElement.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
function step(d) { lbIndex = (lbIndex + d + lbSet.length) % lbSet.length; showLB(); }
if (lb) {
  $("#lb-close").addEventListener("click", closeLB);
  $("#lb-prev").addEventListener("click", () => step(-1));
  $("#lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      const f = [$("#lb-close"), $("#lb-prev"), $("#lb-next")];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
}
