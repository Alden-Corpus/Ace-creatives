(function () {
  const S = window.SITE, CATS = window.CATEGORIES, RESULTS = window.RESULTS;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const thumb = (id, w = 600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  const player = (id) => `https://drive.google.com/file/d/${id}/preview`;

  /* ---------- Site info ---------- */
  document.querySelectorAll('[data-site="logo"]').forEach((el) => (el.innerHTML = esc(S.logo).replace(/\.$/, '<b class="logo-dot">.</b>')));
  document.querySelectorAll('[data-site="name"]').forEach((el) => (el.textContent = el.tagName === "EM" ? S.name.split(" ")[0] : S.name));
  $("#year").textContent = new Date().getFullYear();
  const email = $("#emailLink"); email.textContent = S.email; email.href = `mailto:${S.email}`;
  if (S.whatsapp) {
    const wa = $("#waLink"); wa.textContent = `WhatsApp · ${S.whatsapp}`;
    wa.href = `https://wa.me/${S.whatsapp.replace(/\D/g, "")}`;
  } else $("#waItem").remove();

  // Photo: show SITE.photo if it loads, otherwise keep initials
  const img = new Image();
  img.onload = () => { const box = $("#aboutPhoto"); box.innerHTML = ""; img.alt = S.name; box.appendChild(img); };
  img.src = S.photo;

  /* ---------- Cards ---------- */
  const lookup = {};
  CATS.forEach((c) => c.items.forEach(([id, title]) => (lookup[id] = { id, title, cat: c.title, type: c.type || "video" })));

  function card(item) {
    return `<div class="vcard ${item.type === "image" ? "image" : ""}" data-id="${item.id}" tabindex="0" role="button" aria-label="Play ${esc(item.title)}">
      <div class="thumb"><img loading="lazy" src="${thumb(item.id)}" alt="${esc(item.title)}" referrerpolicy="no-referrer" /><span class="play"></span></div>
      <div class="meta"><span class="mono">${esc(item.cat)}</span><h4>${esc(item.title)}</h4></div>
    </div>`;
  }

  // Hero
  $("#heroCards").innerHTML = window.HERO_VIDEOS.map((id) => lookup[id] && card(lookup[id])).join("");

  // Counters
  const videoCount = Object.values(lookup).filter((i) => i.type === "video").length;
  countUp($("#statSamples"), Object.keys(lookup).length);
  countUp($("#statFormats"), CATS.length);
  function countUp(el, to) {
    let n = 0; const step = Math.max(1, Math.round(to / 40));
    const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if (n >= to) clearInterval(t); }, 30);
  }

  // Marquee
  const words = CATS.map((c) => `<span>${esc(c.title)}</span>`).join("");
  $("#marquee").innerHTML = words + words;

  // Results
  $("#results-grid").innerHTML = RESULTS.map((r) => `
    <div class="rcard reveal">
      <span class="mono">${esc(r.label)}</span>
      <div class="pair">
        <div><div class="big">${esc(r.hook)}</div><span class="mono">Hook rate</span></div>
        <div><div class="big">${esc(r.hold)}</div><span class="mono">Hold rate</span></div>
      </div>
      <div class="extra">${r.extra.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
      <button data-proof="${r.proof}">View full stats →</button>
    </div>`).join("");

  // Chips + rows
  $("#chips").innerHTML = `<button class="chip active" data-filter="all">All Projects</button>` +
    CATS.map((c) => `<button class="chip" data-filter="${c.id}">${esc(c.title)}</button>`).join("");

  $("#rows").innerHTML = CATS.map((c) => `
    <div class="row reveal" data-cat="${c.id}">
      <div class="row-head">
        <div><span class="mono"><i class="dot"></i>${esc(c.title)}</span><span class="mono count">${c.items.length}</span></div>
        <div class="arrows"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div>
      </div>
      <div class="track">${c.items.map(([id]) => card(lookup[id])).join("")}</div>
    </div>`).join("");

  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.filter;
    document.querySelectorAll(".row").forEach((r) => (r.style.display = f === "all" || r.dataset.cat === f ? "" : "none"));
  });

  document.addEventListener("click", (e) => {
    const a = e.target.closest(".arrows button");
    if (a) { const tr = a.closest(".row").querySelector(".track"); tr.scrollBy({ left: a.dataset.dir * tr.clientWidth * 0.8, behavior: "smooth" }); }
  });

  /* ---------- Modal ---------- */
  const modal = $("#modal"), body = $("#modalBody"), mTitle = $("#modalTitle");
  function open(html, title, wide) {
    body.className = "modal-body" + (wide ? " wide" : "");
    body.innerHTML = html; mTitle.textContent = title || "";
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function close() {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    body.innerHTML = ""; document.body.style.overflow = "";
  }
  function openItem(id) {
    const it = lookup[id]; if (!it) return;
    if (it.type === "image") open(`<img src="${thumb(id, 1600)}" alt="${esc(it.title)}" referrerpolicy="no-referrer" />`, it.title, true);
    else open(`<iframe src="${player(id)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`, it.title);
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".vcard"); if (c) return openItem(c.dataset.id);
    const p = e.target.closest("[data-proof]"); if (p) return open(`<img src="${thumb(p.dataset.proof, 1200)}" alt="Ads Manager stats" referrerpolicy="no-referrer" />`, "Ads Manager screenshot", true);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Enter" && e.target.classList.contains("vcard")) openItem(e.target.dataset.id);
  });
  $("#modalClose").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

  /* ---------- Contact form (delivered to S.email via FormSubmit) ---------- */
  const form = $("#contactForm"), status = $("#formStatus"), sendBtn = form.querySelector("button[type=submit]");
  const setStatus = (html, kind) => { status.innerHTML = html; status.className = "form-status " + (kind || ""); };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get("_honey")) return; // spam bot
    const name = f.get("name"), from = f.get("email"), message = f.get("message");
    const fallback = `mailto:${S.email}?subject=${encodeURIComponent(`Project inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${from})`)}`;
    sendBtn.disabled = true; setStatus("Sending…");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${S.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email: from, message, _subject: `New project inquiry from ${name}`, _replyto: from, _template: "table" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || res.statusText);
      form.reset();
      setStatus("Thanks! Your message was sent — I'll reply within 24 hours.", "ok");
    } catch (err) {
      setStatus(`Sorry, that didn't go through. Please email me directly at <a href="${fallback}">${esc(S.email)}</a>${S.whatsapp ? " or message me on WhatsApp" : ""}.`, "err");
    } finally {
      sendBtn.disabled = false;
    }
  });

  /* ---------- Reveal + active nav ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => en.isIntersecting && en.target.classList.add("in")), { threshold: 0.12 });
  document.querySelectorAll(".reveal, .section .h2, .step").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["results", "work", "about", "contact"].forEach((id) => spy.observe(document.getElementById(id)));
})();
