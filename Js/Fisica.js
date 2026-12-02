document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".p3-filter-btn");
  const cards = document.querySelectorAll(".p3-card");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.type = "button";

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const selected = (btn.getAttribute("data-filter") || "all").trim().toLowerCase();

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "")
          .toLowerCase()
          .split(/\s+/)
          .filter(Boolean);

        const mostrar = selected === "all" || categories.includes(selected);
        card.classList.toggle("hidden-by-filter", !mostrar);
      });
    });
  });
});