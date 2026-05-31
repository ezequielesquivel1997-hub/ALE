const CONFIG_KEY = "ventas_config";
const DEFAULT_CONFIG = {
  sidebar: true,
  theme: "dark"
};

function cargarConfiguracionStorage() {
  const raw = localStorage.getItem(CONFIG_KEY);
  if (!raw) {
    return { ...DEFAULT_CONFIG };
  }

  try {
    const config = JSON.parse(raw);
    return {
      sidebar: typeof config.sidebar === "boolean" ? config.sidebar : DEFAULT_CONFIG.sidebar,
      theme: config.theme === "light" ? "light" : "dark"
    };
  } catch (error) {
    console.warn("Error al leer configuración:", error);
    return { ...DEFAULT_CONFIG };
  }
}

function guardarConfiguracionStorage(config) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

function asegurarEstilosConfig() {
  if (document.getElementById("configuracionStyles")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "configuracionStyles";
  style.innerHTML = `
    body.with-sidebar {
      margin-left: 240px;
      transition: margin 0.3s ease;
    }
    #appSidebar {
      position: fixed;
      left: 0;
      top: 0;
      width: 220px;
      height: 100%;
      background: #111827;
      color: #f8fafc;
      padding: 20px 16px;
      box-shadow: 4px 0 24px rgba(0,0,0,0.35);
      z-index: 1000;
      overflow-y: auto;
      font-family: Arial, Helvetica, sans-serif;
    }
    #appSidebar h2 {
      margin-top: 0;
      margin-bottom: 16px;
      font-size: 1.1rem;
    }
    #appSidebar a {
      display: block;
      color: #d1d5db;
      text-decoration: none;
      margin-bottom: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      transition: background 0.2s ease;
    }
    #appSidebar a:hover {
      background: rgba(255,255,255,0.08);
      color: #ffffff;
    }
    body.theme-dark {
      background: #0b1120;
      color: #f8fafc;
    }
    body.theme-light {
      background: #f8fafc;
      color: #111827;
    }
    body.theme-light input,
    body.theme-light select,
    body.theme-light button,
    body.theme-light textarea {
      color: #111827;
    }
    body.theme-light a {
      color: #1d4ed8;
    }
  `;
  document.head.appendChild(style);
}

function crearSidebar() {
  if (document.getElementById("appSidebar")) {
    return;
  }

  const sidebar = document.createElement("nav");
  sidebar.id = "appSidebar";
  sidebar.innerHTML = `
    <h2>Menú de navegación</h2>
    <a href="index.html">Inicio</a>
    <a href="Caja.html">Caja</a>
    <a href="stock.html">Stock</a>
    <a href="configuracion.html">Configuración</a>
  `;

  document.body.appendChild(sidebar);
}

function aplicarConfiguracion(config = cargarConfiguracionStorage()) {
  asegurarEstilosConfig();

  document.body.classList.toggle("with-sidebar", config.sidebar);
  document.body.classList.toggle("theme-dark", config.theme === "dark");
  document.body.classList.toggle("theme-light", config.theme === "light");

  if (config.sidebar) {
    crearSidebar();
  } else {
    const sidebar = document.getElementById("appSidebar");
    if (sidebar) {
      sidebar.remove();
    }
  }
}

function actualizarFormularioConfiguracion(config = cargarConfiguracionStorage()) {
  const sidebarToggle = document.getElementById("sidebarToggle");
  const themeSelector = document.getElementById("themeSelector");

  if (sidebarToggle) {
    sidebarToggle.checked = config.sidebar;
  }

  if (themeSelector) {
    themeSelector.value = config.theme;
  }
}

function guardarConfiguracionUI() {
  const nuevoConfig = {
    sidebar: document.getElementById("sidebarToggle")?.checked ?? DEFAULT_CONFIG.sidebar,
    theme: document.getElementById("themeSelector")?.value === "light" ? "light" : "dark"
  };

  guardarConfiguracionStorage(nuevoConfig);
  aplicarConfiguracion(nuevoConfig);
}

function resetConfiguracion() {
  guardarConfiguracionStorage(DEFAULT_CONFIG);
  aplicarConfiguracion(DEFAULT_CONFIG);
  actualizarFormularioConfiguracion(DEFAULT_CONFIG);
}

window.addEventListener("load", () => {
  const config = cargarConfiguracionStorage();
  aplicarConfiguracion(config);
  actualizarFormularioConfiguracion(config);
});
