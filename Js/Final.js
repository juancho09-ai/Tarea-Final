document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".p5-phase-btn");
  const blocks = document.querySelectorAll(".p5-phase-block");

  if (!buttons.length || !blocks.length) return;

  buttons.forEach((btn) => {
    btn.type = "button";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetPhase = btn.getAttribute("data-phase") || "all";

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      blocks.forEach((block) => {
        const blockPhase = block.getAttribute("data-phase");
        const mostrar = targetPhase === "all" || blockPhase === targetPhase;
        block.classList.toggle("hidden-phase", !mostrar);
      });
    });
  });
});