document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".showcase-tab");
  const panels = document.querySelectorAll(".showcase-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");

      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((panel) => {
        const isMatch = panel.id === `panel-${target}`;
        panel.classList.toggle("active", isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
});
