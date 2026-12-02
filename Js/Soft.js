document.addEventListener("DOMContentLoaded", () => {
  const pills = document.querySelectorAll(".p4-nav-pill");
  const sections = document.querySelectorAll(".p4-section");

  if (!pills.length || !sections.length) return;

  function activarPill(id) {
    pills.forEach((pill) => {
      const target = pill.getAttribute("href")?.replace("#", "");
      pill.classList.toggle("active", target === id);
    });
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.getAttribute("href")?.replace("#", "");
      if (target) activarPill(target);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activarPill(entry.target.id);
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
});