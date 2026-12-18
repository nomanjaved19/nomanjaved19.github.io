// Renders the game cards from window.PROJECTS. YouTube videos load only when clicked;
// short local clips (p.video) loop muted while on screen.

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Turn a .video element into a click-to-play YouTube thumbnail.
function setupVideo(box, youtubeId, title) {
  box.setAttribute("role", "button");
  box.setAttribute("tabindex", "0");
  box.setAttribute("aria-label", "Play video: " + title);
  box.style.backgroundImage = "url('https://i.ytimg.com/vi/" + youtubeId + "/hqdefault.jpg')";
  box.appendChild(el("span", "play"));
  const start = () => playVideo(box, youtubeId);
  box.addEventListener("click", start);
  box.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); start(); } });
}

function playVideo(cardEl, youtubeId) {
  if (cardEl.querySelector("iframe")) return;
  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/" + youtubeId + "?autoplay=1&rel=0";
  frame.title = cardEl.getAttribute("aria-label") || "Video";
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  cardEl.replaceChildren(frame);
  cardEl.removeAttribute("role");
  cardEl.removeAttribute("tabindex");
}

// A short muted clip hosted with the site. It loads and plays only while on screen;
// with reduced motion it stays on its poster and shows controls instead.
function makeLoop(src, poster, title) {
  const v = document.createElement("video");
  v.className = "loop";
  v.muted = true;
  v.setAttribute("muted", "");
  v.loop = true;
  v.playsInline = true;
  v.preload = "none";
  if (poster) v.poster = poster;
  v.src = src;
  v.setAttribute("aria-label", "Gameplay clip: " + title);
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.controls = true;
  } else if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) v.play().catch(() => { v.controls = true; });
        else v.pause();
      }
    }, { threshold: 0.25 }).observe(v);
  } else {
    v.autoplay = true;
  }
  return v;
}

function renderProjects(list, containerId, compact) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(list)) return;
  for (const p of list) {
    const card = el("article", "card");
    card.id = p.id;

    if (p.youtubeId) {
      const box = el("div", "video");
      setupVideo(box, p.youtubeId, p.title);
      card.appendChild(box);
    } else if (p.video) {
      card.appendChild(makeLoop(p.video, p.poster, p.title));
    } else if (p.image) {
      const img = el("img");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      img.style.width = "100%";
      card.appendChild(img);
    } else {
      const ph = el("div", "placeholder", p.title);
      ph.style.background = p.color || "#2a3242";
      card.appendChild(ph);
    }

    const body = el("div", "card-body");
    body.appendChild(el("h4", "", p.title));
    body.appendChild(el("div", "role", p.role));
    body.appendChild(el("p", "summary", p.summary));
    if (!compact || p.result) body.appendChild(el("p", "result", p.result));
    const tags = el("ul", "tags");
    for (const t of p.tags || []) tags.appendChild(el("li", "", t));
    body.appendChild(tags);
    // Every video card keeps a plain YouTube link, in case the embed stops working
    const linkList = (p.links || []).slice();
    if (p.youtubeId && !linkList.some((l) => l.url.includes(p.youtubeId))) {
      linkList.unshift({ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=" + p.youtubeId });
    }
    if (linkList.length) {
      const links = el("div", "links");
      for (const l of linkList) {
        const a = el("a", "", l.label + " ↗");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        links.appendChild(a);
      }
      body.appendChild(links);
    }
    card.appendChild(body);
    container.appendChild(card);
  }
}

// Hero showreel: a YouTube box (data-youtube) or a local muted loop with a sound button
document.querySelectorAll(".showreel[data-youtube]").forEach((box) => {
  setupVideo(box, box.dataset.youtube, box.dataset.title || "Showreel");
});

document.querySelectorAll(".showreel-wrap").forEach((wrap) => {
  const v = wrap.querySelector("video");
  const btn = wrap.querySelector(".sound-toggle");
  if (!v) return;
  v.muted = true; // browsers only autoplay muted video
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    v.controls = true;
  } else if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) v.play().catch(() => { v.controls = true; });
        else v.pause();
      }
    }, { threshold: 0.25 }).observe(v);
  } else {
    v.autoplay = true;
    v.play().catch(() => {});
  }
  if (btn && !reduce) {
    btn.hidden = false;
    btn.addEventListener("click", () => {
      v.muted = !v.muted;
      btn.textContent = v.muted ? "🔇" : "🔊";
      btn.setAttribute("aria-pressed", String(!v.muted));
      btn.setAttribute("aria-label", v.muted ? "Turn sound on" : "Turn sound off");
      if (!v.muted && v.paused) v.play().catch(() => {});
    });
  }
});

if (window.PROJECTS) {
  renderProjects(window.PROJECTS.featured, "featured", false);
  renderProjects(window.PROJECTS.also, "also", true);
}
