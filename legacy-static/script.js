(() => {
  const C = window.EIPW;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- toast ---------- */
  const toast = $("#toast");
  let toastTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  /* ---------- config links ---------- */
  $$("[data-link]").forEach((a) => {
    const url = C.links[a.dataset.link];
    if (url && url !== "#") {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        say("Link coming soon — stay tuned!");
      });
    }
  });
  $("#prizePool").textContent = C.prizePool;

  /* ---------- CAP cards ---------- */
  const capGrid = $("#capGrid");
  C.caps.forEach((c) => {
    const el = document.createElement("article");
    if (c.tba || !c.poster) {
      el.className = "cap-mystery reveal";
      el.innerHTML = `<svg class="m-wheel" aria-hidden="true"><use href="#wheel"/></svg>
        <div class="m-q" aria-hidden="true">?</div>
        <div class="m-copy"><span class="cap-chip">${c.label || "CAP"}</span>
          <h3>To be <em>revealed.</em></h3>
          <p>Another name joins the panel soon. Keep an eye on this space.</p></div>
        <span class="m-soon">Revealing soon</span>`;
    } else {
      const first = c.first || c.name.split(" ")[0];
      const last = c.last || c.name.split(" ").slice(1).join(" ");
      const rows = (c.highlights || []).map((h) =>
        `<li><b>${h.role}</b><span>${h.event}</span></li>`).join("");
      el.className = "cap-feature reveal";
      el.innerHTML = `<div class="cap-poster">
          <button class="cap-frame" data-lightbox="${c.poster}" aria-label="View ${c.name} poster">
            <img src="${c.poster}" alt="${c.name} — ${c.label}, EIPW 2.0 poster" loading="lazy">
          </button>
          <span class="cap-zoom">Tap poster to enlarge</span>
        </div>
        <div class="cap-info">
          <span class="cap-chip">${c.label}</span>
          <h3 class="cap-name"><span class="n1">${first}</span><span class="n2">${last}</span></h3>
          <p class="cap-role">Chief Adjudicator Panel · EIPW 2.0</p>
          ${rows ? `<p class="cap-sub">Highlights</p><ul class="hl">${rows}</ul>` : ""}
        </div>`;
    }
    capGrid.appendChild(el);
  });

  /* ---------- contacts ---------- */
  const contactGrid = $("#contactGrid");
  C.contacts.forEach((p) => {
    const digits = p.phone.replace(/\D/g, "");
    const el = document.createElement("div");
    el.className = "person reveal";
    el.innerHTML = `<span>${p.role}</span><h3>${p.name}</h3><p>${p.phone}</p>
      <div class="acts">
        <a class="btn btn-call" href="tel:+${digits}">Call</a>
        <a class="btn btn-wa" href="https://wa.me/${digits}" target="_blank" rel="noopener">WhatsApp</a>
      </div>`;
    contactGrid.appendChild(el);
  });

  /* ---------- countdown ---------- */
  const target = new Date(C.eventStart).getTime();
  const cd = $("#countdown");
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const d = target - Date.now();
    if (d <= 0) {
      cd.classList.add("live");
      cd.innerHTML = `<span class="live-msg">EIPW 2.0 is live! 🎉</span>`;
      return clearInterval(timer);
    }
    $("#cd-d").textContent = pad(Math.floor(d / 864e5));
    $("#cd-h").textContent = pad(Math.floor(d / 36e5) % 24);
    $("#cd-m").textContent = pad(Math.floor(d / 6e4) % 60);
    $("#cd-s").textContent = pad(Math.floor(d / 1e3) % 60);
  };
  const timer = setInterval(tick, 1000);
  tick();

  /* ---------- modals ---------- */
  const sched = $("#scheduleModal");
  const lb = $("#lightbox");
  let lastFocus;
  const open = (m) => { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = "hidden"; $("[data-close]", m).focus(); };
  const close = (m) => { m.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };

  const tabs = $("#schedTabs");
  const body = $("#schedBody");
  const foot = $("#schedFoot");
  const hasSched = !!(C.schedule && C.schedule.length);
  const days = hasSched
    ? C.schedule.map((d, i) => ({ num: d.num || pad(i + 1), day: d.day, date: d.date || "", items: d.items }))
    : [{ num: "05", day: "Saturday", date: "5 December", items: null },
       { num: "06", day: "Sunday", date: "6 December", items: null }];

  const showDay = (i) => {
    $$(".sch-tab", tabs).forEach((t, n) => t.setAttribute("aria-selected", n === i));
    const d = days[i];
    if (!d.items) {
      body.innerHTML = `<ol class="tl ghost" aria-hidden="true">${[70, 54, 62, 48].map((w) =>
        `<li><i class="bar" style="width:90px"></i><i class="bar tall" style="width:${w}%"></i><i class="bar" style="width:${w - 18}%"></i></li>`).join("")}</ol>`;
    } else {
      body.innerHTML = `<ol class="tl">${d.items.map((it) =>
        `<li><time>${it.time}</time><h4>${it.title}</h4>${it.note ? `<p>${it.note}</p>` : ""}</li>`).join("")}</ol>`;
    }
    body.classList.remove("swap"); void body.offsetWidth; body.classList.add("swap");
  };
  tabs.innerHTML = days.map((d) =>
    `<button class="sch-tab" role="tab" type="button"><b>${d.num}</b><span>${d.day}<small>${d.date}</small></span></button>`).join("");
  tabs.addEventListener("click", (e) => {
    const t = e.target.closest(".sch-tab");
    if (t) showDay($$(".sch-tab", tabs).indexOf(t));
  });
  const ig = C.links.instagram;
  foot.innerHTML = hasSched
    ? `<p>All times in IST unless stated otherwise.</p>`
    : `<p><b>Rounds &amp; timings drop soon.</b> Follow Kronicle to catch the schedule first.</p>
       ${ig ? `<a class="btn btn-rust" href="${ig}" target="_blank" rel="noopener">Follow <span aria-hidden="true">↗</span></a>` : ""}`;
  showDay(0);

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-schedule]")) return open(sched);
    const lbTrigger = e.target.closest("[data-lightbox]");
    if (lbTrigger) {
      $("#lightboxImg").src = lbTrigger.dataset.lightbox;
      return open(lb);
    }
    const modal = e.target.closest(".modal");
    if (modal && (e.target.closest("[data-close]") || e.target === modal)) close(modal);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$(".modal").filter((m) => !m.hidden).forEach(close);
  });

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const burger = $("#burger");
  const links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  burger.addEventListener("click", () => {
    const o = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); }
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
})();
