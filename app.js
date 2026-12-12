/* ==========================================================================
   PHY 0533 1203D — Interactive Digital Textbook Engine
   Handles: Chapter Assembly, KaTeX Math + Copy LaTeX, 5 Interactive Physics
   Simulations, Quick Quizzes, Live Highlighting Search, Study Progress,
   Paper Themes, Revision Mode, and Expand/Collapse All.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEYS = {
    theme: "phy0533_theme",
    progress: "phy0533_studied_sections"
  };

  /* ------------------------------------------------------------------------
     1. Assemble Modular Chapters from window.BOOK_CHAPTERS
     ------------------------------------------------------------------------ */
  const container = document.getElementById("chapters-container");
  const chapterKeys = ["ch0", "ch1", "ch2", "ch3", "ch4"];
  const loadedHtml = [];

  chapterKeys.forEach((key) => {
    if (window.BOOK_CHAPTERS && typeof window.BOOK_CHAPTERS[key] === "string") {
      loadedHtml.push(window.BOOK_CHAPTERS[key]);
    }
  });

  if (loadedHtml.length > 0) {
    container.innerHTML = loadedHtml.join("\n");
  } else {
    container.innerHTML = `
      <article class="chapter">
        <div class="chapter-header">
          <p class="chapter-unit">Modular Textbook Engine Ready</p>
          <h2 class="chapter-title">Awaiting Chapter Modules (chapters/ch0.js – ch4.js)</h2>
        </div>
        <p>Place the generated chapter scripts inside the <code>chapters/</code> directory and reload <code>index.html</code>.</p>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Render KaTeX Mathematics & Attach "Copy LaTeX" Buttons
     ------------------------------------------------------------------------ */
  function renderMathAndCopyButtons(rootEl) {
    if (window.renderMathInElement) {
      window.renderMathInElement(rootEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }

    rootEl.querySelectorAll(".katex-display").forEach((displayBlock) => {
      if (displayBlock.querySelector(".copy-tex-btn")) return;
      const annotation = displayBlock.querySelector('annotation[encoding="application/x-tex"]');
      if (!annotation) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-tex-btn";
      btn.textContent = "Copy LaTeX";
      btn.title = "Copy raw TeX equation to clipboard";

      btn.addEventListener("click", async () => {
        const tex = annotation.textContent.trim();
        try {
          await navigator.clipboard.writeText(tex);
          btn.textContent = "Copied!";
        } catch {
          const ta = document.createElement("textarea");
          ta.value = tex;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          btn.textContent = "Copied!";
        }
        setTimeout(() => {
          btn.textContent = "Copy LaTeX";
        }, 1400);
      });

      displayBlock.appendChild(btn);
    });
  }

  renderMathAndCopyButtons(document.body);

  /* ------------------------------------------------------------------------
     3. Paper Theme Switcher (Ivory / Sepia / Dark)
     ------------------------------------------------------------------------ */
  const themeBtns = [...document.querySelectorAll(".theme-btn")];
  function applyTheme(themeName) {
    const valid = ["ivory", "sepia", "dark"].includes(themeName) ? themeName : "ivory";
    document.documentElement.setAttribute("data-theme", valid);
    themeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.setTheme === valid);
    });
    try {
      localStorage.setItem(STORAGE_KEYS.theme, valid);
    } catch {}
    // Redraw canvases so canvas stroke colors adapt to theme
    window.dispatchEvent(new Event("book-theme-changed"));
  }

  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme) applyTheme(savedTheme);
  } catch {}

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
  });

  /* ------------------------------------------------------------------------
     4. Revision Mode, Expand/Collapse All, Print & Mobile Drawer
     ------------------------------------------------------------------------ */
  const revBtn = document.getElementById("revBtn");
  revBtn.addEventListener("click", () => {
    const isRev = document.body.classList.toggle("rev");
    revBtn.setAttribute("aria-pressed", String(isRev));
  });

  const expandAllBtn = document.getElementById("expandAllBtn");
  expandAllBtn.addEventListener("click", () => {
    const allDetails = [...document.querySelectorAll("#book-root details")];
    const shouldOpen = expandAllBtn.getAttribute("aria-pressed") !== "true";
    allDetails.forEach((d) => {
      d.open = shouldOpen;
    });
    expandAllBtn.setAttribute("aria-pressed", String(shouldOpen));
    expandAllBtn.textContent = shouldOpen ? "Collapse All" : "Expand All";
  });

  document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
  });

  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  menuBtn.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("drawer-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  sidebar.addEventListener("click", (e) => {
    if (e.target.closest("a") && window.innerWidth <= 960) {
      document.body.classList.remove("drawer-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------------------
     5. Reading Progress Tracker ("Mark as Studied" in localStorage)
     ------------------------------------------------------------------------ */
  let studiedSet = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.progress) || "[]");
    if (Array.isArray(raw)) studiedSet = new Set(raw);
  } catch {}

  const sectionBlocks = [...document.querySelectorAll(".section-block[id]")];
  const tocSubLinks = [...document.querySelectorAll("#tocNav .toc-subs a")];

  function updateProgressUI() {
    const total = tocSubLinks.length || sectionBlocks.length || 24;
    let completed = 0;
    tocSubLinks.forEach((link) => {
      const id = link.dataset.target;
      const done = studiedSet.has(id);
      link.classList.toggle("studied-link", done);
      if (done) completed++;
    });

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    document.getElementById("progressText").textContent = `${completed} / ${total} (${pct}%)`;
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressBarWrap").setAttribute("aria-valuenow", String(pct));
  }

  sectionBlocks.forEach((sec) => {
    const secId = sec.id;
    const headRow = sec.querySelector(".section-head-row");
    if (!headRow) return;

    const label = document.createElement("label");
    label.className = "study-check-label";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = studiedSet.has(secId);
    label.classList.toggle("is-studied", checkbox.checked);

    const span = document.createElement("span");
    span.textContent = checkbox.checked ? "Studied" : "Mark as Studied";

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        studiedSet.add(secId);
        span.textContent = "Studied";
        label.classList.add("is-studied");
      } else {
        studiedSet.delete(secId);
        span.textContent = "Mark as Studied";
        label.classList.remove("is-studied");
      }
      try {
        localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify([...studiedSet]));
      } catch {}
      updateProgressUI();
    });

    label.appendChild(checkbox);
    label.appendChild(span);
    headRow.appendChild(label);
  });

  updateProgressUI();

  /* ------------------------------------------------------------------------
     6. Enhanced Live Search with Safe Text Highlighting & TOC Filtering
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchStats = document.getElementById("searchStats");

  function clearHighlights(root) {
    root.querySelectorAll("mark.search-hit").forEach((mark) => {
      const parent = mark.parentNode;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
  }

  function highlightMatches(root, query) {
    if (!query || query.length < 2) return 0;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    let count = 0;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest(".katex, script, style, button, input, select, textarea, mark")) {
          return NodeFilter.FILTER_REJECT;
        }
        return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((textNode) => {
      const parts = textNode.nodeValue.split(regex);
      if (parts.length <= 1) return;
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (part.toLowerCase() === query.toLowerCase()) {
          const mark = document.createElement("mark");
          mark.className = "search-hit";
          mark.textContent = part;
          frag.appendChild(mark);
          count++;
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      textNode.parentNode.replaceChild(frag, textNode);
    });

    return count;
  }

  function runSearch() {
    const rawTerm = searchInput.value.trim();
    const term = rawTerm.toLowerCase();
    clearSearchBtn.hidden = rawTerm.length === 0;

    clearHighlights(container);

    if (!term) {
      sectionBlocks.forEach((sec) => sec.classList.remove("off"));
      tocSubLinks.forEach((link) => link.classList.remove("off"));
      searchStats.textContent = "";
      return;
    }

    let matchedSections = 0;
    sectionBlocks.forEach((sec) => {
      const match = sec.textContent.toLowerCase().includes(term);
      sec.classList.toggle("off", !match);
      if (match) matchedSections++;
      const tocLink = document.querySelector(`#tocNav a[data-target="${sec.id}"]`);
      if (tocLink) tocLink.classList.toggle("off", !match);
    });

    const hitCount = highlightMatches(container, rawTerm);
    searchStats.textContent = `${matchedSections} section(s), ${hitCount} highlight(s)`;
  }

  searchInput.addEventListener("input", runSearch);
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    runSearch();
    searchInput.focus();
  });

  /* ------------------------------------------------------------------------
     7. Scroll-Spy Active TOC Highlight & Floating Back-to-Top Button
     ------------------------------------------------------------------------ */
  const allTocLinks = [...document.querySelectorAll("#tocNav a")];
  const spyTargets = [...document.querySelectorAll(".chapter[id], .section-block[id]")];

  if ("IntersectionObserver" in window && spyTargets.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            allTocLinks.forEach((a) => {
              a.setAttribute("aria-current", a.dataset.target === id ? "true" : "false");
            });
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    spyTargets.forEach((el) => spyObserver.observe(el));
  }

  const backToTop = document.getElementById("backToTop");
  window.addEventListener(
    "scroll",
    () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    },
    { passive: true }
  );
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     8. Interactive Quick Quiz Grader
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-quiz]").forEach((quizEl) => {
    quizEl.querySelectorAll(".quiz-q").forEach((qEl) => {
      const correctIdx = Number(qEl.dataset.answer);
      const explanation = qEl.dataset.explanation || "";
      const options = [...qEl.querySelectorAll(".quiz-opt")];
      const feedback = qEl.querySelector(".quiz-feedback");

      options.forEach((optBtn, idx) => {
        optBtn.addEventListener("click", () => {
          options.forEach((b, i) => {
            b.classList.remove("is-correct", "is-wrong");
            if (i === correctIdx) b.classList.add("is-correct");
          });
          if (idx === correctIdx) {
            feedback.textContent = `✓ Correct. ${explanation}`;
          } else {
            optBtn.classList.add("is-wrong");
            feedback.textContent = `✗ Not quite. ${explanation}`;
          }
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. Interactive Physics Simulation Labs (Canvas Widgets)
     ------------------------------------------------------------------------ */
  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      ink: cs.getPropertyValue("--ink").trim() || "#1a1d20",
      muted: cs.getPropertyValue("--muted").trim() || "#525960",
      accent: cs.getPropertyValue("--accent").trim() || "#164e63",
      warn: cs.getPropertyValue("--warn-border").trim() || "#9f2d20",
      rule: cs.getPropertyValue("--rule").trim() || "#d5d0c5"
    };
  }

  // LAB 1 (Ch 1): Projectile Motion & Complementary Angle Lab
  document.querySelectorAll('[data-sim="projectile"]').forEach((mount) => {
    mount.innerHTML = `
      <div class="sim-header">
        <span class="sim-title">Interactive Lab 1.1 — Projectile Trajectory &amp; Complementary Angle Explorer</span>
        <span class="sim-badge">g = 9.81 m/s²</span>
      </div>
      <div class="sim-canvas-wrap"><canvas width="680" height="240"></canvas></div>
      <div class="sim-controls">
        <div class="sim-control-item">
          <label><span>Launch Speed v₀</span><span data-val="v0">30 m/s</span></label>
          <input type="range" data-in="v0" min="10" max="50" step="1" value="30">
        </div>
        <div class="sim-control-item">
          <label><span>Launch Angle θ₀</span><span data-val="ang">35°</span></label>
          <input type="range" data-in="ang" min="5" max="85" step="1" value="35">
        </div>
      </div>
      <div class="sim-readout" data-readout></div>
    `;
    const canvas = mount.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const v0In = mount.querySelector('[data-in="v0"]');
    const angIn = mount.querySelector('[data-in="ang"]');
    const v0Val = mount.querySelector('[data-val="v0"]');
    const angVal = mount.querySelector('[data-val="ang"]');
    const readout = mount.querySelector("[data-readout]");

    function draw() {
      const c = getThemeColors();
      const v0 = Number(v0In.value);
      const deg = Number(angIn.value);
      const compDeg = 90 - deg;
      v0Val.textContent = `${v0} m/s`;
      angVal.textContent = `${deg}° (Comp: ${compDeg}°)`;

      const g = 9.81;
      const rad = (deg * Math.PI) / 180;
      const compRad = (compDeg * Math.PI) / 180;

      const T = (2 * v0 * Math.sin(rad)) / g;
      const H = (v0 * v0 * Math.sin(rad) ** 2) / (2 * g);
      const R = (v0 * v0 * Math.sin(2 * rad)) / g;

      const maxRange = (50 * 50) / g; // ~255 m
      const maxHeight = (50 * 50) / (2 * g); // ~127 m

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const padL = 44, padB = 28, padT = 18, padR = 24;
      const plotW = canvas.width - padL - padR;
      const plotH = canvas.height - padT - padB;

      // Axes
      ctx.strokeStyle = c.rule;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      function plotCurve(angleRad, color, dashed) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 1.8 : 2.6;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        const tTotal = (2 * v0 * Math.sin(angleRad)) / g;
        const steps = 80;
        for (let i = 0; i <= steps; i++) {
          const t = (tTotal * i) / steps;
          const x = v0 * Math.cos(angleRad) * t;
          const y = v0 * Math.sin(angleRad) * t - 0.5 * g * t * t;
          const px = padL + (x / maxRange) * plotW;
          const py = padT + plotH - (y / maxHeight) * plotH;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }

      plotCurve(compRad, c.warn, true);
      plotCurve(rad, c.accent, false);

      ctx.fillStyle = c.muted;
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("0 m", padL - 10, padT + plotH + 16);
      ctx.fillText(`${Math.round(maxRange)} m`, padL + plotW - 36, padT + plotH + 16);
      ctx.fillText(`Solid: θ₀=${deg}° | Dashed: 90°−θ₀=${compDeg}° (Identical Range R)`, padL + 10, padT + 14);

      readout.innerHTML = `
        <span>Flight Time T = <strong>${T.toFixed(2)} s</strong></span>
        <span>Max Height H = <strong>${H.toFixed(2)} m</strong></span>
        <span>Range R = <strong>${R.toFixed(2)} m</strong></span>
        <span>Speed at Peak = <strong>${(v0 * Math.cos(rad)).toFixed(2)} m/s</strong></span>
      `;
    }

    v0In.addEventListener("input", draw);
    angIn.addEventListener("input", draw);
    window.addEventListener("book-theme-changed", draw);
    draw();
  });

  // LAB 2 (Ch 2): Forced Vibrations & Resonance Curve Visualizer
  document.querySelectorAll('[data-sim="resonance"]').forEach((mount) => {
    mount.innerHTML = `
      <div class="sim-header">
        <span class="sim-title">Interactive Lab 2.1 — Driven Damped Oscillator &amp; Resonance Curve</span>
        <span class="sim-badge">A(ω) &amp; Phase Lag δ(ω)</span>
      </div>
      <div class="sim-canvas-wrap"><canvas width="680" height="230"></canvas></div>
      <div class="sim-controls">
        <div class="sim-control-item">
          <label><span>Damping Ratio ζ = γ / ω₀</span><span data-val="zeta">0.12</span></label>
          <input type="range" data-in="zeta" min="0.04" max="0.80" step="0.02" value="0.12">
        </div>
        <div class="sim-control-item">
          <label><span>Driving Frequency Ratio ω / ω₀</span><span data-val="ratio">1.00</span></label>
          <input type="range" data-in="ratio" min="0.10" max="2.40" step="0.02" value="1.00">
        </div>
      </div>
      <div class="sim-readout" data-readout></div>
    `;
    const canvas = mount.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const zetaIn = mount.querySelector('[data-in="zeta"]');
    const ratioIn = mount.querySelector('[data-in="ratio"]');
    const zetaVal = mount.querySelector('[data-val="zeta"]');
    const ratioVal = mount.querySelector('[data-val="ratio"]');
    const readout = mount.querySelector("[data-readout]");

    function draw() {
      const c = getThemeColors();
      const zeta = Number(zetaIn.value);
      const r = Number(ratioIn.value);
      zetaVal.textContent = zeta.toFixed(2);
      ratioVal.textContent = r.toFixed(2);

      const Q = 1 / (2 * zeta);
      const normAmp = (u) => 1 / Math.sqrt((1 - u * u) ** 2 + (2 * zeta * u) ** 2);
      const currentAmp = normAmp(r);
      const phaseDeg = (Math.atan2(2 * zeta * r, 1 - r * r) * 180) / Math.PI;
      const peakR = zeta < 0.707 ? Math.sqrt(1 - 2 * zeta * zeta) : 0;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const padL = 44, padB = 28, padT = 18, padR = 24;
      const plotW = canvas.width - padL - padR;
      const plotH = canvas.height - padT - padB;
      const maxU = 2.4;
      const maxY = 6.5;

      ctx.strokeStyle = c.rule;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Resonance curve A(u) / A_static
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const u = (maxU * i) / 160;
        const a = Math.min(normAmp(u), maxY);
        const px = padL + (u / maxU) * plotW;
        const py = padT + plotH - (a / maxY) * plotH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Operating point marker
      const opX = padL + (r / maxU) * plotW;
      const opY = padT + plotH - (Math.min(currentAmp, maxY) / maxY) * plotH;
      ctx.fillStyle = c.warn;
      ctx.beginPath();
      ctx.arc(opX, opY, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = c.muted;
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("ω/ω₀ = 1.0", padL + (1 / maxU) * plotW - 24, padT + plotH + 16);
      ctx.fillText("Normalized Amplitude A(ω) / (F₀/k)", padL + 10, padT + 14);

      readout.innerHTML = `
        <span>Quality Factor Q = <strong>${Q.toFixed(2)}</strong></span>
        <span>A / A_static = <strong>${currentAmp.toFixed(2)}×</strong></span>
        <span>Phase Lag δ = <strong>${phaseDeg.toFixed(1)}°</strong></span>
        <span>Peak Ratio ω_r/ω₀ = <strong>${peakR.toFixed(3)}</strong></span>
      `;
    }

    zetaIn.addEventListener("input", draw);
    ratioIn.addEventListener("input", draw);
    window.addEventListener("book-theme-changed", draw);
    draw();
  });

  // LAB 3 (Ch 2): Fourier Waveform Synthesizer
  document.querySelectorAll('[data-sim="fourier"]').forEach((mount) => {
    mount.innerHTML = `
      <div class="sim-header">
        <span class="sim-title">Interactive Lab 2.2 — Fourier Series Waveform Synthesizer</span>
        <span class="sim-badge">Gibbs Phenomenon &amp; Harmonics</span>
      </div>
      <div class="sim-canvas-wrap"><canvas width="680" height="220"></canvas></div>
      <div class="sim-controls">
        <div class="sim-control-item">
          <label><span>Waveform Type</span><span data-val="wave">Square Wave</span></label>
          <div class="sim-harmonics-row" data-wave-btns>
            <button type="button" class="active" data-w="square">Square</button>
            <button type="button" data-w="sawtooth">Sawtooth</button>
            <button type="button" data-w="triangle">Triangle</button>
          </div>
        </div>
        <div class="sim-control-item">
          <label><span>Max Harmonic Order N</span><span data-val="nmax">5</span></label>
          <input type="range" data-in="nmax" min="1" max="25" step="1" value="5">
        </div>
      </div>
      <div class="sim-readout" data-readout></div>
    `;
    const canvas = mount.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const nIn = mount.querySelector('[data-in="nmax"]');
    const nVal = mount.querySelector('[data-val="nmax"]');
    const wVal = mount.querySelector('[data-val="wave"]');
    const readout = mount.querySelector("[data-readout]");
    let waveType = "square";

    mount.querySelectorAll("[data-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mount.querySelectorAll("[data-w]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        waveType = btn.dataset.w;
        wVal.textContent = btn.textContent + " Wave";
        draw();
      });
    });

    function evalIdeal(type, x) {
      const phase = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      if (type === "square") return phase < Math.PI ? 1 : -1;
      if (type === "sawtooth") return phase < Math.PI ? phase / Math.PI : (phase - 2 * Math.PI) / Math.PI;
      // triangle
      return phase < Math.PI ? 1 - (2 * phase) / Math.PI : -3 + (2 * phase) / Math.PI;
    }

    function evalFourier(type, x, N) {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        if (type === "square" && n % 2 === 1) {
          sum += (4 / (Math.PI * n)) * Math.sin(n * x);
        } else if (type === "sawtooth") {
          const sign = n % 2 === 1 ? 1 : -1;
          sum += ((2 * sign) / (Math.PI * n)) * Math.sin(n * x);
        } else if (type === "triangle" && n % 2 === 1) {
          sum += (8 / (Math.PI * Math.PI * n * n)) * Math.cos(n * x);
        }
      }
      return sum;
    }

    function draw() {
      const c = getThemeColors();
      const N = Number(nIn.value);
      nVal.textContent = String(N);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const padL = 36, padR = 24, midY = canvas.height / 2, ampY = 74;
      const plotW = canvas.width - padL - padR;

      // Zero axis
      ctx.strokeStyle = c.rule;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, midY);
      ctx.lineTo(padL + plotW, midY);
      ctx.stroke();

      // Target ideal waveform (dashed)
      ctx.save();
      ctx.strokeStyle = c.muted;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const x = (4 * Math.PI * i) / 240;
        const px = padL + (i / 240) * plotW;
        const py = midY - evalIdeal(waveType, x) * ampY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Fourier partial sum (solid)
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 320; i++) {
        const x = (4 * Math.PI * i) / 320;
        const px = padL + (i / 320) * plotW;
        const py = midY - evalFourier(waveType, x, N) * ampY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const formulaInfo =
        waveType === "square"
          ? "Odd harmonics only, decay ∝ 1/n (Gibbs overshoot ~9% at jumps)"
          : waveType === "sawtooth"
          ? "All harmonics (even & odd), decay ∝ 1/n"
          : "Odd cosine harmonics only, rapid decay ∝ 1/n² (smooth corners)";
      readout.innerHTML = `<span>Harmonics Included: <strong>n ≤ ${N}</strong></span><span>${formulaInfo}</span>`;
    }

    nIn.addEventListener("input", draw);
    window.addEventListener("book-theme-changed", draw);
    draw();
  });

  // LAB 4 (Ch 3): Carnot Heat Engine P–V & Efficiency Simulator
  document.querySelectorAll('[data-sim="carnot"]').forEach((mount) => {
    mount.innerHTML = `
      <div class="sim-header">
        <span class="sim-title">Interactive Lab 3.1 — Reversible Carnot Cycle Simulator</span>
        <span class="sim-badge">1 mol Monoatomic Ideal Gas (γ = 5/3)</span>
      </div>
      <div class="sim-canvas-wrap"><canvas width="680" height="230"></canvas></div>
      <div class="sim-controls">
        <div class="sim-control-item">
          <label><span>Hot Reservoir T₁</span><span data-val="t1">600 K</span></label>
          <input type="range" data-in="t1" min="400" max="900" step="10" value="600">
        </div>
        <div class="sim-control-item">
          <label><span>Cold Sink T₂</span><span data-val="t2">300 K</span></label>
          <input type="range" data-in="t2" min="150" max="390" step="10" value="300">
        </div>
      </div>
      <div class="sim-readout" data-readout></div>
    `;
    const canvas = mount.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const t1In = mount.querySelector('[data-in="t1"]');
    const t2In = mount.querySelector('[data-in="t2"]');
    const t1Val = mount.querySelector('[data-val="t1"]');
    const t2Val = mount.querySelector('[data-val="t2"]');
    const readout = mount.querySelector("[data-readout]");

    function draw() {
      const c = getThemeColors();
      const T1 = Number(t1In.value);
      const T2 = Number(t2In.value);
      t1Val.textContent = `${T1} K`;
      t2Val.textContent = `${T2} K`;

      const R = 8.314;
      const gamma = 5 / 3;
      const VA = 1.0, VB = 2.0;
      const VC = VB * Math.pow(T1 / T2, 1 / (gamma - 1));
      const VD = VA * Math.pow(T1 / T2, 1 / (gamma - 1));

      const PA = (R * T1) / VA;
      const PB = (R * T1) / VB;
      const PC = (R * T2) / VC;
      const PD = (R * T2) / VD;

      const Q1 = R * T1 * Math.log(VB / VA);
      const Q2 = R * T2 * Math.log(VC / VD);
      const W = Q1 - Q2;
      const eta = (1 - T2 / T1) * 100;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const padL = 48, padB = 28, padT = 18, padR = 28;
      const plotW = canvas.width - padL - padR;
      const plotH = canvas.height - padT - padB;
      const maxV = 12;
      const maxP = (R * 900) / VA;

      const toX = (v) => padL + (Math.min(v, maxV) / maxV) * plotW;
      const toY = (p) => padT + plotH - (Math.min(p, maxP) / maxP) * plotH;

      ctx.strokeStyle = c.rule;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Draw Cycle A->B (isotherm T1), B->C (adiabat), C->D (isotherm T2), D->A (adiabat)
      ctx.beginPath();
      for (let i = 0; i <= 30; i++) {
        const v = VA + ((VB - VA) * i) / 30;
        const p = (R * T1) / v;
        if (i === 0) ctx.moveTo(toX(v), toY(p));
        else ctx.lineTo(toX(v), toY(p));
      }
      for (let i = 1; i <= 30; i++) {
        const v = VB + ((VC - VB) * i) / 30;
        const p = PB * Math.pow(VB / v, gamma);
        ctx.lineTo(toX(v), toY(p));
      }
      for (let i = 1; i <= 30; i++) {
        const v = VC + ((VD - VC) * i) / 30;
        const p = (R * T2) / v;
        ctx.lineTo(toX(v), toY(p));
      }
      for (let i = 1; i <= 30; i++) {
        const v = VD + ((VA - VD) * i) / 30;
        const p = PD * Math.pow(VD / v, gamma);
        ctx.lineTo(toX(v), toY(p));
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(22, 78, 99, 0.14)";
      ctx.fill();
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.fillStyle = c.muted;
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("P–V Diagram (Shaded Area = Net Work W)", padL + 10, padT + 14);
      ctx.fillText("Volume V →", padL + plotW - 72, padT + plotH + 16);

      readout.innerHTML = `
        <span>Efficiency η = <strong>${eta.toFixed(1)}%</strong></span>
        <span>Heat In Q₁ = <strong>${Q1.toFixed(0)} J</strong></span>
        <span>Heat Out Q₂ = <strong>${Q2.toFixed(0)} J</strong></span>
        <span>Net Work W = <strong>${W.toFixed(0)} J</strong></span>
      `;
    }

    t1In.addEventListener("input", draw);
    t2In.addEventListener("input", draw);
    window.addEventListener("book-theme-changed", draw);
    draw();
  });

  // LAB 5 (Ch 4): Blackbody Spectrum Explorer (Planck vs Rayleigh-Jeans)
  document.querySelectorAll('[data-sim="blackbody"]').forEach((mount) => {
    mount.innerHTML = `
      <div class="sim-header">
        <span class="sim-title">Interactive Lab 4.1 — Blackbody Spectrum: Planck Quantum vs. Rayleigh–Jeans</span>
        <span class="sim-badge">Wien's Law &amp; UV Catastrophe</span>
      </div>
      <div class="sim-canvas-wrap"><canvas width="680" height="235"></canvas></div>
      <div class="sim-controls">
        <div class="sim-control-item">
          <label><span>Blackbody Temperature T</span><span data-val="temp">5500 K</span></label>
          <input type="range" data-in="temp" min="2500" max="8500" step="100" value="5500">
        </div>
      </div>
      <div class="sim-readout" data-readout></div>
    `;
    const canvas = mount.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const tIn = mount.querySelector('[data-in="temp"]');
    const tVal = mount.querySelector('[data-val="temp"]');
    const readout = mount.querySelector("[data-readout]");

    function draw() {
      const c = getThemeColors();
      const T = Number(tIn.value);
      tVal.textContent = `${T} K`;

      const h = 6.626e-34;
      const c0 = 3.0e8;
      const kB = 1.381e-23;
      const sigma = 5.67e-8;
      const b = 2.898e-3;

      const lambdaPeakNm = (b / T) * 1e9;
      const totalFlux = sigma * Math.pow(T, 4);

      const planck = (lamM) => {
        const x = (h * c0) / (lamM * kB * T);
        if (x > 500) return 0;
        return (8 * Math.PI * h * c0) / (Math.pow(lamM, 5) * (Math.exp(x) - 1));
      };
      const rj = (lamM) => (8 * Math.PI * kB * T) / Math.pow(lamM, 4);

      // Normalize height against T = 7500 K peak for clean visual scaling
      const refPeak = planck(b / 7500);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const padL = 46, padB = 28, padT = 18, padR = 24;
      const plotW = canvas.width - padL - padR;
      const plotH = canvas.height - padT - padB;
      const maxLamNm = 2000;

      // Visible spectrum band (380 nm - 750 nm)
      const visX1 = padL + (380 / maxLamNm) * plotW;
      const visX2 = padL + (750 / maxLamNm) * plotW;
      const grad = ctx.createLinearGradient(visX1, 0, visX2, 0);
      grad.addColorStop(0, "rgba(139, 92, 246, 0.16)");
      grad.addColorStop(0.35, "rgba(59, 130, 246, 0.16)");
      grad.addColorStop(0.6, "rgba(34, 197, 94, 0.16)");
      grad.addColorStop(0.85, "rgba(234, 179, 8, 0.16)");
      grad.addColorStop(1, "rgba(239, 68, 68, 0.16)");
      ctx.fillStyle = grad;
      ctx.fillRect(visX1, padT, visX2 - visX1, plotH);

      ctx.strokeStyle = c.rule;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      // Classical Rayleigh-Jeans curve (dashed warning)
      ctx.save();
      ctx.strokeStyle = c.warn;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      let started = false;
      for (let i = 1; i <= 180; i++) {
        const lamNm = (maxLamNm * i) / 180;
        const val = rj(lamNm * 1e-9);
        if (val > refPeak * 1.15) continue;
        const px = padL + (lamNm / maxLamNm) * plotW;
        const py = padT + plotH - (val / refPeak) * plotH;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();

      // Planck Quantum curve (solid accent)
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 1; i <= 200; i++) {
        const lamNm = (maxLamNm * i) / 200;
        const val = Math.min(planck(lamNm * 1e-9), refPeak * 1.05);
        const px = padL + (lamNm / maxLamNm) * plotW;
        const py = padT + plotH - (val / refPeak) * plotH;
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = c.muted;
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("Visible (380–750 nm)", visX1 + 4, padT + 14);
      ctx.fillText("Solid: Planck | Dashed: Rayleigh–Jeans (UV ∞)", padL + 230, padT + 14);
      ctx.fillText("2000 nm (IR)", padL + plotW - 76, padT + plotH + 16);

      const band =
        lambdaPeakNm < 380 ? "Ultraviolet" : lambdaPeakNm <= 750 ? "Visible Light" : "Infrared";
      readout.innerHTML = `
        <span>Peak λ_m = <strong>${lambdaPeakNm.toFixed(0)} nm</strong> (${band})</span>
        <span>Emissive Power E = σT⁴ = <strong>${(totalFlux / 1e6).toFixed(2)} MW/m²</strong></span>
      `;
    }

    tIn.addEventListener("input", draw);
    window.addEventListener("book-theme-changed", draw);
    draw();
  });
});
