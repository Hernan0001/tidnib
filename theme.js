(() => {
  const KEY = "tidnib-theme";
  const root = document.documentElement;
  const saved = (() => {
    try { return localStorage.getItem(KEY); } catch (err) { return null; }
  })();
  const theme = saved === "light" || saved === "dark" ? saved : "dark";
  root.dataset.theme = theme;

  function apply(next) {
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch (err) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.textContent = next === "light" ? "Dark mode" : "Light mode";
      btn.setAttribute("aria-pressed", next === "light" ? "true" : "false");
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#eef3ff" : "#07091a");
  }

  apply(theme);
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    apply(root.dataset.theme === "light" ? "dark" : "light");
  });
})();
