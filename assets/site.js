(() => {
  const $ = (s) => document.querySelector(s);

  /* Opening: the line rises, drops, waits at the low point and takes off (about 1.9 s).
     The first click, key or scroll skips it. */
  const root = document.documentElement;
  if (root.classList.contains("intro")) {
    const logo = $("#logo"), at = logo.getBoundingClientRect();
    const W = root.clientWidth, H = innerHeight, size = Math.min(W * 0.42, H * 0.42, 240);
    const cover = document.createElement("div"), fly = logo.cloneNode(true);
    cover.className = "cover";
    fly.removeAttribute("id");
    /* Its own mask: the one in the bar is hidden with the logo */
    fly.querySelector("clipPath").id = "fly-cut";
    fly.querySelector("g").setAttribute("clip-path", "url(#fly-cut)");
    fly.classList.add("fly");
    fly.style.width = fly.style.height = size + "px";
    document.body.append(cover, fly);
    logo.style.visibility = "hidden";
    root.classList.remove("intro");

    const all = [], run = (el, frames, o) => { const a = el.animate(frames, { fill: "both", ...o }); all.push(a); return a; };
    const [line, bar] = fly.querySelectorAll("g path"), out = "cubic-bezier(.16,1,.3,1)";
    line.style.strokeDasharray = bar.style.strokeDasharray = "1 2";
    run(line, [
      { offset: 0, strokeDashoffset: 1, easing: "cubic-bezier(.3,0,.3,1)" },
      { offset: 0.467, strokeDashoffset: 0.34, easing: "cubic-bezier(.4,0,.5,1)" },
      { offset: 0.65, strokeDashoffset: 0.174 },
      { offset: 0.715, strokeDashoffset: 0.166, easing: "cubic-bezier(.75,0,.5,1)" },
      { offset: 1, strokeDashoffset: 0 }
    ], { duration: 1370 });
    run(bar, [{ strokeDashoffset: 1, opacity: 0 }, { offset: 0.01, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { delay: 460, duration: 200, easing: "cubic-bezier(.3,0,.3,1)" });
    const go = 1440, mid = `translate(${(W - size) / 2}px,${(H - size) / 2}px)`;
    const move = run(fly, [{ transform: mid + " scale(1)" }, { transform: `translate(${at.left}px,${at.top}px) scale(${at.width / size})` }], { delay: go, duration: 480, easing: "cubic-bezier(.77,0,.175,1)" });
    run(cover, [{ opacity: 1 }, { opacity: 0 }], { delay: go + 160, duration: 340, easing: "ease" });
    run($(".name span"), [{ opacity: 0, transform: "translateX(-8px)" }, { opacity: 1, transform: "none" }], { delay: go + 330, duration: 260, easing: out });
    run($("main"), [{ transform: "translateY(12px)" }, { transform: "none" }], { delay: go + 160, duration: 500, easing: out });

    const skipOn = ["pointerdown", "keydown", "wheel", "touchmove", "resize"];
    const skip = () => all.forEach((a) => a.finish());
    skipOn.forEach((e) => addEventListener(e, skip, { passive: true }));
    move.finished.then(() => { logo.style.visibility = ""; fly.remove(); });
    Promise.all(all.map((a) => a.finished)).then(() => {
      cover.remove();
      all.forEach((a) => a.cancel());
      skipOn.forEach((e) => removeEventListener(e, skip));
    });
  }

  /* Phone menu */
  const menu = $(".menu"), links = $("#links");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Menu";
  };
  menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", () => setMenu(false));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menu.focus(); }
  });

  /* Message field: the typed text goes into the email the button opens */
  const msg = $("#msg"), send = $("#msg-send");
  if (msg) {
    const mailto = send.getAttribute("href");
    const sync = () => {
      const text = msg.value.trim();
      send.href = mailto + (text ? "&body=" + encodeURIComponent(text) : "");
    };
    msg.addEventListener("input", sync);
    msg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); sync(); send.click(); }
    });
    sync();
  }

  /* Copy the email address */
  document.querySelectorAll("[data-copy]").forEach((b) => {
    const label = b.querySelector("span"), rest = label.textContent;
    let timer;
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = "Address copied"; }
      catch { label.textContent = "Copy failed"; }
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = rest; }, 1800);
    });
  });

  /* Sliding boxes.
     The row alternates horizontal and vertical boxes: H V H V H...
     Even boxes are horizontal, one per project. Moving by two boxes puts the
     next project in the centre. The vertical box that travels from the right
     side to the left side fades to the new project on the way, so the three
     middle boxes always belong together once the row stops. */
  const strip = $("#strip");
  if (!strip) return;
  const N = PROJECTS.length, H = 1.5, V = 0.8, COUNT = 9;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const wrapN = (i) => ((i % N) + N) % N;
  let pos = 0, target = 0, raf = 0, base = 0;
  const boxes = [];

  const media = (p, side) => {
    const i = wrapN(p), src = PROJECTS[i][side], layer = document.createElement("div");
    layer.className = "layer";
    if (src) {
      const video = src.endsWith(".mp4"), el = document.createElement(video ? "video" : "img");
      if (video) { el.muted = el.loop = el.playsInline = true; el.autoplay = !calm.matches; } else el.alt = "";
      el.draggable = false;
      el.src = src;
      layer.append(el);
    } else {
      const ph = document.createElement("div");
      ph.className = "ph t" + (i % 5) + (side === "main" ? "" : " side");
      ph.innerHTML = "<span></span><span></span>";
      ph.children[0].textContent = PROJECTS[i].name;
      ph.children[1].textContent = side === "main" ? "Horizontal, 3:2" : "Vertical, 4:5";
      layer.append(ph);
    }
    return layer;
  };

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement("div");
    el.className = "box";
    strip.append(el);
    boxes.push({ el, k: null, top: null });
  }

  const fill = (b, k) => {
    b.k = k;
    b.top = null;
    if (k % 2 === 0) b.el.replaceChildren(media(k / 2, "main"));
    else {
      b.top = media((k + 1) / 2, "left");
      b.el.replaceChildren(media((k - 1) / 2, "right"), b.top);
    }
  };

  const place = () => {
    const W = strip.clientWidth;
    const h0 = Math.min(W * (W < 680 ? 0.7 : W < 1000 ? 0.54 : 0.46), 1040) / H;
    const step = h0 * 0.155;
    strip.style.height = h0 + "px";
    const size = (k) => {
      const h = h0 - step * Math.min(Math.abs(k - pos), 3);
      return { h, w: h * (k % 2 === 0 ? H : V) };
    };
    const first = Math.round(pos) - (COUNT - 1) / 2;
    const row = [];
    for (let i = 0; i < COUNT; i++) row.push({ k: first + i, ...size(first + i) });
    let x = 0;
    row.forEach((r) => { r.x = x; x += r.w; });
    const lo = Math.floor(pos), f = pos - lo;
    const mid = (k) => { const r = row[k - first]; return r.x + r.w / 2; };
    const shift = W / 2 - (f ? mid(lo) * (1 - f) + mid(lo + 1) * f : mid(lo));
    row.forEach((r) => {
      const b = boxes[((r.k % COUNT) + COUNT) % COUNT];
      if (b.k !== r.k) fill(b, r.k);
      b.el.style.width = r.w + 0.6 + "px";
      b.el.style.height = r.h + "px";
      b.el.style.transform = `translate3d(${r.x + shift}px,0,0)`;
      if (b.top) {
        const q = Math.min(1, Math.max(0, ((pos - r.k + 1) / 2 - 0.25) * 2));
        b.top.style.opacity = q * q * (3 - 2 * q);
      }
    });
  };

  const label = () => {
    const i = wrapN(Math.round(target / 2)), p = PROJECTS[i];
    $("#now-name").textContent = p.name;
    $("#now-type").textContent = p.type;
    $("#now-year").textContent = p.year;
    $("#now-count").textContent = `${i + 1} of ${N}`;
  };

  const go = (to) => {
    target = to;
    label();
    cancelAnimationFrame(raf);
    if (calm.matches) { pos = to; place(); return; }
    const from = pos, start = performance.now(), ms = 1000;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / ms));
      pos = p === 1 ? to : from + (to - from) * (1 - Math.pow(1 - p, 4));
      place();
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  /* Moves on its own until the visitor takes over */
  const toggle = $("#toggle"), now = $("#now");
  let playing = !calm.matches, hover = false, seen = true;
  const setPlay = (on) => {
    playing = on;
    toggle.setAttribute("aria-label", on ? "Pause the slides" : "Play the slides");
    toggle.querySelector("use").setAttribute("href", on ? "#i-pause" : "#i-play");
    now.setAttribute("aria-live", on ? "off" : "polite");
  };
  setInterval(() => { if (playing && !hover && !drag && seen && !document.hidden) go(target + 2); }, 5000);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(strip);
  const user = (d) => { setPlay(false); go(target + d); };
  $("#prev").addEventListener("click", () => user(-2));
  $("#next").addEventListener("click", () => user(2));
  toggle.addEventListener("click", () => setPlay(!playing));
  strip.addEventListener("pointerenter", (e) => { hover = e.pointerType === "mouse"; });
  strip.addEventListener("pointerleave", () => { hover = false; });
  strip.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); user(-2); }
    if (e.key === "ArrowRight") { e.preventDefault(); user(2); }
  });

  /* Drag or swipe; a click on a side box goes that way */
  let drag = null;
  strip.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    cancelAnimationFrame(raf);
    drag = { x: e.clientX, from: pos, id: e.pointerId, t: performance.now(), moved: false };
    strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6 && !drag.moved) { drag.moved = true; setPlay(false); strip.classList.add("drag"); }
    if (!drag.moved) return;
    pos = drag.from - Math.max(-2, Math.min(2, dx / (strip.clientHeight * 1.15)));
    place();
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag, dx = e.clientX - d.x;
    drag = null;
    strip.classList.remove("drag");
    if (e.type === "pointercancel") return go(target);
    if (d.moved) {
      const fast = Math.abs(dx) / (performance.now() - d.t) > 0.4;
      const far = Math.abs(pos - target) > 0.6;
      return go(fast || far ? target + (dx < 0 ? 2 : -2) : target);
    }
    const r = strip.getBoundingClientRect(), off = e.clientX - r.left - r.width / 2;
    if (Math.abs(off) > r.height * H / 2) user(off > 0 ? 2 : -2); else go(target);
  };
  strip.addEventListener("pointerup", drop);
  strip.addEventListener("pointercancel", drop);

  setPlay(playing);
  label();
  place();
  new ResizeObserver(place).observe(strip);
})();
