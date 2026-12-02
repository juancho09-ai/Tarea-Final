document.addEventListener("DOMContentLoaded", () => {
  const chips = document.querySelectorAll(".division-chip");
  const banners = document.querySelectorAll(".division-banner");

  if (!chips.length || !banners.length) return;

  function setActiveChip(id) {
    chips.forEach((chip) => {
      const targetId = chip.getAttribute("href")?.replace("#", "");
      const isSelected = targetId === id;
      chip.style.borderColor = isSelected ? "var(--gold-500)" : "rgba(255, 255, 255, 0.14)";
      chip.style.background = isSelected ? "rgba(197, 155, 39, 0.18)" : "rgba(255, 255, 255, 0.05)";
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const targetId = chip.getAttribute("href")?.replace("#", "");
      if (targetId) {
        setActiveChip(targetId);
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveChip(entry.target.id);
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  banners.forEach((banner) => observer.observe(banner));
});