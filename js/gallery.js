/* Raghukul Digital Campus — Gallery collection filters */
(() => {
  const filters = document.querySelectorAll(".gallery-filter");
  const cards = document.querySelectorAll(".gallery-feature-card");
  const emptyState = document.querySelector("#gallery-empty");
  if (!filters.length || !cards.length) return;

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      cards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (emptyState) emptyState.hidden = visible !== 0;
    });
  });
})();
