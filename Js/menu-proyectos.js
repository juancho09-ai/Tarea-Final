document.addEventListener("DOMContentLoaded", () => {
  const topbarInner = document.querySelector(".topbar-inner");
  if (!topbarInner) return;

  // Detecta si la página actual está dentro de la carpeta "Pages" (case-insensitive)
  const enSubcarpeta = /\/pages\//i.test(window.location.pathname) ||
    window.location.pathname.toLowerCase().includes("\\pages\\");

  const rutaLobby = enSubcarpeta ? "../index.html" : "index.html";
  const carpetaPaginas = enSubcarpeta ? "" : "Pages/";

  // Lista de vistas / proyectos disponibles
  const itemsMenu = [
    { label: "Lobby Principal", href: rutaLobby },
    { label: "Proyecto 01: Auditoría de Sistemas", href: `${carpetaPaginas}auditoria.html` },
    { label: "Proyecto 02: Evaluación de Controles", href: `${carpetaPaginas}Controles.html` },
    { label: "Proyecto 03: Seguridad Física y Personal", href: `${carpetaPaginas}Fisica.html` },
    { label: "Proyecto 04: Datos y Software", href: `${carpetaPaginas}Soft.html` },
    { label: "Proyecto 05: Auditoría Datos y Software", href: `${carpetaPaginas}Final.html` }
  ];

  const archivoActual = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Contenedor en la esquina derecha de la barra superior
  const menuWrapper = document.createElement("div");
  menuWrapper.className = "burger-menu-wrapper";

  const botonRayas = document.createElement("button");
  botonRayas.type = "button";
  botonRayas.className = "burger-btn";
  botonRayas.setAttribute("aria-label", "Abrir menú de proyectos");
  botonRayas.setAttribute("aria-expanded", "false");
  botonRayas.innerHTML = `
    <span class="burger-line"></span>
    <span class="burger-line"></span>
    <span class="burger-line"></span>
  `;

  const dropdown = document.createElement("div");
  dropdown.className = "burger-dropdown";
  dropdown.setAttribute("role", "menu");

  const tituloMenu = document.createElement("div");
  tituloMenu.className = "burger-dropdown-title";
  tituloMenu.textContent = "IR A PROYECTO";
  dropdown.appendChild(tituloMenu);

  itemsMenu.forEach((item) => {
    const enlace = document.createElement("a");
    enlace.href = item.href;
    enlace.className = "burger-link";
    enlace.setAttribute("role", "menuitem");
    enlace.textContent = item.label;

    const destinoArchivo = item.href.split("/").pop().toLowerCase();
    if (destinoArchivo === archivoActual) {
      enlace.classList.add("is-current");
    }

    dropdown.appendChild(enlace);
  });

  menuWrapper.appendChild(botonRayas);
  menuWrapper.appendChild(dropdown);
  topbarInner.appendChild(menuWrapper);

  function cerrarMenu() {
    dropdown.classList.remove("open");
    botonRayas.setAttribute("aria-expanded", "false");
  }

  function alternarMenu(e) {
    e.stopPropagation();
    const estaAbierto = dropdown.classList.toggle("open");
    botonRayas.setAttribute("aria-expanded", String(estaAbierto));
  }

  botonRayas.addEventListener("click", alternarMenu);

  // Cerrar al hacer clic fuera del menú
  document.addEventListener("click", (e) => {
    if (!menuWrapper.contains(e.target)) {
      cerrarMenu();
    }
  });

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cerrarMenu();
    }
  });
});