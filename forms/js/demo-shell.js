(function () {
  const PAGES = [
    { id: "hub", href: "index.html", label: "Hub" },
    { id: "slides", href: "demo-kit.html", label: "Slides" },
    { id: "achievement", href: "form-achievement.html", label: "Achievement" },
    { id: "achievement-chart", href: "form-achievement-chart.html", label: "Achievement (Print)" },
    { id: "progress", href: "form-progress.html", label: "Progress" },
    { id: "progress-chart", href: "form-progress-chart.html", label: "Progress (Print)" },
    { id: "matrix", href: "form-training-matrix.html", label: "Matrix" },
    { id: "attendance", href: "form-attendance.html", label: "Attendance" },
    { id: "self", href: "form-self-assessment.html", label: "Self-Assess" },
    { id: "dgi", href: "form-dgi.html", label: "DGI" },
    { id: "materials", href: "form-materials.html", label: "Materials" },
    { id: "evaluation", href: "form-evaluation.html", label: "Evaluation" },
    { id: "cheat", href: "../CHEAT-SHEET-COC1-DEMO.html", label: "Cheat Sheet" },
  ];

  const file = location.pathname.split("/").pop() || "index.html";
  if (file === "index.html" || file === "" || file === "forms") return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = file.startsWith("form-") || file === "demo-kit.html"
    ? "css/demo-shell.css"
    : "forms/css/demo-shell.css";
  if (file === "CHEAT-SHEET-COC1-DEMO.html") {
    link.href = "forms/css/demo-shell.css";
  }
  if (location.pathname.includes("/forms/")) {
    link.href = "css/demo-shell.css";
  }
  document.head.appendChild(link);

  const shell = document.createElement("div");
  shell.className = "demo-shell";
  shell.innerHTML = `
    <a class="shell-brand" href="index.html" title="Back to Demo Hub">
      <strong>COC 1 Demo</strong>
      <span>Live forms</span>
    </a>
    <nav class="shell-nav" aria-label="Demo forms"></nav>
    <div class="shell-actions">
      <span class="shell-save" id="shell-save">Saved</span>
      <button type="button" class="shell-btn" id="shell-print">Print</button>
      <button type="button" class="shell-btn primary" id="shell-present">Present</button>
    </div>
  `;

  const nav = shell.querySelector(".shell-nav");
  PAGES.forEach((p) => {
    if (p.id === "hub") {
      const a = document.createElement("a");
      a.className = "shell-link";
      a.href = p.href;
      a.textContent = p.label;
      nav.appendChild(a);
      return;
    }
    const a = document.createElement("a");
    a.className = "shell-link" + (file === p.href || file.endsWith(p.href) ? " active" : "");
    a.href = p.href.startsWith("..") ? p.href : p.href;
    a.textContent = p.label;
    nav.appendChild(a);
  });

  document.body.prepend(shell);
  document.body.classList.add("demo-shell-ready");

  const hint = document.createElement("div");
  hint.className = "present-hint";
  hint.textContent = "ESC exit present · F11 fullscreen";
  document.body.appendChild(hint);

  let hintTimer;
  function enterPresent() {
    document.body.classList.add("present-mode");
    hint.classList.add("show");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hint.classList.remove("show"), 2500);
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  function exitPresent() {
    document.body.classList.remove("present-mode");
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  shell.querySelector("#shell-present").addEventListener("click", enterPresent);
  shell.querySelector("#shell-print").addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") exitPresent();
    if (e.key === "p" && (e.metaKey || e.ctrlKey) && e.shiftKey) {
      e.preventDefault();
      enterPresent();
    }
  });

  window.addEventListener("demostore:save", () => {
    const el = document.getElementById("shell-save");
    if (!el) return;
    el.textContent = "Saved · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  });
})();
