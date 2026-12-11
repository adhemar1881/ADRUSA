/**
 * Lógica compartida para el Portal de Validación de Certificados QR.
 * Carga los datos desde data/certificados.json y permite pruebas locales con localStorage.
 */
(function (window) {
  const STORAGE_KEY = "certificados_portal_local_data_v1";

  const FALLBACK_DATA = {
    institucion: {
      nombre: "CENTRO DE CAPACITACIÓN TÉCNICO EJEMPLO",
      subtitulo: "Portal de Verificación de Certificados",
      numeroResolucion: "0001/2026",
      estadoResolucion: "VIGENTE (2026 - 2031)",
      lugarEmisionPorDefecto: "La Paz"
    },
    certificados: [
      {
        codigo: "CERT001",
        participante: "ANA MARÍA LÓPEZ PÉREZ",
        ci: "1234567",
        curso: "Curso Sistema de Administración y Control Gubernamental",
        fechas: "Del 02 al 13 de Febrero de 2026",
        lugarFechaEmision: "La Paz, 13 de Marzo 2026",
        institucion: "CENTRO DE CAPACITACIÓN TÉCNICO EJEMPLO",
        numeroResolucion: "0001/2026",
        estadoResolucion: "VIGENTE (2026 - 2031)",
        valido: true
      },
      {
        codigo: "CERT002",
        participante: "CARLOS EDUARDO MENDOZA RUIZ",
        ci: "7654321",
        curso: "Taller de Gestión Pública y Normativa Administrativa",
        fechas: "Del 10 al 21 de Marzo de 2026",
        lugarFechaEmision: "La Paz, 25 de Marzo 2026",
        institucion: "CENTRO DE CAPACITACIÓN TÉCNICO EJEMPLO",
        numeroResolucion: "0001/2026",
        estadoResolucion: "VIGENTE (2026 - 2031)",
        valido: true
      },
      {
        codigo: "CERT003",
        participante: "LUCÍA FERNANDA VARGAS TORRES",
        ci: "4567890",
        curso: "Diplomado en Control Interno y Auditoría",
        fechas: "Del 05 al 20 de Abril de 2026",
        lugarFechaEmision: "Cochabamba, 24 de Abril 2026",
        institucion: "CENTRO DE CAPACITACIÓN TÉCNICO EJEMPLO",
        numeroResolucion: "0001/2026",
        estadoResolucion: "VIGENTE (2026 - 2031)",
        valido: true
      },
      {
        codigo: "CERT004",
        participante: "JORGE LUIS QUISPE MAMANI",
        ci: "8901234",
        curso: "Curso de Atención y Calidad en Servicios de Salud",
        fechas: "Del 04 al 15 de Mayo de 2026",
        lugarFechaEmision: "Santa Cruz, 19 de Mayo 2026",
        institucion: "CENTRO DE CAPACITACIÓN TÉCNICO EJEMPLO",
        numeroResolucion: "0001/2026",
        estadoResolucion: "VIGENTE (2026 - 2031)",
        valido: true
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeText(value) {
    return String(value || "").trim().toUpperCase();
  }

  async function fetchServerData() {
    try {
      const response = await fetch("data/certificados.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      const json = await response.json();
      if (json && Array.isArray(json.certificados)) {
        return json;
      }
    } catch (err) {
      // En modo file:// o si falla la red, usa el respaldo integrado.
    }
    return clone(FALLBACK_DATA);
  }

  function getLocalOverride() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.certificados)) {
        return parsed;
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  async function loadPortalData() {
    const localData = getLocalOverride();
    if (localData) {
      return { data: localData, source: "local" };
    }
    const serverData = await fetchServerData();
    return { data: serverData, source: "json" };
  }

  function saveLocalData(data) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function clearLocalData() {
    window.localStorage.removeItem(STORAGE_KEY);
  }

  function findCertificate(data, query) {
    const target = normalizeText(query);
    if (!target || !data || !Array.isArray(data.certificados)) return null;
    return (
      data.certificados.find((c) => normalizeText(c.codigo) === target) ||
      data.certificados.find((c) => normalizeText(c.ci) === target) ||
      null
    );
  }

  function buildValidationUrl(codigo, customBaseUrl) {
    const cleanCode = encodeURIComponent(String(codigo || "").trim());
    if (customBaseUrl && customBaseUrl.trim()) {
      const base = customBaseUrl.trim().replace(/\/+$/, "");
      return base + "/validar.html?codigo=" + cleanCode;
    }
    const url = new URL("validar.html", window.location.href);
    url.searchParams.set("codigo", String(codigo || "").trim());
    return url.toString();
  }

  function renderQRInto(containerEl, text, cellSize) {
    if (!containerEl || typeof window.qrcode !== "function") return null;
    const qr = window.qrcode(0, "M");
    qr.addData(String(text || ""));
    qr.make();
    const size = cellSize || 4;
    containerEl.innerHTML = qr.createSvgTag({ cellSize: size, margin: 2, scalable: true });
    const svg = containerEl.querySelector("svg");
    if (svg) {
      svg.style.width = "128px";
      svg.style.height = "128px";
      svg.style.display = "block";
    }
    return qr;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyBrandName(data) {
    const brandEls = document.querySelectorAll("[data-brand-name]");
    const name =
      (data && data.institucion && data.institucion.nombre) ||
      "Portal de Certificados";
    brandEls.forEach((el) => {
      el.textContent = name;
    });
  }

  window.CertPortal = {
    loadPortalData,
    fetchServerData,
    saveLocalData,
    clearLocalData,
    findCertificate,
    buildValidationUrl,
    renderQRInto,
    escapeHtml,
    applyBrandName,
    normalizeText
  };
})(window);
