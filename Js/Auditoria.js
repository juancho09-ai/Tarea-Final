document.addEventListener("DOMContentLoaded", () => {
  const cardProyecto1 = document.getElementById("card-proyecto-1");
  const upcomingProjects = document.querySelectorAll(".upcoming-project");
  const toast = document.getElementById("toast");
  const btnLogoLobby = document.getElementById("btn-logo-lobby");

  let toastTimer = null;

  function showToast(projectName) {
    if (!toast) return;
    toast.textContent = `${projectName} — Módulo en preparación (Próximamente).`;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  // Redirigir al hacer clic en el Proyecto 01 hacia la carpeta Pages
  if (cardProyecto1) {
    cardProyecto1.addEventListener("click", () => {
      window.location.href = "Pages/auditoria.html";
    });
    cardProyecto1.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.location.href = "Pages/auditoria.html";
      }
    });
  }

  if (btnLogoLobby) {
    btnLogoLobby.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  upcomingProjects.forEach((cell) => {
    cell.addEventListener("click", () => {
      const projectName = cell.getAttribute("data-project") || "Este proyecto";
      showToast(projectName);
    });
  });
});