/* ============================================================
   SOFEIN Procurement — SPA Oficial (SOFEIN Digital)
   4 Players: Admin (SOFEIN), Cliente (Constructor), Proveedor, Destinatario Final (Espectador)
   Constructor de Expedientes Estancos (LMS/Moodle modular) + Gestión de Incidencias + SOFEIN Data
   ============================================================ */

(() => {
  // Configuración de Tema (SaaS B2B Ramp/Holded/Stripe por defecto en Light)
  const savedTheme = localStorage.getItem("sofein-theme") || "light";
  document.documentElement.dataset.theme = savedTheme;

  /* ---------- Iconografía SVG Limpia ---------- */
  const I = {
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>',
    route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h6a3 3 0 0 0 3-3V8"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/>',
    folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v9A2.5 2.5 0 0 1 18.5 21h-13A2.5 2.5 0 0 1 3 18.5v-11Z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    building: '<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6V20a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1H4a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 .6-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6V4a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.23.31.43.65.6 1H20a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-.51 1z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    truck: '<path d="M10 17h4V5H2v12h3"/><path d="M14 17h1"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    packageCheck: '<path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.6 6.6 0 0 0 21 12.8Z"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2 4.5 2-1-9"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    table: '<path d="M12 3v18M3 9h18M3 15h18M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    arrowDown: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    arrowsSort: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>'
  };

  /* Números en formato español con separador de miles siempre (toLocaleString("es-ES") no agrupa las cifras de 4 dígitos). */
  const fmtNumEs = (n, minFD = 0, maxFD = 2) => {
    const num = Number(n) || 0;
    let [int, dec = ""] = Math.abs(num).toFixed(maxFD).split(".");
    dec = dec.replace(/0+$/, "");
    while (dec.length < minFD) dec += "0";
    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (num < 0 ? "-" : "") + int + (dec ? "," + dec : "");
  };

  const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ""}</svg>`;

  /* ---------- Definición de Roles Oficiales (Apuntes 06 — Tabla 1) ---------- */
  const PLAYERS = {
    admin: {
      id: "admin",
      shortLabel: "SOFEIN (Admin)",
      label: "SOFEIN Admin",
      badge: "Administración Central",
      entity: "SOFEIN Digital HQ",
      avatar: "SF",
      defaultNav: "expedientes",
      nav: [
        { id: "estudios", label: "Estudios", icon: "search", count: 5 },
        { id: "expedientes", label: "Expedientes", icon: "folder", count: 5 },
        { id: "avisos", label: "Avisos", icon: "inbox", count: 2 },
        { id: "suministros", label: "Suministros", icon: "box", count: 8 },
        // Vídeo de Flor: Clientes y Proveedores en entradas separadas (misma pantalla de directorio, ya filtrada)
        { id: "directorio", navKey: "clientes", go: "directorio?dirType=clientes&q=", label: "Clientes", icon: "users" },
        { id: "directorio", navKey: "proveedores", go: "directorio?dirType=proveedores&q=", label: "Proveedores", icon: "truck" },
        { id: "productos", label: "Productos", icon: "box" },
        { id: "conformidades", label: "Cumplimientos", icon: "shield" }
      ]
    },
    cliente: {
      id: "cliente",
      shortLabel: "Cliente",
      label: "Cliente",
      badge: "Constructor de Vía",
      entity: "Infraestructuras del Norte, S.A.",
      avatar: "IN",
      defaultNav: "expedientes",
      nav: [
        { id: "estudios", label: "Mis estudios", icon: "search", count: 3 },
        { id: "expedientes", label: "Mis expedientes", icon: "folder", count: 3 },
        { id: "avisos", label: "Avisos", icon: "inbox", count: 1 },
        { id: "suministros", label: "Mis suministros", icon: "box", count: 3 }
      ]
    },
    proveedor: {
      id: "proveedor",
      shortLabel: "Proveedor",
      label: "Proveedor",
      badge: "Taller & Suministrador",
      entity: "IberRail Components, S.L.",
      avatar: "IR",
      defaultNav: "expedientes",
      nav: [
        { id: "expedientes", label: "Mis expedientes", icon: "folder", count: 2 },
        { id: "avisos", label: "Avisos", icon: "inbox", count: 1 },
        { id: "suministros", label: "Mis suministros", icon: "box", count: 3 },
        { id: "cotizaciones", label: "Cotizaciones", icon: "file", count: 1 },
        { id: "contratos", label: "Contratos", icon: "edit", count: 0 }
      ]
    },
    destinatario: {
      id: "destinatario",
      shortLabel: "Destinatario Final",
      label: "Destinatario Final (Auditor)",
      badge: "Gestor de Infraestructura",
      entity: "Volkswagen Navarra / ADIF",
      avatar: "DF",
      defaultNav: "pasaporte",
      nav: [
        { id: "pasaporte", label: "Pasaporte de Vía", icon: "award" }
      ]
    }
  };

  /* ---------- Fases: dos páginas, Estudios (3 fases) y Expedientes (2 fases) ----------
     Especificación: docs/SPEC_ESTUDIO_EXPEDIENTE.md. El índice global (0-4) se guarda en
     faseActual y en las claves de deliverables; en pantalla cada página numera desde 1 (num). */
  const PHASES = [
    { num: 1, id: "alcance", page: "estudio", name: "Alcance", icon: "file", desc: "Planos de vía, memorias técnicas y condicionantes de suministro." },
    { num: 2, id: "proveedores", page: "estudio", name: "Proveedores", icon: "users", desc: "Preselección de homologados, cotizaciones vinculantes y elección." },
    { num: 3, id: "contrato", page: "estudio", name: "Contrato", icon: "shield", desc: "Contrato del suministro firmado por las partes. Sin contrato no hay expediente." },
    { num: 1, id: "pedido", page: "expediente", name: "Gestión del pedido", icon: "truck", desc: "Pedido, fabricación, calidad y logística." },
    { num: 2, id: "cierre", page: "expediente", name: "Finalización", icon: "award", desc: "Recepción en destino, acta y Certificado SOFEIN final." }
  ];
  const CONTRACT_PHASE = 2;   // última fase del Estudio
  const EXP_FIRST_PHASE = 3;  // primera fase de Expedientes
  const PAGE_PHASES = { estudio: [0, 1, 2], expediente: [3, 4] };
  const phasePageOf = idx => (idx >= EXP_FIRST_PHASE ? "expediente" : "estudio");
  const pageSection = page => (page === "estudio" ? "estudios" : "expedientes");

  // Generador de identificadores oficiales de expediente (Formato: SFN-YYYY-XXXX alfanumérico)
  function generateExpedienteId(year = 2026) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `SFN-${year}-${code}`;
  }

  /* ---------- Datos Maestros de Expedientes Estancos ---------- */
  const EXPEDIENTES = [
    {
      id: "SFN-2026-H6T4",
      tituloGenerico: "Superestructura y armamento de vía — Ramal Factoría VW",
      producto: "Superestructura y armamento de vía — Ramal Factoría VW",
      tipoMaterial: "Traviesas — Superestructura",
      subtipo: "3 suministros coordinados (Traviesas PR-22, Sujeciones y Balasto)",
      unidades: "14.500 traviesas + 29.000 cjtos sujeción + 8.500 t balasto",
      cliente: "Infraestructuras del Norte, S.A.",
      destinatarioFinal: "Línea de Acceso y Vías Factoría Volkswagen (Conexión Red Adif)",
      proveedor: "IberRail Components, S.L.",
      presupuestoTotal: "482.000 €",
      faseActual: 2, // 3. Gestión del pedido
      plazoPactado: "42 días",
      plazoRealEstimado: "48 días",
      desviacionDias: "+6 días (Demora por curado térmico)",
      estado: "review",
      incidencias: [
        {
          id: "REG-001",
          sumId: "SUM-01",
          titulo: "Demora de curado por ola de calor en factoría",
          descripcion: "Se ha detectado una desaceleración crítica en el proceso de fraguado y curado térmico de las 14.500 traviesas monobloque PR-22 en la factoría de Vitoria debido a temperaturas extremas sostenidas (+39ºC). Desmoldar prematuramente comprometería la resistencia característica a compresión y flexión exigida por la norma EN 13230-2.",
          solucion: "SOFEIN propone articular un suministro fraccionado en dos entregas: Sub-lote A (7.000 unidades) en la fecha original pactada y Sub-lote B (7.500 unidades) 6 días después. Con ello, el constructor mantiene el ritmo de acopio sin paralizar el montaje de vía en la Factoría Volkswagen.",
          fechaRegistro: "16 jun 2026",
          previo: { fechaEntrega: "14 oct 2026", fechaEntregaIso: "2026-10-14", unidades: "14.500", presupuesto: "280.000 €" },
          nuevaFechaEntregaIso: "2026-10-20",
          nuevasUnidades: null,
          nuevoPresupuesto: null,
          adjuntos: [
            { name: "Informe de laboratorio de curado", file: "Informe-Laboratorio-Curado-IberRail.pdf", visibleTo: ["admin", "cliente", "proveedor"] }
          ],
          firmaProveedor: true,
          firmaProveedorFecha: "16 jun 2026, 11:45",
          firmaProveedorUsuario: "Carlos Mendía (IberRail)",
          firmaCliente: false,
          firmaClienteFecha: null,
          firmaClienteUsuario: null,
          adendaId: null,
          adendaFecha: null,
          adendaHash: null
        },
        {
          id: "REG-002",
          sumId: "SUM-02",
          titulo: "Ampliación de placas de asiento para el ramal de acceso",
          descripcion: "El cliente comunica la ampliación del ramal de acceso a la factoría, que requiere 1.500 placas de asiento PR-22 adicionales sobre el pedido inicial.",
          solucion: "SOFEIN acuerda con el proveedor ampliar el pedido en 1.500 unidades al mismo precio unitario, manteniendo la fecha de entrega pactada.",
          fechaRegistro: "02 jun 2026",
          previo: { fechaEntrega: "18 oct 2026", fechaEntregaIso: "2026-10-18", unidades: "27.500", presupuesto: "116.000 €" },
          nuevaFechaEntregaIso: null,
          nuevasUnidades: "29.000",
          nuevoPresupuesto: "122.000 €",
          adjuntos: [],
          firmaProveedor: true,
          firmaProveedorFecha: "03 jun 2026, 09:10",
          firmaProveedorUsuario: "Carlos Mendía (IberRail)",
          firmaCliente: true,
          firmaClienteFecha: "03 jun 2026, 12:30",
          firmaClienteUsuario: "Luis M. Aranzadi (Infraestructuras del Norte)",
          adendaId: "ADENDA-2026-01",
          adendaFecha: "03 jun 2026, 12:30",
          adendaHash: "sha256-7c1e94a0b2f35d6e8a9c0b1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f"
        }
      ],
      deliverables: {
        0: [ // 1. Alcance
          { name: "Pliego de Prescripciones Técnicas Adif", reqDate: "10 jun 2026", owner: "Cliente", state: "complete", format: "PDF", file: "PPT-Adif-NAV-2026.pdf", date: "12 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Pliego base verificado sin reservas" },
          { name: "Plano de Replanteo de Vía (Factoría VW)", reqDate: "10 jun 2026", owner: "Cliente", state: "complete", format: "DWG / PDF", file: "Plano-Acceso-VW-rev03.pdf", date: "12 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Revisión 03 aprobada para ejecución" }
        ],
        1: [ // 2. Proveedores
          { name: "Comparativa de Proveedores Homologados", reqDate: "13 jun 2026", owner: "SOFEIN", state: "complete", format: "PDF", file: "Comparativa-Fase1-Homologados.pdf", date: "14 jun 2026", visibleTo: ["admin", "cliente"], notes: "Preselección conforme a normativa" },
          { name: "Oferta Económica Vinculante IberRail", reqDate: "14 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Oferta-IberRail-RevFinal.pdf", date: "16 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Adjudicada · Incluye transporte y grúa" },
          { name: "Conformidad y Elección de Proveedor", reqDate: "16 jun 2026", owner: "Cliente", state: "complete", format: "Digital", file: "Adjudicacion-Formal-Cliente.pdf", date: "17 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Ratificada por dirección de obra" }
        ],
        2: [ // 3. Gestión del pedido
          { name: "Hoja de Pedido Formalizada (Tripartita)", reqDate: "17 jun 2026", owner: "SOFEIN", state: "complete", format: "PDF", file: "Hoja-Pedido-SOF-2026-014.pdf", date: "18 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Firmas digitales completas" },
          { name: "Ficha Técnica de Lote y Análisis de Material", reqDate: "18 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Ficha-Lote-IberRail-44.pdf", date: "19 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Hormigón HP-50 conforme" },
          { name: "Certificado de Ensayos Mecánicos EN 13230", reqDate: "19 jun 2026", owner: "Proveedor", state: "review", format: "PDF / Lab", file: "Ensayo-Fatiga-EN13230-Lote44.pdf", date: "Subido hace 2h", visibleTo: ["admin", "proveedor"], notes: "Pendiente validación SOFEIN" },
          { name: "Plan Logístico y Albaranes de Salida", reqDate: "22 jun 2026", owner: "Proveedor", state: "pending", format: "PDF", file: null, date: "Previsto 25 jun", visibleTo: ["admin", "cliente", "proveedor"], notes: "Requerido antes de expedición" }
        ],
        3: [ // 4. Cierre
          { name: "Acta de Recepción a Pie de Vía", reqDate: "28 jun 2026", owner: "Cliente", state: "pending", format: "PDF", file: null, date: "Al recibir lote", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Se habilita en descarga" },
          { name: "Certificado SOFEIN", reqDate: "30 jun 2026", owner: "SOFEIN", state: "pending", format: "Certificado", file: null, date: "Al cierre", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Sello criptográfico final" }
        ]
      },
      matching: {
        faseSelector: "adjudicado",
        proveedoresRecomendados: ["PRV-01", "PRV-06", "PRV-07"],
        proveedoresPreseleccionadosPorAdmin: ["PRV-01", "PRV-06", "PRV-07"],
        proveedoresSeleccionadosPorCliente: ["PRV-01", "PRV-06"],
        cotizaciones: {
          "PRV-01": {
            proveedorId: "PRV-01",
            nombre: "IberRail Components, S.L.",
            cif: "B-48192837",
            sede: "Amurrio (Álava) / Bilbao",
            precioUnitario: "33,24 €/ud",
            precioTotal: "482.000 €",
            plazoSemanas: "6 semanas (42 días)",
            desviacionPlazoDias: 0,
            validezOferta: "60 días",
            condicionesPago: "60 días confirmada",
            garantia: "10 años anticorrosión",
            puntuacionTecnica: "98/100",
            requisitosConfirmados: [
              "Trazabilidad lote a lote con código QR",
              "Ensayos de rotura dinámica en laboratorio ENAC",
              "Transporte y descarga a pie de vía con grúa",
              "Garantía anticorrosión 10 años"
            ],
            archivoOferta: "Oferta-IberRail-RevFinal.pdf",
            estado: "adjudicada",
            fechaEnvio: "16 jun, 10:15"
          },
          "PRV-06": {
            proveedorId: "PRV-06",
            nombre: "Prefabricados Prefarail, S.A.",
            cif: "A-50129384",
            sede: "Zaragoza",
            precioUnitario: "34,50 €/ud",
            precioTotal: "500.250 €",
            plazoSemanas: "6,5 semanas (46 días)",
            desviacionPlazoDias: +4,
            validezOferta: "45 días",
            condicionesPago: "60 días fecha factura",
            garantia: "10 años",
            puntuacionTecnica: "96/100",
            requisitosConfirmados: [
              "Capacidad fabril de 800 traviesas/día",
              "Ensayos de carga estática y dinámica en planta",
              "Transporte especial en bateas homologadas"
            ],
            archivoOferta: "Oferta-Prefarail-PR22.pdf",
            estado: "recibida",
            fechaEnvio: "16 jun, 12:40"
          }
        },
        requisitosExigidosCliente: [
          "Trazabilidad lote a lote con código QR",
          "Ensayos de rotura dinámica en laboratorio ENAC",
          "Transporte y descarga a pie de vía con grúa"
        ],
        proveedorAdjudicado: "IberRail Components, S.L."
      }
    },
    {
      id: "SFN-2026-K9M2",
      tituloGenerico: "Renovación de carril y sujeción — Línea 4 Metro Bilbao",
      producto: "Renovación de carril y sujeción — Línea 4 Metro Bilbao",
      tipoMaterial: "Carril — Superestructura",
      subtipo: "2 suministros (Carril laminado 54E1 y Aparatos de dilatación)",
      unidades: "1.200 t carril 54E1 + 24 parejas aparatos",
      cliente: "Metro de Bilbao",
      solicitante: { nombre: "Leire Aguirre Mendia", cargo: "Oficina técnica", email: "" },
      destinatarioFinal: "Consorcio de Transportes de Bizkaia (Línea 4)",
      proveedor: "Norte Vía Industrial, S.A.",
      presupuestoTotal: "1.140.000 €",
      faseActual: 1, // 2. Proveedores
      plazoPactado: "60 días",
      plazoRealEstimado: "58 días",
      desviacionDias: "-2 días (Ritmo óptimo)",
      estado: "review",
      incidencias: [],
      deliverables: {
        0: [
          { name: "Especificación Técnica Barra Larga Soldada", reqDate: "09 jun 2026", owner: "Cliente", state: "complete", format: "PDF", file: "Pliego-54E1-MetroBilbao.pdf", date: "11 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Perfil 54E1 Grado R260" }
        ],
        1: [
          { name: "Comparativa de 3 Laminadores Homologados", reqDate: "12 jun 2026", owner: "SOFEIN", state: "complete", format: "PDF", file: "Comparativa-Carril-Fase1.pdf", date: "13 jun 2026", visibleTo: ["admin", "cliente"], notes: "3 talleres cumplen pliego" },
          { name: "Oferta Económica y Plazo Norte Vía", reqDate: "13 jun 2026", owner: "Proveedor", state: "review", format: "PDF", file: "Oferta-NorteVia-54E1.pdf", date: "Ayer", visibleTo: ["admin", "proveedor"], notes: "En revisión por SOFEIN antes de compartir" }
        ],
        2: [],
        3: []
      },
      matching: {
        faseSelector: "comparativa",
        proveedoresRecomendados: ["PRV-02", "PRV-04", "PRV-05"],
        proveedoresPreseleccionadosPorAdmin: ["PRV-02", "PRV-04", "PRV-05"],
        proveedoresSeleccionadosPorCliente: ["PRV-02", "PRV-04", "PRV-05"],
        cotizaciones: {
          "PRV-02": {
            proveedorId: "PRV-02",
            nombre: "Norte Vía Industrial, S.A.",
            cif: "A-33291845",
            sede: "Gijón (Asturias)",
            precioUnitario: "945 €/t",
            precioTotal: "1.134.000 €",
            plazoSemanas: "8 semanas (56 días)",
            desviacionPlazoDias: -4,
            validezOferta: "45 días",
            condicionesPago: "60 días fecha factura",
            garantia: "10 años trazabilidad total",
            puntuacionTecnica: "98/100",
            requisitosConfirmados: [
              "Barra larga soldada (tramos hasta 108 m)",
              "Ensayos no destructivos ultrasonidos al 100%",
              "Certificado de colada siderúrgica trazable",
              "Cumplimiento estricto perfil 54E1 Grado R260"
            ],
            archivoOferta: "Oferta-NorteVia-54E1.pdf",
            estado: "recibida",
            fechaEnvio: "13 jun, 16:40"
          },
          "PRV-04": {
            proveedorId: "PRV-04",
            nombre: "Siderúrgica Ferroviaria Ibérica, S.L.",
            cif: "B-46091244",
            sede: "Sagunto (Valencia)",
            precioUnitario: "960 €/t",
            precioTotal: "1.152.000 €",
            plazoSemanas: "7 semanas (49 días)",
            desviacionPlazoDias: -11,
            validezOferta: "60 días",
            condicionesPago: "60 días confirming",
            garantia: "8 años anticorrosión",
            puntuacionTecnica: "95/100",
            requisitosConfirmados: [
              "Suministro en barras de 72m / 108m",
              "Ensayos mecánicos certificados por laboratorio ENAC",
              "Plan logístico coordinado de fletes por ferrocarril"
            ],
            archivoOferta: "Oferta-SFI-Bilbao-54E1.pdf",
            estado: "recibida",
            fechaEnvio: "14 jun, 11:20"
          },
          "PRV-05": {
            proveedorId: "PRV-05",
            nombre: "Rails & Tracks Iberia, S.A.",
            cif: "A-28190342",
            sede: "Madrid / Bilbao",
            precioUnitario: "930 €/t",
            precioTotal: "1.116.000 €",
            plazoSemanas: "9 semanas (63 días)",
            desviacionPlazoDias: +3,
            validezOferta: "30 días",
            condicionesPago: "90 días confirming",
            garantia: "5 años estándar",
            puntuacionTecnica: "91/100",
            requisitosConfirmados: [
              "Control geométrico láser en continuo",
              "Certificado metalográfico por lote"
            ],
            archivoOferta: "Oferta-RailsTracks-54E1.pdf",
            estado: "recibida",
            fechaEnvio: "14 jun, 18:05"
          }
        },
        requisitosExigidosCliente: [
          "Barra larga soldada (tramos hasta 108 m)",
          "Ensayos no destructivos ultrasonidos al 100%",
          "Certificado de colada siderúrgica trazable"
        ],
        proveedorAdjudicado: null
      }
    },
    {
      id: "SFN-2026-B3R8",
      tituloGenerico: "Sistemas de fijación elástica y placas — Tramo Terrassa-Sabadell",
      producto: "Sistemas de fijación elástica y placas — Tramo Terrassa-Sabadell",
      tipoMaterial: "Fijaciones — Superestructura",
      subtipo: "2 suministros (Clip elástico SKL-14 y Suelas antivibratorias)",
      unidades: "29.000 conjuntos SKL-14 + 14.500 suelas",
      cliente: "Ferrocarrils de la Generalitat de Catalunya",
      destinatarioFinal: "FGC Infraestructures (Tramo Terrassa - Sabadell)",
      proveedor: "IberRail Components, S.L.",
      presupuestoTotal: "215.000 €",
      faseActual: 3, // 4. Cierre
      finalizado: true,
      plazoPactado: "28 días",
      plazoRealEstimado: "29 días",
      desviacionDias: "+1 día (Retención aduanera resuelta)",
      estado: "review",
      incidencias: [],
      deliverables: {
        0: [{ name: "Pliego Ensayos Fatiga Dinámica", reqDate: "01 jun 2026", owner: "Cliente", state: "complete", format: "PDF", file: "Pliego-SKL14-FGC.pdf", date: "03 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Validado conforme UNE-EN 13481" }],
        1: [{ name: "Oferta Aprobada y Adjudicación", reqDate: "05 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Oferta-FGC-IberRail.pdf", date: "07 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Adjudicación directa confirmada" }],
        2: [
          { name: "Hoja de Pedido Formalizada", reqDate: "08 jun 2026", owner: "SOFEIN", state: "complete", format: "PDF", file: "Pedido-SKL14.pdf", date: "08 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Contrato firmado" },
          { name: "Certificado EN 13481 Ensayos Dinámicos", reqDate: "12 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Cert-EN13481-Lab.pdf", date: "14 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Ensayo 3M ciclos superado" },
          { name: "Albarán de Salida de Fábrica", reqDate: "16 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Albaran-Transp-089.pdf", date: "18 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Expedición completa entregada" }
        ],
        3: [
          { name: "Acta de Descarga a Pie de Vía", reqDate: "18 jun 2026", owner: "SOFEIN", state: "review", format: "PDF", file: "Acta-Descarga-FGC.pdf", date: "Ayer", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Pendiente firma cierre final" }
        ]
      }
    },
    {
      id: "SFN-2026-W4P7",
      tituloGenerico: "Suministro de traviesas y aparatos — Tramo Medina del Campo",
      producto: "Suministro de traviesas y aparatos — Tramo Medina del Campo",
      tipoMaterial: "Traviesas de Madera — Especial",
      subtipo: "3 suministros (Traviesas roble, Desvíos y Placas de asiento)",
      unidades: "3.200 traviesas + 4 desvíos + 6.400 placas",
      cliente: "Adif Mantenimiento Red Convencional",
      destinatarioFinal: "ADIF Red Convencional (Tramo Medina del Campo)",
      proveedor: "Madera Vía Ibérica, S.A.",
      presupuestoTotal: "198.000 €",
      faseActual: 2, // 3. Gestión del pedido
      plazoPactado: "35 días",
      plazoRealEstimado: "35 días",
      desviacionDias: "0 días (En cronograma)",
      estado: "review",
      incidencias: [],
      deliverables: {
        0: [{ name: "Especificación de Tratamiento Vacío-Presión", reqDate: "14 jun 2026", owner: "Cliente", state: "complete", format: "PDF", file: "Pliego-Creosota.pdf", date: "15 jun 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Norma UNE-EN 13145" }],
        1: [{ name: "Oferta Aceptada Madera Vía", reqDate: "16 jun 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Oferta-MaderaVia.pdf", date: "17 jun 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Condiciones validadas" }],
        2: [{ name: "Hoja de Pedido y Póliza de Suministro", reqDate: "18 jun 2026", owner: "SOFEIN", state: "review", format: "PDF", file: "Hoja-Pedido-Madera.pdf", date: "Hoy", visibleTo: ["admin", "cliente", "proveedor"], notes: "En revisión de firmas" }],
        3: []
      }
    },
    {
      id: "SFN-2026-D8J5",
      tituloGenerico: "Lote de clavazón y fijación metálica — Miranda de Ebro",
      producto: "Lote de clavazón y fijación metálica — Miranda de Ebro",
      tipoMaterial: "Tirafondos — Superestructura",
      subtipo: "2 suministros (Tirafondos TF-24 y Arandelas Fe6)",
      unidades: "62.000 tirafondos + 124.000 arandelas",
      cliente: "Infraestructuras del Norte, S.A.",
      destinatarioFinal: "ADIF Red Convencional (Tramo Miranda de Ebro)",
      proveedor: "IberRail Components, S.L.",
      presupuestoTotal: "74.400 €",
      faseActual: 2, // Cerrado durante 3. Gestión del pedido (no finalizado)
      cerrado: true,
      fechaCierre: "18 mar 2026",
      motivoCierre: "proyecto_anulado",
      motivoCierreDetalle: "Adif suspende la renovación del tramo de Miranda de Ebro y el cliente anula el pedido antes de fabricar.",
      hitosFechas: ["10 feb 2026", "20 feb 2026", "18 mar 2026", "—"],
      plazoPactado: "45 días",
      plazoRealEstimado: "44 días",
      desviacionDias: "Sin entrega (expediente cerrado)",
      estado: "complete",
      incidencias: [],
      deliverables: {
        0: [{ name: "Especificación Técnica de Tirafondos", reqDate: "08 feb 2026", owner: "Cliente", state: "complete", format: "PDF", file: "Espec-TF24-ADIF.pdf", date: "10 feb 2026", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Conforme pliego ADIF" }],
        1: [{ name: "Oferta Económica Vinculante IberRail", reqDate: "15 feb 2026", owner: "Proveedor", state: "complete", format: "PDF", file: "Oferta-TF24-IberRail.pdf", date: "20 feb 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Adjudicada" }],
        2: [
          { name: "Hoja de Pedido Formalizada", reqDate: "25 feb 2026", owner: "SOFEIN", state: "complete", format: "PDF", file: "Hoja-Pedido-SOF-2026-003.pdf", date: "27 feb 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Firmada por todas las partes" }
        ],
        3: []
      }
    }
  ];

  /* ---------- Datos Maestros de Suministros Ferroviarios ---------- */
  const INITIAL_SUMINISTROS = [
    {
      id: "SUM-01",
      num: "01",
      tipo: "Traviesas",
      descripcion: "Hormigón monobloque PR-22 (7.250 m)",
      unidades: "14.500",
      unidadesNum: 14500,
      presupuesto: "280.000 €",
      expId: "SFN-2026-H6T4",
      proveedor: "IberRail Components, S.L.",
      cliente: "Infraestructuras del Norte, S.A.",
      destino: "Factoría Volkswagen (Acceso Red Adif)",
      ano: 2026,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 2,
      accionesPendientesRol: { admin: 2, cliente: 1, proveedor: 2 },
      fechaEntrega: "14 oct 2026",
      fechaEntregaIso: "2026-10-14",
      estado: "activo"
    },
    {
      id: "SUM-02",
      num: "02",
      tipo: "Placas",
      descripcion: "Sujeciones elásticas y placas de asiento PR-22",
      unidades: "29.000",
      unidadesNum: 29000,
      presupuesto: "122.000 €",
      expId: "SFN-2026-H6T4",
      proveedor: "IberRail Components, S.L.",
      cliente: "Infraestructuras del Norte, S.A.",
      destino: "Factoría Volkswagen (Acceso Red Adif)",
      ano: 2026,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 1,
      accionesPendientesRol: { admin: 1, cliente: 0, proveedor: 1 },
      fechaEntrega: "18 oct 2026",
      fechaEntregaIso: "2026-10-18",
      estado: "activo"
    },
    {
      id: "SUM-03",
      num: "03",
      tipo: "Balasto",
      descripcion: "Silíceo certificado Tipo 1",
      unidades: "8.500",
      unidadesNum: 8500,
      presupuesto: "80.000 €",
      expId: "SFN-2026-H6T4",
      proveedor: "Por determinar",
      cliente: "Infraestructuras del Norte, S.A.",
      destino: "Factoría Volkswagen (Acceso Red Adif)",
      ano: 2026,
      faseActual: 1,
      faseNombre: "2. Proveedores",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 1, proveedor: 0 },
      fechaEntrega: "28 oct 2026",
      fechaEntregaIso: "2026-10-28",
      estado: "activo"
    },
    {
      id: "SUM-04",
      num: "01",
      tipo: "Otros",
      descripcion: "Carril laminado 54E1 Grado R260 (18 km)",
      unidades: "1.200",
      unidadesNum: 1200,
      presupuesto: "920.000 €",
      expId: "SFN-2026-K9M2",
      proveedor: "Por determinar",
      cliente: "Metro de Bilbao",
      destino: "Consorcio Transportes Bizkaia (Línea 4)",
      ano: 2026,
      faseActual: 1,
      faseNombre: "2. Proveedores",
      accionesPendientes: 1,
      accionesPendientesRol: { admin: 1, cliente: 1, proveedor: 0 },
      fechaEntrega: "04 nov 2026",
      fechaEntregaIso: "2026-11-04",
      estado: "activo"
    },
    {
      id: "SUM-05",
      num: "02",
      tipo: "Otros",
      descripcion: "Aparatos de dilatación y bridas aislantes 54E1",
      unidades: "24",
      unidadesNum: 24,
      presupuesto: "220.000 €",
      expId: "SFN-2026-K9M2",
      proveedor: "Por determinar",
      cliente: "Metro de Bilbao",
      destino: "Consorcio Transportes Bizkaia (Línea 4)",
      ano: 2026,
      faseActual: 0,
      faseNombre: "1. Alcance",
      accionesPendientes: 1,
      accionesPendientesRol: { admin: 1, cliente: 1, proveedor: 0 },
      fechaEntrega: "12 nov 2026",
      fechaEntregaIso: "2026-11-12",
      estado: "activo"
    },
    {
      id: "SUM-06",
      num: "01",
      tipo: "Traviesas",
      descripcion: "Madera tratada creosotada",
      unidades: "3.200",
      unidadesNum: 3200,
      presupuesto: "110.000 €",
      expId: "SFN-2026-W4P7",
      proveedor: "Madera Vía Ibérica, S.A.",
      cliente: "Adif Mantenimiento Red Convencional",
      destino: "ADIF Red Convencional (Medina del Campo)",
      ano: 2026,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 1,
      accionesPendientesRol: { admin: 1, cliente: 0, proveedor: 1 },
      fechaEntrega: "25 oct 2026",
      fechaEntregaIso: "2026-10-25",
      estado: "activo"
    },
    {
      id: "SUM-07",
      num: "02",
      tipo: "Otros",
      descripcion: "Desvíos y cruzamientos monobloque tipo C",
      unidades: "4",
      unidadesNum: 4,
      presupuesto: "58.000 €",
      expId: "SFN-2026-W4P7",
      proveedor: "IberRail Components, S.L.",
      cliente: "Adif Mantenimiento Red Convencional",
      destino: "ADIF Red Convencional (Medina del Campo)",
      ano: 2026,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 1, proveedor: 1 },
      fechaEntrega: "15 nov 2026",
      fechaEntregaIso: "2026-11-15",
      estado: "activo"
    },
    {
      id: "SUM-08",
      num: "03",
      tipo: "Placas",
      descripcion: "Placas de asiento para traviesa de madera",
      unidades: "6.400",
      unidadesNum: 6400,
      presupuesto: "30.000 €",
      expId: "SFN-2026-W4P7",
      proveedor: "Por determinar",
      cliente: "Adif Mantenimiento Red Convencional",
      destino: "ADIF Red Convencional (Medina del Campo)",
      ano: 2026,
      faseActual: 1,
      faseNombre: "2. Proveedores",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 0, proveedor: 0 },
      fechaEntrega: "20 nov 2026",
      fechaEntregaIso: "2026-11-20",
      estado: "activo"
    },
    {
      id: "SUM-09",
      num: "01",
      tipo: "Clips",
      descripcion: "Sujeciones elásticas y fijaciones SKL-14",
      unidades: "29.000",
      unidadesNum: 29000,
      presupuesto: "145.000 €",
      expId: "SFN-2026-B3R8",
      proveedor: "IberRail Components, S.L.",
      cliente: "Ferrocarrils de la Generalitat de Catalunya",
      destino: "FGC Infraestructures (Terrassa - Sabadell)",
      ano: 2025,
      faseActual: 3,
      faseNombre: "4. Finalización",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 0, proveedor: 0 },
      fechaEntrega: "18 oct 2026",
      fechaEntregaIso: "2026-10-18",
      estado: "finalizado"
    },
    {
      id: "SUM-10",
      num: "02",
      tipo: "Otros",
      descripcion: "Suelas bajo traviesa y elastómeros antivibratorios",
      unidades: "14.500",
      unidadesNum: 14500,
      presupuesto: "70.000 €",
      expId: "SFN-2026-B3R8",
      proveedor: "IberRail Components, S.L.",
      cliente: "Ferrocarrils de la Generalitat de Catalunya",
      destino: "FGC Infraestructures (Terrassa - Sabadell)",
      ano: 2025,
      faseActual: 3,
      faseNombre: "4. Finalización",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 0, proveedor: 0 },
      fechaEntrega: "18 oct 2026",
      fechaEntregaIso: "2026-10-18",
      estado: "finalizado"
    },
    {
      id: "SUM-11",
      num: "01",
      tipo: "Tirafondos",
      descripcion: "Acero tratado TF-24",
      unidades: "62.000",
      unidadesNum: 62000,
      presupuesto: "48.400 €",
      expId: "SFN-2026-D8J5",
      proveedor: "IberRail Components, S.L.",
      cliente: "Infraestructuras del Norte, S.A.",
      destino: "ADIF Red Convencional (Miranda de Ebro)",
      ano: 2025,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 0, proveedor: 0 },
      fechaEntrega: "29 abr 2026",
      fechaEntregaIso: "2026-04-29",
      motivoCierre: "proyecto_anulado",
      estado: "cerrado"
    },
    {
      id: "SUM-12",
      num: "02",
      tipo: "Otros",
      descripcion: "Arandelas elásticas dobles Fe6",
      unidades: "124.000",
      unidadesNum: 124000,
      presupuesto: "26.000 €",
      expId: "SFN-2026-D8J5",
      proveedor: "IberRail Components, S.L.",
      cliente: "Infraestructuras del Norte, S.A.",
      destino: "ADIF Red Convencional (Miranda de Ebro)",
      ano: 2025,
      faseActual: 2,
      faseNombre: "3. Gestión del pedido",
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 0, proveedor: 0 },
      fechaEntrega: "29 abr 2026",
      fechaEntregaIso: "2026-04-29",
      motivoCierre: "proyecto_anulado",
      estado: "cerrado"
    }
  ];

  let SUMINISTROS = [...INITIAL_SUMINISTROS];

  /* Los datos de ejemplo se escribieron con 4 fases (0 Alcance, 1 Proveedores, 2 Gestión del pedido,
     3 Finalización). Con la fase Contrato (índice 2) se desplazan aquí una sola vez al cargar. */
  (function migrateDemoDataToFivePhases() {
    const shiftDeliv = d => {
      if (!d) return d;
      return { 0: d[0] || [], 1: d[1] || [], 2: [], 3: d[2] || [], 4: d[3] || [] };
    };
    const shiftIdx = n => (typeof n === "number" && n >= 2 ? n + 1 : n);
    EXPEDIENTES.forEach(e => {
      e.faseActual = shiftIdx(e.faseActual);
      e.deliverables = shiftDeliv(e.deliverables);
    });
    SUMINISTROS.forEach(x => {
      x.faseActual = shiftIdx(x.faseActual);
      if (x.deliverables) x.deliverables = shiftDeliv(x.deliverables);
      const ph = PHASES[Math.min(x.faseActual ?? 0, PHASES.length - 1)];
      x.faseNombre = `${ph.num}. ${ph.name}`;
    });
    // Demo de la fase Contrato: SUM-03 (Balasto, H6T4) con contrato enviado a firma a cliente y proveedor
    const demo = SUMINISTROS.find(x => x.id === "SUM-03");
    if (demo) {
      demo.faseActual = CONTRACT_PHASE;
      demo.faseNombre = `${PHASES[CONTRACT_PHASE].num}. ${PHASES[CONTRACT_PHASE].name}`;
      demo.proveedor = "IberRail Components, S.L.";
      demo.contratoDemo = { estado: "pendiente_firmas", generadoFecha: "02 dic 2026" };
    }
    // F1 demo: SUM-02 (H6T4) entregado y en Finalización, a falta de generar el acta
    const s2 = SUMINISTROS.find(x => x.id === "SUM-02");
    if (s2) { s2.faseActual = PHASES.length - 1; s2.faseNombre = `${PHASES[s2.faseActual].num}. ${PHASES[s2.faseActual].name}`; s2.estadoPedido = 4; }
    // Proceso convencional (A): W4P7 y un estudio nuevo de Infraestructuras del Norte con la oferta de SOFEIN enviada
    const w4 = EXPEDIENTES.find(e => e.id === "SFN-2026-W4P7");
    if (w4) {
      w4.proceso = "convencional";
      (w4.deliverables[0] || []).forEach(d => { d.reenviado = true; });
    }
    const cliR7 = "Infraestructuras del Norte, S.A.";
    const destR7 = "ADIF Red Convencional (Variante de Pancorbo)";
    EXPEDIENTES.push({
      id: "SFN-2026-R7C2",
      tituloGenerico: "Sujeciones elásticas — Variante de Pancorbo",
      producto: "Sujeciones elásticas — Variante de Pancorbo",
      tipoMaterial: "Clips — Superestructura",
      subtipo: "2 suministros (Sujeciones elásticas tipo W y placas de asiento)",
      numSuministros: 2,
      unidades: "18.000 uds + 9.000 uds",
      cliente: cliR7,
      solicitante: { nombre: "Iker Zubiri Etxeberria", cargo: "Jefe de obra", email: "i.zubiri@infranorte.es" },
      destinatarioFinal: destR7,
      proveedor: "Por determinar",
      presupuestoTotal: "168.000 €",
      proximaEntregaFecha: "15 feb 2027",
      proximaEntregaDiff: "En plazo",
      proximaEntregaTone: "ontime",
      faseActual: 1,
      plazoPactado: "45 días",
      plazoRealEstimado: "45 días",
      desviacionDias: "0 días (En cronograma)",
      estado: "review",
      proceso: "convencional",
      confirmacionCliente: "confirmado",
      confirmacionClienteFecha: "28 nov 2026",
      incidencias: [],
      deliverables: {
        0: [{ name: "Pliego de sujeciones elásticas tipo W", reqDate: "25 nov 2026", owner: "Cliente", state: "complete", format: "PDF", file: "Pliego-Sujeciones-Pancorbo.pdf", date: "26 nov 2026", visibleTo: ["admin", "cliente", "proveedor"], notes: "Carril 54E1 · EN 13481", reenviado: true }],
        1: [], 2: [], 3: [], 4: []
      }
    });
    SUMINISTROS.push({
      id: "SUM-13",
      num: "01",
      tipo: "Clips",
      descripcion: "Sujeciones elásticas tipo W para carril 54E1",
      unidades: "18.000",
      unidadesNum: 18000,
      presupuesto: "96.000 €",
      expId: "SFN-2026-R7C2",
      proveedor: "Por determinar",
      cliente: cliR7,
      destino: destR7,
      ano: 2026,
      faseActual: 1,
      faseNombre: `${PHASES[1].num}. ${PHASES[1].name}`,
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 1, proveedor: 0 },
      fechaEntrega: "15 feb 2027",
      fechaEntregaIso: "2027-02-15",
      estado: "activo"
    }, {
      id: "SUM-14",
      num: "02",
      tipo: "Placas",
      descripcion: "Placas de asiento elásticas para carril 54E1",
      unidades: "9.000",
      unidadesNum: 9000,
      presupuesto: "72.000 €",
      expId: "SFN-2026-R7C2",
      proveedor: "Por determinar",
      cliente: cliR7,
      destino: destR7,
      ano: 2026,
      faseActual: 1,
      faseNombre: `${PHASES[1].num}. ${PHASES[1].name}`,
      accionesPendientes: 0,
      accionesPendientesRol: { admin: 0, cliente: 1, proveedor: 0 },
      fechaEntrega: "22 feb 2027",
      fechaEntregaIso: "2027-02-22",
      estado: "activo"
    });
  })();

  /* ---------- Catálogos maestros de SOFEIN (Administración) ----------
     Fuente única de Productos y Conformidades que alimenta los selectores del
     constructor de expedientes, el alta/edición de proveedores y el registro de
     certificados. Se persisten en localStorage para sobrevivir a recargas. */
  const CATALOG_STORAGE_KEYS = {
    productos: "sofein_catalogo_productos_v3",
    conformidades: "sofein_catalogo_conformidades_v1"
  };

  const PRODUCTO_TIPOS = ["Traviesas", "Placas", "Tirafondos", "Clips", "Balasto", "Otros"];
  // «detalles»: tercer nivel (traviesas › madera › roble). Son ejemplos hasta tener los listados de Flor
  const DEFAULT_CATALOGO_PRODUCTOS = [
    { id: "PRD-01", tipo: "Traviesas", subtipo: "Hormigón", detalles: ["Monobloque", "Bibloque"], norma: "EN 13230", activo: true },
    { id: "PRD-02", tipo: "Traviesas", subtipo: "Madera", detalles: ["Roble", "Caoba"], norma: "UNE-EN 13145", activo: true },
    { id: "PRD-03", tipo: "Placas", subtipo: "", norma: "EN 13481-2", activo: true },
    { id: "PRD-04", tipo: "Tirafondos", subtipo: "", norma: "EN 13481", activo: true },
    { id: "PRD-05", tipo: "Clips", subtipo: "", norma: "EN 13481", activo: true },
    { id: "PRD-06", tipo: "Balasto", subtipo: "", norma: "UNE-EN 13450", activo: true },
    { id: "PRD-07", tipo: "Otros", subtipo: "", norma: "", activo: true }
  ].map(p => ({ ...p, nombre: p.subtipo ? `${p.tipo} · ${p.subtipo}` : p.tipo, etiqueta: p.tipo, detalles: p.detalles || [] }));

  const DEFAULT_CATALOGO_CONFORMIDADES = [
    { id: "CNF-01", nombre: "ISO 9001", tipo: "Sistema de gestión", emisor: "ENAC / AENOR", ambito: "Gestión de la calidad", activo: true },
    { id: "CNF-02", nombre: "ISO 14001", tipo: "Sistema de gestión", emisor: "ENAC / AENOR", ambito: "Gestión ambiental", activo: true },
    { id: "CNF-03", nombre: "ISO 45001", tipo: "Sistema de gestión", emisor: "ENAC / AENOR", ambito: "Seguridad y salud laboral", activo: true },
    { id: "CNF-04", nombre: "AENOR EN 13230", tipo: "Norma de producto", emisor: "AENOR", ambito: "Traviesas de hormigón", activo: true },
    { id: "CNF-05", nombre: "EN 13230-2", tipo: "Norma de producto", emisor: "Laboratorio ENAC", ambito: "Traviesas monobloque", activo: true },
    { id: "CNF-06", nombre: "EN 13674-1", tipo: "Norma de producto", emisor: "Laboratorio ENAC", ambito: "Carril", activo: true },
    { id: "CNF-07", nombre: "EN 13481", tipo: "Norma de producto", emisor: "Laboratorio ENAC", ambito: "Sistemas de fijación", activo: true },
    { id: "CNF-08", nombre: "UNE-EN 13450", tipo: "Norma de producto", emisor: "AENOR", ambito: "Balasto", activo: true },
    { id: "CNF-09", nombre: "Tratamiento UNE-EN 13145", tipo: "Norma de producto", emisor: "AENOR", ambito: "Traviesas de madera", activo: true },
    { id: "CNF-10", nombre: "Tratamiento autoclave", tipo: "Norma de producto", emisor: "Laboratorio ENAC", ambito: "Traviesas de madera", activo: true },
    { id: "CNF-11", nombre: "Certificado CE", tipo: "Marcado / Certificado", emisor: "Organismo notificado", ambito: "Producto", activo: true },
    { id: "CNF-12", nombre: "Marcado CE 2+", tipo: "Marcado / Certificado", emisor: "Organismo notificado", ambito: "Áridos y balasto", activo: true },
    { id: "CNF-13", nombre: "Certificado Lloyd's", tipo: "Marcado / Certificado", emisor: "Lloyd's Register", ambito: "Carril", activo: true },
    { id: "CNF-14", nombre: "Cadena FSC/PEFC", tipo: "Sostenibilidad", emisor: "FSC / PEFC", ambito: "Madera", activo: true },
    { id: "CNF-15", nombre: "PEFC Sostenible", tipo: "Sostenibilidad", emisor: "PEFC", ambito: "Madera", activo: true },
    { id: "CNF-16", nombre: "Adif NAV-2026", tipo: "Homologación Adif", emisor: "Adif", ambito: "Traviesas y fijaciones", activo: true },
    { id: "CNF-17", nombre: "Adif 03.360.501", tipo: "Homologación Adif", emisor: "Adif", ambito: "Carril y aparatos", activo: true },
    { id: "CNF-18", nombre: "Adif Normativa Vía", tipo: "Homologación Adif", emisor: "Adif", ambito: "Superestructura", activo: true },
    { id: "CNF-19", nombre: "Adif Homologada", tipo: "Homologación Adif", emisor: "Adif", ambito: "Superestructura", activo: true },
    { id: "CNF-20", nombre: "Adif Tipo 1", tipo: "Homologación Adif", emisor: "Adif", ambito: "Balasto", activo: true },
    { id: "CNF-21", nombre: "Adif Tipo 1 AV", tipo: "Homologación Adif", emisor: "Adif", ambito: "Balasto alta velocidad", activo: true }
  ];

  function loadCatalog(kind, defaults) {
    try {
      const raw = localStorage.getItem(CATALOG_STORAGE_KEYS[kind]);
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) return parsed;
    } catch (e) { /* catálogo corrupto: se restauran los valores por defecto */ }
    return defaults.map(item => ({ ...item }));
  }

  const CATALOGOS = {
    productos: loadCatalog("productos", DEFAULT_CATALOGO_PRODUCTOS),
    conformidades: loadCatalog("conformidades", DEFAULT_CATALOGO_CONFORMIDADES)
  };

  // Catálogos guardados antes de existir «Detalle»: se completan con los valores por defecto
  CATALOGOS.productos.forEach(p => {
    if (Array.isArray(p.detalles)) return;
    const def = DEFAULT_CATALOGO_PRODUCTOS.find(d => d.tipo === p.tipo && d.subtipo === (p.subtipo || ""));
    p.detalles = def ? [...def.detalles] : [];
  });

  function saveCatalog(kind) {
    try {
      localStorage.setItem(CATALOG_STORAGE_KEYS[kind], JSON.stringify(CATALOGOS[kind]));
    } catch (e) { /* almacenamiento no disponible: el catálogo sigue vivo en memoria */ }
  }

  const getActiveProductos = () => CATALOGOS.productos.filter(p => p.activo !== false);
  const getActiveConformidades = () => CATALOGOS.conformidades.filter(c => c.activo !== false);

  const escHTML = str => String(str ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  /* ---------- Tipo › subtipo › detalle del suministro (formularios de creación) ---------- */
  const OPT_NUEVO = "__nuevo";
  const SUBTIPO_ESPECIAL = "Especial";
  const sameText = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  const prodTipo = p => p.tipo || p.etiqueta || p.nombre;
  const prodSubtipo = p => { const x = (p.subtipo || "").trim(); return x === "-" ? "" : x; };
  const uniqueTexts = list => list.filter((x, i) => x && list.findIndex(y => sameText(x, y)) === i);
  const productoLabel = ({ tipo, subtipo, detalle }) => [tipo, subtipo, detalle].filter(Boolean).join(" › ");

  // Valores nuevos que escribe el cliente: valen para su solicitud y entran en el catálogo cuando SOFEIN la valida
  let createNuevos = [];
  const getProductosForm = () => [...getActiveProductos(), ...createNuevos];
  const getSubtipos = tipo => uniqueTexts(getProductosForm().filter(p => sameText(prodTipo(p), tipo)).map(prodSubtipo)).filter(x => !sameText(x, SUBTIPO_ESPECIAL));
  const getDetalles = (tipo, subtipo) => uniqueTexts(getProductosForm()
    .filter(p => sameText(prodTipo(p), tipo) && sameText(prodSubtipo(p), subtipo))
    .flatMap(p => p.detalles || []));

  const optionHTML = (value, label = value) => `<option value="${escHTML(value)}">${escHTML(label)}</option>`;
  // «Otros» está siempre en el tipo; «Especial» y «Nuevo», siempre en el subtipo
  function renderProductoOptions() {
    const tipos = uniqueTexts(getActiveProductos().map(prodTipo)).filter(t => !sameText(t, "Otros"));
    return [...tipos, "Otros"].map(t => optionHTML(t)).join("");
  }
  function renderSubtipoOptions(tipo) {
    const subs = getSubtipos(tipo);
    return optionHTML("", subs.length ? "Elige el subtipo…" : "Sin subtipo") + [...subs, SUBTIPO_ESPECIAL].map(x => optionHTML(x)).join("") + optionHTML(OPT_NUEVO, "+ Nuevo subtipo…");
  }
  function renderDetalleOptions(tipo, subtipo) {
    if (!subtipo && getSubtipos(tipo).length) return optionHTML("", "Elige antes el subtipo");
    const dets = getDetalles(tipo, subtipo);
    return optionHTML("", dets.length ? "Elige el detalle…" : "Sin detalle") + dets.map(x => optionHTML(x)).join("") + optionHTML(OPT_NUEVO, "+ Nuevo detalle…");
  }

  // Alta de un subtipo o detalle desde un formulario: reutiliza la fila del catálogo si ya existe
  function addProductoToCatalog(tipo, subtipo = "", detalle = "") {
    const list = CATALOGOS.productos;
    let item = list.find(p => sameText(prodTipo(p), tipo) && sameText(prodSubtipo(p), subtipo));
    if (!item) {
      item = { id: nextCatalogId("productos"), tipo, subtipo, detalles: [], norma: "", activo: true, nombre: subtipo ? `${tipo} · ${subtipo}` : tipo, etiqueta: tipo };
      const last = list.map(prodTipo).lastIndexOf(tipo);
      list.splice(last < 0 ? list.length : last + 1, 0, item);
    }
    item.activo = true;
    if (detalle && !(item.detalles || []).some(d => sameText(d, detalle))) item.detalles = [...(item.detalles || []), detalle];
    saveCatalog("productos");
  }

  // Unidad habitual de cada tipo: da nombre al campo de cantidad y completa los números sin unidad
  function getUnidadInfo(tipo = "") {
    if (/balasto|carril/i.test(tipo)) return { label: "Toneladas", unidad: "toneladas", ejemplo: "2.500 toneladas" };
    if (sameText(tipo, "Otros")) return { label: "Cantidad y unidad", unidad: "unidades", ejemplo: "120 unidades, 30 m³…" };
    return { label: "Unidades", unidad: "unidades", ejemplo: "14.500 unidades" };
  }
  // «14.500» → «14.500 unidades» (o toneladas); si ya lleva unidad, se respeta
  function cantidadTexto(cantidad, tipo) {
    const txt = String(cantidad || "").trim();
    if (!/^\d[\d.,\s]*$/.test(txt)) return txt;
    return `${/^\d+(,\d{1,3})?$/.test(txt) ? fmtNumEs(Number(txt.replace(",", ".")), 0, 3) : txt} ${getUnidadInfo(tipo).unidad}`;
  }
  // Primer número del texto, en formato español: «2.500,5 m3» → 2500.5
  function parseCantidad(cantidad) {
    const m = String(cantidad || "").match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?/);
    if (!m) return 0;
    const esMiles = /^\d{1,3}(\.\d{3})+/.test(m[0]);
    return Number((esMiles ? m[0].replace(/\./g, "") : m[0]).replace(",", ".")) || 0;
  }

  // Notas del estudio o expediente: varias, cada una con quién la ve
  const getExpNotas = (exp, role = "admin") => (Array.isArray(exp.notas) ? exp.notas : [])
    .filter(n => role === "admin" || n.visibleTo.includes(role));
  function notaVisibilityText(visibleTo) {
    const otros = visibleTo.filter(r => r !== "admin");
    return otros.length ? ["SOFEIN", ...otros].join(", ") : "solo SOFEIN (interna)";
  }

  /* ---------- Avisos Categorizados (Apuntes 06 — Inbox Central) ---------- */
  const NOTICES = [
    {
      id: "AV-01",
      expId: "SFN-2026-H6T4",
      sumId: "SUM-01",
      suministro: "01 · Traviesas PR-22",
      categoria: "Incidencia / Mediación",
      tagClass: "warning",
      titulo: "Propuesta de mediación de plazo pendiente de firma",
      descripcion: "SOFEIN ha emitido la propuesta para desdoblar la entrega en dos sub-lotes tras la ola de calor. Requiere firma del constructor.",
      fecha: "Hoy, 10:35",
      roles: ["admin", "cliente"],
      accion: "Ver Mediación",
      enlace: "#cliente/expedientes/SFN-2026-H6T4?tab=incidents&openMediation=REG-001"
    },
    {
      id: "AV-02",
      expId: "SFN-2026-H6T4",
      sumId: "SUM-01",
      suministro: "01 · Traviesas PR-22",
      categoria: "Documentación",
      tagClass: "review",
      titulo: "Nuevo ensayo mecánico EN 13230 recibido",
      descripcion: "IberRail Components ha adjuntado los resultados de rotura dinámica en la ranura documental de Fase 4.",
      fecha: "Hoy, 09:15",
      roles: ["admin", "proveedor"],
      accion: "Validar Documento",
      enlace: "#admin/expedientes/SFN-2026-H6T4?tab=deliverables"
    },
    {
      id: "AV-03",
      expId: "SFN-2026-K9M2",
      sumId: "SUM-04",
      suministro: "04 · Carril 54E1",
      categoria: "Cotización",
      tagClass: "complete",
      titulo: "Preselección de 3 laminadores completada",
      descripcion: "SOFEIN ha fijado los proveedores de carril 54E1. El cliente debe seleccionar a quién solicitar oferta vinculante.",
      fecha: "Ayer, 16:40",
      roles: ["admin", "cliente"],
      accion: "Revisar Proveedores",
      enlace: "#admin/selector/SFN-2026-K9M2"
    },
    {
      id: "AV-04",
      expId: "SFN-2026-B3R8",
      sumId: "SUM-09",
      suministro: "09 · Fijaciones SKL-14",
      categoria: "Logística / Plazo",
      tagClass: "info",
      titulo: "Albarán de salida y despacho confirmado",
      descripcion: "Salida de fábrica autorizada para 29.000 fijaciones SKL-14 con destino al tramo Terrassa-Sabadell (FGC).",
      fecha: "18 jun, 11:00",
      roles: ["admin", "cliente", "proveedor"],
      accion: "Consultar Albarán",
      enlace: "#admin/expedientes/SFN-2026-B3R8?tab=deliverables"
    },
    {
      id: "AV-05",
      expId: "SFN-2026-W4P7",
      sumId: "SUM-06",
      suministro: "06 · Traviesas de madera",
      categoria: "Formalización",
      tagClass: "review",
      titulo: "Póliza de suministro y hoja de pedido emitida",
      descripcion: "SOFEIN ha emitido el documento de formalización para las 3.200 traviesas de madera creosotada.",
      fecha: "Hoy, 08:30",
      roles: ["admin", "cliente"],
      accion: "Revisar Póliza",
      enlace: "#admin/expedientes/SFN-2026-W4P7?tab=deliverables"
    },
    {
      id: "AV-06",
      expId: "SFN-2026-H6T4",
      sumId: "SUM-02",
      suministro: "02 · Sujeciones PR-22",
      categoria: "Calidad / Ensayo",
      tagClass: "complete",
      titulo: "Ficha de lote y análisis de material aprobados",
      descripcion: "SOFEIN ha acreditado la conformidad de la ficha técnica de lote 44 remitida por IberRail.",
      fecha: "Ayer, 12:10",
      roles: ["admin", "proveedor"],
      accion: "Ver Ficha",
      enlace: "#admin/expedientes/SFN-2026-H6T4?tab=deliverables"
    }
  ];

  /* ---------- Directorio: Proveedores y Clientes (Apuntes 06) ---------- */
  const DIRECTORIO_PROVEEDORES = [
    {
      id: "PRV-01",
      nombre: "IberRail Components, S.L.",
      cif: "B-48192837",
      sede: "Amurrio (Álava) / Bilbao",
      categorias: ["Traviesas — Superestructura", "Fijaciones — Superestructura"],
      suministros: ["traviesas", "clips"],
      materiales: "Traviesas de Hormigón Monobloque PR-22 · Sujeciones SKL-14",
      homologado: true,
      homologaciones: ["Adif NAV-2026", "AENOR EN 13230", "Certificado CE"],
      conformidades: ["ISO 9001", "ISO 14001", "AENOR EN 13230", "Adif NAV-2026"],
      suministrosCondiciones: { clips: { leadTime: "35 días", condicionesPago: "60 días confirmada", conformidades: ["EN 13481"] } },
      notasInternas: "Muy fiables en plazo. Para volúmenes grandes, pedir el calendario de fabricación por semanas.",
      leadTimeMedio: "42 días",
      precioEstimado: "32 - 35 €/ud",
      condicionesPago: "60 días confirmada",
      requisitosQueCumple: [
        "Trazabilidad lote a lote con código QR",
        "Ensayos de rotura dinámica en laboratorio ENAC",
        "Transporte y descarga a pie de vía con grúa",
        "Garantía anticorrosión 10 años"
      ],
      score: "98% Conforme",
      email: "carlos.m@iberrail.es",
      telefono: "+34 945 393 210",
      telefonos: ["+34 945 393 210", "+34 629 418 307"],
      contacto: "carlos.m@iberrail.es"
    },
    {
      id: "PRV-02",
      nombre: "Norte Vía Industrial, S.A.",
      cif: "A-33291845",
      sede: "Gijón (Asturias)",
      categorias: ["Carril — Superestructura", "Aparatos de Vía"],
      suministros: ["otros"],
      materiales: "Carril Laminado 54E1 / 60E1 · Aparatos de Vía",
      homologado: true,
      homologaciones: ["Adif 03.360.501", "EN 13674-1", "ISO 9001 / 14001"],
      conformidades: ["ISO 9001", "ISO 14001", "EN 13674-1", "Adif 03.360.501"],
      leadTimeMedio: "58 días",
      precioEstimado: "940 - 970 €/t",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Barra larga soldada (tramos hasta 108 m)",
        "Ensayos no destructivos ultrasonidos al 100%",
        "Certificado de colada siderúrgica trazable",
        "Cumplimiento estricto perfil 54E1 Grado R260"
      ],
      score: "99% Conforme",
      email: "ventas@nortevia.es",
      telefono: "+34 985 301 440",
      contacto: "ventas@nortevia.es"
    },
    {
      id: "PRV-03",
      nombre: "Madera Vía Ibérica, S.A.",
      cif: "A-47102938",
      sede: "Valladolid",
      categorias: ["Traviesas de Madera — Especial"],
      suministros: ["traviesas"],
      materiales: "Traviesas de Madera Tratada Creosotada (3 subtipos)",
      homologado: true,
      homologaciones: ["Adif Normativa Vía", "Tratamiento UNE-EN 13145", "Cadena FSC/PEFC"],
      conformidades: ["Tratamiento UNE-EN 13145", "Tratamiento autoclave", "Cadena FSC/PEFC", "Adif Normativa Vía"],
      leadTimeMedio: "35 días",
      precioEstimado: "62 - 68 €/ud",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Tratamiento autoclave vacío-presión creosota Grado C",
        "Entalladura y barrenado previo según plano cliente",
        "Certificación ambiental de gestión forestal",
        "Garantía de durabilidad biológica 25 años"
      ],
      score: "94% Conforme",
      email: "pedidos@maderavia.es",
      telefono: "+34 983 451 220",
      contacto: "pedidos@maderavia.es"
    },
    {
      id: "PRV-04",
      nombre: "Siderúrgica Ferroviaria Ibérica, S.L.",
      cif: "B-46091244",
      sede: "Sagunto (Valencia)",
      categorias: ["Carril — Superestructura"],
      suministros: ["otros"],
      materiales: "Carril Laminado 54E1 / 60E1 · Acero R260 / R350HT",
      homologado: true,
      homologaciones: ["Adif 03.360.501", "EN 13674-1", "Certificado Lloyd's"],
      conformidades: ["ISO 9001", "Certificado Lloyd's", "EN 13674-1", "Adif 03.360.501"],
      leadTimeMedio: "52 días",
      precioEstimado: "950 - 980 €/t",
      condicionesPago: "60 días confirming",
      requisitosQueCumple: [
        "Suministro en barras de 72m / 108m",
        "Ensayos mecánicos certificados por laboratorio ENAC",
        "Plan logístico coordinado de fletes por ferrocarril",
        "Garantía técnica de fatiga de rodadura"
      ],
      score: "96% Conforme",
      email: "proyectos@siderurgicaferroviaria.es",
      telefono: "+34 962 698 100",
      contacto: "proyectos@siderurgicaferroviaria.es"
    },
    {
      id: "PRV-05",
      nombre: "Rails & Tracks Iberia, S.A.",
      cif: "A-28190342",
      sede: "Madrid / Bilbao",
      categorias: ["Carril — Superestructura"],
      suministros: ["otros"],
      materiales: "Carril Laminado 54E1 / 60E1 · Aparatos y desvíos",
      homologado: true,
      homologaciones: ["Adif 03.360.501", "EN 13674-1"],
      conformidades: ["ISO 9001", "EN 13674-1", "Adif 03.360.501"],
      leadTimeMedio: "62 días",
      precioEstimado: "925 - 950 €/t",
      condicionesPago: "90 días confirming",
      requisitosQueCumple: [
        "Control geométrico láser en continuo",
        "Certificado metalográfico por lote",
        "Acopio intermedio en parque logístico propio"
      ],
      score: "95% Conforme",
      email: "comercial@railsandtracks.es",
      telefono: "+34 918 420 530",
      contacto: "comercial@railsandtracks.es"
    },
    {
      id: "PRV-06",
      nombre: "Prefabricados Prefarail, S.A.",
      cif: "A-50129384",
      sede: "Zaragoza",
      categorias: ["Traviesas — Superestructura"],
      suministros: ["traviesas"],
      materiales: "Traviesas de Hormigón Monobloque y Bibloque",
      homologado: true,
      homologaciones: ["Adif NAV-2026", "AENOR EN 13230", "Certificado CE"],
      conformidades: ["ISO 9001", "AENOR EN 13230", "Certificado CE", "Adif NAV-2026"],
      leadTimeMedio: "46 días",
      precioEstimado: "33 - 36 €/ud",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Capacidad fabril de 800 traviesas/día",
        "Ensayos de carga estática y dinámica en planta",
        "Acabado superficial con protección antivegetación",
        "Transporte especial en bateas homologadas"
      ],
      score: "97% Conforme",
      email: "ventas@prefarail.es",
      telefono: "+34 976 572 810",
      contacto: "ventas@prefarail.es"
    },
    {
      id: "PRV-07",
      nombre: "Traviesas y Hormigones del Norte, S.L.",
      cif: "B-24109823",
      sede: "León",
      categorias: ["Traviesas — Superestructura"],
      suministros: ["traviesas"],
      materiales: "Traviesas de Hormigón Monobloque PR-22 y Ancho Mixto",
      homologado: true,
      homologaciones: ["Adif NAV-2026", "EN 13230-2"],
      conformidades: ["ISO 9001", "EN 13230-2", "Adif NAV-2026"],
      leadTimeMedio: "40 días",
      precioEstimado: "34 - 37 €/ud",
      condicionesPago: "60 días confirmada",
      requisitosQueCumple: [
        "Curado térmico con control digital de temperatura",
        "Ensayos de laboratorio acreditados ENAC",
        "Suministro escalonado según avance de acopio en vía"
      ],
      score: "95% Conforme",
      email: "contacto@traviesasdelnorte.es",
      telefono: "+34 987 231 900",
      contacto: "contacto@traviesasdelnorte.es"
    },
    {
      id: "PRV-08",
      nombre: "Tratamientos Forestales del Ebro, S.L.",
      cif: "B-31298451",
      sede: "Pamplona (Navarra)",
      categorias: ["Traviesas de Madera — Especial"],
      suministros: ["traviesas"],
      materiales: "Traviesas de Roble y Haya Impregnada",
      homologado: true,
      homologaciones: ["Adif Homologada", "UNE-EN 13145"],
      conformidades: ["Tratamiento UNE-EN 13145", "PEFC Sostenible", "Adif Homologada"],
      leadTimeMedio: "38 días",
      precioEstimado: "64 - 70 €/ud",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Madera de bosques sostenibles PEFC",
        "Tratamiento protector de larga duración",
        "Mecanizado de placas según planos Adif"
      ],
      score: "93% Conforme",
      email: "info@forestalesebro.es",
      telefono: "+34 948 214 750",
      contacto: "info@forestalesebro.es"
    },
    {
      id: "PRV-09",
      nombre: "Maderas del Guadarrama, S.A.",
      cif: "A-40192837",
      sede: "Segovia",
      categorias: ["Traviesas de Madera — Especial"],
      suministros: ["traviesas"],
      materiales: "Traviesas de Madera para Puentes y Desvíos",
      homologado: true,
      homologaciones: ["Adif Homologada", "UNE-EN 13145"],
      conformidades: ["Tratamiento UNE-EN 13145", "ISO 9001", "Adif Homologada"],
      leadTimeMedio: "42 días",
      precioEstimado: "65 - 72 €/ud",
      condicionesPago: "60 días confirming",
      requisitosQueCumple: [
        "Escuadrías especiales y grandes longitudes",
        "Certificación de secado artificial previo",
        "Ensayos de absorción y penetración"
      ],
      score: "92% Conforme",
      email: "comercial@maderasguadarrama.es",
      telefono: "+34 921 430 880",
      contacto: "comercial@maderasguadarrama.es"
    },
    {
      id: "PRV-10",
      nombre: "Fijaciones Industriales Voss, S.A.",
      cif: "A-01283746",
      sede: "Vitoria (Álava)",
      categorias: ["Fijaciones — Superestructura"],
      suministros: ["clips", "placas", "tirafondos"],
      materiales: "Clips Elásticos · Tirafondos · Placas Antivibratorias",
      homologado: true,
      homologaciones: ["Adif Homologada", "EN 13481"],
      conformidades: ["ISO 9001", "ISO 45001", "EN 13481", "Adif Homologada"],
      leadTimeMedio: "30 días",
      precioEstimado: "7,20 - 7,80 €/conjunto",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Resistencia a fatiga > 3 millones de ciclos",
        "Tratamiento anticorrosión Dacromet 500h niebla salina",
        "Embalaje en cajas paletizadas retractiladas"
      ],
      score: "97% Conforme",
      email: "pedidos@fijacionesvoss.es",
      telefono: "+34 945 281 600",
      contacto: "pedidos@fijacionesvoss.es"
    },
    {
      id: "PRV-11",
      nombre: "ClipRail Ferrocarriles, S.L.",
      cif: "B-50982341",
      sede: "Zaragoza",
      categorias: ["Fijaciones — Superestructura"],
      suministros: ["clips", "placas"],
      materiales: "Sujeciones SKL-14 / W-14 · Placas elásticas",
      homologado: true,
      homologaciones: ["Adif Homologada", "EN 13481"],
      conformidades: ["ISO 9001", "EN 13481", "Adif Homologada"],
      leadTimeMedio: "28 días",
      precioEstimado: "7,10 - 7,60 €/conjunto",
      condicionesPago: "60 días confirming",
      requisitosQueCumple: [
        "Aisladores de poliamida de alta resistencia dieléctrica",
        "Trazabilidad de colada en acero para muelles",
        "Suministro conjunto con tornillería y arandelas"
      ],
      score: "96% Conforme",
      email: "ventas@cliprail.es",
      telefono: "+34 976 441 320",
      contacto: "ventas@cliprail.es"
    },
    {
      id: "PRV-12",
      nombre: "Canteras Ferroviarias del Centro, S.A.",
      cif: "A-45192834",
      sede: "Toledo",
      categorias: ["Balasto Silíceo Certificado"],
      suministros: ["balasto"],
      materiales: "Balasto Silíceo Tipo 1 según Pliego Adif",
      homologado: true,
      homologaciones: ["Adif Tipo 1", "UNE-EN 13450", "Marcado CE 2+"],
      conformidades: ["ISO 9001", "UNE-EN 13450", "Marcado CE 2+", "Adif Tipo 1"],
      leadTimeMedio: "20 días",
      precioEstimado: "18 - 22 €/t",
      condicionesPago: "60 días confirmada",
      requisitosQueCumple: [
        "Coeficiente Los Ángeles < 14 (alta resistencia al desgaste)",
        "Micro-Deval < 11",
        "Lavado y cribado en vía húmeda",
        "Transporte en tren tolva propio o camión bañera"
      ],
      score: "98% Conforme",
      email: "aridos@canterascentro.es",
      telefono: "+34 925 210 940",
      contacto: "aridos@canterascentro.es"
    },
    {
      id: "PRV-13",
      nombre: "Áridos Silíceos del Cantábrico, S.L.",
      cif: "B-33190283",
      sede: "Oviedo (Asturias)",
      categorias: ["Balasto Silíceo Certificado"],
      suministros: ["balasto"],
      materiales: "Balasto Silíceo Cuarcítico Tipo 1",
      homologado: true,
      homologaciones: ["Adif Tipo 1", "UNE-EN 13450"],
      conformidades: ["ISO 14001", "UNE-EN 13450", "Adif Tipo 1"],
      leadTimeMedio: "22 días",
      precioEstimado: "19 - 23 €/t",
      condicionesPago: "60 días fecha factura",
      requisitosQueCumple: [
        "Densidad aparente > 2,65 t/m3",
        "Ensayos petrográficos y de resistencia al hielo-deshielo",
        "Acopios en tolvas cubiertas"
      ],
      score: "95% Conforme",
      email: "comercial@aridoscantabrico.es",
      telefono: "+34 985 241 110",
      contacto: "comercial@aridoscantabrico.es"
    },
    {
      id: "PRV-14",
      nombre: "Balastos y Gravas Ibéricas, S.A.",
      cif: "A-13098234",
      sede: "Ciudad Real",
      categorias: ["Balasto Silíceo Certificado"],
      suministros: ["balasto"],
      materiales: "Balasto Ofítico / Basáltico Alta Velocidad",
      homologado: true,
      homologaciones: ["Adif Tipo 1 AV", "UNE-EN 13450"],
      conformidades: ["ISO 9001", "UNE-EN 13450", "Adif Tipo 1 AV"],
      leadTimeMedio: "18 días",
      precioEstimado: "21 - 25 €/t",
      condicionesPago: "60 días confirming",
      requisitosQueCumple: [
        "Piedra basáltica de máxima tenacidad",
        "Ausencia total de finos arcillosos",
        "Capacidad de suministro 3.000 t/día"
      ],
      score: "99% Conforme",
      email: "ventas@balastosibericos.es",
      telefono: "+34 926 230 470",
      contacto: "ventas@balastosibericos.es"
    }
  ];

  const DIRECTORIO_CLIENTES = [
    {
      id: "CLI-01",
      nombre: "Infraestructuras del Norte, S.A.",
      cif: "A-48092311",
      sede: "Madrid / Bilbao",
      expedientesActivos: 2,
      actividad: "Constructora Ferroviaria (Licitaciones Adif / Metro)",
      homologado: true,
      email: "proyectos@infraestructurasnorte.es",
      telefono: "+34 914 200 110",
      contacto: "proyectos@infraestructurasnorte.es"
    },
    {
      id: "CLI-02",
      nombre: "Ferrocarrils de la Generalitat de Catalunya",
      cif: "Q-0801108J",
      sede: "Barcelona",
      expedientesActivos: 1,
      actividad: "Operador y Gestor Ferroviario Autonómico",
      homologado: true,
      email: "infraestructures@fgc.cat",
      telefono: "+34 933 663 000",
      contacto: "infraestructures@fgc.cat"
    },
    {
      id: "CLI-03",
      nombre: "Metro de Bilbao",
      cif: "A-48493021",
      sede: "Bilbao (Bizkaia)",
      expedientesActivos: 1,
      actividad: "Operador de Ferrocarril Metropolitano",
      homologado: true,
      email: "obras@metrobilbao.eus",
      telefono: "+34 944 252 000",
      contacto: "obras@metrobilbao.eus"
    },
    {
      id: "CLI-04",
      nombre: "Adif Mantenimiento Red Convencional",
      cif: "Q-2801660H",
      sede: "Madrid",
      expedientesActivos: 1,
      actividad: "Administrador de Infraestructuras Ferroviarias",
      homologado: true,
      email: "mantenimiento@adif.es",
      telefono: "+34 917 744 000",
      contacto: "mantenimiento@adif.es"
    }
  ];

  /* ---------- Helpers de Estado ---------- */
  const STATUS_BADGES = {
    complete: { label: "Validado y conforme", class: "complete", icon: "check" },
    review: { label: "En revisión SOFEIN", class: "review", icon: "file" },
    pending: { label: "Pendiente de entrega", class: "pending", icon: "alert" },
    rejected: { label: "Rechazado con notas", class: "pending", icon: "alert" }
  };

  function getStatusPill(state) {
    const b = STATUS_BADGES[state] || STATUS_BADGES.pending;
    return `<span class="entity-status ${b.class}"><i></i>${b.label}</span>`;
  }

  function getActiveExpediente(id = "SFN-2026-H6T4") {
    const baseId = parseDossierCode(id).id; // admite el sufijo de expediente (SFN-2026-H6T4-2)
    return EXPEDIENTES.find(e => e.id === baseId) || EXPEDIENTES[0];
  }

  /* ---------- Helper: Matching de Proveedores por Expediente (Apuntes 06) ---------- */
  function ensureExpedienteMatching(exp) {
    if (!exp) return null;
    if (exp.matching) return exp.matching;

    const mat = (exp.tipoMaterial || exp.producto || "").toLowerCase();
    let candidates = DIRECTORIO_PROVEEDORES.filter(p => {
      if (!p.categorias) return true;
      return p.categorias.some(c => mat.includes(c.toLowerCase().split(" ")[0]));
    });

    if (candidates.length < 3) {
      candidates = DIRECTORIO_PROVEEDORES.slice(0, 3);
    }
    const ids = candidates.map(c => c.id);

    exp.matching = {
      faseSelector: exp.faseActual > 1 ? "adjudicado" : "preseleccion",
      proveedoresRecomendados: ids,
      proveedoresPreseleccionadosPorAdmin: [...ids],
      proveedoresSeleccionadosPorCliente: ids.slice(0, Math.min(ids.length, 2)),
      cotizaciones: {},
      requisitosExigidosCliente: [
        "Trazabilidad de colada / lote con código individual",
        "Certificación de ensayos en laboratorio acreditado ENAC"
      ],
      proveedorAdjudicado: exp.faseActual > 1 ? exp.proveedor : null
    };

    return exp.matching;
  }

  /* ---------- Helper: Formalización del Acuerdo y Contrato (Pantalla 3 - Apuntes 05 y 06) ---------- */
  function ensureExpedienteFormalizacion(exp) {
    if (!exp) return null;
    if (exp.formalizacion) return exp.formalizacion;

    const isAlreadyPastFormalizacion = exp.faseActual > 2;
    const matching = ensureExpedienteMatching(exp);
    const winningPrv = matching.proveedorAdjudicado || exp.proveedor || "IberRail Components, S.L.";
    const prvObj = DIRECTORIO_PROVEEDORES.find(p => p.nombre === winningPrv) || DIRECTORIO_PROVEEDORES[0];
    const cliObj = DIRECTORIO_CLIENTES.find(c => exp.cliente.includes(c.nombre.split(",")[0])) || DIRECTORIO_CLIENTES[0];

    exp.formalizacion = {
      codigoContrato: `PED-SOF-${exp.id.replace(/^SFN-\d{4}-/, "")}`,
      fechaEmision: isAlreadyPastFormalizacion ? "18 jun 2026" : "Hoy",
      clienteCif: cliObj ? cliObj.cif : "A-48092311",
      proveedorCif: prvObj ? prvObj.cif : "B-48192837",
      condicionesPago: prvObj && prvObj.condicionesPago ? prvObj.condicionesPago : "Confirming 60 días fecha recepción conforme",
      garantiaContractual: "10 años de trazabilidad y garantía técnica directa del fabricante",
      acuerdoMarcoCliente: true,
      acuerdoMarcoProveedor: true,
      firmaCliente: isAlreadyPastFormalizacion,
      fechaFirmaCliente: isAlreadyPastFormalizacion ? "18 jun, 11:20" : null,
      firmaProveedor: isAlreadyPastFormalizacion,
      fechaFirmaProveedor: isAlreadyPastFormalizacion ? "18 jun, 13:05" : null,
      validadoSofein: isAlreadyPastFormalizacion,
      fechaValidacionSofein: isAlreadyPastFormalizacion ? "18 jun, 14:00" : null
    };

    return exp.formalizacion;
  }

  /* ---------- Enrutador y Estado de Vista ---------- */
  let activeRole = "admin";
  let activeSection = "overview";
  let activeParam = null;
  let activeDossierPhase = 3;
  let lastOpenedExpId = null;
  let activeDossierTab = "deliverables"; // deliverables | incidents | passport | comms
  let incidentStatusFilter = "all"; // "all" | "in_mediation" | "pending_signs" | "consolidated"
  let pendingOpenMediation = null;
  let selectorSumParam = null;   // ?sum= del selector de proveedores
  let selectorViewStep = null;   // paso consultado en el selector (null = el paso en curso)
  let lastSelectorSumId = null; // suministro y perfil con los que se abrió el selector
  // Historial de actividad: se sigue registrando todo, pero la pestaña está oculta hasta diseñar el backoffice (decisión 29/10)
  const SHOW_HISTORY_TAB = false;
  let historyPhaseFilter = "all"; // "all" | "0".."3"
  let historySumFilter = "all";   // "all" | "General" | "SUM-xx"
  let historyIncludeNotes = true;

  // Nuevos Estados Interactivos
  let overviewFilter = null; // "validados" | "review" | "pending" | "futuras" | "expedientes" | "incidencias" | "proveedores"
  let expSearchQuery = "";
  let suministrosFilters = {
    suministro: "all",
    tipo: "all",
    descripcion: "all",
    unidades: "all",
    expediente: "all",
    proveedor: "all",
    cliente: "all",
    destino: "all",
    ano: "all",
    fase: "all",
    acciones: "all",
    fechaEntrega: "all"
  };
  let suministrosSortCol = "suministro";
  let suministrosSortDir = "asc";
  let suministrosSearchQuery = "";
  let isColsMenuOpen = false;
  let isClosedTableOpen = false;

  const ALL_SUMINISTROS_COL_DEFS = {
    suministro: { id: "suministro", label: "Suministro", minWidth: "85px" },
    tipo: { id: "tipo", label: "Tipo", minWidth: "115px" },
    descripcion: { id: "descripcion", label: "Descripción", minWidth: "200px" },
    unidades: { id: "unidades", label: "Unidades", minWidth: "90px" },
    expediente: { id: "expediente", label: "Código expediente/estudio", minWidth: "170px" },
    proveedor: { id: "proveedor", label: "Proveedor", minWidth: "155px" },
    cliente: { id: "cliente", label: "Cliente", minWidth: "155px" },
    destino: { id: "destino", label: "Destino", minWidth: "160px" },
    ano: { id: "ano", label: "Año", minWidth: "75px" },
    fase: { id: "fase", label: "Fase", minWidth: "135px" },
    acciones: { id: "acciones", label: "Acciones", minWidth: "90px" },
    fechaEntrega: { id: "fechaEntrega", label: "Fecha entrega", minWidth: "145px" }
  };

  const DEFAULT_SUMINISTROS_COL_ORDER = [
    "suministro",
    "tipo",
    "descripcion",
    "unidades",
    "expediente",
    "proveedor",
    "cliente",
    "destino",
    "ano",
    "fase",
    "acciones",
    "fechaEntrega"
  ];

  const DEFAULT_SUMINISTROS_HIDDEN_COLS = ["proveedor", "cliente", "descripcion", "destino"];

  let suministrosColumnOrder = [...DEFAULT_SUMINISTROS_COL_ORDER];
  let suministrosHiddenCols = new Set(DEFAULT_SUMINISTROS_HIDDEN_COLS);

  function loadSuministrosColPrefs() {
    try {
      const saved = localStorage.getItem("sofein_suministros_columns_cfg_v3");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.order) && parsed.order.length > 0) {
          const validOrder = parsed.order.filter(id => DEFAULT_SUMINISTROS_COL_ORDER.includes(id));
          DEFAULT_SUMINISTROS_COL_ORDER.forEach(id => {
            if (!validOrder.includes(id)) validOrder.push(id);
          });
          suministrosColumnOrder = validOrder;
        }
        if (Array.isArray(parsed.hidden)) {
          suministrosHiddenCols = new Set(parsed.hidden.filter(id => DEFAULT_SUMINISTROS_COL_ORDER.includes(id)));
        }
      } else {
        suministrosHiddenCols = new Set(DEFAULT_SUMINISTROS_HIDDEN_COLS);
      }
    } catch (e) {
      suministrosColumnOrder = [...DEFAULT_SUMINISTROS_COL_ORDER];
      suministrosHiddenCols = new Set(DEFAULT_SUMINISTROS_HIDDEN_COLS);
    }
  }
  loadSuministrosColPrefs();

  function saveSuministrosColPrefs() {
    try {
      localStorage.setItem("sofein_suministros_columns_cfg_v3", JSON.stringify({
        order: suministrosColumnOrder,
        hidden: Array.from(suministrosHiddenCols)
      }));
    } catch (e) {}
  }
  let avisosGroup = "none"; // "none" | "expediente" | "suministro" | "categoria" | "fecha"
  let avisosSortCol = "fecha"; // "tipo" | "titulo" | "expId" | "suministro" | "categoria" | "fecha"
  let avisosSortDir = "desc"; // "asc" | "desc"
  let completedNotices = new Set();
  let discardedNotices = completedNotices; // Alias retrocompatible
  let showCompletedAvisos = false;
  let showDiscardedAvisos = false; // Alias retrocompatible
  let topbarNotifFilter = "pending"; // "pending" | "all" 

  /* ---------- Avisos: Tonalidades de Categorías y Ordenación ---------- */
  function getCategoryToneInfo(cat) {
    const c = (cat || "").toLowerCase();
    if (c.includes("incidencia") || c.includes("mediación") || c.includes("mediacion")) {
      return { slug: "amber", iconName: "alert", color: "var(--cat-amber)", bg: "var(--cat-amber-bg)", border: "var(--cat-amber-border)" };
    }
    if (c.includes("docum") || c.includes("requerimiento")) {
      return { slug: "blue", iconName: "file", color: "var(--cat-blue)", bg: "var(--cat-blue-bg)", border: "var(--cat-blue-border)" };
    }
    if (c.includes("cotiz") || c.includes("precio") || c.includes("oferta")) {
      return { slug: "purple", iconName: "award", color: "var(--cat-purple)", bg: "var(--cat-purple-bg)", border: "var(--cat-purple-border)" };
    }
    if (c.includes("logíst") || c.includes("logist") || c.includes("plazo") || c.includes("calendario")) {
      return { slug: "teal", iconName: "truck", color: "var(--cat-teal)", bg: "var(--cat-teal-bg)", border: "var(--cat-teal-border)" };
    }
    if (c.includes("formaliz") || c.includes("pedido") || c.includes("póliza") || c.includes("poliza")) {
      return { slug: "green", iconName: "check", color: "var(--cat-green)", bg: "var(--cat-green-bg)", border: "var(--cat-green-border)" };
    }
    if (c.includes("calidad") || c.includes("ensayo") || c.includes("técnic") || c.includes("tecnic")) {
      return { slug: "rose", iconName: "shield", color: "var(--cat-rose)", bg: "var(--cat-rose-bg)", border: "var(--cat-rose-border)" };
    }
    if (c.includes("convocatoria") || c.includes("coordinación") || c.includes("coordinacion")) {
      return { slug: "gold", iconName: "calendar", color: "var(--cat-gold)", bg: "var(--cat-gold-bg)", border: "var(--cat-gold-border)" };
    }
    return { slug: "slate", iconName: "box", color: "var(--cat-slate)", bg: "var(--cat-slate-bg)", border: "var(--cat-slate-border)" };
  }

  function getNoticeDateScore(n) {
    if (n.timestamp) return n.timestamp;
    const f = (n.fecha || "").toLowerCase();
    const now = Date.now();
    if (f.includes("recién") || f.includes("recien") || f.includes("ahora")) return now;
    if (f.includes("hoy")) {
      const m = f.match(/(\d{1,2}):(\d{2})/);
      if (m) {
        const d = new Date();
        d.setHours(parseInt(m[1], 10), parseInt(m[2], 10), 0, 0);
        return d.getTime();
      }
      return now - 3600000;
    }
    if (f.includes("ayer")) {
      const m = f.match(/(\d{1,2}):(\d{2})/);
      const d = new Date(now - 86400000);
      if (m) {
        d.setHours(parseInt(m[1], 10), parseInt(m[2], 10), 0, 0);
        return d.getTime();
      }
      return d.getTime();
    }
    if (f.includes("jun")) {
      return new Date(2026, 5, 18, 11, 0).getTime();
    }
    return 0;
  }

  function sortNotices(list) {
    if (!avisosSortCol) return list;
    const mult = avisosSortDir === "desc" ? -1 : 1;
    return [...list].sort((a, b) => {
      let valA, valB;
      switch (avisosSortCol) {
        case "tipo":
          valA = a.tagClass || "";
          valB = b.tagClass || "";
          return valA.localeCompare(valB, "es") * mult;
        case "titulo":
          valA = a.titulo || "";
          valB = b.titulo || "";
          return valA.localeCompare(valB, "es") * mult;
        case "expId":
          valA = a.expId || "";
          valB = b.expId || "";
          return valA.localeCompare(valB, "es") * mult;
        case "suministro":
          valA = a.suministro || "";
          valB = b.suministro || "";
          return valA.localeCompare(valB, "es") * mult;
        case "categoria":
          valA = a.categoria || "";
          valB = b.categoria || "";
          return valA.localeCompare(valB, "es") * mult;
        case "fecha":
          valA = getNoticeDateScore(a);
          valB = getNoticeDateScore(b);
          return (valA - valB) * mult;
        default:
          return 0;
      }
    });
  }

  function getAvisosSortIndicator(col) {
    if (avisosSortCol !== col) {
      return `<span class="avisos-sort-icon">↕</span>`;
    }
    return `<span class="avisos-sort-icon is-active">${avisosSortDir === "asc" ? "▲" : "▼"}</span>`;
  }
  let directorioViewMode = "table"; // "table" | "grid"
  let directorioTypeFilter = "all"; // "all" | "proveedores" | "clientes"
  let directorioSearchQuery = "";
  let directorioPrvSortCol = "nombre";
  let directorioPrvSortDir = "asc";
  let directorioCliSortCol = "nombre";
  let directorioCliSortDir = "asc";
  let directorioPopoverEntity = "proveedor"; // "proveedor" | "cliente" (para selector en popover en modo 'all')

  const ALL_DIR_PRV_COL_DEFS = {
    nombre: { id: "nombre", label: "Nombre", minWidth: "160px" },
    cif: { id: "cif", label: "CIF", minWidth: "85px" },
    sede: { id: "sede", label: "Sede", minWidth: "95px" },
    suministros: { id: "suministros", label: "Suministros", minWidth: "125px" },
    activos: { id: "activos", label: "Suministros activos", minWidth: "110px" },
    conformidades: { id: "conformidades", label: "Cumplimientos", minWidth: "140px" },
    contacto: { id: "contacto", label: "Contacto", minWidth: "155px" }
  };
  const DEFAULT_DIR_PRV_COL_ORDER = ["nombre", "cif", "sede", "suministros", "activos", "conformidades", "contacto"];

  const ALL_DIR_CLI_COL_DEFS = {
    nombre: { id: "nombre", label: "Nombre", minWidth: "160px" },
    cif: { id: "cif", label: "CIF", minWidth: "85px" },
    sede: { id: "sede", label: "Sede", minWidth: "95px" },
    actividad: { id: "actividad", label: "Actividad", minWidth: "140px" },
    activos: { id: "activos", label: "Expedientes activos", minWidth: "110px" },
    contacto: { id: "contacto", label: "Contacto", minWidth: "155px" }
  };
  const DEFAULT_DIR_CLI_COL_ORDER = ["nombre", "cif", "sede", "actividad", "activos", "contacto"];

  let dirPrvColOrder = [...DEFAULT_DIR_PRV_COL_ORDER];
  let dirPrvHiddenCols = new Set();
  let dirCliColOrder = [...DEFAULT_DIR_CLI_COL_ORDER];
  let dirCliHiddenCols = new Set();
  let isDirColsMenuOpen = false;

  function loadDirColPrefs() {
    try {
      const prvRaw = localStorage.getItem("sofein_dir_prv_col_prefs_v1");
      if (prvRaw) {
        const parsed = JSON.parse(prvRaw);
        if (Array.isArray(parsed.order)) {
          const validCols = parsed.order.filter(id => ALL_DIR_PRV_COL_DEFS[id]);
          DEFAULT_DIR_PRV_COL_ORDER.forEach(id => {
            if (!validCols.includes(id)) validCols.push(id);
          });
          dirPrvColOrder = validCols;
        }
        if (Array.isArray(parsed.hidden)) {
          dirPrvHiddenCols = new Set(parsed.hidden);
        }
      }
      const cliRaw = localStorage.getItem("sofein_dir_cli_col_prefs_v1");
      if (cliRaw) {
        const parsed = JSON.parse(cliRaw);
        if (Array.isArray(parsed.order)) {
          const validCols = parsed.order.filter(id => ALL_DIR_CLI_COL_DEFS[id]);
          DEFAULT_DIR_CLI_COL_ORDER.forEach(id => {
            if (!validCols.includes(id)) validCols.push(id);
          });
          dirCliColOrder = validCols;
        }
        if (Array.isArray(parsed.hidden)) {
          dirCliHiddenCols = new Set(parsed.hidden);
        }
      }
    } catch (e) {
      // ignore
    }
  }

  function saveDirColPrefs() {
    try {
      localStorage.setItem("sofein_dir_prv_col_prefs_v1", JSON.stringify({
        order: dirPrvColOrder,
        hidden: Array.from(dirPrvHiddenCols)
      }));
      localStorage.setItem("sofein_dir_cli_col_prefs_v1", JSON.stringify({
        order: dirCliColOrder,
        hidden: Array.from(dirCliHiddenCols)
      }));
    } catch (e) {
      // ignore
    }
  }

  let directorioExportSnapshot = null;

  const GENERIC_SUMINISTROS = ["traviesas", "placas", "tirafondos", "clips", "balasto", "otros"];
  const GENERIC_SUMINISTROS_SET = new Set(GENERIC_SUMINISTROS);

  function toGenericSuministro(val) {
    if (!val) return "otros";
    const v = String(val).toLowerCase().trim();
    if (GENERIC_SUMINISTROS_SET.has(v)) return v;
    if (v.includes("traviesa")) return "traviesas";
    if (v.includes("placa")) return "placas";
    if (v.includes("tirafondo")) return "tirafondos";
    if (v.includes("clip") || v.includes("fijaci") || v.includes("sujeci")) return "clips";
    if (v.includes("balasto") || v.includes("arido") || v.includes("grava")) return "balasto";
    return "otros";
  }

  function getGenericSuministrosList(suministrosList) {
    if (!suministrosList || !suministrosList.length) return ["otros"];
    const rawItems = Array.isArray(suministrosList) ? suministrosList : String(suministrosList).split(/[·,]/).map(s => s.trim()).filter(Boolean);
    const set = new Set();
    rawItems.forEach(item => {
      set.add(toGenericSuministro(item));
    });
    return Array.from(set);
  }

  function exportDirectorioCSV() {
    const snap = directorioExportSnapshot;
    if (!snap) {
      showToast("No hay datos disponibles para exportar");
      return;
    }
    const isPrv = snap.typeFilter === "all" || snap.typeFilter === "proveedores";
    const isCli = snap.typeFilter === "all" || snap.typeFilter === "clientes";
    const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [];

    if (isPrv && snap.prvList && snap.prvList.length) {
      if (snap.typeFilter === "all") lines.push(esc("PROVEEDORES"));
      const cols = snap.prvCols;
      const header = cols.map(c => esc((ALL_DIR_PRV_COL_DEFS[c] || { label: c }).label));
      lines.push(header.join(";"));

      snap.prvList.forEach(p => {
        const row = cols.map(colId => {
          switch (colId) {
            case "nombre": return esc(p.nombre);
            case "cif": return esc(p.cif);
            case "sede": return esc(p.sede);
            case "suministros": return esc(getGenericSuministrosList(p.suministros || [p.materiales]).join(", "));
            case "activos": return esc(getProveedorActiveExpedientes(p.nombre).map(e => e.id).join(", "));
            case "conformidades": return esc(getAllConformidades(p).join(", "));
            case "contacto": return esc([p.email || p.contacto, ...getTelefonos(p)].filter(Boolean).join(" | "));
            default: return esc(p[colId] || "");
          }
        });
        lines.push(row.join(";"));
      });
    }

    if (isCli && snap.cliList && snap.cliList.length) {
      if (lines.length) lines.push("");
      if (snap.typeFilter === "all") lines.push(esc("CLIENTES"));
      const cols = snap.cliCols;
      const header = cols.map(c => esc((ALL_DIR_CLI_COL_DEFS[c] || { label: c }).label));
      lines.push(header.join(";"));

      snap.cliList.forEach(c => {
        const row = cols.map(colId => {
          switch (colId) {
            case "nombre": return esc(c.nombre);
            case "cif": return esc(c.cif);
            case "sede": return esc(c.sede);
            case "actividad": return esc(c.actividad || "");
            case "activos": return esc(getClienteActiveExpedientes(c.nombre).map(e => e.id).join(", "));
            case "contacto": return esc([c.email || c.contacto, ...getTelefonos(c)].filter(Boolean).join(" | "));
            default: return esc(c[colId] || "");
          }
        });
        lines.push(row.join(";"));
      });
    }

    if (!lines.length) {
      showToast("No hay registros visibles para exportar");
      return;
    }

    const filename = snap.typeFilter === "proveedores" 
      ? "proveedores-sofein.csv" 
      : (snap.typeFilter === "clientes" ? "clientes-sofein.csv" : "clientes-y-proveedores-sofein.csv");

    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const totalCount = (isPrv ? snap.prvList.length : 0) + (isCli ? snap.cliList.length : 0);
    showToast(`✓ Exportados ${totalCount} registros a Excel (${filename})`);
  }

  // Directorio (SPEC §13): «Suministros activos» del proveedor (adjudicados y no finalizados) y
  // «Expedientes activos» del cliente (con algún suministro en la página Expedientes sin finalizar).
  const nameBase = n => String(n || "").toLowerCase().split(",")[0].trim();
  const sameEntity = (a, b) => { const x = nameBase(a), y = nameBase(b); return !!x && !!y && (x.includes(y) || y.includes(x)); };
  const isSumActive = s => s.estado !== "finalizado" && s.estado !== "cerrado";
  function getProveedorActiveExpedientes(prvName) {
    if (!prvName) return [];
    return SUMINISTROS.filter(s => isSumActive(s) && s.proveedor && s.proveedor !== "Por determinar" && sameEntity(s.proveedor, prvName))
      .map(s => {
        const e = EXPEDIENTES.find(x => x.id === s.expId) || {};
        const fase = typeof s.faseActual === "number" ? s.faseActual : (e.faseActual || 0);
        return { id: e.id || s.expId, sumId: s.id, titulo: s.titulo || s.subtipo || e.tituloGenerico || "", subtipo: s.subtipo || "", unidades: s.unidades || "", fase, cliente: e.cliente || "Constructor", page: phasePageOf(fase) };
      });
  }

  function getClienteActiveExpedientes(cliName) {
    if (!cliName) return [];
    return EXPEDIENTES.filter(e => e.cliente && sameEntity(e.cliente, cliName) && !e.cerrado)
      .map(e => {
        const sums = SUMINISTROS.filter(s => s.expId === e.id);
        const active = sums.filter(s => isSumActive(s) && sumPageOf(s, e) === "expediente");
        if (!active.length) return null;
        const fase = Math.min(...active.map(s => s.faseActual ?? e.faseActual ?? 0));
        const prvs = [...new Set(active.map(s => s.proveedor).filter(x => x && x !== "Por determinar"))];
        return { id: e.id, titulo: e.tituloGenerico || e.producto || "", subtipo: active.length + (active.length === 1 ? " suministro" : " suministros"), unidades: "", fase, proveedor: prvs.join(", ") || "Por determinar", page: "expediente" };
      }).filter(Boolean);
  }

  function getDirectorioSortIcon(col, currentCol, currentDir) {
    if (col !== currentCol) {
      return `<span class="th-sort-icon">${icon("arrowsSort", 12)}</span>`;
    }
    return `<span class="th-sort-icon is-active">${currentDir === "asc" ? icon("arrowUp", 12) : icon("arrowDown", 12)}</span>`;
  }

  function renderProveedorActivosCell(p, rowIndex, totalRows) {
    const activos = getProveedorActiveExpedientes(p.nombre);
    if (!activos.length) {
      return `<span style="color:var(--entity-faint);font-size:0.75rem">— Sin activos —</span>`;
    }
    const isUpward = rowIndex >= totalRows - 2 && totalRows > 3;
    return `
      <div class="dir-popover-wrapper">
        <span class="dossier-chip is-active-chip dir-popover-trigger" tabindex="0">
          ${icon("box", 12)} <b>${activos.length}</b> ${activos.length === 1 ? 'activo' : 'activos'}
        </span>
        <div class="dir-hover-popover ${isUpward ? 'dir-popover-up' : ''}">
          <div class="dir-popover-head">
            <strong>Suministros activos</strong>
            <span class="dossier-chip">${activos.length} activos</span>
          </div>
          <div class="dir-popover-list">
            ${activos.map(exp => `
              <div class="dir-popover-item">
                <div class="dir-popover-item-top">
                  <span class="entity-code" style="font-size:0.72rem">${exp.sumId ? exp.id + " · " + exp.sumId : exp.id}</span>
                  <span class="entity-status-badge phase-${exp.fase}" style="font-size:0.65rem;padding:2px 6px">${SHORT_PHASE_NAMES[exp.fase] || ('Fase ' + exp.fase)}</span>
                </div>
                <div class="dir-popover-item-title">${exp.titulo}</div>
                <div class="dir-popover-item-sub">${exp.unidades || exp.subtipo}</div>
                <div class="dir-popover-item-footer">
                  <small style="color:var(--entity-muted)">Cliente: ${exp.cliente}</small>
                  <a href="#admin/${exp.page === "estudio" ? "estudios" : "expedientes"}/${exp.id}?sumId=${exp.sumId}" class="dir-link-action" data-go="#admin/${exp.page === "estudio" ? "estudios" : "expedientes"}/${exp.id}?sumId=${exp.sumId}">
                    ${exp.page === "estudio" ? "Ver estudio" : "Ver expediente"} ${icon("arrow", 11)}
                  </a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderClienteActivosCell(c, rowIndex, totalRows) {
    const activos = getClienteActiveExpedientes(c.nombre);
    if (!activos.length) {
      return `<span style="color:var(--entity-faint);font-size:0.75rem">— Sin activos —</span>`;
    }
    const isUpward = rowIndex >= totalRows - 2 && totalRows > 3;
    return `
      <div class="dir-popover-wrapper">
        <span class="dossier-chip is-active-chip dir-popover-trigger" tabindex="0">
          ${icon("folder", 12)} <b>${activos.length}</b> ${activos.length === 1 ? 'activo' : 'activos'}
        </span>
        <div class="dir-hover-popover ${isUpward ? 'dir-popover-up' : ''}">
          <div class="dir-popover-head">
            <strong>Expedientes activos</strong>
            <span class="dossier-chip">${activos.length} activos</span>
          </div>
          <div class="dir-popover-list">
            ${activos.map(exp => `
              <div class="dir-popover-item">
                <div class="dir-popover-item-top">
                  <span class="entity-code" style="font-size:0.72rem">${exp.id}</span>
                  <span class="entity-status-badge phase-${exp.fase}" style="font-size:0.65rem;padding:2px 6px">${SHORT_PHASE_NAMES[exp.fase] || ('Fase ' + exp.fase)}</span>
                </div>
                <div class="dir-popover-item-title">${exp.titulo}</div>
                <div class="dir-popover-item-sub">${exp.subtipo || exp.unidades}</div>
                <div class="dir-popover-item-footer">
                  <small style="color:var(--entity-muted)">Proveedor: ${exp.proveedor}</small>
                  <a href="#admin/expedientes/${exp.id}" class="dir-link-action" data-go="#admin/expedientes/${exp.id}">
                    Ver expediente ${icon("arrow", 11)}
                  </a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderSuministrosTags(suministrosList) {
    const items = getGenericSuministrosList(suministrosList);
    if (!items.length) return `<span style="color:var(--entity-faint);font-size:0.75rem">—</span>`;
    return `
      <div class="dir-tags-wrap">
        ${items.map(s => `<span class="dir-tag dir-tag-sum">${s}</span>`).join("")}
      </div>
    `;
  }

  function renderConformidadesTags(conformidadesList) {
    if (!conformidadesList || !conformidadesList.length) return `<span style="color:var(--entity-faint);font-size:0.75rem">—</span>`;
    const items = Array.isArray(conformidadesList) ? conformidadesList : conformidadesList.split(/[·,]/).map(c => c.trim()).filter(Boolean);
    return `
      <div class="dir-tags-wrap">
        ${items.map(c => {
          const cl = c.toLowerCase();
          let tagClass = "";
          if (cl.includes("tratamiento") || cl.includes("creosota") || cl.includes("autoclave")) tagClass = "dir-tag-treatment";
          else if (cl.includes("iso") || cl.includes("ce") || cl.includes("aenor") || cl.includes("en ") || cl.includes("nav-") || cl.includes("tipo 1")) tagClass = "dir-tag-iso";
          return `<span class="dir-tag ${tagClass}">${c}</span>`;
        }).join("")}
      </div>
    `;
  }

  function renderEmailCell(email) {
    if (!email) return `<span style="color:var(--entity-faint);font-size:0.72rem">—</span>`;
    return `<a href="mailto:${email}" class="dir-contact-link" title="${email}" style="font-size:0.72rem;display:inline-flex;align-items:center;gap:4px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${icon("mail", 12)} <span>${email}</span></a>`;
  }

  // Teléfonos de un cliente/proveedor: `telefonos` (lista) o el antiguo `telefono` único
  function getTelefonos(e) {
    const list = Array.isArray(e?.telefonos) ? e.telefonos : [e?.telefono];
    return list.map(t => String(t || "").trim()).filter(Boolean);
  }

  function renderTelefonosCell(list) {
    if (!list.length) return renderTelefonoCell("");
    if (list.length === 1) return renderTelefonoCell(list[0]);
    return `<span class="dir-phone-list">${list.map(renderTelefonoCell).join("")}</span>`;
  }

  function renderTelefonoCell(tel) {
    if (!tel) return `<span style="color:var(--entity-faint);font-size:0.72rem">—</span>`;
    const cleanTel = tel.replace(/[^+\d]/g, "");
    return `<a href="tel:${cleanTel}" class="dir-contact-link" style="font-size:0.72rem;display:inline-flex;align-items:center;gap:4px;white-space:nowrap">${icon("phone", 12)} <span>${tel}</span></a>`;
  }
  let previousRouteKey = null;
  let suministroRowCount = 1;
  let docScopeMode = "phase"; // "phase" | "all"
  let commsPhaseScope = "all"; // "phase" | "all"
  let commsSumScope = "all"; // "current" | "all"
  let profileCollapseState = {
    prvFicha: true,
    prvCatalog: true,
    prvCerts: true,
    prvSums: true,
    cliFicha: true,
    cliParams: true,
    cliCerts: true,
    cliExps: true
  };
  let dossierCollapseState = {
    suministros: true,
    changesLog: true,
    passportClosure: true
  };
  let docStatusFilter = "all"; // "all" | "complete" | "review" | "pending" | "rejected"
  let expKpiFilter = "all"; // "all" | "activos" | "accion_pendiente" | "completados" | "cerrados"
  let expBandejaCollapseState = {
    activos: true,
    completados: false,
    cerrados: false
  };
  let expCardFilters = {
    fase: "all",
    cliente: "all",
    destino: "all",
    entrega: "all",
    presupuesto: "all"
  };

  /* ---------- Helpers de Vista de Expedientes ---------- */
  let activeDossierSuministroId = null;
  let pendingDossierSumFocus = false;
  let pendingScrollAnchor = null; // id al que bajar tras el próximo render (enlaces de acciones pendientes)
  let lastAppliedSumIdHash = null;
  let lastAppliedTabHash = null;
  let lastAppliedPhaseHash = null;
  let lastAppliedDirHash = null;
  let lastAppliedPasoHash = null;
  let pendingSelectorStep = null; // paso del selector pedido en el enlace (?paso=oferta)

  const SHORT_PHASE_NAMES = [
    "Alcance",
    "Proveedores",
    "Contrato",
    "Gestión del pedido",
    "Finalización"
  ];
  // En el proceso convencional la segunda fase es de cotización: el cliente no elige proveedores
  const phaseNameFor = (exp, idx, short = false) => (idx === 1 && isConvencional(exp)
    ? "Cotización"
    : (short ? SHORT_PHASE_NAMES[idx] : "") || PHASES[idx]?.name || "En curso");
  const EXP_GENERIC_META = {
    "SFN-2026-H6T4": {
      tituloGenerico: "Superestructura y armamento de vía — Ramal Factoría VW",
      numSuministros: 3,
      destinoCorto: "Factoría Volkswagen · Conexión Red Adif",
      proximaEntregaFecha: "14 oct 2026",
      proximaEntregaDiff: "-6 días (retraso)",
      proximaEntregaTone: "overdue",
      forcePendingAction: true
    },
    "SFN-2026-K9M2": {
      tituloGenerico: "Renovación de carril y sujeción — Línea 4 Metro Bilbao",
      numSuministros: 2,
      destinoCorto: "Consorcio Transportes Bizkaia (Línea 4)",
      proximaEntregaFecha: "04 nov 2026",
      proximaEntregaDiff: "En 15 días",
      proximaEntregaTone: "ontime",
      forcePendingAction: true
    },
    "SFN-2026-W4P7": {
      tituloGenerico: "Suministro de traviesas y aparatos — Tramo Medina del Campo",
      numSuministros: 3,
      destinoCorto: "ADIF Red Convencional (Medina del Campo)",
      proximaEntregaFecha: "25 oct 2026",
      proximaEntregaDiff: "En 5 días",
      proximaEntregaTone: "soon",
      forcePendingAction: false
    },
    "SFN-2026-B3R8": {
      tituloGenerico: "Sistemas de fijación elástica y placas — Tramo Terrassa-Sabadell",
      numSuministros: 2,
      destinoCorto: "FGC Infraestructures (Terrassa - Sabadell)",
      proximaEntregaFecha: "18 oct 2026",
      proximaEntregaDiff: "Entregado (hace 2d)",
      proximaEntregaTone: "done",
      isFinalizado: true,
      forcePendingAction: false
    },
    "SFN-2026-D8J5": {
      tituloGenerico: "Lote de clavazón y fijación metálica — Miranda de Ebro",
      numSuministros: 2,
      destinoCorto: "ADIF Red Convencional (Miranda de Ebro)",
      proximaEntregaFecha: "29 abr 2026",
      proximaEntregaDiff: "Sin entrega (cerrado)",
      proximaEntregaTone: "done",
      forcePendingAction: false
    }
  };

  // Destinatario final: dato interno de SOFEIN (vídeo de Flor). Cliente y proveedor no lo ven.
  function canRoleSeeDestino(role) { return role === "admin" || role === "destinatario"; }

  // Motivos de cierre (Flor, vídeo 24/11): cerrado = interrumpido antes de finalizar
  const MOTIVOS_CIERRE = [
    { id: "sin_acuerdo_proveedor", label: "No hay acuerdo con el proveedor" },
    { id: "sin_acuerdo_sofein", label: "No hay acuerdo con SOFEIN" },
    { id: "discrepancia", label: "Discrepancia entre las partes" },
    { id: "proyecto_anulado", label: "Proyecto anulado por el cliente" },
    { id: "otro", label: "Otro motivo" }
  ];
  function getMotivoCierreLabel(entity) {
    if (!entity || !entity.motivoCierre) return "";
    const m = MOTIVOS_CIERRE.find(x => x.id === entity.motivoCierre);
    return m ? m.label : String(entity.motivoCierre);
  }

  function parseBudgetNumber(str = "") {
    const digits = String(str).replace(/,\d{1,2}(?!\d)/, "").replace(/[^\d]/g, ""); // sin céntimos: «783.000,50 €» → 783000
    return digits ? parseInt(digits, 10) : 0;
  }

  /* ---------- Alcance de expedientes y suministros por perfil ---------- */
  function isSuministroOfActiveProveedor(s) {
    return !!s.proveedor && s.proveedor.toLowerCase().includes("iberrail");
  }

  function isExpOfActiveCliente(exp) {
    return exp.cliente === PLAYERS.cliente.entity;
  }

  /* ---------- Páginas Estudios / Expedientes (SPEC_ESTUDIO_EXPEDIENTE §2) ----------
     Un mismo registro (mismo código SFN) tiene su parte de Estudio (suministros en fases 0-2)
     y su parte de Expediente (suministros ya contratados, fases 3-4). Cada página enseña solo su parte. */
  let activeDossierPage = "expediente";
  function sumPageOf(s, exp) {
    return phasePageOf(s.faseActual ?? (exp ? exp.faseActual : 0) ?? 0);
  }
  function getExpAllSumsFor(exp, role) {
    return role ? getExpSuministrosForRole(exp, role) : SUMINISTROS.filter(s => s.expId === exp.id);
  }
  function expHasPage(exp, page, role = null) {
    const all = getExpAllSumsFor(exp, role);
    if (page === "estudio") return role !== "proveedor" && exp.origen !== "directo";
    if (!all.length) return (exp.faseActual ?? 0) >= EXP_FIRST_PHASE;
    return all.some(s => sumPageOf(s, exp) === "expediente");
  }
  /* Códigos (SPEC §8). Externo común al Estudio y a sus expedientes; si un Estudio da más de un
     expediente, el segundo y siguientes llevan sufijo (SFN-2026-H6T4-2). */
  const xpNumOf = s => s.expedienteNum || 1;
  const xpCode = (exp, n = 1) => (n > 1 ? `${exp.id}-${n}` : exp.id);
  function parseDossierCode(code = "") {
    const m = String(code).match(/^(SFN-\d{4}-[A-Z0-9]{4})-(\d+)$/);
    return m ? { id: m[1], num: parseInt(m[2], 10) } : { id: code, num: 1 };
  }
  let activeXpNum = 1;

  /* Confirmación del cliente (SPEC §9): por página, «estudio» o «xpN». Sin registro = confirmado (datos antiguos). */
  const confirmKeyFor = (page, xpNum) => (page === "estudio" ? "estudio" : `xp${xpNum || 1}`);
  function getClientConfirm(exp, key) {
    if (!exp.confirmaciones) exp.confirmaciones = {};
    if (key === "estudio" && exp.confirmacionCliente && !exp.confirmaciones.estudio) {
      exp.confirmaciones.estudio = { estado: exp.confirmacionCliente, fecha: exp.confirmacionClienteFecha || null };
    }
    return exp.confirmaciones[key] || null;
  }
  const isConfirmPending = (exp, key) => (getClientConfirm(exp, key) || {}).estado === "pendiente";
  function setClientConfirmPending(exp, key) {
    getClientConfirm(exp, key);
    exp.confirmaciones[key] = { estado: "pendiente", fecha: null };
  }
  // Ángel, 10 dic: oculto en el MVP (se trabaja solo con SFN-AAAA-XXXX); se decidirá con Flor.
  const SHOW_INTERNAL_CODE = false;
  // Código interno (solo SOFEIN), por suministro: código - ST/XP - producto - cliente - proveedor - estado (1-5)
  function getInternalCode(exp, sum) {
    const strip = v => String(v || "").replace(/-/g, "");
    const prod = sum ? (CATALOGOS.productos.find(p => p.tipo === sum.tipo && (!p.subtipo || !sum.subtipo || p.subtipo === sum.subtipo)) || CATALOGOS.productos.find(p => p.tipo === sum.tipo)) : null;
    const cli = DIRECTORIO_CLIENTES.find(c => exp.cliente && exp.cliente.includes(String(c.nombre).split(",")[0]));
    const prvName = sum && sum.proveedor && sum.proveedor !== "Por determinar" ? sum.proveedor : "";
    const prv = prvName ? DIRECTORIO_PROVEEDORES.find(p => p.nombre === prvName) : null;
    const fase = Math.min((sum ? sum.faseActual : exp.faseActual) ?? 0, PHASES.length - 1);
    const code = sum && phasePageOf(fase) === "expediente" ? xpCode(exp, xpNumOf(sum)) : exp.id;
    return [code, phasePageOf(fase) === "expediente" ? "XP" : "ST", prod ? strip(prod.id) : "PRD00", cli ? strip(cli.id) : "CLI00", prv ? strip(prv.id) : "PRV00", fase + 1].join("-");
  }

  // Vista de solo lectura del registro limitada a una página: fase, finalizado y cerrado de esa parte.
  // En Expedientes, xpNum elige el expediente (1 = sin sufijo).
  function getExpPageView(exp, page, role = null, xpNum = null) {
    if (!exp || exp._page) return exp;
    const all = getExpAllSumsFor(exp, role);
    const sums = all.filter(s => sumPageOf(s, exp) === page && (page !== "expediente" || !xpNum || xpNumOf(s) === xpNum));
    const isOpen = s => s.estado !== "cerrado" && s.estado !== "finalizado";
    // Igual que antes de partir la página: la tarjeta enseña la fase más avanzada de los suministros abiertos
    const minFase = list => Math.max(...list.map(s => s.faseActual ?? 0));
    const view = Object.create(exp);
    view._page = page;
    view._xpNum = page === "expediente" ? (xpNum || 1) : null;
    view._code = page === "expediente" ? xpCode(exp, xpNum || 1) : exp.id;
    // El Estudio enseña todos sus suministros (los ya contratados quedan consultables, marcados «En expediente»)
    view._pageSums = page === "estudio" ? all : sums;
    if (page === "estudio") {
      const open = sums.filter(isOpen);
      const converted = all.length ? all.some(s => sumPageOf(s, exp) === "expediente") : (exp.faseActual ?? 0) >= EXP_FIRST_PHASE;
      const closedHere = (!!exp.cerrado && (exp.faseActual ?? 0) <= CONTRACT_PHASE) || (sums.length > 0 && !open.length && !converted);
      view.cerrado = closedHere;
      view.finalizado = !closedHere && converted && !open.length;
      view.faseActual = view.finalizado ? CONTRACT_PHASE
        : open.length ? minFase(open)
        : sums.length ? minFase(sums)
        : Math.min(exp.faseActual ?? 0, CONTRACT_PHASE);
    } else {
      const open = sums.filter(isOpen);
      view.cerrado = !!exp.cerrado;
      view.finalizado = !!exp.finalizado || (sums.length > 0 && sums.every(s => s.estado === "finalizado"));
      view.faseActual = open.length ? minFase(open)
        : sums.length ? Math.max(...sums.map(s => s.faseActual ?? 0))
        : Math.max(exp.faseActual ?? 0, EXP_FIRST_PHASE);
    }
    return view;
  }
  function getPageExpedientesForRole(role, page) {
    const list = getExpedientesForRole(role).filter(e => expHasPage(e, page, role));
    if (page !== "expediente") return list.map(e => getExpPageView(e, page, role));
    // Un registro puede dar varios expedientes (sufijo -2, -3…): una tarjeta por expediente
    return list.flatMap(e => {
      const nums = [...new Set(getExpAllSumsFor(e, role).filter(s => sumPageOf(s, e) === "expediente").map(xpNumOf))].sort((a, b) => a - b);
      return (nums.length ? nums : [1]).map(n => getExpPageView(e, page, role, n));
    });
  }
  // Página en la que se abre un registro: la pedida si tiene contenido en ella; si no, la otra.
  function resolveDossierPage(exp, requested, sumId, role = activeRole) {
    if (role === "proveedor" || role === "destinatario") return "expediente";
    const sum = sumId ? SUMINISTROS.find(s => s.id === sumId && s.expId === exp.id) : null;
    if (sum) return sumPageOf(sum, exp);
    if (expHasPage(exp, requested, role)) return requested;
    return requested === "estudio" ? "expediente" : "estudio";
  }

  // Cliente: solo sus expedientes · Proveedor: solo expedientes con ≥1 suministro adjudicado a él
  function getExpedientesForRole(role) {
    if (role === "cliente") {
      return EXPEDIENTES.filter(isExpOfActiveCliente);
    }
    if (role === "proveedor") {
      return EXPEDIENTES.filter(exp => SUMINISTROS.some(s => s.expId === exp.id && isSuministroOfActiveProveedor(s)));
    }
    return EXPEDIENTES;
  }

  // Suministros del expediente relevantes para el perfil (proveedor: solo los adjudicados a él)
  function getExpSuministrosForRole(exp, role) {
    const all = SUMINISTROS.filter(s => s.expId === exp.id);
    if (role === "proveedor") return all.filter(isSuministroOfActiveProveedor);
    return all;
  }

  // Convencional: en el Estudio no hay documentación del proveedor (sus ofertas están en la cotización)
  const isDocOculto = (exp, del, phaseIdx) => isConvencional(exp) && phaseIdx < CONTRACT_PHASE && /proveedor/i.test(del.owner || "");
  // Entregables de las fases ya alcanzadas (las futuras aún no son accionables)
  function getReachedDeliverables(exp) {
    const out = [];
    const from = exp._page === "expediente" ? EXP_FIRST_PHASE : 0;
    Object.keys(exp.deliverables || {}).forEach(k => {
      if (Number(k) >= from && Number(k) <= exp.faseActual) out.push(...(exp.deliverables[k] || []).filter(d => !isDocOculto(exp, d, Number(k))));
    });
    return out;
  }

  // Acciones pendientes que competen al perfil indicado, con su motivo (vídeo de Flor: «qué acciones hay, de un vistazo»)
  // Cada acción: { label, go } — go = ruta del front para ir directamente.
  function getExpPendingActions(exp, role = "admin") {
    const out = [];
    // Con vista de página (Estudios / Expedientes) solo cuentan las acciones de esa parte
    const page = exp._page || null;
    const inStudy = page !== "expediente";
    const inExp = page !== "estudio";
    const base = `#${role}/${pageSection(page || "expediente")}/${exp._code || exp.id}`;
    const sums = SUMINISTROS.filter(s => s.expId === exp.id && (!page || sumPageOf(s, exp) === page) && (page !== "expediente" || !exp._xpNum || xpNumOf(s) === exp._xpNum));
    const regs = inExp ? (exp.incidencias || []).filter(r => canRoleSeeRegistro(r, role)) : [];
    const confirmPending = page
      ? isConfirmPending(exp, confirmKeyFor(page, exp._xpNum))
      : Object.keys(exp.confirmaciones || {}).some(k => isConfirmPending(exp, k)) || exp.confirmacionCliente === "pendiente";
    const sel = s => `#${role}/selector/${exp.id}?sum=${s.id}`;
    const docsOf = owner => getReachedDeliverables(exp).filter(d => d.owner === owner);
    const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
    // Convencional: la oferta es única para todo el estudio, así que da una sola acción y no una por suministro
    const addOferta = (label, s, extra = "") => { if (!out.some(a => a.label === label)) out.push({ label, go: sel(s) + extra }); };
    if (role === "cliente") {
      if (confirmPending) out.push({ label: `Confirmar el ${page === "estudio" ? "estudio" : "expediente"} que ha creado SOFEIN`, go: base });
      regs.filter(i => !i.adendaId && !i.firmaCliente && i.firmaSofein)
        .forEach(i => out.push({ label: `Firmar el registro ${i.id}`, go: `${base}?tab=incidents` }));
      const docs = docsOf("Cliente").filter(d => d.state !== "complete");
      if (docs.length) out.push({ label: `Subir o corregir ${plural(docs.length, "documento", "documentos")}`, go: `${base}?tab=deliverables` });
      sums.forEach(s => {
        const m = (s.faseActual ?? 0) === 1 ? ensureSuministroMatching(exp, s) : s.matching; if (!m) return;
        if (m.faseSelector === "seleccion_cliente" && !m.seleccionClienteEnviada) out.push({ label: `Elegir a qué proveedores pedir oferta (${s.id})`, go: sel(s) });
        if (m.faseSelector === "comparativa" && !m.adjudicacionConfirmadaCliente) out.push({ label: `Comparar ofertas y elegir proveedor (${s.id})`, go: sel(s) });
        if (m.faseSelector === "oferta_cliente" && (getOfertaVigente(m) || {}).estado === "enviada") addOferta("Revisar y responder a la oferta de SOFEIN", s);
      });
      if (inExp) sums.forEach(s => {
        if (s.acta && s.acta.estado === "emitida") out.push({ label: `Validar el acta de recepción ${s.acta.codigo} (${s.id})`, go: `${base}?sumId=${s.id}` });
      });
      sums.forEach(s => {
        if ((s.faseActual ?? 0) !== CONTRACT_PHASE) return;
        getSumContratos(exp, s).forEach(c => {
          if (c.estado === "pendiente_firmas" && c.firmantes.includes("cliente") && !c.firmas.cliente) out.push({ label: `Firmar el ${c.titulo.toLowerCase()} ${c.codigo} (${s.id})`, go: `${base}?sumId=${s.id}` });
        });
      });
      return out;
    }
    if (role === "proveedor") {
      regs.filter(i => !i.adendaId && !i.firmaProveedor && i.firmaSofein)
        .forEach(i => out.push({ label: `Firmar el registro ${i.id}`, go: `${base}?tab=incidents` }));
      const docs = docsOf("Proveedor").filter(d => d.state === "pending" || d.state === "rejected");
      if (docs.length) out.push({ label: `Subir o corregir ${plural(docs.length, "documento", "documentos")}`, go: `${base}?tab=deliverables` });
      if (!out.length) getExpSuministrosForRole(exp, "proveedor").forEach(s => {
        const n = s.accionesPendientes || 0;
        if (n > 0) out.push({ label: `${plural(n, "acción pendiente", "acciones pendientes")} en ${s.id} (${s.tipo})`, go: `${base}?sumId=${s.id}` });
      });
      return out;
    }
    // SOFEIN
    if (exp.estado === "pending_validation" && inStudy) out.push({ label: "Validar la solicitud del cliente", go: base });
    if (inExp) sums.forEach(s => {
      if ((s.faseActual ?? 0) < PHASES.length - 1 || (s.estado && s.estado !== "activo") || exp.finalizado) return;
      if (!s.acta) out.push({ label: `Generar el acta de recepción (${s.id})`, go: `${base}?sumId=${s.id}` });
      else if (s.acta && s.acta.estado === "validada") out.push({ label: `Acta validada: emitir el certificado y finalizar (${s.id})`, go: `${base}?sumId=${s.id}` });
    });
    regs.filter(i => !i.adendaId).forEach(i => {
      const falta = [!i.firmaCliente && i.parte !== "proveedor" && "cliente", !i.firmaProveedor && i.parte !== "cliente" && "proveedor"].filter(Boolean);
      out.push({ label: `Registro ${i.id} abierto${falta.length ? ` (falta firma del ${falta.join(" y del ")})` : ""}`, go: `${base}?tab=incidents` });
    });
    const docsRev = getReachedDeliverables(exp).filter(d => d.state === "review");
    if (docsRev.length) out.push({ label: `Validar ${plural(docsRev.length, "documento", "documentos")} en revisión`, go: `${base}?tab=deliverables` });
    sums.forEach(s => {
      if ((s.faseActual ?? 0) !== CONTRACT_PHASE || (s.estado && s.estado !== "activo")) return;
      const list = getSumContratos(exp, s);
      if (!list.length) return;
      const go = `${base}?sumId=${s.id}`;
      if (list.every(isContratoFirmado)) { out.push({ label: `Contratos firmados: enviar ${s.id} a expediente`, go }); return; }
      list.forEach(c => {
        if (isContratoFirmado(c)) return;
        if (c.estado === "borrador") { if (canSendContrato(list, c)) out.push({ label: `Preparar y enviar a firma el ${c.titulo.toLowerCase()} (${s.id})`, go }); return; }
        const pend = contratoFirmasPendientes(c);
        if (pend.includes("sofein")) out.push({ label: `Firmar como SOFEIN el ${c.titulo.toLowerCase()} ${c.codigo} (${s.id})`, go });
        const others = pend.filter(p => p !== "sofein");
        if (others.length) out.push({ label: `${c.titulo} ${c.codigo} esperando la firma del ${others.map(p => CONTRACT_PARTY_LABEL[p].toLowerCase()).join(" y del ")} (${s.id})`, go });
      });
    });
    sums.forEach(s => {
      const m = (s.faseActual ?? 0) === 1 ? ensureSuministroMatching(exp, s) : s.matching;
      if ((s.faseActual ?? exp.faseActual) !== 1 || s.estado !== "activo" && s.estado) return;
      const conv = isConvencional(exp);
      const of = conv ? getConvOferta(exp) : null;
      if (!m || m.faseSelector === "preseleccion") out.push({ label: conv ? `Buscar proveedores y pedir cotización (${s.id})` : `Buscar y preseleccionar proveedores (${s.id})`, go: m ? sel(s) : base });
      else if (m.faseSelector === "seleccion_cliente" && (m.proveedoresPropios || []).some(x => x.estado === "pendiente")) out.push({ label: `El cliente propone un proveedor propio: inclúyelo o descártalo (${s.id})`, go: sel(s) });
      else if (conv && m.faseSelector === "peticion_cotizaciones" && getQuotesValidadas(m).length) { if (getConvOfferSums(exp).every(x => getQuotesValidadas(ensureSuministroMatching(exp, x)).length)) addOferta("Poner los precios y enviar la oferta al cliente", s, "&paso=oferta"); }
      else if (m.faseSelector === "peticion_cotizaciones") out.push({ label: `Revisar y validar las ofertas recibidas (${s.id})`, go: sel(s) });
      else if (m.faseSelector === "oferta_cliente" && of && of.estado === "cambios") addOferta(`El cliente pide cambios en la oferta: preparar la versión ${of.v + 1}`, s);
      else if (m.faseSelector === "oferta_cliente" && of && of.estado === "aceptada") addOferta("Oferta aceptada: validar y pasar a Contrato", s);
      else if (m.faseSelector === "comparativa" && Object.values(m.mejoras || {}).some(x => x.estado === "pendiente_sofein")) out.push({ label: `El cliente pide mejorar una oferta: valídalo o recházalo (${s.id})`, go: sel(s) });
      else if (m.faseSelector === "comparativa" && m.adjudicacionConfirmadaCliente) out.push({ label: `Validar la adjudicación elegida por el cliente (${s.id})`, go: sel(s) });
      else if (m.faseSelector === "adjudicado") out.push({ label: `Completar la fase de ${phaseNameFor(exp, 1)} y pasar al Contrato (${s.id})`, go: `${base}?sumId=${s.id}` });
    });
    if (!out.length) sums.forEach(s => {
      const n = (s.accionesPendientesRol && s.accionesPendientesRol.admin) || 0;
      if (n > 0 && s.estado !== "cerrado" && s.estado !== "finalizado") out.push({ label: `${plural(n, "acción pendiente", "acciones pendientes")} en ${s.id} (${s.tipo}, fase ${phaseNameFor(exp, Math.min(s.faseActual ?? 0, PHASES.length - 1))})`, go: `${base}?sumId=${s.id}` });
    });
    if (!out.length && exp.faseActual === 1 && !sums.length) out.push({ label: `Completar la fase de ${phaseNameFor(exp, 1)}`, go: base });
    return out;
  }

  // Barra horizontal de fases del expediente (reunión 1 dic): números dentro de la barra,
  // nombre de la fase al pasar el ratón y clic que baja a esa fase.
  function renderExpPhaseBar(exp, v, role) {
    const pageIdx = PAGE_PHASES[exp._page || (role === "proveedor" ? "expediente" : phasePageOf(exp.faseActual ?? 0))];
    const phases = pageIdx.map(idx => ({ p: PHASES[idx], idx }));
    const cur = Math.min(exp.faseActual ?? 0, PHASES.length - 1);
    const done = v.isCompleted;
    const closed = !!exp.cerrado;
    return `
      <div class="exp-phase-bar ${closed ? "is-closed" : done ? "is-done" : ""}" role="group" aria-label="Fase ${PHASES[cur].num} de ${pageIdx.length}: ${PHASES[cur].name}">
        ${phases.map(({ p, idx }) => {
          const st = done || idx < cur ? "is-done" : idx === cur ? (closed ? "is-closed" : "is-current") : "";
          const label = `${p.num}. ${p.name}${idx === cur && closed ? " · cerrado aquí" : st === "is-current" ? " · en curso" : st === "is-done" ? " · completada" : ""}`;
          return `<button type="button" class="exp-phase-seg ${st}" data-phase-bar="${idx}" aria-label="${escHTML(label)}"><span>${p.num}</span><em class="exp-phase-tip">${escHTML(label)}</em></button>`;
        }).join("")}
      </div>`;
  }

  /* Barra de avance en Expedientes (SPEC §10, criterio de Ángel): estado del pedido del suministro,
     no las fases. Compacta, número dentro y nombre al pasar el ratón. SOFEIN la actualiza con un clic. */
  const ORDER_STATES = [
    { id: "pedido", name: "Pedido formalizado" },
    { id: "fabricacion", name: "Fabricación" },
    { id: "calidad", name: "Calidad e inspección" },
    { id: "transporte", name: "Transporte" },
    { id: "entregado", name: "Entregado" },
    { id: "acta", name: "Acta validada" },
    { id: "certificado", name: "Certificado" }
  ];
  const DEMO_ORDER_STATE = { "SUM-01": 1, "SUM-02": 2, "SUM-06": 3, "SUM-07": 1, "SUM-11": 1, "SUM-12": 1 };
  function getOrderStateIdx(sum) {
    if (!sum) return 0;
    if (sum.estado === "finalizado") return ORDER_IDX.certificado;
    const idx = typeof sum.estadoPedido === "number" ? sum.estadoPedido : DEMO_ORDER_STATE[sum.id] ?? 0;
    // En Finalización el pedido ya está entregado, aunque nadie lo marcara
    return (sum.faseActual ?? 0) >= PHASES.length - 1 ? Math.max(idx, ORDER_IDX.entregado) : idx;
  }
  /* ---------- F1 · Acta de recepción (Finalización) ----------
     SOFEIN la genera cuando el pedido está entregado; el cliente la valida. El certificado necesita
     el acta validada. El proveedor la ve (en Finalización solo ve el acta). */
  const FINAL_PHASE = PHASES.length - 1;
  const ORDER_IDX = { entregado: 4, acta: 5, certificado: 6 };
  const isActaValidada = (exp, sum) => !!sum && ((sum.acta && sum.acta.estado === "validada") || sum.estado === "finalizado" || (!!exp.finalizado && !sum.acta));
  function generarActa(exp, sum) {
    const n = SUMINISTROS.filter(x => x.expId === exp.id).indexOf(sum) + 1;
    sum.acta = {
      codigo: `ACTA-${exp.id.replace(/^SFN-\d{4}-/, "")}-${String(n).padStart(2, "0")}`,
      estado: "emitida",
      fecha: todayDocDate(),
      unidades: sum.unidades || "",
      fechaEntrega: sum.fechaEntrega || "",
      validadaFecha: null,
      observaciones: ""
    };
    const map = getSumDelivMap(exp, sum);
    if (!map[FINAL_PHASE]) map[FINAL_PHASE] = [];
    map[FINAL_PHASE] = map[FINAL_PHASE].filter(d => d.actaId || !/^Acta de (recepción|descarga)/i.test(d.name));
    map[FINAL_PHASE].unshift({ name: `Acta de recepción ${sum.acta.codigo}`, reqDate: sum.acta.fecha, owner: "SOFEIN", uploadedBy: "SOFEIN", state: "review", format: "PDF", file: `${sum.acta.codigo}.pdf`, date: sum.acta.fecha, visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Pendiente de validación del cliente", actaId: sum.acta.codigo, reenviado: true });
    return sum.acta;
  }

  // Ángel, 10 dic: la encuesta de satisfacción se integra en el acta (una sola entrada del cliente).
  // Valoraciones 1-5 que solo ven SOFEIN y el cliente; dan a SOFEIN la métrica por cliente y proveedor.
  const ACTA_VALORACIONES = [
    { key: "calidad", label: "Calidad del material" },
    { key: "plazo", label: "Cumplimiento del plazo" },
    { key: "servicio", label: "Servicio del proveedor" }
  ];
  function renderActaValoracionesHTML(a) {
    const v = a.valoraciones;
    if (!v || !["admin", "cliente"].includes(activeRole)) return "";
    const media = (ACTA_VALORACIONES.reduce((t, c) => t + (v[c.key] || 0), 0) / ACTA_VALORACIONES.length).toFixed(1).replace(".", ",");
    return `<div class="acta-ratings-read">${ACTA_VALORACIONES.map(c => `<span><small>${c.label}</small><strong>${v[c.key]}/5</strong></span>`).join("")}<span><small>Media</small><strong>${media}</strong></span></div>`;
  }

  function renderActaHTML(exp, sum) {
    const role = activeRole;
    const a = sum.acta;
    // El acta se habilita al llegar el suministro a Finalización
    const delivered = (sum.faseActual ?? 0) >= FINAL_PHASE;
    const validada = isActaValidada(exp, sum);
    const ref = `data-exp-id="${exp.id}" data-sum-id="${sum.id}"`;
    if (!a) {
      if (validada) return "";
      return `
        <section class="acta-card is-empty">
          <div class="acta-head">
            <div><span class="reg-section-label">${icon("file", 13)} Acta de recepción · ${sum.id}</span>
            <p>${role === "admin" ? (delivered ? "El pedido está entregado. Genera el acta para que el cliente la valide; el certificado la necesita." : "Se habilitará cuando se haya entregado el pedido (fase Finalización).") : "SOFEIN emitirá el acta de recepción cuando el pedido esté entregado."}</p></div>
            ${role === "admin" ? `<button class="admin-primary-button" type="button" data-acta-generate ${ref} ${delivered ? "" : "disabled title=\"Se habilitará cuando se haya entregado el pedido\""}>${icon("file", 14)} Generar Acta de Recepción</button>` : `<span class="entity-status pending"><i></i>Pendiente de SOFEIN</span>`}
          </div>
        </section>`;
    }
    return `
      <section class="acta-card ${a.estado === "validada" ? "is-ok" : ""}">
        <div class="acta-head">
          <div>
            <span class="reg-section-label">${icon("file", 13)} Acta de recepción · ${escHTML(a.codigo)}</span>
            <p>Emitida por SOFEIN el ${escHTML(a.fecha)} · ${escHTML(sum.id)} ${escHTML(sum.tipo)} · ${escHTML(cantidadTexto(a.unidades, sum.tipo))}${a.fechaEntrega ? ` · entregado ${escHTML(a.fechaEntrega)}` : ""}</p>
          </div>
          ${a.estado === "validada"
            ? `<span class="entity-status complete"><i></i>Validada por el cliente${a.validadaFecha ? ` · ${escHTML(a.validadaFecha)}` : ""}</span>`
            : `<span class="entity-status review"><i></i>Acta de entrega pendiente</span>`}
        </div>
        ${a.observaciones ? `<p class="acta-obs">${icon("info", 12)} Observaciones del cliente: ${escHTML(a.observaciones)}</p>` : ""}
        ${renderActaValoracionesHTML(a)}
        ${role === "cliente" && a.estado === "emitida" ? `
          <div class="acta-ratings">
            <span class="selector-note-label">Valoración del suministro ${renderVisibilityHint("SOFEIN")}</span>
            <div class="acta-ratings-grid">
              ${ACTA_VALORACIONES.map(c => `<label><span>${c.label}</span>
                <select class="create-exp-input" id="actaVal-${sum.id}-${c.key}">
                  <option value="">Elige…</option>
                  ${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${n} · ${["", "Muy mal", "Mal", "Correcto", "Bien", "Muy bien"][n]}</option>`).join("")}
                </select></label>`).join("")}
            </div>
          </div>
          <label class="selector-note-box">
            <span class="selector-note-label">Observaciones (opcional) ${renderVisibilityHint("SOFEIN")}</span>
            <textarea class="create-exp-input" rows="2" maxlength="1000" id="actaObs-${sum.id}" placeholder="Ej: recibido completo; dos palés con embalaje dañado sin afectar al material" style="height:auto;padding:9px 12px;resize:vertical"></textarea>
          </label>
          <div class="acta-foot">
            <label class="contract-sign-check"><input type="checkbox" id="actaCheck-${sum.id}"> Confirmo que he recibido el suministro conforme a lo indicado en el acta</label>
            <button class="admin-primary-button" type="button" data-acta-validate ${ref}>${icon("check", 14)} Validar acta</button>
          </div>` : ""}
        ${role === "admin" && a.estado === "emitida" ? `<p class="acta-obs">${icon("alert", 12)} Esperando la validación del cliente. Sin el acta validada no se emite el certificado.</p>` : ""}
      </section>`;
  }

  function bindActaEvents(root = document) {
    root.querySelectorAll("[data-acta-generate]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin" || btn.disabled) return;
      const exp = getActiveExpediente(btn.dataset.expId);
      const sum = SUMINISTROS.find(s => s.id === btn.dataset.sumId);
      if (!exp || !sum || sum.acta) return;
      const a = generarActa(exp, sum);
      addExpedienteCambioLog(exp, { tipo: "Acta de recepción", suministro: sum.id, fase: FINAL_PHASE, titulo: `SOFEIN emite el acta de recepción ${a.codigo}` });
      pushAutoNotice({ exp, sumId: sum.id, roles: ["cliente"], categoria: "Acta de recepción", titulo: `Acta de entrega pendiente: ${sum.id} (${sum.tipo})`, descripcion: `SOFEIN ha emitido el acta ${a.codigo}. Revísala y valídala.`, accion: "Validar acta", tab: "deliverables" });
      pushAutoNotice({ exp, sumId: sum.id, roles: ["proveedor"], categoria: "Acta de recepción", titulo: `Acta de recepción emitida: ${sum.id} (${sum.tipo})`, descripcion: `Acta ${a.codigo} pendiente de validación del cliente.`, accion: "Ver acta", tab: "deliverables" });
      showToast(`✓ Acta ${a.codigo} emitida. El cliente ha recibido aviso para validarla.`);
      renderApp();
    }));
    root.querySelectorAll("[data-acta-validate]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "cliente") return;
      const exp = getActiveExpediente(btn.dataset.expId);
      const sum = SUMINISTROS.find(s => s.id === btn.dataset.sumId);
      if (!exp || !sum || !sum.acta || sum.acta.estado !== "emitida") return;
      if (!document.getElementById(`actaCheck-${sum.id}`)?.checked) { showToast("Marca la casilla para confirmar la recepción."); return; }
      const valoraciones = {};
      for (const c of ACTA_VALORACIONES) {
        const n = parseInt(document.getElementById(`actaVal-${sum.id}-${c.key}`)?.value || "", 10);
        if (!n) { showToast(`Valora «${c.label}» antes de validar el acta.`); return; }
        valoraciones[c.key] = n;
      }
      const a = sum.acta;
      a.valoraciones = valoraciones;
      a.estado = "validada";
      a.validadaFecha = todayDocDate();
      a.observaciones = (document.getElementById(`actaObs-${sum.id}`)?.value || "").trim();
      sum.estadoPedido = Math.max(getOrderStateIdx(sum), ORDER_IDX.acta);
      const doc = (getSumDelivMap(exp, sum)[FINAL_PHASE] || []).find(d => d.actaId === a.codigo);
      if (doc) { doc.state = "complete"; doc.notes = a.observaciones ? `Validada con observaciones: ${a.observaciones}` : "Validada por el cliente"; }
      addExpedienteCambioLog(exp, { tipo: "Acta de recepción", suministro: sum.id, fase: FINAL_PHASE, titulo: `El cliente valida el acta ${a.codigo}`, detalle: a.observaciones });
      pushAutoNotice({ exp, sumId: sum.id, roles: ["admin", "proveedor"], categoria: "Acta de recepción", tagClass: "complete", titulo: `Acta ${a.codigo} validada por el cliente`, descripcion: a.observaciones || `${sum.id} (${sum.tipo}) recibido conforme. Ya se puede emitir el certificado.`, accion: "Ver acta", tab: "deliverables" });
      showToast("✓ Acta validada. SOFEIN ya puede emitir el certificado.");
      renderApp();
    }));
  }

  /* Barra de estado de un suministro, común a Estudios y Expedientes.
     states: [{ name }] · cur: índice actual · clickable(idx): estados que SOFEIN puede marcar a mano */
  function renderStatusBar({ key, title, states, cur, sum, exp, done, closed, clickable = () => false, help = "" }) {
    return `
      <div class="order-status-wrap">
        <span class="exp-v2-label">${title} · ${escHTML(sum.id)} ${escHTML(sum.tipo)}: <b>${escHTML(states[cur].name)}</b>${closed ? " · cerrado" : ""}${help ? `<em class="order-status-help">${help}</em>` : ""}</span>
        <div class="exp-phase-bar order-status-bar ${closed ? "is-closed" : done ? "is-done" : ""}" role="group" aria-label="${title}: ${escHTML(states[cur].name)}" data-order-bar="${key}" data-order-cur="${cur}">
          ${states.map((st, idx) => {
            const cls = done || idx < cur ? "is-done" : idx === cur ? (closed ? "is-closed" : "is-current") : "";
            const canClick = idx !== cur && clickable(idx);
            const label = `${idx + 1}. ${st.name}${idx === cur && !done ? (closed ? " · cerrado aquí" : " · actual") : cls === "is-done" ? " · hecho" : ""}${canClick ? " · clic para marcarlo" : ""}`;
            const inner = `<span>${idx + 1}<i class="order-status-name"> ${escHTML(st.name)}</i></span><em class="exp-phase-tip">${escHTML(label)}</em>`;
            return canClick
              ? `<button type="button" class="exp-phase-seg ${cls}" data-order-state="${idx}" data-sum-id="${sum.id}" data-exp-id="${exp.id}" aria-label="${escHTML(label)}">${inner}</button>`
              : `<span class="exp-phase-seg ${cls}" role="img" aria-label="${escHTML(label)}">${inner}</span>`;
          }).join("")}
        </div>
      </div>`;
  }

  function renderOrderStatusBar(exp, sum, role) {
    if (!sum) return "";
    const closed = sum.estado === "cerrado" || !!exp.cerrado;
    const done = sum.estado === "finalizado";
    // SOFEIN marca hasta «Entregado»; «Acta validada» y «Certificado» los ponen el acta y el cierre
    const canEdit = role === "admin" && !closed && !done && (sum.faseActual ?? 0) < FINAL_PHASE;
    return renderStatusBar({
      key: `xp-${sum.id}`, title: "Estado del pedido", states: ORDER_STATES, cur: getOrderStateIdx(sum), sum, exp, done, closed,
      clickable: idx => canEdit && idx <= ORDER_IDX.entregado,
      help: canEdit ? "Haz clic en un estado para actualizarlo" : ""
    });
  }

  /* Estado del suministro dentro del Estudio. No se marca a mano: sale de la fase, del paso del
     selector de proveedores (mismos nombres) y de las firmas del contrato. */
  const STUDY_STEP_NAMES = {
    no_convencional: { preseleccion: "Búsqueda", seleccion_cliente: "Preselección", peticion_cotizaciones: "Cotización", comparativa: "Selección" },
    convencional: { preseleccion: "Cotización", peticion_cotizaciones: "Selección", oferta_cliente: "Oferta" }
  };
  function getStudyStatus(exp, sum) {
    const steps = getSelectorSteps(exp);
    const names = STUDY_STEP_NAMES[isConvencional(exp) ? "convencional" : "no_convencional"];
    const states = ["Alcance", ...steps.map(st => names[st.id]), "Contrato", "Contrato firmado"].map(name => ({ name }));
    const phase = sum.faseActual ?? 0;
    const last = states.length - 1;
    let cur = 0;
    if (phase === 1) {
      const m = ensureSuministroMatching(exp, sum);
      const idx = steps.findIndex(st => st.id === (m || {}).faseSelector);
      cur = m && m.faseSelector === "adjudicado" ? steps.length : 1 + Math.max(0, idx);
    } else if (phase > CONTRACT_PHASE) cur = last;
    else if (phase === CONTRACT_PHASE) cur = areSumContratosFirmados(exp, sum) ? last : last - 1;
    return { states, cur, done: cur === last };
  }
  /* Estado comercial del Estudio (4 estados), para el listado: también sale solo de los datos. */
  const STUDY_STATES = [
    { name: "Solicitado", short: "Solicitado" },
    { name: "Ofertas emitidas", short: "Ofertas emitidas" },
    { name: "Ofertas aceptadas", short: "Ofertas aceptadas" },
    { name: "Contratos o pedidos realizados", short: "Contratos realizados" }
  ];
  function getStudyStateIdx(exp, sum) {
    const phase = sum.faseActual ?? 0;
    if (phase > CONTRACT_PHASE) return 3;
    if (phase === CONTRACT_PHASE) return areSumContratosFirmados(exp, sum) ? 3 : 2;
    if (phase < 1) return 0;
    const m = ensureSuministroMatching(exp, sum) || {};
    if (m.faseSelector === "adjudicado" || m.adjudicacionConfirmadaCliente) return 2;
    return m.faseSelector === "comparativa" || m.faseSelector === "oferta_cliente" ? 1 : 0;
  }
  // El listado enseña el estado más avanzado de los suministros y cuántos han llegado a él
  function getStudyState(exp) {
    const sums = exp._pageSums || SUMINISTROS.filter(s => s.expId === exp.id);
    const all = sums.map(s => getStudyStateIdx(exp, s));
    const idx = all.length ? Math.max(...all) : 0;
    return { idx, all, count: all.filter(i => i === idx).length, total: all.length };
  }
  function renderStudyStatusBar(exp, sum) {
    if (!sum) return "";
    const { states, cur, done } = getStudyStatus(exp, sum);
    const closed = !done && (sum.estado === "cerrado" || !!exp.cerrado);
    return renderStatusBar({ key: `st-${sum.id}`, title: "Estado del estudio", states, cur, sum, exp, done, closed });
  }

  // Cambiar el estado avisa al cliente y al proveedor: se confirma antes, para que un clic suelto no lo haga
  function openOrderStateModal(exp, sum, idx, onConfirm) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const back = idx < getOrderStateIdx(sum);
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="orderStateBackdrop">
        <div class="procurement-modal" style="width:min(460px,100%)">
          <div class="procurement-modal-head">
            <div><h3>${back ? "Volver" : "Pasar"} a «${escHTML(ORDER_STATES[idx].name)}»</h3></div>
            <button type="button" data-order-close aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body">
            <p style="margin:0;font-size:0.84rem;color:var(--entity-text)">${escHTML(sum.id)} ${escHTML(sum.tipo)} está en «${escHTML(ORDER_STATES[getOrderStateIdx(sum)].name)}». El cliente y el proveedor recibirán un aviso del cambio.</p>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" data-order-close>Cancelar</button>
            <button class="admin-primary-button" type="button" id="confirmOrderStateBtn">${icon("check", 14)} Actualizar estado</button>
          </div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    modalWrap.querySelectorAll("[data-order-close]").forEach(b => b.addEventListener("click", close));
    document.getElementById("orderStateBackdrop")?.addEventListener("click", e => { if (e.target.id === "orderStateBackdrop") close(); });
    document.getElementById("confirmOrderStateBtn")?.addEventListener("click", () => { close(); onConfirm(); });
  }

  function hasExpPendingActionForRole(exp, role = "admin") {
    const preset = EXP_GENERIC_META[exp.id] || {};
    if (role === "admin" && preset.forcePendingAction === false) return false;
    return getExpPendingActions(exp, role).length > 0;
  }

  function getExpVisualMeta(exp, role = "admin") {
    const preset = EXP_GENERIC_META[exp.id] || {};
    const isClosed = !!exp.cerrado;
    // Finalizado cuando todos sus suministros han terminado (estar en Finalización no basta: falta acta y certificado)
    const doneSums = exp._pageSums || SUMINISTROS.filter(s => s.expId === exp.id);
    const allSumsDone = doneSums.length ? doneSums.every(s => s.estado === "finalizado" || s.estado === "cerrado") : true;
    const isCompleted = !isClosed && ((exp._page !== "estudio" && !!preset.isFinalizado) || !!exp.finalizado || (exp.faseActual >= PHASES.length - 1 && allSumsDone));
    const hasPendingAction = !isClosed && !isCompleted && hasExpPendingActionForRole(exp, role);

    let kpiGroup = "activos";
    if (isClosed) {
      kpiGroup = "cerrados";
    } else if (isCompleted) {
      kpiGroup = "completados";
    }

    let estadoKey = "activo";
    let estadoLabel = "Activo";
    let estadoDotClass = "is-active";
    if (isClosed) {
      estadoKey = "cerrado";
      estadoLabel = "Cerrado";
      estadoDotClass = "is-closed";
    } else if (isCompleted) {
      estadoKey = "completado";
      estadoLabel = "Finalizado";
      estadoDotClass = "is-completed";
    } else if (hasPendingAction) {
      estadoKey = "accion_pendiente";
      estadoLabel = "Acción pendiente";
      estadoDotClass = "is-pending-pulse";
    }

    // Numeración por página: Estudios 1-3, Expedientes 1-2 (sin página, el índice global)
    const pagePhases = exp._page ? PAGE_PHASES[exp._page] : PHASES.map((_, i) => i);
    const totalPhases = pagePhases.length;
    const curIdx = Math.min(Math.max(exp.faseActual ?? 0, pagePhases[0]), pagePhases[pagePhases.length - 1]);
    const currentStep = Math.min(curIdx - pagePhases[0] + 1, totalPhases);
    const shortPhase = phaseNameFor(exp, curIdx, true);

    const tituloGenerico = exp.tituloGenerico || preset.tituloGenerico || `Suministro ferroviario — ${exp.destinatarioFinal.split("(")[0].trim()}`;
    const numSuministros = exp.numSuministros || preset.numSuministros || 2;
    const proximaEntregaFecha = exp.proximaEntregaFecha || preset.proximaEntregaFecha || "02 nov 2026";
    const proximaEntregaDiff = exp.proximaEntregaDiff || preset.proximaEntregaDiff || "En 13 días";
    const proximaEntregaTone = exp.proximaEntregaTone || preset.proximaEntregaTone || "ontime";
    const cardSuministros = exp._pageSums || getExpSuministrosForRole(exp, role);
    const presupuestoVal = role === "proveedor"
      ? formatSuministrosBudgetSum(cardSuministros.map(s => (s.costeProveedor ? { presupuesto: s.costeProveedor } : s)), exp.presupuestoTotal, exp.origen === "directo" ? getExpServicios(exp, role) : [])
      // Creado desde un estudio: no hay presupuesto previo, vale la suma de lo adjudicado
      : parseBudgetNumber(exp.presupuestoTotal) ? exp.presupuestoTotal : formatSuministrosBudgetSum(cardSuministros, exp.presupuestoTotal, getServiciosSofein(exp));
    const budgetNum = parseBudgetNumber(presupuestoVal);
    const budgetRange = budgetNum < 200000 ? "low" : budgetNum <= 500000 ? "mid" : "high";

    return {
      isClosed,
      isCompleted,
      hasPendingAction,
      kpiGroup,
      estadoKey,
      estadoLabel,
      estadoDotClass,
      totalPhases,
      currentStep,
      shortPhase,
      tituloGenerico,
      numSuministros,
      proximaEntregaFecha,
      proximaEntregaDiff,
      proximaEntregaTone,
      budgetRange,
      presupuesto: presupuestoVal
    };
  }

  // Persona de la empresa cliente que pidió el estudio
  const solicitanteTexto = p => [p.nombre, p.cargo, p.email].filter(Boolean).join(" · ");

  function renderVisualExpCard(exp, role = "admin") {
    const v = getExpVisualMeta(exp, role);
    const page = exp._page || "expediente";
    const goTarget = `#${role}/${pageSection(page)}/${exp._code || exp.id}`;
    const pagePhaseIdx = exp._page ? PAGE_PHASES[exp._page] : PHASES.map((_, i) => i);
    // Estudios: la tarjeta enseña el estado comercial (4) en lugar de la fase
    const st = page === "estudio" ? getStudyState(exp) : null;
    const step = st ? st.idx + 1 : v.currentStep;
    const totalSteps = st ? STUDY_STATES.length : v.totalPhases;
    const stepName = st ? STUDY_STATES[st.idx].short : v.shortPhase;
    const stepTitle = st
      ? `Estado ${step} de ${totalSteps}: ${STUDY_STATES[st.idx].name}${st.count < st.total ? ` (${st.count} de ${st.total} suministros)` : ""}`
      : `Fase ${step} de ${totalSteps}: ${stepName}`;

    // Suministros relevantes para el perfil y la página (proveedor: solo los adjudicados a él)
    const cardSuministros = exp._pageSums || getExpSuministrosForRole(exp, role);
    const sumCount = cardSuministros.length || v.numSuministros;
    const sumLabel = role === "proveedor"
      ? `${sumCount} ${sumCount === 1 ? "suministro adjudicado" : "suministros adjudicados"}`
      : `${sumCount} ${sumCount === 1 ? "suministro" : "suministros"}${st && st.count < st.total ? ` (${st.count} en este estado)` : ""}`;
    function buildSumInfoTooltip(extraClass = "") {
      if (cardSuministros.length <= 1) return "";
      return `
        <span class="exp-sum-info ${extraClass}" data-exp-sum-info tabindex="0" role="button" aria-label="Ver ${st ? "estados" : "fases"} por suministro">
          ${icon("info", 13)}
          <span class="exp-sum-tooltip" role="tooltip">
            <span class="exp-sum-tooltip-head">${st ? "Estado" : "Fases"} por suministro</span>
            ${cardSuministros.map(s => {
              const sIdx = Math.min(s.faseActual ?? 0, PHASES.length - 1);
              const stIdx = st ? getStudyStateIdx(exp, s) : 0;
              const step = st ? stIdx + 1 : PHASES[sIdx].num;
              const phaseName = st ? STUDY_STATES[stIdx].short : phaseNameFor(exp, sIdx, true);
              return `
                <span class="exp-sum-tooltip-row">
                  <span class="exp-sum-tooltip-name" title="${s.tipo}">${s.num ? `<b>${s.num}</b> · ` : ""}${s.tipo}</span>
                  <span class="exp-sum-tooltip-phase phase-tone-${step}">${step}/${st ? STUDY_STATES.length : PAGE_PHASES[phasePageOf(sIdx)].length} · ${phaseName}</span>
                </span>
              `;
            }).join("")}
          </span>
        </span>
      `;
    }
    const sumInfoHTML = buildSumInfoTooltip();
    const phaseInfoHTML = buildSumInfoTooltip("is-phase-info");

    // Mini gráfico: estados del Estudio (4) o fases del Expediente (2)
    const miniBarsHTML = st ? STUDY_STATES.map((x, i) => {
      const isDone = i < st.idx || st.idx === STUDY_STATES.length - 1;
      return `<i class="exp-v2-bar ${isDone ? "is-done" : i === st.idx && !v.isClosed ? "is-current" : ""}" title="${x.name}"></i>`;
    }).join("") : pagePhaseIdx.map(idx => {
      const p = PHASES[idx];
      const isDone = idx < exp.faseActual || v.isCompleted;
      const isCurrent = !v.isClosed && !v.isCompleted && idx === exp.faseActual;
      return `<i class="exp-v2-bar ${isDone ? "is-done" : isCurrent ? "is-current" : ""}" title="${p.name}"></i>`;
    }).join("");

    return `
      <article class="admin-exp-card exp-v2-card ${v.hasPendingAction ? "has-pending-action" : ""}" data-go="${goTarget}" style="cursor:pointer">
        <!-- Fila 1: Puntito de estado + Código + Fase en 1 fila sin fondo ni borde y tono progresivo -->
        <div class="exp-v2-top">
          <div class="exp-v2-identity">
            <i class="exp-v2-dot ${v.estadoDotClass}" title="${v.estadoLabel}" aria-label="${v.estadoLabel}"></i>
            <span class="exp-v2-code">${exp._code || exp.id}</span>
          </div>

          <div class="exp-v2-phase-row phase-tone-${step}" title="${stepTitle}">
            <span class="exp-v2-phase-num">${step}/${totalSteps}</span>
            <span class="exp-v2-phase-name">${stepName}</span>
            <div class="exp-v2-minichart" aria-label="${stepTitle}">
              ${miniBarsHTML}
            </div>
            ${phaseInfoHTML}
          </div>
        </div>

        ${role === "admin" ? `<div class="exp-v2-proceso-row">${procesoTagHTML(exp, role)}</div>` : ""}
        <!-- Fila 2: Título genérico de expediente (tamaño reducido) -->
        <h3 class="exp-v2-title">${v.tituloGenerico}</h3>
        ${v.isClosed ? `
          <div class="exp-v2-close-reason" title="${escHTML(exp.motivoCierreDetalle || getMotivoCierreLabel(exp) || "Sin motivo indicado")}">
            ${icon("archive", 12)}
            <span><b>Cerrado${exp.fechaCierre ? ` el ${escHTML(exp.fechaCierre)}` : ""}:</b> ${escHTML(getMotivoCierreLabel(exp) || "motivo sin indicar")}</span>
          </div>
        ` : ""}
        ${v.hasPendingAction ? (() => {
          const acts = getExpPendingActions(exp, role);
          if (!acts.length) return "";
          return `
            <div class="exp-v2-pending" title="${escHTML(acts.map(a => "• " + a.label).join(" "))}">
              <span class="exp-v2-pending-dot"></span>
              <span><b>Pendiente:</b> ${escHTML(acts[0].label)}${acts.length > 1 ? ` <em>+${acts.length - 1} más</em>` : ""}</span>
            </div>`;
        })() : ""}

        <!-- Fila 3: Datos estructurados -->
        <div class="exp-v2-data-grid">
          <div class="exp-v2-data-row">
            <span class="exp-v2-label">Suministros</span>
            <span class="exp-v2-sum-wrap">
              <strong class="exp-v2-val">${sumLabel}</strong>
              ${sumInfoHTML}
            </span>
          </div>
          <div class="exp-v2-data-row">
            <span class="exp-v2-label">Cliente</span>
            <strong class="exp-v2-val" title="${escHTML(partyNameFor(exp, "cliente", exp.cliente, role))}">${escHTML(partyNameFor(exp, "cliente", exp.cliente, role))}</strong>
          </div>
          ${st && exp.solicitante ? `<div class="exp-v2-data-row">
            <span class="exp-v2-label">Solicitado por</span>
            <strong class="exp-v2-val" title="${escHTML(solicitanteTexto(exp.solicitante))}">${escHTML(exp.solicitante.nombre)}</strong>
          </div>` : ""}
          ${canRoleSeeDestino(role) ? `<div class="exp-v2-data-row">
            <span class="exp-v2-label">Destino</span>
            <strong class="exp-v2-val" title="${exp.destinatarioFinal}">${exp.destinatarioFinal}</strong>
          </div>` : ""}
          ${page === "expediente" ? `<div class="exp-v2-data-row">
            <span class="exp-v2-label">Presupuesto est.</span>
            <strong class="exp-v2-val">${v.presupuesto}</strong>
          </div>` : ""}
          <div class="exp-v2-data-row is-delivery">
            <span class="exp-v2-label">Próxima entrega ${renderEntregasInfo(exp)}</span>
            <div class="exp-v2-delivery-wrap">
              <strong class="exp-v2-delivery-date">${v.proximaEntregaFecha}</strong>
              <span class="exp-v2-delivery-diff is-${v.proximaEntregaTone}">${v.proximaEntregaDiff}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  // Icono ⓘ junto a «Próxima entrega»: al pasar el ratón muestra todas las entregas del expediente con su fecha
  function renderEntregasInfo(exp) {
    const sums = SUMINISTROS.filter(x => x.expId === exp.id && (activeRole === "admin" || activeRole !== "proveedor" || isSuministroOfActiveProveedor(x)))
      .sort((a, b) => String(a.fechaEntregaIso || "").localeCompare(String(b.fechaEntregaIso || "")));
    if (!sums.length) return "";
    return `<span class="delivery-info" tabindex="0" aria-label="Ver todas las entregas">${icon("info", 12)}<span class="delivery-info-pop" role="tooltip">
        <strong>Entregas del expediente</strong>
        ${sums.map(x => `<span class="delivery-info-row${x.estado === "cerrado" ? " is-done" : ""}"><b>${escHTML(x.id)}</b> ${escHTML(x.tipo || "")}<em>${escHTML(x.fechaEntrega || "Sin fecha")}</em></span>`).join("")}
      </span></span>`;
  }

  function renderExpedientesBandejaVisual(role, roleExpedientes, page = "expediente") {
    const isStudyPage = page === "estudio";
    // El primer filtro es de estado en Estudios («s0»–«s3») y de fase en Expedientes: no se arrastra de una página a otra
    if (expCardFilters.fase !== "all" && /^s/.test(expCardFilters.fase) !== isStudyPage) expCardFilters.fase = "all";
    if (isStudyPage && expKpiFilter === "completados") expKpiFilter = "all";
    // Textos de cada página (Estudios / Expedientes)
    const L = isStudyPage
      ? { one: "estudio", many: "estudios", Many: "Estudios", active: "en curso" }
      : { one: "expediente", many: "expedientes", Many: "Expedientes", done: "Finalizados", doneLong: "finalizados", active: "activos" };
    // 1. Calcular contadores de los 4 KPIs sobre la lista del rol
    const enriched = roleExpedientes.map(exp => ({ exp, meta: getExpVisualMeta(exp, role) }));
    const countActivos = enriched.filter(x => x.meta.kpiGroup === "activos").length;
    const countAccionPendiente = enriched.filter(x => x.meta.hasPendingAction).length;
    const countCompletados = enriched.filter(x => x.meta.kpiGroup === "completados").length;
    const countCerrados = enriched.filter(x => x.meta.kpiGroup === "cerrados").length;

    // Opciones dinámicas para los filtros de datos de la tarjeta
    const uniqueClientes = Array.from(new Set(roleExpedientes.map(e => e.cliente)));
    const uniqueDestinos = Array.from(new Set(roleExpedientes.map(e => e.destinatarioFinal)));

    // 2. Filtrar según búsqueda y selectores de datos de tarjeta
    const q = expSearchQuery.trim().toLowerCase();
    const matchesSearchAndSelects = ({ exp, meta }) => {
      if (q) {
        const haystack = `${exp.id} ${meta.tituloGenerico} ${exp.producto} ${exp.cliente} ${exp.destinatarioFinal} ${isStudyPage ? "" : meta.presupuesto} ${meta.shortPhase} ${meta.proximaEntregaFecha}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (expCardFilters.fase !== "all" && (isStudyPage
        ? !getStudyState(exp).all.includes(Number(expCardFilters.fase.slice(1)))
        : String(exp.faseActual) !== expCardFilters.fase)) return false;
      if (expCardFilters.cliente !== "all" && exp.cliente !== expCardFilters.cliente) return false;
      if (expCardFilters.destino !== "all" && exp.destinatarioFinal !== expCardFilters.destino) return false;
      if (expCardFilters.entrega !== "all" && meta.proximaEntregaTone !== expCardFilters.entrega) return false;
      if (!isStudyPage && expCardFilters.presupuesto !== "all" && meta.budgetRange !== expCardFilters.presupuesto) return false;
      return true;
    };

    const filteredAll = enriched.filter(matchesSearchAndSelects);

    // Separar en activos vs completados (finalizados) vs cerrados
    let activeItems = filteredAll.filter(x => x.meta.kpiGroup === "activos");
    const completedItems = filteredAll.filter(x => x.meta.kpiGroup === "completados");
    const closedItems = filteredAll.filter(x => x.meta.kpiGroup === "cerrados");

    if (expKpiFilter === "accion_pendiente") {
      activeItems = activeItems.filter(x => x.meta.hasPendingAction);
    }

    const hasActiveFilters =
      expKpiFilter !== "all" ||
      expSearchQuery.trim() !== "" ||
      Object.values(expCardFilters).some(v => v !== "all");

    // Estudios ya convertidos: fuera del listado; aparecen al buscarlos o al filtrar por contratos realizados
    if (isStudyPage && (q || expCardFilters.fase === "s3") && expKpiFilter !== "accion_pendiente") activeItems = [...activeItems, ...completedItems];

    // Tarjetas principales a mostrar según KPI seleccionado
    let mainListToRender = activeItems;
    let mainSectionNotice = "";
    if (expKpiFilter === "completados") {
      mainListToRender = completedItems;
      mainSectionNotice = `<div class="exp-filter-banner">Mostrando ${L.many} <b>${L.done} (${completedItems.length})</b> · <button type="button" class="admin-quiet-button" data-reset-exp-filters style="padding:2px 8px;font-size:0.72rem">Ver todos</button></div>`;
    } else if (expKpiFilter === "cerrados") {
      mainListToRender = closedItems;
      mainSectionNotice = `<div class="exp-filter-banner">Mostrando ${L.many} <b>Cerrados (${closedItems.length})</b> · <button type="button" class="admin-quiet-button" data-reset-exp-filters style="padding:2px 8px;font-size:0.72rem">Ver todos</button></div>`;
    } else if (expKpiFilter === "accion_pendiente") {
      mainSectionNotice = `<div class="exp-filter-banner is-warning">Filtrando por <b>Acción pendiente (${activeItems.length})</b> · <button type="button" class="admin-quiet-button" data-reset-exp-filters style="padding:2px 8px;font-size:0.72rem">Quitar filtro</button></div>`;
    } else if (expKpiFilter === "activos") {
      mainSectionNotice = `<div class="exp-filter-banner">Filtrando por <b>${L.Many} ${L.active} (${activeItems.length})</b> · <button type="button" class="admin-quiet-button" data-reset-exp-filters style="padding:2px 8px;font-size:0.72rem">Quitar filtro</button></div>`;
    }

    const mainCardsHTML = mainListToRender.length
      ? mainListToRender.map(x => renderVisualExpCard(x.exp, role)).join("")
      : `<div style="grid-column:1/-1;padding:38px 24px;text-align:center;color:var(--entity-muted);background:var(--entity-panel);border-radius:10px;border:1px solid var(--entity-line)">No hay ${L.many} en este bloque con los filtros actuales.</div>`;

    const completedCardsHTML = completedItems.length
      ? completedItems.map(x => renderVisualExpCard(x.exp, role)).join("")
      : `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--entity-muted)">Ningún ${L.one} finalizado coincide con el filtro.</div>`;

    const closedCardsHTML = closedItems.length
      ? closedItems.map(x => renderVisualExpCard(x.exp, role)).join("")
      : `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--entity-muted)">Ningún ${L.one} cerrado coincide con el filtro.</div>`;

    const pageTitle = role === "admin" ? L.Many : `Mis ${L.many}`;
    // SOFEIN crea estudios; el cliente solo solicita estudios (nunca expedientes). Expediente desde cero: bloque 5.
    const createBtnHTML = !isStudyPage ? (role === "admin" ? `<button class="admin-quiet-button" type="button" data-go="#admin/expedientes/nuevo" title="Expediente desde cero: el pedido ya está adjudicado y contratado fuera de la plataforma">${icon("plus", 16)} Nuevo expediente</button>` : "")
      : role === "admin"
        ? `<button class="admin-primary-button" type="button" data-go="#admin/nuevo">${icon("plus", 16)} Nuevo estudio</button>`
        : role === "cliente"
          ? `<button class="admin-primary-button" type="button" data-go="#cliente/nuevo">${icon("plus", 16)} Solicitar estudio</button>`
          : "";

    return `
      <div class="admin-view-head exp-head-clean">
        <div>
          <h1>${pageTitle}</h1>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          ${createBtnHTML}
        </div>
      </div>

      <!-- Avisos del proveedor retirados de Mis expedientes (Ángel, 9 dic): ya están en Avisos -->

      <!-- Mini Resumen de KPIs (Funciona también como filtro clicable en los 3 usuarios) -->
      <div class="entity-scope-strip exp-kpi-strip" role="region" aria-label="Resumen y filtro por estado de ${L.one}">
        <button type="button" class="entity-scope-pill exp-kpi-btn ${expKpiFilter === "activos" ? "is-active" : ""}" data-exp-kpi="activos">
          <span class="scope-dot active"></span>
          <span><b>${countActivos}</b> Activos</span>
        </button>
        <button type="button" class="entity-scope-pill exp-kpi-btn ${expKpiFilter === "accion_pendiente" ? "is-active" : ""}" data-exp-kpi="accion_pendiente">
          <span class="scope-dot is-pending-pulse"></span>
          <span><b>${countAccionPendiente}</b> Acción pendiente</span>
        </button>
        ${isStudyPage ? "" : `<button type="button" class="entity-scope-pill exp-kpi-btn ${expKpiFilter === "completados" ? "is-active" : ""}" data-exp-kpi="completados">
          <span class="scope-dot info"></span>
          <span><b>${countCompletados}</b> ${L.done}</span>
        </button>`}
        <button type="button" class="entity-scope-pill exp-kpi-btn ${expKpiFilter === "cerrados" ? "is-active" : ""}" data-exp-kpi="cerrados">
          <span class="scope-dot closed"></span>
          <span><b>${countCerrados}</b> Cerrados</span>
        </button>
        ${expKpiFilter !== "all" ? `
          <button type="button" class="exp-kpi-reset-link" data-reset-exp-filters>
            ${icon("x", 12)} Mostrar todos
          </button>
        ` : ""}
      </div>

      <!-- Barra de búsqueda + Filtros en una sola fila (solo con su título) -->
      <div class="exp-toolbar-row">
        <div class="exp-search-wrapper is-compact">
          ${icon("search", 15)}
          <input type="search" class="exp-search-input" id="expSearchInput" placeholder="Buscar ${L.one}..." value="${expSearchQuery}">
          ${expSearchQuery ? `<button class="admin-quiet-button" type="button" id="clearExpSearchBtn" style="padding:2px 6px">${icon("x", 13)}</button>` : ""}
        </div>

        <div class="exp-card-filters">
          <select class="exp-filter-select ${expCardFilters.fase !== "all" ? "is-filtered" : ""}" data-exp-card-filter="fase" aria-label="${isStudyPage ? "Estado" : "Fase"}">
            <option value="all" ${expCardFilters.fase === "all" ? "selected" : ""}>${isStudyPage ? "Estado" : "Fase"}</option>
            ${isStudyPage ? STUDY_STATES.map((x, i) => `<option value="s${i}" ${expCardFilters.fase === `s${i}` ? "selected" : ""}>${i + 1}/${STUDY_STATES.length} · ${x.name}</option>`).join("") : PAGE_PHASES[page].map(idx => `<option value="${idx}" ${expCardFilters.fase === String(idx) ? "selected" : ""}>${PHASES[idx].num}/${PAGE_PHASES[page].length} · ${SHORT_PHASE_NAMES[idx]}</option>`).join("")}
          </select>

          <select class="exp-filter-select ${expCardFilters.cliente !== "all" ? "is-filtered" : ""}" data-exp-card-filter="cliente" aria-label="Cliente">
            <option value="all" ${expCardFilters.cliente === "all" ? "selected" : ""}>Cliente</option>
            ${uniqueClientes.map(c => `<option value="${c}" ${expCardFilters.cliente === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>

          ${canRoleSeeDestino(activeRole) ? `
          <select class="exp-filter-select ${expCardFilters.destino !== "all" ? "is-filtered" : ""}" data-exp-card-filter="destino" aria-label="Destino">
            <option value="all" ${expCardFilters.destino === "all" ? "selected" : ""}>Destino</option>
            ${uniqueDestinos.map(d => `<option value="${d}" ${expCardFilters.destino === d ? "selected" : ""}>${d}</option>`).join("")}
          </select>
          ` : ""}

          ${!isStudyPage ? `<select class="exp-filter-select ${expCardFilters.presupuesto !== "all" ? "is-filtered" : ""}" data-exp-card-filter="presupuesto" aria-label="Presupuesto estimado">
            <option value="all" ${expCardFilters.presupuesto === "all" ? "selected" : ""}>Presupuesto</option>
            <option value="low" ${expCardFilters.presupuesto === "low" ? "selected" : ""}>&lt; 200.000 €</option>
            <option value="mid" ${expCardFilters.presupuesto === "mid" ? "selected" : ""}>200.000 € - 500.000 €</option>
            <option value="high" ${expCardFilters.presupuesto === "high" ? "selected" : ""}>&gt; 500.000 €</option>
          </select>` : ""}

          <select class="exp-filter-select ${expCardFilters.entrega !== "all" ? "is-filtered" : ""}" data-exp-card-filter="entrega" aria-label="Próxima entrega">
            <option value="all" ${expCardFilters.entrega === "all" ? "selected" : ""}>Próxima entrega</option>
            <option value="overdue" ${expCardFilters.entrega === "overdue" ? "selected" : ""}>Con retraso</option>
            <option value="soon" ${expCardFilters.entrega === "soon" ? "selected" : ""}>Próxima (&lt; 7 días)</option>
            <option value="ontime" ${expCardFilters.entrega === "ontime" ? "selected" : ""}>En plazo</option>
            <option value="done" ${expCardFilters.entrega === "done" ? "selected" : ""}>Entregado</option>
          </select>

          ${hasActiveFilters ? `
            <button type="button" class="admin-quiet-button exp-clear-filters-btn" data-reset-exp-filters title="Limpiar filtros">
              ${icon("x", 12)}
            </button>
          ` : ""}
        </div>
      </div>

      <hr class="dossier-section-divider is-subtle" />

      ${mainSectionNotice}

      <!-- Rejilla principal de expedientes activos (desplegable limpio, abierto por defecto y sin caja exterior) -->
      <details class="exp-collapsible-details exp-collapsible-clean" data-exp-collapse="activos" ${expBandejaCollapseState.activos !== false ? "open" : ""}>
        <summary>
          <div class="exp-collapsible-summary-left">
            <span class="scope-dot active"></span>
            <strong>${expKpiFilter === "completados" ? `${L.Many} ${L.doneLong} (${completedItems.length})` : expKpiFilter === "cerrados" ? `${L.Many} cerrados (${closedItems.length})` : `${L.Many} ${L.active} (${activeItems.length})`}</strong>
          </div>
          <span class="exp-collapsible-toggle-text">${icon("chevronDown", 14)}</span>
        </summary>
        <div class="exp-collapsible-content">
          <div class="admin-exp-list">
            ${mainCardsHTML}
          </div>
        </div>
      </details>

      <hr class="dossier-section-divider is-subtle" style="margin: 18px 0 14px" />

      <!-- Desplegables inferiores: finalizados (solo Expedientes) y cerrados -->
      <div class="exp-bottom-collapsibles">
        ${isStudyPage ? "" : `<details class="exp-collapsible-details" data-exp-collapse="completados" ${expKpiFilter === "completados" || expBandejaCollapseState.completados ? "open" : ""}>
          <summary>
            <div class="exp-collapsible-summary-left">
              <span class="scope-dot info"></span>
              <strong>${L.Many} ${L.doneLong} (${completedItems.length})</strong>
            </div>
            <span class="exp-collapsible-toggle-text">${icon("chevronDown", 14)}</span>
          </summary>
          <div class="exp-collapsible-content">
            <div class="admin-exp-list">
              ${completedCardsHTML}
            </div>
          </div>
        </details>`}

        <details class="exp-collapsible-details" data-exp-collapse="cerrados" ${expKpiFilter === "cerrados" || expBandejaCollapseState.cerrados ? "open" : ""}>
          <summary>
            <div class="exp-collapsible-summary-left">
              <span class="scope-dot closed"></span>
              <strong>${L.Many} cerrados (${closedItems.length})</strong>
            </div>
            <span class="exp-collapsible-toggle-text">${icon("chevronDown", 14)}</span>
          </summary>
          <div class="exp-collapsible-content">
            <div class="admin-exp-list">
              ${closedCardsHTML}
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    if (!raw) {
      activeRole = "admin";
      activeSection = "expedientes";
      activeParam = null;
      return;
    }
    const [pathPart, queryPart] = raw.split("?");
    selectorSumParam = null;
    if (queryPart) {
      const qParams = new URLSearchParams(queryPart);
      selectorSumParam = qParams.get("sum");
      if (qParams.get("paso") === "oferta" && location.hash !== lastAppliedPasoHash) { lastAppliedPasoHash = location.hash; pendingSelectorStep = "oferta_cliente"; }
      const tabParam = qParams.get("tab");
      if (tabParam && location.hash !== lastAppliedTabHash) {
        lastAppliedTabHash = location.hash;
        const tabAliases = {
          overview: "deliverables",
          documentacion: "deliverables",
          deliverables: "deliverables",
          incidents: "incidents",
          registro: "incidents",
          comms: "comms",
          avisos: "comms",
          history: "history",
          historial: "history",
          passport: "passport",
          pasaporte: "passport",
          notes: "notes",
          anotaciones: "notes"
        };
        activeDossierTab = tabAliases[tabParam] || "deliverables";
      } else if (!tabParam) {
        lastAppliedTabHash = null;
      }

      const phaseParam = qParams.get("phase");
      if (phaseParam && location.hash !== lastAppliedPhaseHash) {
        lastAppliedPhaseHash = location.hash;
        activeDossierPhase = parseInt(phaseParam, 10) || 0;
      } else if (!phaseParam) {
        lastAppliedPhaseHash = null;
      }

      // Directorio filtrado desde un enlace (p. ej. celda Proveedor/Cliente de Suministros): ?dirType=proveedores&q=Nombre
      const dirQueryParam = qParams.get("q");
      if (dirQueryParam !== null && location.hash !== lastAppliedDirHash) {
        lastAppliedDirHash = location.hash;
        directorioSearchQuery = dirQueryParam;
        directorioTypeFilter = qParams.get("dirType") || "all";
      } else if (dirQueryParam === null) {
        lastAppliedDirHash = null;
      }

      if (qParams.get("openMediation")) {
        pendingOpenMediation = qParams.get("openMediation");
      }
      // sumId: se aplica una sola vez por navegación para no bloquear el selector de suministro
      const sumIdParam = qParams.get("sumId");
      if (sumIdParam && location.hash !== lastAppliedSumIdHash) {
        lastAppliedSumIdHash = location.hash;
        activeDossierSuministroId = sumIdParam;
        pendingDossierSumFocus = true;
      } else if (!sumIdParam) {
        lastAppliedSumIdHash = null;
      }
    } else {
      lastAppliedTabHash = null;
      lastAppliedPhaseHash = null;
      lastAppliedSumIdHash = null;
    }
    const [role, rawSection, param] = pathPart.split("/");
    let section = rawSection;
    if (section === "inbox") section = "avisos"; // Alias retrocompatible
    if (PLAYERS[role]) {
      activeRole = role;
      activeSection = section || PLAYERS[role].defaultNav;
      activeParam = param || null;
    } else {
      activeRole = "admin";
      activeSection = "expedientes";
      activeParam = null;
    }
  }

  /* ============================================================
     SUGERENCIAS (reunión con Flor): formulario para cliente/proveedor
     y bandeja histórica para SOFEIN. Persistencia en localStorage.
     ============================================================ */
  const SUGERENCIAS_KEY = "sofein_sugerencias_v1";
  const DEFAULT_SUGERENCIAS = [
    { id: "SUG-002", fechaIso: "2026-10-27T10:12:00", anonimo: false, rol: "proveedor", origen: "IberRail Components, S.L.", titulo: "Recordatorio de vencimiento de certificados", descripcion: "Sería útil recibir un aviso un mes antes de que caduque cualquiera de los certificados o del seguro de responsabilidad civil que tenemos subidos en el perfil, para renovarlos a tiempo y no bloquear ninguna cotización.", adjuntos: [], leida: true },
    { id: "SUG-001", fechaIso: "2026-10-21T17:40:00", anonimo: true, rol: "anonimo", origen: "Anónimo", titulo: "Comparativa descargable", descripcion: "Poder descargar la tabla comparativa de proveedores en Excel para compartirla internamente con dirección de obra antes de elegir.", adjuntos: [{ fileName: "ejemplo-comparativa.xlsx" }], leida: true }
  ];
  let SUGERENCIAS = (() => {
    try {
      const raw = localStorage.getItem(SUGERENCIAS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) ? parsed : DEFAULT_SUGERENCIAS.map(x => ({ ...x }));
    } catch (e) { return DEFAULT_SUGERENCIAS.map(x => ({ ...x })); }
  })();
  const saveSugerencias = () => {
    try { localStorage.setItem(SUGERENCIAS_KEY, JSON.stringify(SUGERENCIAS.map(x => ({ ...x, adjuntos: (x.adjuntos || []).map(a => ({ fileName: a.fileName })) })))); } catch (e) { /* sin almacenamiento */ }
  };
  const sugTableState = { sortCol: "fecha", sortDir: "desc", q: "", tipo: "" };
  const SUG_TIPO_LABEL = { cliente: "Cliente", proveedor: "Proveedor", anonimo: "Anónimo" };
  const getUnreadSugerencias = () => SUGERENCIAS.filter(x => !x.leida).length;
  const formatSugDate = iso => {
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }) + ", " + d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
  };
  // Texto recortado a las primeras palabras; el texto completo aparece en una nota al pasar el ratón
  const renderTruncHover = (text, words = 8) => {
    const all = String(text || "").trim();
    const parts = all.split(/\s+/);
    if (parts.length <= words) return escHTML(all) || "—";
    return `<span class="sug-trunc" tabindex="0">${escHTML(parts.slice(0, words).join(" "))}…<span class="sug-trunc-full" role="tooltip">${escHTML(all)}</span></span>`;
  };

  function getSugerenciasRows() {
    const q = sugTableState.q.trim().toLowerCase();
    const rows = SUGERENCIAS.filter(x =>
      (!sugTableState.tipo || x.rol === sugTableState.tipo) &&
      (!q || [x.origen, x.titulo, x.descripcion].some(v => String(v || "").toLowerCase().includes(q)))
    );
    const key = {
      fecha: x => x.fechaIso || "",
      origen: x => x.origen || "",
      tipo: x => SUG_TIPO_LABEL[x.rol] || "",
      titulo: x => x.titulo || "",
      descripcion: x => x.descripcion || "",
      adjuntos: x => String((x.adjuntos || []).length).padStart(3, "0")
    }[sugTableState.sortCol] || (x => x.fechaIso || "");
    rows.sort((a, b) => key(a).localeCompare(key(b), "es") * (sugTableState.sortDir === "asc" ? 1 : -1));
    return rows;
  }

  function renderSugerenciasView(role) {
    if (role !== "admin") {
      const player = PLAYERS[role];
      return `
        <div class="admin-view-head">
          <div>
            <h1>Sugerencias</h1>
            <p>Cuéntanos qué mejorarías de la plataforma. Puedes enviarla con tu perfil o de forma anónima.</p>
          </div>
        </div>
        <form class="b2b-profile-card sug-form" id="sugerenciaForm" novalidate>
          <div class="b2b-profile-card-body sug-form-body">
            <label class="create-exp-label">
              Título de la sugerencia
              <input class="create-exp-input" name="titulo" maxlength="140" required placeholder="Ej: Aviso antes de que caduque un certificado" />
            </label>
            <label class="create-exp-label">
              <span>Descripción ${renderVisibilityHint("SOFEIN")}</span>
              <textarea class="create-exp-input" name="descripcion" rows="5" required placeholder="Describe la mejora que propones y por qué te ayudaría" style="height:auto;padding:10px 12px;resize:vertical"></textarea>
            </label>
            ${renderCreateAttachHTML("sugerencia", false)}
            <fieldset class="sug-sender">
              <legend>Enviar como</legend>
              <label><input type="radio" name="envio" value="perfil" checked /> ${escHTML(player.entity)} <small>(mi perfil)</small></label>
              <label><input type="radio" name="envio" value="anonimo" /> Anónimo <small>(SOFEIN no verá quién la envía)</small></label>
            </fieldset>
            <div class="sug-form-foot">
              <small>¿Prefieres hablarlo directamente? Escríbenos a <a href="mailto:info@sofein.digital">info@sofein.digital</a>.</small>
              <button class="admin-primary-button" type="submit">${icon("mail", 14)} Enviar sugerencia</button>
            </div>
          </div>
        </form>
      `;
    }

    // SOFEIN: bandeja con todas las sugerencias recibidas
    SUGERENCIAS.forEach(x => { x.leida = true; });
    saveSugerencias();
    const rows = getSugerenciasRows();
    const th = (col, label) => {
      const active = sugTableState.sortCol === col;
      return `<th><button type="button" class="sug-sort${active ? " is-active" : ""}" data-sug-sort="${col}">${label} ${icon(active ? (sugTableState.sortDir === "asc" ? "arrowUp" : "arrowDown") : "arrowsSort", 11)}</button></th>`;
    };
    return `
      <div class="admin-view-head">
        <div>
          <h1>Sugerencias</h1>
          <p>Sugerencias recibidas de clientes y proveedores.</p>
        </div>
        <button class="admin-quiet-button" type="button" id="sugExportBtn">${icon("download", 14)} Exportar a Excel</button>
      </div>
      <div class="sug-toolbar">
        <div class="sug-search">
          ${icon("search", 14)}
          <input type="search" id="sugSearch" placeholder="Buscar por origen, título o descripción…" value="${escHTML(sugTableState.q)}" autocomplete="off" />
        </div>
        <select id="sugTipoFilter" class="create-exp-select" aria-label="Filtrar por tipo de usuario">
          <option value="">Todos los tipos</option>
          ${Object.entries(SUG_TIPO_LABEL).map(([k, v]) => `<option value="${k}" ${sugTableState.tipo === k ? "selected" : ""}>${v}</option>`).join("")}
        </select>
        <span class="sug-count">${rows.length} de ${SUGERENCIAS.length}</span>
      </div>
      <div class="b2b-dir-table-wrap sug-table-wrap">
        <table class="b2b-dir-table sug-table">
          <thead>
            <tr>
              ${th("fecha", "Fecha de envío")}
              ${th("origen", "Origen")}
              ${th("tipo", "Tipo de usuario")}
              ${th("titulo", "Título")}
              ${th("descripcion", "Descripción")}
              ${th("adjuntos", "Adjuntos")}
            </tr>
          </thead>
          <tbody>
            ${rows.length ? rows.map(x => `
              <tr>
                <td style="white-space:nowrap">${formatSugDate(x.fechaIso)}</td>
                <td>${escHTML(x.origen)}</td>
                <td><span class="dossier-chip" style="font-size:0.7rem">${SUG_TIPO_LABEL[x.rol] || "—"}</span></td>
                <td><strong style="color:var(--entity-text)">${renderTruncHover(x.titulo, 6)}</strong></td>
                <td>${renderTruncHover(x.descripcion, 10)}</td>
                <td>${(x.adjuntos || []).length ? (x.adjuntos || []).map(a => `<button type="button" class="sug-attach" data-sug-file="${escHTML(a.fileName)}"${a.fileUrl ? ` data-sug-url="${escHTML(a.fileUrl)}"` : ""}>${icon("file", 11)} ${escHTML(a.fileName)}</button>`).join("") : "—"}</td>
              </tr>`).join("") : `
              <tr><td colspan="6" style="padding:24px;text-align:center;color:var(--entity-muted)">${SUGERENCIAS.length ? "Ninguna sugerencia coincide con la búsqueda." : "Todavía no se ha recibido ninguna sugerencia."}</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  function openSugerenciaSentModal() {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="sugSentBackdrop">
        <div class="procurement-modal" style="width:min(420px,100%)" role="dialog" aria-modal="true" aria-labelledby="sugSentTitle">
          <div class="procurement-modal-body" style="text-align:center;gap:12px;padding:28px 24px 8px">
            <span class="sug-sent-icon">${icon("check", 22)}</span>
            <h3 id="sugSentTitle" style="margin:0">Sugerencia enviada</h3>
            <p style="margin:0;color:var(--entity-muted);font-size:0.86rem">Su sugerencia ha sido enviada correctamente, gracias.</p>
          </div>
          <div class="procurement-modal-footer" style="justify-content:center">
            <button class="admin-primary-button" type="button" id="sugSentClose">Aceptar</button>
          </div>
        </div>
      </div>
    `;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("sugSentClose")?.addEventListener("click", close);
    document.getElementById("sugSentBackdrop")?.addEventListener("click", e => { if (e.target.id === "sugSentBackdrop") close(); });
  }

  function exportSugerenciasCsv() {
    const rows = getSugerenciasRows();
    if (!rows.length) { showToast("No hay sugerencias visibles para exportar"); return; }
    const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [["Fecha de envío", "Origen", "Tipo de usuario", "Título", "Descripción", "Adjuntos"].map(esc).join(";")];
    rows.forEach(x => lines.push([formatSugDate(x.fechaIso), x.origen, SUG_TIPO_LABEL[x.rol] || "", x.titulo, x.descripcion, (x.adjuntos || []).map(a => a.fileName).join(", ")].map(esc).join(";")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sugerencias-sofein.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bindSugerenciasEvents() {
    const form = document.getElementById("sugerenciaForm");
    form?.addEventListener("submit", e => {
      e.preventDefault();
      const titulo = form.elements.titulo.value.trim();
      const descripcion = form.elements.descripcion.value.trim();
      if (!titulo || !descripcion) {
        showToast("Indica el título y la descripción de la sugerencia");
        (titulo ? form.elements.descripcion : form.elements.titulo).focus();
        return;
      }
      const anonimo = form.elements.envio.value === "anonimo";
      const adjuntos = readCreateAttachments(form.querySelector(".create-attach")).map(a => ({ fileName: a.fileName, fileUrl: a.fileUrl }));
      const nextNum = SUGERENCIAS.reduce((m, x) => Math.max(m, parseInt(String(x.id).replace(/\D/g, ""), 10) || 0), 0) + 1;
      SUGERENCIAS.unshift({
        id: `SUG-${String(nextNum).padStart(3, "0")}`,
        fechaIso: new Date().toISOString(),
        anonimo,
        rol: anonimo ? "anonimo" : activeRole,
        origen: anonimo ? "Anónimo" : PLAYERS[activeRole].entity,
        titulo,
        descripcion,
        adjuntos,
        leida: false
      });
      saveSugerencias();
      form.reset();
      form.querySelectorAll(".create-attach-row").forEach(r => r.remove());
      openSugerenciaSentModal();
    });

    document.querySelectorAll("[data-sug-sort]").forEach(btn => btn.addEventListener("click", () => {
      const col = btn.dataset.sugSort;
      if (sugTableState.sortCol === col) sugTableState.sortDir = sugTableState.sortDir === "asc" ? "desc" : "asc";
      else { sugTableState.sortCol = col; sugTableState.sortDir = col === "fecha" ? "desc" : "asc"; }
      renderApp();
    }));
    const search = document.getElementById("sugSearch");
    search?.addEventListener("input", () => {
      sugTableState.q = search.value;
      const pos = search.selectionStart;
      renderApp();
      const again = document.getElementById("sugSearch");
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (err) { /* type=search */ } }
    });
    document.getElementById("sugTipoFilter")?.addEventListener("change", e => { sugTableState.tipo = e.target.value; renderApp(); });
    document.getElementById("sugExportBtn")?.addEventListener("click", exportSugerenciasCsv);
    document.querySelectorAll("[data-sug-file]").forEach(btn => btn.addEventListener("click", () => {
      if (btn.dataset.sugUrl) window.open(btn.dataset.sugUrl, "_blank", "noopener");
      else showToast(`Adjunto de ejemplo: ${btn.dataset.sugFile}`);
    }));
  }

  /* ---------- Componente: Barra Lateral (Sidebar) ---------- */
  function renderSidebar() {
    const player = PLAYERS[activeRole];
    const isNavActive = item => item.navKey
      ? activeSection === item.id && directorioTypeFilter === item.navKey
      : activeSection === item.id && !(item.id === "directorio" && directorioTypeFilter !== "all");
    const navItems = player.nav.map(item => `
      <a class="admin-nav-link ${isNavActive(item) ? "is-active" : ""} ${item.id === "avisos" ? "is-avisos-link" : ""}" data-go="#${activeRole}/${item.go || item.id}">
        ${icon(item.icon, 18)}
        <span>${item.label}</span>
        ${getRolePendingCount(activeRole, item.id) ? `<b>${getRolePendingCount(activeRole, item.id)}</b>` : (item.badge ? `<b style="background:rgba(0,135,81,0.2);color:#86efac;font-size:0.6rem;padding:0 6px">${item.badge}</b>` : "")}
      </a>
    `).join("");

    return `
      <aside class="admin-sidebar" id="appSidebar">
        <a class="admin-logo" href="index.html" aria-label="Volver a página principal">
          <span><img src="assets/sofein-logo.svg" alt="SOFEIN" /></span>
          <small>Procurement</small>
        </a>
        <nav>${navItems}</nav>
        <div class="admin-sidebar-foot">
          ${activeRole !== "destinatario" ? `
            <a class="admin-nav-link admin-nav-suggest ${activeSection === "sugerencias" ? "is-active" : ""}" data-go="#${activeRole}/sugerencias">
              ${icon("bulb", 18)}
              <span>Sugerencias</span>
              ${activeRole === "admin" && getUnreadSugerencias() ? `<b>${getUnreadSugerencias()}</b>` : ""}
            </a>
          ` : ""}
          <div class="admin-admin-user has-profile-link${((activeRole === "admin" && ADMIN_HUB_SECTIONS.includes(activeSection)) || ((activeRole === "cliente" || activeRole === "proveedor") && activeSection === "perfil")) ? " is-active" : ""}" data-go="#${activeRole === "admin" ? "admin/administracion" : activeRole + "/perfil"}" style="cursor:pointer" title="${activeRole === "admin" ? (SHOW_ADMIN_HUB ? "Administración de la plataforma" : "Mi cuenta") : "Ver perfil corporativo"}">
            <span>${player.avatar}</span>
            <div style="min-width:0;flex:1">
              <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${player.entity}</strong>
              <small>${player.label}</small>
            </div>
            <span class="profile-link-chevron" style="margin-left:auto;flex-shrink:0;color:var(--entity-faint);display:grid;place-items:center">${icon("chevronRight", 14)}</span>
          </div>
        </div>
      </aside>
    `;
  }

  /* ---------- Componente: Popover Flotante de Notificaciones Bell ---------- */
  function getNoticeEffectiveLink(n, role = activeRole) {
    if (n.enlace) {
      return n.enlace.replace(/^#(admin|cliente|proveedor|destinatario)\//, `#${role}/`);
    }
    if (n.expId) {
      return `#${role}/expedientes/${n.expId}?tab=deliverables${n.sumId ? `&sumId=${n.sumId}` : ""}`;
    }
    return `#${role}/avisos`;
  }

  function renderTopbarNotifPopoverHTML() {
    const roleNotices = NOTICES.filter(n => canRoleSeeNotice(n, activeRole));
    const unreadNotices = roleNotices.filter(n => !completedNotices.has(n.id));
    const displayNotices = topbarNotifFilter === "pending" ? unreadNotices : roleNotices;
    const player = PLAYERS[activeRole] || { shortLabel: activeRole };

    return `
      <div class="notif-popover-head">
        <div class="notif-popover-title">
          <strong>Avisos & Notificaciones</strong>
          ${unreadNotices.length > 0 ? `<span class="notif-unread-chip">${unreadNotices.length} pendientes</span>` : `<span class="notif-all-read-chip">${icon("check", 11)} Al día</span>`}
        </div>
        ${unreadNotices.length > 0 ? `
          <button type="button" class="notif-mark-all-btn" id="notifMarkAllReadBtn" title="Marcar todos los avisos como completados">
            ${icon("check", 12)} Marcar leídos
          </button>
        ` : ""}
      </div>

      <div class="notif-filter-tabs">
        <button type="button" class="notif-tab-btn ${topbarNotifFilter === "pending" ? "is-active" : ""}" data-topbar-notif-filter="pending">
          Pendientes (${unreadNotices.length})
        </button>
        <button type="button" class="notif-tab-btn ${topbarNotifFilter === "all" ? "is-active" : ""}" data-topbar-notif-filter="all">
          Todos (${roleNotices.length})
        </button>
      </div>

      <div class="notif-popover-list">
        ${displayNotices.length === 0 ? `
          <div class="notif-empty-state">
            <span class="notif-empty-icon">${icon("check", 22)}</span>
            <strong>Estás al día</strong>
            <p>${topbarNotifFilter === "pending" ? `No tienes avisos pendientes de acción en ${player.shortLabel}.` : "No hay avisos registrados para este perfil."}</p>
          </div>
        ` : displayNotices.slice(0, 8).map(n => {
          const isDone = completedNotices.has(n.id);
          const tone = getCategoryToneInfo(n.categoria);
          const link = getNoticeEffectiveLink(n, activeRole);
          const sumLabel = n.sumId ? (n.suministro || n.sumId) : (n.suministro && n.suministro !== "General del Expediente" ? n.suministro : null);

          return `
            <article class="notif-popover-item ${isDone ? "is-completed" : "is-unread"}" data-notif-id="${n.id}">
              <div class="notif-item-header">
                <span class="notif-cat-tag" style="color:${tone.color};background:${tone.bg};border:1px solid ${tone.border}">
                  ${icon(tone.iconName, 11)} ${escHTML(n.categoria || "Aviso")}
                </span>
                ${n.expId ? `
                  <span class="notif-scope-tag" title="${escHTML(n.expId)}${sumLabel ? ` · ${escHTML(sumLabel)}` : ""}">
                    ${n.expId}${n.sumId ? ` · ${n.sumId}` : ""}
                  </span>
                ` : ""}
                <time class="notif-item-time">${n.fecha || "Reciente"}</time>
              </div>

              <div class="notif-item-content" data-go="${link}" data-mark-notif-on-click="${n.id}" style="cursor:pointer" title="Ir a ${escHTML(n.accion || 'este aviso')}">
                <strong class="notif-item-title">${escHTML(n.titulo)}</strong>
                ${n.descripcion ? `<p class="notif-item-desc">${escHTML(n.descripcion)}</p>` : ""}
              </div>

              <div class="notif-item-footer">
                <button class="notif-action-link" type="button" data-go="${link}" data-mark-notif-on-click="${n.id}">
                  ${escHTML(n.accion || "Ver detalle")} ${icon("arrow", 11)}
                </button>
                <button class="notif-toggle-btn ${isDone ? "is-done" : ""}" type="button" data-topbar-toggle-notice="${n.id}" title="${isDone ? "Reabrir aviso" : "Marcar como completado"}">
                  ${icon(isDone ? "refresh" : "check", 12)}
                  <span>${isDone ? "Reabrir" : "Completar"}</span>
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <div class="notif-popover-foot">
        <button type="button" class="notif-view-all-link" data-go="#${activeRole}/avisos">
          <span>Ver bandeja central de avisos</span>
          ${icon("arrow", 13)}
        </button>
      </div>
    `;
  }

  /* ---------- Barra de ubicación (reunión con Flor): precisa en todas las pantallas y fija al hacer scroll ----------
     Cada tramo es un enlace: «go» navega a otra ruta y «jump» baja al bloque de la propia pantalla. */
  function getCrumbTrail(player, sectionName) {
    const trail = [{ label: player.label }];
    const sectionHref = `#${activeRole}/${activeSection}`;
    if (activeRole === "admin" && SHOW_ADMIN_HUB && ADMIN_HUB_SECTIONS.includes(activeSection) && activeSection !== "administracion") {
      trail.push({ label: "Administración", go: "#admin/administracion" });
    }

    // Ficha del expediente: expediente / suministro / fase / pestaña
    if ((activeSection === "expedientes" || activeSection === "estudios") && activeParam) {
      const exp = getActiveExpediente(activeParam);
      trail.push({ label: sectionName, go: sectionHref });
      if (!exp) { trail.push({ label: activeParam }); return trail; }
      trail.push({ label: activeSection === "expedientes" ? xpCode(exp, activeXpNum) : exp.id, title: getExpVisualMeta(exp).tituloGenerico, jump: "dossierAnchorExp", code: true });
      const sum = activeDossierSuministroId ? SUMINISTROS.find(x => x.id === activeDossierSuministroId && x.expId === exp.id) : null;
      if (sum) trail.push({ label: `${sum.id} · ${sum.tipo}`, jump: "dossierAnchorSums" });
      const phase = PHASES[activeDossierPhase];
      if (phase) trail.push({ label: `${phase.num}. ${phaseNameFor(exp, activeDossierPhase)}`, jump: "dossierAnchorPhases" });
      const tabLabel = ({ deliverables: "Documentación", incidents: "Registro de incidencias y cambios", comms: "Avisos", notes: "Anotaciones", passport: "Certificado SOFEIN", history: "Historial" })[activeDossierTab];
      if (tabLabel) trail.push({ label: tabLabel, jump: "dossierAnchorTabs" });
      return trail;
    }

    // Selector / cotización: expedientes / expediente / selector / suministro / paso
    if (activeSection === "selector") {
      const exp = getActiveExpediente(activeParam || "SFN-2026-K9M2");
      // El selector es la fase 2 del Estudio (el proveedor llega desde Cotizaciones)
      const selSec = activeRole === "proveedor" ? "cotizaciones" : "estudios";
      trail.push({ label: (player.nav.find(n => n.id === selSec) || {}).label || "Estudios", go: `#${activeRole}/${selSec}` });
      if (exp) {
        trail.push({ label: exp.id, title: getExpVisualMeta(exp).tituloGenerico, go: activeRole === "proveedor" ? `#proveedor/cotizaciones` : `#${activeRole}/estudios/${exp.id}`, code: true });
        trail.push({ label: sectionName });
        const sum = getSelectorSuministro(exp);
        if (sum) trail.push({ label: `${sum.id} · ${sum.tipo}` });
        if (activeRole !== "proveedor") {
          const m = ensureSuministroMatching(exp, sum);
          const stepId = selectorViewStep || (m.faseSelector === "adjudicado" ? null : m.faseSelector);
          const step = getSelectorSteps(exp).find(s => s.id === stepId);
          trail.push({ label: step ? step.title : "Selección completada" });
        }
      }
      return trail;
    }

    // Directorio filtrado por tipo y búsqueda
    if (activeSection === "directorio") {
      const sub = { proveedores: "Proveedores", clientes: "Clientes" }[directorioTypeFilter];
      trail.push({ label: sectionName, go: sub || directorioSearchQuery ? sectionHref : null });
      if (sub) trail.push({ label: sub });
      if (directorioSearchQuery) trail.push({ label: `«${directorioSearchQuery}»` });
      return trail;
    }

    trail.push({ label: sectionName, go: activeParam ? sectionHref : null });
    if (activeParam) trail.push({ label: activeParam, code: true });
    return trail;
  }

  function renderCrumbsHTML(player, sectionName) {
    const trail = getCrumbTrail(player, sectionName);
    return trail.map((c, idx) => {
      const last = idx === trail.length - 1;
      const cls = `admin-crumb${last ? " is-current" : ""}${idx === 0 ? " is-root" : ""}${c.code ? " is-code" : ""}`;
      const title = c.title ? ` title="${escHTML(c.title)}"` : "";
      const label = escHTML(c.label);
      const body = c.jump && !last ? `<button type="button" class="${cls}" data-sticky-jump="${c.jump}"${title}>${label}</button>`
        : c.jump ? `<button type="button" class="${cls}" data-sticky-jump="${c.jump}" aria-current="location"${title}>${label}</button>`
        : c.go && !last ? `<a class="${cls}" href="${c.go}" data-go="${c.go}"${title}>${label}</a>`
        : `<span class="${cls}"${last ? ' aria-current="location"' : ""}${title}>${label}</span>`;
      return (idx ? `<i aria-hidden="true">/</i>` : "") + body;
    }).join("");
  }

  /* ---------- Componente: Topbar Interna con Switcher Sutil ---------- */
  function renderTopbar() {
    const player = PLAYERS[activeRole];
    const roleNotices = NOTICES.filter(n => canRoleSeeNotice(n, activeRole));
    const unreadCount = roleNotices.filter(n => !completedNotices.has(n.id)).length;
    const sectionName = activeSection === "nuevo" ? (activeRole === "admin" ? "Nuevo estudio" : "Solicitar estudio") : activeSection === "perfil" ? "Perfil corporativo"
      : activeSection === "sugerencias" ? "Sugerencias"
      : activeSection === "directorio" ? "Directorio"
      : activeSection === "selector" ? (activeRole === "proveedor" ? "Cotización" : isConvencional(getActiveExpediente(activeParam)) ? "Cotización" : "Selector de Proveedores")
      : (activeRole === "admin" && !SHOW_ADMIN_HUB && ADMIN_HUB_SECTIONS.includes(activeSection)) ? "Mi cuenta"
      : ((activeRole === "admin" && ADMIN_HUB_LABELS[activeSection]) || ((player.nav.find(n => n.id === activeSection) || {}).label || activeSection));
    const currentTheme = document.documentElement.dataset.theme || "dark";

    return `
      <header class="admin-topbar">
        <button class="admin-menu" id="menuToggleBtn" type="button" aria-label="Abrir menú">${icon("menu", 20)}</button>
        <nav class="admin-crumbs" id="adminCrumbs" aria-label="Ubicación">
          ${renderCrumbsHTML(player, sectionName)}
        </nav>

        <div class="admin-topbar-actions">
          <!-- Switcher Sutil de Rol (Discreto) -->
          <div class="role-switcher-wrap" id="roleSwitcherWrap">
            <button class="role-switcher-btn" id="roleDropdownBtn" type="button" aria-expanded="false" title="Cambiar actor de la plataforma">
              <span class="role-dot ${activeRole}"></span>
              <span class="role-trigger-label">${player.shortLabel}</span>
              ${icon("chevronDown", 13)}
            </button>
            <div class="role-switcher-popover" id="roleDropdownMenu" hidden>
              <div class="role-popover-title">CAMBIAR ACTOR B2B</div>
              <button class="role-popover-item ${activeRole === "admin" ? "is-active" : ""}" type="button" data-switch-role="admin">
                <span class="role-badge-dot admin"></span>
                <div>
                  <strong>SOFEIN Admin</strong>
                  <small>Administración central y mediación</small>
                </div>
                ${activeRole === "admin" ? icon("check", 14) : ""}
              </button>
              <button class="role-popover-item ${activeRole === "cliente" ? "is-active" : ""}" type="button" data-switch-role="cliente">
                <span class="role-badge-dot cliente"></span>
                <div>
                  <strong>Cliente</strong>
                  <small>Infraestructuras del Norte</small>
                </div>
                ${activeRole === "cliente" ? icon("check", 14) : ""}
              </button>
              <button class="role-popover-item ${activeRole === "proveedor" ? "is-active" : ""}" type="button" data-switch-role="proveedor">
                <span class="role-badge-dot proveedor"></span>
                <div>
                  <strong>Proveedor</strong>
                  <small>IberRail Components</small>
                </div>
                ${activeRole === "proveedor" ? icon("check", 14) : ""}
              </button>
              <!-- Vista Destinatario Final (Auditor) temporalmente oculta según solicitud de usuario -->
              <!--
              <button class="role-popover-item ${activeRole === "destinatario" ? "is-active" : ""}" type="button" data-switch-role="destinatario">
                <span class="role-badge-dot destinatario"></span>
                <div>
                  <strong>Destinatario Final (Auditor)</strong>
                  <small>Volkswagen Navarra / ADIF</small>
                </div>
                ${activeRole === "destinatario" ? icon("check", 14) : ""}
              </button>
              -->
            </div>
          </div>

          <!-- Selector de Modo Claro / Oscuro -->
          <button class="topbar-icon-btn" id="themeToggleBtn" type="button" aria-label="Cambiar tema" title="${currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}">
            ${icon(currentTheme === "dark" ? "sun" : "moon", 16)}
          </button>

          <!-- Notificaciones Bell Flotante -->
          <div class="notif-dropdown-wrap" id="notifDropdownWrap">
            <button class="topbar-icon-btn notif-bell-btn ${unreadCount > 0 ? "has-unread" : ""}" id="notifDropdownBtn" type="button" aria-expanded="false" aria-label="Notificaciones" title="${unreadCount > 0 ? `${unreadCount} ${unreadCount === 1 ? 'aviso pendiente' : 'avisos pendientes'}` : 'Sin avisos pendientes'}">
              ${icon("bell", 16)}
              ${unreadCount > 0 ? `<span class="bell-count-badge">${unreadCount > 9 ? "9+" : unreadCount}</span>` : ""}
            </button>
            <div class="notif-dropdown-popover" id="notifDropdownMenu" hidden>
              ${renderTopbarNotifPopoverHTML()}
            </div>
          </div>
        </div>
      </header>
    `;
  }

  /* ============================================================
     CONSTRUCTOR DE EXPEDIENTES (PANTALLA 1 - APUNTES 05 Y 06)
     ============================================================ */
  // Bloque de adjuntos del constructor: cada adjunto lleva su nombre y, si crea SOFEIN, quién lo ve
  function renderCreateAttachHTML(scope, isRoleAdmin) {
    const title = scope === "general" ? "Adjuntos adicionales" : (scope === "registro" || scope === "sugerencia" || scope === "anotacion") ? "Adjuntos" : "Adjuntos del suministro";
    return `
      <div class="create-attach" data-attach-scope="${scope}" data-attach-vis="${isRoleAdmin ? "1" : "0"}">
        <div class="create-attach-head">
          <span class="create-attach-title">${title}</span>
          <input type="file" class="create-attach-input" style="display:none" accept=".pdf,.dwg,.xlsx,.docx,.jpg,.png" multiple />
          <button type="button" class="slot-upload-btn create-attach-add">${icon("upload", 13)} Añadir adjunto</button>
        </div>
        <div class="create-attach-list"></div>
        ${!isRoleAdmin && scope !== "sugerencia" && scope !== "anotacion" ? `<p class="create-attach-hint">SOFEIN decidirá quién puede ver cada adjunto al validar la solicitud.</p>` : ""}
      </div>
    `;
  }

  // Archivo real de cada fila de adjunto (no cabe en el DOM)
  const stagedAttachFiles = new WeakMap();

  // file: File nuevo, o un adjunto ya guardado { name, file, fileUrl, visibleTo } al editar
  function addCreateAttachRow(box, file, existing = null) {
    const list = box.querySelector(".create-attach-list");
    if (!list) return false;
    const withVis = box.dataset.attachVis === "1";
    const uid = `att${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const fileName = existing ? existing.file : file.name;
    const baseName = existing ? existing.name : file.name.replace(/\.[^.]+$/, "");
    const visRoles = existing && Array.isArray(existing.visibleTo) ? existing.visibleTo : ["admin", "cliente", "proveedor"];
    const row = document.createElement("div");
    row.className = "create-attach-row";
    row.innerHTML = `
      <span class="create-attach-file" title="${escHTML(fileName)}">${icon("file", 13)} <span>${escHTML(fileName)}</span></span>
      <input class="create-exp-input create-attach-name" value="${escHTML(baseName)}" placeholder="Nombre del documento" aria-label="Nombre del documento" required />
      ${withVis ? `
        <div class="create-attach-vis" title="¿Quién puede ver este adjunto?">
          <span class="create-attach-vis-fixed">${icon("eye", 12)} SOFEIN</span>
          <label><input type="checkbox" name="${uid}_cliente" value="cliente" ${visRoles.includes("cliente") ? "checked" : ""} /> Cliente</label>
          <label><input type="checkbox" name="${uid}_proveedor" value="proveedor" ${visRoles.includes("proveedor") ? "checked" : ""} /> Proveedor</label>
        </div>
      ` : ""}
      <button type="button" class="suministro-remove-btn create-attach-remove" title="Quitar adjunto">${icon("x", 12)}</button>
    `;
    stagedAttachFiles.set(row, { file: existing ? null : file, fileName, fileUrl: existing ? existing.fileUrl || null : null });
    row.querySelector(".create-attach-remove").addEventListener("click", () => row.remove());
    list.appendChild(row);
    return true;
  }

  function bindCreateAttachments(root = document) {
    root.querySelectorAll(".create-attach").forEach(box => {
      if (box.dataset.bound) return;
      box.dataset.bound = "1";
      const input = box.querySelector(".create-attach-input");
      box.querySelector(".create-attach-add")?.addEventListener("click", () => input?.click());
      input?.addEventListener("change", e => {
        Array.from(e.target.files || []).forEach(f => addCreateAttachRow(box, f));
        input.value = "";
      });
    });
  }

  // Lee los adjuntos de un bloque: [{ fileName, fileUrl, nombre, visibleTo|null }]
  // (fileUrl: el ya guardado o un object URL del archivo nuevo)
  function readCreateAttachments(box) {
    if (!box) return [];
    const withVis = box.dataset.attachVis === "1";
    return Array.from(box.querySelectorAll(".create-attach-row")).map(row => {
      const staged = stagedAttachFiles.get(row);
      if (!staged) return null;
      const nombre = row.querySelector(".create-attach-name")?.value.trim() || staged.fileName;
      const visibleTo = withVis
        ? ["admin", ...Array.from(row.querySelectorAll(".create-attach-vis input:checked")).map(i => i.value)]
        : null;
      const fileUrl = staged.fileUrl || (staged.file ? URL.createObjectURL(staged.file) : null);
      return { fileName: staged.fileName, fileUrl, nombre, visibleTo };
    }).filter(Boolean);
  }

  let createDirectMode = false; // Expediente desde cero (A2/B2): pide proveedor, precio y entrega acordados
  // Fecha solicitada por defecto: dentro de 60 días (antes era una fecha fija que ya había pasado)
  function getDefaultFechaSolicitada() {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  // Campo «+ Nuevo…» que aparece bajo el desplegable de subtipo o de detalle
  function renderNuevoValorHTML(kind, label) {
    return `
      <div class="create-nuevo" data-nuevo="${kind}" hidden>
        <input class="create-exp-input" maxlength="60" placeholder="${label}" aria-label="${label}" disabled required />
        <button type="button" class="admin-primary-button" data-nuevo-add>Añadir</button>
        <button type="button" class="suministro-remove-btn" data-nuevo-cancel aria-label="Cancelar">${icon("x", 12)}</button>
        <small>${activeRole === "admin" ? "Se guarda en el catálogo de Productos." : "SOFEIN lo añadirá al catálogo al validar tu solicitud."}</small>
      </div>`;
  }

  function renderCreateSuministroRowHTML(idx, isRoleAdmin, defaultDate, removable) {
    const directo = createDirectMode && isRoleAdmin;
    const tipo = uniqueTexts(getActiveProductos().map(prodTipo)).find(t => !sameText(t, "Otros")) || "Otros";
    const unidad = getUnidadInfo(tipo);
    return `
      <div class="suministro-item" data-suministro-index="${idx}">
        <div class="suministro-item-top">
          <button type="button" class="suministro-toggle" data-toggle-lote aria-expanded="true" aria-controls="loteBody${idx}" title="Contraer o expandir el lote">
            ${icon("chevronDown", 15)}
            <span class="suministro-item-title">Lote de Suministro <span class="suministro-item-num">${idx}</span></span>
            <span class="suministro-item-resumen"></span>
          </button>
          ${removable ? `<button type="button" class="suministro-remove-btn" data-remove-suministro>${icon("x", 12)} <span>Eliminar lote</span></button>` : ""}
        </div>
        <div class="suministro-item-body" id="loteBody${idx}">
        <div class="create-exp-grid-3 is-even">
          <label class="create-exp-label">
            Tipo de suministro (grupo)
            <select name="suministro_material_${idx}" class="create-exp-select" required data-sum-tipo>
              ${renderProductoOptions()}
            </select>
          </label>
          <div class="create-exp-field">
            <label class="create-exp-label">
              Subtipo (subgrupo)
              <select name="suministro_subtipo_${idx}" class="create-exp-select" data-sum-subtipo>
                ${renderSubtipoOptions(tipo)}
              </select>
            </label>
            <small class="create-especial-hint" hidden>Descríbelo en las especificaciones.</small>
            ${renderNuevoValorHTML("subtipo", "Nombre del nuevo subtipo")}
          </div>
          <div class="create-exp-field">
            <label class="create-exp-label">
              Detalle
              <select name="suministro_detalle_${idx}" class="create-exp-select" data-sum-detalle disabled>
                ${renderDetalleOptions(tipo, "")}
              </select>
            </label>
            ${renderNuevoValorHTML("detalle", "Nombre del nuevo detalle")}
          </div>
        </div>
        <div class="create-exp-grid-3 is-even">
          <label class="create-exp-label">
            <span data-unidad-label>${unidad.label}</span>
            <input name="suministro_unidades_${idx}" class="create-exp-input" required placeholder="Ej: ${unidad.ejemplo}" data-unidad-tipo="${escHTML(tipo)}" />
          </label>
          <label class="create-exp-label">
            ${directo ? "Fecha de entrega acordada" : `<span class="create-exp-label-row">Fecha solicitada por el cliente <button type="button" class="create-exp-hint" data-tip="Es la fecha en la que el cliente pide la mercancía en destino. La fecha real de entrega se acuerda después con el proveedor." aria-label="Qué es la fecha solicitada">ⓘ</button></span>`}
            <input type="date" name="suministro_fecha_${idx}" class="create-exp-input suministro-fecha-input" value="${defaultDate}" />
          </label>
          ${directo ? `
          <label class="create-exp-label">
            Precio del pedido
            <input name="suministro_presupuesto_${idx}" class="create-exp-input" required placeholder="Ej: 120.000 €" />
          </label>
          <label class="create-exp-label">
            Proveedor adjudicado
            <select name="suministro_proveedor_${idx}" class="create-exp-select" required data-sum-proveedor>
              <option value="">Elige el proveedor…</option>
              ${DIRECTORIO_PROVEEDORES.map(pv => `<option value="${escHTML(pv.nombre)}">${escHTML(pv.nombre)}</option>`).join("")}
            </select>
          </label>
          <label class="create-exp-label">
            <span>Coste del proveedor <small class="create-exp-visibility">${icon("lock", 11)} Solo convencional · lo ve SOFEIN y el proveedor</small></span>
            <input name="suministro_coste_${idx}" class="create-exp-input" placeholder="Ej: 38.000 €" />
          </label>` : ""}
        </div>
        <label class="create-exp-label">
          <span>Especificaciones ${renderVisibilityHint("SOFEIN, el cliente y los proveedores a los que se pida oferta")}</span>
          <textarea name="suministro_especificaciones_${idx}" class="create-exp-input create-exp-textarea" rows="4" data-spec-suggest placeholder="Describe el suministro con el detalle necesario: material, dimensiones, normativa, tolerancias, condiciones de entrega…"></textarea>
        </label>
        ${isRoleAdmin ? `
        <label class="create-exp-label">
          <span>Notas internas ${SOLO_SOFEIN_TAG}</span>
          <textarea name="suministro_notas_${idx}" class="create-exp-input create-exp-textarea is-short" rows="2" placeholder="Anotaciones de SOFEIN sobre este suministro. No las ven ni el cliente ni los proveedores."></textarea>
        </label>` : ""}
        ${renderCreateAttachHTML("suministro", isRoleAdmin)}
        </div>
      </div>
    `;
  }

  // Tipo, subtipo y detalle de un lote; un valor nuevo sin confirmar cuenta con lo que se haya escrito
  function readRowProducto(row) {
    const read = kind => {
      const sel = row.querySelector(`[data-sum-${kind}]`);
      return sel.value === OPT_NUEVO ? row.querySelector(`[data-nuevo="${kind}"] input`).value.trim() : sel.value;
    };
    return { tipo: row.querySelector("[data-sum-tipo]").value, subtipo: read("subtipo"), detalle: read("detalle") };
  }

  // Rehace los desplegables de un lote conservando lo elegido si sigue existiendo
  function refreshRowProducto(row, { subtipo, detalle } = {}) {
    const tipo = row.querySelector("[data-sum-tipo]").value;
    const fill = (kind, html, value) => {
      const sel = row.querySelector(`[data-sum-${kind}]`);
      sel.innerHTML = html;
      const opt = Array.from(sel.options).find(o => sameText(o.value, value));
      sel.value = opt ? opt.value : "";
      const box = row.querySelector(`[data-nuevo="${kind}"]`);
      box.hidden = sel.value !== OPT_NUEVO;
      const input = box.querySelector("input");
      input.disabled = box.hidden; // oculto no debe frenar el envío por ser obligatorio
      if (box.hidden) input.value = "";
      return sel;
    };
    const subSel = fill("subtipo", renderSubtipoOptions(tipo), subtipo);
    const sub = subSel.value === OPT_NUEVO ? "" : subSel.value;
    const detSel = fill("detalle", subSel.value === OPT_NUEVO ? optionHTML("", "Añade antes el subtipo") : renderDetalleOptions(tipo, sub), detalle);
    detSel.disabled = detSel.options.length === 1;
    row.querySelector(".create-especial-hint").hidden = !sameText(sub, SUBTIPO_ESPECIAL);

    const info = getUnidadInfo(tipo);
    const qty = row.querySelector('[name^="suministro_unidades"]');
    const antes = getUnidadInfo(qty.dataset.unidadTipo).unidad;
    row.querySelector("[data-unidad-label]").textContent = info.label;
    qty.placeholder = `Ej: ${info.ejemplo}`;
    // Solo se cambia la unidad que puso el formulario, no una escrita a mano
    if (qty.dataset.autoUnidad === "1") qty.value = qty.value.replace(new RegExp(` ${antes}$`), ` ${info.unidad}`);
    qty.dataset.unidadTipo = tipo;
  }

  // Confirma el subtipo o detalle escrito en «+ Nuevo…»
  function commitNuevoValor(row, kind) {
    const input = row.querySelector(`[data-nuevo="${kind}"] input`);
    const valor = input.value.replace(/\s+/g, " ").trim();
    if (!valor) { input.focus(); return; }
    const { tipo, subtipo } = readRowProducto(row);
    const existentes = kind === "subtipo" ? [...getSubtipos(tipo), SUBTIPO_ESPECIAL] : getDetalles(tipo, subtipo);
    const yaEsta = existentes.find(x => sameText(x, valor));
    const elegido = yaEsta || valor;
    if (!yaEsta) {
      const args = kind === "subtipo" ? [tipo, valor] : [tipo, subtipo, valor];
      if (activeRole === "admin") {
        addProductoToCatalog(...args);
        showToast(`✓ «${args.filter(Boolean).join(" › ")}» añadido al catálogo de Productos`);
      } else {
        createNuevos.push({ tipo, subtipo: args[1] || "", detalles: args[2] ? [args[2]] : [] });
      }
    }
    // Los demás lotes también lo ofrecen ya
    document.querySelectorAll("#suministrosContainer .suministro-item").forEach(r => {
      if (r === row) refreshRowProducto(r, kind === "subtipo" ? { subtipo: elegido } : { subtipo, detalle: elegido });
      else if (!r.querySelector(".create-nuevo:not([hidden])")) refreshRowProducto(r, readRowProducto(r));
    });
    syncCreateExpSummary();
  }

  function setLoteOpen(row, open) {
    row.classList.toggle("is-collapsed", !open);
    row.querySelector(".suministro-item-body").hidden = !open;
    row.querySelector("[data-toggle-lote]").setAttribute("aria-expanded", String(open));
  }

  function bindCreateSuministros(wrap) {
    const rows = () => Array.from(wrap.querySelectorAll(".suministro-item"));
    const rowOf = el => el.closest(".suministro-item");
    wrap.addEventListener("change", e => {
      const row = rowOf(e.target);
      if (!row) return;
      if (e.target.matches("[data-sum-tipo]")) refreshRowProducto(row);
      else if (e.target.matches("[data-sum-subtipo]")) refreshRowProducto(row, { subtipo: e.target.value });
      else if (e.target.matches("[data-sum-detalle]")) refreshRowProducto(row, { subtipo: row.querySelector("[data-sum-subtipo]").value, detalle: e.target.value });
      else if (e.target.matches('[name^="suministro_unidades"]')) {
        const completa = cantidadTexto(e.target.value, row.querySelector("[data-sum-tipo]").value);
        e.target.dataset.autoUnidad = completa !== e.target.value.trim() ? "1" : "";
        e.target.value = completa;
      }
      if (e.target.value === OPT_NUEVO) rowOf(e.target).querySelector(".create-nuevo:not([hidden]) input").focus();
      syncCreateExpSummary();
    });
    wrap.addEventListener("input", syncCreateExpSummary);
    wrap.addEventListener("click", e => {
      const row = rowOf(e.target);
      const nuevo = e.target.closest(".create-nuevo");
      if (e.target.closest("[data-toggle-lote]")) setLoteOpen(row, row.classList.contains("is-collapsed"));
      else if (e.target.closest("[data-nuevo-add]")) commitNuevoValor(row, nuevo.dataset.nuevo);
      else if (e.target.closest("[data-nuevo-cancel]")) refreshRowProducto(row, nuevo.dataset.nuevo === "detalle" ? { subtipo: readRowProducto(row).subtipo } : {});
      else return;
      syncCreateExpSummary();
    });
    wrap.addEventListener("keydown", e => {
      const nuevo = e.target.closest(".create-nuevo");
      if (e.key !== "Enter" || !nuevo || e.target.tagName !== "INPUT") return;
      e.preventDefault(); // Enter añade el valor, no envía el formulario
      commitNuevoValor(rowOf(e.target), nuevo.dataset.nuevo);
    });
    // Un campo obligatorio vacío dentro de un lote contraído: se abre para que el navegador lo señale
    wrap.addEventListener("invalid", e => setLoteOpen(rowOf(e.target), true), true);
    document.getElementById("toggleLotesBtn").addEventListener("click", () => {
      const abrir = rows().every(r => r.classList.contains("is-collapsed"));
      rows().forEach(r => setLoteOpen(r, abrir));
      syncCreateExpSummary();
    });
  }

  /* ---------- Varias notas al crear: cada una con su visibilidad ---------- */
  let createNotas = [];
  // Las guardadas y, si queda texto en el campo, también esa
  function readCreateNotas(form) {
    const texto = form.elements.notasExpediente.value.trim();
    if (!texto) return [...createNotas];
    const visibleTo = activeRole === "admin"
      ? ["admin", ...(form.elements.notasVisCliente.checked ? ["cliente"] : []), ...(form.elements.notasVisProveedor.checked ? ["proveedor"] : [])]
      : ["admin", "cliente"];
    return [...createNotas, { texto, visibleTo }];
  }

  function bindCreateNotas(form) {
    const list = document.getElementById("createNotasList");
    const saveBtn = document.getElementById("saveNotaBtn");
    if (!list || !saveBtn) return;
    const field = form.elements.notasExpediente;
    const setDraft = (texto, visibleTo) => {
      field.value = texto;
      form.elements.notasVisCliente.checked = visibleTo.includes("cliente");
      form.elements.notasVisProveedor.checked = visibleTo.includes("proveedor");
      form.querySelector(".create-exp-visibility-picker .doc-vis-warning").hidden = true;
    };
    const render = () => {
      list.innerHTML = createNotas.map((n, i) => `
        <div class="create-nota">
          <p>${escHTML(n.texto)}</p>
          <div class="create-nota-foot">
            ${renderVisibilityHint(notaVisibilityText(n.visibleTo))}
            <button type="button" class="suministro-remove-btn" data-nota-edit="${i}">${icon("edit", 12)} Editar</button>
            <button type="button" class="suministro-remove-btn" data-nota-remove="${i}">${icon("x", 12)} Quitar</button>
          </div>
        </div>`).join("");
    };
    const guardar = () => {
      createNotas = readCreateNotas(form);
      setDraft("", []);
      field.classList.remove("is-doc-filled");
    };
    saveBtn.addEventListener("click", () => {
      if (!field.value.trim()) showToast("Escribe la nota antes de guardarla.");
      else { guardar(); render(); }
      field.focus();
    });
    list.addEventListener("click", e => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const nota = createNotas[Number(btn.dataset.notaEdit ?? btn.dataset.notaRemove)];
      createNotas = createNotas.filter(n => n !== nota);
      if (btn.dataset.notaEdit !== undefined) {
        guardar(); // lo que hubiera a medio escribir no se pierde
        setDraft(nota.texto, nota.visibleTo);
        field.focus();
      }
      render();
    });
  }

  // Destinatarios conocidos (los de siempre + los ya usados en expedientes) para sugerir sin obligar
  function getDestinatarioSuggestions() {
    const base = [
      "Adif Alta Velocidad (Línea Sur)",
      "Adif Red Convencional",
      "Metro de Bilbao (Línea 4)",
      "Ferrocarrils de la Generalitat de Catalunya (FGC)",
      "Línea de Acceso y Vías Factoría Volkswagen (Red Adif)",
      "Consorcio Autonómico de Transportes"
    ];
    return [...new Set([...base, ...EXPEDIENTES.map(e => e.destinatarioFinal).filter(Boolean)])];
  }

  // Lee los suministros del formulario de creación: presupuesto total y primera/última fecha
  function readCreateExpTotals() {
    const rows = Array.from(document.querySelectorAll("#suministrosContainer .suministro-item"));
    const budgets = rows.map(r => parseBudgetNumber(r.querySelector('[name^="suministro_presupuesto"]')?.value || "")).filter(n => n > 0);
    const dates = rows.map(r => r.querySelector('[name^="suministro_fecha"]')?.value).filter(Boolean).sort();
    return {
      count: rows.length,
      budget: budgets.length ? budgets.reduce((a, b) => a + b, 0) : 0,
      first: dates[0] || "",
      last: dates[dates.length - 1] || ""
    };
  }

  // Resumen de creación (punto 13): una línea por suministro (tipo, subtipo, detalle, cantidad y fecha)
  function readCreateSumLines() {
    return Array.from(document.querySelectorAll("#suministrosContainer .suministro-item")).map((r, i) => ({
      n: i + 1,
      producto: productoLabel(readRowProducto(r)),
      // Con la unidad ya puesta: si se añadiera al salir del campo, el resumen crecería y movería el botón bajo el dedo
      unidades: cantidadTexto(r.querySelector('[name^="suministro_unidades"]')?.value || "", r.querySelector("[data-sum-tipo]")?.value),
      fecha: r.querySelector('[name^="suministro_fecha"]')?.value || "",
      proveedor: r.querySelector("[data-sum-proveedor]")?.value || ""
    }));
  }
  function renderCreateSumLinesHTML(lines, directo = false) {
    if (!lines.length) return `<p class="reg-empty">Sin suministros.</p>`;
    return `<ol class="create-sum-lines">${lines.map(l => `
      <li><span class="create-sum-n">${l.n}</span>
        <strong>${escHTML(l.producto || "—")}</strong>
        <span>${escHTML(l.unidades || "sin cantidad")}</span>
        <span>${l.fecha ? `${directo ? "entrega" : "solicitada para"} ${formatIsoDateEs(l.fecha)}` : "sin fecha"}</span>
        ${directo ? `<span>${escHTML(l.proveedor || "sin proveedor")}</span>` : ""}
      </li>`).join("")}</ol>`;
  }
  function syncCreateExpSummary() {
    const box = document.querySelector('#createExpSummary [data-summary="lines"]');
    if (!box) return;
    const lines = readCreateSumLines();
    box.innerHTML = renderCreateSumLinesHTML(lines, createDirectMode);
    // El lote contraído enseña lo esencial en su cabecera
    const rows = Array.from(document.querySelectorAll("#suministrosContainer .suministro-item"));
    rows.forEach((r, i) => {
      const l = lines[i];
      r.querySelector(".suministro-item-resumen").textContent = r.classList.contains("is-collapsed")
        ? [l.producto, l.unidades || "sin cantidad", l.fecha ? formatIsoDateEs(l.fecha) : "sin fecha"].join(" · ") : "";
    });
    const btn = document.getElementById("toggleLotesBtn");
    btn.hidden = rows.length < 2;
    btn.textContent = rows.every(r => r.classList.contains("is-collapsed")) ? "Expandir todos" : "Contraer todos";
  }

  // F6 · «Revisar y enviar»: resumen antes de crear o solicitar
  function openCreateReviewModal(form, onConfirm) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) { onConfirm(); return; }
    const fd = new FormData(form);
    const directo = form.dataset.origen === "directo";
    const isAdmin = activeRole === "admin";
    const what = directo ? "expediente" : "estudio";
    const proceso = isAdmin ? (fd.get("proceso") === "convencional" ? "CONVENCIONAL" : "NO CONVENCIONAL") : "";
    const nAdj = form.querySelectorAll(".create-attach-list > *").length;
    const notas = readCreateNotas(form);
    const servicios = readServiciosEditor(form.querySelector("[data-servicios-editor]")) || [];
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="reviewCreateBackdrop">
        <div class="procurement-modal" style="width:min(640px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Revisar y ${isAdmin ? "crear" : "enviar"} ${what === "estudio" && !isAdmin ? "la solicitud" : `el ${what}`}</h3></div>
            <button type="button" id="closeReviewCreateBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:12px">
            <dl class="contract-dl create-review-dl">
              <div><dt>Título</dt><dd>${escHTML((fd.get("titulo") || "").trim() || "—")}</dd></div>
              <div><dt>Cliente</dt><dd>${escHTML((fd.get("cliente") || "").trim() || "—")}</dd></div>
              ${!isAdmin && getClienteSolicitantes()[fd.get("solicitante")] ? `<div><dt>Solicitado por</dt><dd>${escHTML(solicitanteTexto(getClienteSolicitantes()[fd.get("solicitante")]))}</dd></div>` : ""}
              ${isAdmin ? `<div><dt>Destino</dt><dd>${escHTML((fd.get("destinatarioFinal") || "").trim() || "—")}</dd></div>
              <div><dt>Proceso</dt><dd>${proceso}</dd></div>` : ""}
              ${nAdj ? `<div><dt>Adjuntos</dt><dd>${nAdj}</dd></div>` : ""}
              ${isAdmin && notas.length ? `<div><dt>Notas</dt><dd>${notas.map(n => `${escHTML(n.texto.length > 70 ? n.texto.slice(0, 68) + "…" : n.texto)} ${renderVisibilityHint(notaVisibilityText(n.visibleTo))}`).join("<br>")}</dd></div>` : ""}
            </dl>
            <span class="reg-section-label">Suministros</span>
            ${renderCreateSumLinesHTML(readCreateSumLines(), directo)}
            ${servicios.length ? `<span class="reg-section-label">Servicios adicionales</span><div class="servicios-read">${renderServiciosReadHTML(servicios)}</div>` : ""}
            <p class="create-review-note">${isAdmin ? `Al crearlo, el cliente recibirá un aviso para confirmar que los datos son correctos.` : "SOFEIN revisará la solicitud y te avisará cuando la valide."}</p>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelReviewCreateBtn">Volver a editar</button>
            <button class="admin-primary-button" type="button" id="confirmReviewCreateBtn">${icon("check", 14)} ${directo ? "Crear expediente" : isAdmin ? "Crear estudio" : "Enviar solicitud"}</button>
          </div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeReviewCreateBtn")?.addEventListener("click", close);
    document.getElementById("cancelReviewCreateBtn")?.addEventListener("click", close);
    document.getElementById("reviewCreateBackdrop")?.addEventListener("click", e => { if (e.target.id === "reviewCreateBackdrop") close(); });
    document.getElementById("confirmReviewCreateBtn")?.addEventListener("click", () => { close(); onConfirm(); });
  }

  /* ---------- Crear desde documento: rellena el formulario con lo que la IA lee en un PDF, Excel o Word ---------- */
  function renderCreateFromDocHTML(what) {
    return `
      <section class="create-exp-card create-doc" id="createFromDoc" data-state="idle">
        <input type="file" id="createDocInput" accept=".pdf,.docx,.xlsx,.xlsm" hidden />
        <div class="create-doc-drop">
          <span class="create-doc-icon" aria-hidden="true">${icon("upload", 22)}</span>
          <div class="create-doc-text">
            <strong>Crear desde documento</strong>
            <span>Arrastra aquí un PDF, Excel o Word y rellenamos el ${what} por ti. Tú lo revisas antes de crearlo.</span>
          </div>
          <button type="button" class="admin-quiet-button" id="createDocBtn">Elegir archivo</button>
        </div>
        <div class="create-doc-status" id="createDocStatus" role="status" aria-live="polite"></div>
        <small class="create-doc-legal">${icon("info", 12)} El documento se envía a un servicio de IA para leerlo. En esta fase de pruebas, no uses documentos confidenciales.</small>
      </section>`;
  }

  // «Infraestructuras del Norte, S.A.» y «INFRAESTRUCTURAS DEL NORTE SA» son la misma empresa
  const normalizeCompany = str => String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[.,]/g, "").replace(/\b(s a u|s l u|s a|s l|sau|slu|sa|sl)\s*$/, "").replace(/[^a-z0-9]+/g, " ").trim();
  function findCompanyByName(list, name) {
    const n = normalizeCompany(name);
    if (n.length < 3) return null;
    return list.find(c => normalizeCompany(c.nombre) === n)
      || list.find(c => { const m = normalizeCompany(c.nombre); return m.length > 5 && n.length > 5 && (` ${m} `.includes(` ${n} `) || ` ${n} `.includes(` ${m} `)); })
      || null;
  }

  function getProductoCatalogMap() {
    const map = {};
    // { Traviesas: { "": [], Madera: ["Roble", "Caoba"] } }: detalles por subtipo («» = sin subtipo)
    getActiveProductos().forEach(p => {
      const subs = map[prodTipo(p)] || (map[prodTipo(p)] = {});
      const sub = prodSubtipo(p);
      subs[sub] = uniqueTexts([...(subs[sub] || []), ...(p.detalles || [])]);
    });
    return map;
  }

  // Vuelca los datos leídos en el formulario. Nunca pisa lo que la persona ya ha escrito.
  // addRow: añade un lote vacío y devuelve su elemento
  function fillCreateFormFromDoc(form, datos, addRow) {
    const isAdmin = activeRole === "admin";
    const directo = form.dataset.origen === "directo";
    const avisos = [];
    const euros = n => `${fmtNumEs(n, Number.isInteger(n) ? 0 : 2, 2)} €`;
    let filled = 0;
    const put = (field, value) => {
      if (!field || value === "" || value === null || value === undefined) return false;
      field.value = value;
      if (field.value !== String(value)) return false; // opción que el desplegable no tiene
      field.classList.add("is-doc-filled");
      field.style.setProperty("--i", Math.min(filled, 14)); // se iluminan uno tras otro
      field.addEventListener("input", () => field.classList.remove("is-doc-filled"), { once: true });
      filled++;
      return true;
    };
    const putIfEmpty = (field, value) => { if (field && !field.value.trim()) put(field, value); };

    putIfEmpty(form.elements.titulo, datos.titulo);
    putIfEmpty(form.elements.notasExpediente, datos.notas);
    if (isAdmin) {
      putIfEmpty(form.elements.destinatarioFinal, datos.destinatario);
      if (datos.cliente && !form.elements.cliente.dataset.touched) {
        const cli = findCompanyByName(DIRECTORIO_CLIENTES, datos.cliente);
        if (cli) put(form.elements.cliente, cli.nombre);
        else avisos.push(`El cliente «${datos.cliente}» no está en el directorio. Elige el cliente a mano.`);
      }
    }

    const wrap = document.getElementById("suministrosContainer");
    const isBlank = row => !row.querySelector('[name^="suministro_unidades"]').value.trim()
      && !row.querySelector('[name^="suministro_especificaciones"]').value.trim()
      && !row.querySelector('[name^="suministro_presupuesto"]')?.value.trim();
    (datos.suministros || []).forEach(s => {
      const blank = Array.from(wrap.querySelectorAll(".suministro-item")).find(isBlank);
      const row = blank || addRow();
      const q = name => row.querySelector(`[name^="suministro_${name}"]`);
      const tipoSel = row.querySelector("[data-sum-tipo]");
      const subSel = row.querySelector("[data-sum-subtipo]");
      const detSel = row.querySelector("[data-sum-detalle]");
      put(tipoSel, s.tipo);
      refreshRowProducto(row, s);
      if (subSel.value) put(subSel, subSel.value);
      if (detSel.value) put(detSel, detSel.value);
      if (s.cantidad) put(q("unidades"), `${fmtNumEs(s.cantidad, 0, 3)} ${s.unidad || "unidades"}`);
      if (directo && s.importe) put(q("presupuesto"), euros(s.importe));
      put(q("fecha"), s.fecha);
      put(q("especificaciones"), s.especificaciones);
      // Un campo vacío nunca se lee como «revisado»: se dice qué falta
      const faltan = [!s.cantidad && "la cantidad", !s.fecha && "la fecha"].filter(Boolean);
      if (faltan.length) avisos.push(`Suministro ${Array.from(wrap.children).indexOf(row) + 1}: el documento no indica ${faltan.join(" ni ")}.${!s.fecha ? " La fecha que ves es la propuesta por defecto." : ""}`);
      if (directo) {
        if (s.coste) put(q("coste"), euros(s.coste));
        const prv = s.proveedor && findCompanyByName(DIRECTORIO_PROVEEDORES, s.proveedor);
        if (prv) put(q("proveedor"), prv.nombre);
        else if (s.proveedor) avisos.push(`El proveedor «${s.proveedor}» no está en el directorio. Elígelo a mano.`);
      }
    });
    if (!(datos.suministros || []).length) avisos.push("No se ha encontrado ningún suministro en el documento.");
    if (directo) avisos.push(...(datos.importes || []));
    else if ((datos.suministros || []).some(s => s.importe)) avisos.push("El documento lleva precios. El estudio no los recoge; siguen en el documento original.");
    return { filled, avisos: [...avisos, ...(datos.dudas || [])] };
  }

  function bindCreateFromDoc(form, addRow) {
    const box = document.getElementById("createFromDoc");
    if (!box || !form) return;
    const input = document.getElementById("createDocInput");
    const btn = document.getElementById("createDocBtn");
    const status = document.getElementById("createDocStatus");
    form.elements.cliente?.addEventListener("change", e => { e.target.dataset.touched = "1"; });
    const setState = (state, html) => { box.dataset.state = state; status.innerHTML = html; };

    const read = async file => {
      if (box.dataset.state === "loading") return;
      if (!window.SofeinDocumento) { setState("error", "<p>La lectura de documentos no está disponible aquí.</p>"); return; }
      btn.disabled = true;
      setState("loading", `<p><span class="create-doc-spinner" aria-hidden="true"></span> Leyendo «${escHTML(file.name)}»…</p>`);
      try {
        const datos = await window.SofeinDocumento.leer(file, getProductoCatalogMap());
        if (!form.isConnected) return; // ha salido de la página mientras se leía
        const { filled, avisos } = fillCreateFormFromDoc(form, datos, addRow);
        // El original queda adjunto; de entrada solo lo ve SOFEIN, porque puede llevar precios
        const attachBox = form.querySelector('.create-attach[data-attach-scope="general"]');
        const attached = filled > 0 && addCreateAttachRow(attachBox, file);
        if (attached) attachBox.querySelectorAll(".create-attach-row:last-child .create-attach-vis input").forEach(i => { i.checked = false; });
        syncCreateExpSummary();
        setState(filled ? "done" : "error", `
          <p>${filled
            ? `${icon("check", 14)} <span><strong>${filled} ${filled === 1 ? "campo rellenado" : "campos rellenados"}</strong> con «${escHTML(file.name)}», marcados en verde. Revísalos antes de crear.${attached ? ` El documento queda en los adjuntos${activeRole === "admin" ? ", visible solo para SOFEIN" : ""}.` : ""}</span>`
            : `<span>No hay datos nuevos que rellenar con «${escHTML(file.name)}».</span>`}</p>
          ${avisos.length ? `<div class="create-doc-avisos"><strong>Comprueba esto</strong><ul>${avisos.map(a => `<li>${escHTML(a)}</li>`).join("")}</ul></div>` : ""}`);
      } catch (e) {
        if (!form.isConnected) return;
        if (!e.esDocumento) console.error(e);
        setState("error", `<p>${escHTML(e.esDocumento ? e.message : "No se ha podido leer el documento. Rellena los datos a mano.")}</p>`);
      } finally {
        btn.disabled = false;
      }
    };

    btn.addEventListener("click", () => input.click());
    input.addEventListener("change", () => { if (input.files[0]) read(input.files[0]); input.value = ""; });
    // Se puede soltar en cualquier parte del formulario
    const hasFiles = e => Array.from(e.dataTransfer?.types || []).includes("Files");
    form.addEventListener("dragover", e => { if (hasFiles(e)) { e.preventDefault(); box.classList.add("is-over"); } });
    form.addEventListener("dragleave", e => { if (!form.contains(e.relatedTarget)) box.classList.remove("is-over"); });
    form.addEventListener("drop", e => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      box.classList.remove("is-over");
      const files = e.dataTransfer.files;
      if (files.length > 1) showToast("Se lee un documento cada vez: empezamos por el primero.");
      if (files[0]) read(files[0]);
    });
  }

  // Usuarios de la empresa cliente que pueden figurar como solicitantes (los de «Mi cuenta»)
  function getClienteSolicitantes() {
    const cli = DIRECTORIO_CLIENTES.find(c => c.nombre === PLAYERS.cliente.entity);
    return getOrgUsuarios(cli, "cliente").map(u => ({ nombre: `${u.nombre} ${u.apellidos || ""}`.trim(), cargo: u.cargo || "", email: u.email || "" }));
  }

  function renderCreateExpedienteView(creatorRole, directo = false) {
    const isRoleAdmin = creatorRole === "admin";
    directo = directo && isRoleAdmin;
    createDirectMode = directo;
    createNotas = [];
    createNuevos = [];
    const breadcrumbBase = directo
      ? `<a href="#admin/expedientes">Expedientes</a> / <span>Nuevo expediente</span>`
      : isRoleAdmin
      ? `${SHOW_ADMIN_HUB ? `<a href="#admin/overview">Visión global</a> / ` : ""}<a href="#admin/estudios">Estudios</a> / <span>Nuevo estudio</span>`
      : `<a href="#cliente/estudios">Mis estudios</a> / <span>Solicitar estudio</span>`;

    return `
      <div class="dossier-breadcrumb" style="margin-bottom:14px">
        ${breadcrumbBase}
      </div>

      <div class="admin-view-head" style="margin-bottom:${isRoleAdmin ? '22px' : '14px'}">
        <div>
          <h1>${directo ? "Nuevo expediente" : isRoleAdmin ? "Nuevo estudio" : "Solicitar estudio"}</h1>
        </div>
      </div>
      ${directo ? `
        <p class="create-direct-intro">${icon("info", 14)} Expediente desde cero: el pedido ya está adjudicado y contratado fuera de la plataforma. Indica el proceso, el proveedor de cada suministro y adjunta la información del pedido (contrato, cotización…). No pasa por Estudios.</p>
      ` : ""}

      ${!isRoleAdmin ? `
        <div style="display:flex;justify-content:center;margin-bottom:22px">
          <span class="create-exp-badge info" style="font-size:0.78rem;padding:6px 16px">
            ${icon("file", 15)} Solicitud del cliente · Requiere validación SOFEIN
          </span>
        </div>
      ` : ""}

      <form id="createExpedienteFullForm" class="create-exp-wrap" data-origen="${directo ? "directo" : "estudio"}">
        ${renderCreateFromDocHTML(directo ? "expediente" : "estudio")}
        <!-- Bloque 1: General -->
        <section class="create-exp-card">
          <div class="create-exp-card-head">
            <div>
              <h3>${icon("folder", 18)} 1. General</h3>
            </div>
          </div>

          <div style="display:grid;gap:14px">
            <label class="create-exp-label">
              Título del Proyecto / Nombre de la Obra
              <input name="titulo" class="create-exp-input" required placeholder="Ej: Renovación de Superestructura Tramo Bobadilla – Algeciras" />
            </label>

            <div class="create-exp-grid-2">
              <label class="create-exp-label">
                Cliente
                ${isRoleAdmin ? `
                  <select name="cliente" class="create-exp-select" required>
                    ${DIRECTORIO_CLIENTES.map(c => `<option value="${c.nombre}">${c.nombre} (${c.cif})</option>`).join("")}
                  </select>
                ` : `
                  <input name="cliente" class="create-exp-input" value="Infraestructuras del Norte, S.A." readonly style="opacity:0.85;cursor:not-allowed;background:var(--entity-panel-2)" />
                `}
              </label>
              ${isRoleAdmin ? "" : `<label class="create-exp-label">
                Persona que lo solicita
                <select name="solicitante" class="create-exp-select" required>
                  ${getClienteSolicitantes().map((p, i) => `<option value="${i}">${escHTML(p.nombre)}${p.cargo ? ` · ${escHTML(p.cargo)}` : ""}</option>`).join("")}
                </select>
              </label>`}

              ${isRoleAdmin ? `<label class="create-exp-label">
                <span>Destinatario final / Administrador de la infraestructura <small class="create-exp-visibility">${icon("lock", 11)} Solo SOFEIN</small></span>
                <input name="destinatarioFinal" class="create-exp-input" list="destinatarioFinalList" required autocomplete="off" placeholder="Escribe o elige un destinatario" />
                <datalist id="destinatarioFinalList">
                  ${getDestinatarioSuggestions().map(d => `<option value="${escHTML(d)}"></option>`).join("")}
                </datalist>
              </label>` : ""}
            </div>
            ${isRoleAdmin ? `
            <div class="create-exp-label proceso-field">
              <span>Proceso <small class="create-exp-visibility">${icon("lock", 11)} Solo SOFEIN</small></span>
              <div class="proceso-radio-row">
                <label class="proceso-radio"><input type="radio" name="proceso" value="no_convencional" checked /><span><strong>No convencional</strong><small>El cliente elige a qué proveedores pedir oferta y firma el contrato con el proveedor.</small></span></label>
                <label class="proceso-radio"><input type="radio" name="proceso" value="convencional" /><span><strong>Convencional</strong><small>SOFEIN pide las cotizaciones, envía al cliente una única oferta con sus precios y firma un contrato con cada parte. Cliente y proveedor no se ven.</small></span></label>
              </div>
            </div>` : ""}
          </div>
        </section>

        <!-- Bloque 2: Suministros -->
        <section class="create-exp-card">
          <div class="create-exp-card-head">
            <div>
              <h3>${icon("box", 18)} 2. Suministros</h3>
            </div>
            <button type="button" class="admin-quiet-button" id="toggleLotesBtn" hidden>Contraer todos</button>
          </div>

          <div id="suministrosContainer" style="display:grid;gap:12px">
            ${renderCreateSuministroRowHTML(1, isRoleAdmin, getDefaultFechaSolicitada(), false)}
          </div>

          <button class="suministro-add-btn" type="button" id="addSuministroRowBtn">
            ${icon("plus", 14)} Añadir otro suministro al ${directo ? "expediente" : "estudio"}
          </button>
          ${directo ? renderServiciosEditorHTML([], { proveedores: [], visible: "SOFEIN, el cliente y, en no convencional, el proveedor que lo cobre" }) : ""}
        </section>

        <!-- Bloque 3: Notas y adjuntos -->
        <section class="create-exp-card">
          <div class="create-exp-card-head">
            <div>
              <h3>${icon("file", 18)} 3. ${directo ? "Información del pedido, notas y adjuntos" : "Notas y adjuntos"}</h3>
              ${directo ? `<small class="create-exp-visibility">Adjunta aquí el contrato o pedido firmado y la cotización aceptada.</small>` : ""}
            </div>
          </div>

          <div style="display:grid;gap:14px">
            ${isRoleAdmin ? `<div class="create-notas-list" id="createNotasList"></div>` : ""}
            <label class="create-exp-label">
              <span>Notas del ${directo ? "expediente" : "estudio"} ${isRoleAdmin ? "" : renderVisibilityHint("SOFEIN y tú")}</span>
              <textarea name="notasExpediente" class="create-exp-input create-exp-textarea" rows="3" placeholder="${isRoleAdmin ? "Elige abajo quién puede ver esta nota; sin marcar nada, es una anotación interna de SOFEIN." : "Añade notas o comentarios para SOFEIN."}"></textarea>
            </label>
            ${isRoleAdmin ? `
              <div class="create-exp-visibility-picker">
                <span>¿Quién puede ver esta nota?</span>
                <label><input type="checkbox" checked disabled /> SOFEIN</label>
                <label><input type="checkbox" name="notasVisCliente" /> Cliente</label>
                <label><input type="checkbox" name="notasVisProveedor" /> Proveedor</label>
                <small class="doc-vis-warning" hidden></small>
              </div>
              <button type="button" class="admin-quiet-button create-nota-save" id="saveNotaBtn">${icon("plus", 13)} Guardar y añadir otra nota</button>
            ` : ""}

            ${renderCreateAttachHTML("general", isRoleAdmin)}
          </div>
        </section>

        <!-- Columna lateral (pantallas anchas): resumen y acciones siempre a la vista -->
        <aside class="create-exp-aside">
        <section class="create-exp-card create-exp-summary" id="createExpSummary">
          <div class="create-exp-card-head"><div><h3>${icon("activity", 18)} Resumen del ${directo ? "expediente" : "estudio"}</h3></div></div>
          <div data-summary="lines"></div>
        </section>

        <!-- Acciones Finales -->
        <div class="create-exp-final-actions">
          <button class="admin-quiet-button" type="button" data-go="${directo ? '#admin/expedientes' : isRoleAdmin ? '#admin/estudios' : '#cliente/estudios'}">
            ← ${directo ? "Expedientes" : "Estudios"}
          </button>
          <button class="admin-primary-button" type="submit" id="submitCreateExpBtn" style="padding:10px 22px;font-size:0.85rem">
            ${icon("check", 16)} Revisar y ${isRoleAdmin ? "crear" : "enviar"}
          </button>
        </div>
        </aside>
      </form>
    `;
  }

  /* ============================================================
     PANTALLA 2: SELECTOR Y MATCHING DE PROVEEDORES (FASE DE COTIZACIONES)
     Apuntes 06 - Tablas 2 y 3 (Preselección SOFEIN, Selección Cliente, Cotizaciones, Comparativa)
     ============================================================ */
  /* ============================================================
     SELECTOR DE PROVEEDORES POR SUMINISTRO (Fase 2 del expediente)
     1. Búsqueda (SOFEIN) → 2. Preselección (Cliente; SOFEIN confirma y pide ofertas)
     → 3. Cotización (proveedores; SOFEIN valida) → 4. Selección (Cliente elige; SOFEIN valida y se formaliza)
     ============================================================ */
  const SELECTOR_MY_PROVIDER_ID = "PRV-01"; // proveedor de la demo (IberRail Components)
  const QUOTE_MIN_VALIDEZ_DIAS = 45;
  const SELECTOR_STEPS = [
    { id: "preseleccion", num: 1, title: "1. Búsqueda - SOFEIN" },
    { id: "seleccion_cliente", num: 2, title: "2. Preselección - Cliente" },
    { id: "peticion_cotizaciones", num: 3, title: "3. Cotización - Proveedores" },
    { id: "comparativa", num: 4, title: "4. Selección - Cliente" }
  ];
  // Proceso convencional (§11): SOFEIN cotiza, elige proveedor y pone el precio; el cliente solo ve la oferta de SOFEIN
  const SELECTOR_STEPS_CONV = [
    { id: "preseleccion", num: 1, title: "1. Cotización - Proveedores" },
    { id: "peticion_cotizaciones", num: 2, title: "2. Selección - SOFEIN" },
    { id: "oferta_cliente", num: 3, title: "3. Oferta - Cliente" }
  ];
  const getSelectorSteps = exp => (isConvencional(exp) ? SELECTOR_STEPS_CONV : SELECTOR_STEPS);
  const PAYMENT_OPTIONS = ["60 días fecha factura", "60 días confirming", "90 días confirming", "30 días transferencia"];

  const formatEuro = n => fmtNumEs(n, Number.isInteger(Number(n)) ? 0 : 2, 2) + " €";
  const formatEuroUnit = n => fmtNumEs(n, 2, 2) + " €";
  const sumTipoKey = sum => String(sum?.tipo || "otros").toLowerCase();
  const getSumUnidadesNum = sum => sum?.unidadesNum || parseCantidad(sum?.unidades) || 1;
  const getConformidadesGenerales = prv => (prv?.conformidades && prv.conformidades.length ? prv.conformidades : (prv?.homologaciones || []));
  // Cumplimientos que el proveedor solo acredita para un producto concreto (además de los generales)
  const getConformidadesProducto = (prv, tipoKey) => ((prv?.suministrosCondiciones || {})[tipoKey] || {}).conformidades || [];
  const getProveedorConformidades = (prv, sum = null) => uniqueTexts([...getConformidadesGenerales(prv), ...(sum ? getConformidadesProducto(prv, sumTipoKey(sum)) : [])]);
  const getAllConformidades = prv => uniqueTexts([...getConformidadesGenerales(prv), ...Object.keys(prv?.suministrosCondiciones || {}).flatMap(k => getConformidadesProducto(prv, k))]);

  // Nota interna de la ficha: icono con el texto al pasar el ratón (o al enfocar). Solo la ve SOFEIN.
  function renderNotaInternaHint(entity) {
    if (activeRole !== "admin" || !entity || !entity.notasInternas) return "";
    return `<span class="nota-interna" tabindex="0" role="note" aria-label="Nota interna: ${escHTML(entity.notasInternas)}">${icon("edit", 11)} Nota interna<span class="nota-interna-pop" aria-hidden="true"><small>${icon("lock", 10)} Solo SOFEIN</small>${escHTML(entity.notasInternas)}</span></span>`;
  }

  function getProveedorCondiciones(prv, sum) {
    const c = (prv?.suministrosCondiciones || {})[sumTipoKey(sum)] || {};
    return {
      leadTime: c.leadTime || prv?.leadTimeMedio || "—",
      condicionesPago: c.condicionesPago || prv?.condicionesPago || "—"
    };
  }

  // Proveedores del directorio que suministran ese tipo (sin mínimo: si no hay ninguno, se muestran todos)
  function getSelectorCandidates(sum) {
    const key = sumTipoKey(sum);
    const list = DIRECTORIO_PROVEEDORES.filter(p => (p.suministros || []).map(x => String(x).toLowerCase()).includes(key));
    return list.length ? list : [...DIRECTORIO_PROVEEDORES];
  }

  function buildDemoQuote(prv, sum, idx = 0) {
    const units = getSumUnidadesNum(sum);
    const budget = parseBudgetNumber(sum.presupuesto) || units * 30;
    const total = Math.round(budget * [1, 1.04, 0.97, 1.08][idx % 4]);
    const fecha = sum.fechaEntregaIso ? new Date(sum.fechaEntregaIso) : new Date();
    fecha.setDate(fecha.getDate() + [-4, 3, -7, 0][idx % 4]);
    const conf = getProveedorConformidades(prv, sum);
    return {
      proveedorId: prv.id,
      nombre: prv.nombre,
      cif: prv.cif,
      sede: prv.sede,
      precioUnitario: Math.round((total / units) * 100) / 100,
      precioTotal: total,
      fechaEntregaIso: fecha.toISOString().slice(0, 10),
      condicionesPago: getProveedorCondiciones(prv, sum).condicionesPago,
      // En no convencional el proveedor puede cotizar servicios además del suministro
      servicios: idx % 4 === 1 && !isConvencional(EXPEDIENTES.find(e => e.id === sum.expId)) ? [{ nombre: "Transporte a obra", precio: Math.max(300, Math.round(total * 0.02 / 50) * 50) }] : [],
      validezDias: [45, 60, 45, 90][idx % 4],
      conformidades: conf.slice(0, Math.max(1, conf.length - (idx % 2))),
      estado: "enviada",
      fechaEnvio: "16 jun, 10:15"
    };
  }

  /* ---------- Oferta única de SOFEIN (proceso convencional) ----------
     Una sola oferta por estudio, con una línea por suministro y servicios adicionales. SOFEIN ve el coste de
     cada proveedor y escribe a mano el precio al cliente. Vive en exp.ofertaSofein; cada suministro lleva una
     copia de su línea en matching.ofertaSofein, que es lo que leen contratos y estados. */
  const getConvOferta = exp => (exp && exp.ofertaSofein && exp.ofertaSofein.versiones.slice(-1)[0]) || null;
  // Suministros que entran en la oferta: los que siguen abiertos y aún no tienen contrato
  const getConvOfferSums = exp => SUMINISTROS.filter(s => s.expId === exp.id && (s.faseActual ?? 0) <= 1 && (!s.estado || s.estado === "activo"));
  const getQuotesValidadas = m => (m.proveedoresSeleccionadosPorCliente || []).map(id => m.cotizaciones[id]).filter(q => q && q.estado !== "pendiente" && q.validacion === "validada");
  const canPrepararConvOferta = exp => {
    const of = getConvOferta(exp);
    return isConvencional(exp) && (!of || of.estado === "cambios") && getConvOfferSums(exp).some(s => getQuotesValidadas(ensureSuministroMatching(exp, s)).length);
  };
  const sumaPrecios = list => Math.round(list.reduce((t, x) => t + (Number(x.precio) || 0), 0) * 100) / 100;

  /* Servicios adicionales: conceptos con precio que no son suministros y no llevan cotización de proveedor.
     - Convencional: van en la oferta de SOFEIN.
     - No convencional: los cobra el proveedor, que los pone en su cotización (q.servicios) y pasan a su contrato
       (sum.servicios). SOFEIN puede añadir los que cobre él (exp.servicios), fuera de ese contrato.
     - Expediente desde cero: exp.servicios. En no convencional, cada uno dice quién lo cobra (`cobra`). */
  const SERVICIO_TRATAMIENTO = "Tratamiento de la madera"; // servicio, no suministro (Guillermo, 23 dic)
  const SERVICIOS_SUGERIDOS = ["Transporte a obra", "Logística", SERVICIO_TRATAMIENTO, "Descarga y acopio en obra", "Almacenaje", "Inspección en fábrica"];
  const renderServiciosDatalist = id => `<datalist id="${id}">${SERVICIOS_SUGERIDOS.map(x => `<option value="${x}"></option>`).join("")}</datalist>`;

  const getQuoteTotal = q => sumaPrecios([{ precio: q.precioTotal }, ...(q.servicios || [])]);
  // Como parseBudgetNumber, pero conserva los céntimos
  const parseEuros = txt => Number((String(txt || "").match(/\d[\d.]*(,\d{1,2})?/) || ["0"])[0].replace(/\./g, "").replace(",", ".")) || 0;
  // Los que cobra SOFEIN en un estudio no convencional se enseñan (y suman) una sola vez: en su primer expediente
  const getServiciosSofein = view => (view.origen !== "directo" && !isConvencional(view) && (view._xpNum || 1) === 1 ? view.servicios || [] : []);

  // Los que ve cada perfil en la ficha. El proveedor, solo los que cobra él; el destinatario, ninguno
  function getExpServicios(view, role = activeRole) {
    if (role === "destinatario") return [];
    const isPrv = role === "proveedor";
    if (view.origen === "directo") {
      const list = view.servicios || [];
      return isPrv ? list.filter(x => isSuministroOfActiveProveedor({ proveedor: x.cobra })) : list;
    }
    if (isConvencional(view)) {
      const of = isPrv ? null : getConvOferta(view);
      return of && of.estado === "aceptada" ? of.servicios : [];
    }
    const delPrv = (view._pageSums || []).filter(s => !isPrv || isSuministroOfActiveProveedor(s)).flatMap(s => s.servicios || []);
    return isPrv ? delPrv : [...delPrv, ...getServiciosSofein(view)];
  }
  // Presupuesto de un expediente creado desde cero: suministros + servicios
  function recalcPresupuestoDirecto(exp) {
    const sums = SUMINISTROS.filter(s => s.expId === exp.id).map(s => ({ precio: parseEuros(s.presupuesto) }));
    const total = sumaPrecios([...sums, ...(exp.servicios || [])]);
    if (total) exp.presupuestoTotal = formatEuro(total);
  }

  // Editor de servicios (crear expediente, ventana de edición y cotización del proveedor).
  // proveedores: con lista, cada fila lleva «quién lo cobra» (expediente desde cero, no convencional)
  const renderCobraOptions = (proveedores, cobra) => [
    ...(proveedores.length ? proveedores : [""]).map(p => `<option value="${escHTML(p)}" ${p === cobra ? "selected" : ""}>Lo cobra ${escHTML(p || "el proveedor")}</option>`),
    `<option value="${SOFEIN_PARTE.nombre}" ${cobra === SOFEIN_PARTE.nombre ? "selected" : ""}>Lo cobra ${SOFEIN_PARTE.nombre}</option>`
  ].join("");
  const renderServicioRowHTML = (x = { nombre: "", precio: "" }, proveedores = null) => `
    <div class="conv-service-row ${proveedores ? "has-cobra" : ""}" data-servicio-row>
      <input class="create-exp-input" data-conv-serv-name data-servicio-nombre list="serviciosList" maxlength="120" value="${escHTML(x.nombre)}" placeholder="Ej: Transporte a obra" aria-label="Servicio" />
      ${proveedores ? `<select class="create-exp-select" data-servicio-cobra aria-label="Quién cobra el servicio">${renderCobraOptions(proveedores, x.cobra)}</select>` : ""}
      <input type="number" class="create-exp-input" data-servicio-precio min="0.01" step="0.01" inputmode="decimal" value="${x.precio}" placeholder="Precio (€)" aria-label="Precio del servicio" />
      <button class="admin-quiet-button" type="button" data-servicio-del aria-label="Quitar servicio">${icon("x", 13)}</button>
    </div>`;
  const renderServiciosEditorHTML = (list = [], { proveedores = null, texto = "Transporte, logística, tratamiento de la madera u otros que no son suministros.", visible = "SOFEIN y el cliente" } = {}) => `
    <div class="conv-services" data-servicios-editor ${proveedores ? `data-cobra="${escHTML(JSON.stringify(proveedores))}"` : ""}>
      <div class="conv-line-head"><strong>Servicios adicionales</strong><small>${texto} ${renderVisibilityHint(visible)}</small></div>
      <div class="servicios-rows" data-servicios-rows>${list.map(x => renderServicioRowHTML(x, proveedores)).join("")}</div>
      ${renderServiciosDatalist("serviciosList")}
      <div class="conv-service-actions"><button class="admin-quiet-button" type="button" data-servicio-add>${icon("plus", 13)} Añadir servicio</button></div>
    </div>`;
  function bindServiciosEditor(box) {
    if (!box) return;
    const rows = box.querySelector("[data-servicios-rows]");
    box.querySelector("[data-servicio-add]").addEventListener("click", () => {
      rows.insertAdjacentHTML("beforeend", renderServicioRowHTML(undefined, box.dataset.cobra ? JSON.parse(box.dataset.cobra) : null));
      rows.lastElementChild.querySelector("[data-servicio-nombre]").focus();
    });
    rows.addEventListener("click", e => {
      const del = e.target.closest("[data-servicio-del]");
      if (!del) return;
      del.closest("[data-servicio-row]").remove();
      box.dispatchEvent(new Event("input", { bubbles: true })); // recalcula los totales que dependen de la lista
    });
  }
  // Crear expediente: los que pueden cobrar son los proveedores elegidos en los suministros. En convencional, solo SOFEIN
  function bindServiciosCobra(form) {
    const box = form?.querySelector("[data-servicios-editor][data-cobra]");
    if (!box) return;
    const sync = () => {
      const prvs = [...new Set(Array.from(form.querySelectorAll("[data-sum-proveedor]")).map(x => x.value).filter(Boolean))];
      box.dataset.cobra = JSON.stringify(prvs);
      box.classList.toggle("is-conv", form.elements.proceso.value === "convencional");
      box.querySelectorAll("[data-servicio-cobra]").forEach(sel => { sel.innerHTML = renderCobraOptions(prvs, sel.value); });
    };
    form.addEventListener("change", e => { if (e.target.matches('[data-sum-proveedor], [name="proceso"]')) sync(); });
    // Quitar un suministro o rellenar desde documento no lanza «change»
    form.addEventListener("submit", sync, true);
    box.addEventListener("focusin", e => { if (e.target.matches("[data-servicio-cobra]")) sync(); });
    sync();
  }
  // Devuelve null (y avisa) si a una fila le falta el nombre o el precio; las vacías no cuentan
  function readServiciosEditor(box) {
    if (!box) return [];
    const rows = Array.from(box.querySelectorAll("[data-servicio-row]")).map(r => {
      const nombre = r.querySelector("[data-servicio-nombre]");
      const precio = r.querySelector("[data-servicio-precio]");
      return { r, nombre, precio, n: nombre.value.trim(), p: Math.round((parseFloat(precio.value) || 0) * 100) / 100 };
    }).filter(x => x.n || x.precio.value);
    const mal = rows.find(x => !x.n || x.p <= 0);
    if (mal) {
      showToast("⚠️ Cada servicio necesita nombre y precio");
      (mal.n ? mal.precio : mal.nombre).focus();
      return null;
    }
    return rows.map(x => {
      const cobra = box.classList.contains("is-conv") ? "" : x.r.querySelector("[data-servicio-cobra]")?.value;
      return { nombre: x.n, precio: x.p, ...(cobra ? { cobra } : {}) };
    });
  }
  // Precio de una cotización: con servicios, se separa el suministro de lo demás
  const renderQuoteTotalItems = q => (q.servicios || []).length ? `
    <div class="selector-info-item"><span>Precio del suministro</span><strong>${formatEuro(q.precioTotal)}</strong></div>
    <div class="selector-info-item"><span>Total con servicios</span><strong>${formatEuro(getQuoteTotal(q))}</strong></div>
    <div class="selector-info-item is-wide"><span>Servicios adicionales</span><div class="servicios-read">${renderServiciosReadHTML(q.servicios)}</div></div>`
    : `<div class="selector-info-item"><span>Precio total</span><strong>${formatEuro(q.precioTotal)}</strong></div>`;
  const renderServiciosReadHTML = list => list.map(x => `<div class="conv-service-read"><span>${escHTML(x.nombre)}${x.cobra ? ` <small>· lo cobra ${escHTML(x.cobra)}</small>` : ""}</span><strong>${formatEuro(x.precio)}</strong></div>`).join("");

  function openServiciosModal(exp) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const directo = exp.origen === "directo";
    const enEstudio = !directo && !SUMINISTROS.some(s => s.expId === exp.id && sumPageOf(s, exp) === "expediente");
    const editorOpts = directo
      ? { proveedores: isConvencional(exp) ? null : [...new Set(SUMINISTROS.filter(s => s.expId === exp.id).map(s => s.proveedor))], visible: isConvencional(exp) ? "SOFEIN y el cliente" : "SOFEIN, el cliente y el proveedor que lo cobre" }
      : { texto: "Solo los que cobra SOFEIN al cliente. Los del proveedor van en su cotización." };
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="serviciosBackdrop">
        <div class="procurement-modal" style="width:min(640px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Servicios adicionales de ${exp.id}</h3></div>
            <button type="button" data-servicios-close aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body">${renderServiciosEditorHTML(exp.servicios || [], editorOpts)}</div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" data-servicios-close>Cancelar</button>
            <button class="admin-primary-button" type="button" id="saveServiciosBtn">${icon("check", 14)} Guardar servicios</button>
          </div>
        </div>
      </div>`;
    const back = document.getElementById("serviciosBackdrop");
    const editor = back.querySelector("[data-servicios-editor]");
    const close = () => { modalWrap.innerHTML = ""; };
    bindServiciosEditor(editor);
    back.addEventListener("click", e => { if (e.target === back || e.target.closest("[data-servicios-close]")) close(); });
    document.getElementById("saveServiciosBtn").addEventListener("click", () => {
      const leidos = readServiciosEditor(editor);
      if (!leidos) return;
      const antes = exp.servicios || [];
      const list = directo ? leidos : leidos.map(x => ({ ...x, cobra: SOFEIN_PARTE.nombre }));
      if (JSON.stringify(list) === JSON.stringify(antes)) { close(); return; }
      exp.servicios = list;
      if (directo) recalcPresupuestoDirecto(exp);
      else if (parseEuros(exp.presupuestoTotal)) exp.presupuestoTotal = formatEuro(Math.round((parseEuros(exp.presupuestoTotal) + sumaPrecios(list) - sumaPrecios(antes)) * 100) / 100);
      const resumen = l => l.map(x => `${x.nombre}: ${formatEuro(x.precio)}`).join(" · ") || "Sin servicios adicionales";
      const detalle = resumen(list);
      addExpedienteCambioLog(exp, { tipo: "Servicios", suministro: "General", titulo: "SOFEIN actualiza los servicios adicionales", detalle, soloAdmin: true });
      pushAutoNotice({
        exp, roles: ["cliente"], categoria: "Servicios",
        titulo: `SOFEIN ha actualizado los servicios adicionales de ${exp.id}`,
        descripcion: `${detalle}.${directo ? ` Presupuesto: ${exp.presupuestoTotal}.` : " Los cobra SOFEIN."}`,
        accion: enEstudio ? "Ver estudio" : "Ver expediente", ruta: enEstudio ? `estudios/${exp.id}` : null
      });
      const delPrv = l => l.filter(x => isSuministroOfActiveProveedor({ proveedor: x.cobra }));
      if (JSON.stringify(delPrv(list)) !== JSON.stringify(delPrv(antes))) pushAutoNotice({
        exp, roles: ["proveedor"], categoria: "Servicios",
        titulo: `SOFEIN ha actualizado los servicios que cobras en ${exp.id}`,
        descripcion: `${resumen(delPrv(list))}.`,
        accion: "Ver expediente"
      });
      close();
      showToast("✓ Servicios guardados. El cliente ha recibido un aviso.");
      renderApp();
    });
  }

  // items: [{ sum, q, precio }] · servicios: [{ nombre, precio }]
  function buildOfertaVersion(items, servicios, v, fecha) {
    const lineas = items.map(({ sum, q, precio }) => ({
      sumId: sum.id, proveedorId: q.proveedorId, proveedorNombre: q.nombre,
      coste: q.precioTotal || 0, precio: Number(precio) || 0,
      fechaEntregaIso: q.fechaEntregaIso || "",
      condicionesPago: q.condicionesPago || "Según acuerdo marco",
      conformidades: (q.conformidades || []).slice()
    }));
    return { v, fecha, estado: "enviada", comentarioCliente: "", lineas, servicios, total: sumaPrecios([...lineas, ...servicios]) };
  }

  // Copia la línea de cada suministro en su matching. Los servicios van con el primero (contrato comercial)
  function syncConvOferta(exp) {
    const of = getConvOferta(exp);
    if (!of) return;
    of.lineas.forEach(l => {
      const sum = SUMINISTROS.find(s => s.id === l.sumId);
      if (!sum) return;
      const versiones = exp.ofertaSofein.versiones
        .filter(x => x.lineas.some(y => y.sumId === l.sumId))
        .map(x => ({ ...x.lineas.find(y => y.sumId === l.sumId), v: x.v, fecha: x.fecha, estado: x.estado, comentarioCliente: x.comentarioCliente, servicios: x.lineas[0].sumId === l.sumId ? x.servicios : [] }));
      ensureSuministroMatching(exp, sum).ofertaSofein = { proveedorId: l.proveedorId, proveedorNombre: l.proveedorNombre, estado: of.estado, versiones };
    });
  }

  // Lo que SOFEIN va escribiendo en el formulario, para no perderlo al cambiar de suministro o de paso
  function getOfertaDraft(exp) {
    const last = getConvOferta(exp);
    const base = last ? last.v : 0;
    if (!exp.ofertaBorrador || exp.ofertaBorrador.base !== base) {
      exp.ofertaBorrador = { base, picks: {}, precios: {}, servicios: last ? last.servicios.map(x => ({ ...x })) : [] };
      (last ? last.lineas : []).forEach(l => { exp.ofertaBorrador.picks[l.sumId] = l.proveedorId; exp.ofertaBorrador.precios[l.sumId] = l.precio; });
    }
    return exp.ofertaBorrador;
  }
  const getOfertaPick = (draft, sum, quotes) => quotes.find(q => q.proveedorId === draft.picks[sum.id]) || quotes.slice().sort((a, b) => a.precioTotal - b.precioTotal)[0];

  const emptyQuote = prv => ({ proveedorId: prv.id, nombre: prv.nombre, cif: prv.cif, sede: prv.sede, estado: "pendiente" });

  // Estado del selector guardado en el propio suministro
  function ensureSuministroMatching(exp, sum) {
    if (!sum) return ensureExpedienteMatching(exp);
    if (sum.matching) return sum.matching;
    const cands = getSelectorCandidates(sum);
    const ids = cands.map(c => c.id);
    const done = (sum.faseActual ?? 0) > 1 || sum.estado === "finalizado" || sum.estado === "cerrado";
    const m = {
      faseSelector: done ? "adjudicado" : "preseleccion",
      proveedoresRecomendados: ids,
      proveedoresPreseleccionadosPorAdmin: ids.slice(0, 4),
      proveedoresSeleccionadosPorCliente: [],
      cotizaciones: {},
      requisitosExigidosCliente: [],
      proveedorAdjudicado: null,
      seleccionClienteEnviada: false,
      adjudicacionConfirmadaCliente: false
    };
    if (done) {
      const winner = DIRECTORIO_PROVEEDORES.find(p => p.nombre === sum.proveedor)
        || { id: "EXTERNO", nombre: sum.proveedor || "Por determinar", cif: "—", sede: "—", conformidades: [] }; // contratado con alguien que no está en el directorio
      const q = buildDemoQuote(winner, sum, 0);
      q.precioTotal = parseBudgetNumber(sum.presupuesto) || q.precioTotal;
      q.servicios = [];
      q.precioUnitario = Math.round((q.precioTotal / getSumUnidadesNum(sum)) * 100) / 100;
      q.estado = "enviada";
      m.proveedoresPreseleccionadosPorAdmin = [...new Set([winner.id, ...m.proveedoresPreseleccionadosPorAdmin])];
      m.proveedoresSeleccionadosPorCliente = [winner.id];
      m.cotizaciones[winner.id] = q;
      m.proveedorAdjudicado = winner.nombre;
      m.requisitosExigidosCliente = q.conformidades.slice(0, 2);
      m.seleccionClienteEnviada = true;
      m.adjudicacionConfirmadaCliente = true;
    } else if (exp.id === "SFN-2026-R7C2" && ["SUM-13", "SUM-14"].includes(sum.id)) {
      // Demo convencional: ofertas pedidas y validadas; SOFEIN ha enviado al cliente una única oferta (v1) con los dos suministros
      const pedidos = [...new Set([SELECTOR_MY_PROVIDER_ID, ...[...ids].sort().slice(0, 3)])];
      m.proveedoresPreseleccionadosPorAdmin = pedidos;
      m.proveedoresSeleccionadosPorCliente = pedidos;
      m.seleccionClienteEnviada = true;
      pedidos.forEach((pid, i) => {
        const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === pid);
        if (!prv) return;
        const q = buildDemoQuote(prv, sum, i);
        q.validacion = "validada";
        m.cotizaciones[pid] = q;
      });
      m.faseSelector = "oferta_cliente";
      sum.matching = m;
      const sums = ["SUM-13", "SUM-14"].map(id => SUMINISTROS.find(s => s.id === id && s.expId === exp.id)).filter(Boolean);
      sums.forEach(s => ensureSuministroMatching(exp, s));
      if (!exp.ofertaSofein) {
        const precios = { "SUM-13": 107500, "SUM-14": 80900 };
        exp.ofertaSofein = { versiones: [buildOfertaVersion(
          sums.map(s => ({ sum: s, q: s.matching.cotizaciones[SELECTOR_MY_PROVIDER_ID], precio: precios[s.id] })),
          [{ nombre: "Transporte y descarga en obra", precio: 4800 }], 1, "02 dic 2026")] };
        syncConvOferta(exp);
      }
      return m;
    } else if (sum.id === "SUM-08") {
      // Demo: SUM-08 (Placas) ya en cotización; IberRail tiene la petición pendiente de responder
      const pedidos = [...new Set([...[...ids].sort().slice(0, 2), SELECTOR_MY_PROVIDER_ID])];
      m.proveedoresPreseleccionadosPorAdmin = [...new Set([...m.proveedoresPreseleccionadosPorAdmin, ...pedidos])];
      m.proveedoresSeleccionadosPorCliente = pedidos;
      m.seleccionClienteEnviada = true;
      m.faseSelector = "peticion_cotizaciones";
      pedidos.forEach((pid, i) => {
        const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === pid);
        m.cotizaciones[pid] = pid === SELECTOR_MY_PROVIDER_ID ? emptyQuote(prv) : buildDemoQuote(prv, sum, i);
      });
    }
    sum.matching = m;
    return m;
  }

  /* ============================================================
     CONTRATOS DEL SUMINISTRO (fase 3 del Estudio · SPEC_ESTUDIO_EXPEDIENTE §5, §6 y §11)
     - No convencional (B): un contrato cliente–proveedor. Firman cliente y proveedor; SOFEIN
       no figura en el contrato (Ángel, 9 dic).
     - Convencional (A): dos contratos. Comercial cliente–SOFEIN y, cuando el cliente lo ha
       firmado, de fabricación SOFEIN–proveedor. Cliente y proveedor no se ven.
     Sin todas las firmas el suministro no pasa a expediente.
     ============================================================ */
  const CONTRACT_PARTY_LABEL = { cliente: "Cliente", proveedor: "Proveedor", sofein: "SOFEIN" };
  const SOFEIN_PARTE = { nombre: "SOFEIN Digital", cif: "B-01234567" };
  const isConvencional = exp => !!exp && exp.proceso === "convencional";
  const procesoLabel = exp => (isConvencional(exp) ? "CONVENCIONAL" : "NO CONVENCIONAL");
  // Visibilidad del proceso convencional (§11): cliente y proveedor no se ven entre sí; los dos ven a SOFEIN
  function partyNameFor(exp, party, name, role = activeRole) {
    if (!isConvencional(exp)) return name;
    if (role === "cliente" && party === "proveedor" && name && name !== "Por determinar") return SOFEIN_PARTE.nombre;
    if (role === "proveedor" && (party === "cliente" || party === "destino")) return SOFEIN_PARTE.nombre;
    return name;
  }
  // El proceso se puede cambiar mientras ningún suministro haya pasado de la búsqueda de proveedores
  const canChangeProceso = exp => SUMINISTROS.filter(x => x.expId === exp.id)
    .every(x => (x.faseActual ?? 0) <= 1 && ensureSuministroMatching(exp, x).faseSelector === "preseleccion");
  // Etiqueta CONVENCIONAL / NO CONVENCIONAL (solo la ve SOFEIN)
  const procesoTagHTML = (exp, role = activeRole) => role === "admin" && exp
    ? `<span class="proceso-tag ${isConvencional(exp) ? "is-conv" : ""}" title="Proceso ${isConvencional(exp) ? "convencional: SOFEIN cotiza y hace de intermediario" : "no convencional: cliente y proveedor contratan directamente"}">${procesoLabel(exp)}</span>`
    : "";

  function getSumDelivMap(exp, sum) {
    const many = SUMINISTROS.filter(s => s.expId === exp.id).length > 1;
    return many ? ensureSuministroDeliverables(exp, sum) : exp.deliverables;
  }

  // Versión vigente de la oferta de SOFEIN al cliente (proceso convencional)
  const getOfertaVigente = m => (m && m.ofertaSofein && m.ofertaSofein.versiones && m.ofertaSofein.versiones.length) ? m.ofertaSofein.versiones[m.ofertaSofein.versiones.length - 1] : null;

  function buildContratosFromSuministro(exp, sum) {
    const m = ensureSuministroMatching(exp, sum);
    const conv = isConvencional(exp);
    const prvName = (conv && m.ofertaSofein && m.ofertaSofein.proveedorNombre) || m.proveedorAdjudicado || sum.proveedor;
    const winner = DIRECTORIO_PROVEEDORES.find(p => p.nombre === prvName) || null;
    const q = (winner && m.cotizaciones[winner.id]) || null;
    const cli = DIRECTORIO_CLIENTES.find(c => exp.cliente && exp.cliente.includes(String(c.nombre).split(",")[0])) || null;
    const delivMap = getSumDelivMap(exp, sum);
    const adjuntos = (delivMap[0] || []).filter(d => d.file).map(d => d.name);
    const coste = q && q.precioTotal ? q.precioTotal : parseBudgetNumber(sum.presupuesto);
    const units = getSumUnidadesNum(sum);
    const oferta = conv ? getOfertaVigente(m) : null;
    const venta = oferta ? oferta.precio : coste;
    const servicios = (oferta && oferta.servicios) || [];
    const base = {
      estado: "borrador",
      caracteristicas: { tipo: sum.tipo, subtipo: sum.subtipo || "", detalle: sum.detalle || "", descripcion: sum.descripcion || sum.especificaciones || "", unidades: sum.unidades || "" },
      adjuntos,
      cumplimientos: (m.requisitosExigidosCliente && m.requisitosExigidosCliente.length ? m.requisitosExigidosCliente : (q && q.conformidades) || []).slice(),
      firmas: {},
      generadoFecha: null,
      hash: null
    };
    const acuerdo = precio => ({
      precioTotal: precio,
      precioUnitario: precio && units ? Math.round(precio / units * 100) / 100 : 0,
      fechaEntregaIso: (oferta && oferta.fechaEntregaIso) || (q && q.fechaEntregaIso) || sum.fechaEntregaIso || "",
      condicionesPago: (oferta && oferta.condicionesPago) || (q && q.condicionesPago) || (winner && winner.condicionesPago) || "Según acuerdo marco",
      garantia: "Garantía técnica y trazabilidad del fabricante según el acuerdo marco"
    });
    const codeBase = `CTR-${exp.id.replace(/^SFN-\d{4}-/, "")}-${sum.num || sum.id.replace(/\D/g, "")}`;
    const cliParte = { nombre: exp.cliente, cif: cli ? cli.cif : "" };
    const prvParte = { nombre: winner ? winner.nombre : prvName, cif: winner ? winner.cif : "" };
    if (!conv) {
      return [{ ...base, id: "suministro", titulo: "Contrato de suministro", codigo: codeBase, firmantes: ["cliente", "proveedor"], partes: { cliente: cliParte, proveedor: prvParte }, acuerdo: { ...acuerdo(coste), precioSuministro: coste, servicios: (q && q.servicios) || [], precioTotal: q ? getQuoteTotal({ ...q, precioTotal: coste }) : coste } }];
    }
    return [
      { ...base, id: "comercial", titulo: "Contrato comercial", codigo: `${codeBase}-C`, firmantes: ["cliente", "sofein"], partes: { cliente: cliParte, sofein: SOFEIN_PARTE }, acuerdo: { ...acuerdo(venta), precioSuministro: venta, servicios, precioTotal: sumaPrecios([{ precio: venta }, ...servicios]) }, firmas: {} },
      { ...base, id: "fabricacion", titulo: "Contrato de fabricación", codigo: `${codeBase}-F`, firmantes: ["sofein", "proveedor"], partes: { sofein: SOFEIN_PARTE, proveedor: prvParte }, acuerdo: acuerdo(coste), firmas: {}, adjuntos: adjuntos.slice() }
    ];
  }

  // Contratos del suministro (se crean al entrar en la fase Contrato). Si ya pasó a expediente (datos antiguos), firmados.
  function getSumContratos(exp, sum) {
    if (!sum) return [];
    if (Array.isArray(sum.contratos)) return sum.contratos;
    if ((sum.faseActual ?? 0) < CONTRACT_PHASE) return [];
    const list = buildContratosFromSuministro(exp, sum);
    if (sum.contratoDemo) {
      list.forEach(c => Object.assign(c, sum.contratoDemo));
      const delivMap = getSumDelivMap(exp, sum);
      if (!delivMap[CONTRACT_PHASE]) delivMap[CONTRACT_PHASE] = [];
      list.forEach(c => delivMap[CONTRACT_PHASE].push(contratoDoc(c)));
    }
    if ((sum.faseActual ?? 0) > CONTRACT_PHASE) {
      list.forEach(c => {
        c.estado = "firmado";
        c.generadoFecha = "17 jun 2026";
        c.firmantes.forEach(p => { c.firmas[p] = { fecha: "18 jun 2026, 11:20", usuario: `Firma digital · ${c.partes[p].nombre}` }; });
        c.hash = "sha256-" + (exp.id + sum.id + c.id).replace(/\W/g, "").toLowerCase().padEnd(24, "0").slice(0, 32);
      });
    }
    sum.contratos = list;
    return list;
  }
  const contratoDoc = c => ({ name: `${c.titulo} ${c.codigo}`, reqDate: c.generadoFecha || todayDocDate(), owner: "SOFEIN", state: c.estado === "firmado" ? "complete" : "review", format: "PDF", file: `${c.codigo}.pdf`, date: c.generadoFecha || todayDocDate(), visibleTo: ["admin", ...c.firmantes.filter(p => p !== "sofein")], notes: c.estado === "firmado" ? "Firmado por las partes" : "Pendiente de firmas", contratoId: c.id });
  const contratoFirmasPendientes = c => c.firmantes.filter(p => !c.firmas[p]);
  const isContratoFirmado = c => !!c && c.estado === "firmado" && contratoFirmasPendientes(c).length === 0;
  const areSumContratosFirmados = (exp, sum) => { const l = getSumContratos(exp, sum); return l.length > 0 && l.every(isContratoFirmado); };
  const canRoleSeeContrato = (c, role) => role === "admin" || c.firmantes.includes(role);
  // El de fabricación (convencional) solo se envía cuando el cliente ha firmado el comercial
  const canSendContrato = (list, c) => c.id !== "fabricacion" || isContratoFirmado(list.find(x => x.id === "comercial"));
  const contratoPartyName = (c, party) => (c.partes[party] || {}).nombre || CONTRACT_PARTY_LABEL[party];

  function renderContratoHTML(exp, sum, c, { inModal = false } = {}) {
    const role = activeRole;
    const isAdmin = role === "admin";
    const list = getSumContratos(exp, sum);
    const firmado = isContratoFirmado(c);
    const pend = contratoFirmasPendientes(c);
    const pendTxt = pend.map(p => CONTRACT_PARTY_LABEL[p].toLowerCase()).join(" y ");
    const estadoPill = c.estado === "borrador"
      ? `<span class="entity-status pending"><i></i>Borrador · sin enviar a firma</span>`
      : firmado ? `<span class="entity-status complete"><i></i>Firmado por las partes</span>`
        : `<span class="entity-status review"><i></i>Pendiente de firma (${pendTxt})</span>`;
    const signerBox = party => {
      const f = c.firmas[party];
      const canSign = c.estado === "pendiente_firmas" && !f && (role === party || (party === "sofein" && isAdmin));
      return `
        <div class="incident-signer-card">
          <div class="incident-signer-head">
            <span class="incident-signer-role">${CONTRACT_PARTY_LABEL[party]} · ${escHTML(contratoPartyName(c, party))}</span>
            ${f ? `<span class="incident-signer-status signed">${icon("check", 13)} Firmado</span>`
                : `<span class="incident-signer-status pending">${icon("alert", 13)} ${c.estado === "borrador" ? "Sin enviar" : "Pendiente"}</span>`}
          </div>
          ${f ? `
            <div class="incident-signer-user" title="${escHTML(f.usuario)}">${escHTML(f.usuario)}</div>
            <div class="incident-signer-date">${escHTML(f.fecha)}</div>
          ` : canSign ? `
            <label class="contract-sign-check"><input type="checkbox" data-contract-sign-check="${sum.id}-${c.id}"> He leído el contrato y acepto sus condiciones</label>
            <button class="admin-primary-button" type="button" data-contract-sign="${party}" data-contract-id="${c.id}" data-exp-id="${exp.id}" data-sum-id="${sum.id}" style="padding:5px 10px;font-size:0.74rem;margin-top:4px">
              ${icon("check", 12)} Firmar contrato
            </button>
          ` : `<div class="incident-signer-user" style="color:var(--entity-muted);font-style:italic">${c.estado === "borrador" ? "Se firma cuando SOFEIN envíe el contrato" : "Pendiente de firma"}</div>`}
        </div>`;
    };
    const fechaEntrega = c.acuerdo.fechaEntregaIso ? formatIsoDateEs(c.acuerdo.fechaEntregaIso) : "Por acordar";
    const xpExists = SUMINISTROS.some(x => x.expId === exp.id && x.id !== sum.id && sumPageOf(x, exp) === "expediente");
    const allSigned = areSumContratosFirmados(exp, sum);
    const isLastCard = c === list.filter(x => canRoleSeeContrato(x, role)).slice(-1)[0];
    const partiesTxt = c.firmantes.map(p => `<b>${escHTML(contratoPartyName(c, p))}</b>`).join(" y ");
    return `
      <section class="incident-card contract-card ${firmado ? "is-consolidated" : "is-pending-signs"}" id="contractCard-${sum.id}-${c.id}">
        <div class="incident-card-top">
          <div>
            <div class="incident-card-meta">
              <span class="incident-chip-id">${escHTML(c.codigo)}</span>
              <span class="dossier-chip" style="font-size:0.68rem">${icon("box", 11)} ${sum.id} · ${escHTML(sum.tipo)}</span>
              ${estadoPill}
            </div>
            <div class="incident-card-title">
              <h3>${escHTML(c.titulo)}</h3>
              <p>Entre ${partiesTxt}${c.generadoFecha ? ` · Enviado a firma el ${escHTML(c.generadoFecha)}` : ""}</p>
            </div>
          </div>
        </div>

        <div class="contract-grid">
          <div class="contract-block">
            <span class="reg-section-label">Características del suministro</span>
            <dl class="contract-dl">
              <div><dt>Tipo</dt><dd>${escHTML(productoLabel(c.caracteristicas))}</dd></div>
              ${c.caracteristicas.descripcion ? `<div><dt>Descripción</dt><dd>${escHTML(c.caracteristicas.descripcion)}</dd></div>` : ""}
              <div><dt>${getUnidadInfo(c.caracteristicas.tipo).label}</dt><dd>${escHTML(c.caracteristicas.unidades || "—")}</dd></div>
            </dl>
          </div>
          <div class="contract-block">
            <span class="reg-section-label">Acuerdo de pedido</span>
            <dl class="contract-dl">
              ${(c.acuerdo.servicios || []).length ? `<div><dt>Precio del suministro</dt><dd>${formatEuro(c.acuerdo.precioSuministro)}</dd></div>
              ${c.acuerdo.servicios.map(x => `<div><dt>${escHTML(x.nombre)}</dt><dd>${formatEuro(x.precio)}</dd></div>`).join("")}` : ""}
              <div><dt>Precio total</dt><dd>${c.acuerdo.precioTotal ? formatEuro(c.acuerdo.precioTotal) : "Por acordar"}</dd></div>
              <div><dt>Precio unitario</dt><dd>${c.acuerdo.precioUnitario ? formatEuroUnit(c.acuerdo.precioUnitario) : "—"}</dd></div>
              <div><dt>Entrega acordada</dt><dd>${escHTML(fechaEntrega)}</dd></div>
              <div><dt>Condiciones de pago</dt><dd>${escHTML(c.acuerdo.condicionesPago)}</dd></div>
              <div><dt>Garantía</dt><dd>${escHTML(c.acuerdo.garantia)}</dd></div>
            </dl>
          </div>
          <div class="contract-block">
            <span class="reg-section-label">Adjuntos del suministro</span>
            ${c.adjuntos.length ? `<ul class="contract-list">${c.adjuntos.map(a => `<li>${icon("file", 12)} ${escHTML(a)}</li>`).join("")}</ul>` : `<p class="contract-empty">Sin adjuntos en el alcance.</p>`}
          </div>
          <div class="contract-block">
            <span class="reg-section-label">${c.id === "fabricacion" ? "Cumplimientos exigidos" : "Cumplimientos elegidos por el cliente"}</span>
            ${c.cumplimientos.length ? `<ul class="contract-list">${c.cumplimientos.map(a => `<li>${icon("shield", 12)} ${escHTML(a)}</li>`).join("")}</ul>` : `<p class="contract-empty">Sin cumplimientos adicionales.</p>`}
          </div>
        </div>

        <span class="reg-section-label" style="margin-top:4px">Firmas</span>
        <div class="incident-signers-grid contract-signers">
          ${c.firmantes.map(signerBox).join("")}
        </div>

        ${!inModal ? `
          <div class="contract-foot">
            ${firmado
              ? `<p>${icon("check", 13)} Contrato firmado${c.hash ? ` · <code title="Sello de integridad">${escHTML(c.hash.slice(0, 22))}…</code>` : ""}.</p>`
              : !canSendContrato(list, c) ? `<p>${icon("lock", 13)} Se envía a firma cuando el cliente haya firmado el contrato comercial.</p>`
              : `<p>${icon("lock", 13)} El suministro no puede pasar a expediente hasta que ${pend.length > 1 ? "firmen" : "firme"} ${pend.map(p => `${p === "sofein" ? "" : "el "}${CONTRACT_PARTY_LABEL[p].toLowerCase()}`).join(" y ")}.</p>`}
            ${isAdmin && c.estado === "borrador" && canSendContrato(list, c) ? `
              <button class="admin-primary-button" type="button" data-contract-generate="${c.id}" data-sum-id="${sum.id}" data-exp-id="${exp.id}">${icon("file", 14)} Enviar contrato a firma</button>
            ` : ""}
            ${isAdmin && isLastCard && allSigned && sumPageOf(sum, exp) === "estudio" ? `
              <button class="admin-primary-button" type="button" data-contract-send="${sum.id}" data-exp-id="${exp.id}">${icon("folder", 14)} Enviar a expediente${xpExists ? "" : " (nuevo)"}</button>
            ` : ""}
          </div>
        ` : ""}
      </section>`;
  }

  // Todos los contratos que ve el perfil, en orden (convencional: comercial y luego fabricación)
  function renderSumContratosHTML(exp, sum) {
    const list = getSumContratos(exp, sum).filter(c => canRoleSeeContrato(c, activeRole));
    return list.map(c => renderContratoHTML(exp, sum, c)).join("");
  }

  // Modal de un contrato (el proveedor firma desde Cotizaciones, sin ver la página de Estudios)
  function openContratoModal(expId, sumId, contratoId) {
    const exp = getActiveExpediente(expId);
    const sum = SUMINISTROS.find(s => s.id === sumId);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap || !exp || !sum) return;
    const c = getSumContratos(exp, sum).find(x => x.id === contratoId);
    if (!c) return;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="contractModalBackdrop">
        <div class="procurement-modal" style="width:min(860px,100%)">
          <div class="procurement-modal-head">
            <div><h3>${escHTML(c.titulo)} · ${escHTML(sum.id)} ${escHTML(sum.tipo)}</h3></div>
            <button type="button" id="closeContractModalBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body">${renderContratoHTML(exp, sum, c, { inModal: true })}</div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeContractModalBtn")?.addEventListener("click", close);
    document.getElementById("contractModalBackdrop")?.addEventListener("click", e => { if (e.target.id === "contractModalBackdrop") close(); });
    bindContratoEvents(modalWrap, () => { close(); renderApp(); });
  }

  // Pasa un suministro con contratos firmados del Estudio a un expediente (§6). Por defecto se añade
  // al expediente que ya tenga el Estudio; si se elige «nuevo», recibe otro número de expediente.
  function sendSuministroToExpediente(exp, sum, mode = "mismo") {
    const xpSums = SUMINISTROS.filter(x => x.expId === exp.id && x.id !== sum.id && sumPageOf(x, exp) === "expediente");
    const nums = xpSums.map(x => x.expedienteNum || 1);
    sum.expedienteNum = !xpSums.length ? 1 : mode === "nuevo" ? Math.max(...nums) + 1 : (nums[0] || 1);
    sum.faseActual = EXP_FIRST_PHASE;
    sum.faseNombre = `${PHASES[EXP_FIRST_PHASE].num}. ${PHASES[EXP_FIRST_PHASE].name}`;
    const contratos = getSumContratos(exp, sum);
    const conPrv = contratos.find(c => c.partes.proveedor);
    if (sum.proveedor === "Por determinar" && conPrv) sum.proveedor = conPrv.partes.proveedor.nombre;
    exp.faseActual = Math.max(exp.faseActual ?? 0, EXP_FIRST_PHASE);
    const delivMap = getSumDelivMap(exp, sum);
    if (!delivMap[EXP_FIRST_PHASE] || !delivMap[EXP_FIRST_PHASE].length) {
      delivMap[EXP_FIRST_PHASE] = [
        { name: "Plan de fabricación y programa de ensayos", reqDate: "Hoy", owner: "Proveedor", state: "pending", format: "PDF", file: null, date: "Pendiente", visibleTo: ["admin", "cliente", "proveedor"], notes: "Primer entregable del pedido" }
      ];
    }
    const code = xpCode(exp, sum.expedienteNum);
    const opensNew = !xpSums.some(x => xpNumOf(x) === sum.expedienteNum);
    if (opensNew) {
      // SOFEIN abre un expediente: el cliente lo confirma con la casilla (SPEC §9)
      setClientConfirmPending(exp, `xp${sum.expedienteNum}`);
      pushAutoNotice({ exp, sumId: sum.id, roles: ["cliente"], categoria: "Nuevo Expediente", titulo: `Confirma el expediente ${code}`, descripcion: "SOFEIN ha abierto el expediente con los suministros contratados. Revísalo y confírmalo.", accion: "Confirmar expediente", tab: "deliverables" });
    }
    addExpedienteCambioLog(exp, {
      tipo: "Paso a expediente", suministro: sum.id, fase: EXP_FIRST_PHASE,
      titulo: `${sum.id} pasa del Estudio al expediente ${code}${!xpSums.length ? " (se abre el expediente)" : mode === "nuevo" ? " (expediente nuevo)" : ""}`,
      detalle: `Contratos firmados: ${contratos.map(c => c.codigo).join(", ")}.`
    });
    pushAutoNotice({
      exp, sumId: sum.id, roles: ["cliente", "proveedor"], categoria: "Expediente", tagClass: "complete",
      titulo: `${sum.id} (${sum.tipo}) entra en el expediente ${code}`,
      descripcion: "Contrato firmado. Empieza la gestión del pedido.", accion: "Ver expediente", tab: "deliverables"
    });
    return code;
  }

  function openSendToExpedienteModal(expId, sumId) {
    const exp = getActiveExpediente(expId);
    const sum = SUMINISTROS.find(s => s.id === sumId);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap || !exp || !sum) return;
    const xpSums = SUMINISTROS.filter(x => x.expId === exp.id && x.id !== sum.id && sumPageOf(x, exp) === "expediente");
    const doSend = mode => {
      const code = sendSuministroToExpediente(exp, sum, mode);
      modalWrap.innerHTML = "";
      showToast(`✓ ${sum.id} enviado al expediente ${code}.`);
      const stillInStudy = SUMINISTROS.some(x => x.expId === exp.id && sumPageOf(x, exp) === "estudio" && x.estado !== "cerrado");
      if (!stillInStudy) { location.hash = `#admin/expedientes/${exp.id}?sumId=${sum.id}`; return; }
      activeDossierSuministroId = null; lastOpenedExpId = null; renderApp();
    };
    if (!xpSums.length) { doSend("mismo"); return; } // el primero abre el expediente
    const n = new Set(xpSums.map(x => x.expedienteNum || 1)).size;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="sendXpBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Enviar ${escHTML(sum.id)} a expediente</h3></div>
            <button type="button" id="closeSendXpBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:10px">
            <label class="send-xp-option"><input type="radio" name="sendXpMode" value="mismo" checked>
              <span><strong>Añadir al expediente ${escHTML(exp.id)}</strong><small>${xpSums.length} ${xpSums.length === 1 ? "suministro" : "suministros"} ya en gestión del pedido${n > 1 ? ` (${n} expedientes)` : ""}. Opción habitual.</small></span></label>
            <label class="send-xp-option"><input type="radio" name="sendXpMode" value="nuevo">
              <span><strong>Abrir un expediente nuevo</strong><small>Mismo código del estudio con sufijo (${escHTML(exp.id)}-${Math.max(...xpSums.map(x => x.expedienteNum || 1)) + 1}).</small></span></label>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelSendXpBtn">Cancelar</button>
            <button class="admin-primary-button" type="button" id="confirmSendXpBtn">${icon("folder", 14)} Enviar a expediente</button>
          </div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeSendXpBtn")?.addEventListener("click", close);
    document.getElementById("cancelSendXpBtn")?.addEventListener("click", close);
    document.getElementById("sendXpBackdrop")?.addEventListener("click", e => { if (e.target.id === "sendXpBackdrop") close(); });
    document.getElementById("confirmSendXpBtn")?.addEventListener("click", () => {
      const mode = (modalWrap.querySelector('input[name="sendXpMode"]:checked') || {}).value || "mismo";
      doSend(mode);
    });
  }

  function bindContratoEvents(root = document, after = () => renderApp()) {
    const ctx = btn => {
      const exp = getActiveExpediente(btn.dataset.expId);
      const sum = SUMINISTROS.find(s => s.id === btn.dataset.sumId);
      const list = getSumContratos(exp, sum);
      return { exp, sum, list };
    };
    root.querySelectorAll("[data-contract-generate]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const { exp, sum, list } = ctx(btn);
      const idx = list.findIndex(x => x.id === btn.dataset.contractGenerate);
      if (idx < 0 || !canSendContrato(list, list[idx])) return;
      const fresh = buildContratosFromSuministro(exp, sum).find(x => x.id === list[idx].id) || list[idx];
      const c = Object.assign(list[idx], fresh, { estado: "pendiente_firmas", generadoFecha: todayDocDate(), firmas: {} });
      const delivMap = getSumDelivMap(exp, sum);
      if (!delivMap[CONTRACT_PHASE]) delivMap[CONTRACT_PHASE] = [];
      delivMap[CONTRACT_PHASE] = delivMap[CONTRACT_PHASE].filter(d => d.contratoId !== c.id && d.name !== "Contrato del suministro");
      delivMap[CONTRACT_PHASE].push(contratoDoc(c));
      addExpedienteCambioLog(exp, { tipo: "Contrato", suministro: sum.id, fase: CONTRACT_PHASE, titulo: `SOFEIN envía a firma el ${c.titulo.toLowerCase()} ${c.codigo}` });
      c.firmantes.filter(p => p !== "sofein").forEach(p => pushAutoNotice({
        exp, sumId: sum.id, roles: [p], categoria: "Contrato",
        titulo: `${c.titulo} ${c.codigo} pendiente de tu firma`,
        descripcion: `Revisa y firma el contrato del suministro ${sum.id} (${sum.tipo}).`,
        accion: "Firmar contrato", ...(p === "proveedor" ? { ruta: "contratos" } : { tab: "deliverables" })
      }));
      showToast(`✓ ${c.titulo} ${c.codigo} enviado a firma.`);
      after();
    }));
    root.querySelectorAll("[data-contract-sign]").forEach(btn => btn.addEventListener("click", () => {
      const party = btn.dataset.contractSign;
      const { exp, sum, list } = ctx(btn);
      const c = list.find(x => x.id === btn.dataset.contractId);
      const allowed = party === "sofein" ? activeRole === "admin" : activeRole === party;
      if (!c || !allowed || c.firmas[party]) return;
      const check = root.querySelector(`[data-contract-sign-check="${sum.id}-${c.id}"]`);
      if (check && !check.checked) { showToast("Marca la casilla para confirmar que has leído el contrato."); return; }
      const now = `${todayDocDate()}, ${new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
      c.firmas[party] = { fecha: now, usuario: `Firma digital · ${contratoPartyName(c, party)}` };
      addExpedienteCambioLog(exp, { tipo: "Contrato", suministro: sum.id, fase: CONTRACT_PHASE, titulo: `${CONTRACT_PARTY_LABEL[party]} firma el ${c.titulo.toLowerCase()} ${c.codigo}` });
      if (!contratoFirmasPendientes(c).length) {
        c.estado = "firmado";
        c.hash = "sha256-" + Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10)).join("");
        const doc = (getSumDelivMap(exp, sum)[CONTRACT_PHASE] || []).find(d => d.contratoId === c.id || d.name === `Contrato ${c.codigo}`);
        if (doc) { doc.state = "complete"; doc.notes = "Firmado por las partes"; doc.hash = c.hash; }
        const todos = list.every(isContratoFirmado);
        pushAutoNotice({ exp, sumId: sum.id, roles: ["admin"], categoria: "Contrato", tagClass: "complete", titulo: `${c.titulo} ${c.codigo} firmado`, descripcion: todos ? `Contratos completos. Ya puedes enviar ${sum.id} a expediente.` : "Prepara el siguiente contrato.", accion: todos ? "Enviar a expediente" : "Ver contratos", tab: "deliverables" });
        showToast(todos ? `✓ Contrato firmado. SOFEIN ya puede enviar ${sum.id} a expediente.` : `✓ ${c.titulo} firmado por las partes.`);
      } else {
        if (party !== "sofein") pushAutoNotice({ exp, sumId: sum.id, roles: ["admin"], categoria: "Contrato", titulo: `${CONTRACT_PARTY_LABEL[party]} ha firmado el ${c.titulo.toLowerCase()} ${c.codigo}`, descripcion: `Falta la firma de: ${contratoFirmasPendientes(c).map(p => CONTRACT_PARTY_LABEL[p]).join(" y ")}.`, accion: "Ver contrato", tab: "deliverables" });
        showToast(`✓ Has firmado el contrato ${c.codigo}.`);
      }
      after();
    }));
    root.querySelectorAll("[data-contract-send]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const exp = getActiveExpediente(btn.dataset.expId);
      const sum = SUMINISTROS.find(s => s.id === btn.dataset.contractSend);
      if (!areSumContratosFirmados(exp, sum)) { showToast("Faltan firmas: el suministro no puede pasar a expediente."); return; }
      openSendToExpedienteModal(exp.id, sum.id);
    }));
    root.querySelectorAll("[data-contract-open]").forEach(btn => btn.addEventListener("click", () => openContratoModal(btn.dataset.expId, btn.dataset.contractOpen, btn.dataset.contractId)));
  }


  // Estado de una oferta: pendiente · enviada · rechazada · adjudicada (null si no se pidió)
  function getQuoteEstado(m, prvId) {
    const q = m?.cotizaciones?.[prvId];
    if (!q) return null;
    if (m.faseSelector === "adjudicado" && m.proveedorAdjudicado) return m.proveedorAdjudicado === q.nombre ? "adjudicada" : "rechazada";
    return q.estado === "pendiente" ? "pendiente" : "enviada";
  }
  const QUOTE_ESTADO_META = {
    pendiente: { label: "Pendiente", cls: "pending" },
    enviada: { label: "Enviada", cls: "review" },
    rechazada: { label: "Rechazada", cls: "rejected" },
    adjudicada: { label: "Adjudicada", cls: "complete" }
  };
  const renderQuoteEstadoBadge = estado => {
    const meta = QUOTE_ESTADO_META[estado] || QUOTE_ESTADO_META.pendiente;
    return `<span class="entity-status ${meta.cls}"><i></i>${meta.label}</span>`;
  };

  function getSumDelivMap(exp, sum) {
    return sum && SUMINISTROS.filter(s => s.expId === exp.id).length > 1 ? ensureSuministroDeliverables(exp, sum) : exp.deliverables;
  }

  // Suministro que abre el selector (?sum=), o el primero visible del expediente en fase 2
  function getSelectorSuministro(exp) {
    const visibles = getRoleVisibleExpSuministros(exp, activeRole);
    // El proveedor conserva el acceso a los suministros en los que se le pidió oferta, aunque no se le adjudiquen
    const requested = SUMINISTROS.find(s => s.expId === exp.id && s.id === selectorSumParam);
    if (requested && (activeRole !== "proveedor" || visibles.includes(requested) || getQuoteEstado(ensureSuministroMatching(exp, requested), SELECTOR_MY_PROVIDER_ID))) return requested;
    return visibles.find(s => s.id === selectorSumParam)
      || visibles.find(s => (s.faseActual ?? 0) === 1)
      || visibles[0]
      || null;
  }

  const renderConformidadTags = (list, { muted = false } = {}) => (list || []).length
    ? `<div class="selector-homologations">${list.map(c => `<span class="selector-homologation-chip ${muted ? "is-muted" : ""}">${icon("shield", 12)} ${escHTML(c)}</span>`).join("")}</div>`
    : `<span class="doc-tbl-dash">—</span>`;

  function getQuoteDeliveryDiff(q, sum) {
    if (!q?.fechaEntregaIso || !sum?.fechaEntregaIso) return null;
    const diff = Math.round((new Date(q.fechaEntregaIso) - new Date(sum.fechaEntregaIso)) / 86400000);
    return { diff, text: diff < 0 ? `${Math.abs(diff)} días antes` : diff === 0 ? "En la fecha solicitada" : `+${diff} días`, cls: diff <= 0 ? "complete" : "warning" };
  }

  function renderSelectorSumInfoHTML(exp, sum) {
    if (!sum) return "";
    const map = getSumDelivMap(exp, sum);
    const adjuntos = (map[0] || [])
      .map((d, idx) => ({ d, idx }))
      .filter(({ d }) => d.file && canRoleSeeDeliverable(d, activeRole, exp));
    const item = (label, value, wide = false) => `
      <div class="selector-info-item ${wide ? "is-wide" : ""}">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `;
    return `
      <section class="selector-info-card">
        <div class="selector-info-grid">
          ${item("Tipo", `${icon(getSuministroTypeIcon(sum.tipo, sum.descripcion), 13)} ${escHTML(sum.tipo)}`)}
          ${item("Código de suministro", sum.id)}
          ${item(getUnidadInfo(sum.tipo).label, escHTML(sum.unidades || "—"))}
          ${item("Fecha solicitada (cliente)", sum.fechaEntrega || "—")}
          ${item("Expediente", exp.id)}
          ${item("Nombre del expediente", escHTML(getExpVisualMeta(exp).tituloGenerico))}
          ${item("Cliente", escHTML(partyNameFor(exp, "cliente", sum.cliente || exp.cliente)))}
          ${canRoleSeeDestino(activeRole) ? item("Destino", escHTML(sum.destino || exp.destinatarioFinal)) : ""}
          ${item("Descripción", escHTML(sum.descripcion || sum.especificaciones || "—"), true)}
          ${item("Especificaciones", escHTML(sum.especificaciones || "—"), true)}
          ${activeRole === "admin" && sum.notasInternas ? item(`Notas internas ${SOLO_SOFEIN_TAG}`, escHTML(sum.notasInternas), true) : ""}
        </div>
        <div class="selector-info-attachments">
          <span class="reg-section-label">${icon("file", 13)} Adjuntos del suministro</span>
          ${adjuntos.length ? adjuntos.map(({ d, idx }) => `
            <div class="reg-attachment">
              <strong>${escHTML(d.name)}</strong>
              <span>${escHTML(d.file)}</span>
              <button class="doc-tbl-action-btn" type="button" data-view-doc data-exp="${exp.id}" data-phase="0" data-slot="${idx}">${icon("eye", 12)} Ver</button>
            </div>
          `).join("") : `<p class="reg-empty">Sin adjuntos.</p>`}
        </div>
      </section>
    `;
  }

  function renderSelectorProviderCard(prv, sum, checkboxHTML, extraHTML = "") {
    const cond = getProveedorCondiciones(prv, sum);
    const propias = getConformidadesProducto(prv, sumTipoKey(sum));
    return `
      <article class="selector-provider-card ${/checked/.test(checkboxHTML) ? "is-selected" : ""}">
        <div class="selector-card-head">
          <div>
            <strong style="font-size:0.95rem;color:var(--entity-text);display:block">${escHTML(prv.nombre)}</strong>
            <small style="color:var(--entity-muted);font-size:0.72rem">${escHTML(prv.sede)} · CIF ${prv.cif}</small>
          </div>
          ${renderNotaInternaHint(prv)}
        </div>
        ${renderConformidadTags(getConformidadesGenerales(prv))}
        ${propias.length ? `<div class="selector-conf-producto"><span>Para ${escHTML(sumTipoKey(sum))}</span>${renderConformidadTags(propias)}</div>` : ""}
        <div class="selector-metrics-row">
          <div class="selector-metric-item">
            <span>Plazo medio</span>
            <strong>${escHTML(cond.leadTime)}</strong>
          </div>
          <div class="selector-metric-item">
            <span>Condiciones de pago</span>
            <strong>${escHTML(cond.condicionesPago)}</strong>
          </div>
        </div>
        ${extraHTML}
        <div class="selector-card-foot">${checkboxHTML}</div>
      </article>
    `;
  }

  // Notas por proveedor (SPEC §4): comentario de SOFEIN que ve el cliente e indicación particular para ese proveedor
  function renderPrvNotesHTML(prv, m, ref, { comentario = "off", indicacion = "off" } = {}) {
    const com = (m.comentariosPorProveedor || {})[prv.id] || "";
    const ind = (m.indicacionesPorProveedor || {})[prv.id] || "";
    const box = (kind, field, value, label, vis, ph) => kind === "edit" ? `
      <label class="selector-prv-note">
        <span>${escHTML(label)} ${renderVisibilityHint(vis)}</span>
        <textarea class="create-exp-input" rows="2" maxlength="600" data-prv-note="${field}" data-prv-id="${prv.id}" ${ref} placeholder="${escHTML(ph)}">${escHTML(value)}</textarea>
      </label>` : (kind === "read" && value) ? `
      <div class="selector-prv-note is-readonly">
        <span>${icon("info", 12)} ${escHTML(label)}</span>
        <p>${escHTML(value)}</p>
      </div>` : "";
    return box(comentario, "comentariosPorProveedor", com, comentario === "read" && activeRole === "cliente" ? "Comentario de SOFEIN" : "Comentario de SOFEIN para el cliente", "el cliente", "Ej: buena experiencia en obras de Adif; plazo algo mayor") +
      box(indicacion, "indicacionesPorProveedor", ind, "Indicación particular para este proveedor", "solo este proveedor", "Ej: confirmar capacidad para el tramo 2");
  }

  // «Solicitar incluir un proveedor propio» (SPEC §4, no convencional): el cliente lo propone y SOFEIN lo estudia
  const PROPIO_META = { pendiente: ["pending", "SOFEIN lo está estudiando"], aceptado: ["complete", "Incluido en la preselección"], descartado: ["rejected", "Descartado"] };
  function renderProveedorPropioHTML(m, ref, { clienteEditable, adminEditable }) {
    const list = m.proveedoresPropios || [];
    if (!list.length && !clienteEditable) return "";
    const rows = list.map(pp => {
      const [cls, label] = PROPIO_META[pp.estado] || PROPIO_META.pendiente;
      return `
        <div class="propio-row">
          <div class="propio-main">
            <strong>${escHTML(pp.nombre)}</strong>
            <small>${escHTML(pp.lugar)} · ${escHTML(pp.contacto)}${pp.contactoDato ? ` · ${escHTML(pp.contactoDato)}` : ""}</small>
            ${pp.estado === "descartado" && pp.motivo ? `<small class="propio-motivo">Motivo: ${escHTML(pp.motivo)}</small>` : ""}
          </div>
          <div class="propio-actions">
            <span class="entity-status ${cls}"><i></i>${label}</span>
            ${adminEditable && pp.estado === "pendiente" ? `
              <input class="create-exp-input" data-propio-motivo="${pp.id}" placeholder="Motivo si se descarta" />
              <button type="button" class="admin-quiet-button" data-propio-reject="${pp.id}" ${ref}>Descartar</button>
              <button type="button" class="admin-primary-button" data-propio-accept="${pp.id}" ${ref}>${icon("check", 13)} Incluir</button>` : ""}
          </div>
        </div>`;
    }).join("");
    return `
      <section class="propio-box">
        <div class="propio-head">
          <strong>${icon("users", 14)} Proveedores propuestos por el cliente</strong>
          ${clienteEditable ? `<small>¿Trabaja con un proveedor que no aparece? SOFEIN lo estudiará y, si cumple, lo incluirá en la preselección.</small>` : ""}
        </div>
        ${rows}
        ${clienteEditable ? `
          <details class="propio-form">
            <summary class="admin-quiet-button">${icon("plus", 13)} Solicitar incluir un proveedor propio</summary>
            <div class="propio-form-grid">
              <label>Nombre de la empresa<input class="create-exp-input" data-propio-field="nombre" maxlength="120" /></label>
              <label>Lugar<input class="create-exp-input" data-propio-field="lugar" maxlength="120" placeholder="Ciudad o provincia" /></label>
              <label>Persona de contacto<input class="create-exp-input" data-propio-field="contacto" maxlength="120" /></label>
              <label>Teléfono o email<input class="create-exp-input" data-propio-field="contactoDato" maxlength="120" /></label>
            </div>
            ${renderVisibilityHint("SOFEIN")}
            <div style="display:flex;justify-content:flex-end"><button type="button" class="admin-primary-button" data-propio-send ${ref}>${icon("file", 13)} Enviar a SOFEIN</button></div>
          </details>` : ""}
      </section>`;
  }

  const selectorActionBar = (title, subtitle, actionHTML) => `
    <div class="selector-action-bar">
      <div>
        <strong style="display:block;font-size:0.85rem;color:var(--entity-text)">${title}</strong>
        ${subtitle ? `<small style="color:var(--entity-muted);font-size:0.75rem">${subtitle}</small>` : ""}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${actionHTML}</div>
    </div>
  `;

  // Caja de texto libre del selector (indicaciones de SOFEIN, requisitos del cliente). Se guarda al escribir.
  // Etiqueta «Lo verán: …» para que quede claro quién lee cada caja de texto (vídeo de Flor)
  function renderVisibilityHint(text) {
    return `<small class="create-exp-visibility">${icon("eye", 11)} Lo verán: ${escHTML(text)}</small>`;
  }

  const SOLO_SOFEIN_TAG = `<small class="create-exp-visibility">${icon("lock", 11)} Solo SOFEIN</small>`;

  function renderSelNoteBox({ field, ref, editable, hidden = false, label, hint = "", placeholder = "", value = "", visibility = "" }) {
    if (hidden) return "";
    if (!editable) {
      return `
        <section class="selector-note-box is-readonly">
          <span class="selector-note-label">${escHTML(label)}</span>
          ${value ? `<p class="selector-note-text">${escHTML(value)}</p>` : `<span class="selector-note-empty">Sin comentarios</span>`}
        </section>`;
    }
    return `
      <label class="selector-note-box">
        <span class="selector-note-label">${escHTML(label)} ${visibility ? renderVisibilityHint(visibility) : ""}</span>
        ${hint ? `<small class="selector-note-hint">${escHTML(hint)}</small>` : ""}
        <textarea class="create-exp-input" rows="2" maxlength="1500" data-sel-note="${field}" ${ref} placeholder="${escHTML(placeholder)}" style="height:auto;padding:9px 12px;resize:vertical">${escHTML(value || "")}</textarea>
      </label>`;
  }

  // ---------- Proceso convencional: oferta de SOFEIN al cliente (selector, pasos 2 y 3) ----------
  const OFERTA_ESTADO_META = {
    enviada: { cls: "review", admin: "Enviada al cliente", cliente: "Pendiente de tu respuesta" },
    cambios: { cls: "pending", admin: "El cliente pide cambios", cliente: "Cambios pedidos a SOFEIN" },
    aceptada: { cls: "complete", admin: "Aceptada por el cliente", cliente: "Aceptada" }
  };
  const ofertaEstadoPill = (estado, role) => {
    const meta = OFERTA_ESTADO_META[estado] || OFERTA_ESTADO_META.enviada;
    return `<span class="entity-status ${meta.cls}"><i></i>${role === "cliente" ? meta.cliente : meta.admin}</span>`;
  };

  // SOFEIN puede seguir pidiendo y validando ofertas mientras el cliente no haya decidido
  const canGestionarOfertas = m => m.faseSelector === "peticion_cotizaciones"
    || (m.faseSelector === "comparativa" && !m.adjudicacionConfirmadaCliente)
    || (m.faseSelector === "oferta_cliente" && (getOfertaVigente(m) || {}).estado !== "aceptada");

  // Añadir proveedores después de haber pedido las cotizaciones (los dos procesos)
  function renderAddProvidersHTML(m, sum, ref) {
    const pedidos = new Set(m.proveedoresSeleccionadosPorCliente || []);
    const key = sumTipoKey(sum);
    const hace = p => (p.suministros || []).some(x => String(x).toLowerCase() === key);
    const resto = DIRECTORIO_PROVEEDORES.filter(p => !pedidos.has(p.id)).sort((a, b) => hace(b) - hace(a) || a.nombre.localeCompare(b.nombre, "es"));
    return `
      <details class="selector-add-prv">
        <summary class="admin-quiet-button">${icon("plus", 13)} Añadir proveedores a la petición</summary>
        <div class="selector-add-prv-body">
          ${resto.length ? `
            <div class="selector-add-prv-list">
              ${resto.map(p => `
                <label class="selector-add-prv-row">
                  <input type="checkbox" value="${p.id}" data-add-prv />
                  <span><strong>${escHTML(p.nombre)}</strong><small>${escHTML(p.sede || "")}${hace(p) ? ` · suministra ${escHTML(key)}` : ""}</small></span>
                </label>`).join("")}
            </div>` : `<p class="reg-empty">Ya has pedido oferta a todos los proveedores del directorio.</p>`}
          <div class="selector-add-prv-foot">
            <a href="#admin/directorio?dirType=proveedores&q=">¿No está? Créalo en Clientes y Proveedores</a>
            ${resto.length ? `<button class="admin-primary-button" type="button" id="addProvidersBtn" ${ref}>${icon("file", 13)} Pedir cotización a los marcados</button>` : ""}
          </div>
        </div>
      </details>`;
  }

  // Paso 2 del convencional: qué falta para la oferta y acceso a ella
  function renderConvOfertaBar(exp, sum, m, ref) {
    const of = getConvOferta(exp);
    const verOferta = label => `<button class="admin-quiet-button" type="button" data-switch-selector-step="oferta_cliente" ${ref}>${icon("file", 14)} ${label}</button>`;
    if (of && of.estado !== "cambios") return selectorActionBar(of.estado === "aceptada" ? "Oferta aceptada por el cliente" : "Oferta enviada al cliente", `Versión ${of.v} · ${formatEuro(of.total)}`, verOferta("Ver la oferta"));
    const sums = getConvOfferSums(exp);
    const faltan = sums.filter(s => !getQuotesValidadas(ensureSuministroMatching(exp, s)).length);
    const otro = faltan.find(s => s.id !== sum.id);
    if (!canPrepararConvOferta(exp)) return selectorActionBar("Oferta de SOFEIN al cliente", "Valida al menos una cotización para preparar la oferta. El cliente no verá a los proveedores.", `<span class="dossier-chip">Valida al menos una cotización</span>`);
    return selectorActionBar(
      of ? `Preparar la versión ${of.v + 1} de la oferta` : "Preparar la oferta al cliente",
      sums.length > 1 ? `Es una única oferta para los ${sums.length} suministros del estudio. ${faltan.length ? `Falta validar cotización en ${faltan.map(s => s.id).join(", ")}.` : "Todos tienen cotización validada."}` : "El cliente verá solo los precios de SOFEIN.",
      `${otro ? `<button class="admin-quiet-button" type="button" data-go="#admin/selector/${exp.id}?sum=${otro.id}">Ir a ${otro.id}</button>` : ""}
       <button class="admin-primary-button" type="button" data-switch-selector-step="oferta_cliente" ${ref}>${icon("file", 14)} ${of ? "Preparar nueva versión" : "Preparar oferta"}</button>`);
  }

  const esMadera = sum => /madera/i.test([sum.tipo, sum.subtipo, sum.detalle, sum.descripcion].filter(Boolean).join(" "));

  // Formulario de SOFEIN: ve el coste de cada proveedor y escribe el precio al cliente. Una oferta para todo el estudio
  function renderConvOfertaForm(exp) {
    const last = getConvOferta(exp);
    const draft = getOfertaDraft(exp);
    const sums = getConvOfferSums(exp);
    const rows = sums.map(sum => ({ sum, quotes: getQuotesValidadas(ensureSuministroMatching(exp, sum)) }));
    const faltan = rows.filter(r => !r.quotes.length);
    const ofrecerTratamiento = sums.some(esMadera) && !draft.servicios.some(x => /tratamiento/i.test(x.nombre));
    const lineHTML = ({ sum, quotes }) => {
      const head = `
        <div class="conv-line-head">
          <strong>${sum.id} · ${escHTML(sum.tipo)}</strong>
          <small>${escHTML(cantidadTexto(sum.unidades, sum.tipo))}${sum.descripcion ? ` · ${escHTML(sum.descripcion)}` : ""}</small>
        </div>`;
      if (!quotes.length) return `
        <article class="conv-line is-missing">
          ${head}
          <div class="conv-line-missing"><span>${icon("alert", 13)} Sin cotización validada todavía.</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/selector/${exp.id}?sum=${sum.id}">Ir a sus cotizaciones</button></div>
        </article>`;
      const pick = getOfertaPick(draft, sum, quotes);
      return `
        <article class="conv-line" data-conv-line="${sum.id}" data-units="${getSumUnidadesNum(sum)}">
          ${head}
          <div class="conv-offer-picks">
            ${quotes.map(q => `
              <label class="conv-offer-pick">
                <input type="radio" name="convPick-${sum.id}" value="${q.proveedorId}" data-conv-pick="${sum.id}" data-coste="${q.precioTotal}" ${q === pick ? "checked" : ""} />
                <span><strong>${escHTML(q.nombre)}</strong><small>Coste ${formatEuro(q.precioTotal)} · entrega ${formatIsoDateEs(q.fechaEntregaIso)} · ${escHTML(q.condicionesPago)}</small></span>
              </label>`).join("")}
          </div>
          <div class="conv-line-price">
            <label class="create-exp-label">
              <span>Precio al cliente (€)</span>
              <input type="number" class="create-exp-input" min="0.01" step="0.01" inputmode="decimal" data-conv-price="${sum.id}" value="${draft.precios[sum.id] ?? ""}" placeholder="Precio total" />
            </label>
            <small data-conv-hint="${sum.id}"></small>
          </div>
        </article>`;
    };
    return `
      <section class="conv-offer-form" id="convOfferForm" data-exp-id="${exp.id}">
        <div class="conv-offer-form-head">
          <strong>${last ? `Nueva versión de la oferta (v${last.v + 1})` : "Oferta de SOFEIN al cliente"}</strong>
          <small>Elige la cotización de cada suministro y escribe el precio que ofreces al cliente. ${renderVisibilityHint("el cliente, sin el proveedor ni el coste")}</small>
        </div>
        <div class="conv-lines">${rows.map(lineHTML).join("")}</div>

        <div class="conv-services">
          <div class="conv-line-head"><strong>Servicios adicionales</strong><small>Transporte, logística, tratamiento de la madera u otros que no necesitan cotización de un proveedor.</small></div>
          ${draft.servicios.map((x, i) => `
            <div class="conv-service-row">
              <input class="create-exp-input" data-conv-serv-name="${i}" list="convServiciosList" maxlength="120" value="${escHTML(x.nombre)}" placeholder="Ej: Transporte a obra" aria-label="Servicio" />
              <input type="number" class="create-exp-input" min="0.01" step="0.01" inputmode="decimal" data-conv-serv-price="${i}" value="${x.precio ?? ""}" placeholder="Precio (€)" aria-label="Precio del servicio" />
              <button class="admin-quiet-button" type="button" data-conv-serv-del="${i}" aria-label="Quitar servicio">${icon("x", 13)}</button>
            </div>`).join("")}
          ${renderServiciosDatalist("convServiciosList")}
          <div class="conv-service-actions">
            <button class="admin-quiet-button" type="button" data-conv-serv-add="">${icon("plus", 13)} Añadir servicio</button>
            ${ofrecerTratamiento ? `<button class="admin-quiet-button" type="button" data-conv-serv-add="${SERVICIO_TRATAMIENTO}">${icon("plus", 13)} Añadir tratamiento de la madera</button>` : ""}
          </div>
        </div>

        <div class="conv-offer-calc">
          <div class="conv-offer-price"><span>Total de la oferta</span><strong id="convTotalPreview">—</strong><small id="convCostePreview"></small></div>
          ${faltan.length
            ? `<span class="dossier-chip">Falta validar cotización en ${faltan.map(r => r.sum.id).join(", ")}</span>`
            : `<button class="admin-primary-button" id="sendOfertaClienteBtn" type="button">${icon("file", 14)} ${last ? `Enviar versión ${last.v + 1} al cliente` : "Enviar oferta al cliente"}</button>`}
        </div>
      </section>`;
  }

  // La oferta tal como la recibe el cliente. SOFEIN ve además el proveedor y el coste de cada línea
  function renderConvOfertaClienteHTML(exp, m, ref) {
    const role = activeRole;
    const isAdmin = role === "admin";
    const isCli = role === "cliente";
    const of = getConvOferta(exp);
    if (!of) {
      return `<div class="reg-empty-card"><p>${isCli ? "SOFEIN está pidiendo cotizaciones a los proveedores." : "Todavía no has enviado la oferta al cliente."}</p><span>${isCli ? "Recibirás aquí una única oferta para todo el estudio." : "Podrás prepararla cuando valides una cotización en 2. Selección - SOFEIN."}</span></div>`;
    }
    const open = m.faseSelector === "oferta_cliente";
    const versiones = exp.ofertaSofein.versiones;
    const coste = of.lineas.reduce((t, l) => t + l.coste, 0);
    const lineHTML = l => {
      const sum = SUMINISTROS.find(s => s.id === l.sumId) || { id: l.sumId, tipo: "", unidades: "" };
      return `
        <article class="conv-line">
          <div class="conv-line-head">
            <strong>${sum.id} · ${escHTML(sum.tipo)}</strong>
            <small>${escHTML(cantidadTexto(sum.unidades, sum.tipo))}${sum.descripcion ? ` · ${escHTML(sum.descripcion)}` : ""}</small>
          </div>
          <div class="selector-info-grid">
            <div class="selector-info-item"><span>Precio</span><strong>${formatEuro(l.precio)}</strong></div>
            <div class="selector-info-item"><span>Precio unitario</span><strong>${formatEuroUnit(Math.round(l.precio / getSumUnidadesNum(sum) * 100) / 100)}</strong></div>
            <div class="selector-info-item"><span>Plazo de entrega</span><strong>${l.fechaEntregaIso ? formatIsoDateEs(l.fechaEntregaIso) : "Por acordar"}</strong></div>
            <div class="selector-info-item"><span>Condiciones de pago</span><strong>${escHTML(l.condicionesPago)}</strong></div>
            <div class="selector-info-item is-wide"><span>Cumplimientos incluidos</span>${renderConformidadTags(l.conformidades || [])}</div>
            ${isAdmin ? `<div class="selector-info-item is-wide conv-offer-internal"><span>${icon("lock", 11)} Solo SOFEIN</span><strong>${escHTML(l.proveedorNombre)} · coste ${formatEuro(l.coste)}</strong></div>` : ""}
          </div>
        </article>`;
    };
    return `
      <section class="conv-offer-card">
        <div class="conv-offer-head">
          <div>
            <span class="reg-section-label">Oferta de SOFEIN Digital · versión ${of.v}</span>
            <small>${escHTML(exp.id)} · ${escHTML(exp.tituloGenerico || exp.producto || "")} · enviada el ${escHTML(of.fecha)}</small>
          </div>
          ${ofertaEstadoPill(of.estado, role)}
        </div>
        <div class="conv-lines">${of.lineas.map(lineHTML).join("")}</div>
        ${of.servicios.length ? `
          <div class="conv-services is-readonly">
            <div class="conv-line-head"><strong>Servicios adicionales</strong></div>
            ${renderServiciosReadHTML(of.servicios)}
          </div>` : ""}
        <div class="conv-total-row"><span>Total de la oferta</span><strong class="selector-quote-price">${formatEuro(of.total)}</strong>
          ${isAdmin ? `<small>${icon("lock", 11)} Coste de los suministros: ${formatEuro(coste)}</small>` : ""}</div>
        ${of.comentarioCliente ? `
          <section class="selector-note-box is-readonly" style="margin-top:12px">
            <span class="selector-note-label">${of.estado === "aceptada" ? "Comentario del cliente" : isCli ? "Lo que has pedido a SOFEIN" : "Cambios que pide el cliente"}</span>
            <p class="selector-note-text">${escHTML(of.comentarioCliente)}</p>
          </section>` : ""}
      </section>

      ${versiones.length > 1 ? `
        <div class="conv-offer-history">
          <span class="reg-section-label">Versiones anteriores</span>
          ${versiones.slice(0, -1).reverse().map(x => `
            <div class="conv-offer-history-row">
              <span class="dossier-sum-code">v${x.v}</span>
              <span>${escHTML(x.fecha)}</span>
              <strong>${formatEuro(x.total)}</strong>
              ${ofertaEstadoPill(x.estado, role)}
              ${x.comentarioCliente ? `<small>«${escHTML(x.comentarioCliente)}»</small>` : ""}
            </div>`).join("")}
        </div>` : ""}

      ${isCli && open && of.estado === "enviada" ? `
        <label class="selector-note-box">
          <span class="selector-note-label">¿Quieres pedir algún cambio? ${renderVisibilityHint("SOFEIN")}</span>
          <textarea class="create-exp-input" rows="2" maxlength="1500" id="convOfferComment" placeholder="Ej: ¿podéis mejorar el plazo a mediados de enero?" style="height:auto;padding:9px 12px;resize:vertical"></textarea>
        </label>
        ${selectorActionBar("Responder a la oferta", `Tu respuesta vale para ${of.lineas.length > 1 ? `los ${of.lineas.length} suministros` : "todo el estudio"}. Al aceptarla, SOFEIN prepara el contrato comercial para que lo firmes.`,
          `<button class="admin-quiet-button" id="requestOfertaChangesBtn" ${ref} type="button">${icon("refresh", 14)} Pedir cambios</button>
           <button class="admin-primary-button" id="acceptOfertaBtn" ${ref} type="button">${icon("check", 14)} Aceptar oferta</button>`)}
      ` : ""}
      ${isCli && of.estado === "cambios" ? selectorActionBar("Cambios pedidos", "SOFEIN preparará una nueva versión de la oferta.", `<span class="dossier-chip info">Pendiente de SOFEIN</span>`) : ""}
      ${isCli && of.estado === "aceptada" ? selectorActionBar("Oferta aceptada", "SOFEIN prepara el contrato comercial.", `<span class="dossier-chip complete">Aceptada</span>`) : ""}

      ${isAdmin && open && of.estado === "enviada" ? selectorActionBar("Esperando la respuesta del cliente", "El cliente puede aceptar la oferta o pedir cambios.", `<span class="dossier-chip">Enviada al cliente</span>`) : ""}
      ${isAdmin && open && of.estado === "cambios" ? renderConvOfertaForm(exp) : ""}
      ${isAdmin && of.estado === "aceptada" ? selectorActionBar("Validar y pasar a Contrato", "Se preparan los contratos comerciales (cliente–SOFEIN) y, después, los de fabricación (SOFEIN–proveedor).",
          open ? `<button class="admin-primary-button" id="formalizePedidoBtn" ${ref} type="button">${icon("check", 14)} Validar y pasar a Contrato</button>` : `<span class="dossier-chip complete">En fase Contrato</span>`) : ""}
    `;
  }

  // «Solicitar mejora de oferta» (no convencional): el cliente la pide, SOFEIN la valida o rechaza y la envía al proveedor
  const MEJORA_META = {
    pendiente_sofein: { cls: "pending", label: "Pedida a SOFEIN" },
    enviada: { cls: "review", label: "Enviada al proveedor" },
    rechazada: { cls: "rejected", label: "Rechazada por SOFEIN" },
    respondida: { cls: "complete", label: "Oferta mejorada" }
  };
  function renderMejoraCell(m, q, ref, { open, clienteEditable }) {
    const mj = (m.mejoras || {})[q.proveedorId];
    const pill = mj ? `<span class="entity-status ${MEJORA_META[mj.estado].cls}"><i></i>${MEJORA_META[mj.estado].label}</span>` : "";
    const msg = mj ? `<small class="mejora-msg">«${escHTML(mj.mensaje)}»${mj.motivoRechazo ? `<br>SOFEIN: ${escHTML(mj.motivoRechazo)}` : ""}${mj.mensajeSofein && activeRole === "admin" ? `<br>Enviado al proveedor: «${escHTML(mj.mensajeSofein)}»` : ""}</small>` : "";
    if (activeRole === "cliente") {
      if (mj && mj.estado !== "rechazada" && mj.estado !== "respondida") return `${pill}${msg}`;
      if (!clienteEditable) return mj ? `${pill}${msg}` : `<span class="selector-note-empty">—</span>`;
      return `${mj ? `${pill}${msg}` : ""}
        <details class="selector-quote-return mejora-details">
          <summary class="admin-quiet-button">${icon("refresh", 12)} Solicitar mejora de oferta</summary>
          <div class="selector-quote-return-form">
            <input class="create-exp-input" data-mejora-msg="${q.proveedorId}" placeholder="¿Qué debería mejorar? Ej: plazo o precio" />
            <button class="admin-primary-button" type="button" data-mejora-send="${q.proveedorId}" ${ref}>Enviar a SOFEIN</button>
          </div>
        </details>`;
    }
    if (!mj) return `<span class="selector-note-empty">—</span>`;
    return `${pill}${msg}${mj.estado === "pendiente_sofein" && open ? `
      <div class="mejora-actions">
        <textarea class="create-exp-input mejora-sofein-msg" rows="2" maxlength="600" data-mejora-sofein-msg="${q.proveedorId}" placeholder="Escribe lo que SOFEIN pide al proveedor">${escHTML(mj.mensajeSofein || "")}</textarea>
        ${renderVisibilityHint("solo este proveedor")}
        <button class="admin-primary-button" type="button" data-mejora-forward="${q.proveedorId}" ${ref}>${icon("check", 12)} Enviar al proveedor</button>
        <details class="selector-quote-return">
          <summary class="admin-quiet-button">${icon("x", 12)} Rechazar</summary>
          <div class="selector-quote-return-form">
            <input class="create-exp-input" data-mejora-reject-msg="${q.proveedorId}" placeholder="Motivo para el cliente" />
            <button class="admin-primary-button" type="button" data-mejora-reject="${q.proveedorId}" ${ref}>Enviar</button>
          </div>
        </details>
      </div>` : ""}`;
  }

  function renderSelectorProveedoresView(expId = "SFN-2026-K9M2") {
    const exp = getActiveExpediente(expId);
    const sum = getSelectorSuministro(exp);
    if (sum) activeDossierSuministroId = sum.id;
    const selectorKey = `${activeRole}/${sum ? sum.id : exp.id}`;
    if (selectorKey !== lastSelectorSumId) {
      lastSelectorSumId = selectorKey;
      selectorViewStep = null;
    }
    if (pendingSelectorStep) { selectorViewStep = pendingSelectorStep; pendingSelectorStep = null; }
    const matching = ensureSuministroMatching(exp, sum);
    const isRoleAdmin = activeRole === "admin";
    const isRoleCliente = activeRole === "cliente";
    const isRoleProveedor = activeRole === "proveedor";
    const ref = `data-exp-id="${exp.id}" data-sum-id="${sum ? sum.id : ""}"`;
    const sumTitle = sum ? `${sum.id} (${sum.tipo})` : exp.id;

    const breadcrumbHTML = `
      <div class="dossier-breadcrumb" style="margin-bottom:14px">
        ${isRoleProveedor ? `<a href="#proveedor/cotizaciones">← Volver a cotizaciones</a> /` : `<a href="#${activeRole}/estudios">← Volver a estudios</a> /
        <a href="#${activeRole}/estudios/${exp.id}${sum ? `?sumId=${sum.id}` : ""}">${exp.id}</a> /`}
        <span>${isRoleProveedor || isConvencional(exp) ? "Cotización" : "Selector de Proveedores"} · ${sumTitle}</span>
      </div>
    `;

    // ------------------------------------------------------------
    // PROVEEDOR: su cotización para este suministro
    // ------------------------------------------------------------
    if (isRoleProveedor) {
      const myPrv = DIRECTORIO_PROVEEDORES.find(p => p.id === SELECTOR_MY_PROVIDER_ID);
      const q = matching.cotizaciones[SELECTOR_MY_PROVIDER_ID];
      const estado = getQuoteEstado(matching, SELECTOR_MY_PROVIDER_ID);
      const hasOffer = estado && estado !== "pendiente";
      const isClosed = estado === "rechazada" || estado === "adjudicada";
      const units = getSumUnidadesNum(sum);
      const myConf = getProveedorConformidades(myPrv, sum);
      const allConf = [...new Set([...myConf, ...getActiveConformidades().map(c => c.nombre)])];
      const committed = new Set(q?.conformidades || myConf);
      const diff = hasOffer ? getQuoteDeliveryDiff(q, sum) : null;

      return `
        <div class="selector-view-wrap" style="max-width:980px;margin:0 auto">
          ${breadcrumbHTML}
          <div class="admin-view-head" style="margin-bottom:14px"><div><h1>Cotización</h1></div></div>
          ${renderSelectorSumInfoHTML(exp, sum)}

          ${!estado ? `
            <div class="reg-empty-card"><p>SOFEIN no te ha pedido cotización para este suministro.</p></div>
          ` : `
            ${matching.notasAdminProveedores ? `
              <section class="selector-note-box is-readonly" style="margin-bottom:14px">
                <span class="selector-note-label">${icon("info", 13)} Indicaciones de SOFEIN para esta cotización</span>
                <p class="selector-note-text">${escHTML(matching.notasAdminProveedores)}</p>
              </section>` : ""}
            ${(matching.indicacionesPorProveedor || {})[SELECTOR_MY_PROVIDER_ID] ? `
              <section class="selector-note-box is-readonly" style="margin-bottom:14px">
                <span class="selector-note-label">${icon("info", 13)} Indicación de SOFEIN solo para ti</span>
                <p class="selector-note-text">${escHTML(matching.indicacionesPorProveedor[SELECTOR_MY_PROVIDER_ID])}</p>
              </section>` : ""}
            ${q && q.validacion === "devuelta" ? `
              <div class="provider-request-banner is-returned">
                ${icon("alert", 18)}
                <div>
                  <strong>SOFEIN te ha devuelto la oferta para que la revises</strong>
                  <p>${escHTML(q.motivoDevolucion || "")}</p>
                  <small>Corrígela abajo y vuelve a enviarla.</small>
                </div>
              </div>` : ""}
            ${matching.mejoras && matching.mejoras[SELECTOR_MY_PROVIDER_ID] && matching.mejoras[SELECTOR_MY_PROVIDER_ID].estado === "enviada" ? `
              <div class="provider-request-banner is-returned">
                ${icon("refresh", 18)}
                <div>
                  <strong>SOFEIN te pide mejorar la oferta</strong>
                  <p>${escHTML(matching.mejoras[SELECTOR_MY_PROVIDER_ID].mensajeSofein || matching.mejoras[SELECTOR_MY_PROVIDER_ID].mensaje)}</p>
                  <small>Actualiza tu oferta abajo y vuelve a enviarla.</small>
                </div>
              </div>` : ""}
            ${estado === "pendiente" ? `
              <div class="provider-request-banner">
                ${icon("inbox", 18)}
                <div>
                  <strong>Tienes una petición de cotización de un cliente</strong>
                  <p>${escHTML(cantidadTexto(sum.unidades, sum.tipo))} de ${escHTML(sum.tipo || "")}${sum.descripcion ? ` (${escHTML(sum.descripcion)})` : ""} · fecha solicitada ${escHTML(sum.fechaEntrega || "—")}. Rellena tu oferta abajo y envíala a SOFEIN.</p>
                </div>
              </div>` : ""}
            <section class="selector-quote-status">
              <div class="selector-quote-status-head">
                <span class="reg-section-label">Estado de la oferta</span>
                ${renderQuoteEstadoBadge(estado)}
              </div>
              ${hasOffer ? `
                <div class="selector-info-grid">
                  <div class="selector-info-item"><span>Precio unitario</span><strong>${formatEuroUnit(q.precioUnitario)}</strong></div>
                  ${renderQuoteTotalItems(q)}
                  <div class="selector-info-item"><span>Plazo de entrega</span><strong>${formatIsoDateEs(q.fechaEntregaIso)}${diff ? ` <span class="dossier-chip ${diff.cls}" style="font-size:0.66rem">${diff.text}</span>` : ""}</strong></div>
                  <div class="selector-info-item"><span>Condiciones de pago</span><strong>${escHTML(q.condicionesPago)}</strong></div>
                  <div class="selector-info-item"><span>Validez de la oferta</span><strong>${q.validezDias} días naturales</strong></div>
                  <div class="selector-info-item is-wide"><span>Cumplimientos comprometidos</span>${renderConformidadTags(q.conformidades)}</div>
                  ${q.anotaciones ? `<div class="selector-info-item is-wide"><span>Anotaciones / Condicionantes</span><p class="selector-note-text">${escHTML(q.anotaciones)}</p></div>` : ""}
                </div>
              ` : `<p class="reg-empty">Todavía no has enviado tu oferta.</p>`}
            </section>

            <form id="providerQuoteForm" ${ref} class="selector-quote-form">
              <h2>Enviar/Actualizar Oferta</h2>
              <div class="create-exp-grid-3" style="margin-bottom:14px">
                <label class="create-exp-label">
                  <span>Precio unitario (€)</span>
                  <input type="number" class="create-exp-input" id="quoteUnitPrice" min="0.01" step="0.01" required value="${hasOffer ? q.precioUnitario : ""}" ${isClosed ? "disabled" : ""} placeholder="Ej: 33,50" />
                </label>
                <label class="create-exp-label">
                  <span>Precio total (${escHTML(cantidadTexto(sum.unidades, sum.tipo))})</span>
                  <input type="text" class="create-exp-input" id="quoteTotalPrice" readonly data-units="${units}" value="${hasOffer ? formatEuro(q.precioTotal) : ""}" placeholder="Se calcula solo" style="opacity:0.85;cursor:not-allowed" />
                </label>
                <label class="create-exp-label">
                  <span>Plazo de entrega</span>
                  <input type="date" class="create-exp-input" id="quoteDeliveryDate" required value="${hasOffer ? q.fechaEntregaIso : (sum.fechaEntregaIso || "")}" ${isClosed ? "disabled" : ""} />
                </label>
              </div>
              <div class="create-exp-grid-2" style="margin-bottom:14px">
                <label class="create-exp-label">
                  <span>Condiciones de pago</span>
                  <select class="create-exp-select" id="quotePaymentCond" ${isClosed ? "disabled" : ""}>
                    ${[...new Set([...(hasOffer ? [q.condicionesPago] : []), getProveedorCondiciones(myPrv, sum).condicionesPago, ...PAYMENT_OPTIONS])].filter(x => x && x !== "—").map(o => `<option value="${escHTML(o)}" ${hasOffer && q.condicionesPago === o ? "selected" : ""}>${escHTML(o)}</option>`).join("")}
                  </select>
                </label>
                <label class="create-exp-label">
                  <span>Validez de la oferta (días naturales, mínimo ${QUOTE_MIN_VALIDEZ_DIAS})</span>
                  <input type="number" class="create-exp-input" id="quoteValidity" min="${QUOTE_MIN_VALIDEZ_DIAS}" step="1" required value="${hasOffer ? q.validezDias : QUOTE_MIN_VALIDEZ_DIAS}" ${isClosed ? "disabled" : ""} />
                </label>
              </div>
              <div style="margin-bottom:16px">
                <span class="create-exp-label" style="margin-bottom:8px">Cumplimientos a los que te comprometes</span>
                <div class="selector-conf-picker">
                  ${allConf.map(c => `
                    <label class="selector-conf-option">
                      <input type="checkbox" name="quoteConf" value="${escHTML(c)}" ${committed.has(c) ? "checked" : ""} ${isClosed ? "disabled" : ""} />
                      <span>${icon("shield", 12)} ${escHTML(c)}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
              ${isConvencional(exp) || isClosed ? "" : `
              <div class="quote-services">
                ${renderServiciosEditorHTML(q?.servicios || [], { texto: "Añade aparte lo que cobres además del suministro: transporte, logística, tratamiento de la madera…", visible: "SOFEIN y el cliente, en la comparativa" })}
                <p class="quote-services-total" id="quoteServicesTotal" aria-live="polite"></p>
              </div>`}
              <label class="create-exp-label" style="margin-bottom:16px">
                <span>Anotaciones / Condicionantes ${renderVisibilityHint("SOFEIN y el cliente, en la comparativa")}</span>
                <small class="selector-note-hint">¿Algún comentario, condicionante o compromiso adicional que quieras indicar en tu oferta?</small>
                <textarea class="create-exp-input" id="quoteNotes" rows="3" maxlength="1500" ${isClosed ? "disabled" : ""} placeholder="Ej: precio sujeto a pedido mínimo de 5.000 uds; transporte incluido hasta 300 km" style="height:auto;padding:9px 12px;resize:vertical">${escHTML(q?.anotaciones || "")}</textarea>
              </label>
              <div class="selector-quote-form-foot">
                <span>${hasOffer ? `Última cotización remitida: ${q.fechaEnvio}` : "Todavía no has remitido ninguna cotización"}</span>
                ${isClosed ? `<span class="dossier-chip">${estado === "adjudicada" ? "Oferta adjudicada" : "Oferta no adjudicada"}</span>` : `
                  <button class="admin-primary-button" type="submit">${icon("check", 14)} Enviar/Actualizar Cotización</button>
                `}
              </div>
            </form>
          `}
        </div>
      `;
    }

    // ------------------------------------------------------------
    // SOFEIN y CLIENTE: selector en 4 pasos
    // ------------------------------------------------------------
    const conv = isConvencional(exp);
    const STEPS = getSelectorSteps(exp);
    // Pasos internos de SOFEIN que el cliente no ve: la búsqueda (B) o búsqueda y selección (convencional)
    const clientFirstIdx = conv ? 2 : 1;
    const stateIdx = matching.faseSelector === "adjudicado" ? STEPS.length : Math.max(0, STEPS.findIndex(s => s.id === matching.faseSelector));
    let viewIdx = selectorViewStep !== null ? STEPS.findIndex(s => s.id === selectorViewStep) : -1;
    // Convencional: SOFEIN prepara la oferta del estudio en cuanto haya una cotización validada, aunque sea de otro suministro
    const isReachable = idx => idx <= stateIdx || (isRoleAdmin && STEPS[idx].id === "oferta_cliente" && canPrepararConvOferta(exp));
    if (viewIdx < 0 || !isReachable(viewIdx)) viewIdx = Math.min(stateIdx, STEPS.length - 1);
    if (isRoleCliente && viewIdx < clientFirstIdx) viewIdx = clientFirstIdx;
    const viewStep = matching.faseSelector === "adjudicado" && selectorViewStep === null ? "adjudicado" : STEPS[viewIdx].id;

    // La oferta es del estudio entero: ahí no se enseña la ficha de un suministro
    const isOfertaView = conv && (isRoleCliente || viewStep === "oferta_cliente" || viewStep === "adjudicado");

    const stepperHTML = STEPS.map((step, idx) => {
      const clientHidden = isRoleCliente && idx < clientFirstIdx;
      const reachable = isReachable(idx) && !clientHidden;
      const isActive = viewStep === step.id;
      const isDone = idx < stateIdx;
      return `
        <div class="selector-substep ${isActive ? "is-active" : isDone ? "is-done" : ""} ${clientHidden ? "is-disabled-client" : ""}" ${reachable ? `data-switch-selector-step="${step.id}" ${ref} style="cursor:pointer"` : `style="cursor:default;opacity:${clientHidden ? 0.38 : 0.6}"`} title="${clientHidden ? "Paso interno de SOFEIN" : step.title}">
          <span class="selector-substep-num">${isDone ? icon("check", 13) : step.num}</span>
          <div class="selector-substep-text"><strong>${step.title}</strong></div>
        </div>
      `;
    }).join("");

    const candidates = getSelectorCandidates(sum);
    const prvById = id => DIRECTORIO_PROVEEDORES.find(p => p.id === id);
    let contentHTML = "";

    // 1. Búsqueda (SOFEIN)
    if (viewStep === "preseleccion") {
      const pre = new Set(matching.proveedoresPreseleccionadosPorAdmin);
      const editable = isRoleAdmin && matching.faseSelector === "preseleccion";
      contentHTML = `
        <div class="selector-cards-grid">
          ${candidates.map(prv => renderSelectorProviderCard(prv, sum, `
            <label class="selector-include-check">
              <input type="checkbox" data-preselect-prv="${prv.id}" ${ref} ${pre.has(prv.id) ? "checked" : ""} ${editable ? "" : "disabled"} />
              <span>${conv ? "Pedir cotización" : "Incluir en la preselección"}</span>
            </label>
          `, isRoleAdmin ? renderPrvNotesHTML(prv, matching, ref, { comentario: conv ? "off" : (editable ? "edit" : "read"), indicacion: conv ? (editable ? "edit" : "read") : "off" }) : "")).join("")}
        </div>
        ${conv ? renderSelNoteBox({ field: "notasAdminProveedores", ref, editable,
            label: "Indicaciones de SOFEIN para los proveedores",
            hint: "Se incluirán en la petición de cotización que reciba cada proveedor.",
            visibility: "todos los proveedores a los que se pida oferta",
            placeholder: "Ej: indicar el plazo por tramos; incluir transporte y descarga a pie de vía", value: matching.notasAdminProveedores }) : ""}
        ${conv ? selectorActionBar(
          "Pedir cotización a los proveedores marcados",
          "Proceso convencional: el cliente no elige proveedores. SOFEIN pide las cotizaciones y le envía una única oferta para todo el estudio.",
          editable ? `<button class="admin-primary-button" id="convRequestQuotesBtn" ${ref} type="button">${icon("file", 14)} Pedir cotizaciones</button>` : `<span class="dossier-chip complete">Cotizaciones solicitadas</span>`
        ) : selectorActionBar(
          "Validar la búsqueda de proveedores para la preselección",
          "Al validar, el cliente recibirá aviso para preseleccionar a quién solicitar cotización",
          editable ? `<button class="admin-primary-button" id="approvePreselectionBtn" ${ref} type="button">${icon("check", 14)} Validar</button>` : `<span class="dossier-chip complete">Búsqueda validada</span>`
        )}
      `;
    }

    // 2. Preselección (Cliente elige a quién pedir cotización; SOFEIN confirma y pide las ofertas)
    else if (viewStep === "seleccion_cliente") {
      if (matching.faseSelector === "preseleccion") {
        contentHTML = `<div class="reg-empty-card"><p>SOFEIN está buscando proveedores para este suministro.</p><span>Recibirás un aviso cuando puedas preseleccionarlos.</span></div>`;
      } else {
        const sel = new Set(matching.preseleccionCliente || matching.proveedoresSeleccionadosPorCliente);
        const open = matching.faseSelector === "seleccion_cliente";
        const clienteEditable = isRoleCliente && open && !matching.seleccionClienteEnviada;
        const adminEditable = isRoleAdmin && open;
        const preselected = matching.proveedoresPreseleccionadosPorAdmin.map(prvById).filter(Boolean);
        // Ángel, 10 dic: tras la preselección del cliente, SOFEIN puede ajustar a quién pide oferta
        const adminAjusta = adminEditable && matching.seleccionClienteEnviada;
        const solicitud = new Set(matching.solicitudSofein || matching.proveedoresSeleccionadosPorCliente);
        contentHTML = `
          <div class="selector-cards-grid">
            ${preselected.map(prv => renderSelectorProviderCard(prv, sum, `
              ${isRoleCliente ? `<label class="selector-include-check">
                <input type="checkbox" data-client-select-prv="${prv.id}" ${ref} ${sel.has(prv.id) ? "checked" : ""} ${clienteEditable ? "" : "disabled"} />
                <span>Pedir cotización</span>
              </label>` : `${sel.has(prv.id) && matching.seleccionClienteEnviada
                ? `<span class="dossier-chip complete preselected-by-client">${icon("check", 12)} Preseleccionado por el cliente</span>`
                : `<span class="dossier-chip">${matching.seleccionClienteEnviada ? "No preseleccionado por el cliente" : "Pendiente del cliente"}</span>`}
              ${adminAjusta ? `<label class="selector-include-check">
                <input type="checkbox" data-admin-request-prv="${prv.id}" ${ref} ${solicitud.has(prv.id) ? "checked" : ""} />
                <span>Pedir cotización</span>
              </label>` : ""}`}
            `, isRoleAdmin ? renderPrvNotesHTML(prv, matching, ref, { comentario: open ? "edit" : "read", indicacion: open ? "edit" : "read" })
              : renderPrvNotesHTML(prv, matching, ref, { comentario: "read" }))).join("")}
          </div>
          ${conv ? "" : renderProveedorPropioHTML(matching, ref, { clienteEditable, adminEditable })}
          ${renderSelNoteBox({ field: "comentariosClientePreseleccion", ref, editable: clienteEditable,
              hidden: isRoleAdmin && !matching.comentariosClientePreseleccion,
              label: isRoleCliente ? "¿Algún otro requisito que considere imprescindible a la hora de elegir proveedor?" : "Requisitos adicionales indicados por el cliente",
              placeholder: "Ej: experiencia previa en obras de Adif; entrega en dos tramos" , value: matching.comentariosClientePreseleccion, visibility: "SOFEIN y tú" })}
          ${isRoleAdmin ? renderSelNoteBox({ field: "notasAdminProveedores", ref, editable: open,
              label: "Indicaciones de SOFEIN para los proveedores",
              hint: "Se incluirán en la petición de cotización que reciba cada proveedor. El cliente no las ve.",
              visibility: "todos los proveedores a los que se pida oferta",
              placeholder: "Ej: indicar el plazo por tramos; incluir transporte y descarga a pie de vía", value: matching.notasAdminProveedores }) : ""}
          ${selectorActionBar(
            "Confirmación de preselección y petición de ofertas",
            isRoleCliente ? "Se avisará a SOFEIN para que valide la preselección y pida las cotizaciones" : matching.seleccionClienteEnviada ? "Por defecto se pide oferta a los que eligió el cliente; puedes añadir o quitar proveedores antes de enviar" : "Podrás pedir las cotizaciones cuando el cliente confirme su preselección",
            !open ? `<span class="dossier-chip complete">Ofertas solicitadas</span>`
              : isRoleCliente ? (matching.seleccionClienteEnviada
                ? `<span class="dossier-chip info">Preselección enviada a SOFEIN</span>`
                : `<button class="admin-primary-button" id="requestClientQuotesBtn" ${ref} type="button">${icon("file", 14)} Confirmar preselección y solicitar ofertas</button>`)
              : `${matching.seleccionClienteEnviada ? `<span class="dossier-chip info">El cliente ha enviado su preselección</span>` : `<span class="dossier-chip">El cliente aún no ha enviado su preselección</span>`}
                 <button class="admin-primary-button" id="emitRfqOrdersBtn" ${ref} type="button" ${matching.seleccionClienteEnviada ? "" : "disabled title=\"Espera a que el cliente confirme su preselección\""}>${icon("file", 14)} Confirmar preselección y solicitar ofertas</button>`
          )}
        `;
      }
    }

    // 3. Cotización
    else if (viewStep === "peticion_cotizaciones") {
      const pedidos = matching.proveedoresSeleccionadosPorCliente.map(prvById).filter(Boolean);
      const open = matching.faseSelector === "peticion_cotizaciones";
      if (isRoleCliente) {
        contentHTML = `
          <div class="selector-quote-list">
            ${pedidos.map(prv => `
              <div class="selector-quote-row">
                <div><strong>${escHTML(prv.nombre)}</strong><small>${escHTML(prv.sede)}</small></div>
                <span class="dossier-chip ${open ? "pending" : "complete"}">${open ? "En espera" : "Oferta validada"}</span>
              </div>
            `).join("")}
          </div>
          ${selectorActionBar("Ofertas en espera", "SOFEIN validará las ofertas recibidas y pasarás directamente a 4. Selección", `<span class="dossier-chip info">${open ? "Pendiente de SOFEIN" : "Validadas"}</span>`)}
        `;
      } else {
        const canManage = isRoleAdmin && canGestionarOfertas(matching);
        const received = pedidos.filter(prv => getQuoteEstado(matching, prv.id) !== "pendiente");
        contentHTML = `
          ${canManage && received.length < pedidos.length ? `
            <div style="display:flex;justify-content:flex-end;margin-bottom:10px">
              <button class="admin-quiet-button" type="button" id="simulateAllQuotesBtn" ${ref}>${icon("check", 13)} Simular recepción de las ofertas pendientes</button>
            </div>
          ` : ""}
          ${matching.notasAdminProveedores ? `
            <section class="selector-note-box is-readonly" style="margin-bottom:12px">
              <span class="selector-note-label">${icon("info", 13)} Indicaciones enviadas a los proveedores</span>
              <p class="selector-note-text">${escHTML(matching.notasAdminProveedores)}</p>
            </section>` : ""}
          <div class="selector-quote-list">
            ${pedidos.map(prv => {
              const q = matching.cotizaciones[prv.id];
              const estado = getQuoteEstado(matching, prv.id);
              const diff = estado !== "pendiente" ? getQuoteDeliveryDiff(q, sum) : null;
              return `
                <article class="selector-quote-card">
                  <div class="selector-quote-card-head">
                    <div><strong>${escHTML(prv.nombre)}</strong><small>${escHTML(prv.sede)} · CIF ${prv.cif}</small>${renderNotaInternaHint(prv)}</div>
                    ${estado === "pendiente" ? `<span class="dossier-chip pending">Pendiente de respuesta</span>` : renderQuoteEstadoBadge(estado)}
                  </div>
                  ${estado !== "pendiente" && q.validacion ? `
                    <div class="selector-quote-validation is-${q.validacion}">
                      ${q.validacion === "validada" ? `${icon("check", 13)} Oferta validada por SOFEIN` : `<span>${icon("alert", 13)} Devuelta al proveedor</span><em class="quote-return-comment">«${escHTML(q.motivoDevolucion || "")}»</em>`}
                    </div>` : ""}
                  ${estado !== "pendiente" && q.devolucionAtendida ? `<div class="selector-quote-validation is-updated">${icon("info", 13)} Oferta actualizada tras la devolución («${escHTML(q.devolucionAtendida)}»)</div>` : ""}
                  ${estado !== "pendiente" ? `
                    <div class="selector-info-grid">
                      <div class="selector-info-item"><span>Precio unitario</span><strong>${formatEuroUnit(q.precioUnitario)}</strong></div>
                      ${renderQuoteTotalItems(q)}
                      <div class="selector-info-item"><span>Plazo de entrega</span><strong>${formatIsoDateEs(q.fechaEntregaIso)}${diff ? ` <span class="dossier-chip ${diff.cls}" style="font-size:0.66rem">${diff.text}</span>` : ""}</strong></div>
                      <div class="selector-info-item"><span>Condiciones de pago</span><strong>${escHTML(q.condicionesPago)}</strong></div>
                      <div class="selector-info-item"><span>Validez de la oferta</span><strong class="${q.validezDias < QUOTE_MIN_VALIDEZ_DIAS ? "is-warning-text" : ""}">${q.validezDias} días naturales</strong></div>
                      <div class="selector-info-item is-wide"><span>Cumplimientos a los que se compromete</span>${renderConformidadTags(q.conformidades)}</div>
                      <div class="selector-info-item is-wide"><span>Anotaciones / Condicionantes</span>${q.anotaciones ? `<p class="selector-note-text">${escHTML(q.anotaciones)}</p>` : `<em class="selector-note-empty">Sin anotaciones</em>`}</div>
                    </div>
                    ${canManage && q.validacion !== "devuelta" && (open || q.validacion !== "validada") ? `
                      <div class="selector-quote-actions">
                        ${q.validacion === "validada"
                          ? `<button class="admin-quiet-button" type="button" data-quote-unvalidate="${prv.id}" ${ref}>${icon("x", 12)} Quitar validación</button>`
                          : `<button class="admin-primary-button" type="button" data-quote-validate="${prv.id}" ${ref}>${icon("check", 13)} Validar esta oferta</button>`}
                        <details class="selector-quote-return">
                          <summary class="admin-quiet-button">${icon("alert", 12)} Devolver al proveedor</summary>
                          <div class="selector-quote-return-form">
                            <input class="create-exp-input" data-quote-return-msg="${prv.id}" placeholder="¿Qué debe cambiar? Ej: falta el plazo de entrega por tramos" />
                            <button class="admin-primary-button" type="button" data-quote-return="${prv.id}" ${ref}>Enviar</button>
                          </div>
                        </details>
                      </div>
                    ` : ""}
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
          ${canManage ? renderAddProvidersHTML(matching, sum, ref) : ""}
          ${conv ? renderConvOfertaBar(exp, sum, matching, ref) : (() => {
            const validated = received.filter(prv => (matching.cotizaciones[prv.id] || {}).validacion === "validada").length;
            return selectorActionBar(
              "Enviar ofertas al cliente",
              "Valida cada oferta por separado (o devuélvela al proveedor si falta algo). Solo las validadas llegan a la comparativa del cliente.",
              !open ? `<span class="dossier-chip complete">Ofertas enviadas al cliente</span>`
                : validated ? `<button class="admin-primary-button" id="goToComparisonBtn" ${ref} type="button">${icon("check", 14)} Enviar al cliente ${validated === 1 ? "la oferta validada" : `las ${validated} ofertas validadas`}</button>`
                : received.length ? `<span class="dossier-chip">Valida al menos una oferta</span>`
                : `<span class="dossier-chip">Esperando ofertas</span>`
            );
          })()}
        `;
      }
    }

    // 4. Selección (comparativa)
    else if (viewStep === "comparativa") {
      const quotes = matching.proveedoresSeleccionadosPorCliente
        .map(id => matching.cotizaciones[id])
        .filter(q => q && q.estado !== "pendiente" && (q.validacion === "validada" || (q.validacion === undefined && !matching.soloValidadas)));
      const winnerQ = quotes.find(q => q.nombre === matching.proveedorAdjudicado) || null;
      const open = matching.faseSelector === "comparativa";
      const clienteEditable = isRoleCliente && open && !matching.adjudicacionConfirmadaCliente;
      const reqSet = new Set(matching.requisitosExigidosCliente || []);
      const col = (q, html) => `<td class="${q.nombre === matching.proveedorAdjudicado ? "is-winner" : ""}">${html}</td>`;
      const row = (label, fn) => `<tr><td class="selector-matrix-label">${label}</td>${quotes.map(q => col(q, fn(q))).join("")}</tr>`;

      contentHTML = `
        <div class="selector-matrix-wrap">
          <table class="selector-matrix-table">
            <thead>
              <tr>
                <th style="width:170px">Proveedor</th>
                ${quotes.map(q => `
                  <th class="${q.nombre === matching.proveedorAdjudicado ? "is-winner" : ""}">
                    <strong>${escHTML(q.nombre)}</strong>
                    ${q.nombre === matching.proveedorAdjudicado ? `<span class="selector-winner-chip ${matching.faseSelector === "adjudicado" ? "is-awarded" : ""}">${icon("check", 12)} ${matching.faseSelector === "adjudicado" ? "Adjudicado" : isRoleCliente ? "Tu elección" : "Elegido por el cliente"}</span>` : ""}
                  </th>
                `).join("")}
              </tr>
            </thead>
            <tbody>
              ${row("Sede", q => escHTML(q.sede))}
              ${row("CIF", q => q.cif)}
              ${row("Precio unitario", q => `<strong>${formatEuroUnit(q.precioUnitario)}</strong>`)}
              ${quotes.some(q => (q.servicios || []).length) ? `
                ${row("Precio del suministro", q => `<strong>${formatEuro(q.precioTotal)}</strong>`)}
                ${row("Servicios adicionales", q => (q.servicios || []).length ? `<div class="servicios-read">${renderServiciosReadHTML(q.servicios)}</div>` : `<span class="selector-note-empty">Ninguno</span>`)}` : ""}
              ${row("Precio total", q => `<strong class="selector-quote-price">${formatEuro(getQuoteTotal(q))}</strong>`)}
              ${row("Plazo de entrega", q => { const d = getQuoteDeliveryDiff(q, sum); return `${formatIsoDateEs(q.fechaEntregaIso)}${d ? `<br><span class="dossier-chip ${d.cls}" style="font-size:0.66rem">${d.text}</span>` : ""}`; })}
              ${row("Condiciones de pago", q => escHTML(q.condicionesPago))}
              ${row("Validez de la oferta", q => `<span class="${q.validezDias < QUOTE_MIN_VALIDEZ_DIAS ? "is-warning-text" : ""}">${q.validezDias} días naturales</span>`)}
              ${row("Cumplimientos", q => renderConformidadTags(q.conformidades))}
              ${row("Anotaciones / Condicionantes", q => q.anotaciones ? `<span class="selector-note-text">${escHTML(q.anotaciones)}</span>` : `<span class="selector-note-empty">—</span>`)}
              ${(isRoleCliente || isRoleAdmin) && (open || Object.keys(matching.mejoras || {}).length) ? row("Mejora de oferta", q => renderMejoraCell(matching, q, ref, { open, clienteEditable })) : ""}
              ${isRoleCliente ? row("", q => `
                <button class="admin-primary-button selector-choose-btn ${q.nombre === matching.proveedorAdjudicado ? "is-chosen" : ""}" type="button" data-select-winning-prv="${escHTML(q.nombre)}" ${ref} ${clienteEditable ? "" : "disabled"}>
                  ${q.nombre === matching.proveedorAdjudicado ? `${icon("check", 14)} Elegido` : "Elegir este proveedor"}
                </button>
              `) : ""}
            </tbody>
          </table>
        </div>

        ${renderSelNoteBox({ field: "comentariosClienteSeleccion", ref, editable: clienteEditable,
            hidden: !isRoleCliente && !matching.comentariosClienteSeleccion,
            label: isRoleCliente ? "¿Algún otro requisito que considere imprescindible a la hora de elegir este proveedor?" : "Requisitos adicionales indicados por el cliente",
            placeholder: "Ej: confirmar disponibilidad de camión grúa en obra", value: matching.comentariosClienteSeleccion, visibility: "SOFEIN y tú" })}

        <section class="selector-reqs-box">
          <strong>Requisitos contractuales exigibles al proveedor</strong>
          <small>${isRoleCliente ? "Elige cuáles de los cumplimientos que ofrece el proveedor elegido deben exigirse en el pedido." : "Elegidos por el cliente entre los cumplimientos que ofrece el proveedor."}</small>
          ${winnerQ ? `
            <div class="selector-conf-picker">
              ${(winnerQ.conformidades || []).map(c => clienteEditable ? `
                <label class="selector-conf-option">
                  <input type="checkbox" data-req-exigible-check="${escHTML(c)}" ${ref} ${reqSet.has(c) ? "checked" : ""} />
                  <span>${icon("shield", 12)} ${escHTML(c)}</span>
                </label>
              ` : `<span class="selector-homologation-chip ${reqSet.has(c) ? "is-required" : "is-muted"}">${icon(reqSet.has(c) ? "check" : "shield", 12)} ${escHTML(c)}${reqSet.has(c) ? "" : " · no exigido"}</span>`).join("")}
            </div>
          ` : `<p class="reg-empty">${isRoleCliente ? "Elige primero un proveedor en la tabla." : "El cliente todavía no ha elegido proveedor."}</p>`}
        </section>

        ${isRoleCliente
          ? selectorActionBar("Confirmar adjudicación", "Al confirmar, SOFEIN validará la selección y se formalizará el pedido entre cliente y proveedor",
              !open ? `<span class="dossier-chip complete">Adjudicación validada</span>`
                : matching.adjudicacionConfirmadaCliente ? `<span class="dossier-chip info">Enviada a SOFEIN</span>`
                : `<button class="admin-primary-button" id="confirmAwardBtn" ${ref} type="button" ${winnerQ ? "" : "disabled"}>${icon("award", 14)} Confirmar adjudicación</button>`)
          : selectorActionBar("Validar la adjudicación", "Al validar, se formalizará el pedido entre cliente y proveedor",
              !open ? `<span class="dossier-chip complete">Pedido formalizado</span>`
                : matching.adjudicacionConfirmadaCliente ? `<button class="admin-primary-button" id="formalizePedidoBtn" ${ref} type="button">${icon("check", 14)} Validar adjudicación</button>`
                : `<span class="dossier-chip">Esperando la confirmación del cliente</span>`)}
      `;
    }

    // 3. Oferta de SOFEIN al cliente (convencional)
    else if (viewStep === "oferta_cliente") {
      contentHTML = isRoleAdmin && canPrepararConvOferta(exp) && !getConvOferta(exp) ? renderConvOfertaForm(exp) : renderConvOfertaClienteHTML(exp, matching, ref);
    }

    // Selección terminada
    else if (viewStep === "adjudicado" && conv) {
      contentHTML = `
        ${getConvOferta(exp) ? renderConvOfertaClienteHTML(exp, matching, ref) : `
          <div class="selector-awarded-card">
            <span class="dossier-chip complete">✓ Oferta aceptada por el cliente</span>
            <h2>${isRoleCliente ? "Oferta de SOFEIN Digital aceptada" : `Proveedor elegido por SOFEIN: ${escHTML(matching.proveedorAdjudicado || sum?.proveedor || "—")}`}</h2>
          </div>`}
        <div style="display:flex;justify-content:flex-end;margin-top:16px">
          <button class="admin-primary-button" type="button" data-go="#${activeRole}/estudios/${exp.id}?sumId=${sum ? sum.id : ""}">${icon("arrow", 14)} Ir al estudio</button>
        </div>
      `;
    }
    else if (viewStep === "adjudicado") {
      const q = Object.values(matching.cotizaciones).find(x => x.nombre === matching.proveedorAdjudicado);
      contentHTML = `
        <div class="selector-awarded-card">
          <span class="dossier-chip complete">✓ Selección completada</span>
          <h2>Proveedor adjudicatario: ${escHTML(matching.proveedorAdjudicado || sum?.proveedor || "—")}</h2>
          ${q ? `
            <div class="selector-info-grid">
              ${renderQuoteTotalItems(q)}
              <div class="selector-info-item"><span>Plazo de entrega</span><strong>${formatIsoDateEs(q.fechaEntregaIso)}</strong></div>
              <div class="selector-info-item"><span>Condiciones de pago</span><strong>${escHTML(q.condicionesPago)}</strong></div>
              <div class="selector-info-item is-wide"><span>Requisitos contractuales exigidos</span>${renderConformidadTags(matching.requisitosExigidosCliente)}</div>
            </div>
          ` : ""}
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:16px">
            <button class="admin-quiet-button" type="button" data-switch-selector-step="comparativa" ${ref}>${icon("table", 14)} Ver la comparativa</button>
            <button class="admin-primary-button" type="button" data-go="#${activeRole}/estudios/${exp.id}?sumId=${sum ? sum.id : ""}">${icon("arrow", 14)} Ir al estudio</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="selector-view-wrap" style="max-width:1200px;margin:0 auto">
        ${breadcrumbHTML}
        <div class="admin-view-head" style="margin-bottom:14px"><div><h1>${isOfertaView ? "Oferta de SOFEIN" : conv ? "Cotización" : "Selector de Proveedores"}</h1></div></div>
        ${isOfertaView ? "" : renderSelectorSumInfoHTML(exp, sum)}
        <div class="selector-stepper-wrap">${stepperHTML}</div>
        ${contentHTML}
      </div>
    `;
  }

  // Cotizaciones del proveedor (todas las peticiones recibidas)
  function getProveedorContratos() {
    const out = [];
    SUMINISTROS.forEach(sum => {
      if ((sum.faseActual ?? 0) !== CONTRACT_PHASE) return;
      const exp = EXPEDIENTES.find(e => e.id === sum.expId);
      if (!exp) return;
      getSumContratos(exp, sum).forEach(c => {
        if (c.estado === "borrador" || !c.firmantes.includes("proveedor")) return;
        if (!String(c.partes.proveedor.nombre || "").toLowerCase().includes("iberrail")) return;
        out.push({ exp, sum, c });
      });
    });
    return out;
  }

  function renderProveedorCotizacionesView() {
    const rows = [];
    SUMINISTROS.forEach(sum => {
      const exp = EXPEDIENTES.find(e => e.id === sum.expId);
      if (!exp) return;
      const m = ensureSuministroMatching(exp, sum);
      const estado = getQuoteEstado(m, SELECTOR_MY_PROVIDER_ID);
      if (estado) rows.push({ exp, sum, estado });
    });
    const order = { pendiente: 0, enviada: 1, adjudicada: 2, rechazada: 3 };
    rows.sort((a, b) => order[a.estado] - order[b.estado]);
    return `
      <div class="admin-view-head"><div><h1>Cotizaciones</h1></div></div>
      ${rows.length ? `
        <section class="doc-clean-table-card">
          <div class="doc-clean-table-wrap">
            <table class="doc-clean-table quotes-table">
              <thead>
                <tr>
                  <th>Expediente</th>
                  <th>Suministro</th>
                  <th>Unidades</th>
                  <th>Cliente</th>
                  <th>Fecha solicitada</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(({ exp, sum, estado }) => `
                  <tr>
                    <td><span class="dossier-sum-code">${exp.id}</span></td>
                    <td><strong>${escHTML(sum.tipo)}</strong><br><small style="color:var(--entity-muted)">${sum.id}</small></td>
                    <td>${escHTML(sum.unidades || "—")}</td>
                    <td>${escHTML(partyNameFor(exp, "cliente", sum.cliente || exp.cliente))}</td>
                    <td><span class="doc-tbl-date">${sum.fechaEntrega || "—"}</span></td>
                    <td>${renderQuoteEstadoBadge(estado)}</td>
                    <td><button class="admin-primary-button" type="button" data-go="#proveedor/selector/${exp.id}?sum=${sum.id}" style="white-space:nowrap">${icon("file", 13)} Abrir Cotización</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : `<div class="reg-empty-card"><p>No tienes peticiones de cotización.</p></div>`}
    `;
  }

  // Contratos del proveedor (fase Contrato del Estudio): los firma aquí, sin ver la página de Estudios.
  // Ángel/Guillermo, 10 dic: página propia en el menú del proveedor, separada de Cotizaciones.
  function renderProveedorContratosView() {
    const contratos = getProveedorContratos();
    return `
      <div class="admin-view-head"><div><h1>Contratos</h1></div></div>
      ${contratos.length ? `
        <section class="doc-clean-table-card">
          <div class="doc-clean-table-wrap">
            <table class="doc-clean-table quotes-table">
              <thead><tr><th>Contrato</th><th>Suministro</th><th>Contraparte</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                ${contratos.map(({ exp, sum, c }) => `
                  <tr>
                    <td><span class="dossier-sum-code">${escHTML(c.codigo)}</span></td>
                    <td><strong>${escHTML(sum.tipo)}</strong><br><small style="color:var(--entity-muted)">${sum.id} · ${escHTML(cantidadTexto(sum.unidades, sum.tipo))}</small></td>
                    <td>${escHTML(c.firmantes.includes("cliente") ? c.partes.cliente.nombre : SOFEIN_PARTE.nombre)}</td>
                    <td>${c.firmas.proveedor ? (isContratoFirmado(c) ? `<span class="entity-status complete"><i></i>Firmado</span>` : `<span class="entity-status review"><i></i>Firmado por ti · falta ${c.firmantes.includes("cliente") ? "el cliente" : "SOFEIN"}</span>`) : `<span class="entity-status pending"><i></i>Pendiente de tu firma</span>`}</td>
                    <td><button class="${c.firmas.proveedor ? "admin-quiet-button" : "admin-primary-button"}" type="button" data-contract-open="${sum.id}" data-contract-id="${c.id}" data-exp-id="${exp.id}" style="white-space:nowrap">${icon("file", 13)} ${c.firmas.proveedor ? "Ver contrato" : "Revisar y firmar"}</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : `<div class="reg-empty-card"><p>No tienes contratos pendientes ni firmados.</p></div>`}
    `;
  }

  /* ============================================================
     HELPERS DE SUMINISTROS, ICONOS, REGISTRO Y LÓGICA ESTANCA POR PERFILES
     ============================================================ */
  function getSuministroTypeIcon(tipo = "", desc = "") {
    const t = (String(tipo) + " " + String(desc)).toLowerCase();
    if (t.includes("traviesa")) return "route";
    if (t.includes("carril")) return "activity";
    if (t.includes("sujeci") || t.includes("fijaci") || t.includes("clip") || t.includes("tirafondo") || t.includes("placa") || t.includes("arandela") || t.includes("clavaz")) return "cog";
    if (t.includes("balasto") || t.includes("cantera") || t.includes("árido")) return "box";
    if (t.includes("desv") || t.includes("aparato") || t.includes("cruzamiento")) return "shield";
    return "packageCheck";
  }

  function isSuministroRelevantForRole(exp, sum, role) {
    if (!sum) return false;
    if (role === "admin" || role === "cliente" || role === "destinatario") return true;
    if (role === "proveedor") {
      const myEntity = (PLAYERS.proveedor && PLAYERS.proveedor.entity) || "IberRail";
      const myKey = myEntity.split(" ")[0].toLowerCase(); // "iberrail"
      const sumProv = String(sum.proveedor || "").toLowerCase();
      if (sumProv.includes(myKey)) return true;
      // Si el suministro está en fase de cotización (Por determinar) y el tipo encaja con las categorías del proveedor
      if (sumProv.includes("por determinar")) {
        const tipoLower = String(sum.tipo || "").toLowerCase();
        if (tipoLower.includes("traviesa") || tipoLower.includes("sujeci") || tipoLower.includes("fijaci") || tipoLower.includes("placa") || tipoLower.includes("desv")) {
          return true;
        }
      }
      return false;
    }
    return true;
  }

  function getRoleVisibleExpSuministros(exp, role = activeRole) {
    if (!exp) return [];
    const all = SUMINISTROS.filter(s => s.expId === exp.id);
    if (role === "proveedor") {
      const filtered = all.filter(s => isSuministroRelevantForRole(exp, s, "proveedor"));
      return filtered.length ? filtered : all.slice(0, 1);
    }
    return all;
  }

  // servicios: los que se suman aparte porque no están en el precio de ningún suministro
  function formatSuministrosBudgetSum(suministrosList, fallbackText = "0 €", servicios = []) {
    if (!suministrosList || !suministrosList.length) return fallbackText;
    // Convencional: el proveedor ve su coste, no el precio de SOFEIN al cliente
    const total = suministrosList.reduce((acc, s) => acc + parseEuros((activeRole === "proveedor" && s.costeProveedor) || s.presupuesto || "0"), 0);
    if (!total) return fallbackText;
    return formatEuro(sumaPrecios([{ precio: total }, ...servicios]));
  }

  function getNoticePhaseIdx(n) {
    if (typeof n.phaseIdx === "number") return n.phaseIdx;
    const cat = String(n.categoria || "").toLowerCase();
    const text = `${n.titulo || ""} ${n.descripcion || ""}`.toLowerCase();
    if (cat.includes("cotizaci") || cat.includes("preselecci") || text.includes("fase 2") || text.includes("selector")) return 1;
    if (cat.includes("cierre") || cat.includes("pasaporte") || text.includes("pasaporte") || text.includes("cerrado")) return 4;
    if (text.includes("fase 1") || text.includes("pliego inicial")) return 0;
    return EXP_FIRST_PHASE;
  }

  // Historial de actividad del expediente (solo SOFEIN). Cada entrada guarda fase y suministro para poder filtrar.
  function ensureExpedienteRegistroCambios(exp) {
    if (!exp) return [];
    if (Array.isArray(exp.registroCambios)) return exp.registroCambios;

    const faseActual = Math.min(exp.faseActual ?? 0, PHASES.length - 1);
    exp.registroCambios = [
      {
        id: `ACT-${exp.id.slice(-4)}-03`,
        fecha: "16 jun 2026 · 14:20",
        autor: "SOFEIN Admin",
        tipo: "Avance de fase",
        suministro: "General",
        fase: faseActual,
        titulo: `Actualización de fase activa a ${PHASES[faseActual]?.name || "Gestión del pedido"}`,
        detalle: "Verificación de hitos documentales y sincronización del cronograma de entregas."
      },
      {
        id: `ACT-${exp.id.slice(-4)}-02`,
        fecha: "12 jun 2026 · 10:05",
        autor: `Cliente (${exp.cliente})`,
        tipo: "Documentación",
        suministro: "SUM-01",
        fase: 0,
        titulo: "Validación de especificaciones técnicas y pliego base",
        detalle: "Pliego técnico revisado y permisos de lectura asignados a los actores del expediente."
      },
      {
        id: `ACT-${exp.id.slice(-4)}-01`,
        fecha: exp.fechaAlta || "10 jun 2026 · 09:00",
        autor: "SOFEIN Digital",
        tipo: "Alta de expediente",
        suministro: "General",
        fase: 0,
        titulo: `Apertura e inicialización del expediente ${exp.id}`,
        detalle: `Constitución de bandeja estanca para ${exp.destinatarioFinal}.`
      }
    ];
    return exp.registroCambios;
  }

  const isGeneralSuministroRef = ref => !ref || /^(General|Todos|Expediente)$/i.test(ref);

  // fase: índice 0-3; si no se indica, la fase en curso del suministro afectado (o del expediente)
  function addExpedienteCambioLog(exp, { tipo = "Cambio operativo", suministro = "General", titulo, detalle = "", soloAdmin = false, fase = null, adjuntos = [] }) {
    if (!exp) return;
    const list = ensureExpedienteRegistroCambios(exp);
    const now = new Date();
    const nowStr = `${now.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "")} · ${now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
    const sumRef = isGeneralSuministroRef(suministro) ? "General" : suministro;
    const sum = sumRef !== "General" ? SUMINISTROS.find(x => x.id === sumRef) : null;
    const faseIdx = Number.isInteger(fase) ? fase : Math.min((sum ? sum.faseActual : exp.faseActual) ?? 0, PHASES.length - 1);
    const actorLabel = activeRole === "admin" ? "SOFEIN Admin" : activeRole === "cliente" ? `Cliente (${exp.cliente})` : activeRole === "proveedor" ? `Proveedor (${sum?.proveedor || exp.proveedor})` : "Auditor";
    list.unshift({
      id: `ACT-${exp.id.slice(-4)}-${String(list.length + 1).padStart(2, "0")}`,
      fecha: nowStr,
      autor: actorLabel,
      tipo,
      suministro: sumRef,
      fase: faseIdx,
      titulo,
      detalle,
      soloAdmin: !!soloAdmin,
      adjuntos: Array.isArray(adjuntos) ? adjuntos : []
    });
  }

  /* ---------- Avisos automáticos ----------
     Cada evento avisa solo a quien tiene que actuar o enterarse (ver docs/PETICIONES_EXPEDIENTE.md, bloque F).
     roles: subconjunto de ["admin", "cliente", "proveedor"]. */
  function pushAutoNotice({ exp, sumId = null, roles, categoria, titulo, descripcion, accion = "Ver expediente", tab = "comms", ruta = null, tagClass = "warning" }) {
    if (!exp || !roles || !roles.length) return;
    const sum = sumId ? SUMINISTROS.find(s => s.id === sumId) : null;
    NOTICES.unshift({
      id: `AV-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
      expId: exp.id,
      sumId,
      suministro: sum ? `${sum.num} · ${sum.tipo}` : "General del Expediente",
      categoria,
      tagClass,
      titulo,
      descripcion,
      fecha: "Hoy, ahora",
      roles: [...new Set(roles)],
      accion,
      enlace: ruta ? `#${roles[0]}/${ruta}` : `#${roles[0]}/expedientes/${exp.id}?tab=${tab}${sumId ? `&sumId=${sumId}` : ""}`,
      auto: true
    });
  }

  // El Cliente solo ve avisos de sus expedientes; el Proveedor, solo los de sus suministros
  function canRoleSeeNotice(n, role) {
    if (!n.roles.includes(role)) return false;
    if (role === "cliente") {
      const e = EXPEDIENTES.find(x => x.id === n.expId);
      if (e && !isExpOfActiveCliente(e)) return false;
    }
    if (role === "proveedor" && n.sumId) {
      const s = SUMINISTROS.find(x => x.id === n.sumId);
      if (s && !isSuministroOfActiveProveedor(s)) return false;
    }
    return true;
  }

  const roleLabel = role => role === "cliente" ? "El cliente" : role === "proveedor" ? "El proveedor" : "SOFEIN";

  // Partes (cliente/proveedor) que pueden ver un documento, sin contar a quien lo subió
  const docAudience = (del, exceptRole = null, exp = null) =>
    ["cliente", "proveedor"].filter(r => canRoleSeeDeliverable(del, r, exp) && r !== exceptRole);
  const ownerToRole = owner => /cliente/i.test(owner || "") ? "cliente" : /proveedor/i.test(owner || "") ? "proveedor" : null;

  /* ---------- Registro de incidencias y cambios (REG-xxx) ----------
     Solo SOFEIN registra. Cliente y Proveedor firman; con las dos firmas el registro
     se cierra, se emite su adenda (enlazada al pasaporte) y se aplican los nuevos valores al suministro. */
  // Convencional (§11): cada registro es de una sola parte (r.parte) y se cierra con su firma
  const isRegistroCerrado = r => r.parte === "cliente" ? !!r.firmaCliente : r.parte === "proveedor" ? !!r.firmaProveedor : (!!r.firmaCliente && !!r.firmaProveedor);
  const canRoleSeeRegistro = (r, role) => !r.parte || role === "admin" || role === "destinatario" || r.parte === role;

  function nextRegistroId(exp) {
    const max = (exp.incidencias || []).reduce((m, r) => {
      const n = parseInt(String(r.id).replace(/^REG-/, ""), 10);
      return /^REG-\d+$/.test(r.id) && n > m ? n : m;
    }, 0);
    return `REG-${String(max + 1).padStart(3, "0")}`;
  }

  const formatIsoDateEs = iso => iso ? new Date(iso).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "") : "";

  // Textos de impacto: plazo, unidades y presupuesto (antes → después)
  function describeRegistroImpact(r) {
    const p = r.previo || {};
    let plazo = "Sin cambios";
    if (r.nuevaFechaEntregaIso && r.nuevaFechaEntregaIso !== p.fechaEntregaIso) {
      const diff = p.fechaEntregaIso ? Math.round((new Date(r.nuevaFechaEntregaIso) - new Date(p.fechaEntregaIso)) / 86400000) : null;
      plazo = `${p.fechaEntrega || "—"} → ${formatIsoDateEs(r.nuevaFechaEntregaIso)}${diff !== null ? ` (${diff > 0 ? "+" : ""}${diff} días)` : ""}`;
    }
    const unidades = r.nuevasUnidades && r.nuevasUnidades !== p.unidades ? `${p.unidades || "—"} → ${r.nuevasUnidades}` : "Sin cambios";
    let coste = "Sin cambios";
    if (r.nuevoPresupuesto && r.nuevoPresupuesto !== p.presupuesto) {
      const delta = parseBudgetNumber(r.nuevoPresupuesto) - parseBudgetNumber(p.presupuesto);
      coste = `${p.presupuesto || "—"} → ${r.nuevoPresupuesto}${p.presupuesto ? ` (${delta >= 0 ? "+" : "−"}${fmtNumEs(Math.abs(delta))} €)` : ""}`;
    }
    return { plazo, unidades, coste };
  }

  // Campos que siguen usando la adenda oficial y el pasaporte
  function syncRegistroLegacyFields(r) {
    const imp = describeRegistroImpact(r);
    r.tipo = r.titulo;
    r.categoria = "Incidencia / cambio";
    r.fecha = r.fechaRegistro;
    r.origen = "SOFEIN";
    r.propuestaMediacion = r.solucion;
    r.impactoPlazo = imp.plazo;
    r.impactoCoste = imp.coste;
    r.nuevoPlazoAcordado = r.nuevaFechaEntregaIso ? `Nueva fecha de entrega: ${formatIsoDateEs(r.nuevaFechaEntregaIso)}` : "Sin cambio de plazo";
    r.nuevoCosteAcordado = r.nuevoPresupuesto || "Sin alteración económica";
    r.firmaSofein = true;
    r.firmaSofeinFecha = r.fechaRegistro;
    r.firmaSofeinUsuario = "SOFEIN";
    r.estado = isRegistroCerrado(r) ? "Cerrado" : "Pendiente de firmas";
    return r;
  }

  function closeRegistroIfSigned(exp, r) {
    if (!isRegistroCerrado(r) || r.adendaId) return false;
    const sum = SUMINISTROS.find(s => s.id === r.sumId);
    if (sum) {
      if (r.nuevaFechaEntregaIso) {
        sum.fechaEntregaIso = r.nuevaFechaEntregaIso;
        sum.fechaEntrega = formatIsoDateEs(r.nuevaFechaEntregaIso);
      }
      if (r.nuevasUnidades) {
        sum.unidades = r.nuevasUnidades;
        sum.unidadesNum = parseInt(r.nuevasUnidades.replace(/\D/g, ""), 10) || sum.unidadesNum;
      }
      if (r.nuevoPresupuesto) {
        sum.presupuesto = r.nuevoPresupuesto;
        if (exp.origen === "directo") recalcPresupuestoDirecto(exp);
      }
    }

    const year = new Date().getFullYear();
    const adendaNum = (exp.incidencias || []).filter(i => i.adendaId).length + 1;
    r.adendaId = `ADENDA-${year}-${String(adendaNum).padStart(2, "0")}`;
    r.adendaFecha = `${todayDocDate()}, ${new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;
    r.adendaHash = "sha256-" + Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10)).join("");
    syncRegistroLegacyFields(r);

    // Documento de adenda en la Documentación del suministro afectado (fase en curso)
    const delivMap = sum && SUMINISTROS.filter(s => s.expId === exp.id).length > 1 ? ensureSuministroDeliverables(exp, sum) : exp.deliverables;
    const phaseIdx = Math.min((sum ? sum.faseActual : exp.faseActual) ?? 0, PHASES.length - 1);
    if (!delivMap[phaseIdx]) delivMap[phaseIdx] = [];
    delivMap[phaseIdx].push({
      name: `Adenda ${r.adendaId} · ${r.id} ${r.titulo}`,
      reqDate: null,
      owner: "SOFEIN",
      uploadedBy: "SOFEIN",
      state: "complete",
      format: "PDF",
      file: `${r.adendaId}-${r.id}.pdf`,
      date: todayDocDate(),
      visibleTo: r.parte ? ["admin", r.parte, "destinatario"] : ["admin", "cliente", "proveedor", "destinatario"],
      notes: r.parte ? `Generada al firmar el ${r.parte}` : "Generada al firmar cliente y proveedor",
      hash: r.adendaHash
    });

    addExpedienteCambioLog(exp, {
      tipo: "Cierre de registro",
      suministro: r.sumId || "General",
      titulo: `${r.id} cerrado con ${r.parte ? `la firma del ${r.parte}` : "las dos firmas"} · ${r.adendaId}`,
      detalle: r.titulo
    });
    return true;
  }

  EXPEDIENTES.forEach(e => (e.incidencias || []).forEach(syncRegistroLegacyFields));

  function ensureSuministroDeliverables(exp, sum) {
    if (!sum) return exp.deliverables;
    if (sum.deliverables) return sum.deliverables;

    const cloned = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    PHASES.forEach((_, pIdx) => {
      const srcList = (exp.deliverables && exp.deliverables[pIdx]) || [];
      if (pIdx <= sum.faseActual) {
        cloned[pIdx] = srcList.map(d => ({
          ...d,
          visibleTo: Array.isArray(d.visibleTo) ? [...d.visibleTo] : ["admin", "cliente", "proveedor"],
          reqDate: d.reqDate || d.date || "12 jun 2026",
          notes: d.notes || ""
        }));
      }
    });

    if (cloned[0].length === 0) {
      cloned[0].push({
        name: `Especificación Técnica — ${sum.tipo}`,
        reqDate: "10 jun 2026",
        owner: "Cliente",
        state: "complete",
        format: "PDF",
        file: `Pliego-${sum.id}.pdf`,
        date: "12 jun 2026",
        visibleTo: ["admin", "cliente", "proveedor", "destinatario"],
        notes: `Lote ${sum.id} (${sum.unidades})`
      });
    }

    sum.deliverables = cloned;
    return sum.deliverables;
  }

  function getActiveExpSuministro(exp) {
    if (!exp) return null;
    let list = getRoleVisibleExpSuministros(exp, activeRole);
    // En la ficha, solo los suministros de la página abierta (Estudios / Expedientes)
    if ((activeSection === "estudios" || activeSection === "expedientes") && activeParam) {
      const page = activeRole === "proveedor" || activeRole === "destinatario" ? "expediente" : activeDossierPage;
      if (page === "expediente") {
        const onPage = list.filter(s => sumPageOf(s, exp) === "expediente" && xpNumOf(s) === activeXpNum);
        if (onPage.length) list = onPage;
      }
    }
    if (!list.length) return null;
    let found = list.find(s => s.id === activeDossierSuministroId);
    if (!found) {
      found = list[0];
      activeDossierSuministroId = found.id;
    }
    return found;
  }

  function getActiveDeliverablesMap(exp) {
    const sum = getActiveExpSuministro(exp);
    const allList = SUMINISTROS.filter(s => s.expId === exp.id);
    if (sum && allList.length > 1) {
      return ensureSuministroDeliverables(exp, sum);
    }
    PHASES.forEach((_, idx) => {
      if (!exp.deliverables[idx]) exp.deliverables[idx] = [];
    });
    return exp.deliverables;
  }

  function formatVisibleToLabel(visibleTo) {
    if (!Array.isArray(visibleTo) || visibleTo.length === 0) return "Solo Admin";
    const map = {
      cliente: "Cliente",
      proveedor: "Proveedor",
      destinatario: "Destinatario"
    };
    const others = visibleTo.filter(r => r !== "admin").map(r => map[r] || r);
    if (others.length === 0) return "Solo SOFEIN";
    if (others.length >= 3) return "Todos los actores";
    return others.join(", ");
  }

  // Documento de la otra parte en el proceso convencional (el cliente no ve los del proveedor y al revés)
  const isCrossPartyDoc = (del, role) => {
    const owner = String(del.owner || "").toLowerCase();
    return (role === "cliente" && owner.includes("proveedor")) || (role === "proveedor" && owner.includes("cliente"));
  };
  function canRoleSeeDeliverable(del, role, exp = null) {
    if (role === "admin") return true;
    if (Array.isArray(del.visibleTo) && !del.visibleTo.includes(role)) return false;
    // Convencional (§11): solo si SOFEIN lo ha reenviado
    if (isConvencional(exp) && isCrossPartyDoc(del, role) && !del.reenviado) return false;
    return true;
  }

  function canRoleUploadToSlot(del, role) {
    if (role === "admin") return true;
    if (role === "destinatario") return false;
    const owner = String(del.owner || "").toLowerCase();
    if (role === "cliente") return owner.includes("cliente");
    if (role === "proveedor") return owner.includes("proveedor");
    return false;
  }

  const todayDocDate = () => new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");

  // Fecha de subida legible: "-" si no hay archivo o si el dato es un estado ("Pendiente", "En curso"…)
  function getDocUploadDateText(del) {
    if (!del.file) return "-";
    const d = del.uploadDate || del.date;
    if (!d || /pendiente|listo|en curso|al cierre/i.test(d)) return "-";
    return d.replace(/, recién indexado$/i, "");
  }

  function getDocUploaderText(del, exp = null, role = activeRole) {
    if (!del.file) return "-";
    if (isConvencional(exp) && isCrossPartyDoc(del, role)) return "SOFEIN (reenviado)";
    return del.uploadedBy || del.owner || "-";
  }

  // PDF mínimo de una página para los documentos de ejemplo (la maqueta no guarda archivos reales)
  const samplePdfUrlCache = new Map();
  function getSamplePdfUrl(title) {
    if (samplePdfUrlCache.has(title)) return samplePdfUrlCache.get(title);
    const ascii = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\x20-\x7E]/g, "?").replace(/([()\\])/g, "\\$1");
    const lines = ["SOFEIN Procurement - Documento de muestra", "", ascii(title), "", "La maqueta no almacena archivos: este PDF sustituye al documento real."];
    const stream = "BT /F1 13 Tf 60 780 Td 18 TL " + lines.map(l => `(${l}) Tj T*`).join(" ") + " ET";
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    ];
    let pdf = "%PDF-1.4\n";
    const offsets = [];
    objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map(o => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    samplePdfUrlCache.set(title, url);
    return url;
  }

  const getDocFileUrl = del => del.fileUrl || getSamplePdfUrl(`${del.name} (${del.file})`);

  function viewDocFile(del) {
    if (!del || !del.file) return;
    const a = document.createElement("a");
    a.href = getDocFileUrl(del);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function downloadDocFile(del) {
    if (!del || !del.file) return;
    const a = document.createElement("a");
    a.href = getDocFileUrl(del);
    a.download = del.fileUrl ? del.file : del.file.replace(/\.[^.]+$/, "") + ".pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // Archivo elegido en un modal → campos del documento
  function applyUploadedFileToDoc(del, file) {
    del.file = file.name;
    del.fileUrl = URL.createObjectURL(file);
    del.format = (file.name.split(".").pop() || "Archivo").toUpperCase();
    del.date = todayDocDate();
    del.uploadDate = del.date;
    del.uploadedBy = activeRole === "admin" ? "SOFEIN" : activeRole === "cliente" ? "Cliente" : activeRole === "proveedor" ? "Proveedor" : "—";
  }

  // Documentos de una fase que no están validados (pendientes, en revisión o con observaciones)
  const getPhaseIncompleteDocs = (delivMap, idx) => (delivMap?.[idx] || []).filter(d => d.state !== "complete");

  function openAdvancePhaseWarningModal(phaseIdx, incompletos, onConfirm) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const label = { pending: "Pendiente", review: "En revisión", rejected: "Con observaciones" };
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="advanceWarnBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Documentación incompleta en la fase ${PHASES[phaseIdx] ? PHASES[phaseIdx].num + " (" + PHASES[phaseIdx].name + ")" : phaseIdx + 1}</h3></div>
            <button type="button" id="closeAdvanceWarnBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:10px">
            <p style="margin:0;font-size:0.82rem;color:var(--entity-text)">Hay ${incompletos.length} documento(s) sin validar. Puedes avanzar igualmente: seguirán marcados en esta fase para completarlos después.</p>
            <ul class="advance-warn-list">
              ${incompletos.map(d => `<li><strong>${escHTML(d.name)}</strong><span>${label[d.state] || "Pendiente"}</span></li>`).join("")}
            </ul>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelAdvanceWarnBtn">Cancelar</button>
            <button class="admin-primary-button" type="button" id="confirmAdvanceWarnBtn">${icon("check", 14)} Avanzar de fase</button>
          </div>
        </div>
      </div>
    `;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeAdvanceWarnBtn")?.addEventListener("click", close);
    document.getElementById("cancelAdvanceWarnBtn")?.addEventListener("click", close);
    document.getElementById("advanceWarnBackdrop")?.addEventListener("click", e => { if (e.target.id === "advanceWarnBackdrop") close(); });
    document.getElementById("confirmAdvanceWarnBtn")?.addEventListener("click", () => { close(); onConfirm(); });
  }

  function getTableDocStatusBadge(state) {
    if (state === "complete") {
      return `<span class="entity-status complete"><i></i>Validado</span>`;
    }
    if (state === "review") {
      return `<span class="entity-status review"><i></i>En revisión</span>`;
    }
    if (state === "rejected") {
      return `<span class="entity-status pending" style="color:#dc2626"><i></i>Con observaciones</span>`;
    }
    return `<span class="entity-status pending"><i></i>Pendiente</span>`;
  }

  /* ============================================================
     EL CONSTRUCTOR DE EXPEDIENTES (GESTIÓN DEL EXPEDIENTE ADAPTADA POR PERFIL)
     ============================================================ */
  function renderHistoryTableHTML(entries) {
    return `
      <section class="doc-clean-table-card">
        <div class="doc-clean-table-wrap">
          <table class="doc-clean-table history-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Fase</th>
                <th>Suministro</th>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Autor</th>
              </tr>
            </thead>
            <tbody>
              ${entries.map(c => `
                <tr class="${c.soloAdmin ? "is-private" : ""}">
                  <td><span class="doc-tbl-date">${c.fecha}</span></td>
                  <td><span class="doc-tbl-phase">${Number.isInteger(c.fase) && PHASES[c.fase] ? `${PHASES[c.fase].page === "estudio" ? "Estudio" : "Exp."} · ${PHASES[c.fase].num}. ${SHORT_PHASE_NAMES[c.fase] || ""}` : "—"}</span></td>
                  <td><span class="doc-tbl-phase">${c.suministro && c.suministro !== "General" ? c.suministro : "General"}</span></td>
                  <td>
                    <span class="dossier-chip" style="font-size:0.68rem">${c.tipo}</span>
                    ${c.soloAdmin ? `<span class="dossier-chip history-private-chip" title="Anotación interna visible solo para SOFEIN">${icon("lock", 11)} Interna</span>` : ""}
                  </td>
                  <td>
                    <div class="doc-tbl-name-wrap">
                      <strong class="doc-tbl-name">${escHTML(c.titulo)}</strong>
                      ${c.detalle ? `<span style="font-size:0.72rem;color:var(--entity-muted)">${escHTML(c.detalle)}</span>` : ""}
                      ${(c.adjuntos || []).length ? `<span class="note-attach-list">${c.adjuntos.map(a => a.fileUrl
                        ? `<a class="note-attach" href="${escHTML(a.fileUrl)}" target="_blank" rel="noopener">${icon("file", 11)} ${escHTML(a.name || a.file)}</a>`
                        : `<button type="button" class="note-attach" data-download="${escHTML(a.file)}">${icon("file", 11)} ${escHTML(a.name || a.file)}</button>`).join("")}</span>` : ""}
                    </div>
                  </td>
                  <td><span class="doc-tbl-origin">${c.autor}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  // Tarjeta de un registro (abierto o, dentro del historial, cerrado)
  function renderRegistroCardHTML(exp, r, { isRoleAdmin, isRoleCliente, isRoleProveedor, isDestinatario }) {
    const closed = isRegistroCerrado(r);
    const sum = SUMINISTROS.find(s => s.id === r.sumId);
    const imp = describeRegistroImpact(r);
    const adjuntos = (r.adjuntos || []).map((a, idx) => ({ ...a, idx })).filter(a => isRoleAdmin || !Array.isArray(a.visibleTo) || a.visibleTo.includes(activeRole));
    const regRef = `data-exp="${exp.id}" data-reg="${r.id}"`;

    const signerBox = (party, label) => {
      const signed = party === "cliente" ? r.firmaCliente : r.firmaProveedor;
      const fecha = party === "cliente" ? r.firmaClienteFecha : r.firmaProveedorFecha;
      const user = party === "cliente" ? r.firmaClienteUsuario : r.firmaProveedorUsuario;
      const canSign = !closed && !signed && activeRole === party;
      return `
        <div class="incident-signer-card">
          <div class="incident-signer-head">
            <span class="incident-signer-role">${label}</span>
            ${signed
              ? `<span class="incident-signer-status signed">${icon("check", 13)} Firmado</span>`
              : `<span class="incident-signer-status pending">${icon("alert", 13)} Pendiente</span>`}
          </div>
          ${signed ? `
            <div class="incident-signer-user" title="${escHTML(user || "")}">${escHTML(user || label)}</div>
            <div class="incident-signer-date">${fecha || ""}</div>
          ` : canSign ? `
            <button class="admin-primary-button" type="button" data-sign-incident-party="${party}" data-incident-id="${r.id}" data-exp-id="${exp.id}" style="padding:5px 10px;font-size:0.74rem;margin-top:2px">
              ${icon("check", 12)} Firmar
            </button>
          ` : `
            <div class="incident-signer-user" style="color:var(--entity-muted);font-style:italic">Pendiente de firma</div>
          `}
        </div>
      `;
    };

    return `
      <article class="incident-card reg-card ${closed ? "is-consolidated" : "is-pending-signs"}" id="reg-card-${r.id}">
        <div class="incident-card-top">
          <div>
            <div class="incident-card-meta">
              <span class="incident-chip-id">${r.id}</span>
              <span class="dossier-chip" style="font-size:0.68rem">${icon("box", 11)} ${r.sumId || "General"}${sum ? ` · ${escHTML(sum.tipo)}` : ""}</span>
              ${r.parte && isRoleAdmin ? `<span class="dossier-chip info" style="font-size:0.68rem">Con el ${r.parte}</span>` : ""}
              ${closed
                ? `<span class="entity-status complete"><i></i>Cerrado</span>`
                : `<span class="entity-status review"><i></i>Pendiente de firmas</span>`}
            </div>
            <div class="incident-card-title">
              <h3>${escHTML(r.titulo)}</h3>
              <p>Registrado por <b>SOFEIN</b> el ${r.fechaRegistro}</p>
            </div>
          </div>
          ${isRoleAdmin && !closed ? `
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <button class="admin-quiet-button" type="button" data-reg-edit="${r.id}" data-exp-id="${exp.id}" style="font-size:0.75rem">
                ${icon("edit", 13)} Editar Mediación
              </button>
              <button class="admin-quiet-button reg-delete-btn" type="button" data-reg-delete="${r.id}" data-exp-id="${exp.id}" style="font-size:0.75rem">
                ${icon("x", 13)} Eliminar
              </button>
            </div>
          ` : ""}
        </div>

        <p class="reg-description">${escHTML(r.descripcion || "")}</p>

        <div class="incident-impact-grid">
          <div class="incident-impact-item">
            <span class="impact-label">Impacto en plazo</span>
            <strong class="impact-val">${imp.plazo}</strong>
          </div>
          <div class="incident-impact-item">
            <span class="impact-label">Cambio en unidades</span>
            <strong class="impact-val">${imp.unidades}</strong>
          </div>
          <div class="incident-impact-item">
            <span class="impact-label">Impacto económico</span>
            <strong class="impact-val">${isDestinatario ? "[Reservado]" : imp.coste}</strong>
          </div>
        </div>

        <div class="reg-solution">
          <span class="reg-section-label">${icon("shield", 13)} Solución propuesta por SOFEIN</span>
          <p>${escHTML(r.solucion || "")}</p>
        </div>

        ${adjuntos.length ? `
          <div class="reg-attachments">
            <span class="reg-section-label">${icon("file", 13)} Adjuntos</span>
            ${adjuntos.map(a => `
              <div class="reg-attachment">
                <strong>${escHTML(a.name)}</strong>
                <span>${escHTML(a.file)}</span>
                <button class="doc-tbl-action-btn" type="button" data-reg-view-attach="${a.idx}" ${regRef}>${icon("eye", 12)} Ver</button>
              </div>
            `).join("")}
          </div>
        ` : ""}

        <div class="incident-signers-grid">
          <div class="incident-signer-card">
            <div class="incident-signer-head">
              <span class="incident-signer-role">SOFEIN</span>
              <span class="incident-signer-status signed">${icon("check", 13)} Registrado</span>
            </div>
            <div class="incident-signer-user">SOFEIN</div>
            <div class="incident-signer-date">${r.fechaRegistro}</div>
          </div>
          ${r.parte !== "cliente" ? signerBox("proveedor", "Proveedor") : ""}
          ${r.parte !== "proveedor" ? signerBox("cliente", "Cliente") : ""}
        </div>

        ${closed && r.adendaId ? `
          <div class="incident-consolidation-bar" style="background:rgba(16, 185, 129, 0.05);border-color:rgba(16, 185, 129, 0.28)">
            <div class="incident-consolidated-seal">
              ${icon("check", 18)}
              <span>Adenda <b>${r.adendaId}</b> · ${r.adendaFecha || ""}</span>
            </div>
            <button class="admin-quiet-button" type="button" data-view-addendum="${exp.id}" data-incident-id="${r.id}" style="color:#0F766E;font-weight:600">
              ${icon("file", 14)} Ver adenda
            </button>
          </div>
        ` : ""}
      </article>
    `;
  }

  // Abre la ficha en la página que toca (Estudios o Expedientes). Si el enlace apunta a la otra
  // página (p. ej. un aviso antiguo a /expedientes/ de un suministro aún en estudio), se corrige la ruta.
  function renderDossierRoute(page, expId) {
    const exp = getActiveExpediente(expId);
    const query = (location.hash.split("?")[1] || "");
    const sumId = new URLSearchParams(query).get("sumId");
    const resolved = resolveDossierPage(exp, page, sumId);
    // Expediente con sufijo: el del código pedido, o el del suministro del enlace
    let xpNum = parseDossierCode(expId).num;
    const linkSum = sumId ? SUMINISTROS.find(s => s.id === sumId && s.expId === exp.id) : null;
    if (resolved === "expediente" && linkSum && sumPageOf(linkSum, exp) === "expediente") xpNum = xpNumOf(linkSum);
    if (resolved === "expediente" && !SUMINISTROS.some(s => s.expId === exp.id && sumPageOf(s, exp) === "expediente" && xpNumOf(s) === xpNum)) xpNum = 1;
    if (resolved !== "expediente") xpNum = 1;
    if (xpNum !== activeXpNum) { activeXpNum = xpNum; lastOpenedExpId = null; }
    const wantCode = resolved === "expediente" ? xpCode(exp, xpNum) : exp.id;
    if (activeParam !== wantCode) {
      try { history.replaceState(null, "", location.hash.replace(`/${activeParam}`, `/${wantCode}`)); } catch (e) { /* sin historial */ }
      activeParam = wantCode;
    }
    if (resolved !== page) {
      activeSection = pageSection(resolved);
      previousRouteKey = `${activeRole}/${activeSection}/${activeParam || ""}`;
      try { history.replaceState(null, "", location.hash.replace(`/${pageSection(page)}/`, `/${pageSection(resolved)}/`)); } catch (e) { /* sin historial */ }
    }
    if (activeDossierPage !== resolved) {
      activeDossierPage = resolved;
      lastOpenedExpId = null;
    }
    return renderDossierBuilder(expId);
  }

  function renderDossierBuilder(expId) {
    const exp = getActiveExpediente(expId);
    // Página activa: Estudios (fases 0-2) o Expedientes (3-4). Solo se enseñan sus suministros y fases.
    const page = activeRole === "proveedor" || activeRole === "destinatario" ? "expediente" : activeDossierPage;
    const isStudyPage = page === "estudio";
    const pagePhaseIdx = PAGE_PHASES[page];
    const firstPagePhase = pagePhaseIdx[0];
    const lastPagePhase = pagePhaseIdx[pagePhaseIdx.length - 1];
    const recordSums = SUMINISTROS.filter(s => s.expId === exp.id); // todos los del registro (estudio + expediente)
    const xpNum = isStudyPage ? null : activeXpNum;
    const onPage = s => isStudyPage || (sumPageOf(s, exp) === "expediente" && xpNumOf(s) === xpNum);
    const allExpSuministros = recordSums.filter(onPage);
    const expSuministros = getRoleVisibleExpSuministros(exp, activeRole).filter(onPage);
    const expView = getExpPageView(exp, page, activeRole === "proveedor" ? "proveedor" : null, xpNum);
    const dossierCode = expView._code || exp.id;
    const confirmKey = confirmKeyFor(page, xpNum);
    const confirmPendingHere = isConfirmPending(exp, confirmKey);
    const pageWord = isStudyPage ? "estudio" : "expediente";
    const cambiosLog = ensureExpedienteRegistroCambios(exp);

    // Suministro pedido desde la tabla de Suministros (?sumId=) si pertenece a este expediente
    const requestedSum = pendingDossierSumFocus ? expSuministros.find(s => s.id === activeDossierSuministroId) : null;
    pendingDossierSumFocus = false;

    if (lastOpenedExpId !== exp.id || requestedSum) {
      lastOpenedExpId = exp.id;
      const focusSum = requestedSum || (isStudyPage && expSuministros.find(s => sumPageOf(s, exp) === "estudio" && s.estado !== "cerrado")) || expSuministros[0];
      activeDossierSuministroId = focusSum ? focusSum.id : null;
      activeDossierPhase = focusSum ? Math.min(focusSum.faseActual, PHASES.length - 1) : Math.min(expView.faseActual, PHASES.length - 1);
    }


    const currentSum = getActiveExpSuministro(exp);
    // Fase real del suministro (o del registro): puede quedar por encima de la página (estudio ya convertido)
    const activeEntityPhaseActual = (currentSum && recordSums.length > 1)
      ? Math.min(currentSum.faseActual, PHASES.length - 1)
      : (currentSum ? Math.min(currentSum.faseActual ?? exp.faseActual, PHASES.length - 1) : Math.min(expView.faseActual, PHASES.length - 1));

    // La fase elegida siempre dentro de la página
    if (activeDossierPhase < firstPagePhase) activeDossierPhase = firstPagePhase;
    if (activeDossierPhase > lastPagePhase) activeDossierPhase = lastPagePhase;

    const delivMap = getActiveDeliverablesMap(exp);
    const rawPhaseDeliverables = delivMap[activeDossierPhase] || [];
    const isDestinatario = activeRole === "destinatario";
    const isRoleAdmin = activeRole === "admin";
    const isRoleCliente = activeRole === "cliente";
    const isRoleProveedor = activeRole === "proveedor";

    // Metadatos visuales resumidos (de la parte de la página)
    const v = getExpVisualMeta(expView, activeRole);

    const currentSumIconName = currentSum ? getSuministroTypeIcon(currentSum.tipo, currentSum.descripcion) : getSuministroTypeIcon(exp.producto);

    // Datos de la tarjeta de expediente adaptados al perfil (el Proveedor solo ve el alcance e importe de SUS suministros)
    const summaryNumSuministrosLabel = isRoleProveedor ? "Mis suministros asignados" : "Número de suministros";
    const summaryNumSuministrosVal = isRoleProveedor
      ? `${expSuministros.length} de mis suministros`
      : `${allExpSuministros.length || v.numSuministros} suministros`;

    const summaryBudgetLabel = isRoleProveedor ? "Presupuesto de mis suministros" : "Presupuesto estimado";
    const summaryBudgetVal = isDestinatario
      ? "[Reservado]"
      : isRoleProveedor
        ? formatSuministrosBudgetSum(expSuministros, exp.presupuestoTotal, exp.origen === "directo" ? getExpServicios(exp) : [])
        : v.presupuesto;

    const summaryNextDeliveryDate = (isRoleProveedor && currentSum && currentSum.fechaEntrega)
      ? currentSum.fechaEntrega
      : v.proximaEntregaFecha;

    // 1. Sección plegable de Tarjetas por Suministro (filtrada según lo que concierne al perfil)
    const suministrosSectionTitle = isRoleProveedor
      ? `Mis suministros en este expediente (${expSuministros.length})`
      : `Suministros del ${pageWord} (${expSuministros.length})`;

    const suministrosCardsHTML = expSuministros.length >= 1 ? `
      <hr class="dossier-section-divider" />
      <details class="dossier-collapsible-block" id="dossierAnchorSums" data-collapse-key="suministros" ${dossierCollapseState.suministros !== false ? "open" : ""}>
        <summary class="dossier-collapsible-summary">
          <div class="dossier-collapsible-summary-left">
            <span class="dossier-section-kicker">${suministrosSectionTitle}</span>
            ${currentSum ? `
              <span class="dossier-active-sum-pill">
                ${icon(currentSumIconName, 12)} Seleccionado: <b>${currentSum.id}</b> · ${currentSum.tipo}
              </span>
            ` : ""}
          </div>
          <span class="dossier-collapsible-chevron" title="Colapsar / Expandir suministros">
            ${icon("chevronDown", 15)}
          </span>
        </summary>
        <div class="dossier-collapsible-body">
          <div class="dossier-suministros-grid">
            ${expSuministros.map(s => {
              const isSelected = currentSum && currentSum.id === s.id;
              const isSumClosed = s.estado === "cerrado" || !!exp.cerrado;
              const sStep = s.estado === "finalizado" ? pagePhaseIdx.length : Math.min(Math.max((s.faseActual ?? 0) - firstPagePhase + 1, 1), pagePhaseIdx.length);
              const sInExp = isStudyPage && sumPageOf(s, exp) === "expediente";
              const sPhaseName = sInExp ? "Contrato firmado" : phaseNameFor(exp, Math.min(s.faseActual ?? 0, PHASES.length - 1), true);
              const sDotClass = isSumClosed ? "is-closed" : (s.estado === "finalizado" || sInExp) ? "is-completed" : s.accionesPendientes > 0 ? "is-pending-pulse" : "is-active";
              const sumIconName = getSuministroTypeIcon(s.tipo, s.descripcion);
              const sFaseIdx = Math.min(s.faseActual ?? 0, PHASES.length - 1);
              const sIsFinished = isSumClosed || s.estado === "finalizado";
              const sMiniBarsHTML = pagePhaseIdx.map(idx => {
                const p = PHASES[idx];
                const isDone = idx < sFaseIdx || s.estado === "finalizado";
                const isCurrent = !sIsFinished && idx === sFaseIdx;
                return `<i class="exp-v2-bar ${isDone ? "is-done" : isCurrent ? "is-current" : ""}" title="${p.name}"></i>`;
              }).join("");
              const sKpi = getDeliveryKpi(s);
              return `
                <article class="dossier-sum-card ${isSelected ? "is-selected" : ""} ${isSumClosed ? "is-closed" : ""}" data-select-exp-suministro="${s.id}">
                  <div class="dossier-sum-card-top">
                    <div class="exp-v2-identity">
                      <i class="exp-v2-dot ${sDotClass}"></i>
                      <span class="sum-type-icon-badge" title="${s.tipo}">${icon(sumIconName, 13)}</span>
                      <span class="dossier-sum-code">${s.id}</span>
                      ${isStudyPage && sumPageOf(s, exp) === "expediente" ? `<span class="sum-in-exp-pill" title="Contrato firmado: este suministro ya está en Expedientes">${icon("folder", 11)} En expediente${xpNumOf(s) > 1 ? ` ${xpCode(exp, xpNumOf(s))}` : ""}</span>` : ""}
                    </div>
                    <div style="display:inline-flex;align-items:center;gap:8px">
                      <div class="exp-v2-phase-row phase-tone-${sStep}" title="Fase ${sStep} de ${pagePhaseIdx.length}: ${sPhaseName}">
                        <span class="exp-v2-phase-num">${sStep}/${pagePhaseIdx.length}</span>
                        <span class="exp-v2-phase-name">${sPhaseName}</span>
                        <div class="exp-v2-minichart" aria-label="Fase ${sStep} de ${pagePhaseIdx.length}">
                          ${sMiniBarsHTML}
                        </div>
                      </div>
                      ${isRoleAdmin && !sInExp ? (
                        !isSumClosed ? `
                          <button type="button" class="btn-close-sum-inline" data-toggle-suministro-closed="${s.id}" data-exp-id="${exp.id}" title="Cerrar este suministro">
                            ${icon("archive", 11)} Cerrar
                          </button>
                        ` : `
                          <button type="button" class="btn-close-sum-inline is-closed-state" data-toggle-suministro-closed="${s.id}" data-exp-id="${exp.id}" title="Haz clic para reabrir este suministro">
                            ${icon("check", 11)} Cerrado · Reabrir
                          </button>
                        `
                      ) : (isSumClosed ? `<span class="sum-closed-pill">Cerrado</span>` : "")}
                    </div>
                  </div>
                  <h4 class="dossier-sum-title">
                    <span class="sum-title-icon-inline">${icon(sumIconName, 14)}</span>
                    <span>${s.tipo}</span>
                  </h4>
                  ${s.descripcion || s.especificaciones ? `<p class="dossier-sum-desc">${escHTML(s.descripcion || s.especificaciones)}</p>` : ""}
                  <div class="dossier-sum-meta-rows">
                    <div class="dossier-sum-meta-row">
                      <span>Código de suministro</span>
                      <strong>${s.id}</strong>
                    </div>
                    ${isRoleAdmin && SHOW_INTERNAL_CODE ? `<div class="dossier-sum-meta-row" title="Código interno (solo SOFEIN): código · ST/XP · producto · cliente · proveedor · estado 1-5">
                      <span>Código interno</span>
                      <strong class="internal-code">${escHTML(getInternalCode(exp, s))}</strong>
                    </div>` : ""}
                    <div class="dossier-sum-meta-row">
                      <span>${getUnidadInfo(s.tipo).label}</span>
                      <strong>${escHTML(s.unidades || "—")}</strong>
                    </div>
                    ${!isStudyPage ? `<div class="dossier-sum-meta-row">
                      <span>Presupuesto estimado</span>
                      <strong>${!isDestinatario ? (s.presupuesto || exp.presupuestoTotal) : "[Reservado]"}</strong>
                    </div>` : ""}
                    <div class="dossier-sum-meta-row">
                      <span>Fecha de entrega</span>
                      <span class="suministro-date-wrap">
                        <strong>${s.fechaEntrega}</strong>
                        ${sKpi ? `<span class="suministro-kpi-pill ${sKpi.class}" title="${sKpi.label}">${sKpi.text}</span>` : ""}
                      </span>
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
          ${isRoleAdmin && currentSum && currentSum.notasInternas ? `
            <div class="dossier-exp-notes">
              <span class="exp-v2-label">${icon("edit", 12)} Notas internas de ${currentSum.id} ${SOLO_SOFEIN_TAG}</span>
              <p>${escHTML(currentSum.notasInternas)}</p>
            </div>` : ""}
        </div>
      </details>
    ` : "";

    // 2. Stepper de las 4 Fases con icono simple (Alcance, Proveedores, Gestión del pedido, Cierre)
    const isCurrentContextClosed = !!exp.cerrado || (currentSum && currentSum.estado === "cerrado");
    const isCurrentContextFinished = isCurrentContextClosed || !!exp.finalizado || (currentSum && currentSum.estado === "finalizado");

    // Solo las fases de la página (el proveedor solo ve Expedientes: Gestión del pedido y Finalización)
    const stepperHTML = PHASES.map((p, idx) => {
      if (idx < firstPagePhase || idx > lastPagePhase) return "";
      const isCurrent = idx === activeDossierPhase;
      const isDone = idx < activeEntityPhaseActual || (!isCurrentContextClosed && idx === PHASES.length - 1 && isCurrentContextFinished);
      const isClosedHere = isCurrentContextClosed && idx === activeEntityPhaseActual;
      const pendientes = isDone ? getPhaseIncompleteDocs(delivMap, idx).filter(d => canRoleSeeDeliverable(d, activeRole, exp) && !isDocOculto(exp, d, idx)).length : 0;
      return `
        <div class="dossier-step ${isCurrent ? "is-current" : isDone ? "is-done" : ""} ${pendientes ? "has-pending-docs" : ""}" data-select-dossier-phase="${idx}">
          <div class="dossier-step-top">
            <span class="dossier-step-icon-label">
              ${icon(p.icon, 15)}
              <span class="dossier-step-num">Fase ${p.num}</span>
            </span>
            ${isDone ? (pendientes
              ? `<span class="dossier-step-pending" title="${pendientes} documento(s) sin validar en esta fase">${icon("alert", 13)} ${pendientes}</span>`
              : `<span style="color:var(--entity-accent)">${icon("check", 14)}</span>`) : ""}
          </div>
          <div class="dossier-step-title">${phaseNameFor(exp, idx)}</div>
          <div class="dossier-step-meta">${isDone ? (pendientes ? `Completada · ${pendientes} sin validar` : "Completada") : isClosedHere ? "Cerrado en esta fase" : isCurrentContextClosed ? "No realizada" : idx === activeEntityPhaseActual ? "En curso" : "Pendiente"}</div>
        </div>
      `;
    }).join("");

    // 3. Barra de Estado, Fase, Nombre y Botones DEBAJO de las fases y ENCIMA de las secciones
    // - Si una fase ya está completada, el botón "Completar fase" aparece DESHABILITADO.
    // - Cliente y Proveedor NO pueden completar fases ni requerir ranuras documentales.
    const isSelectedPhaseCompleted =
      activeDossierPhase < activeEntityPhaseActual ||
      isCurrentContextClosed ||
      (activeDossierPhase === PHASES.length - 1 && isCurrentContextFinished);

    const isSelectedPhaseFuture = !isSelectedPhaseCompleted && activeDossierPhase > activeEntityPhaseActual;

    const phaseStateLabel = isSelectedPhaseCompleted
      ? `<span class="entity-status complete"><i></i>Completada</span>`
      : activeDossierPhase === activeEntityPhaseActual
        ? `<span class="entity-status review"><i></i>En curso</span>`
        : `<span class="entity-status pending"><i></i>Pendiente</span>`;

    const isSumAlreadyInExp = isStudyPage && currentSum && sumPageOf(currentSum, exp) === "expediente";
    const adminCompletePhaseBtnHTML = isSumAlreadyInExp ? `
        <button class="admin-primary-button" type="button" data-go="#${activeRole}/expedientes/${exp.id}?sumId=${currentSum.id}" title="Este suministro ya tiene contrato y está en Expedientes">
          ${icon("folder", 14)} Ver en Expedientes
        </button>
      ` : isRoleAdmin ? (
      isSelectedPhaseCompleted ? (isCurrentContextClosed ? `
        <button class="admin-quiet-button is-disabled-phase-btn" type="button" disabled title="Reabre primero el ${exp.cerrado ? "expediente" : "suministro"} para poder reabrir una fase">
          ${icon("refresh", 14)} Reabrir fase
        </button>
      ` : `
        <button class="admin-quiet-button" type="button" data-reopen-dossier-phase="${exp.id}" title="Vuelve a dejar esta fase en curso">
          ${icon("refresh", 14)} Reabrir fase
        </button>
      `) : isSelectedPhaseFuture ? `
        <button class="admin-primary-button is-disabled-phase-btn" type="button" disabled title="Debes completar primero la fase ${PHASES[Math.min(activeEntityPhaseActual, PHASES.length - 1)].num} (${phaseNameFor(exp, Math.min(activeEntityPhaseActual, PHASES.length - 1))})">
          ${icon("check", 14)} Completar fase
        </button>
      ` : activeDossierPhase === CONTRACT_PHASE ? (currentSum && areSumContratosFirmados(exp, currentSum) ? `
        <button class="admin-primary-button" type="button" data-contract-send="${currentSum.id}" data-exp-id="${exp.id}" title="El suministro sale del Estudio y pasa a Expedientes">
          ${icon("folder", 14)} Enviar a expediente
        </button>
      ` : `
        <button class="admin-primary-button is-disabled-phase-btn" type="button" disabled title="Sin contrato firmado por las partes el suministro no pasa a expediente">
          ${icon("lock", 14)} Enviar a expediente
        </button>
      `) : `
        <button class="admin-primary-button" type="button" data-advance-dossier-phase="${exp.id}">
          ${icon("check", 14)} Completar fase
        </button>
      `
    ) : "";

    // Convencional: el cliente no ve la documentación del estudio hasta el contrato, salvo que SOFEIN le pida algo
    const clienteDebeSubir = Object.values(delivMap).some(l => (l || []).some(d => /cliente/i.test(d.owner || "") && (d.state === "pending" || d.state === "rejected")));
    const canSeeDocsTab = !(isStudyPage && isRoleCliente && isConvencional(exp) && activeEntityPhaseActual < CONTRACT_PHASE && !clienteDebeSubir);
    const phaseOpsPanelBelowStepperHTML = !isDestinatario ? `
      <div class="phase-ops-panel is-simplified">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          ${phaseStateLabel}
          <strong style="font-size:0.88rem;color:var(--entity-text)">Fase ${PHASES[activeDossierPhase].num}: ${phaseNameFor(exp, activeDossierPhase)}</strong>
          ${currentSum ? `
            <span class="dossier-chip" style="font-size:0.72rem;display:inline-flex;align-items:center;gap:5px">
              ${icon(currentSumIconName, 12)} ${currentSum.id} · ${currentSum.tipo}
            </span>
          ` : ""}
        </div>
        <div class="phase-ops-controls">
          ${adminCompletePhaseBtnHTML}
          ${isRoleAdmin && !isCurrentContextClosed ? `
            <button class="admin-quiet-button" type="button" data-open-add-slot-modal="${exp.id}">
              ${icon("plus", 14)} Requerir
            </button>
          ` : ""}
          ${!isCurrentContextClosed ? !canSeeDocsTab ? "" : `
            <button class="admin-quiet-button" type="button" data-open-upload-free-doc="${exp.id}">
              ${icon("upload", 14)} ${isRoleAdmin ? "Subir" : isRoleCliente ? "Subir doc. cliente" : "Subir entregable"}
            </button>
          ` : `
            <span style="font-size:0.73rem;color:var(--entity-muted)">Expediente / suministro cerrado</span>
          `}
        </div>
      </div>
    ` : "";

    // 4. Selector y Matching en Fase 2 (Proveedores, idx === 1) adaptado al perfil
    const convSelector = isConvencional(exp);
    const selectorAboveMenuHTML = (activeDossierPhase === 1 && !isDestinatario && currentSum) ? `
      <div class="selector-above-menu-bar">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="selector-above-menu-icon">${icon(isRoleProveedor ? "file" : "users", 18)}</span>
          <strong style="color:var(--entity-text);font-size:0.88rem">${isRoleProveedor || convSelector ? convSelector && isRoleCliente ? "Oferta de SOFEIN para todo el estudio" : `Cotización - ${currentSum.id} (${currentSum.tipo})` : `Selector de Proveedores - ${currentSum.id} (${currentSum.tipo})`}</strong>
        </div>
        <button class="admin-primary-button" type="button" data-go="#${activeRole}/selector/${exp.id}?sum=${currentSum.id}" style="white-space:nowrap">
          ${icon(isRoleProveedor ? "file" : "users", 14)} ${isRoleProveedor ? "Ver/Presentar Oferta" : convSelector ? (isRoleCliente || getConvOferta(exp) ? "Ver la oferta" : "Preparar oferta") : "Abrir Selector de Proveedores"}
        </button>
      </div>
    ` : "";

    // 4b. Contrato en la fase 3 del Estudio: bloquea el paso a expediente hasta que firmen las partes
    // El acta: SOFEIN la ve desde el principio del expediente (deshabilitada hasta Finalización); cliente y proveedor, en Finalización
    const actaAboveMenuHTML = (!isStudyPage && !isDestinatario && currentSum && (isRoleAdmin ? activeDossierPhase >= EXP_FIRST_PHASE : (activeDossierPhase === FINAL_PHASE && (currentSum.faseActual ?? 0) >= FINAL_PHASE))) ? renderActaHTML(exp, currentSum) : "";
    const contractAboveMenuHTML = (activeDossierPhase === CONTRACT_PHASE && isStudyPage && !isDestinatario && currentSum) ? (
      getSumContratos(exp, currentSum).length
        ? renderSumContratosHTML(exp, currentSum)
        : `<div class="selector-above-menu-bar"><div style="display:flex;align-items:center;gap:12px"><span class="selector-above-menu-icon">${icon("lock", 18)}</span><strong style="color:var(--entity-text);font-size:0.88rem">El contrato de ${currentSum.id} se prepara al terminar la fase de ${phaseNameFor(exp, 1)}.</strong></div></div>`
    ) : "";

    // 5. Contenido de la sección activa adaptado al perfil
    const canSeePassportTab = isRoleAdmin || isDestinatario || v.isCompleted;
    if (!canSeeDocsTab && activeDossierTab === "deliverables") activeDossierTab = "comms";
    // En Estudios no hay registro de incidencias ni certificado (son del expediente)
    if (isStudyPage && (activeDossierTab === "incidents" || activeDossierTab === "passport")) activeDossierTab = "deliverables";
    if ((activeDossierTab === "history" && (!isRoleAdmin || !SHOW_HISTORY_TAB)) || (activeDossierTab === "notes" && !isRoleAdmin) || (activeDossierTab === "passport" && !canSeePassportTab)) activeDossierTab = "deliverables";
    let tabContent = "";
    if (activeDossierTab === "deliverables") {
      const allExpDocs = [];
      PHASES.forEach((pObj, pIdx) => {
        if (pIdx < firstPagePhase || pIdx > lastPagePhase) return; // solo las fases de la página
        const list = delivMap[pIdx] || [];
        list.forEach((delItem, sIdx) => {
          if (isRoleProveedor && pIdx === FINAL_PHASE && !delItem.actaId) return; // F1: en Finalización el proveedor solo ve el acta
          if (isDocOculto(exp, delItem, pIdx)) return;
          if (canRoleSeeDeliverable(delItem, activeRole, exp)) {
            allExpDocs.push({ del: delItem, phaseIdx: pIdx, phaseName: pObj.name, slotIdx: sIdx });
          }
        });
      });

      const phaseVisibleDocs = [];
      rawPhaseDeliverables.forEach((delItem, sIdx) => {
        if (isRoleProveedor && activeDossierPhase === FINAL_PHASE && !delItem.actaId) return;
        if (canRoleSeeDeliverable(delItem, activeRole, exp)) {
          phaseVisibleDocs.push({
            del: delItem,
            phaseIdx: activeDossierPhase,
            phaseName: PHASES[activeDossierPhase].name,
            slotIdx: sIdx
          });
        }
      });

      const baseDocs = isStudyPage || docScopeMode === "all" ? allExpDocs : phaseVisibleDocs;

      const countByState = {
        all: baseDocs.length,
        complete: baseDocs.filter(x => x.del.state === "complete").length,
        review: baseDocs.filter(x => x.del.state === "review").length,
        pending: baseDocs.filter(x => x.del.state === "pending").length,
        rejected: baseDocs.filter(x => x.del.state === "rejected").length
      };

      const filteredDocs = docStatusFilter === "all"
        ? baseDocs
        : baseDocs.filter(x => x.del.state === docStatusFilter);

      const allScopeBtnLabel = isRoleProveedor && currentSum
        ? `Todo mi Suministro ${currentSum.id} (${allExpDocs.length})`
        : `Todo el Expediente (${allExpDocs.length})`;

      const docManagerBarHTML = `
        <div class="doc-manager-bar">
          ${isStudyPage ? "" : `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span style="font-size:0.74rem;font-weight:650;color:var(--entity-muted)">Alcance documental:</span>
            <div class="avisos-group-buttons">
              <button class="avisos-group-btn ${docScopeMode === "phase" ? "is-active" : ""}" type="button" data-doc-scope="phase">
                Fase ${PHASES[activeDossierPhase].num} (${phaseVisibleDocs.length})
              </button>
              <button class="avisos-group-btn ${docScopeMode === "all" ? "is-active" : ""}" type="button" data-doc-scope="all">
                ${allScopeBtnLabel}
              </button>
            </div>
          </div>`}

          <div class="doc-filter-pills">
            <button class="doc-filter-pill ${docStatusFilter === "all" ? "is-active" : ""}" type="button" data-doc-filter="all">
              Todos (${countByState.all})
            </button>
            <button class="doc-filter-pill ${docStatusFilter === "complete" ? "is-active" : ""}" type="button" data-doc-filter="complete">
              Validados (${countByState.complete})
            </button>
            <button class="doc-filter-pill ${docStatusFilter === "review" ? "is-active" : ""}" type="button" data-doc-filter="review">
              En revisión (${countByState.review})
            </button>
            <button class="doc-filter-pill ${docStatusFilter === "pending" ? "is-active" : ""}" type="button" data-doc-filter="pending">
              Pendientes (${countByState.pending})
            </button>
            ${countByState.rejected > 0 || docStatusFilter === "rejected" ? `
              <button class="doc-filter-pill ${docStatusFilter === "rejected" ? "is-active" : ""}" type="button" data-doc-filter="rejected">
                Con observaciones (${countByState.rejected})
              </button>
            ` : ""}
          </div>
        </div>
      `;

      const tableRowsHTML = filteredDocs.length ? filteredDocs.map(({ del, phaseIdx, phaseName, slotIdx }) => {
        const notesText = del.rejectReason
          ? `⚠️ ${del.rejectReason}`
          : (del.notes || (isDestinatario ? "—" : "Añadir nota..."));
        const hasRealNote = Boolean(del.rejectReason || (del.notes && del.notes.trim()));
        const visLabel = formatVisibleToLabel(del.visibleTo);
        const allowUploadSlot = !isCurrentContextClosed && canRoleUploadToSlot(del, activeRole);
        const docRef = `data-exp="${exp.id}" data-phase="${phaseIdx}" data-slot="${slotIdx}"`;

        return `
          <tr>
            <td class="col-doc-name"><strong class="doc-tbl-name">${escHTML(del.name)}</strong></td>
            <td class="col-doc-file">${del.file ? `<span class="doc-tbl-file-cut" title="${escHTML(del.file)}">${icon("file", 11)}<span>${escHTML(del.file)}</span></span>` : `<span class="doc-tbl-dash">-</span>`}</td>
            ${isRoleAdmin ? `<td class="col-doc-vis"><span class="doc-tbl-vis-chip" title="Actores con permiso de lectura">${icon("eye", 11)} ${visLabel}</span>${isConvencional(exp) && /cliente|proveedor/i.test(del.owner || "") ? `<span class="doc-fwd-chip ${del.reenviado ? "is-on" : ""}">${del.reenviado ? `Reenviado al ${/cliente/i.test(del.owner) ? "proveedor" : "cliente"}` : `Solo SOFEIN y ${/cliente/i.test(del.owner) ? "cliente" : "proveedor"}`}</span>` : ""}</td>` : ""}
            <td class="col-doc-req"><span class="doc-tbl-date">${del.reqDate || "-"}</span></td>
            <td class="col-doc-upload"><span class="doc-tbl-date">${getDocUploadDateText(del)}</span></td>
            <td class="col-doc-origin"><span class="doc-tbl-origin">${escHTML(getDocUploaderText(del, exp))}</span></td>
            ${isStudyPage ? "" : `<td class="col-doc-phase"><span class="doc-tbl-phase">${PHASES[phaseIdx] ? PHASES[phaseIdx].num : phaseIdx + 1}. ${phaseNameFor(exp, phaseIdx, true)}</span></td>`}
            <td class="col-doc-state">${getTableDocStatusBadge(del.state)}</td>
            <td class="col-doc-actions">
              <div class="doc-tbl-actions is-icons">
                ${del.file ? `
                  <button class="doc-tbl-icon-btn" type="button" data-view-doc ${docRef} data-tip="Ver" aria-label="Ver documento">
                    ${icon("eye", 14)}
                  </button>
                  <button class="doc-tbl-icon-btn" type="button" data-download-doc ${docRef} data-tip="Descargar" aria-label="Descargar documento">
                    ${icon("download", 14)}
                  </button>
                  ${!isRoleAdmin && allowUploadSlot ? `
                    <button class="doc-tbl-icon-btn is-upload" type="button" data-upload-slot-doc="${exp.id}" data-phase="${phaseIdx}" data-slot="${slotIdx}" data-tip="Subsanar" aria-label="Subsanar: sustituir el archivo">
                      ${icon("upload", 14)}
                    </button>
                  ` : ""}
                ` : (allowUploadSlot ? `
                  <button class="doc-tbl-icon-btn is-upload" type="button" data-upload-slot-doc="${exp.id}" data-phase="${phaseIdx}" data-slot="${slotIdx}" data-tip="Subir" aria-label="Subir archivo requerido">
                    ${icon("upload", 14)}
                  </button>
                ` : `
                  <span class="doc-tbl-waiting">Pendiente de ${del.owner}</span>
                `)}
                ${isRoleAdmin ? `
                  <button class="doc-tbl-icon-btn is-validate" type="button" data-admin-approve="${exp.id}" data-phase="${phaseIdx}" data-slot="${slotIdx}" data-tip="Validar" aria-label="Validar documento">
                    ${icon("check", 14)}
                  </button>
                  ${isConvencional(exp) && /cliente|proveedor/i.test(del.owner || "") ? `
                  <button class="doc-tbl-icon-btn ${del.reenviado ? "is-validate" : ""}" type="button" data-forward-doc ${docRef} data-tip="${del.reenviado ? "Dejar de reenviar" : `Reenviar al ${/cliente/i.test(del.owner) ? "proveedor" : "cliente"}`}" aria-label="Reenviar a la otra parte">
                    ${icon("arrow", 14)}
                  </button>` : ""}
                  <button class="doc-tbl-icon-btn" type="button" data-edit-doc ${docRef} data-tip="Editar" aria-label="Editar documento">
                    ${icon("edit", 14)}
                  </button>
                  <button class="doc-tbl-icon-btn is-danger" type="button" data-delete-doc ${docRef} data-tip="Eliminar" aria-label="Eliminar documento">
                    ${icon("x", 14)}
                  </button>
                ` : ""}
              </div>
            </td>
            <td class="col-doc-notes">
              ${!isDestinatario ? `
                <button type="button" class="doc-tbl-notes-edit-btn ${hasRealNote ? "" : "is-empty"}" data-edit-doc-note="${exp.id}" data-phase="${phaseIdx}" data-slot="${slotIdx}" title="Haz clic para editar la nota">
                  <span class="doc-tbl-notes-text">${notesText}</span>
                  <span class="doc-tbl-notes-edit-icon">✎</span>
                </button>
              ` : `
                <span class="doc-tbl-notes-text" style="font-size:0.73rem;color:var(--entity-muted)">${notesText}</span>
              `}
            </td>
          </tr>
        `;
      }).join("") : `
        <tr>
          <td colspan="${(isRoleAdmin ? 10 : 9) - (isStudyPage ? 1 : 0)}" style="padding:28px;text-align:center;color:var(--entity-muted)">
            No hay documentos visibles para tu perfil con el filtro seleccionado.
          </td>
        </tr>
      `;

      const docTableHTML = `
        <section class="doc-clean-table-card">
          <div class="doc-clean-table-head">
            <h3>Documentación${currentSum ? ` · ${currentSum.id}` : ""}</h3>
            <span>${filteredDocs.length} documento(s)${!isDestinatario ? " · Haz clic en cualquier nota para editarla" : ""}</span>
          </div>
          <div class="doc-clean-table-wrap">
            <table class="doc-clean-table is-detailed">
              <thead>
                <tr>
                  <th class="col-doc-name">Nombre</th>
                  <th class="col-doc-file">Archivo</th>
                  ${isRoleAdmin ? `<th class="col-doc-vis">Quién lo ve</th>` : ""}
                  <th class="col-doc-req">Requerido</th>
                  <th class="col-doc-upload">Subido</th>
                  <th class="col-doc-origin">Subido por</th>
                  ${isStudyPage ? "" : `<th class="col-doc-phase">Fase</th>`}
                  <th class="col-doc-state">Estado</th>
                  <th class="col-doc-actions">Acciones</th>
                  <th class="col-doc-notes">Notas</th>
                </tr>
              </thead>
              <tbody>
                ${tableRowsHTML}
              </tbody>
            </table>
          </div>
        </section>
      `;

      tabContent = `${docManagerBarHTML}${docTableHTML}`;
    } else if (activeDossierTab === "incidents") {
      // Registro de incidencias y cambios: el Proveedor solo ve los de sus suministros
      const visibleSumIds = new Set(expSuministros.map(s => s.id));
      const roleRegistros = (exp.incidencias || []).filter(r => (!isRoleProveedor || !r.sumId || visibleSumIds.has(r.sumId)) && canRoleSeeRegistro(r, activeRole));
      const openRegs = roleRegistros.filter(r => !isRegistroCerrado(r));
      const closedRegs = roleRegistros.filter(isRegistroCerrado);

      const closedHistoryHTML = `
        <details class="dossier-collapsible-block reg-history" data-collapse-key="regHistory" ${dossierCollapseState.regHistory ? "open" : ""}>
          <summary class="dossier-collapsible-summary">
            <div class="dossier-collapsible-summary-left">
              <span class="dossier-section-kicker">${icon("archive", 14)} Historial de incidencias y cambios cerrados (${closedRegs.length})</span>
            </div>
            <span class="dossier-collapsible-chevron">${icon("chevronDown", 15)}</span>
          </summary>
          <div class="dossier-collapsible-body">
            ${closedRegs.length ? closedRegs.map(r => {
              const sum = SUMINISTROS.find(s => s.id === r.sumId);
              return `
                <details class="reg-history-item">
                  <summary>
                    <span class="incident-chip-id">${r.id}</span>
                    <span class="reg-history-date">${r.fechaRegistro}</span>
                    <span class="reg-history-sum">${r.sumId || "General"}${sum ? ` · ${escHTML(sum.tipo)}` : ""}</span>
                    <strong class="reg-history-title">${escHTML(r.titulo)}</strong>
                    <span class="dossier-collapsible-chevron">${icon("chevronDown", 14)}</span>
                  </summary>
                  ${renderRegistroCardHTML(exp, r, { isRoleAdmin, isRoleCliente, isRoleProveedor, isDestinatario })}
                </details>
              `;
            }).join("") : `<p class="reg-empty">Todavía no hay registros cerrados.</p>`}
          </div>
        </details>
      `;

      tabContent = `
        <div class="incident-container">
          <div class="incident-filter-bar">
            <span class="reg-summary-text">
              <b>${openRegs.length}</b> ${openRegs.length === 1 ? "registro abierto" : "registros abiertos"} · <b>${closedRegs.length}</b> ${closedRegs.length === 1 ? "cerrado" : "cerrados"}
            </span>
            ${isRoleAdmin ? `
              <button class="admin-primary-button" type="button" data-open-reg-modal="${exp.id}">
                ${icon("plus", 14)} Registrar incidencia/cambio
              </button>
            ` : ""}
          </div>

          ${openRegs.length ? openRegs.map(r => renderRegistroCardHTML(exp, r, { isRoleAdmin, isRoleCliente, isRoleProveedor, isDestinatario })).join("") : `
            <div class="reg-empty-card">
              <p>No hay incidencias ni cambios abiertos.</p>
              <span>${isRoleAdmin ? "Cuando el cliente o el proveedor comuniquen una incidencia o un cambio, regístralo aquí." : "SOFEIN registrará aquí las incidencias y cambios que requieran tu firma."}</span>
            </div>
          `}

          ${closedHistoryHTML}
        </div>
      `;
    } else if (activeDossierTab === "passport") {
      tabContent = `<div class="passport-print-root">${renderPassportSection(exp, isDestinatario)}</div>`;
    } else if (activeDossierTab === "notes") {
      // Anotaciones internas (solo SOFEIN)
      const notes = cambiosLog.filter(c => c.soloAdmin);
      tabContent = `
        <div class="history-container">
          <div class="incident-filter-bar">
            <span class="reg-summary-text"><b>${notes.length}</b> ${notes.length === 1 ? "anotación interna" : "anotaciones internas"} · Solo las ve SOFEIN</span>
            <button class="admin-primary-button" type="button" data-open-change-log-modal="${exp.id}">
              ${icon("plus", 14)} Añadir anotación interna
            </button>
          </div>
          ${notes.length ? renderHistoryTableHTML(notes) : `<div class="reg-empty-card"><p>Todavía no hay anotaciones internas.</p></div>`}
        </div>
      `;
    } else if (activeDossierTab === "history") {
      // Historial de actividad completo (solo SOFEIN), filtrable por fase y suministro
      const allSums = SUMINISTROS.filter(s => s.expId === exp.id);
      const filtered = cambiosLog.filter(c => {
        if (!historyIncludeNotes && c.soloAdmin) return false;
        if (historyPhaseFilter !== "all" && String(c.fase ?? "") !== historyPhaseFilter) return false;
        if (historySumFilter !== "all" && (c.suministro || "General") !== historySumFilter) return false;
        return true;
      });
      tabContent = `
        <div class="history-container">
          <div class="history-filter-bar">
            <label>
              Fase
              <select data-history-filter="phase">
                <option value="all">Todas las fases</option>
                ${PHASES.map((p, i) => `<option value="${i}" ${historyPhaseFilter === String(i) ? "selected" : ""}>${p.page === "estudio" ? "Estudio" : "Expediente"} · ${p.num}. ${p.name}</option>`).join("")}
              </select>
            </label>
            <label>
              Suministro
              <select data-history-filter="sum">
                <option value="all">Todos</option>
                <option value="General" ${historySumFilter === "General" ? "selected" : ""}>General del expediente</option>
                ${allSums.map(su => `<option value="${su.id}" ${historySumFilter === su.id ? "selected" : ""}>${su.id} · ${escHTML(su.tipo)}</option>`).join("")}
              </select>
            </label>
            <label class="history-check">
              <input type="checkbox" data-history-filter="notes" ${historyIncludeNotes ? "checked" : ""} />
              Incluir anotaciones internas
            </label>
            <span class="history-count">${filtered.length} de ${cambiosLog.length} entradas</span>
          </div>
          ${filtered.length ? renderHistoryTableHTML(filtered) : `
            <div class="reg-empty-card"><p>No hay actividad con estos filtros.</p></div>
          `}
        </div>
      `;
    } else if (activeDossierTab === "comms") {
      // Pantalla 6: Avisos & Hitos del Expediente filtrados por perfil y alcance (Fase y Suministro)
      const visibleSumIds = new Set(expSuministros.map(s => s.id));
      const allRoleNotices = NOTICES.filter(n => {
        if (n.expId !== exp.id || !canRoleSeeNotice(n, activeRole)) return false;
        if (isRoleProveedor && n.sumId && !visibleSumIds.has(n.sumId)) return false;
        return true;
      });

      const matchesPhase = (n) => isStudyPage || commsPhaseScope === "all" || getNoticePhaseIdx(n) === activeDossierPhase;
      const matchesSum = (n) => {
        if (commsSumScope === "all" || !currentSum) return true;
        if (!n.sumId && (!n.suministro || n.suministro === "General")) return true;
        return n.sumId === currentSum.id || String(n.suministro || "").includes(currentSum.id.replace("SUM-", ""));
      };

      const countThisPhase = allRoleNotices.filter(n => getNoticePhaseIdx(n) === activeDossierPhase && matchesSum(n)).length;
      const countAllPhases = allRoleNotices.filter(n => matchesSum(n)).length;

      const countThisSum = currentSum
        ? allRoleNotices.filter(n => matchesPhase(n) && (n.sumId === currentSum.id || String(n.suministro || "").includes(currentSum.id.replace("SUM-", "")) || !n.sumId)).length
        : allRoleNotices.length;
      const countAllSums = allRoleNotices.filter(n => matchesPhase(n)).length;

      const roleNotices = allRoleNotices.filter(n => matchesPhase(n) && matchesSum(n));
      const activeNotices = roleNotices.filter(n => !completedNotices.has(n.id));
      const completedList = roleNotices.filter(n => completedNotices.has(n.id));

      const commsScopeBarHTML = `
        <p class="dossier-avisos-hint">${icon("info", 13)} Los avisos cuentan lo que ha pasado. Lo que tienes que hacer está arriba, en «Acciones pendientes».</p>
        <div class="doc-manager-bar" style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
            ${isStudyPage ? "" : `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-size:0.74rem;font-weight:650;color:var(--entity-muted)">Alcance de fase:</span>
              <div class="avisos-group-buttons">
                <button class="avisos-group-btn ${commsPhaseScope === "phase" ? "is-active" : ""}" type="button" data-comms-phase-scope="phase">
                  Fase ${PHASES[activeDossierPhase].num}: ${phaseNameFor(exp, activeDossierPhase, true)} (${countThisPhase})
                </button>
                <button class="avisos-group-btn ${commsPhaseScope === "all" ? "is-active" : ""}" type="button" data-comms-phase-scope="all">
                  Todas las fases (${countAllPhases})
                </button>
              </div>
            </div>`}

            ${expSuministros.length > 1 && currentSum ? `
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span style="font-size:0.74rem;font-weight:650;color:var(--entity-muted)">Suministro:</span>
                <div class="avisos-group-buttons">
                  <button class="avisos-group-btn ${commsSumScope === "current" ? "is-active" : ""}" type="button" data-comms-sum-scope="current">
                    ${currentSum.id} (${countThisSum})
                  </button>
                  <button class="avisos-group-btn ${commsSumScope === "all" ? "is-active" : ""}" type="button" data-comms-sum-scope="all">
                    ${isRoleProveedor ? `Mis suministros (${countAllSums})` : `Todos los suministros (${countAllSums})`}
                  </button>
                </div>
              </div>
            ` : ""}
          </div>

          ${isRoleAdmin ? `
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <button class="admin-primary-button" type="button" data-open-exp-notice-modal="${exp.id}" style="font-size:0.74rem">
                ${icon("plus", 13)} Emitir Aviso
              </button>
            </div>
          ` : ""}
        </div>
      `;

      const tableHeaderHTML = `
        <div class="admin-doc-table-head avisos-grid group-none">
          <span class="avisos-th ${avisosSortCol === 'tipo' ? 'is-sorted' : ''}" data-sort-aviso="tipo" title="Ordenar por tipo/prioridad">
            Tipo ${getAvisosSortIndicator('tipo')}
          </span>
          <span class="avisos-th ${avisosSortCol === 'titulo' ? 'is-sorted' : ''}" data-sort-aviso="titulo" title="Ordenar por aviso/actividad">
            Aviso / Actividad ${getAvisosSortIndicator('titulo')}
          </span>
          <span class="avisos-th ${avisosSortCol === 'expId' ? 'is-sorted' : ''}" data-sort-aviso="expId" title="Ordenar por expediente">
            Expediente ${getAvisosSortIndicator('expId')}
          </span>
          <span class="avisos-th ${avisosSortCol === 'suministro' ? 'is-sorted' : ''}" data-sort-aviso="suministro" title="Ordenar por suministro">
            Suministro ${getAvisosSortIndicator('suministro')}
          </span>
          <span class="avisos-th ${avisosSortCol === 'categoria' ? 'is-sorted' : ''}" data-sort-aviso="categoria" title="Ordenar por categoría">
            Categoría ${getAvisosSortIndicator('categoria')}
          </span>
          <span class="avisos-th ${avisosSortCol === 'fecha' ? 'is-sorted' : ''}" data-sort-aviso="fecha" title="Ordenar por fecha">
            Fecha ${getAvisosSortIndicator('fecha')}
          </span>
          <span style="text-align:right">Acciones</span>
        </div>
      `;

      const renderDossierNoticeRow = (n, isCompleted = false) => {
        const sumLabel = (n.suministro || "General").replace(/^SUM-?/i, "");
        return `
          <article class="admin-doc-row avisos-grid group-none">
            <span style="display:grid;place-items:center;width:34px;height:34px;border-radius:6px;background:var(--entity-panel-2)">
              ${icon(n.tagClass === "warning" ? "alert" : n.tagClass === "review" ? "file" : "check", 16)}
            </span>
            <div style="min-width:0">
              <strong style="display:block;margin-bottom:2px;cursor:pointer" data-go="${n.enlace}">${n.titulo}</strong>
              <small style="color:var(--entity-muted);display:block;line-height:1.4">${n.descripcion}</small>
            </div>
            <div>
              <button class="avisos-exp-chip-link" type="button" data-go="#${activeRole}/expedientes/${n.expId}" title="Expediente ${n.expId}">
                ${icon("folder", 12)} ${n.expId}
              </button>
            </div>
            <div>
              <button class="avisos-sum-chip" type="button" data-go="#${activeRole}/expedientes/${n.expId}?tab=deliverables${n.sumId ? `&sumId=${n.sumId}` : ""}" title="Suministro: ${sumLabel}">
                ${icon("box", 12)} <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${sumLabel}</span>
              </button>
            </div>
            <div>
              <span class="dossier-chip" style="font-size:0.68rem;white-space:nowrap">${n.categoria}</span>
            </div>
            <div style="white-space:nowrap">
              <time style="font-size:0.72rem;color:var(--entity-faint)">${n.fecha}</time>
            </div>
            <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;white-space:nowrap">
              ${!isCompleted ? `
                <button class="admin-quiet-button" type="button" data-go="${n.enlace}">${n.accion || "Ver"}</button>
                <button class="admin-quiet-button" type="button" data-complete-notice="${n.id}" data-dismiss-notice="${n.id}" title="Marcar aviso como leído" style="color:var(--entity-accent)">
                  ${icon("check", 12)} Leído
                </button>
              ` : `
                <button class="admin-quiet-button" type="button" data-restore-notice="${n.id}" style="color:var(--entity-accent)" title="Marcar aviso como no leído">
                  ${icon("refresh", 12)} No leído
                </button>
              `}
            </div>
          </article>
        `;
      };

      tabContent = `
        <div class="incident-container">
          ${commsScopeBarHTML}

          <section class="admin-document-list" style="border:1px solid var(--entity-line);border-radius:10px;overflow:hidden;background:var(--entity-panel)">
            ${tableHeaderHTML}
            ${activeNotices.length ? sortNotices(activeNotices).map(n => renderDossierNoticeRow(n)).join("") : `
              <div style="padding:36px;text-align:center;color:var(--entity-muted)">
                No hay avisos sin leer.
              </div>
            `}
          </section>

          ${completedList.length ? `
            <details class="admin-discarded-details">
              <summary id="toggleDiscardedSummary">
                <span>${icon("check", 14)} Avisos leídos (${completedList.length})</span>
                <span style="font-size:0.72rem;color:var(--entity-faint)">Desplegar para revisarlos</span>
              </summary>
              <div class="admin-discarded-list">
                ${sortNotices(completedList).map(n => renderDossierNoticeRow(n, true)).join("")}
              </div>
            </details>
          ` : ""}
        </div>
      `;
    }

    const visibleSumIdsForBadge = new Set(expSuministros.map(s => s.id));
    const expNotices = NOTICES.filter(n => {
      if (n.expId !== exp.id || !canRoleSeeNotice(n, activeRole) || completedNotices.has(n.id)) return false;
      if (isRoleProveedor && n.sumId && !visibleSumIdsForBadge.has(n.sumId)) return false;
      return true;
    });
    // Badge: registros abiertos (pendientes de firma) visibles para el perfil
    const totalRegistroBadge = exp.incidencias
      .filter(r => !isRegistroCerrado(r) && (!isRoleProveedor || !r.sumId || visibleSumIdsForBadge.has(r.sumId))).length;

    // Indicador contextual de alcance (solo Destinatario; Cliente y Proveedor no lo necesitan)
    const roleScopeNoticeHTML = isDestinatario ? `
      <div class="dossier-role-scope-strip">
        <span class="dossier-role-scope-badge">
          ${icon("eye", 13)}
          <b>Vista ${PLAYERS[activeRole]?.shortLabel || activeRole}:</b>
          Modo auditoría de trazabilidad para destinatario final (${exp.destinatarioFinal}).
        </span>
      </div>
    ` : "";

    // Cabecera mínima que aparece al hacer scroll: expediente / suministro / fase
    const stickyHTML = `
      <div class="dossier-sticky-anchor">
        <div class="dossier-sticky-bar" id="dossierStickyBar">
          <a href="#${activeRole}/expedientes">Expedientes</a>
          <i>/</i>
          <button type="button" class="dossier-sticky-link dossier-sticky-exp" data-sticky-jump="dossierAnchorExp" title="Ir a la ficha del expediente"><b>${exp.id}</b> ${escHTML(v.tituloGenerico)}</button>
          ${currentSum ? `<i>/</i><button type="button" class="dossier-sticky-link" data-sticky-jump="dossierAnchorSums" title="Ir a los suministros"><b>${currentSum.id}</b> ${escHTML(currentSum.tipo)}</button>` : ""}
          <i>/</i>
          <button type="button" class="dossier-sticky-link dossier-sticky-phase" data-sticky-jump="dossierAnchorPhases" title="Ir al selector de fases">Fase ${PHASES[activeDossierPhase].num} · ${phaseNameFor(exp, activeDossierPhase)}</button>
          <i>/</i>
          <button type="button" class="dossier-sticky-link" data-sticky-jump="dossierAnchorTabs" title="Ir a las pestañas">${escHTML(({ deliverables: "Documentación", incidents: "Registro", comms: "Avisos", notes: "Anotaciones", passport: "Certificado SOFEIN", history: "Historial" })[activeDossierTab] || "Documentación")}</button>
        </div>
      </div>
    `;

    return `
      <div class="dossier-builder">
        ${stickyHTML}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:10px">
          <div class="dossier-breadcrumb" style="margin-bottom:0">
            <a href="#${activeRole}/${pageSection(page)}">← Volver a ${pageWord}s</a> / <span>${dossierCode}</span>
          </div>
          ${roleScopeNoticeHTML}
        </div>

        ${exp.estado === "pending_validation" ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px;border-radius:10px;background:rgba(234,179,8,0.08);border:1px solid rgba(234,179,8,0.3);margin-bottom:18px;animation:filterFadeIn 0.2s ease-out">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="display:grid;place-items:center;width:34px;height:34px;border-radius:6px;background:rgba(234,179,8,0.15);color:var(--entity-warning)">
                ${icon("shield", 18)}
              </span>
              <div>
                <strong style="color:var(--entity-text);font-size:0.88rem">${isStudyPage ? "Estudio" : "Expediente"} pendiente de validación por SOFEIN</strong>
                <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${exp.solicitante ? `Lo ha solicitado ${escHTML(solicitanteTexto(exp.solicitante))}, de ${escHTML(exp.cliente)}.` : "Lo ha solicitado el cliente."} Hay que revisar los pliegos antes de buscar proveedores.</p>
              </div>
            </div>
            ${activeRole === "admin" ? `
              <button class="admin-primary-button" type="button" data-validate-exp="${exp.id}" style="white-space:nowrap">
                ${icon("check", 14)} Validar y activar ${isStudyPage ? "estudio" : "expediente"}
              </button>
            ` : `
              <span style="font-size:0.75rem;color:var(--entity-warning);font-weight:600">En revisión técnica por SOFEIN</span>
            `}
          </div>
        ` : ""}

        ${exp.cerrado ? `
          <div class="exp-closed-banner">
            <span class="exp-closed-banner-icon">${icon("archive", 18)}</span>
            <div>
              <strong>${isStudyPage ? "Estudio" : "Expediente"} cerrado${exp.fechaCierre ? ` el ${escHTML(exp.fechaCierre)}` : ""} sin finalizar · ${escHTML(getMotivoCierreLabel(exp) || "Motivo sin indicar")}</strong>
              ${exp.motivoCierreDetalle ? `<p>${escHTML(exp.motivoCierreDetalle)}</p>` : ""}
            </div>
          </div>
        ` : ""}

        ${isRoleAdmin && exp.confirmacionAvisoPendienteAdmin ? `
          <div class="exp-confirm-banner is-accepted" data-exp-accepted-banner="${exp.id}">
            <div style="display:flex;align-items:center;gap:12px">
              <span class="exp-confirm-banner-icon">${icon("check", 18)}</span>
              <div>
                <strong>El cliente ha aceptado el expediente</strong>
                <p>${escHTML(exp.cliente)} confirmó los datos, los suministros y los documentos el ${escHTML(exp.confirmacionClienteFecha || "hoy")}. Ya puedes seguir con la gestión del expediente.</p>
              </div>
            </div>
            <button class="admin-quiet-button" type="button" data-dismiss-accepted-banner="${exp.id}">${icon("x", 12)} Entendido</button>
          </div>
        ` : ""}

        ${confirmPendingHere && isRoleCliente ? `
          <div class="exp-confirm-banner is-top-confirm" id="dossierConfirmTop">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0">
              <span class="exp-confirm-banner-icon">${icon("check", 18)}</span>
              <div style="min-width:0">
                <strong>SOFEIN ha creado este ${pageWord} para ti</strong>
                <p>Revisa los datos generales, cada suministro y los documentos. Si ves algún error, avisa a SOFEIN antes de confirmar.</p>
                <label class="exp-confirm-check"><input type="checkbox" id="confirmExpCheck"> Declaro que he revisado todos los datos incluidos en este ${pageWord} y son correctos</label>
                <p class="exp-confirm-error" id="confirmExpError" hidden>Debe revisar toda la información y confirmar que es correcta marcando la casilla.</p>
              </div>
            </div>
            <button class="admin-primary-button" type="button" data-confirm-exp="${exp.id}" data-confirm-key="${confirmKey}" style="white-space:nowrap">
              ${icon("check", 14)} Confirmar ${pageWord}
            </button>
          </div>
        ` : ""}

        <!-- 1. Tarjeta de Expediente (Adaptada según el perfil activo) -->
        <section class="dossier-exp-summary-card" id="dossierAnchorExp">
          <div class="dossier-exp-summary-top">
            <div class="dossier-exp-summary-left">
              <span class="dossier-exp-state-pill">
                <i class="exp-v2-dot ${v.estadoDotClass}"></i>
                <span>${v.estadoLabel}</span>
              </span>
              <span class="exp-v2-code">${dossierCode}</span>
              ${!isRoleProveedor && !isDestinatario ? `<span class="dossier-page-kicker">${isStudyPage ? "Estudio" : "Expediente"}</span>` : ""}
              ${isRoleAdmin ? (isStudyPage && canChangeProceso(exp) ? `
                <select class="proceso-select" data-proceso-select="${exp.id}" aria-label="Proceso" title="Se puede cambiar hasta que se pidan las cotizaciones">
                  <option value="no_convencional" ${isConvencional(exp) ? "" : "selected"}>NO CONVENCIONAL</option>
                  <option value="convencional" ${isConvencional(exp) ? "selected" : ""}>CONVENCIONAL</option>
                </select>` : procesoTagHTML(exp)) : ""}
              ${isRoleAdmin && exp.origen === "directo" ? `<span class="proceso-tag" title="Expediente creado desde cero, sin Estudio">DESDE CERO</span>` : ""}
              ${isRoleAdmin ? (confirmPendingHere
                ? `<span class="confirm-mark is-pending" title="El cliente todavía no ha confirmado este ${pageWord}">${icon("alert", 12)} Pendiente de confirmar</span>`
                : `<span class="confirm-mark is-ok" title="${(getClientConfirm(exp, confirmKey) || {}).fecha ? `Confirmado el ${escHTML(getClientConfirm(exp, confirmKey).fecha)}` : "Confirmado por el cliente"}">${icon("check", 12)} Confirmado</span>`) : ""}
            </div>

            <div class="dossier-exp-summary-actions">
              ${isStudyPage && expHasPage(exp, "expediente") ? `
                <button type="button" class="admin-quiet-button" data-go="#${activeRole}/expedientes/${exp.id}" title="Suministros de este estudio que ya tienen contrato">
                  ${icon("folder", 13)} Ver expediente
                </button>
              ` : isRoleAdmin ? (
                !exp.cerrado ? `
                  <button type="button" class="btn-close-exp-anytime" data-toggle-exp-closed="${exp.id}" title="Cerrar ${pageWord}">
                    ${icon("archive", 13)} Cerrar ${pageWord}
                  </button>
                ` : `
                  <button type="button" class="btn-close-exp-anytime is-closed-state" data-toggle-exp-closed="${exp.id}" title="Haz clic para reabrir el ${pageWord}">
                    ${icon("check", 13)} ${isStudyPage ? "Estudio" : "Expediente"} cerrado (${exp.fechaCierre || "Cerrado"}) · Reabrir
                  </button>
                `
              ) : (exp.cerrado ? `
                <span class="dossier-chip" style="background:rgba(100,116,139,0.12);color:var(--entity-muted);font-weight:600">
                  ${icon("check", 12)} ${isStudyPage ? "Estudio" : "Expediente"} cerrado
                </span>
              ` : "")}
              ${!isStudyPage && !isRoleProveedor && !isDestinatario && expHasPage(exp, "estudio", activeRole) ? `
                <button type="button" class="admin-quiet-button" data-go="#${activeRole}/estudios/${exp.id}" title="Alcance, proveedores y contrato de estos suministros">
                  ${icon("search", 13)} Ver estudio
                </button>
              ` : ""}
            </div>
          </div>

          ${(() => {
            // Pendientes dentro de la caja blanca, sin caja naranja (reunión 1 dic), y lo primero que se lee (Ángel, 23 dic)
            const acts = (!expView.cerrado && v.hasPendingAction) ? getExpPendingActions(expView, activeRole) : [];
            if (!acts.length) return "";
            return `
              <div class="dossier-pending-inline is-top">
                <span class="exp-v2-label"><i class="dossier-pending-dot"></i>${acts.length === 1 ? "1 acción pendiente" : `${acts.length} acciones pendientes`}</span>
                <ul>
                  ${acts.map(a => `<li><a href="${a.go}" data-pending-go="${a.go}">${escHTML(a.label)} ${icon("chevron", 11)}</a></li>`).join("")}
                </ul>
              </div>`;
          })()}

          ${isStudyPage ? renderStudyStatusBar(exp, currentSum) : renderOrderStatusBar(exp, currentSum, activeRole)}

          <h2 class="dossier-exp-generic-title">${v.tituloGenerico}</h2>

          <div class="dossier-exp-summary-grid">
            <div class="dossier-exp-summary-item">
              <span class="exp-v2-label">${summaryNumSuministrosLabel}</span>
              <strong class="exp-v2-val">${summaryNumSuministrosVal}</strong>
            </div>
            ${!isStudyPage ? `<div class="dossier-exp-summary-item">
              <span class="exp-v2-label">${summaryBudgetLabel}</span>
              <strong class="exp-v2-val">${summaryBudgetVal}</strong>
            </div>` : ""}
            ${canRoleSeeDestino(activeRole) ? `<div class="dossier-exp-summary-item">
              <span class="exp-v2-label">Destino</span>
              <strong class="exp-v2-val" title="${exp.destinatarioFinal}">${exp.destinatarioFinal}</strong>
            </div>` : ""}
            <div class="dossier-exp-summary-item">
              <span class="exp-v2-label">${activeRole === "proveedor" && isConvencional(exp) ? "Cliente" : "Cliente (constructor)"}</span>
              <strong class="exp-v2-val" title="${escHTML(partyNameFor(exp, "cliente", exp.cliente))}">${escHTML(partyNameFor(exp, "cliente", exp.cliente))}</strong>
            </div>
            ${isStudyPage && exp.solicitante ? `<div class="dossier-exp-summary-item">
              <span class="exp-v2-label">Solicitado por</span>
              <strong class="exp-v2-val" title="${escHTML(solicitanteTexto(exp.solicitante))}">${escHTML(exp.solicitante.nombre)}${exp.solicitante.cargo ? ` <small class="exp-v2-sub">${escHTML(exp.solicitante.cargo)}</small>` : ""}</strong>
            </div>` : ""}
            <div class="dossier-exp-summary-item">
              <span class="exp-v2-label">Próxima entrega ${renderEntregasInfo(exp)}</span>
              <div class="exp-v2-delivery-wrap" style="justify-content:flex-start">
                <strong class="exp-v2-delivery-date">${summaryNextDeliveryDate}</strong>
                <span class="exp-v2-delivery-diff is-${v.proximaEntregaTone}">${v.proximaEntregaDiff}</span>
              </div>
            </div>
          </div>
          ${(() => {
            const conv = isConvencional(exp);
            if (isStudyPage && conv) return "";
            const directo = exp.origen === "directo";
            const servicios = getExpServicios(expView);
            const editable = isRoleAdmin && (directo || (!conv && (expView._xpNum || 1) === 1)) && !expView.cerrado && !expView.finalizado;
            if (!servicios.length && !editable) return "";
            const propios = (exp.servicios || []).length;
            const nota = editable && !directo ? "Los del proveedor van en su cotización. Añade aquí solo los que cobre SOFEIN." : servicios.length && !isStudyPage ? "Incluidos en el presupuesto." : "";
            return `
              <div class="dossier-exp-notes dossier-servicios">
                <div class="dossier-servicios-head">
                  <span class="exp-v2-label">${icon("truck", 12)} Servicios adicionales ${isRoleAdmin ? renderVisibilityHint(conv ? "SOFEIN y el cliente" : "SOFEIN, el cliente y el proveedor que lo cobre") : ""}</span>
                  ${editable ? `<button type="button" class="admin-quiet-button" data-edit-servicios="${exp.id}">${icon(propios ? "edit" : "plus", 12)} ${propios ? "Editar" : "Añadir servicio"}</button>` : ""}
                </div>
                ${servicios.length ? `<div class="servicios-read">${renderServiciosReadHTML(servicios)}</div>` : ""}
                ${nota ? `<small>${nota}</small>` : ""}
              </div>`;
          })()}
          ${getExpNotas(exp, activeRole).map(n => `
            <div class="dossier-exp-notes">
              <span class="exp-v2-label">${icon("edit", 12)} Notas del ${exp.origen === "directo" ? "expediente" : "estudio"} ${isRoleAdmin ? renderVisibilityHint(notaVisibilityText(n.visibleTo)) : ""}</span>
              <p>${escHTML(n.texto)}</p>
            </div>
          `).join("")}
        </section>

        <!-- 2. Suministros del expediente (Filtrados por perfil, con título más legible) -->
        ${suministrosCardsHTML}

        <hr class="dossier-section-divider" />

        <!-- 3. Stepper de las 4 Fases (con título más grande y más oscuro) -->
        <div class="dossier-phases-block" id="dossierAnchorPhases">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
            <span class="dossier-phases-heading-with-icon">
              <span class="sum-type-icon-badge is-small">${icon(currentSumIconName, 14)}</span>
              <span>Fases${currentSum ? ` del suministro ${currentSum.id} (${currentSum.tipo})` : " del expediente"}</span>
            </span>
            <span style="font-size:0.76rem;color:var(--entity-accent);font-weight:650">
              ${isCurrentContextClosed ? `Cerrado en la fase ${PHASES[activeEntityPhaseActual].num}. ${phaseNameFor(exp, activeEntityPhaseActual)}` : isCurrentContextFinished ? `Finalizado · ${PHASES.length}/${PHASES.length} fases completadas` : `Fase activa: ${PHASES[activeEntityPhaseActual].num}. ${phaseNameFor(exp, activeEntityPhaseActual)}`}
            </span>
          </div>
          <div class="dossier-stepper ${activeRole === "proveedor" ? "is-provider-phases" : "is-4-phases"} is-full-width">
            ${stepperHTML}
          </div>
        </div>

        <!-- 4. Barra de Estado, Fase, Nombre y Botones adaptados al perfil -->
        ${phaseOpsPanelBelowStepperHTML}

        <!-- 5. Selector y Matching ENCIMA del menú (sólo visible en Fase 2: Proveedores) -->
        ${selectorAboveMenuHTML}
        ${contractAboveMenuHTML}
        ${actaAboveMenuHTML}

        ${(isRoleCliente || isRoleProveedor) && activeDossierPhase === PHASES.length - 1 ? `
          <div class="passport-cta-bar ${v.isCompleted ? "is-ready" : ""}">
            <div class="passport-cta-copy">
              <span class="passport-cta-icon">${icon("award", 20)}</span>
              <div>
                <strong>Certificado SOFEIN</strong>
                <small>${v.isCompleted ? "Tu certificado con la trazabilidad completa del suministro ya está disponible." : exp.cerrado ? "El expediente se cerró sin finalizar, así que no se emite certificado final." : "Se emitirá cuando SOFEIN finalice el expediente."}</small>
              </div>
            </div>
            <button class="passport-cta-btn" type="button" ${v.isCompleted ? `data-switch-dossier-tab="passport"` : `disabled title="Disponible cuando SOFEIN finalice el expediente"`}>
              ${icon(v.isCompleted ? "award" : "lock", 15)} Conseguir Certificado SOFEIN
            </button>
          </div>
        ` : ""}

        <!-- Encuesta de satisfacción retirada (Ángel, 9 dic): el acta de recepción cumple esa función -->

        <hr class="dossier-section-divider" />

        <!-- 6. Menú de Secciones del Expediente -->
        <div class="dossier-tabs" id="dossierAnchorTabs">
          ${canSeeDocsTab ? `<button class="dossier-tab-btn ${activeDossierTab === "deliverables" ? "is-active" : ""}" type="button" data-switch-dossier-tab="deliverables">
            ${icon("file", 16)} Documentación
          </button>` : ""}
          ${!isStudyPage ? `<button class="dossier-tab-btn ${activeDossierTab === "incidents" ? "is-active" : ""}" type="button" data-switch-dossier-tab="incidents">
            ${icon("alert", 16)} Registro de incidencias y cambios
            ${totalRegistroBadge ? `<b class="badge">${totalRegistroBadge}</b>` : ""}
          </button>` : ""}
          <button class="dossier-tab-btn ${activeDossierTab === "comms" ? "is-active" : ""}" type="button" data-switch-dossier-tab="comms">
            ${icon("inbox", 16)} Avisos
            ${expNotices.length ? `<b class="badge">${expNotices.length}</b>` : ""}
          </button>
          ${isRoleAdmin ? `
            <button class="dossier-tab-btn ${activeDossierTab === "notes" ? "is-active" : ""}" type="button" data-switch-dossier-tab="notes">
              ${icon("lock", 16)} Anotaciones
            </button>
          ` : ""}
          ${isRoleAdmin && SHOW_HISTORY_TAB ? `
            <button class="dossier-tab-btn ${activeDossierTab === "history" ? "is-active" : ""}" type="button" data-switch-dossier-tab="history">
              ${icon("activity", 16)} Historial
            </button>
          ` : ""}
          ${canSeePassportTab && !isStudyPage ? `
            <button class="dossier-tab-btn is-passport-tab ${activeDossierTab === "passport" ? "is-active" : ""}" type="button" data-switch-dossier-tab="passport">
              ${icon("award", 16)} Certificado SOFEIN
            </button>
          ` : ""}
        </div>

        <!-- Contenido de la Sección -->
        ${tabContent}


      </div>
    `;
  }

  /* ============================================================
     ENCUESTA DE SATISFACCIÓN EN EL CIERRE (reunión con Flor)
     El cliente la ve durante 15 días desde que el suministro entra en Cierre;
     SOFEIN ve su estado (pendiente / recibida / cerrada) y la respuesta.
     ============================================================ */
  const ENCUESTAS_KEY = "sofein_encuestas_v1";
  const ENCUESTA_DIAS = 15;
  const ENCUESTAS = (() => {
    try { return JSON.parse(localStorage.getItem(ENCUESTAS_KEY) || "{}") || {}; } catch (e) { return {}; }
  })();
  const saveEncuestas = () => { try { localStorage.setItem(ENCUESTAS_KEY, JSON.stringify(ENCUESTAS)); } catch (e) { /* sin almacenamiento */ } };
  const encuestaKey = (exp, sum) => `${exp.id}|${sum ? sum.id : "general"}`;

  function getEncuesta(exp, sum) {
    const key = encuestaKey(exp, sum);
    if (!ENCUESTAS[key]) {
      ENCUESTAS[key] = { estado: "pendiente", inicioIso: new Date().toISOString(), respuesta: "", fechaRespuesta: null };
      saveEncuestas();
    }
    const enc = ENCUESTAS[key];
    const dias = Math.floor((Date.now() - new Date(enc.inicioIso).getTime()) / 86400000);
    enc.diasRestantes = Math.max(0, ENCUESTA_DIAS - dias);
    if (enc.estado === "pendiente" && enc.diasRestantes === 0) { enc.estado = "cerrada"; enc.cierreAuto = true; saveEncuestas(); }
    return enc;
  }

  function getEncuestaPregunta(exp, sum) {
    if (sum) {
      const tipo = String(sum.tipo || "material").toLowerCase();
      return `¿Todo está bien con el suministro de ${sum.unidades ? `${sum.unidades} ` : ""}${tipo}?`;
    }
    return `¿Todo está bien con los suministros del expediente ${exp.id}?`;
  }

  function renderEncuestaStrip(exp, sum, isAdminView) {
    const enc = getEncuesta(exp, sum);
    const key = encuestaKey(exp, sum);
    const pregunta = getEncuestaPregunta(exp, sum);
    const estadoLabel = { pendiente: "Pendiente", recibida: "Recibida", cerrada: "Cerrada" }[enc.estado];
    const estadoClass = { pendiente: "pending", recibida: "complete", cerrada: "not-required" }[enc.estado];

    if (isAdminView) {
      return `
        <div class="survey-strip">
          <div class="survey-strip-head">
            <span class="survey-strip-icon">${icon("mail", 16)}</span>
            <div class="survey-strip-copy">
              <strong>Encuesta de satisfacción al cliente</strong>
              <small>${escHTML(pregunta)}</small>
            </div>
            <span class="entity-status ${estadoClass}"><i></i>${estadoLabel}</span>
          </div>
          <div class="survey-strip-body">
            ${enc.estado === "recibida" || (enc.estado === "cerrada" && enc.respuesta) ? `
              <blockquote class="survey-answer">${escHTML(enc.respuesta)}</blockquote>
              <small class="survey-meta">Respondida el ${escHTML(formatSugDate(enc.fechaRespuesta))}</small>
            ` : `
              <small class="survey-meta">${enc.estado === "pendiente" ? `Sin respuesta todavía · el cliente la verá ${enc.diasRestantes === 1 ? "1 día más" : `${enc.diasRestantes} días más`}.` : enc.cierreAuto ? `Cerrada sin respuesta al pasar ${ENCUESTA_DIAS} días.` : "Cerrada por SOFEIN sin respuesta."}</small>
            `}
            ${enc.estado !== "cerrada" ? `<button class="admin-quiet-button" type="button" data-survey-close="${escHTML(key)}" style="padding:4px 10px;font-size:0.74rem">${icon("check", 12)} Cerrar encuesta</button>` : ""}
          </div>
        </div>`;
    }

    // Cliente: solo mientras esté pendiente; después, un agradecimiento discreto
    if (enc.estado === "recibida") {
      return `<div class="survey-strip is-done"><span class="survey-strip-icon">${icon("check", 15)}</span><small>Gracias por responder a la encuesta de satisfacción de este suministro.</small></div>`;
    }
    if (enc.estado !== "pendiente") return "";
    return `
      <form class="survey-strip" data-survey-form="${escHTML(key)}">
        <div class="survey-strip-head">
          <span class="survey-strip-icon">${icon("mail", 16)}</span>
          <div class="survey-strip-copy">
            <strong>${escHTML(pregunta)}</strong>
            <small>Encuesta de satisfacción · disponible ${enc.diasRestantes === 1 ? "1 día más" : `${enc.diasRestantes} días más`} · ${renderVisibilityHint("SOFEIN")}</small>
          </div>
        </div>
        <div class="survey-strip-body">
          <textarea class="create-exp-input" name="respuesta" rows="2" required placeholder="Cuéntanos cómo ha ido el suministro: calidad, plazos, documentación, trato…" style="height:auto;padding:9px 12px;resize:vertical;flex:1;min-width:220px"></textarea>
          <button class="admin-primary-button" type="submit">${icon("mail", 13)} Enviar respuesta</button>
        </div>
      </form>`;
  }

  function bindEncuestaEvents() {
    document.querySelectorAll("[data-survey-form]").forEach(form => form.addEventListener("submit", e => {
      e.preventDefault();
      const respuesta = form.elements.respuesta.value.trim();
      if (!respuesta) { showToast("Escribe tu respuesta antes de enviarla"); form.elements.respuesta.focus(); return; }
      const enc = ENCUESTAS[form.dataset.surveyForm];
      if (!enc) return;
      Object.assign(enc, { estado: "recibida", respuesta, fechaRespuesta: new Date().toISOString() });
      saveEncuestas();
      showToast("✓ Gracias, hemos recibido tu respuesta");
      renderApp();
    }));
    document.querySelectorAll("[data-survey-close]").forEach(btn => btn.addEventListener("click", () => {
      const enc = ENCUESTAS[btn.dataset.surveyClose];
      if (!enc) return;
      enc.estado = "cerrada";
      enc.cierreAuto = false;
      saveEncuestas();
      showToast("Encuesta cerrada");
      renderApp();
    }));
  }

  /* ============================================================
     SECCIÓN REUTILIZABLE: AVISOS (CENTRALIZADO, ALINEADO Y AGRUPABLE)
     ============================================================ */
  function renderAvisosSection(role) {
    const roleNotices = NOTICES.filter(n => canRoleSeeNotice(n, role));
    const activeNotices = roleNotices.filter(n => !completedNotices.has(n.id));
    const completedList = roleNotices.filter(n => completedNotices.has(n.id));

    const renderTableHeaderHTML = (groupMode = "none") => `
      <div class="admin-doc-table-head avisos-grid group-${groupMode}">
        <span class="avisos-th ${avisosSortCol === 'tipo' ? 'is-sorted' : ''}" data-sort-aviso="tipo" title="Ordenar por tipo/prioridad">
          Tipo ${getAvisosSortIndicator('tipo')}
        </span>
        <span class="avisos-th ${avisosSortCol === 'titulo' ? 'is-sorted' : ''}" data-sort-aviso="titulo" title="Ordenar por aviso/actividad">
          Aviso / Actividad ${getAvisosSortIndicator('titulo')}
        </span>
        ${groupMode !== 'expediente' ? `
          <span class="avisos-th ${avisosSortCol === 'expId' ? 'is-sorted' : ''}" data-sort-aviso="expId" title="Ordenar por expediente">
            Expediente ${getAvisosSortIndicator('expId')}
          </span>
        ` : ""}
        ${groupMode !== 'suministro' ? `
          <span class="avisos-th ${avisosSortCol === 'suministro' ? 'is-sorted' : ''}" data-sort-aviso="suministro" title="Ordenar por suministro">
            Suministro ${getAvisosSortIndicator('suministro')}
          </span>
        ` : ""}
        ${groupMode !== 'categoria' ? `
          <span class="avisos-th ${avisosSortCol === 'categoria' ? 'is-sorted' : ''}" data-sort-aviso="categoria" title="Ordenar por categoría">
            Categoría ${getAvisosSortIndicator('categoria')}
          </span>
        ` : ""}
        ${groupMode !== 'fecha' ? `
          <span class="avisos-th ${avisosSortCol === 'fecha' ? 'is-sorted' : ''}" data-sort-aviso="fecha" title="Ordenar por fecha">
            Fecha ${getAvisosSortIndicator('fecha')}
          </span>
        ` : ""}
        <span style="text-align:right">Acciones</span>
      </div>
    `;

    const renderNoticeRow = (n, isCompleted = false, groupMode = "none") => {
      const sumLabel = (n.suministro || "General").replace(/^SUM-?/i, "");
      return `
        <article class="admin-doc-row avisos-grid group-${groupMode}">
          <span style="display:grid;place-items:center;width:34px;height:34px;border-radius:6px;background:var(--entity-panel-2)">
            ${icon(n.tagClass === "warning" ? "alert" : n.tagClass === "review" ? "file" : "check", 16)}
          </span>
          <div style="min-width:0">
            <strong style="display:block;margin-bottom:2px;cursor:pointer" data-go="${n.enlace}">${n.titulo}</strong>
            <small style="color:var(--entity-muted);display:block;line-height:1.4">${n.descripcion}</small>
          </div>
          ${groupMode !== 'expediente' ? `
            <div>
              <button class="avisos-exp-chip-link" type="button" data-go="#${role}/expedientes/${n.expId}" title="Abrir expediente ${n.expId}">
                ${icon("folder", 12)} ${n.expId}
              </button>
            </div>
          ` : ""}
          ${groupMode !== 'suministro' ? `
            <div>
              <button class="avisos-sum-chip" type="button" data-go="#${role}/expedientes/${n.expId}?tab=deliverables${n.sumId ? `&sumId=${n.sumId}` : ""}" title="Suministro: ${sumLabel}">
                ${icon("box", 12)} <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${sumLabel}</span>
              </button>
            </div>
          ` : ""}
          ${groupMode !== 'categoria' ? `
            <div>
              <span class="dossier-chip" style="font-size:0.68rem;white-space:nowrap">${n.categoria}</span>
            </div>
          ` : ""}
          ${groupMode !== 'fecha' ? `
            <div style="white-space:nowrap">
              <time style="font-size:0.72rem;color:var(--entity-faint)">${n.fecha}</time>
            </div>
          ` : ""}
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;white-space:nowrap">
            ${!isCompleted ? `
              <button class="admin-quiet-button" type="button" data-go="${n.enlace}">${n.accion}</button>
              <button class="admin-quiet-button" type="button" data-complete-notice="${n.id}" data-dismiss-notice="${n.id}" title="Marcar aviso como completado" style="color:var(--entity-accent)">
                ${icon("check", 12)} Completado
              </button>
            ` : `
              <button class="admin-quiet-button" type="button" data-restore-notice="${n.id}" style="color:var(--entity-accent)" title="Reabrir aviso">
                ${icon("check", 12)} Reabrir
              </button>
            `}
          </div>
        </article>
      `;
    };

    let mainAvisosHTML = "";
    if (activeNotices.length === 0) {
      mainAvisosHTML = `
        <div style="padding:40px;text-align:center;color:var(--entity-muted);background:var(--entity-panel);border-radius:10px;border:1px solid var(--entity-line)">
          No hay avisos pendientes en esta bandeja.
        </div>
      `;
    } else if (avisosGroup === "none") {
      const sortedNotices = sortNotices(activeNotices);
      mainAvisosHTML = `
        <section class="admin-document-list" style="border:1px solid var(--entity-line);border-radius:10px;overflow:hidden;background:var(--entity-panel)">
          ${renderTableHeaderHTML("none")}
          ${sortedNotices.map(n => renderNoticeRow(n, false, "none")).join("")}
        </section>
      `;
    } else if (avisosGroup === "expediente") {
      const groups = {};
      activeNotices.forEach(n => {
        if (!groups[n.expId]) groups[n.expId] = [];
        groups[n.expId].push(n);
      });
      mainAvisosHTML = Object.keys(groups).map(expId => {
        const exp = getActiveExpediente(expId);
        const phaseName = PHASES[exp.faseActual] ? phaseNameFor(exp, exp.faseActual) : "";
        const groupNotices = sortNotices(groups[expId]);
        return `
          <section class="avisos-group-card">
            <div class="avisos-group-card-head">
              <div class="avisos-group-card-title" data-go="#${role}/expedientes/${expId}" style="cursor:pointer" title="Abrir expediente ${expId}">
                ${icon("folder", 16)}
                <span style="text-decoration:underline;text-underline-offset:3px">${expId} · ${exp.producto}</span>
                <span class="avisos-group-card-sub">· ${exp.cliente} (${phaseName})</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <span class="avisos-group-count-pill">${groupNotices.length} ${groupNotices.length === 1 ? "aviso" : "avisos"}</span>
                <button class="admin-quiet-button" type="button" data-go="#${role}/expedientes/${expId}" style="padding:3px 9px;font-size:0.72rem">
                  Abrir expediente ${icon("arrow", 12)}
                </button>
              </div>
            </div>
            ${renderTableHeaderHTML("expediente")}
            ${groupNotices.map(n => renderNoticeRow(n, false, "expediente")).join("")}
          </section>
        `;
      }).join("");
    } else if (avisosGroup === "suministro") {
      const groups = {};
      activeNotices.forEach(n => {
        const rawKey = n.suministro || "General del Lote";
        const sumKey = rawKey.replace(/^SUM-?/i, "");
        if (!groups[sumKey]) groups[sumKey] = [];
        groups[sumKey].push(n);
      });
      mainAvisosHTML = Object.keys(groups).map(sumKey => {
        const groupNotices = sortNotices(groups[sumKey]);
        const sampleNotice = groupNotices[0];
        return `
          <section class="avisos-group-card">
            <div class="avisos-group-card-head">
              <div class="avisos-group-card-title" data-go="#${role}/suministros" style="cursor:pointer" title="Ver suministros">
                ${icon("box", 16)}
                <span style="text-decoration:underline;text-underline-offset:3px">${sumKey}</span>
                <span class="avisos-group-card-sub">· Expediente ${sampleNotice.expId}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <span class="avisos-group-count-pill">${groupNotices.length} ${groupNotices.length === 1 ? "aviso" : "avisos"}</span>
                <button class="admin-quiet-button" type="button" data-go="#${role}/suministros" style="padding:3px 9px;font-size:0.72rem">
                  Ver suministros ${icon("arrow", 12)}
                </button>
              </div>
            </div>
            ${renderTableHeaderHTML("suministro")}
            ${groupNotices.map(n => renderNoticeRow(n, false, "suministro")).join("")}
          </section>
        `;
      }).join("");
    } else if (avisosGroup === "categoria") {
      const groups = {};
      activeNotices.forEach(n => {
        const cat = n.categoria || "General";
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(n);
      });
      mainAvisosHTML = Object.keys(groups).map(cat => {
        const groupNotices = sortNotices(groups[cat]);
        return `
          <section class="avisos-group-card">
            <div class="avisos-group-card-head">
              <div class="avisos-group-card-title">
                ${icon("file", 16)}
                <span>Categoría: ${cat}</span>
              </div>
              <span class="avisos-group-count-pill">${groupNotices.length} ${groupNotices.length === 1 ? "aviso" : "avisos"}</span>
            </div>
            ${renderTableHeaderHTML("categoria")}
            ${groupNotices.map(n => renderNoticeRow(n, false, "categoria")).join("")}
          </section>
        `;
      }).join("");
    } else if (avisosGroup === "fecha") {
      const groups = {};
      activeNotices.forEach(n => {
        const dateKey = n.fecha.includes("Hoy") ? "Hoy" : n.fecha.includes("Ayer") ? "Ayer" : "Anteriores";
        if (!groups[dateKey]) groups[dateKey] = [];
        groups[dateKey].push(n);
      });
      mainAvisosHTML = Object.keys(groups).map(dateKey => {
        const groupNotices = sortNotices(groups[dateKey]);
        return `
          <section class="avisos-group-card">
            <div class="avisos-group-card-head">
              <div class="avisos-group-card-title">
                ${icon("calendar", 16)}
                <span>Periodo: ${dateKey}</span>
              </div>
              <span class="avisos-group-count-pill">${groupNotices.length} ${groupNotices.length === 1 ? "aviso" : "avisos"}</span>
            </div>
            ${renderTableHeaderHTML("fecha")}
            ${groupNotices.map(n => renderNoticeRow(n, false, "fecha")).join("")}
          </section>
        `;
      }).join("");
    }

    return `
      <div class="admin-view-head">
        <div>
          <h1>Avisos</h1>
        </div>
        ${role === "admin" ? `
          <button class="admin-primary-button" type="button" data-open-create-notice-modal>
            ${icon("plus", 14)} Emitir Aviso
          </button>
        ` : ""}
      </div>

      <div class="avisos-controls">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:0.75rem;color:var(--entity-muted);font-weight:600">Agrupar por:</span>
          <div class="avisos-group-buttons">
            <button class="avisos-group-btn ${avisosGroup === 'none' ? 'is-active' : ''}" type="button" data-group-avisos="none">Sin agrupar</button>
            <button class="avisos-group-btn ${avisosGroup === 'expediente' ? 'is-active' : ''}" type="button" data-group-avisos="expediente">Expediente</button>
            <button class="avisos-group-btn ${avisosGroup === 'suministro' ? 'is-active' : ''}" type="button" data-group-avisos="suministro">Suministro</button>
            <button class="avisos-group-btn ${avisosGroup === 'categoria' ? 'is-active' : ''}" type="button" data-group-avisos="categoria">Categoría</button>
            <button class="avisos-group-btn ${avisosGroup === 'fecha' ? 'is-active' : ''}" type="button" data-group-avisos="fecha">Fecha</button>
          </div>
        </div>
        <span style="font-size:0.74rem;color:var(--entity-muted)">${activeNotices.length} aviso(s) activo(s)</span>
      </div>

      ${mainAvisosHTML}

      <details class="admin-discarded-details" ${showCompletedAvisos ? "open" : ""}>
        <summary id="toggleCompletedSummary">
          <span>${icon("check", 14)} Ver completados (${completedList.length})</span>
          <span style="font-size:0.72rem;color:var(--entity-faint)">${showCompletedAvisos ? "Ocultar completados" : "Desplegar para revisar o reabrir"}</span>
        </summary>
        <div class="admin-discarded-list">
          ${completedList.length ? sortNotices(completedList).map(n => renderNoticeRow(n, true, avisosGroup)).join("") : `
            <div style="padding:24px;text-align:center;font-size:0.8rem;color:var(--entity-muted)">No hay avisos completados en esta sesión.</div>
          `}
        </div>
      </details>
    `;
  }

  /* ============================================================
     VISTAS: SOFEIN ADMIN
     ============================================================ */
  /* ============================================================
     SECCIÓN REUTILIZABLE: SUMINISTROS (TABLA B2B, AGRUPABLE Y ORDENABLE)
     ============================================================ */
  function getSuministrosForRole(role) {
    // Proceso convencional: cliente y proveedor ven a SOFEIN en lugar de la otra parte (copias de solo lectura)
    const masked = list => list.map(s => {
      const exp = EXPEDIENTES.find(e => e.id === s.expId);
      if (!isConvencional(exp)) return s;
      const v = Object.create(s);
      if (role === "cliente") v.proveedor = s.proveedor === "Por determinar" ? s.proveedor : SOFEIN_PARTE.nombre;
      if (role === "proveedor") { v.cliente = SOFEIN_PARTE.nombre; v.destino = SOFEIN_PARTE.nombre; if (s.costeProveedor) v.presupuesto = s.costeProveedor; }
      return v;
    });
    if (role === "cliente") {
      return masked(SUMINISTROS.filter(s => s.cliente.toLowerCase().includes("infraestructuras")));
    }
    if (role === "proveedor") {
      return masked(SUMINISTROS.filter(s => s.proveedor.toLowerCase().includes("iberrail")));
    }
    return SUMINISTROS;
  }

  // Acciones pendientes de un suministro según el rol activo (SOFEIN / cliente / proveedor).
  // Los suministros finalizados o cerrados no tienen acciones; los creados sin desglose por rol
  // solo cuentan para SOFEIN.
  function getSuministroAccionesPendientes(s, role = activeRole) {
    if (!s || (s.estado && s.estado !== "activo")) return 0;
    const byRole = s.accionesPendientesRol;
    if (byRole && typeof byRole[role] === "number") return byRole[role];
    return role === "admin" ? (s.accionesPendientes || 0) : 0;
  }

  // Última vista renderizada de Suministros (columnas visibles + filas filtradas) para exportar
  let suministrosExportSnapshot = null;

  function getSuministroExportValue(s, colId, role) {
    switch (colId) {
      case "suministro": return s.num;
      case "tipo": return s.tipo;
      case "descripcion": return s.descripcion || "";
      case "unidades": return s.unidades;
      case "expediente": return s.expId || "Sin estudio";
      case "proveedor": return s.proveedor;
      case "cliente": return s.cliente;
      case "destino": return s.destino;
      case "ano": return s.ano;
      case "fase": return s.faseNombre || `Fase ${s.faseActual + 1}`;
      case "acciones": return getSuministroAccionesPendientes(s, role);
      case "fechaEntrega": return s.fechaEntrega;
      default: return "";
    }
  }

  function exportSuministrosCSV() {
    const snap = suministrosExportSnapshot;
    if (!snap || !snap.rows.length) {
      showToast("No hay suministros visibles para exportar");
      return;
    }
    const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = snap.cols.map(c => esc((ALL_SUMINISTROS_COL_DEFS[c] || { label: c }).label));
    const lines = [header.join(";")].concat(
      snap.rows.map(s => snap.cols.map(c => esc(getSuministroExportValue(s, c, snap.role))).join(";"))
    );
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "suministros-sofein.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`✓ Exportados ${snap.rows.length} suministros a Excel (CSV)`);
  }

  // Ruta al suministro dentro de su expediente (pestaña de entregables con el suministro activo)
  function getSuministroDossierHash(s, role = activeRole) {
    const sec = (role === "admin" || role === "cliente") && phasePageOf(s.faseActual ?? 0) === "estudio" ? "estudios" : "expedientes";
    return `#${role}/${sec}/${s.expId}?tab=deliverables&sumId=${s.id}`;
  }

  // Cálculo reactivo de pendientes para las burbujas del menú lateral (pendientes, no activos)
  function getRolePendingCount(role, navId) {
    if (navId === "suministros") {
      // Cuenta suministros con acciones pendientes en ese rol, o suministros activos pendientes de cierre
      // Ejemplo del usuario: 5 suministros pendientes
      const sumList = getSuministrosForRole(role);
      const withActions = sumList.filter(s => getSuministroAccionesPendientes(s, role) > 0).length;
      if (withActions > 0) return withActions;
      return sumList.filter(s => s.estado === "activo").length;
    }
    if (navId === "expedientes" || navId === "estudios") {
      const roleExps = getPageExpedientesForRole(role, navId === "estudios" ? "estudio" : "expediente");
      const pendingActionCount = roleExps.filter(e => {
        const meta = getExpVisualMeta(e, role);
        return meta.hasPendingAction;
      }).length;
      return pendingActionCount > 0 ? pendingActionCount : roleExps.filter(e => !e.cerrado && !e.finalizado).length;
    }
    if (navId === "avisos") {
      return NOTICES.filter(n => canRoleSeeNotice(n, role) && !discardedNotices.has(n.id)).length;
    }
    if (navId === "cotizaciones") {
      return SUMINISTROS.filter(sum => {
        const exp = EXPEDIENTES.find(e => e.id === sum.expId);
        return exp && getQuoteEstado(ensureSuministroMatching(exp, sum), SELECTOR_MY_PROVIDER_ID) === "pendiente";
      }).length;
    }
    if (navId === "contratos") {
      return getProveedorContratos().filter(x => !x.c.firmas.proveedor).length;
    }
    const player = PLAYERS[role];
    const item = player ? player.nav.find(n => n.id === navId) : null;
    return item ? (item.count || 0) : 0;
  }

  // Mini KPI de días hasta la fecha de entrega
  function getDeliveryKpi(s) {
    if (!s.fechaEntregaIso && !s.fechaEntrega) return null;
    const isoStr = s.fechaEntregaIso || s.fechaEntrega;
    const target = new Date(isoStr);
    if (isNaN(target.getTime())) return null;
    target.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (s.estado === "finalizado" || s.estado === "cerrado") {
      return {
        days: 0,
        text: s.estado === "cerrado" ? "Cerrado" : "Entregado",
        class: "is-delivered",
        label: s.estado === "cerrado" ? "Suministro cerrado formalmente" : "Lote entregado y conforme"
      };
    }

    if (diffDays > 0) {
      return {
        days: diffDays,
        text: `+${diffDays} d`,
        class: "is-positive",
        label: `Quedan ${diffDays} días para la entrega prevista`
      };
    } else if (diffDays < 0) {
      const abs = Math.abs(diffDays);
      return {
        days: diffDays,
        text: `-${abs} d`,
        class: "is-negative",
        label: `Retraso de ${abs} días sobre la fecha prevista`
      };
    } else {
      return {
        days: 0,
        text: "Hoy",
        class: "is-today",
        label: "Entrega programada para hoy"
      };
    }
  }

  // Opciones dinámicas para el filtro embebido en cabecera TH
  // Opciones facetadas: solo valores presentes en la tabla activa con el buscador y el resto de filtros aplicados.
  // Se ignora el filtro de la propia columna (para poder cambiarlo) y se conserva siempre el valor seleccionado.
  function getColFilterOptions(colId, rows, role, q) {
    const selected = suministrosFilters[colId];
    const optionRows = rows.filter(s => matchesSuministroFilter(s, q, role, { [colId]: "all" }));
    if (selected && selected !== "all") {
      const onlyThisCol = Object.fromEntries(Object.keys(suministrosFilters).map(k => [k, k === colId ? selected : "all"]));
      optionRows.push(...rows.filter(s => matchesSuministroFilter(s, "", role, onlyThisCol)));
    }
    const fixedOptions = opts => opts
      .filter(([v]) => v === selected || rows.some(s => matchesSuministroFilter(s, q, role, { [colId]: v })))
      .map(([v, label]) => `<option value="${v}" ${selected === v ? "selected" : ""}>${label}</option>`)
      .join("");
    switch (colId) {
      case "suministro": {
        const nums = Array.from(new Set(optionRows.map(s => s.num))).sort();
        return nums.map(n => `<option value="${n}" ${suministrosFilters.suministro === n ? "selected" : ""}>Suministro ${n}</option>`).join("");
      }
      case "tipo": {
        const tipos = Array.from(new Set(optionRows.map(s => s.tipo))).sort();
        return tipos.map(t => `<option value="${t}" ${suministrosFilters.tipo === t ? "selected" : ""}>${t}</option>`).join("");
      }
      case "descripcion": {
        const descs = Array.from(new Set(optionRows.map(s => s.descripcion).filter(Boolean))).sort();
        return descs.map(d => `<option value="${escHTML(d)}" ${suministrosFilters.descripcion === d ? "selected" : ""}>${escHTML(d.length > 28 ? d.slice(0, 26) + "…" : d)}</option>`).join("");
      }
      case "unidades": {
        return fixedOptions([["gt10k", "&gt; 10.000"], ["1k-10k", "1.000 – 10.000"], ["lt1k", "&lt; 1.000"]]);
      }
      case "expediente": {
        const exps = Array.from(new Set(optionRows.map(s => s.expId))).filter(Boolean).sort();
        return exps.map(e => `<option value="${e}" ${suministrosFilters.expediente === e ? "selected" : ""}>${e}</option>`).join("");
      }
      case "proveedor": {
        const provs = Array.from(new Set(optionRows.map(s => s.proveedor))).sort();
        return provs.map(p => `<option value="${p}" ${suministrosFilters.proveedor === p ? "selected" : ""}>${p.length > 22 ? p.slice(0, 20) + "…" : p}</option>`).join("");
      }
      case "cliente": {
        const clis = Array.from(new Set(optionRows.map(s => s.cliente))).sort();
        return clis.map(c => `<option value="${c}" ${suministrosFilters.cliente === c ? "selected" : ""}>${c.length > 22 ? c.slice(0, 20) + "…" : c}</option>`).join("");
      }
      case "destino": {
        const dests = Array.from(new Set(optionRows.map(s => s.destino))).filter(Boolean).sort();
        return dests.map(d => `<option value="${d}" ${suministrosFilters.destino === d ? "selected" : ""}>${d.length > 24 ? d.slice(0, 22) + "…" : d}</option>`).join("");
      }
      case "ano": {
        const anos = Array.from(new Set(optionRows.map(s => s.ano))).sort((a, b) => b - a);
        return anos.map(a => `<option value="${a}" ${suministrosFilters.ano === String(a) ? "selected" : ""}>Año ${a}</option>`).join("");
      }
      case "fase": {
        const fIndices = Array.from(new Set(optionRows.map(s => s.faseActual))).sort((a, b) => a - b);
        return fIndices.map(fIdx => {
          const ph = PHASES[fIdx] || {};
          const name = SHORT_PHASE_NAMES[fIdx] || `Fase ${fIdx + 1}`;
          return `<option value="${fIdx}" ${suministrosFilters.fase === String(fIdx) ? "selected" : ""}>${ph.page === "expediente" ? "Expediente" : "Estudio"} · ${ph.num || fIdx + 1}. ${name}</option>`;
        }).join("");
      }
      case "acciones": {
        return fixedOptions([["has_pending", "Con pendientes"], ["none", "Al día (0)"]]);
      }
      case "fechaEntrega": {
        return fixedOptions([["upcoming", "Próximas (+d)"], ["delayed", "Retrasadas (-d)"], ["today", "Hoy"]]);
      }
      default:
        return "";
    }
  }

  function matchesSuministroFilter(s, q, role, overrides) {
    const f = overrides ? { ...suministrosFilters, ...overrides } : suministrosFilters;
    if (q) {
      const haystack = `${s.num} ${s.tipo} ${s.descripcion || ""} ${s.unidades} ${s.expId} ${s.proveedor} ${s.cliente} ${s.destino} ${s.ano} ${s.faseNombre} ${s.fechaEntrega}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (f.suministro !== "all" && s.num !== f.suministro) return false;
    if (f.tipo !== "all" && s.tipo !== f.tipo) return false;
    if (f.descripcion !== "all" && s.descripcion !== f.descripcion) return false;
    if (f.unidades !== "all") {
      const num = s.unidadesNum || parseInt(String(s.unidades).replace(/\./g, ""), 10) || 0;
      if (f.unidades === "gt10k" && num <= 10000) return false;
      if (f.unidades === "1k-10k" && (num < 1000 || num > 10000)) return false;
      if (f.unidades === "lt1k" && num >= 1000) return false;
    }
    if (f.expediente !== "all" && s.expId !== f.expediente) return false;
    if (f.proveedor !== "all" && s.proveedor !== f.proveedor) return false;
    if (f.cliente !== "all" && s.cliente !== f.cliente) return false;
    if (f.destino !== "all" && s.destino !== f.destino) return false;
    if (f.ano !== "all" && String(s.ano) !== f.ano) return false;
    if (f.fase !== "all" && String(s.faseActual) !== f.fase) return false;
    if (f.acciones !== "all") {
      const accionesRol = getSuministroAccionesPendientes(s, role);
      if (f.acciones === "has_pending" && accionesRol === 0) return false;
      if (f.acciones === "none" && accionesRol > 0) return false;
    }
    if (f.fechaEntrega !== "all") {
      const kpi = getDeliveryKpi(s);
      if (f.fechaEntrega === "upcoming" && (!kpi || kpi.days <= 0)) return false;
      if (f.fechaEntrega === "delayed" && (!kpi || kpi.days >= 0)) return false;
      if (f.fechaEntrega === "today" && (!kpi || kpi.days !== 0)) return false;
    }
    return true;
  }

  function sortSuministrosList(list, sortCol, sortDir, role) {
    const mult = sortDir === "desc" ? -1 : 1;
    return [...list].sort((a, b) => {
      let valA, valB;
      switch (sortCol) {
        case "suministro":
        case "num":
          return (parseInt(a.num, 10) - parseInt(b.num, 10)) * mult;
        case "tipo":
          return a.tipo.localeCompare(b.tipo, "es") * mult;
        case "descripcion":
          return (a.descripcion || "").localeCompare(b.descripcion || "", "es") * mult;
        case "unidades":
          valA = a.unidadesNum || parseInt(String(a.unidades).replace(/\./g, ""), 10) || 0;
          valB = b.unidadesNum || parseInt(String(b.unidades).replace(/\./g, ""), 10) || 0;
          return (valA - valB) * mult;
        case "expediente":
          valA = a.expId.localeCompare(b.expId, "es");
          if (valA !== 0) return valA * mult;
          return (parseInt(a.num, 10) - parseInt(b.num, 10)) * mult;
        case "proveedor":
          return a.proveedor.localeCompare(b.proveedor, "es") * mult;
        case "cliente":
          return a.cliente.localeCompare(b.cliente, "es") * mult;
        case "destino":
          return a.destino.localeCompare(b.destino, "es") * mult;
        case "ano":
          return ((a.ano || 0) - (b.ano || 0)) * mult;
        case "fase":
          return ((a.faseActual ?? 0) - (b.faseActual ?? 0)) * mult;
        case "acciones":
          return (getSuministroAccionesPendientes(a, role) - getSuministroAccionesPendientes(b, role)) * mult;
        case "fechaEntrega":
          valA = new Date(a.fechaEntregaIso || a.fechaEntrega).getTime() || 0;
          valB = new Date(b.fechaEntregaIso || b.fechaEntrega).getTime() || 0;
          return (valA - valB) * mult;
        default:
          return 0;
      }
    });
  }

  function renderSuministrosSection(role) {
    loadSuministrosColPrefs();
    const roleAll = getSuministrosForRole(role);

    // Separar suministros activos vs finalizados/cerrados
    const activeRoleList = roleAll.filter(s => s.estado !== "finalizado" && s.estado !== "cerrado");
    const closedRoleList = roleAll.filter(s => s.estado === "finalizado" || s.estado === "cerrado");

    const q = suministrosSearchQuery.trim().toLowerCase();

    // Filtrar ambas listas con el buscador y los filtros por cabecera
    const activeFiltered = activeRoleList.filter(s => matchesSuministroFilter(s, q, role));
    const closedFiltered = closedRoleList.filter(s => matchesSuministroFilter(s, q, role));

    // Ordenar listas
    const activeSorted = sortSuministrosList(activeFiltered, suministrosSortCol, suministrosSortDir, role);
    const closedSorted = sortSuministrosList(closedFiltered, suministrosSortCol, suministrosSortDir, role);

    const hasActiveFilters =
      suministrosSearchQuery.trim() !== "" ||
      Object.values(suministrosFilters).some(v => v !== "all");

    // Columnas visibles calculadas
    const visibleCols = suministrosColumnOrder.filter(cId => !suministrosHiddenCols.has(cId) && (cId !== "destino" || canRoleSeeDestino(role)));
    if (visibleCols.length === 0) {
      visibleCols.push("suministro", "tipo");
    }

    // Snapshot para exportar a Excel (ambas listas)
    suministrosExportSnapshot = {
      role,
      cols: [...visibleCols],
      rows: activeSorted.concat(closedSorted)
    };

    const renderTableHeadHTML = (includeFilters = true) => `
      <thead>
        <tr>
          ${visibleCols.map(colId => {
            const colDef = ALL_SUMINISTROS_COL_DEFS[colId] || { label: colId };
            const isSorted = suministrosSortCol === colId || (colId === "suministro" && suministrosSortCol === "num");
            const sortIndicator = isSorted
              ? `<span class="suministros-sort-icon is-active">${suministrosSortDir === "asc" ? "↑" : "↓"}</span>`
              : '<span class="suministros-sort-icon">↕</span>';
            const isColFiltered = suministrosFilters[colId] && suministrosFilters[colId] !== "all";
            const filterOptions = includeFilters ? getColFilterOptions(colId, activeRoleList, role, q) : "";
            return `
              <th class="suministros-th ${isSorted ? 'is-sorted' : ''}"
                  data-col-id="${colId}"
                  draggable="true"
                  title="Arrastra para reordenar columna"
                  style="min-width:${colDef.minWidth || '90px'}">
                <div class="suministros-th-inner">
                  <span class="suministros-th-drag-grip" title="Arrastrar para mover columna">⠿</span>
                  <span class="suministros-th-label" data-sort-suministro="${colId}" title="Clic para ordenar por ${colDef.label}">
                    ${colDef.label}
                  </span>
                  <span class="suministros-sort-icon ${isSorted ? 'is-active' : ''}" data-sort-suministro="${colId}">${sortIndicator}</span>
                  <button type="button" class="suministros-th-hide-btn" data-hide-col="${colId}" title="Ocultar columna «${colDef.label}»" aria-label="Ocultar columna «${colDef.label}»">
                    ${icon("eyeOff", 12)}
                  </button>
                </div>
                ${includeFilters ? `
                  <div class="suministros-th-filter-wrap" draggable="false">
                    <select class="suministros-th-filter-select ${isColFiltered ? 'is-filtered' : ''}"
                            data-th-filter="${colId}"
                            title="Filtrar por ${colDef.label}"
                            aria-label="Filtrar por ${colDef.label}">
                      <option value="all">Todos</option>
                      ${filterOptions}
                    </select>
                  </div>
                ` : ""}
              </th>
            `;
          }).join("")}
          ${role === "admin" ? `<th class="suministros-th suministro-manage-th">Editar</th>` : ""}
        </tr>
      </thead>
    `;

    // Celdas Proveedor/Cliente: en admin enlazan al Directorio filtrado por esa entidad
    const dirEntityLinkAttrs = (name, kind) => {
      if (role !== "admin" || !name) return "";
      const list = kind === "proveedor" ? DIRECTORIO_PROVEEDORES : DIRECTORIO_CLIENTES;
      if (!list.some(e => e.nombre === name)) return "";
      const dirType = kind === "proveedor" ? "proveedores" : "clientes";
      const label = kind === "proveedor" ? "Ver proveedor" : "Ver cliente";
      return ` class="suministro-entity-link" data-go="#admin/directorio?dirType=${dirType}&q=${encodeURIComponent(name)}" data-row-hint="${escHTML(label + " " + name)}"`;
    };

    const renderCellHTML = (s, colId) => {
      switch (colId) {
        case "suministro":
          return `
            <td class="suministro-num-cell">
              <span class="suministro-badge-num">${s.num}</span>
            </td>
          `;
        case "tipo":
          return `
            <td class="suministro-tipo-cell">
              <strong>${s.tipo}</strong>
            </td>
          `;
        case "descripcion":
          return `
            <td class="suministro-desc-cell">
              <span>${escHTML(s.descripcion || "—")}</span>
            </td>
          `;
        case "unidades":
          return `
            <td class="suministro-units">
              <span>${escHTML(s.unidades)}</span>
            </td>
          `;
        case "expediente":
          return `
            <td>
              ${!s.expId ? `<span class="suministro-sin-estudio">Sin estudio</span>` : `<a href="#${role}/${pageSection(phasePageOf(s.faseActual ?? 0))}/${s.expId}" class="suministro-exp-link" data-row-hint="Abrir expediente ${s.expId}">
                ${s.expId}
              </a>`}
            </td>
          `;
        case "proveedor":
          return `
            <td class="suministro-prov-cell">
              <span${dirEntityLinkAttrs(s.proveedor, "proveedor")}>${s.proveedor}</span>
            </td>
          `;
        case "cliente":
          return `
            <td class="suministro-cli-cell">
              <span${dirEntityLinkAttrs(s.cliente, "cliente")}>${s.cliente || "—"}</span>
            </td>
          `;
        case "destino":
          return `
            <td class="suministro-dest-cell">
              <span>${s.destino || "—"}</span>
            </td>
          `;
        case "ano":
          return `
            <td class="suministro-ano-cell">
              <span>${s.ano}</span>
            </td>
          `;
        case "fase": {
          if (!s.expId) return `<td>—</td>`;
          const fInfo = PHASES[s.faseActual] || {};
          const fName = SHORT_PHASE_NAMES[s.faseActual] || fInfo.name || `Fase ${s.faseActual + 1}`;
          return `
            <td>
              <span class="dossier-phase-pill is-active" title="${fInfo.page === "expediente" ? "En Expedientes" : "En Estudios"}">
                ${fInfo.page === "expediente" ? "Expediente" : "Estudio"} · ${fInfo.num || s.faseActual + 1}. ${fName}
              </span>
            </td>
          `;
        }
        case "acciones": {
          const accionesRol = getSuministroAccionesPendientes(s, role);
          const expHash = getSuministroDossierHash(s, role);
          if (accionesRol > 0) {
            return `
              <td>
                <a href="${expHash}" class="suministro-acciones-link has-actions" data-row-hint="Ver ${accionesRol} acción${accionesRol > 1 ? "es" : ""} pendiente${accionesRol > 1 ? "s" : ""}">
                  ${icon("alert", 12)}
                  <span>${accionesRol} pendiente${accionesRol > 1 ? "s" : ""}</span>
                </a>
              </td>
            `;
          }
          return `
            <td>
              <span class="suministro-acciones-none">
                ${icon("check", 12)} 0
              </span>
            </td>
          `;
        }
        case "fechaEntrega": {
          const kpi = getDeliveryKpi(s);
          return `
            <td class="suministro-date-cell">
              <div class="suministro-date-wrap">
                <span>${s.fechaEntrega}</span>
                ${kpi ? `<span class="suministro-kpi-pill ${kpi.class}">${kpi.text}</span>` : ""}
              </div>
            </td>
          `;
        }
        default:
          return `<td>-</td>`;
      }
    };

    const renderRowHTML = s => {
      const expHash = getSuministroDossierHash(s, role);
      return `
        <tr class="suministros-row" ${s.expId ? `data-go="${expHash}" data-row-hint="Ver suministro ${s.num} · ${s.expId}"` : `data-sum-edit="${s.id}" data-row-hint="Editar ${s.id}"`} tabindex="0" role="link" aria-label="${s.expId ? `Ver suministro ${s.num} en ${s.expId}` : `Editar ${s.id}, sin estudio`}">
          ${visibleCols.map(colId => renderCellHTML(s, colId)).join("")}
          ${role === "admin" ? `<td class="suministro-manage">
            <button type="button" class="doc-tbl-icon-btn" data-sum-edit="${s.id}" data-tip="Editar" aria-label="Editar ${s.id}">${icon("edit", 14)}</button>
            <button type="button" class="doc-tbl-icon-btn is-danger" data-sum-delete="${s.id}" data-tip="Eliminar" aria-label="Eliminar ${s.id}">${icon("x", 14)}</button>
          </td>` : ""}
        </tr>
      `;
    };

    let mainContentHTML = "";
    if (activeSorted.length === 0) {
      mainContentHTML = `
        <div class="suministros-empty-state">
          ${icon("inbox", 38)}
          <h3>No se encontraron suministros activos</h3>
          <p>Prueba a ajustar o limpiar los filtros por columna o el término de búsqueda.</p>
          ${hasActiveFilters ? `
            <button type="button" class="admin-primary-button" data-reset-suministros-filters style="margin-top:12px">
              Restablecer filtros
            </button>
          ` : ""}
        </div>
      `;
    } else {
      mainContentHTML = `
        <div class="suministros-table-wrap">
          <table class="suministros-table">
            ${renderTableHeadHTML(true)}
            <tbody>
              ${activeSorted.map(s => renderRowHTML(s)).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    const closedContentHTML = closedRoleList.length > 0 ? `
      <div class="suministros-closed-section" style="margin-top:28px">
        <details class="dossier-collapsible-block suministros-closed-block" id="suministrosClosedBlock" ${isClosedTableOpen ? "open" : ""}>
          <summary class="dossier-collapsible-summary">
            <div class="dossier-collapsible-summary-left">
              <span class="dossier-section-kicker">Suministros Finalizados y Cerrados</span>
              <span class="dossier-chip complete" style="font-size:0.72rem;padding:2px 8px">
                ${closedSorted.length} de ${closedRoleList.length} finalizados
              </span>
            </div>
            <span class="dossier-collapsible-chevron" title="Colapsar / Expandir suministros finalizados">
              ${icon("chevronDown", 15)}
            </span>
          </summary>
          <div class="dossier-collapsible-body" style="padding:16px 0 0 0">
            ${closedSorted.length === 0 ? `
              <div class="suministros-empty-closed" style="padding:24px;text-align:center;color:var(--entity-muted);font-size:0.82rem">
                No hay suministros finalizados que coincidan con la búsqueda o filtros aplicados.
              </div>
            ` : `
              <div class="suministros-table-wrap">
                <table class="suministros-table is-closed-table">
                  ${renderTableHeadHTML(false)}
                  <tbody>
                    ${closedSorted.map(s => renderRowHTML(s)).join("")}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        </details>
      </div>
    ` : "";

    const titles = {
      admin: {
        h1: "Suministros",
        p: "Registro integral de lotes de material ferroviario, unidades, expedientes vinculados y plazos de entrega para facilitar su gestión."
      },
      cliente: {
        h1: "Mis Suministros",
        p: ""
      },
      proveedor: {
        h1: "Mis Suministros",
        p: ""
      }
    };
    const headerInfo = titles[role] || titles.admin;

    return `
      <div class="admin-view-head">
        <div>
          <h1>${headerInfo.h1}</h1>
          ${headerInfo.p ? `<p>${headerInfo.p}</p>` : ""}
        </div>
        ${role === "cliente" ? `
          <button class="admin-primary-button" type="button" data-go="#cliente/nuevo">
            ${icon("plus", 14)} Solicitar estudio
          </button>
        ` : role === "admin" ? `
          <button class="admin-primary-button" type="button" data-sum-new>${icon("plus", 14)} Nuevo suministro</button>
        ` : ""}
      </div>

      <!-- Barra de Filtros, Búsqueda y Columnas -->
      <div class="suministros-controls-bar">
        <div class="suministros-toolbar-left">
          <div class="suministros-search-box">
            ${icon("search", 14)}
            <input type="search" id="suministrosSearchInput" placeholder="Buscar por tipo, exp., taller, destino..." value="${suministrosSearchQuery}">
            ${suministrosSearchQuery ? `<button type="button" id="clearSuministrosSearchBtn" class="admin-quiet-button" style="padding:0 4px">${icon("x", 12)}</button>` : ""}
          </div>
          ${hasActiveFilters ? `
            <button type="button" class="admin-quiet-button" data-reset-suministros-filters style="color:var(--entity-accent);padding:4px 10px;font-size:0.75rem;white-space:nowrap;display:inline-flex;align-items:center;gap:4px" title="Limpiar todos los filtros">
              ${icon("x", 12)} Limpiar filtros
            </button>
          ` : ""}
        </div>

        <div class="suministros-toolbar-right">
          <!-- Gestor de Columnas (Ocultar y Reordenar) -->
          <div class="suministros-cols-wrap" id="suministrosColsWrap">
            <button type="button" class="suministros-cols-btn ${suministrosHiddenCols.size > 0 ? 'is-active' : ''}" id="btnToggleColsMenu" aria-expanded="${isColsMenuOpen}">
              ${icon("columns", 13)}
              <span>Columnas</span>
              <span class="suministros-cols-count">(${visibleCols.length}/${DEFAULT_SUMINISTROS_COL_ORDER.length})</span>
              ${icon("chevronDown", 11)}
            </button>
            <div class="suministros-cols-popover" id="suministrosColsPopover" ${isColsMenuOpen ? '' : 'hidden'}>
              <div class="suministros-cols-popover-head">
                <div>
                  <strong>Personalizar columnas</strong>
                  <p>Arrastra cabeceras o usa flechas para ordenar; desmarca para ocultar.</p>
                </div>
                <button type="button" class="admin-quiet-button" id="btnResetColsConfig" title="Restablecer visibilidad y orden por defecto" style="font-size:0.72rem;color:var(--entity-accent)">
                  Restablecer
                </button>
              </div>
              <div class="suministros-cols-list">
                ${suministrosColumnOrder.map((colId, idx) => {
                  const colDef = ALL_SUMINISTROS_COL_DEFS[colId] || { label: colId };
                  const isVis = !suministrosHiddenCols.has(colId);
                  return `
                    <div class="suministros-col-row" data-popover-col-id="${colId}">
                      <label class="suministros-col-check-label">
                        <input type="checkbox" data-col-toggle="${colId}" ${isVis ? "checked" : ""}>
                        <span>${colDef.label}</span>
                      </label>
                      <div class="suministros-col-arrows">
                        <button type="button" class="col-arrow-btn" data-col-move="up" data-col-id="${colId}" title="Mover hacia arriba" ${idx === 0 ? "disabled" : ""}>↑</button>
                        <button type="button" class="col-arrow-btn" data-col-move="down" data-col-id="${colId}" title="Mover hacia abajo" ${idx === suministrosColumnOrder.length - 1 ? "disabled" : ""}>↓</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <button type="button" class="admin-quiet-button" id="btnExportSuministrosExcel" title="Exportar suministros visibles a Excel (CSV)">
            ${icon("download", 13)}
            <span>Exportar Excel</span>
          </button>

          <span class="suministros-count-badge">
            <b>${activeSorted.length}</b> de ${activeRoleList.length} activos
          </span>
        </div>
      </div>

      ${mainContentHTML}
      ${closedContentHTML}
    `;
  }

    const OVERVIEW_FILTER_LABELS = {
    validados: "Entregables técnicos validados y conformes (18)",
    review: "Entregables en revisión por SOFEIN (5)",
    pending: "Entregables pendientes de carga por taller o cliente (8)",
    futuras: "Ranuras de fases futuras (12)",
    expedientes: "Expedientes ferroviarios (5)",
    incidencias: "Incidencias y mediaciones en curso (1)",
    proveedores: "Talleres y proveedores homologados (6)"
  };

  function getOverviewFilterHTML(filter) {
    let filterResultsHTML = "";
    if (filter === "review") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Documentación en Revisión por SOFEIN (5)</h2>
            <p>Entregables subidos que requieren verificación técnica y firma de conformidad.</p>
          </div>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Certificado de ensayos mecánicos EN 13230</strong>
            <span>SFN-2026-H6T4</span>
            <span>IberRail Components</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Validar</button>
          </div>
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Oferta económica vinculante Norte Vía (54E1)</strong>
            <span>SFN-2026-K9M2</span>
            <span>Norte Vía Industrial</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-K9M2">Validar</button>
          </div>
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Acta de descarga y pesaje a pie de vía</strong>
            <span>SFN-2026-B3R8</span>
            <span>FGC Terrassa - Sabadell</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-B3R8">Validar</button>
          </div>
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Póliza de suministro y hoja de pedido formalizada</strong>
            <span>SFN-2026-W4P7</span>
            <span>Madera Vía Ibérica</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-W4P7">Validar</button>
          </div>
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Conformidad técnica de lote de traviesas</strong>
            <span>SFN-2026-H6T4</span>
            <span>Infraestructuras del Norte</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Validar</button>
          </div>
        </div>
      `;
    } else if (filter === "pending") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Entregables Pendientes de Entrega (8)</h2>
            <p>Ranuras documentales de fases activas con entrega requerida.</p>
          </div>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-warning)">Pendiente taller</span>
            <strong>Certificado de lote homologado (Fase 4)</strong>
            <span>SFN-2026-H6T4</span>
            <span>IberRail Components</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Requerir</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-warning)">Pendiente taller</span>
            <strong>Plan logístico y transporte ferroviario especial</strong>
            <span>SFN-2026-H6T4</span>
            <span>IberRail Components</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Requerir</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-warning)">Pendiente cliente</span>
            <strong>Selección de proveedor para cotización vinculante</strong>
            <span>SFN-2026-K9M2</span>
            <span>Metro de Bilbao</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-K9M2">Avisar</button>
          </div>
        </div>
      `;
    } else if (filter === "validados") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Documentos Técnicos Validados y Conformes (18)</h2>
            <p>Pliegos, planos y certificados con visto bueno y firma de trazabilidad SOFEIN.</p>
          </div>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-accent)">✓ Conforme</span>
            <strong>Especificación técnica y trazabilidad Adif 03.360.501</strong>
            <span>SFN-2026-K9M2</span>
            <span>SOFEIN Verificado</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-K9M2">Ver</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-accent)">✓ Conforme</span>
            <strong>Ensayo dinámico y fatiga EN 13481 (Sujeciones SKL-14)</strong>
            <span>SFN-2026-B3R8</span>
            <span>Laboratorio Homologado</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-B3R8">Ver</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-accent)">✓ Conforme</span>
            <strong>Ficha técnica de lote y análisis de material (PR-22)</strong>
            <span>SFN-2026-H6T4</span>
            <span>IberRail Components</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Ver</button>
          </div>
        </div>
      `;
    } else if (filter === "futuras") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Ranuras de Fases Futuras (12)</h2>
            <p>Requisitos de recepción en obra, liquidación y emisión del Certificado SOFEIN.</p>
          </div>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row">
            <span class="admin-deadline">Fase 6: Recepción</span>
            <strong>Acta de Descarga a Pie de Vía (Medina del Campo)</strong>
            <span>SFN-2026-W4P7</span>
            <span>Programada</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-W4P7">Ver</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline">Fase 7: Cierre</span>
            <strong>Certificado SOFEIN (Factoría Volkswagen)</strong>
            <span>SFN-2026-H6T4</span>
            <span>Generación final</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Ver</button>
          </div>
        </div>
      `;
    } else if (filter === "expedientes") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Expedientes Ferroviarios Activos (4)</h2>
            <p>Lotes de superestructura y componentes bajo supervisión SOFEIN.</p>
          </div>
          <button class="admin-quiet-button" type="button" data-go="#admin/expedientes">Ver todos en bandeja ${icon("arrow", 14)}</button>
        </div>
        <div class="admin-alert-list">
          ${EXPEDIENTES.map(e => `
            <div class="admin-alert-row">
              <span class="admin-deadline" style="color:var(--entity-accent)">${e.id}</span>
              <strong>${e.producto}</strong>
              <span>${e.cliente}</span>
              <span>${e.plazoRealEstimado}</span>
              <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/${e.id}">Abrir</button>
            </div>
          `).join("")}
        </div>
      `;
    } else if (filter === "incidencias") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Incidencias en Mediación Activa (1)</h2>
            <p>Alteraciones de fabricación o plazos sometidas al procedimiento de mediación SOFEIN (Apuntes 06).</p>
          </div>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row is-critical">
            <span class="admin-deadline">Mediación</span>
            <strong>Propuesta de mediación (curado Lote B por ola de calor)</strong>
            <span>SFN-2026-H6T4</span>
            <span>Pendiente de firma del constructor</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Gestionar Mediación</button>
          </div>
        </div>
      `;
    } else if (filter === "proveedores") {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Proveedores y Talleres Homologados</h2>
            <p>Talleres acreditados con índice de fiabilidad de entrega superior al 94%.</p>
          </div>
          <button class="admin-quiet-button" type="button" data-go="#admin/directorio">Ir al directorio ${icon("arrow", 14)}</button>
        </div>
        <div class="admin-alert-list">
          ${DIRECTORIO_PROVEEDORES.map(p => `
            <div class="admin-alert-row">
              <span class="admin-deadline" style="color:var(--entity-accent)">${p.id}</span>
              <strong>${p.nombre}</strong>
              <span>${p.sede}</span>
              <span>Score: ${p.score}</span>
              <button class="admin-quiet-button" type="button" data-go="#admin/directorio">Ficha</button>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      filterResultsHTML = `
        <div class="admin-section-head">
          <div>
            <h2>Alertas operativas prioritarias</h2>
            <p>Requerimientos y firmas pendientes ordenados por urgencia de obra.</p>
          </div>
          <span>3 activas</span>
        </div>
        <div class="admin-alert-list">
          <div class="admin-alert-row is-critical">
            <span class="admin-deadline">Urgente</span>
            <strong>Propuesta de mediación (curado Lote B)</strong>
            <span>SFN-2026-H6T4</span>
            <span>Pendiente firma constructor</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Revisar</button>
          </div>
          <div class="admin-alert-row is-urgent">
            <span class="admin-deadline">En revisión</span>
            <strong>Certificado de ensayos EN 13230</strong>
            <span>SFN-2026-H6T4</span>
            <span>IberRail Components</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-H6T4">Validar</button>
          </div>
          <div class="admin-alert-row">
            <span class="admin-deadline" style="color:var(--entity-accent)">En plazo</span>
            <strong>Preselección de 3 laminadores</strong>
            <span>SFN-2026-K9M2</span>
            <span>Metro Bilbao</span>
            <button class="admin-quiet-button" type="button" data-go="#admin/expedientes/SFN-2026-K9M2">Ver ofertas</button>
          </div>
        </div>
      `;
    }

    const isFiltered = !!filter;
    return `
      ${isFiltered ? `
        <div class="overview-filter-bar">
          <span>Filtrando vista por: <b>${OVERVIEW_FILTER_LABELS[filter] || filter}</b></span>
          <button class="admin-quiet-button" type="button" data-clear-overview-filter style="color:var(--entity-accent)">
            ${icon("x", 12)} Restablecer filtro (Ver alertas)
          </button>
        </div>
      ` : ""}
      <section class="admin-alerts">
        ${filterResultsHTML}
      </section>
    `;
  }

  /* ============================================================
     ADMINISTRACIÓN SOFEIN (Hub + Catálogos maestros)
     ============================================================ */
  const ADMIN_HUB_SECTIONS = ["administracion", "overview", "configuracion"];
  // Cuadro de mandos (Resumen, Visión global, Configuración) oculto: el perfil de SOFEIN abre «Mi cuenta» (decisión 29/10).
  // El código se conserva para recuperarlo más adelante poniendo el flag a true.
  const SHOW_ADMIN_HUB = false;
  const ADMIN_HUB_LABELS = {
    administracion: "Administración",
    overview: "Visión global",
    productos: "Productos",
    conformidades: "Cumplimientos",
    configuracion: "Configuración"
  };

  let catalogEditing = null; // { kind: "productos" | "conformidades", id: string | "__new" }
  const catalogSearch = { productos: "", conformidades: "" };

  const CONFORMIDAD_TIPOS = ["Sistema de gestión", "Norma de producto", "Homologación Adif", "Marcado / Certificado", "Sostenibilidad", "Otra"];

  const CATALOG_DEFS = {
    productos: {
      title: "Productos",
      singular: "producto",
      idPrefix: "PRD",
      intro: "Catálogo base de suministros ferroviarios de SOFEIN. Alimenta el tipo de suministro al crear expedientes y las etiquetas de suministros acreditados de cada proveedor.",
      fields: [
        { key: "tipo", label: "Tipo de producto", type: "tags", single: true, createLabel: "Crear", placeholder: "Elige o crea un tipo", required: true, minWidth: "180px", tag: true,
          suggest: () => uniqueCatalogValues("productos", "tipo", PRODUCTO_TIPOS) },
        { key: "subtipo", label: "Subtipo", placeholder: "Ej: Hormigón", minWidth: "150px" },
        { key: "detalles", label: "Detalle", type: "tags", createLabel: "Añadir", placeholder: "Ej: Roble", minWidth: "180px", tag: true,
          suggest: () => uniqueCatalogValues("productos", "detalles") },
        { key: "norma", label: "Norma/s de referencia", type: "tags", createLabel: "Añadir", placeholder: "Añadir norma", minWidth: "220px", tag: true,
          suggest: () => uniqueCatalogValues("productos", "norma") }
      ],
      usageLabel: "Proveedores",
      usageList: item => {
        const key = (item.tipo || item.etiqueta || item.nombre || "").toLowerCase();
        if (!key) return [];
        return DIRECTORIO_PROVEEDORES.filter(p => (p.suministros || []).some(s => s.toLowerCase() === key));
      },
      usageQuery: item => item.tipo || "",
      usage: item => CATALOG_DEFS.productos.usageList(item).length
    },
    conformidades: {
      title: "Cumplimientos",
      singular: "cumplimiento",
      idPrefix: "CNF",
      intro: "Certificaciones, normas y homologaciones reconocidas por SOFEIN. Alimentan la selección de cumplimientos en la ficha de cada proveedor y el registro de certificados.",
      fields: [
        { key: "nombre", label: "Cumplimiento", placeholder: "Ej: ISO 50001", required: true, minWidth: "190px" },
        { key: "tipo", label: "Tipo", type: "tags", single: true, createLabel: "Crear", placeholder: "Elige o crea un tipo", minWidth: "170px", tag: true,
          suggest: () => uniqueCatalogValues("conformidades", "tipo", CONFORMIDAD_TIPOS) },
        { key: "emisor", label: "Entidad emisora", type: "tags", createLabel: "Añadir", placeholder: "Añadir entidad", minWidth: "180px", tag: true,
          suggest: () => uniqueCatalogValues("conformidades", "emisor") },
        { key: "ambito", label: "Ámbito / aplicación", type: "tags", createLabel: "Añadir", placeholder: "Añadir ámbito", minWidth: "200px", tag: true,
          suggest: () => uniqueCatalogValues("conformidades", "ambito", uniqueCatalogValues("productos", "tipo")) }
      ],
      usageLabel: "Proveedores",
      usageList: item => DIRECTORIO_PROVEEDORES.filter(p => getAllConformidades(p).includes(item.nombre)),
      usageQuery: item => item.nombre || "",
      usage: item => CATALOG_DEFS.conformidades.usageList(item).length
    }
  };

  function renderAdminHubTabs(active) {
    const tabs = [
      { id: "administracion", label: "Resumen", icon: "grid" },
      { id: "overview", label: "Visión global", icon: "activity" }
    ];
    return `
      <nav class="b2b-dir-type-tabs admin-hub-tabs" aria-label="Secciones de administración">
        ${tabs.map(t => `
          <button type="button" class="dir-type-btn ${active === t.id ? "is-active" : ""}" data-go="#admin/${t.id}">
            ${icon(t.icon, 13)} ${t.label}${t.count != null ? ` <span class="dir-count-pill">${t.count}</span>` : ""}
          </button>
        `).join("")}
      </nav>
    `;
  }

  function renderAdministracionHub() {
    const prodActivos = getActiveProductos().length;
    const confActivas = getActiveConformidades().length;
    const incidenciasAbiertas = EXPEDIENTES.reduce((acc, e) => acc + (e.incidencias || []).filter(i => !/resuelt|cerrad|consolidad/i.test(i.estado || "")).length, 0);
    const cards = [
      {
        go: "#admin/overview",
        icon: "activity",
        title: "Visión global",
        desc: "Métricas de expedientes, incidencias en mediación y estado de ranuras documentales.",
        meta: `<span><b>${EXPEDIENTES.length}</b> ${EXPEDIENTES.length === 1 ? "expediente" : "expedientes"}</span><span><b>${incidenciasAbiertas}</b> ${incidenciasAbiertas === 1 ? "incidencia abierta" : "incidencias abiertas"}</span>`,
        featured: true
      },
      {
        go: "#admin/productos",
        icon: "box",
        title: "Productos",
        desc: "Catálogo base de suministros que usan expedientes y proveedores.",
        meta: `<span><b>${prodActivos}</b> activos</span><span><b>${CATALOGOS.productos.length - prodActivos}</b> inactivos</span>`
      },
      {
        go: "#admin/conformidades",
        icon: "shield",
        title: "Cumplimientos",
        desc: "Normas, certificaciones y homologaciones seleccionables en la ficha de proveedor.",
        meta: `<span><b>${confActivas}</b> activas</span><span><b>${CATALOGOS.conformidades.length - confActivas}</b> inactivas</span>`
      },
      {
        go: "#admin/configuracion",
        icon: "cog",
        title: "Configuración",
        desc: "Apariencia y parámetros operativos de la plataforma.",
        meta: `<span>Parámetros operativos</span>`
      }
    ];

    return `
      <div class="admin-view-head">
        <div>
          <h1>Administración</h1>
          <p>Panel central de SOFEIN: métricas de la plataforma y catálogos maestros que alimentan expedientes, suministros y directorio.</p>
        </div>
      </div>
      ${renderAdminHubTabs("administracion")}
      <section class="admin-hub-grid">
        ${cards.map(c => `
          <button type="button" class="admin-hub-card ${c.featured ? "is-featured" : ""}" data-go="${c.go}">
            <span class="admin-hub-card-icon">${icon(c.icon, 18)}</span>
            <span class="admin-hub-card-body">
              <strong>${c.title}</strong>
              <span class="admin-hub-card-desc">${c.desc}</span>
              <span class="admin-hub-card-meta">${c.meta}</span>
            </span>
            <span class="admin-hub-card-arrow">${icon("arrow", 15)}</span>
          </button>
        `).join("")}
      </section>
    `;
  }

  // Valores de un campo de catálogo como lista (los antiguos podían ser texto «A / B»)
  const toCatalogList = v => (Array.isArray(v) ? v : String(v || "").split(/\s*\/\s*|\s*;\s*/)).map(x => String(x).trim()).filter(Boolean);

  // Valores ya usados en un campo del catálogo (+ base), sin repetir: alimentan el autocompletado
  function uniqueCatalogValues(kind, key, base = []) {
    const out = [];
    [...base, ...CATALOGOS[kind].flatMap(i => toCatalogList(i[key]))].forEach(v => {
      if (v && !out.some(o => o.toLowerCase() === v.toLowerCase())) out.push(v);
    });
    return out;
  }

  // Etiqueta con la paleta corporativa: el mismo valor siempre sale del mismo tono
  function renderCatalogTag(value) {
    const str = String(value);
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return `<span class="catalog-tag tone-${h % 6}">${escHTML(str)}</span>`;
  }
  const renderCatalogTags = v => toCatalogList(v).map(renderCatalogTag).join(" ");

  // Campo de etiquetas con autocompletado; si el valor no existe ofrece «(Crear)» / «(Añadir)»
  function renderTagInputHTML(field, values) {
    const list = toCatalogList(values);
    return `
      <div class="tag-input" data-tag-field="${field.key}" data-tag-single="${field.single ? "1" : "0"}" data-tag-create="${escHTML(field.createLabel || "Añadir")}" data-tag-suggest="${escHTML(JSON.stringify(field.suggest ? field.suggest() : []))}">
        <div class="tag-input-box">
          ${list.map(v => `<span class="tag-chip" data-tag-value="${escHTML(v)}">${escHTML(v)}<button type="button" data-tag-remove aria-label="Quitar ${escHTML(v)}">×</button></span>`).join("")}
          <input class="tag-input-text" type="text" placeholder="${escHTML(field.placeholder || "")}" aria-label="${escHTML(field.label)}" autocomplete="off" ${field.single && list.length ? 'style="display:none"' : ""} />
        </div>
        <div class="tag-input-suggest" hidden></div>
      </div>
    `;
  }

  const readTagInputValues = box => {
    const vals = Array.from(box.querySelectorAll(".tag-chip")).map(c => c.dataset.tagValue);
    const pending = box.querySelector(".tag-input-text")?.value.trim();
    if (pending && !vals.some(v => v.toLowerCase() === pending.toLowerCase())) vals.push(pending);
    return box.dataset.tagSingle === "1" ? vals.slice(-1) : vals;
  };

  function renderCatalogEditRow(kind, item) {
    const def = CATALOG_DEFS[kind];
    const rowId = item ? item.id : "__new";
    const cells = def.fields.map(f => {
      const val = item ? (item[f.key] ?? "") : (f.type === "select" ? f.options[0] : "");
      if (f.type === "tags") return `<td>${renderTagInputHTML(f, item ? item[f.key] : [])}</td>`;
      const control = f.type === "tags"
        ? renderTagInputHTML(f, item ? item[f.key] : [])
        : f.type === "select"
        ? `<select class="catalog-input" data-cat-field="${f.key}" aria-label="${f.label}">
             ${f.options.map(o => `<option value="${escHTML(o)}" ${o === val ? "selected" : ""}>${escHTML(o)}</option>`).join("")}
           </select>`
        : `<input class="catalog-input" data-cat-field="${f.key}" value="${escHTML(val)}" placeholder="${escHTML(f.placeholder || "")}" aria-label="${f.label}" ${f.required ? "required" : ""} autocomplete="off" />`;
      return `<td>${control}</td>`;
    }).join("");
    return `
      <tr class="catalog-row is-editing" data-cat-row="${rowId}" data-cat-kind="${kind}">
        ${cells}
        <td class="catalog-num">${item ? def.usage(item) : "—"}</td>
        <td>
          <label class="catalog-active-toggle">
            <input type="checkbox" data-cat-field="activo" ${!item || item.activo !== false ? "checked" : ""} /> Activo
          </label>
        </td>
        <td class="catalog-actions">
          <button type="button" class="admin-primary-button catalog-btn" data-cat-save="${rowId}" data-cat-kind="${kind}">${icon("check", 12)} Guardar</button>
          <button type="button" class="admin-quiet-button catalog-btn" data-cat-cancel>Cancelar</button>
        </td>
      </tr>
    `;
  }

  function renderCatalogView(kind) {
    const def = CATALOG_DEFS[kind];
    const list = CATALOGOS[kind];
    const q = (catalogSearch[kind] || "").toLowerCase().trim();
    const isEditing = id => catalogEditing && catalogEditing.kind === kind && catalogEditing.id === id;
    const searchText = item => def.fields.map(f => toCatalogList(item[f.key]).join(" ")).join(" ").toLowerCase();

    const rows = list.map(item => {
      if (isEditing(item.id)) return renderCatalogEditRow(kind, item);
      const hidden = q && !searchText(item).includes(q);
      const inactive = item.activo === false;
      return `
        <tr class="catalog-row ${inactive ? "is-inactive" : ""}" data-cat-row="${item.id}" data-cat-search="${escHTML(searchText(item))}" ${hidden ? "hidden" : ""}>
          ${def.fields.map((f, idx) => `<td>${!toCatalogList(item[f.key]).length ? `<span class="catalog-empty">-</span>`
            : f.tag ? `<div class="catalog-tags">${renderCatalogTags(item[f.key])}</div>`
            : idx === 0 ? `<strong>${escHTML(item[f.key])}</strong>` : escHTML(item[f.key])}</td>`).join("")}
          <td class="catalog-num">${(() => {
            // Vídeo de Flor: poder ir directamente a los proveedores que cumplen / suministran
            const prvs = def.usageList ? def.usageList(item) : [];
            const n = def.usageList ? prvs.length : def.usage(item);
            if (!n || !def.usageQuery) return n;
            return `<button type="button" class="catalog-usage-link" data-go="#admin/directorio?dirType=proveedores&q=${encodeURIComponent(def.usageQuery(item))}" title="${escHTML(prvs.map(p => p.nombre).join(" · "))}">${n} ${icon("chevron", 11)}</button>`;
          })()}</td>
          <td><span class="catalog-status ${inactive ? "is-off" : "is-on"}">${inactive ? "Inactivo" : "Activo"}</span></td>
          <td class="catalog-actions">
            <button type="button" class="admin-quiet-button catalog-btn" data-cat-edit="${item.id}" data-cat-kind="${kind}" title="Editar">${icon("edit", 12)} Editar</button>
            <button type="button" class="admin-quiet-button catalog-btn" data-cat-toggle="${item.id}" data-cat-kind="${kind}" title="${inactive ? "Activar" : "Desactivar"} en selectores">${icon(inactive ? "eye" : "eyeOff", 12)}</button>
            <button type="button" class="admin-quiet-button catalog-btn is-danger" data-cat-delete="${item.id}" data-cat-kind="${kind}" title="Eliminar del catálogo">${icon("x", 12)}</button>
          </td>
        </tr>
      `;
    }).join("");

    const newRow = isEditing("__new") ? renderCatalogEditRow(kind, null) : "";
    const activeCount = list.filter(i => i.activo !== false).length;

    return `
      <div class="admin-view-head">
        <div>
          <h1>${def.title}</h1>
          <p>${def.intro}</p>
        </div>
        <button class="admin-primary-button" type="button" data-cat-add="${kind}" ${isEditing("__new") ? "disabled" : ""}>
          ${icon("plus", 13)} Añadir ${def.singular}
        </button>
      </div>
      <div class="catalog-toolbar">
        <h3>
          ${def.title}
          <span class="dossier-chip" style="font-size:0.7rem">${activeCount} activos · ${list.length} en total</span>
        </h3>
        <div class="b2b-dir-search-wrap" style="max-width:260px;min-width:180px">
          <span class="dir-search-icon" style="left:10px">${icon("search", 14)}</span>
          <input type="search" class="b2b-dir-search-input" data-catalog-search="${kind}" placeholder="Buscar ${def.singular}..." value="${escHTML(catalogSearch[kind])}" autocomplete="off" style="height:32px;font-size:0.77rem;padding-left:32px" />
        </div>
      </div>

      <div class="b2b-dir-table-wrap">
        <table class="b2b-dir-table catalog-table">
          <thead>
            <tr>
              ${def.fields.map(f => `<th style="min-width:${f.minWidth || "100px"}">${f.label}</th>`).join("")}
              <th style="text-align:right">${def.usageLabel}</th>
              <th>Estado</th>
              <th style="text-align:right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${newRow}
            ${rows || ""}
            <tr class="catalog-empty-row" ${list.length && !(q && list.every(i => !searchText(i).includes(q))) ? "hidden" : ""}>
              <td colspan="${def.fields.length + 3}">No hay ${def.title.toLowerCase()} que coincidan.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="catalog-footnote">${icon("info", 13)} Los elementos inactivos dejan de ofrecerse en los selectores, pero se conservan en expedientes y fichas de proveedor existentes. Renombrar un elemento actualiza automáticamente las fichas de proveedor que lo usan.</p>
    `;
  }

  function nextCatalogId(kind) {
    const maxNum = CATALOGOS[kind].reduce((m, i) => Math.max(m, parseInt(String(i.id).split("-")[1], 10) || 0), 0);
    return `${CATALOG_DEFS[kind].idPrefix}-${String(maxNum + 1).padStart(2, "0")}`;
  }

  function saveCatalogRow(kind, rowId) {
    const def = CATALOG_DEFS[kind];
    const row = document.querySelector(`[data-cat-row="${rowId}"][data-cat-kind="${kind}"]`);
    if (!row) return;
    const values = {};
    row.querySelectorAll("[data-cat-field]").forEach(el => {
      values[el.dataset.catField] = el.type === "checkbox" ? el.checked : el.value.trim();
    });
    row.querySelectorAll(".tag-input[data-tag-field]").forEach(box => {
      const vals = readTagInputValues(box);
      values[box.dataset.tagField] = box.dataset.tagSingle === "1" ? (vals[0] || "") : vals;
    });
    const missing = def.fields.find(f => f.required && !toCatalogList(values[f.key]).length && f.key !== "nombre");
    if (missing) {
      showToast(`Indica ${missing.label.toLowerCase()}`);
      return;
    }
    if (kind === "productos") {
      values.nombre = values.subtipo ? `${values.tipo} · ${values.subtipo}` : values.tipo;
      values.etiqueta = values.tipo;
    }
    if (!values.nombre) {
      showToast(`Indica el nombre del ${def.singular}`);
      row.querySelector('[data-cat-field="nombre"]')?.focus();
      return;
    }
    const list = CATALOGOS[kind];
    const duplicate = list.find(i => i.id !== rowId && i.nombre.toLowerCase() === values.nombre.toLowerCase());
    if (duplicate) {
      showToast(`Ya existe "${duplicate.nombre}" en el catálogo`);
      return;
    }

    if (rowId === "__new") {
      const item = { id: nextCatalogId(kind), ...values };
      list.unshift(item);
      showToast(`✓ ${def.singular.charAt(0).toUpperCase() + def.singular.slice(1)} "${item.nombre}" añadido al catálogo`);
    } else {
      const item = list.find(i => i.id === rowId);
      if (!item) return;
      syncCatalogRename(kind, item, values);
      Object.assign(item, values);
      showToast(`✓ "${item.nombre}" actualizado`);
    }
    saveCatalog(kind);
    catalogEditing = null;
    renderApp();
  }

  // Propaga renombrados del catálogo a las fichas de proveedor que ya usan el valor
  function syncCatalogRename(kind, item, values) {
    if (kind === "conformidades" && values.nombre !== item.nombre) {
      DIRECTORIO_PROVEEDORES.forEach(p => {
        ["conformidades", "homologaciones"].forEach(field => {
          if (Array.isArray(p[field])) p[field] = p[field].map(c => (c === item.nombre ? values.nombre : c));
        });
        Object.values(p.suministrosCondiciones || {}).forEach(cond => {
          if (Array.isArray(cond.conformidades)) cond.conformidades = cond.conformidades.map(c => (c === item.nombre ? values.nombre : c));
        });
      });
    }
    if (kind === "productos" && item.etiqueta && values.etiqueta && values.etiqueta !== item.etiqueta) {
      DIRECTORIO_PROVEEDORES.forEach(p => {
        if (Array.isArray(p.suministros)) p.suministros = p.suministros.map(s => (s === item.etiqueta ? values.etiqueta : s));
      });
    }
  }

  // Perfil de SOFEIN mientras el cuadro de mandos está oculto: solo datos de la cuenta y acceso
  function renderAdminCuentaView() {
    const player = PLAYERS.admin;
    return `
      <div class="admin-view-head">
        <div>
          <h1>Mi cuenta</h1>
          <p>Datos de acceso y seguridad de tu usuario SOFEIN.</p>
        </div>
      </div>
      <section class="admin-account">
        <div class="admin-account-card">
          <h2>${icon("users", 15)} Usuario</h2>
          <dl class="admin-account-list">
            <div><dt>Organización</dt><dd>${player.entity}</dd></div>
            <div><dt>Perfil</dt><dd>${player.label}</dd></div>
            <div><dt>Correo de acceso</dt><dd>admin@sofein.es</dd></div>
          </dl>
        </div>
        <div class="admin-account-card">
          <h2>${icon("shield", 15)} Contraseña y acceso</h2>
          <dl class="admin-account-list">
            <div><dt>Contraseña</dt><dd>••••••••••</dd></div>
            <div><dt>Verificación en dos pasos</dt><dd>No activada</dd></div>
          </dl>
          <div class="admin-account-actions">
            <button class="admin-quiet-button" type="button" disabled>Cambiar contraseña</button>
            <button class="admin-quiet-button" type="button" disabled>Activar verificación en dos pasos</button>
          </div>
          <p class="admin-account-note">Disponible cuando la plataforma se conecte al sistema de acceso.</p>
        </div>
      </section>
    `;
  }

  function renderAdminView(section, param) {
    if (section === "sugerencias") return renderSugerenciasView("admin");
    if (!SHOW_ADMIN_HUB && ADMIN_HUB_SECTIONS.includes(section)) {
      return renderAdminCuentaView();
    }

    if (section === "administracion") {
      return renderAdministracionHub();
    }

    if (section === "productos" || section === "conformidades") {
      return renderCatalogView(section);
    }

    if (section === "overview") {
      return `
        <div class="admin-view-head">
          <div>
            <h1>Visión global</h1>
            <p>Control centralizado de expedientes de suministro ferroviario, documentación e incidencias activas.</p>
          </div>
          <button class="admin-primary-button" type="button" data-go="#admin/expedientes">
            Ver expedientes ${icon("arrow", 14)}
          </button>
        </div>
        ${renderAdminHubTabs("overview")}

        <section class="admin-top-insight">
          <div class="admin-metrics">
            <div class="admin-metric ${overviewFilter === 'expedientes' ? 'is-active-filter' : ''}" data-overview-filter="expedientes">
              <span>Expedientes en curso</span>
              <strong>4</strong>
            </div>
            <div class="admin-metric warning ${overviewFilter === 'incidencias' ? 'is-active-filter' : ''}" data-overview-filter="incidencias">
              <span>Incidencias en mediación</span>
              <strong>1</strong>
            </div>
            <div class="admin-metric ${overviewFilter === 'validados' ? 'is-active-filter' : ''}" data-overview-filter="validados">
              <span>Entregables validados</span>
              <strong>18</strong>
            </div>
            <div class="admin-metric ${overviewFilter === 'proveedores' ? 'is-active-filter' : ''}" data-overview-filter="proveedores">
              <span>Proveedores homologados</span>
              <strong>6</strong>
            </div>
          </div>
          <div class="admin-histogram">
            <div class="admin-histogram-head">
              <h2>Estado de ranuras documentales</h2>
              <span>Haz clic en una barra para filtrar</span>
            </div>
            <div class="admin-histogram-bars">
              <article class="${overviewFilter === 'validados' ? 'is-active-filter' : ''}" data-overview-filter="validados" title="Filtrar por Validados">
                <strong>18</strong>
                <div><i style="--bar-height:75%"></i></div>
                <span>Validados</span>
              </article>
              <article class="review ${overviewFilter === 'review' ? 'is-active-filter' : ''}" data-overview-filter="review" title="Filtrar por En revisión">
                <strong>5</strong>
                <div><i style="--bar-height:30%"></i></div>
                <span>En revisión</span>
              </article>
              <article class="pending ${overviewFilter === 'pending' ? 'is-active-filter' : ''}" data-overview-filter="pending" title="Filtrar por Pendientes">
                <strong>8</strong>
                <div><i style="--bar-height:45%"></i></div>
                <span>Pendientes</span>
              </article>
              <article class="not-required ${overviewFilter === 'futuras' ? 'is-active-filter' : ''}" data-overview-filter="futuras" title="Filtrar por Fases futuras">
                <strong>12</strong>
                <div><i style="--bar-height:60%"></i></div>
                <span>Fases futuras</span>
              </article>
            </div>
          </div>
        </section>

        <div id="overviewDynamicContent">
          ${getOverviewFilterHTML(overviewFilter)}
        </div>
      `;
    }

    if (section === "selector") {
      return renderSelectorProveedoresView(param || "SFN-2026-K9M2");
    }

    if (section === "expedientes" && param === "nuevo") {
      return renderCreateExpedienteView("admin", true);
    }
    if (section === "nuevo") {
      return renderCreateExpedienteView("admin");
    }

    if (section === "estudios" || section === "expedientes") {
      const page = section === "estudios" ? "estudio" : "expediente";
      if (param) return renderDossierRoute(page, param);
      return renderExpedientesBandejaVisual("admin", getPageExpedientesForRole("admin", page), page);
    }

    if (section === "suministros") {
      return renderSuministrosSection("admin");
    }

    if (section === "avisos" || section === "inbox") {
      return renderAvisosSection("admin");
    }

    if (section === "directorio") {
      loadDirColPrefs();
      const q = (directorioSearchQuery || "").toLowerCase().trim();

      const prvActiveList = DIRECTORIO_PROVEEDORES.filter(p => {
        if (!q) return true;
        return (
          (p.nombre && p.nombre.toLowerCase().includes(q)) ||
          (p.cif && p.cif.toLowerCase().includes(q)) ||
          (p.sede && p.sede.toLowerCase().includes(q)) ||
          (p.suministros && p.suministros.some(s => s.toLowerCase().includes(q))) ||
          (p.conformidades && p.conformidades.some(c => c.toLowerCase().includes(q))) ||
          (p.email && p.email.toLowerCase().includes(q)) ||
          (p.contacto && p.contacto.toLowerCase().includes(q)) ||
          getTelefonos(p).some(t => t.toLowerCase().includes(q))
        );
      }).sort((a, b) => {
        let diff = 0;
        if (directorioPrvSortCol === "nombre") diff = (a.nombre || "").localeCompare(b.nombre || "", "es");
        else if (directorioPrvSortCol === "cif") diff = (a.cif || "").localeCompare(b.cif || "", "es");
        else if (directorioPrvSortCol === "sede") diff = (a.sede || "").localeCompare(b.sede || "", "es");
        else if (directorioPrvSortCol === "suministros") diff = (a.suministros || []).join(", ").localeCompare((b.suministros || []).join(", "), "es");
        else if (directorioPrvSortCol === "activos") diff = getProveedorActiveExpedientes(a.nombre).length - getProveedorActiveExpedientes(b.nombre).length;
        else if (directorioPrvSortCol === "conformidades") diff = (a.conformidades || []).join(", ").localeCompare((b.conformidades || []).join(", "), "es");
        else if (directorioPrvSortCol === "contacto" || directorioPrvSortCol === "email") diff = (a.email || a.contacto || "").localeCompare(b.email || b.contacto || "", "es");
        else if (directorioPrvSortCol === "telefono") diff = (getTelefonos(a)[0] || "").localeCompare(getTelefonos(b)[0] || "", "es");
        return directorioPrvSortDir === "asc" ? diff : -diff;
      });

      const cliActiveList = DIRECTORIO_CLIENTES.filter(c => {
        if (!q) return true;
        return (
          (c.nombre && c.nombre.toLowerCase().includes(q)) ||
          (c.cif && c.cif.toLowerCase().includes(q)) ||
          (c.sede && c.sede.toLowerCase().includes(q)) ||
          (c.actividad && c.actividad.toLowerCase().includes(q)) ||
          (c.email && c.email.toLowerCase().includes(q)) ||
          (c.contacto && c.contacto.toLowerCase().includes(q)) ||
          getTelefonos(c).some(t => t.toLowerCase().includes(q))
        );
      }).sort((a, b) => {
        let diff = 0;
        if (directorioCliSortCol === "nombre") diff = (a.nombre || "").localeCompare(b.nombre || "", "es");
        else if (directorioCliSortCol === "cif") diff = (a.cif || "").localeCompare(b.cif || "", "es");
        else if (directorioCliSortCol === "sede") diff = (a.sede || "").localeCompare(b.sede || "", "es");
        else if (directorioCliSortCol === "actividad") diff = (a.actividad || "").localeCompare(b.actividad || "", "es");
        else if (directorioCliSortCol === "activos") diff = getClienteActiveExpedientes(a.nombre).length - getClienteActiveExpedientes(b.nombre).length;
        else if (directorioCliSortCol === "contacto" || directorioCliSortCol === "email") diff = (a.email || a.contacto || "").localeCompare(b.email || b.contacto || "", "es");
        else if (directorioCliSortCol === "telefono") diff = (getTelefonos(a)[0] || "").localeCompare(getTelefonos(b)[0] || "", "es");
        return directorioCliSortDir === "asc" ? diff : -diff;
      });

      const showProveedores = directorioTypeFilter === "all" || directorioTypeFilter === "proveedores";
      const showClientes = directorioTypeFilter === "all" || directorioTypeFilter === "clientes";

      const visiblePrvCols = dirPrvColOrder.filter(c => !dirPrvHiddenCols.has(c));
      if (!visiblePrvCols.length) visiblePrvCols.push("nombre");

      const visibleCliCols = dirCliColOrder.filter(c => !dirCliHiddenCols.has(c));
      if (!visibleCliCols.length) visibleCliCols.push("nombre");

      const renderPrvCell = (p, colId, idx, total) => {
        switch (colId) {
          case "nombre":
            return `
              <td>
                <div style="display:flex;align-items:center;gap:8px;min-width:0">
                  <span class="admin-client-initials" style="width:26px;height:26px;min-width:26px;min-height:26px;max-width:26px;max-height:26px;flex:0 0 26px;flex-shrink:0;border-radius:50%;font-size:0.68rem;aspect-ratio:1">${p.nombre.slice(0, 2).toUpperCase()}</span>
                  <span class="dir-name"><strong style="font-size:0.78rem">${escHTML(p.nombre)}</strong>${renderNotaInternaHint(p)}</span>
                </div>
              </td>
            `;
          case "cif":
            return `<td><span class="entity-code" style="font-size:0.75rem">${p.cif}</span></td>`;
          case "sede":
            return `<td><span style="color:var(--entity-muted);font-size:0.76rem">${p.sede}</span></td>`;
          case "suministros":
            return `<td>${renderSuministrosTags(p.suministros || [p.materiales])}</td>`;
          case "activos":
            return `<td>${renderProveedorActivosCell(p, idx, total)}</td>`;
          case "conformidades":
            return `<td>${renderConformidadesTags(getAllConformidades(p))}</td>`;
          case "contacto":
            return `
              <td class="dir-cell-contact">
                <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
                  ${renderEmailCell(p.email || p.contacto)}
                  ${getTelefonos(p).length ? renderTelefonosCell(getTelefonos(p)) : ''}
                </div>
              </td>
            `;
          default:
            return `<td></td>`;
        }
      };

      const renderCliCell = (c, colId, idx, total) => {
        switch (colId) {
          case "nombre":
            return `
              <td>
                <div style="display:flex;align-items:center;gap:8px;min-width:0">
                  <span class="admin-client-initials" style="width:26px;height:26px;min-width:26px;min-height:26px;max-width:26px;max-height:26px;flex:0 0 26px;flex-shrink:0;border-radius:50%;font-size:0.68rem;aspect-ratio:1;background:#1d426b">${c.nombre.slice(0, 2).toUpperCase()}</span>
                  <span class="dir-name"><strong style="font-size:0.78rem">${escHTML(c.nombre)}</strong>${renderNotaInternaHint(c)}</span>
                </div>
              </td>
            `;
          case "cif":
            return `<td><span class="entity-code" style="font-size:0.75rem">${c.cif}</span></td>`;
          case "sede":
            return `<td><span style="color:var(--entity-muted);font-size:0.76rem">${c.sede}</span></td>`;
          case "actividad":
            return `<td><span style="font-size:0.75rem;color:var(--entity-muted)">${c.actividad}</span></td>`;
          case "activos":
            return `<td>${renderClienteActivosCell(c, idx, total)}</td>`;
          case "contacto":
            return `
              <td class="dir-cell-contact">
                <div style="display:flex;flex-direction:column;gap:3px;min-width:0">
                  ${renderEmailCell(c.email || c.contacto)}
                  ${getTelefonos(c).length ? renderTelefonosCell(getTelefonos(c)) : ''}
                </div>
              </td>
            `;
          default:
            return `<td></td>`;
        }
      };

      directorioExportSnapshot = {
        prvList: prvActiveList,
        cliList: cliActiveList,
        typeFilter: directorioTypeFilter,
        prvCols: visiblePrvCols,
        cliCols: visibleCliCols
      };

      let contentHTML = "";

      const currentTotalCount = (directorioTypeFilter === "proveedores") 
        ? prvActiveList.length 
        : (directorioTypeFilter === "clientes") 
          ? cliActiveList.length 
          : (prvActiveList.length + cliActiveList.length);

      const isOnlyCli = directorioTypeFilter === "clientes";
      const currentPopoverEntity = isOnlyCli ? "cliente" : (directorioTypeFilter === "proveedores" ? "proveedor" : (directorioPopoverEntity || "proveedor"));
      const isPopoverCli = currentPopoverEntity === "cliente";
      const activeColOrder = isPopoverCli ? dirCliColOrder : dirPrvColOrder;
      const activeHiddenCols = isPopoverCli ? dirCliHiddenCols : dirPrvHiddenCols;
      const activeColDefs = isPopoverCli ? ALL_DIR_CLI_COL_DEFS : ALL_DIR_PRV_COL_DEFS;
      const activeDefaultOrder = isPopoverCli ? DEFAULT_DIR_CLI_COL_ORDER : DEFAULT_DIR_PRV_COL_ORDER;
      const visibleColsCount = activeColOrder.filter(c => !activeHiddenCols.has(c)).length;

      const filterBarHTML = `
        <div class="b2b-dir-filter-bar" style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-left:auto;flex-wrap:wrap">
          <div class="b2b-dir-search-wrap" style="max-width:240px;min-width:160px">
            <span class="dir-search-icon" style="left:10px">${icon("search", 14)}</span>
            <input 
              type="search" 
              id="directorioSearchInput" 
              class="b2b-dir-search-input" 
              placeholder="Buscar..." 
              value="${directorioSearchQuery.replace(/"/g, '&quot;')}"
              autocomplete="off"
              style="height:32px;font-size:0.77rem;padding-left:32px"
            />
            ${directorioSearchQuery ? `
              <button type="button" id="clearDirectorioSearchBtn" class="dir-search-clear" title="Limpiar búsqueda">
                ${icon("x", 12)}
              </button>
            ` : ''}
          </div>

          <div class="b2b-dir-type-tabs">
            <button type="button" class="dir-type-btn ${directorioTypeFilter === 'all' ? 'is-active' : ''}" data-dir-type="all">
              Todos <span class="dir-count-pill">${DIRECTORIO_PROVEEDORES.length + DIRECTORIO_CLIENTES.length}</span>
            </button>
            <button type="button" class="dir-type-btn ${directorioTypeFilter === 'proveedores' ? 'is-active' : ''}" data-dir-type="proveedores">
              Proveedores <span class="dir-count-pill">${DIRECTORIO_PROVEEDORES.length}</span>
            </button>
            <button type="button" class="dir-type-btn ${directorioTypeFilter === 'clientes' ? 'is-active' : ''}" data-dir-type="clientes">
              Clientes <span class="dir-count-pill">${DIRECTORIO_CLIENTES.length}</span>
            </button>
          </div>

          <!-- Gestor de Columnas de Directorio -->
          <div class="suministros-cols-wrap" id="directorioColsWrap" style="position:relative">
            <button type="button" class="suministros-cols-btn ${(dirPrvHiddenCols.size > 0 || dirCliHiddenCols.size > 0) ? 'is-active' : ''}" id="btnToggleDirColsMenu" aria-expanded="${isDirColsMenuOpen}" style="height:32px;padding:0 10px;font-size:0.75rem">
              ${icon("columns", 13)}
              <span>Columnas</span>
              <span class="suministros-cols-count">(${visibleColsCount}/${activeDefaultOrder.length})</span>
              ${icon("chevronDown", 11)}
            </button>
            <div class="suministros-cols-popover" id="directorioColsPopover" ${isDirColsMenuOpen ? '' : 'hidden'} style="top:calc(100% + 8px);right:0;width:290px;z-index:150">
              <div class="suministros-cols-popover-head">
                <div>
                  <strong>Personalizar columnas</strong>
                  <p>Arrastra cabeceras o usa flechas para ordenar; desmarca para ocultar.</p>
                  ${directorioTypeFilter === "all" ? `
                    <div style="display:flex;gap:4px;margin-top:6px">
                      <button type="button" class="view-mode-btn ${!isPopoverCli ? 'is-active' : ''}" data-dir-pop-entity="proveedor" style="padding:2px 8px;font-size:0.7rem">Proveedores</button>
                      <button type="button" class="view-mode-btn ${isPopoverCli ? 'is-active' : ''}" data-dir-pop-entity="cliente" style="padding:2px 8px;font-size:0.7rem">Clientes</button>
                    </div>
                  ` : ''}
                </div>
                <button type="button" class="admin-quiet-button" id="btnResetDirColsConfig" title="Restablecer visibilidad y orden por defecto" style="font-size:0.72rem;color:var(--entity-accent)">
                  Restablecer
                </button>
              </div>
              <div class="suministros-cols-list">
                ${activeColOrder.map((colId, idx) => {
                  const colDef = activeColDefs[colId] || { label: colId };
                  const isVis = !activeHiddenCols.has(colId);
                  return `
                    <div class="suministros-col-row" data-popover-dir-col="${colId}">
                      <label class="suministros-col-check-label">
                        <input type="checkbox" data-dir-col-toggle="${colId}" data-popover-entity="${isPopoverCli ? 'cliente' : 'proveedor'}" ${isVis ? "checked" : ""}>
                        <span>${colDef.label}</span>
                      </label>
                      <div class="suministros-col-arrows">
                        <button type="button" class="col-arrow-btn" data-dir-col-move="up" data-col-id="${colId}" data-popover-entity="${isPopoverCli ? 'cliente' : 'proveedor'}" title="Mover hacia arriba" ${idx === 0 ? "disabled" : ""}>↑</button>
                        <button type="button" class="col-arrow-btn" data-dir-col-move="down" data-col-id="${colId}" data-popover-entity="${isPopoverCli ? 'cliente' : 'proveedor'}" title="Mover hacia abajo" ${idx === activeColOrder.length - 1 ? "disabled" : ""}>↓</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <!-- Botón Exportar a Excel -->
          <button type="button" class="admin-quiet-button" id="btnExportDirectorioExcel" title="Exportar listado visible a Excel (CSV)" style="height:32px;padding:0 10px;font-size:0.75rem;display:inline-flex;align-items:center;gap:6px">
            ${icon("download", 13)}
            <span>Exportar Excel</span>
          </button>
        </div>
      `;

      if (directorioViewMode === "table") {
        const prvTableHTML = showProveedores ? `
          <div style="margin-bottom:28px">
            <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:4px;gap:12px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:0.92rem;color:var(--entity-text);display:flex;align-items:center;gap:8px">
                Proveedores
                <span class="dossier-chip" style="font-size:0.7rem">${prvActiveList.length} ${prvActiveList.length === 1 ? 'proveedor' : 'proveedores'}</span>
              </h3>
              ${filterBarHTML}
            </div>
            <div class="b2b-dir-table-wrap">
              <table class="b2b-dir-table">
                <thead>
                  <tr>
                    ${visiblePrvCols.map(colId => {
                      const colDef = ALL_DIR_PRV_COL_DEFS[colId] || { label: colId };
                      const isSorted = directorioPrvSortCol === colId;
                      const isConf = colId === "conformidades";
                      return `
                        <th class="is-sortable ${isSorted ? 'is-sorted' : ''}"
                            data-sort-dir-prv="${colId}"
                            data-dir-col-id="${colId}"
                            data-dir-entity="proveedor"
                            draggable="true"
                            title="${isConf ? 'Verde: Normas y homologaciones · Ámbar: Tratamientos · Gris: Otras certificaciones · Clic para ordenar' : 'Clic para ordenar · Arrastra para reordenar columna'}"
                            style="min-width:${colDef.minWidth || '85px'}">
                          <div class="th-sort-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                            <div style="display:flex;align-items:center;gap:4px;min-width:0">
                              <span class="dir-th-drag-grip" title="Arrastrar para mover">⠿</span>
                              <span>${colDef.label}</span>
                              ${isConf ? `
                                <span class="dir-conf-legend-trigger" title="Ver leyenda de colores de cumplimientos">
                                  ${icon("info", 12)}
                                  <span class="dir-conf-legend-popover">
                                    <strong style="display:block;margin-bottom:6px;font-size:0.75rem;color:var(--entity-text)">Leyenda de Cumplimientos</strong>
                                    <span class="dir-conf-legend-row">
                                      <span class="dir-tag dir-tag-iso" style="font-size:0.68rem;padding:2px 6px">Verde</span>
                                      <span style="font-size:0.72rem;color:var(--entity-muted)">Normas y homologaciones oficiales (ISO, CE, AENOR, Adif, UNE-EN)</span>
                                    </span>
                                    <span class="dir-conf-legend-row" style="margin-top:6px">
                                      <span class="dir-tag dir-tag-treatment" style="font-size:0.68rem;padding:2px 6px">Ámbar</span>
                                      <span style="font-size:0.72rem;color:var(--entity-muted)">Tratamientos químicos y conservación (creosota, autoclave)</span>
                                    </span>
                                    <span class="dir-conf-legend-row" style="margin-top:6px">
                                      <span class="dir-tag" style="font-size:0.68rem;padding:2px 6px">Gris</span>
                                      <span style="font-size:0.72rem;color:var(--entity-muted)">Otras certificaciones y sostenibilidad (FSC, PEFC)</span>
                                    </span>
                                  </span>
                                </span>
                              ` : ''}
                              ${getDirectorioSortIcon(colId, directorioPrvSortCol, directorioPrvSortDir)}
                            </div>
                            <button type="button" class="dir-th-hide-btn" data-hide-dir-col="${colId}" data-dir-entity="proveedor" title="Ocultar columna «${colDef.label}»" aria-label="Ocultar columna «${colDef.label}»">
                              ${icon("eyeOff", 12)}
                            </button>
                          </div>
                        </th>
                      `;
                    }).join("")}
                    <th style="text-align:right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  ${prvActiveList.length === 0 ? `
                    <tr>
                      <td colspan="${visiblePrvCols.length + 1}" style="text-align:center;padding:32px;color:var(--entity-muted)">
                        No se encontraron proveedores que coincidan con la búsqueda.
                      </td>
                    </tr>
                  ` : prvActiveList.map((p, idx) => `
                    <tr>
                      ${visiblePrvCols.map(colId => renderPrvCell(p, colId, idx, prvActiveList.length)).join("")}
                      <td class="suministro-manage">
                        <button class="doc-tbl-icon-btn" type="button" data-org-users-open data-org-type="proveedor" data-org-id="${p.id}" data-tip="Usuarios" aria-label="Usuarios y actividad de ${escHTML(p.nombre)}">${icon("users", 14)}</button>
                        <button class="doc-tbl-icon-btn" type="button" data-edit-dir="proveedor" data-id="${p.id}" data-tip="Editar" aria-label="Editar ${escHTML(p.nombre)}">${icon("edit", 14)}</button>
                        <button class="doc-tbl-icon-btn is-danger" type="button" data-delete-dir="proveedor" data-id="${p.id}" data-tip="Eliminar" aria-label="Eliminar ${escHTML(p.nombre)}">${icon("x", 14)}</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        ` : "";

        const cliTableHTML = showClientes ? `
          <div ${showProveedores ? 'style="margin-top:24px"' : ''}>
            <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:4px;gap:12px;flex-wrap:wrap">
              <h3 style="margin:0;font-size:0.92rem;color:var(--entity-text);display:flex;align-items:center;gap:8px">
                Clientes
                <span class="dossier-chip" style="font-size:0.7rem">${cliActiveList.length} ${cliActiveList.length === 1 ? 'cliente' : 'clientes'}</span>
              </h3>
              ${!showProveedores ? filterBarHTML : ''}
            </div>
            <div class="b2b-dir-table-wrap">
              <table class="b2b-dir-table">
                <thead>
                  <tr>
                    ${visibleCliCols.map(colId => {
                      const colDef = ALL_DIR_CLI_COL_DEFS[colId] || { label: colId };
                      const isSorted = directorioCliSortCol === colId;
                      return `
                        <th class="is-sortable ${isSorted ? 'is-sorted' : ''}"
                            data-sort-dir-cli="${colId}"
                            data-dir-col-id="${colId}"
                            data-dir-entity="cliente"
                            draggable="true"
                            title="Clic para ordenar · Arrastra para reordenar columna"
                            style="min-width:${colDef.minWidth || '85px'}">
                          <div class="th-sort-wrap" style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                            <div style="display:flex;align-items:center;gap:4px;min-width:0">
                              <span class="dir-th-drag-grip" title="Arrastrar para mover">⠿</span>
                              <span>${colDef.label}</span>
                              ${getDirectorioSortIcon(colId, directorioCliSortCol, directorioCliSortDir)}
                            </div>
                            <button type="button" class="dir-th-hide-btn" data-hide-dir-col="${colId}" data-dir-entity="cliente" title="Ocultar columna «${colDef.label}»" aria-label="Ocultar columna «${colDef.label}»">
                              ${icon("eyeOff", 12)}
                            </button>
                          </div>
                        </th>
                      `;
                    }).join("")}
                    <th style="text-align:right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  ${cliActiveList.length === 0 ? `
                    <tr>
                      <td colspan="${visibleCliCols.length + 1}" style="text-align:center;padding:32px;color:var(--entity-muted)">
                        No se encontraron clientes que coincidan con la búsqueda.
                      </td>
                    </tr>
                  ` : cliActiveList.map((c, idx) => `
                    <tr>
                      ${visibleCliCols.map(colId => renderCliCell(c, colId, idx, cliActiveList.length)).join("")}
                      <td class="suministro-manage">
                        <button class="doc-tbl-icon-btn" type="button" data-org-users-open data-org-type="cliente" data-org-id="${c.id}" data-tip="Usuarios" aria-label="Usuarios y actividad de ${escHTML(c.nombre)}">${icon("users", 14)}</button>
                        <button class="doc-tbl-icon-btn" type="button" data-edit-dir="cliente" data-id="${c.id}" data-tip="Editar" aria-label="Editar ${escHTML(c.nombre)}">${icon("edit", 14)}</button>
                        <button class="doc-tbl-icon-btn is-danger" type="button" data-delete-dir="cliente" data-id="${c.id}" data-tip="Eliminar" aria-label="Eliminar ${escHTML(c.nombre)}">${icon("x", 14)}</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        ` : "";

        contentHTML = prvTableHTML + cliTableHTML;
      } else {
        // Modo Mosaico
        const prvCards = prvActiveList.map((p, idx) => `
          <article class="admin-client-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="admin-client-initials">${p.nombre.slice(0, 2).toUpperCase()}</span>
              <span class="admin-verified">${icon("shield", 14)} Homologado</span>
            </div>
            <h2 style="margin:16px 0 4px">${p.nombre}</h2>${renderNotaInternaHint(p)}
            <div style="display:flex;gap:8px;font-size:0.75rem;color:var(--entity-muted);margin-bottom:12px">
              <span><b>CIF:</b> ${p.cif}</span>
              <span>·</span>
              <span><b>Sede:</b> ${p.sede}</span>
            </div>
            <dl>
              <div>
                <dt>Suministros</dt>
                <dd>${renderSuministrosTags(p.suministros || [p.materiales])}</dd>
              </div>
              <div>
                <dt>Suministros activos</dt>
                <dd>${renderProveedorActivosCell(p, idx, prvActiveList.length)}</dd>
              </div>
              <div>
                <dt>Cumplimientos</dt>
                <dd>${renderConformidadesTags(getAllConformidades(p))}</dd>
              </div>
            </dl>
            <footer style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid var(--entity-line)">
              <div style="display:flex;flex-direction:column;gap:3px;font-size:0.75rem">
                ${renderEmailCell(p.email || p.contacto)}
                ${getTelefonos(p).length ? renderTelefonosCell(getTelefonos(p)) : ''}
              </div>
              <button class="admin-quiet-button" type="button" data-org-users-open data-org-type="proveedor" data-org-id="${p.id}" title="Usuarios y actividad">${icon("users", 13)} Usuarios</button>
                        <button class="admin-quiet-button" type="button" data-edit-dir="proveedor" data-id="${p.id}">
                ${icon("edit", 13)} Editar
              </button>
              <button class="admin-quiet-button is-danger" type="button" data-delete-dir="proveedor" data-id="${p.id}" title="Eliminar" aria-label="Eliminar ${escHTML(p.nombre)}">${icon("x", 13)}</button>
            </footer>
          </article>
        `).join("");

        const cliCards = cliActiveList.map((c, idx) => `
          <article class="admin-client-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="admin-client-initials" style="background:#1d426b">${c.nombre.slice(0, 2).toUpperCase()}</span>
              <span class="admin-verified" style="color:#60a5fa">${icon("shield", 14)} Contratista Activo</span>
            </div>
            <h2 style="margin:16px 0 4px">${c.nombre}</h2>${renderNotaInternaHint(c)}
            <div style="display:flex;gap:8px;font-size:0.75rem;color:var(--entity-muted);margin-bottom:12px">
              <span><b>CIF:</b> ${c.cif}</span>
              <span>·</span>
              <span><b>Sede:</b> ${c.sede}</span>
            </div>
            <dl>
              <div>
                <dt>Actividad</dt>
                <dd style="font-size:0.74rem;color:var(--entity-muted)">${c.actividad}</dd>
              </div>
              <div>
                <dt>Expedientes en curso</dt>
                <dd>${renderClienteActivosCell(c, idx, cliActiveList.length)}</dd>
              </div>
            </dl>
            <footer style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:12px;border-top:1px solid var(--entity-line)">
              <div style="display:flex;flex-direction:column;gap:3px;font-size:0.75rem">
                ${renderEmailCell(c.email || c.contacto)}
                ${getTelefonos(c).length ? renderTelefonosCell(getTelefonos(c)) : ''}
              </div>
              <button class="admin-quiet-button" type="button" data-org-users-open data-org-type="cliente" data-org-id="${c.id}" title="Usuarios y actividad">${icon("users", 13)} Usuarios</button>
                        <button class="admin-quiet-button" type="button" data-edit-dir="cliente" data-id="${c.id}">
                ${icon("edit", 13)} Editar
              </button>
              <button class="admin-quiet-button is-danger" type="button" data-delete-dir="cliente" data-id="${c.id}" title="Eliminar" aria-label="Eliminar ${escHTML(c.nombre)}">${icon("x", 13)}</button>
            </footer>
          </article>
        `).join("");

        contentHTML = `
          <div style="display:flex;align-items:flex-end;justify-content:${directorioTypeFilter === 'all' ? 'flex-end' : 'space-between'};margin-bottom:10px;gap:12px;flex-wrap:wrap">
            ${directorioTypeFilter !== 'all' ? `
              <h3 style="margin:0;font-size:0.92rem;color:var(--entity-text);display:flex;align-items:center;gap:8px">
                ${directorioTypeFilter === 'clientes' ? 'Clientes' : 'Proveedores'}
                <span class="dossier-chip" style="font-size:0.7rem">${currentTotalCount}</span>
              </h3>
            ` : ''}
            ${filterBarHTML}
          </div>

          ${showProveedores ? `
            <div style="margin-bottom:28px">
              ${directorioTypeFilter === 'all' ? `
                <h4 style="margin:0 0 10px;font-size:0.86rem;color:var(--entity-muted);font-weight:600">Proveedores (${prvActiveList.length})</h4>
              ` : ''}
              <div class="admin-client-grid">${prvCards || '<p style="color:var(--entity-muted);font-size:0.8rem">No hay proveedores que coincidan.</p>'}</div>
            </div>
          ` : ''}

          ${showClientes ? `
            <div>
              ${directorioTypeFilter === 'all' ? `
                <h4 style="margin:0 0 10px;font-size:0.86rem;color:var(--entity-muted);font-weight:600">Clientes (${cliActiveList.length})</h4>
              ` : ''}
              <div class="admin-client-grid" style="grid-template-columns:repeat(2,1fr)">${cliCards || '<p style="color:var(--entity-muted);font-size:0.8rem">No hay clientes que coincidan.</p>'}</div>
            </div>
          ` : ''}
        `;
      }

      return `
        <!-- Fila superior: Título 'Clientes y Proveedores' y acciones principales -->
        <div class="admin-view-head" style="margin-bottom:22px">
          <div class="b2b-dir-header-title">
            <h1 style="margin:0;font-size:1.75rem;font-weight:600;display:flex;align-items:center;gap:10px;letter-spacing:-0.03em">
              ${({ proveedores: "Proveedores", clientes: "Clientes" })[directorioTypeFilter] || "Clientes y Proveedores"}
              <span class="dir-count-pill" style="font-size:0.8rem;height:24px;padding:0 8px;border-radius:12px;background:var(--entity-panel-2);border:1px solid var(--entity-line);color:var(--entity-text);font-weight:600">
                ${currentTotalCount}
              </span>
            </h1>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="view-mode-toggle" style="height:34px">
              <button class="view-mode-btn ${directorioViewMode === 'table' ? 'is-active' : ''}" type="button" data-dir-mode="table" style="padding:0 9px;font-size:0.75rem">
                ${icon("table", 13)} Tabla
              </button>
              <button class="view-mode-btn ${directorioViewMode === 'grid' ? 'is-active' : ''}" type="button" data-dir-mode="grid" style="padding:0 9px;font-size:0.75rem">
                ${icon("grid", 13)} Mosaico
              </button>
            </div>
            <button class="admin-primary-button" type="button" data-open-add-dir-modal style="height:34px;padding:0 14px;font-size:0.76rem">
              ${icon("plus", 13)} Añadir
            </button>
          </div>
        </div>

        ${contentHTML}
      `;
    }

    if (section === "configuracion") {
      const currentTheme = document.documentElement.dataset.theme || "dark";
      return `
        <div class="admin-view-head">
          <div>
            <h1>Configuración</h1>
            <p>Parámetros operativos de SOFEIN Procurement y personalización del entorno de trabajo.</p>
          </div>
        </div>

        <div class="admin-config-panel">
          <div>
            <h2>Apariencia visual</h2>
            <p>Selecciona el tema de contraste que prefieras. Optimizado para entornos de oficina técnica y obra.</p>
          </div>
          <div style="display:flex;gap:10px">
            <button class="admin-quiet-button ${currentTheme === 'dark' ? 'admin-primary-button' : ''}" type="button" data-set-theme="dark">
              ${icon("moon", 14)} Modo oscuro (Attio)
            </button>
            <button class="admin-quiet-button ${currentTheme === 'light' ? 'admin-primary-button' : ''}" type="button" data-set-theme="light">
              ${icon("sun", 14)} Modo claro
            </button>
          </div>
        </div>

      `;
    }

    // Default
    return renderDossierBuilder("SFN-2026-H6T4");
  }

  /* ============================================================
     VISTAS: CLIENTE (CONSTRUCTOR DE VÍA)
     ============================================================ */
  function renderClienteView(section, param) {
    if (section === "sugerencias") return renderSugerenciasView("cliente");
    if (section === "selector") {
      return renderSelectorProveedoresView(param || "SFN-2026-K9M2");
    }

    if (section === "nuevo" || (section === "expedientes" && param === "nuevo")) {
      return renderCreateExpedienteView("cliente");
    }

    if (section === "estudios" || section === "expedientes") {
      const page = section === "estudios" ? "estudio" : "expediente";
      if (param) return renderDossierRoute(page, param);
      return renderExpedientesBandejaVisual("cliente", getPageExpedientesForRole("cliente", page), page);
    }
    if (section === "suministros") {
      return renderSuministrosSection("cliente");
    }

    if (section === "avisos" || section === "inbox") {
      return renderAvisosSection("cliente");
    }

    if (section === "perfil") {
      return renderProfileView("cliente");
    }

    // Default
    return renderDossierBuilder("SFN-2026-H6T4");
  }

  /* ============================================================
     VISTAS: PROVEEDOR HOMOLOGADO
     ============================================================ */
  function renderProveedorView(section, param) {
    if (section === "sugerencias") return renderSugerenciasView("proveedor");
    if (section === "selector") {
      return renderSelectorProveedoresView(param || "SFN-2026-K9M2");
    }

    if (section === "expedientes" || section === "estudios") {
      if (param) return renderDossierRoute("expediente", param);

      return renderExpedientesBandejaVisual("proveedor", getPageExpedientesForRole("proveedor", "expediente"), "expediente");
    }

    if (section === "cotizaciones") {
      return renderProveedorCotizacionesView();
    }
    if (section === "contratos") {
      return renderProveedorContratosView();
    }
    if (section === "suministros") {
      return renderSuministrosSection("proveedor");
    }

    if (section === "avisos" || section === "inbox") {
      return renderAvisosSection("proveedor");
    }

    if (section === "perfil") {
      return renderProfileView("proveedor");
    }

    // Default
    return renderDossierBuilder("SFN-2026-H6T4");
  }

  /* ============================================================
     VISTA DE PERFIL B2B: CLIENTE Y PROVEEDOR HOMOLOGADO (v28)
     ============================================================ */
  /* Perfil: KPIs en cajas «X en curso de Y» y bloque «Documentación y acuerdos generales» (reunión con Flor). */
  const isExpClosedForKpi = e => !!(e.cerrado || e.cerradoManual || e.estado === "cerrado");
  const isSumClosedForKpi = x => x.estado === "cerrado";
  const sumVolume = list => list.reduce((acc, x) => acc + parseBudgetNumber(x.presupuesto || "0"), 0);

  function renderProfileKpis(cards) {
    return `
      <div class="exp-kpi-filter-grid profile-kpi-grid" style="margin-bottom:18px">
        ${cards.map(c => {
          const fmt = v => c.money ? fmtNumEs(v) + " €" : fmtNumEs(v);
          return `
            <div class="exp-kpi-filter-card" style="cursor:default">
              <div class="exp-kpi-filter-top">
                <span class="exp-kpi-label">${c.label}</span>
                <span class="exp-kpi-dot ${c.dot || ""}" ${c.color ? `style="background:${c.color}"` : ""}></span>
              </div>
              <strong class="exp-kpi-value">${fmt(c.now)}</strong>
              <small class="exp-kpi-sub">${c.sub.replace("{t}", fmt(c.total))}</small>
            </div>`;
        }).join("")}
      </div>`;
  }

  function getGeneralDocs(role, entity) {
    if (!entity.documentacionGeneral) {
      const slug = (entity.nombre || "Entidad").split(/[ ,]/)[0];
      const marco = role === "proveedor"
        ? (entity.acuerdoMarco || {})
        : ((entity.certificadosDetalle || []).find(c => /acuerdo marco/i.test(c.nombre)) || {});
      entity.documentacionGeneral = [
        { nombre: role === "proveedor" ? "Acuerdo marco entre proveedor y SOFEIN" : "Acuerdo marco entre cliente y SOFEIN", norma: "Condiciones generales de colaboración en la plataforma", entidad: "SOFEIN Procurement", vigencia: marco.vigencia || "Renovación anual automática", estado: marco.estado || "Firmado", archivo: marco.archivo || `Acuerdo-Marco-${slug}-SOFEIN-2026.pdf`, hash: marco.hash || "" },
        { nombre: "Declaraciones responsables", norma: "Capacidad para contratar y obligaciones tributarias y con la Seguridad Social", entidad: entity.nombre || "", vigencia: "31 dic 2026", estado: "Vigente", archivo: `Declaraciones-Responsables-${slug}.pdf`, hash: "" },
        { nombre: "Seguro de Responsabilidad Civil", norma: "Póliza de RC general y profesional", entidad: "Aseguradora", vigencia: "30 jun 2027", estado: "Vigente", archivo: `Poliza-RC-${slug}.pdf`, hash: "" }
      ];
    }
    return entity.documentacionGeneral;
  }

  function renderProfileDocRow(c) {
    return `
      <div class="b2b-profile-cert-row">
        <div style="min-width:0;flex:1">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <strong style="font-size:0.8rem;color:var(--entity-text)">${escHTML(c.nombre)}</strong>
            <span class="b2b-cert-badge is-valid">${escHTML(c.estado)}</span>
          </div>
          <div style="font-size:0.72rem;color:var(--entity-muted);margin-top:2px">
            ${escHTML(c.norma || "")}${c.entidad ? ` · <span style="color:var(--entity-faint)">${escHTML(c.entidad)}</span>` : ""}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
          <div style="text-align:right">
            <span style="display:block;font-size:0.66rem;color:var(--entity-faint);text-transform:uppercase">Vigencia</span>
            <strong style="font-size:0.73rem;color:var(--entity-text)">${escHTML(c.vigencia || "-")}</strong>
          </div>
          <button class="admin-quiet-button" type="button"
            data-inspect-cert="${escHTML(c.hash || "")}"
            data-cert-name="${escHTML(c.nombre)}"
            data-cert-file="${escHTML(c.archivo || "")}"
            data-cert-lab="${escHTML(c.entidad || "")}"
            data-cert-norm="${escHTML(c.norma || "")}"
            data-cert-res="${escHTML(c.estado)} (${escHTML(c.vigencia || "")})"
            style="padding:4px 9px;font-size:0.72rem">
            ${icon("file", 12)} Ver
          </button>
        </div>
      </div>`;
  }

  function renderGeneralDocsCard(role, entity, key) {
    const docs = getGeneralDocs(role, entity);
    return `
      <details class="b2b-profile-card is-collapsible" style="margin-top:18px;margin-bottom:18px" data-profile-collapse="${key}" ${profileCollapseState[key] !== false ? "open" : ""}>
        <summary class="b2b-profile-section-head is-collapsible-summary">
          <div>
            <h3>${icon("file", 15)} Documentación y acuerdos generales</h3>
            <p>Acuerdo marco con SOFEIN, declaraciones responsables y seguro de responsabilidad civil.</p>
          </div>
          <div class="b2b-profile-summary-actions">
            <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
          </div>
        </summary>
        <div class="b2b-profile-card-body">
          <div class="b2b-profile-cert-list">
            ${docs.map(renderProfileDocRow).join("")}
          </div>
        </div>
      </details>`;
  }

  /* ---------- F2 · Usuarios por organización (SPEC §12) ----------
     Varias personas por cliente y proveedor, una de ellas admin de la cuenta (o un perfil genérico),
     avisos por usuario (Todos / Solo facturación / Ninguno) y registro de actividad que solo ve SOFEIN. */
  const AVISOS_USUARIO = { todos: "Todos", facturacion: "Solo facturación", ninguno: "Ninguno" };
  const orgList = type => type === "cliente" ? DIRECTORIO_CLIENTES : DIRECTORIO_PROVEEDORES;
  const findOrg = (type, id) => orgList(type).find(e => e.id === id) || null;
  function getOrgUsuarios(entity, type) {
    if (!entity) return [];
    if (!Array.isArray(entity.usuarios)) {
      const contactName = entity.contacto && !/@/.test(entity.contacto) ? entity.contacto : "";
      const seedName = { "CLI-01": "Amaia Ruiz Olabarria", "PRV-01": "Carlos Martín Vega" }[entity.id];
      const [nombre, ...ap] = (seedName || contactName || "Responsable de cuenta").split(" ");
      const tel = getTelefonos(entity)[0] || "";
      entity.usuarios = [{ id: "U1", nombre, apellidos: ap.join(" "), cargo: type === "cliente" ? "Dirección de compras" : "Dirección comercial", email: entity.email || "", telefono: tel, avisos: "todos", admin: true }];
      if (entity.id === "CLI-01") entity.usuarios.push(
        { id: "U2", nombre: "Iker", apellidos: "Zubiri Etxeberria", cargo: "Jefe de obra", email: "i.zubiri@infranorte.es", telefono: "+34 688 204 117", avisos: "todos", admin: false },
        { id: "U3", nombre: "Ane", apellidos: "Lasa Goikoetxea", cargo: "Administración y facturación", email: "facturacion@infranorte.es", telefono: "", avisos: "facturacion", admin: false });
      if (entity.id === "PRV-01") entity.usuarios.push(
        { id: "U2", nombre: "Lucía", apellidos: "Ferrer Soler", cargo: "Calidad", email: "calidad@iberrail.es", telefono: "+34 611 402 893", avisos: "todos", admin: false },
        { id: "U3", nombre: "Pablo", apellidos: "Ortega Ruiz", cargo: "Logística", email: "logistica@iberrail.es", telefono: "", avisos: "ninguno", admin: false });
    }
    return entity.usuarios;
  }
  function getOrgActividad(entity, type) {
    if (!entity) return [];
    if (!Array.isArray(entity.actividad)) {
      const us = getOrgUsuarios(entity, type);
      const who = u => `${u.nombre} ${u.apellidos}`.trim();
      entity.actividad = [{ fecha: "15 ene 2026", usuario: who(us[0]), accion: "Alta de la cuenta en la plataforma" }];
      if (us[1]) entity.actividad.unshift({ fecha: "02 mar 2026", usuario: who(us[0]), accion: `Añade a ${who(us[1])} como usuario` });
      if (entity.id === "CLI-01") entity.actividad.unshift(
        { fecha: "Hace 2 días", usuario: who(us[1]), accion: "Sube el plan de obra en SFN-2026-H6T4" },
        { fecha: "Ayer", usuario: who(us[0]), accion: "Confirma la preselección de proveedores en SFN-2026-R7C2" });
      if (entity.id === "PRV-01") entity.actividad.unshift(
        { fecha: "Hace 3 días", usuario: who(us[1]), accion: "Sube el informe de ensayos en SFN-2026-H6T4" },
        { fecha: "Ayer", usuario: who(us[0]), accion: "Envía la cotización de SUM-08" });
    }
    return entity.actividad;
  }
  function logOrgActividad(entity, type, accion) {
    const us = getOrgUsuarios(entity, type);
    const adminU = us.find(u => u.admin) || us[0];
    const usuario = activeRole === "admin" ? "SOFEIN" : `${adminU.nombre} ${adminU.apellidos}`.trim();
    getOrgActividad(entity, type).unshift({ fecha: "Hoy, ahora", usuario, accion });
  }

  function renderOrgUsuariosHTML(entity, type, { canEdit = false, showActivity = false } = {}) {
    const us = getOrgUsuarios(entity, type);
    const ref = `data-org-type="${type}" data-org-id="${entity.id}"`;
    const rows = us.map(u => `
      <tr>
        <td><strong>${escHTML(`${u.nombre} ${u.apellidos}`.trim())}</strong>${u.admin ? ` <span class="dossier-chip info org-admin-chip">Admin de la cuenta</span>` : ""}</td>
        <td>${escHTML(u.cargo || "—")}</td>
        <td class="org-user-mail">${escHTML(u.email || "—")}</td>
        <td>${escHTML(u.telefono || "—")}</td>
        <td>${canEdit ? `<select class="create-exp-select org-avisos-select" data-org-user-avisos="${u.id}" ${ref} aria-label="Avisos">
            ${Object.entries(AVISOS_USUARIO).map(([k, v]) => `<option value="${k}" ${u.avisos === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>` : escHTML(AVISOS_USUARIO[u.avisos] || "Todos")}</td>
        ${canEdit ? `<td class="org-user-actions">
          <button type="button" class="admin-quiet-button" data-org-user-edit="${u.id}" ${ref}>${icon("edit", 12)} Editar</button>
          ${u.admin ? "" : `<button type="button" class="admin-quiet-button" data-org-user-admin="${u.id}" ${ref} title="Pasa a ser el admin de la cuenta">Hacer admin</button>
          <button type="button" class="admin-quiet-button" data-org-user-del="${u.id}" ${ref}>Quitar</button>`}
        </td>` : ""}
      </tr>`).join("");
    const act = showActivity ? getOrgActividad(entity, type) : [];
    return `
      <div class="org-users">
        <div class="b2b-dir-table-wrap">
          <table class="b2b-dir-table org-users-table">
            <thead><tr><th>Nombre</th><th>Cargo o departamento</th><th>Email</th><th>Teléfono</th><th>Avisos</th>${canEdit ? "<th></th>" : ""}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${canEdit ? `<div class="org-users-foot">
          <small class="create-exp-visibility">${icon("info", 11)} «Solo facturación»: recibe solo avisos de pedidos, actas y certificados. El admin de la cuenta puede ser una persona o un perfil genérico (p. ej. compras@empresa.es).</small>
          <button type="button" class="admin-primary-button" data-org-user-add ${ref}>${icon("plus", 13)} Añadir usuario</button>
        </div>` : ""}
        ${showActivity ? `
          <div class="org-activity">
            <strong>${icon("activity", 13)} Registro de actividad <small class="create-exp-visibility">${icon("lock", 11)} Solo SOFEIN</small></strong>
            <ul>${act.slice(0, 12).map(a => `<li><span>${escHTML(a.fecha)}</span><b>${escHTML(a.usuario)}</b> ${escHTML(a.accion)}</li>`).join("")}</ul>
          </div>` : ""}
      </div>`;
  }

  function renderOrgUsuariosCard(entity, type, key) {
    const us = getOrgUsuarios(entity, type);
    return `
      <details class="b2b-profile-card is-collapsible" style="margin-top:18px;margin-bottom:18px" data-profile-collapse="${key}" ${profileCollapseState[key] !== false ? "open" : ""}>
        <summary class="b2b-profile-section-head is-collapsible-summary">
          <div>
            <h3>${icon("users", 15)} Usuarios y avisos</h3>
            <p>${us.length} ${us.length === 1 ? "persona" : "personas"} con acceso. Como admin de la cuenta puedes añadir usuarios y elegir qué avisos recibe cada uno.</p>
          </div>
          <div class="b2b-profile-summary-actions">
            <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
          </div>
        </summary>
        <div class="b2b-profile-card-body">${renderOrgUsuariosHTML(entity, type, { canEdit: true })}</div>
      </details>`;
  }

  // SOFEIN: usuarios y actividad de una organización desde el directorio
  function openOrgUsersAdminModal(type, id) {
    const entity = findOrg(type, id);
    const modalWrap = document.getElementById("modalContainer");
    if (!entity || !modalWrap) return;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="orgUsersBackdrop" data-org-users-modal="${type}:${id}">
        <div class="procurement-modal" style="width:min(940px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Usuarios · ${escHTML(entity.nombre)}</h3></div>
            <button type="button" id="closeOrgUsersBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body">${renderOrgUsuariosHTML(entity, type, { canEdit: true, showActivity: true })}</div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeOrgUsersBtn")?.addEventListener("click", close);
    document.getElementById("orgUsersBackdrop")?.addEventListener("click", e => { if (e.target.id === "orgUsersBackdrop") close(); });
  }

  function openOrgUserModal(type, id, userId, after) {
    const entity = findOrg(type, id);
    const modalWrap = document.getElementById("modalContainer");
    if (!entity || !modalWrap) return;
    const us = getOrgUsuarios(entity, type);
    const u = us.find(x => x.id === userId) || { nombre: "", apellidos: "", cargo: "", email: "", telefono: "", avisos: "todos", admin: false };
    const f = (name, label, val, extra = "") => `<label class="create-exp-label">${label}<input class="create-exp-input" name="${name}" value="${escHTML(val || "")}" ${extra} /></label>`;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="orgUserBackdrop">
        <form class="procurement-modal" id="orgUserForm" style="width:min(560px,100%)">
          <div class="procurement-modal-head">
            <div><h3>${userId ? "Editar usuario" : "Añadir usuario"} · ${escHTML(entity.nombre)}</h3></div>
            <button type="button" id="closeOrgUserBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body org-user-form">
            ${f("nombre", "Nombre", u.nombre, "required maxlength=\"80\"")}
            ${f("apellidos", "Apellidos", u.apellidos, "maxlength=\"120\"")}
            ${f("cargo", "Cargo o departamento", u.cargo, "maxlength=\"120\" placeholder=\"Ej: Compras, Calidad, Jefe de obra\"")}
            ${f("email", "Email", u.email, "type=\"email\" required maxlength=\"160\"")}
            ${f("telefono", "Teléfono", u.telefono, "maxlength=\"40\"")}
            <label class="create-exp-label">Avisos<select class="create-exp-select" name="avisos">${Object.entries(AVISOS_USUARIO).map(([k, v]) => `<option value="${k}" ${u.avisos === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelOrgUserBtn">Cancelar</button>
            <button class="admin-primary-button" type="submit">${icon("check", 14)} Guardar</button>
          </div>
        </form>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; after(); };
    document.getElementById("closeOrgUserBtn")?.addEventListener("click", close);
    document.getElementById("cancelOrgUserBtn")?.addEventListener("click", close);
    document.getElementById("orgUserForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const data = Object.fromEntries(["nombre", "apellidos", "cargo", "email", "telefono", "avisos"].map(k => [k, String(fd.get(k) || "").trim()]));
      if (!data.nombre || !data.email) { showToast("⚠️ Nombre y email son obligatorios"); return; }
      const full = `${data.nombre} ${data.apellidos}`.trim();
      if (userId) { Object.assign(u, data); logOrgActividad(entity, type, `Edita los datos de ${full}`); }
      else { us.push({ id: "U" + Date.now().toString(36), ...data, admin: false }); logOrgActividad(entity, type, `Añade a ${full} como usuario`); }
      showToast(userId ? "✓ Usuario actualizado." : `✓ ${full} añadido. Recibirá una invitación por email.`);
      close();
    });
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-org-user-add], [data-org-user-edit], [data-org-user-del], [data-org-user-admin], [data-org-users-open]");
    if (!btn) return;
    const type = btn.dataset.orgType, id = btn.dataset.orgId;
    if (btn.dataset.orgUsersOpen !== undefined) { e.preventDefault(); e.stopPropagation(); openOrgUsersAdminModal(type, id); return; }
    const entity = findOrg(type, id);
    if (!entity) return;
    const inAdminModal = !!btn.closest("[data-org-users-modal]");
    const after = () => inAdminModal ? openOrgUsersAdminModal(type, id) : renderApp();
    const us = getOrgUsuarios(entity, type);
    if (btn.dataset.orgUserAdd !== undefined) return openOrgUserModal(type, id, null, after);
    if (btn.dataset.orgUserEdit) return openOrgUserModal(type, id, btn.dataset.orgUserEdit, after);
    const u = us.find(x => x.id === (btn.dataset.orgUserDel || btn.dataset.orgUserAdmin));
    if (!u) return;
    const full = `${u.nombre} ${u.apellidos}`.trim();
    if (btn.dataset.orgUserDel) {
      entity.usuarios = us.filter(x => x !== u);
      logOrgActividad(entity, type, `Quita el acceso a ${full}`);
      showToast(`✓ ${full} ya no tiene acceso.`);
    } else {
      us.forEach(x => { x.admin = x === u; });
      logOrgActividad(entity, type, `Nombra a ${full} admin de la cuenta`);
      showToast(`✓ ${full} es ahora el admin de la cuenta.`);
    }
    after();
  });
  document.addEventListener("change", e => {
    const sel = e.target.closest && e.target.closest("[data-org-user-avisos]");
    if (!sel) return;
    const entity = findOrg(sel.dataset.orgType, sel.dataset.orgId);
    const u = entity && getOrgUsuarios(entity, sel.dataset.orgType).find(x => x.id === sel.dataset.orgUserAvisos);
    if (!u) return;
    u.avisos = sel.value;
    logOrgActividad(entity, sel.dataset.orgType, `Avisos de ${`${u.nombre} ${u.apellidos}`.trim()}: ${AVISOS_USUARIO[u.avisos]}`);
    showToast(`✓ Avisos: ${AVISOS_USUARIO[u.avisos]}.`);
  });

  function renderProfileView(role) {
    if (role === "proveedor") {
      const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === "PRV-01") || DIRECTORIO_PROVEEDORES[0];
      const prvSums = SUMINISTROS.filter(s => s.proveedor && s.proveedor.toLowerCase().includes("iberrail"));
      const activeSums = prvSums.filter(s => s.estado !== "cerrado" && s.faseActual < PHASES.length - 1);
      const completedSums = prvSums.filter(s => s.estado === "cerrado" || s.faseActual >= PHASES.length - 1);
      const prvExps = EXPEDIENTES.filter(e =>
        (e.proveedor && e.proveedor.toLowerCase().includes("iberrail")) ||
        e.id === "SFN-2026-K9M2" ||
        e.id === "SFN-2026-W4P7"
      );

      const certs = prv.certificadosDetalle || [
        { nombre: "ISO 9001", norma: "ISO 9001:2015", entidad: "AENOR Internacional", vigencia: "20 oct 2027", estado: "Vigente", archivo: "Certificado-ISO9001-IberRail.pdf", hash: "2d95c6b1a403e874" },
        { nombre: "ISO 14001", norma: "ISO 14001:2015", entidad: "AENOR Internacional", vigencia: "20 oct 2027", estado: "Vigente", archivo: "Certificado-ISO14001-IberRail.pdf", hash: "5b17c0e2d93a4f68" },
        { nombre: "AENOR EN 13230", norma: "UNE-EN 13230-1 / 13230-2", entidad: "AENOR / Laboratorio ENAC", vigencia: "15 nov 2027", estado: "Vigente", archivo: "Certificado-AENOR-EN13230-PR22.pdf", hash: "4a18d7e3b920f651" },
        { nombre: "Adif NAV-2026", norma: "ET Adif 03.360.571", entidad: "Adif · Dirección Técnica", vigencia: "31 dic 2028", estado: "Vigente", archivo: "Homologacion-Adif-NAV-2026-IberRail.pdf", hash: "9f84b2c0e71a4d39" }
      ];
      prv.certificadosDetalle = certs;
      const acuerdoMarco = prv.acuerdoMarco || {
        estado: "Firmado",
        vigencia: "Renovación anual automática",
        archivo: "Acuerdo-Marco-Proveedor-SOFEIN-2026.pdf",
        hash: "6e02f4d8c197a360"
      };
      prv.acuerdoMarco = acuerdoMarco;
      const confRows = [...new Set([...(prv.conformidades || prv.homologaciones || []), ...certs.map(c => c.nombre)])]
        .map(conf => ({ conf, cert: certs.find(c => c.nombre === conf) || null }));

      const requisitos = prv.requisitosQueCumple && prv.requisitosQueCumple.length
        ? prv.requisitosQueCumple
        : [
            "Trazabilidad lote a lote con código QR indeleble",
            "Ensayos de rotura dinámica en laboratorio acreditado ENAC",
            "Transporte y descarga a pie de vía con camión grúa o tren",
            "Garantía anticorrosión y estructural de 10 años"
          ];

      const initials = (prv.nombre || "IR").slice(0, 2).toUpperCase();

      return `
        <div class="admin-view-head" style="margin-bottom:14px">
          <div>
            <h1 style="margin:0;font-size:1.65rem;font-weight:600;letter-spacing:-0.03em">Perfil de proveedor</h1>
          </div>
        </div>

        ${renderProfileKpis([
          { label: "Expedientes adjudicados", dot: "is-active", now: prvExps.filter(e => !isExpClosedForKpi(e)).length, total: prvExps.length, sub: "en curso de {t} adjudicados" },
          { label: "Suministros adjudicados", color: "#60a5fa", now: prvSums.filter(x => !isSumClosedForKpi(x)).length, total: prvSums.length, sub: "en curso de {t} adjudicados" },
          { label: "Volumen adjudicado", color: "#a78bfa", now: sumVolume(prvSums.filter(x => !isSumClosedForKpi(x))), total: sumVolume(prvSums), money: true, sub: "en curso de {t} adjudicados" }
        ])}

        <!-- Bloque Flotante 1: Ficha Corporativa e Industrial (Colapsable) -->
        <details class="b2b-profile-card is-collapsible" data-profile-collapse="prvFicha" ${profileCollapseState.prvFicha ? "open" : ""}>
          <summary class="b2b-profile-header is-collapsible-summary">
            <div style="display:flex;align-items:center;gap:14px;min-width:0">
              <span class="admin-client-initials" style="width:48px;height:48px;font-size:1.1rem;background:#523d1d;flex-shrink:0">${initials}</span>
              <div style="min-width:0">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <span class="entity-code" style="font-size:0.72rem">${prv.id}</span>
                  <h2 style="margin:0;font-size:1.22rem;font-weight:700;color:var(--entity-text)">${prv.nombre}</h2>
                  <span class="dossier-chip is-active-chip" style="color:var(--entity-accent);border-color:rgba(16,185,129,0.3)">
                    ${icon("shield", 12)} Proveedor Homologado SOFEIN
                  </span>
                </div>
                <p style="margin:4px 0 0;font-size:0.78rem;color:var(--entity-muted)">
                  ${prv.materiales || "Fabricante homologado de superestructura y armamento de vía ferroviaria"}
                </p>
              </div>
            </div>
            <div class="b2b-profile-summary-actions">
              <button class="admin-quiet-button" type="button" data-edit-dir="proveedor" data-id="${prv.id}">
                ${icon("edit", 13)} Editar ficha
              </button>
              <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
            </div>
          </summary>

          <div class="b2b-profile-card-body">
            <div class="b2b-profile-meta-grid">
              <div class="b2b-profile-meta-item">
                <span class="b2b-profile-meta-label">CIF / NIF</span>
                <strong class="b2b-profile-meta-val">${prv.cif}</strong>
              </div>
              <div class="b2b-profile-meta-item">
                <span class="b2b-profile-meta-label">Planta Principal y Sede</span>
                <strong class="b2b-profile-meta-val">${prv.sede}</strong>
              </div>
              <div class="b2b-profile-meta-item">
                <span class="b2b-profile-meta-label">Contacto Comercial / Técnico</span>
                <strong class="b2b-profile-meta-val">${renderEmailCell(prv.email || prv.contacto)}</strong>
              </div>
              <div class="b2b-profile-meta-item">
                <span class="b2b-profile-meta-label">Teléfono Directo</span>
                <strong class="b2b-profile-meta-val">${getTelefonos(prv).length ? renderTelefonosCell(getTelefonos(prv)) : "—"}</strong>
              </div>
              <div class="b2b-profile-meta-item">
                <span class="b2b-profile-meta-label">Condiciones de Pago Marco</span>
                <strong class="b2b-profile-meta-val">${prv.condicionesPago || "60 días confirmada"}</strong>
              </div>
            </div>
          </div>
        </details>

        ${renderOrgUsuariosCard(prv, "proveedor", "prvUsers")}
        ${renderGeneralDocsCard("proveedor", prv, "prvDocs")}

        <!-- Bloque Flotante 2: Dos columnas asimétricas independientes (1fr | 1.15fr), cada una colapsable -->
        <div class="b2b-profile-two-col">
          <!-- Columna Izquierda: Catálogo Homologado y Capacidad Técnica -->
          <details class="b2b-profile-card is-collapsible" style="margin-bottom:0" data-profile-collapse="prvCatalog" ${profileCollapseState.prvCatalog ? "open" : ""}>
            <summary class="b2b-profile-section-head is-collapsible-summary">
              <div>
                <h3>${icon("box", 15)} Suministros ofrecidos</h3>
              </div>
              <div class="b2b-profile-summary-actions">
                <button class="admin-quiet-button" type="button" data-edit-dir="proveedor" data-id="${prv.id}">
                  ${icon("edit", 12)} Editar
                </button>
                <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
              </div>
            </summary>
            <div class="b2b-profile-card-body">
              ${(prv.suministros || []).length ? `
                <div class="selector-homologations">
                  ${prv.suministros.map(t => `<span class="selector-homologation-chip">${icon(getSuministroTypeIcon(t), 12)} ${escHTML(t.charAt(0).toUpperCase() + t.slice(1))}</span>`).join("")}
                </div>
                ${prv.suministros.filter(t => getConformidadesProducto(prv, t).length).map(t => `<div class="selector-conf-producto"><span>Cumplimientos solo para ${escHTML(t)}</span>${renderConformidadTags(getConformidadesProducto(prv, t))}</div>`).join("")}
                <p class="b2b-profile-hint">En «Editar» puedes indicar los cumplimientos propios de cada producto.</p>
              ` : `<p class="reg-empty">Sin suministros registrados.</p>`}
            </div>
          </details>

          <!-- Columna Derecha: Homologaciones, Certificados y Acuerdo Marco -->
          <details class="b2b-profile-card is-collapsible" style="margin-bottom:0" data-profile-collapse="prvCerts" ${profileCollapseState.prvCerts ? "open" : ""}>
            <summary class="b2b-profile-section-head is-collapsible-summary">
              <div>
                <h3>${icon("shield", 15)} Cumplimientos</h3>
              </div>
              <div class="b2b-profile-summary-actions">
                <button class="admin-quiet-button" type="button" data-open-upload-profile-cert="proveedor">
                  ${icon("upload", 12)} Añadir
                </button>
                <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
              </div>
            </summary>
            <div class="b2b-profile-card-body">
              <div class="b2b-profile-cert-list">
                ${confRows.map(({ conf, cert }) => `
                  <div class="b2b-profile-cert-row">
                    <div style="min-width:0;flex:1;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                      <span class="selector-homologation-chip">${icon("shield", 12)} ${escHTML(conf)}</span>
                      ${cert ? `<span style="font-size:0.72rem;color:var(--entity-muted)">${icon("file", 11)} ${escHTML(cert.archivo)}</span>` : `<span style="font-size:0.72rem;color:var(--entity-warning)">Sin documento acreditativo</span>`}
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                      <div style="text-align:right">
                        <span style="display:block;font-size:0.66rem;color:var(--entity-faint);text-transform:uppercase">Vigencia</span>
                        <strong style="font-size:0.73rem;color:var(--entity-text)">${cert ? cert.vigencia : "-"}</strong>
                      </div>
                      ${cert ? `
                        <button class="admin-quiet-button" type="button"
                          data-inspect-cert="${cert.hash || ""}"
                          data-cert-name="${escHTML(cert.nombre)}"
                          data-cert-file="${escHTML(cert.archivo)}"
                          data-cert-lab="${escHTML(cert.entidad || "")}"
                          data-cert-norm="${escHTML(cert.norma || "")}"
                          data-cert-res="CONFORME Y VIGENTE (${escHTML(cert.vigencia)})"
                          style="padding:4px 9px;font-size:0.72rem">
                          ${icon("file", 12)} Ver
                        </button>
                      ` : `
                        <button class="admin-quiet-button" type="button" data-open-upload-profile-cert="proveedor" style="padding:4px 9px;font-size:0.72rem">${icon("upload", 12)} Subir</button>
                      `}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </details>
        </div>

      `;
    }

    // PERFIL DE CLIENTE (CONSTRUCTOR DE VÍA)
    const cli = DIRECTORIO_CLIENTES.find(c => c.id === "CLI-01") || DIRECTORIO_CLIENTES[0];
    const cliExps = EXPEDIENTES.filter(e =>
      e.cliente && (
        e.cliente.toLowerCase().includes("infraestructuras") ||
        e.cliente.toLowerCase().includes((cli.nombre || "").split(",")[0].toLowerCase())
      )
    );
    const cliSums = SUMINISTROS.filter(s =>
      s.cliente && (
        s.cliente.toLowerCase().includes("infraestructuras") ||
        s.cliente.toLowerCase().includes((cli.nombre || "").split(",")[0].toLowerCase())
      )
    );
    const activeCliExps = cliExps.filter(e => !e.cerradoManual && e.faseActual < PHASES.length - 1);

    const totalBudgetNum = cliSums.reduce((acc, s) => {
      const n = parseInt(String(s.presupuesto || "0").replace(/[^\d]/g, ""), 10);
      return acc + (isNaN(n) ? 0 : n);
    }, 0);
    const formattedBudget = totalBudgetNum > 0
      ? fmtNumEs(totalBudgetNum) + " €"
      : "853.150 €";

    const cliCerts = cli.certificadosDetalle || [
      {
        nombre: "Acuerdo Marco de Gestión de Compras y Suministros SOFEIN",
        norma: "Mandato de homologación, mediación técnica y Certificado SOFEIN",
        entidad: "SOFEIN Procurement B2B",
        vigencia: "Vigente 2026–2028",
        estado: "Firmado",
        archivo: "Acuerdo-Marco-Constructor-SOFEIN-2026.pdf",
        hash: "1a94e3c7b208d519"
      },
      {
        nombre: "Clasificación Empresarial de Contratista Ferroviario",
        norma: "Grupo B (Puentes y Viaductos) · Grupo D (Ferrocarriles Subgrupo 1-5)",
        entidad: "ROLECE · Ministerio de Hacienda",
        vigencia: "Indefinida (Anualidad al día)",
        estado: "Vigente",
        archivo: "Certificado-ROLECE-InfraestructurasNorte.pdf",
        hash: "8b27f1d4c639a052"
      },
      {
        nombre: "Certificación de Calidad y Gestión Ambiental en Obra Civil",
        norma: "UNE-EN ISO 9001:2015 · UNE-EN ISO 14001:2015 · ISO 45001",
        entidad: "AENOR Internacional",
        vigencia: "12 dic 2027",
        estado: "Vigente",
        archivo: "Certificados-ISO-InfraestructurasNorte.pdf",
        hash: "3c61a8f2e514b907"
      },
      {
        nombre: "Escritura de Apoderamiento y Firma Digital Autorizada",
        norma: "Representación legal para adjudicaciones, hojas de pedido y adendas",
        entidad: "Registro Mercantil de Bizkaia",
        vigencia: "Verificada",
        estado: "Verificado",
        archivo: "Poderes-Firma-InfraestructurasNorte.pdf",
        hash: "5d83b0e9a142c768"
      }
    ];
    cli.certificadosDetalle = cliCerts;

    const reglasCliente = cli.reglasContratacion || [
      "Exigencia obligatoria en pliego: Trazabilidad lote a lote y ensayos en laboratorio ENAC",
      "Registro de incidencias y cambios por SOFEIN con firma de cliente y proveedor",
      "Emisión del Certificado SOFEIN al cierre de recepción en obra"
    ];

    const cliInitials = (cli.nombre || "IN").slice(0, 2).toUpperCase();

    return `
      <div class="admin-view-head" style="margin-bottom:14px">
        <div>
          <h1 style="margin:0;font-size:1.65rem;font-weight:600;letter-spacing:-0.03em">Perfil de cliente</h1>
        </div>
      </div>

      ${renderProfileKpis([
        { label: "Expedientes", dot: "is-active", now: cliExps.filter(e => !isExpClosedForKpi(e)).length, total: cliExps.length, sub: "en curso de {t} en total" },
        { label: "Suministros", color: "#60a5fa", now: cliSums.filter(x => !isSumClosedForKpi(x)).length, total: cliSums.length, sub: "en curso de {t} en total" },
        { label: "Volumen", color: "#a78bfa", now: sumVolume(cliSums.filter(x => !isSumClosedForKpi(x))), total: sumVolume(cliSums), money: true, sub: "en curso de {t} en total" }
      ])}

      <!-- Bloque Flotante 1: Ficha Corporativa y de Contratación (Colapsable) -->
      <details class="b2b-profile-card is-collapsible" data-profile-collapse="cliFicha" ${profileCollapseState.cliFicha ? "open" : ""}>
        <summary class="b2b-profile-header is-collapsible-summary">
          <div style="display:flex;align-items:center;gap:14px;min-width:0">
            <span class="admin-client-initials" style="width:48px;height:48px;font-size:1.1rem;background:#1d426b;flex-shrink:0">${cliInitials}</span>
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="entity-code" style="font-size:0.72rem">${cli.id}</span>
                <h2 style="margin:0;font-size:1.22rem;font-weight:700;color:var(--entity-text)">${cli.nombre}</h2>
                <span class="dossier-chip is-active-chip" style="color:#60a5fa;border-color:rgba(96,165,250,0.3)">
                  ${icon("shield", 12)} Contratista Verificado SOFEIN
                </span>
              </div>
              <p style="margin:4px 0 0;font-size:0.78rem;color:var(--entity-muted)">
                ${cli.actividad || "Constructora Ferroviaria (Licitaciones Adif / Metro)"}
              </p>
            </div>
          </div>
          <div class="b2b-profile-summary-actions">
            <button class="admin-quiet-button" type="button" data-edit-dir="cliente" data-id="${cli.id}">
              ${icon("edit", 13)} Editar ficha
            </button>
            <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
          </div>
        </summary>

        <div class="b2b-profile-card-body">
          <div class="b2b-profile-meta-grid">
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">CIF / NIF</span>
              <strong class="b2b-profile-meta-val">${cli.cif}</strong>
            </div>
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">Sede Corporativa / Delegaciones</span>
              <strong class="b2b-profile-meta-val">${cli.sede}</strong>
            </div>
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">Representante Legal / Compras</span>
              <strong class="b2b-profile-meta-val">${cli.representante || "María González López (Dir. Compras)"}</strong>
            </div>
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">Contacto Técnico y Licitaciones</span>
              <strong class="b2b-profile-meta-val">${renderEmailCell(cli.email || cli.contacto)}</strong>
            </div>
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">Teléfono Corporativo</span>
              <strong class="b2b-profile-meta-val">${getTelefonos(cli).length ? renderTelefonosCell(getTelefonos(cli)) : "—"}</strong>
            </div>
            <div class="b2b-profile-meta-item">
              <span class="b2b-profile-meta-label">Condiciones de Pago Estándar</span>
              <strong class="b2b-profile-meta-val">${cli.condicionesPago || "Confirming 60 días tras acta recepción"}</strong>
            </div>
          </div>
        </div>
      </details>

      ${renderOrgUsuariosCard(cli, "cliente", "cliUsers")}
      ${renderGeneralDocsCard("cliente", cli, "cliDocs")}

      <details class="b2b-profile-card is-collapsible" style="margin-bottom:0" data-profile-collapse="cliCerts" ${profileCollapseState.cliCerts ? "open" : ""}>
        <summary class="b2b-profile-section-head is-collapsible-summary">
          <div>
            <h3>${icon("shield", 15)} Cumplimientos</h3>
            <p>Clasificaciones, certificaciones y normas acreditadas en plataforma.</p>
          </div>
          <div class="b2b-profile-summary-actions">
            <button class="admin-quiet-button" type="button" data-open-upload-profile-cert="cliente">
              ${icon("upload", 12)} Añadir
            </button>
            <span class="b2b-profile-chevron" title="Mostrar / ocultar sección">${icon("chevronDown", 16)}</span>
          </div>
        </summary>
        <div class="b2b-profile-card-body">
          <div class="b2b-profile-cert-list">
            ${cliCerts.filter(c => !/acuerdo marco/i.test(c.nombre)).map(c => renderProfileDocRow(c)).join("")}
          </div>
        </div>
      </details>
    `;
  }

  /* ============================================================
     PANTALLA 7: PASAPORTE DIGITAL SOFEIN (CONSOLIDACIÓN Y CIERRE)
     ============================================================ */
  function renderPassportSection(expIdOrObj, isDestinatario = false) {
    const exp = typeof expIdOrObj === "string" ? getActiveExpediente(expIdOrObj) : expIdOrObj;
    if (!exp) return `<div style="padding:40px;text-align:center;color:var(--entity-muted)">Expediente no encontrado</div>`;

    const passportId = `PASAPORTE-SOFEIN-${exp.id}`;
    const globalHash = "SHA256: 7f8a91c0e392da54bf618b049d21e8ac8564177d6438902b4d9981ef0351f2bc";

    // Hitos certificados de las 4 fases
    const certifiedMilestones = [
      {
        phase: "Fase 1: Alcance",
        fecha: "12 jun 2026",
        actor: exp.cliente,
        estado: "Validado por SOFEIN Admin",
        desc: "Pliego de prescripciones técnicas Adif y replanteo de vía aprobados"
      },
      {
        phase: "Estudio · Proveedores",
        fecha: "16 jun 2026",
        actor: "SOFEIN Digital",
        estado: "Adjudicado a " + exp.proveedor,
        desc: "Búsqueda y preselección de proveedores, cotizaciones y adjudicación"
      },
      {
        phase: "Expediente · Gestión del pedido",
        fecha: "02 jul 2026",
        actor: exp.proveedor,
        estado: "Lote Homologado y Expedido",
        desc: "Hoja de pedido formalizada, ensayos de laboratorio ENAC y logística de entrega"
      },
      {
        phase: "Expediente · Finalización",
        fecha: "16 jul 2026",
        actor: exp.destinatarioFinal,
        estado: "Recepción técnica y certificado",
        desc: "Acta de descarga a pie de vía y emisión del Certificado SOFEIN"
      }
    ];
    // Ensayos y auditoría de documentos
    const certifiedCertificates = [
      {
        titulo: "Certificado de Ensayos Mecánicos y Rotura Dinámica EN 13230-2",
        norma: "UNE-EN 13230-2:2016",
        laboratorio: "Laboratorio Central de Estructuras (Acreditación ENAC nº 204/LE)",
        fecha: "02 jul 2026",
        resultado: "CONFORME (62.4 MPa)",
        hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        archivo: "Ensayo-Fatiga-EN13230-Lote44.pdf"
      },
      {
        titulo: "Declaración de Prestaciones (DoP) y Marcado CE Ferroviario",
        norma: "Directiva (UE) 2016/797 / RD 929/2020 (Interoperabilidad)",
        laboratorio: "Organismo Notificado NoBo 0098",
        fecha: "19 jun 2026",
        resultado: "CONFORME CE",
        hash: "8a72b0c14f89d341908b7a62e30129cd887198fb2910384a921008129e71ab32",
        archivo: "Marcado-CE-IberRail-2026.pdf"
      },
      {
        titulo: "Trazabilidad de Acero y Armadura Activa de Pretensado",
        norma: "UNE-EN 10138-3 (Cordón Y1860S7)",
        laboratorio: "Control Metalúrgico Acería Homologada",
        fecha: "18 jun 2026",
        resultado: "CONFORME LOTE",
        hash: "c4180f983a12984b9012cd764501a9b128710398402918237190283012938102",
        archivo: "Trazabilidad-Acero-Armadura.pdf"
      },
      {
        titulo: "Declaración Ambiental de Producto (DAP) y Huella de Carbono",
        norma: "ISO 14025 / EN 15804",
        laboratorio: "Instituto de Sostenibilidad y Ciclo de Vida",
        fecha: "14 jun 2026",
        resultado: "VERIFICADO ESG",
        hash: "9182730192840192830192830192840192830192840192830192840192830192",
        archivo: "DAP-Traviesa-Hormigon-2026.pdf"
      }
    ];

    const consolidatedIncidents = exp.incidencias ? exp.incidencias.filter(i => i.adendaId) : [];
    const pendingIncidents = exp.incidencias ? exp.incidencias.filter(i => !i.adendaId) : [];

    // El pasaporte solo se emite (sello, firmas) cuando el expediente está cerrado (Fase 7 completada).
    // Certificado final solo si el expediente está FINALIZADO (cerrado = interrumpido, sin certificado final)
    const isClosedExp = !!exp.cerrado;
    const isClosed = !isClosedExp && getExpVisualMeta(exp, "admin").isCompleted;
    const doneCount = isClosed ? PHASES.length : exp.faseActual;
    if (exp.hitosFechas) certifiedMilestones.forEach((m, i) => { if (exp.hitosFechas[i]) m.fecha = exp.hitosFechas[i]; });
    // Los ensayos solo existen una vez completada la fase 4 (Fabricación & Calidad).
    // Catálogo de ensayos según el tipo de material del expediente.
    const materialKey = /madera/i.test(exp.tipoMaterial + " " + exp.subtipo + " " + exp.producto) ? "madera"
      : /fijaci|tirafondo|clip|sujeci|placa/i.test(exp.tipoMaterial + " " + exp.producto) ? "fijaciones"
      : "hormigon";
    const certsByMaterial = {
      hormigon: certifiedCertificates,
      madera: [{ titulo: "Certificado de Tratamiento de Preservación (Creosota / Vacío-Presión)", norma: "UNE-EN 351-1 / UNE-EN 599-1", laboratorio: "Laboratorio de Tecnología de la Madera (ENAC)", resultado: "CONFORME CLASE 4", hash: "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90", archivo: "Cert-Tratamiento-Madera.pdf" },
        { titulo: "Clasificación Estructural y Humedad de Traviesas", norma: "UNE-EN 13145 / UNE-EN 14081", laboratorio: "Organismo de Control Forestal Acreditado", resultado: "CONFORME LOTE", hash: "b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1", archivo: "Clasificacion-Madera-Lote.pdf" },
        { titulo: "Declaración de Prestaciones (DoP) y Marcado CE", norma: "Directiva (UE) 2016/797 / RD 929/2020 (Interoperabilidad)", laboratorio: "Organismo Notificado NoBo 0098", resultado: "CONFORME CE", hash: "c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2", archivo: "Marcado-CE-Madera.pdf" },
        { titulo: "Certificación de Procedencia Sostenible (cadena de custodia)", norma: "FSC / PEFC · ISO 14025", laboratorio: "Entidad Certificadora de Gestión Forestal", resultado: "VERIFICADO ESG", hash: "d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3", archivo: "Cadena-Custodia-Forestal.pdf" }],
      fijaciones: [{ titulo: "Ensayo de Fatiga Dinámica y Fuerza de Sujeción", norma: "UNE-EN 13481 / UNE-EN 13146", laboratorio: "Laboratorio Central de Estructuras (Acreditación ENAC)", resultado: "CONFORME", hash: "e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4", archivo: "Cert-Fatiga-Fijaciones.pdf" },
        { titulo: "Certificado de Colada Siderúrgica y Propiedades Mecánicas del Acero", norma: "UNE-EN 10204 tipo 3.1", laboratorio: "Control Metalúrgico Acería Homologada", resultado: "CONFORME LOTE", hash: "f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5", archivo: "Cert-Colada-Acero.pdf" },
        { titulo: "Protección Anticorrosión (Galvanizado)", norma: "UNE-EN ISO 1461", laboratorio: "Laboratorio de Recubrimientos Metálicos", resultado: "CONFORME", hash: "0718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f6", archivo: "Cert-Galvanizado.pdf" },
        { titulo: "Declaración de Prestaciones (DoP) y Marcado CE", norma: "Directiva (UE) 2016/797 / RD 929/2020 (Interoperabilidad)", laboratorio: "Organismo Notificado NoBo 0098", resultado: "CONFORME CE", hash: "18293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f607", archivo: "Marcado-CE-Fijaciones.pdf" }]
    };
    const visibleCertificates = doneCount >= 2 ? certsByMaterial[materialKey] : [];
    const materialNorm = { hormigon: "EN 13230", madera: "EN 13145", fijaciones: "EN 13481" }[materialKey];
    const materialDescs = {
      madera: ["Tratamiento de preservación y clasificación estructural de traviesas", "Ensayos de humedad, preservante y resistencia mecánica"],
      fijaciones: ["Fabricación y galvanizado de lote con trazabilidad de colada", "Ensayo de fatiga dinámica y fuerza de sujeción"]
    }[materialKey];
    if (materialDescs) { certifiedMilestones[2].desc = materialDescs[0] + " · " + materialDescs[1]; certifiedMilestones[2].estado = "Conforme " + materialNorm; }

    // Certificado SOFEIN (antes Pasaporte Digital): contenido acordado con Ángel/Flor.
    const certSums = SUMINISTROS.filter(x => x.expId === exp.id);
    const sumAgreedDate = x => {
      const firstChange = (exp.incidencias || []).filter(i => i.sumId === x.id && i.previo?.fechaEntrega)
        .sort((p, q) => String(p.previo.fechaEntregaIso || "").localeCompare(String(q.previo.fechaEntregaIso || "")))[0];
      return firstChange ? firstChange.previo.fechaEntrega : (x.fechaEntrega || "—");
    };
    const canSeeDoc = d => !isDestinatario || (d.visibleTo || []).includes("destinatario");
    const allDocs = Object.keys(exp.deliverables || {}).flatMap(k => (exp.deliverables[k] || []).map(d => ({ ...d, phaseIdx: Number(k) })));
    const isCertItself = d => /pasaporte|certificado sofein/i.test(d.name || "");
    const contractDoc = allDocs.find(d => /hoja de pedido|contrato/i.test(d.name || "") && d.file);
    const sumDocs = allDocs.filter(d => d.phaseIdx === 0 && d.file && canSeeDoc(d));
    const extraDocs = allDocs.filter(d => d.phaseIdx > 0 && d.file && d.state === "complete" && d !== contractDoc && !isCertItself(d) && canSeeDoc(d)
      && !(contractDoc && d.file === contractDoc.file));
    const regRows = (exp.incidencias || []).filter(r => canRoleSeeRegistro(r, activeRole));
    const regState = inc => inc.adendaId ? (inc.parte ? `Firmado por el ${inc.parte}` : "Firmado por cliente y proveedor") : (inc.firmaProveedor || inc.firmaCliente) ? "Pendiente de una firma" : (inc.estado || "Pendiente de firma");
    const docRow = (name, file, meta = "") => `
      <div class="cert-doc-row">
        <span class="cert-doc-icon">${icon("file", 14)}</span>
        <div class="cert-doc-main">
          <strong>${escHTML(name)}</strong>
          <small>${escHTML(file)}${meta ? ` · ${escHTML(meta)}` : ""}</small>
        </div>
        <button class="admin-quiet-button" type="button" data-download="${escHTML(file)}" style="padding:4px 9px;font-size:0.72rem">${icon("download", 12)} Ver</button>
      </div>`;

    return `
      <section class="passport-card">
        <header class="passport-hero">
          <div class="passport-hero-brand">
            <img src="assets/sofein-logo.svg" alt="SOFEIN" />
            <span>Procurement</span>
          </div>
          <div class="passport-hero-main">
            <h1>Certificado SOFEIN</h1>
            <p>${escHTML(getExpVisualMeta(exp).tituloGenerico)}</p>
          </div>
          <div class="passport-hero-meta">
            <div><span>Expediente</span><strong>${escHTML(exp.id)}</strong></div>
            <div><span>Cliente</span><strong>${escHTML(partyNameFor(exp, "cliente", exp.cliente))}</strong></div>
            <div><span>Destino</span><strong>${escHTML(partyNameFor(exp, "destino", exp.destinatarioFinal))}</strong></div>
          </div>
        </header>

        <div class="cert-status-row">
          <span class="cert-status-pill${isClosed ? " is-final" : ""}">${isClosed ? "Certificado final" : isClosedExp ? "Expediente cerrado sin finalizar" : "Borrador: suministro en curso"}</span>
        </div>
        ${(() => {
          // F1: el acta de recepción va antes que el certificado (que la necesita)
          const actas = certSums.filter(x => x.acta);
          if (!actas.length) return "";
          return `
          <div class="cert-acta-list">
            ${actas.map(x => `
              <div class="cert-acta-row">
                <span class="cert-doc-icon">${icon("file", 14)}</span>
                <div class="cert-doc-main"><strong>Acta de recepción ${escHTML(x.acta.codigo)} · ${escHTML(x.id)} ${escHTML(x.tipo)}</strong>
                <small>Emitida ${escHTML(x.acta.fecha)}${x.acta.estado === "validada" ? ` · validada por el cliente ${escHTML(x.acta.validadaFecha || "")}` : " · pendiente de validación del cliente"}</small></div>
                <span class="entity-status ${x.acta.estado === "validada" ? "complete" : "review"}"><i></i>${x.acta.estado === "validada" ? "Validada" : "Pendiente"}</span>
              </div>`).join("")}
          </div>`;
        })()}

        <!-- 1. Resumen del suministro -->
        <div class="passport-section-title">
          <h3>${icon("file", 16)} 1. Resumen del suministro</h3>
        </div>
        <div class="passport-certs-wrap">
          <table class="passport-certs-table cert-summary-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Especificaciones</th>
                <th>Código</th>
                <th>Proveedor adjudicado</th>
                <th>Unidades finales</th>
                <th>Presupuesto final</th>
                <th>Entrega acordada</th>
                <th>Entrega final</th>
              </tr>
            </thead>
            <tbody>
              ${certSums.length ? certSums.map(x => `
                <tr>
                  <td><strong class="cert-title">${escHTML(x.tipo || "—")}</strong></td>
                  <td><span class="cert-lab">${escHTML(x.descripcion || "—")}</span></td>
                  <td><span class="entity-code" style="font-size:0.72rem">${escHTML(x.id)}</span></td>
                  <td>${escHTML(partyNameFor(exp, "proveedor", x.proveedor) || "Pendiente de adjudicar")}</td>
                  <td>${escHTML(x.unidades || "—")}</td>
                  <td>${isDestinatario ? "Reservado" : escHTML(x.presupuesto || "—")}</td>
                  <td>${escHTML(sumAgreedDate(x))}</td>
                  <td>${x.estado === "cerrado" || isClosed ? escHTML(x.fechaEntrega || "—") : '<span style="color:var(--entity-muted)">Pendiente</span>'}</td>
                </tr>`).join("") : `
                <tr>
                  <td><strong class="cert-title">${escHTML(exp.tipoMaterial || "—")}</strong></td>
                  <td><span class="cert-lab">${escHTML(exp.subtipo || exp.producto || "—")}</span></td>
                  <td><span class="entity-code" style="font-size:0.72rem">${escHTML(exp.id)}</span></td>
                  <td>${escHTML(partyNameFor(exp, "proveedor", exp.proveedor) || "—")}</td>
                  <td>${escHTML(exp.unidades || "—")}</td>
                  <td>${isDestinatario ? "Reservado" : escHTML(exp.presupuestoTotal || "—")}</td>
                  <td>—</td>
                  <td>${isClosed ? escHTML(exp.fechaCierre || "—") : '<span style="color:var(--entity-muted)">Pendiente</span>'}</td>
                </tr>`}
            </tbody>
          </table>
        </div>
        <div class="cert-doc-group">
          <span class="cert-doc-group-title">Contrato de suministro firmado en la plataforma</span>
          ${contractDoc ? docRow(contractDoc.name, contractDoc.file, contractDoc.date || "") : `<div class="cert-doc-empty">Pendiente de firma por cliente y proveedor.</div>`}
        </div>
        <div class="cert-doc-group">
          <span class="cert-doc-group-title">Documentos adjuntos del suministro</span>
          ${sumDocs.length ? sumDocs.map(d => docRow(d.name, d.file, d.date || "")).join("") : `<div class="cert-doc-empty">Sin documentos adjuntos.</div>`}
        </div>

        <!-- 2. Registro de incidencias y cambios -->
        <div class="passport-section-title">
          <h3>${icon("alert", 16)} 2. Registro de incidencias y cambios en la gestión del pedido</h3>
        </div>
        <div class="passport-certs-wrap">
          ${regRows.length ? `
            <table class="passport-certs-table">
              <thead>
                <tr><th>Registro</th><th>Fecha</th><th>Suministro</th><th>Descripción</th><th>Estado</th></tr>
              </thead>
              <tbody>
                ${regRows.map(inc => `
                  <tr>
                    <td><span class="entity-code" style="font-size:0.72rem">${escHTML(inc.id)}</span></td>
                    <td>${escHTML(inc.fechaRegistro || "—")}</td>
                    <td>${escHTML(inc.sumId || "General")}</td>
                    <td><strong class="cert-title">${escHTML(inc.titulo || inc.tipo || "—")}</strong></td>
                    <td><span class="entity-status ${inc.adendaId ? "complete" : "pending"}"><i></i>${escHTML(regState(inc))}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>` : `<div style="padding:16px 20px;font-size:0.8rem;color:var(--entity-muted)">Sin incidencias ni cambios registrados.</div>`}
        </div>

        <!-- 3. Certificados y documentación adicional -->
        <div class="passport-section-title">
          <h3>${icon("award", 16)} 3. Certificados y documentación adicional</h3>
        </div>
        <div class="cert-doc-group">
          ${(extraDocs.length || visibleCertificates.length)
            ? [...extraDocs.map(d => docRow(d.name, d.file, d.date || "")),
               ...visibleCertificates.filter(c => !extraDocs.some(d => d.file === c.archivo)).map(c => docRow(c.titulo, c.archivo, c.norma || ""))].join("")
            : `<div class="cert-doc-empty">Los documentos relevantes del proceso aparecerán aquí automáticamente a medida que se validen.</div>`}
        </div>

        <!-- Delimitación Legal -->
        <div class="passport-legal-clause">
          <strong>${icon("shield", 14)} Delimitación Legal</strong>
          SOFEIN Digital interviene exclusivamente como plataforma tecnológica y garante de trazabilidad documental, cronológica y procedimental. La garantía de los materiales, propiedades físicas, resistencia mecánica y ensayos de laboratorio corresponde de forma exclusiva y directa al fabricante (<b>${escHTML(partyNameFor(exp, "proveedor", exp.proveedor || ""))}</b>) conforme a la legislación aplicable y la normativa ferroviaria. La correcta colocación, montaje y supervisión en obra corresponde al contratista (<b>${escHTML(partyNameFor(exp, "cliente", exp.cliente || ""))}</b>).
        </div>

        <div class="passport-actions-bar">
          <button class="admin-primary-button" type="button" data-print-passport ${isClosed ? "" : 'disabled title="Disponible al finalizar el expediente"'}>
            ${icon("award", 16)} Descargar Certificado SOFEIN (PDF)
          </button>
          <button class="admin-quiet-button" type="button" data-toast="Generando paquete ZIP con toda la documentación del expediente...">
            ${icon("download", 14)} Descargar Expediente Completo (ZIP)
          </button>
        </div>
      </section>
    `;
  }

  function openCertificateAuditModal(cert) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="certAuditModalBackdrop">
        <div class="procurement-modal" style="width:min(580px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Auditoría Criptográfica de Ensayo Técnico</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Verificación fehaciente de integridad y acreditación normativa</p>
            </div>
            <button type="button" id="closeCertAuditModalBtn">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:14px">
            <div style="padding:14px;border-radius:8px;background:var(--entity-panel-2);border:1px solid var(--entity-line);display:grid;gap:6px">
              <strong style="color:var(--entity-text);font-size:0.92rem">${cert.titulo}</strong>
              <span style="font-size:0.75rem;color:var(--entity-muted)">Archivo: <b>${cert.archivo}</b></span>
              <div style="display:flex;gap:8px;margin-top:4px">
                <span class="dossier-chip">${cert.norma}</span>
                <span class="entity-status complete"><i></i>${cert.resultado}</span>
              </div>
            </div>

            <div style="display:grid;gap:6px">
              <span style="font-size:0.72rem;color:var(--entity-faint);text-transform:uppercase;font-weight:600">Entidad Emisora / Laboratorio</span>
              <div style="padding:10px 12px;background:var(--entity-panel-2);border-radius:6px;font-size:0.8rem;color:var(--entity-text)">
                ${cert.laboratorio}
              </div>
            </div>

            <div style="display:grid;gap:6px">
              <span style="font-size:0.72rem;color:var(--entity-faint);text-transform:uppercase;font-weight:600">Hash SHA-256 Inmutable</span>
              <code style="padding:10px 12px;background:var(--entity-panel-2);border-radius:6px;font-size:0.72rem;font-family:monospace;word-break:break-all;color:var(--entity-text);border:1px solid var(--entity-line)">
                ${cert.hash}
              </code>
            </div>

            <div style="padding:10px 12px;background:rgba(0,135,81,0.06);border:1px solid rgba(0,135,81,0.2);border-radius:6px;font-size:0.75rem;color:var(--entity-accent)">
              ✓ Sello temporal RFC 3161 auditado. El documento depositado coincide exactamente con la copia validada por SOFEIN Digital y el laboratorio emisor.
            </div>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelCertAuditModalBtn">Cerrar</button>
            <button class="admin-primary-button" type="button" data-download="${cert.archivo}">
              ${icon("download", 14)} Descargar Certificado Original
            </button>
          </div>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeCertAuditModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelCertAuditModalBtn")?.addEventListener("click", close);
    document.getElementById("certAuditModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "certAuditModalBackdrop") close();
    });
  }

  function openPassportCryptoModal(exp) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="passportCryptoModalBackdrop">
        <div class="procurement-modal" style="width:min(680px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Cadena de Custodia Criptográfica (SHA-256)</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Sellado inmutable de bloques y entregables para ${exp.id}</p>
            </div>
            <button type="button" id="closePassportCryptoModalBtn" aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:14px;max-height:calc(85vh - 140px);overflow-y:auto;padding-right:12px">
            
            <div style="padding:14px;background:rgba(0,135,81,0.06);border:1px solid rgba(0,135,81,0.25);border-radius:8px">
              <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-accent);font-weight:700">Hash Raíz del Certificado SOFEIN</span>
              <strong style="display:block;font-family:monospace;font-size:0.82rem;margin-top:4px;word-break:break-all;color:var(--entity-text)">
                SHA-256: 7f8a91c0e392da54bf618b049d21e8ac8564177d6438902b4d9981ef0351f2bc
              </strong>
              <small style="display:block;margin-top:4px;font-size:0.72rem;color:var(--entity-muted)">
                Sellado de tiempo RFC 3161 emitido por Autoridad de Certificación SOFEIN Trust · Timestamp: 16-OCT-2026 12:45:00 UTC
              </small>
            </div>

            <div style="display:grid;gap:10px;margin-top:6px">
              <strong style="font-size:0.78rem;color:var(--entity-faint);text-transform:uppercase;letter-spacing:0.06em">Bloques Auditados del Expediente</strong>
              
              <div style="padding:10px 12px;border:1px solid var(--entity-line);border-radius:6px;background:var(--entity-panel-2);display:grid;gap:3px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:0.78rem">Bloque 1: Pliegos Iniciales y PPT Adif NAV</strong>
                  <span class="entity-status complete" style="font-size:0.65rem"><i></i>Certificado</span>
                </div>
                <span style="font-family:monospace;font-size:0.7rem;color:var(--entity-muted)">SHA-256: d5a4e21980f7a63b401928371290384a92817263541290384712903847120938</span>
              </div>

              <div style="padding:10px 12px;border:1px solid var(--entity-line);border-radius:6px;background:var(--entity-panel-2);display:grid;gap:3px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:0.78rem">Bloque 2: Oferta Vinculante y Adjudicación a ${exp.proveedor.split(",")[0]}</strong>
                  <span class="entity-status complete" style="font-size:0.65rem"><i></i>Certificado</span>
                </div>
                <span style="font-family:monospace;font-size:0.7rem;color:var(--entity-muted)">SHA-256: a8f9213847129038471209384712093847120938471209384712093847120938</span>
              </div>

              <div style="padding:10px 12px;border:1px solid var(--entity-line);border-radius:6px;background:var(--entity-panel-2);display:grid;gap:3px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:0.78rem">Bloque 3: Hoja de Pedido y Póliza Tripartita</strong>
                  <span class="entity-status complete" style="font-size:0.65rem"><i></i>Certificado</span>
                </div>
                <span style="font-family:monospace;font-size:0.7rem;color:var(--entity-muted)">SHA-256: 3120948120938471209384712093847120938471209384712093847120938471</span>
              </div>

              <div style="padding:10px 12px;border:1px solid var(--entity-line);border-radius:6px;background:var(--entity-panel-2);display:grid;gap:3px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:0.78rem">Bloque 4: Ensayos Mecánicos EN 13230 y Marcado CE</strong>
                  <span class="entity-status complete" style="font-size:0.65rem"><i></i>Certificado</span>
                </div>
                <span style="font-family:monospace;font-size:0.7rem;color:var(--entity-muted)">SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span>
              </div>

              ${exp.incidencias && exp.incidencias.some(i => i.adendaId) ? `
                <div style="padding:10px 12px;border:1px solid var(--entity-line);border-radius:6px;background:var(--entity-panel-2);display:grid;gap:3px">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong style="font-size:0.78rem">Bloque 5: ${exp.incidencias.filter(i => i.adendaId).length > 1 ? "Adendas" : "Adenda"} (${exp.incidencias.filter(i => i.adendaId).map(i => i.adendaId).join(", ")})</strong>
                    <span class="entity-status complete" style="font-size:0.65rem"><i></i>Certificado</span>
                  </div>
                  <span style="font-family:monospace;font-size:0.7rem;color:var(--entity-muted)">SHA-256: ad7f9c2041b3e851a02938471209384712093847120938471209384712093847</span>
                </div>
              ` : ""}

            </div>

          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="closePassportCryptoBtn">Cerrar Inspector</button>
            <button class="admin-primary-button" type="button" data-toast="Hash de integridad copiado al portapapeles">Copiar Hash Raíz</button>
          </div>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closePassportCryptoModalBtn")?.addEventListener("click", close);
    document.getElementById("closePassportCryptoBtn")?.addEventListener("click", close);
    document.getElementById("passportCryptoModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "passportCryptoModalBackdrop") close();
    });
  }

  /* ============================================================
     VISTAS: DESTINATARIO FINAL (AUDITOR / ESPECTADOR DE VÍA)
     ============================================================ */
  function renderDestinatarioView(dossierId = null) {
    const exp = getActiveExpediente(dossierId || activeParam || "SFN-2026-H6T4");

    return `
      <div class="admin-view-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
            <span class="dossier-chip" style="background:rgba(0,135,81,0.15);color:var(--entity-accent)">Vista Espectador / Auditoría</span>
            <span style="font-size:0.75rem;color:var(--entity-muted)">Propietario de la Infraestructura</span>
          </div>
          <h1>Certificado SOFEIN del Tramo Ferroviario</h1>
          <p>${exp.destinatarioFinal} · Acceso técnico oficial con confidencialidad de datos financieros de contratista</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <button class="admin-primary-button" type="button" data-print-passport>
            ${icon("award", 16)} Descargar Pasaporte de Vía (PDF)
          </button>
          <button class="admin-quiet-button" type="button" data-inspect-passport-crypto="${exp.id}">
            ${icon("shield", 16)} Sellado Criptográfico
          </button>
        </div>
      </div>

      <div class="destinatario-confidential-notice" style="margin-bottom:20px">
        ${icon("shield", 18)}
        <span><b>Aviso de Confidencialidad Comercial:</b> Como destinatario final de la infraestructura dispones de acceso íntegro a certificaciones técnicas, trazabilidad y normativas. Los datos financieros bilaterales y márgenes entre contratista y proveedor quedan reservados conforme a los acuerdos del expediente.</span>
      </div>

      ${renderPassportSection(exp, true)}
    `;
  }

  /* ---------- Identidad de cada página (v80): tono propio + ilustración ferroviaria de fondo ---------- */
  const PAGE_ART = {
    // Plano de trazado con lupa
    estudios: '<path d="M20 130h230M20 100h150M20 70h110M60 40v110M110 40v110M160 90v60"/><path d="M30 142C90 128 120 60 210 52"/><path d="M36 150C98 136 128 70 214 62"/><circle cx="232" cy="78" r="42"/><path d="m262 108 38 40"/><path d="M212 78h40M232 58v40"/>',
    // Vía en perspectiva
    expedientes: '<path d="M60 160 150 30M260 160 170 30"/><path d="M44 160 144 30M276 160 176 30"/><path d="M46 150h228M66 126h188M84 104h152M98 84h124M110 67h100M120 53h80M128 41h64"/>',
    // Señal ferroviaria
    avisos: '<path d="M230 160V96M214 160h32"/><rect x="208" y="16" width="44" height="82" rx="20"/><circle cx="230" cy="38" r="10"/><circle cx="230" cy="58" r="10"/><circle cx="230" cy="78" r="10"/><path d="M186 30c-12 16-12 38 0 54M168 20c-18 22-18 52 0 74M274 30c12 16 12 38 0 54M292 20c18 22 18 52 0 74"/>',
    // Acopio de traviesas
    suministros: '<path d="M70 150h220M70 128h220M92 106h176M92 84h176M114 62h132M114 40h132"/><path d="M70 128v22M110 128v22M150 128v22M190 128v22M230 128v22M290 128v22M92 84v22M136 84v22M180 84v22M224 84v22M268 84v22M114 40v22M158 40v22M202 40v22M246 40v22"/>',
    // Estación
    clientes: '<path d="M60 150h240M80 150V84h200v66M66 84l114-46 114 46z"/><circle cx="180" cy="66" r="10"/><path d="M180 60v6l5 3M104 150v-42h26v42M150 150v-42h26v42M196 150v-42h26v42M242 108h22v22h-22z"/>',
    // Vagón de mercancías
    proveedores: '<path d="M50 120h240V60H50zM30 126h280M30 112h20M290 112h20"/><path d="M90 60v60M130 60v60M170 60v60M210 60v60M250 60v60"/><circle cx="90" cy="138" r="12"/><circle cx="124" cy="138" r="12"/><circle cx="216" cy="138" r="12"/><circle cx="250" cy="138" r="12"/><path d="M20 152h300"/>',
    // Perfil de carril acotado
    productos: '<path d="M146 30h68c8 0 10 6 10 14s-4 12-14 14l-18 6v56l40 14c6 2 8 6 8 14H120c0-8 2-12 8-14l40-14V64l-18-6c-10-2-14-6-14-14s2-14 10-14z"/><path d="M96 30v118M90 30h12M90 148h12M120 162h120M120 156v12M240 156v12"/>',
    // Certificado con sello
    conformidades: '<path d="M80 26h140v104H80zM100 50h84M100 68h100M100 86h60"/><path d="M236 70l34 12v26c0 22-14 36-34 46-20-10-34-24-34-46V82z"/><path d="m220 110 12 12 20-24"/>',
    // Farol
    sugerencias: '<path d="M196 116c-20-12-32-30-32-50a46 46 0 0 1 92 0c0 20-12 38-32 50v12h-28zM196 138h28M200 148h20M210 116V84l-12-12M210 84l12-12"/><path d="M210 8V2M144 66h-10M276 66h10M162 20l-7-7M258 20l7-7"/>',
    // Comparativa de ofertas
    cotizaciones: '<path d="M60 150h240M84 150V96h34v54M140 150V62h34v88M196 150V80h34v70M252 150V44h34v106"/><path d="M84 84l56-34 56 18 78-44M262 22l12 2-4 12"/>',
    // Documento con firma
    contratos: '<path d="M110 18h112l34 34v106H110zM222 18v34h34M132 58h66M132 76h100M132 94h100"/><path d="M136 136c10-22 20-22 18-6s10 8 16-2 10 8 18 2 18-4 30-4"/>'
  };
  const PAGE_IDENTITY = {
    nuevo: "estudios", selector: "cotizaciones", pasaporte: "conformidades", certificado: "conformidades",
    documentacion: "contratos", perfil: "clientes", administracion: "clientes", overview: "expedientes"
  };
  function getPageIdentity() {
    if (activeRole === "destinatario") return "conformidades";
    if (activeSection === "directorio") return directorioTypeFilter === "proveedores" ? "proveedores" : "clientes";
    if (activeRole === "proveedor" && activeSection === "perfil") return "proveedores";
    if (PAGE_ART[activeSection]) return activeSection;
    return PAGE_IDENTITY[activeSection] || "expedientes";
  }
  function renderPageBackdrop(page) {
    return `<div class="page-backdrop" aria-hidden="true"><svg viewBox="0 0 330 170" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PAGE_ART[page]}</svg></div>`;
  }

  /* ---------- Render Principal ---------- */
  function renderApp() {
    parseHash();

    const currentRouteKey = `${activeRole}/${activeSection}/${activeParam || ""}`;
    const routeChanged = previousRouteKey !== currentRouteKey;
    previousRouteKey = currentRouteKey;
    const page = getPageIdentity();

    let viewHTML = "";
    if (activeRole === "admin") {
      viewHTML = renderAdminView(activeSection, activeParam);
    } else if (activeRole === "cliente") {
      viewHTML = renderClienteView(activeSection, activeParam);
    } else if (activeRole === "proveedor") {
      viewHTML = renderProveedorView(activeSection, activeParam);
    } else if (activeRole === "destinatario") {
      viewHTML = renderDestinatarioView(activeParam);
    }

    const appRoot = document.getElementById("app");
    if (!appRoot) return;

    appRoot.innerHTML = `
      ${renderSidebar()}
      <div class="admin-scrim" id="adminScrim" aria-hidden="true"></div>
      <div class="admin-main" data-page="${page}">
        ${renderTopbar()}
        <main class="admin-view">
          ${renderPageBackdrop(page)}
          ${viewHTML}
        </main>
        <div class="admin-toast ${toastUntil > Date.now() ? "is-visible" : ""}" id="globalToast" role="status" aria-live="polite">${toastUntil > Date.now() ? escHTML(toastMsg) : ""}</div>
        <div id="modalContainer"></div>
      </div>
    `;

    bindEvents();
    playViewTransition(routeChanged, page);
    playNavTransition();
    playOrderBar();
    playMilestones();
    if (routeChanged) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    if (pendingScrollAnchor) {
      const anchorId = pendingScrollAnchor;
      pendingScrollAnchor = null;
      setTimeout(() => document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
    if (pendingOpenMediation) {
      const incId = pendingOpenMediation;
      pendingOpenMediation = null;
      setTimeout(() => {
        const targetCard = document.getElementById(`reg-card-${incId}`) || document.querySelector(".reg-card");
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
          targetCard.style.outline = "2px solid var(--entity-accent)";
          setTimeout(() => { targetCard.style.outline = ""; }, 2500);
        }
      }, 120);
    }
  }

  /* ---------- Transiciones (v80): fundido al entrar en otra página, suministro, fase o pestaña ----------
     Solo se anima lo que cambia de verdad; guardar un dato en la misma pantalla no dispara nada. */
  let lastViewState = null;
  function playViewTransition(routeChanged, page) {
    const state = { page, dir: directorioTypeFilter, sum: activeDossierSuministroId, phase: activeDossierPhase, tab: activeDossierTab, step: `${selectorSumParam || ""}/${selectorViewStep || ""}`, list: expKpiFilter };
    const prev = lastViewState;
    lastViewState = state;
    const main = document.querySelector("main.admin-view");
    if (!main) return;
    if (!prev || routeChanged || prev.page !== state.page || prev.dir !== state.dir) {
      main.classList.add("is-entering");
      if (!prev || prev.page !== state.page) {
        main.classList.add("is-new-page");
        main.querySelectorAll(".page-backdrop svg *").forEach(el => el.setAttribute("pathLength", "1")); // la ilustración se dibuja
      }
      return;
    }
    const phases = document.getElementById("dossierAnchorPhases");
    const tabs = document.getElementById("dossierAnchorTabs");
    if (prev.list !== state.list) {
      main.querySelectorAll(".admin-exp-list").forEach(el => el.classList.add("is-filtering"));
    } else if (activeSection === "selector") {
      if (prev.step !== state.step) main.classList.add("is-entering");
    } else if (prev.sum !== state.sum && phases) {
      // Cambia el suministro: se renueva todo lo que cuelga de él
      let el = phases;
      while (el) { el.classList.add("is-swapping"); el = el.nextElementSibling; }
    } else if ((prev.phase !== state.phase || prev.tab !== state.tab) && tabs) {
      let el = tabs.nextElementSibling;
      while (el) { el.classList.add("is-swapping"); el = el.nextElementSibling; }
    }
  }

  // Menú lateral: la marca se desliza hasta la página nueva y los contadores laten cuando cambian
  let lastNavTop = null;
  let lastNavCounts = {};
  function playNavTransition() {
    const calm = !window.SofeinAnimaciones || window.SofeinAnimaciones.reducido();
    const active = document.querySelector("#appSidebar .admin-nav-link.is-active");
    const top = active ? active.getBoundingClientRect().top : null;
    if (active) {
      const rail = document.createElement("i");
      rail.className = "nav-rail";
      active.appendChild(rail);
      if (!calm && lastNavTop !== null && Math.abs(lastNavTop - top) > 2) {
        rail.animate([{ transform: `translateY(${lastNavTop - top}px)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(0.3, 0.8, 0.3, 1)" });
      }
    }
    lastNavTop = top;
    const counts = {};
    const track = (key, el) => {
      if (!el) return;
      counts[key] = el.textContent;
      if (lastNavCounts[key] !== undefined && lastNavCounts[key] !== counts[key]) el.classList.add("is-bumped");
    };
    document.querySelectorAll("#appSidebar .admin-nav-link b").forEach(b => track(`${activeRole}/${b.closest(".admin-nav-link").dataset.go}`, b));
    track(`${activeRole}/bell`, document.querySelector(".bell-count-badge"));
    lastNavCounts = counts;
  }

  // Barra de estado del pedido: se llena desde donde estaba (o entera, al entrar en el suministro)
  let lastOrderBar = null;
  function playOrderBar() {
    const bar = document.querySelector("[data-order-bar]");
    const now = bar ? { id: bar.dataset.orderBar, cur: Number(bar.dataset.orderCur) } : null;
    const prev = lastOrderBar;
    lastOrderBar = now;
    if (!now) return;
    const from = prev && prev.id === now.id ? prev.cur + 1 : 0;
    Array.from(bar.children).slice(from, now.cur + 1).forEach((seg, i) => {
      seg.style.setProperty("--i", i);
      seg.classList.add("is-filling");
    });
  }

  // Hitos: compara el avance con el del render anterior, así vale para cualquier botón que cree o avance algo
  let lastProgress = null;
  function playMilestones() {
    const now = {
      exps: new Set(EXPEDIENTES.map(e => e.id)),
      sums: new Map(SUMINISTROS.map(s => [s.id, { phase: s.faseActual ?? 0, done: s.estado === "finalizado" }]))
    };
    const prev = lastProgress;
    lastProgress = now;
    if (!prev || !window.SofeinAnimaciones) return;
    const scene = (exp, phaseIdx, opts) => {
      const steps = PHASES.map((p, idx) => ({ p, idx })).filter(x => x.p.page === PHASES[phaseIdx].page);
      const hasta = steps.findIndex(x => x.idx === phaseIdx);
      window.SofeinAnimaciones.hito({ estaciones: steps.map(x => phaseNameFor(exp, x.idx)), hasta, desde: hasta - 1, ...opts });
      if (toastUntil > Date.now()) keepToast(5400); // que se pueda leer cuando acabe la escena
    };
    const created = EXPEDIENTES.find(e => !prev.exps.has(e.id));
    if (created) {
      const n = SUMINISTROS.filter(s => s.expId === created.id).length;
      scene(created, created.faseActual ?? 0, {
        titulo: created.origen === "directo" ? "Expediente creado" : activeRole === "admin" ? "Estudio creado" : "Solicitud enviada",
        detalle: `${created.id} · ${n} ${n === 1 ? "suministro" : "suministros"}`,
        desde: -1
      });
      return;
    }
    const moved = SUMINISTROS.filter(s => {
      const p = prev.sums.get(s.id);
      const c = now.sums.get(s.id);
      return p && (c.phase > p.phase || (c.done && !p.done));
    });
    if (!moved.length) return;
    const s = moved[0];
    const exp = EXPEDIENTES.find(e => e.id === s.expId);
    const before = prev.sums.get(s.id);
    const after = now.sums.get(s.id);
    const what = `${s.id} ${s.tipo}${moved.length > 1 ? ` y ${moved.length - 1} más` : ""}`;
    if (after.done && !before.done) scene(exp, PHASES.length - 1, { titulo: "Suministro finalizado", detalle: `${what} · todas las fases completadas`, completo: true });
    else if (PHASES[before.phase].page !== PHASES[after.phase].page) scene(exp, after.phase, { titulo: "Contrato firmado: pasa a expediente", detalle: what, desde: -1 });
    else scene(exp, after.phase, { titulo: `Fase ${PHASES[after.phase].num} · ${phaseNameFor(exp, after.phase)}`, detalle: what });
  }

  /* ---------- Notificaciones Toast ---------- */
  let toastMsg = "";
  let toastUntil = 0;
  let toastTimer = null;
  function keepToast(ms) {
    toastUntil = Date.now() + ms;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => document.getElementById("globalToast")?.classList.remove("is-visible"), ms);
  }
  function showToast(msg) {
    // Se guarda fuera del DOM: casi siempre hay un renderApp() justo después y el aviso debe seguir visible
    toastMsg = msg;
    keepToast(3200);
    const toast = document.getElementById("globalToast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
  }

  /* ---------- Asignación de Eventos Interactivos ---------- */
  function bindEvents() {
    try {
    bindSugerenciasEvents();
    bindContratoEvents(document);
    bindActaEvents(document);
    document.querySelectorAll("[data-proceso-select]").forEach(selEl => selEl.addEventListener("change", () => {
      const exp = getActiveExpediente(selEl.dataset.procesoSelect);
      if (!exp || activeRole !== "admin" || !canChangeProceso(exp)) return;
      exp.proceso = selEl.value;
      addExpedienteCambioLog(exp, { tipo: "Proceso", suministro: "General", titulo: `SOFEIN cambia el proceso a ${procesoLabel(exp)}`, soloAdmin: true });
      showToast(`✓ Proceso: ${procesoLabel(exp)}`);
      renderApp();
    }));
    bindEncuestaEvents();
    const crumbsEl = document.getElementById("adminCrumbs");
    if (crumbsEl) crumbsEl.scrollLeft = crumbsEl.scrollWidth;
    // Popover del Selector de Rol Sutil
    const roleBtn = document.getElementById("roleDropdownBtn");
    const roleMenu = document.getElementById("roleDropdownMenu");
    roleBtn?.addEventListener("click", e => {
      e.stopPropagation();
      // Cerrar menú de notificaciones si estuviera abierto
      document.getElementById("notifDropdownMenu")?.setAttribute("hidden", "");
      document.getElementById("notifDropdownBtn")?.setAttribute("aria-expanded", "false");

      const isHidden = roleMenu.hasAttribute("hidden");
      if (isHidden) {
        roleMenu.removeAttribute("hidden");
        roleBtn.setAttribute("aria-expanded", "true");
      } else {
        roleMenu.setAttribute("hidden", "");
        roleBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Popover de Notificaciones / Avisos Bell
    const notifBtn = document.getElementById("notifDropdownBtn");
    const notifMenu = document.getElementById("notifDropdownMenu");

    function updateTopbarNotifPopoverUI() {
      const menu = document.getElementById("notifDropdownMenu");
      const btn = document.getElementById("notifDropdownBtn");
      if (!menu || !btn) return;
      const rNotices = NOTICES.filter(n => canRoleSeeNotice(n, activeRole));
      const uCount = rNotices.filter(n => !completedNotices.has(n.id)).length;
      btn.className = `topbar-icon-btn notif-bell-btn ${uCount > 0 ? "has-unread" : ""}`;
      btn.title = uCount > 0 ? `${uCount} ${uCount === 1 ? 'aviso pendiente' : 'avisos pendientes'}` : 'Sin avisos pendientes';
      btn.innerHTML = `${icon("bell", 16)}${uCount > 0 ? `<span class="bell-count-badge">${uCount > 9 ? "9+" : uCount}</span>` : ""}`;
      menu.innerHTML = renderTopbarNotifPopoverHTML();
      const sideAvisos = document.querySelector('.admin-nav-link[data-go*="avisos"] b');
      if (sideAvisos) sideAvisos.textContent = uCount;
    }

    notifBtn?.addEventListener("click", e => {
      e.stopPropagation();
      // Cerrar role switcher si estuviera abierto
      document.getElementById("roleDropdownMenu")?.setAttribute("hidden", "");
      document.getElementById("roleDropdownBtn")?.setAttribute("aria-expanded", "false");

      const isHidden = notifMenu.hasAttribute("hidden");
      if (isHidden) {
        notifMenu.removeAttribute("hidden");
        notifBtn.setAttribute("aria-expanded", "true");
      } else {
        notifMenu.setAttribute("hidden", "");
        notifBtn.setAttribute("aria-expanded", "false");
      }
    });

    if (notifMenu) {
      notifMenu.addEventListener("click", e => {
        // 1. Pestañas de filtro
        const filterBtn = e.target.closest("[data-topbar-notif-filter]");
        if (filterBtn) {
          e.stopPropagation();
          topbarNotifFilter = filterBtn.dataset.topbarNotifFilter;
          updateTopbarNotifPopoverUI();
          return;
        }

        // 2. Marcar todos como leídos
        const markAllBtn = e.target.closest("#notifMarkAllReadBtn");
        if (markAllBtn) {
          e.stopPropagation();
          const rNotices = NOTICES.filter(n => canRoleSeeNotice(n, activeRole));
          rNotices.forEach(n => completedNotices.add(n.id));
          showToast("Todos los avisos marcados como leídos");
          updateTopbarNotifPopoverUI();
          if (activeSection === "avisos") {
            renderApp();
          }
          return;
        }

        // 3. Toggle de aviso individual
        const toggleBtn = e.target.closest("[data-topbar-toggle-notice]");
        if (toggleBtn) {
          e.stopPropagation();
          const id = toggleBtn.dataset.topbarToggleNotice;
          if (completedNotices.has(id)) {
            completedNotices.delete(id);
            showToast(`Aviso ${id} reabierto`);
          } else {
            completedNotices.add(id);
            showToast(`Aviso ${id} completado`);
          }
          updateTopbarNotifPopoverUI();
          if (activeSection === "avisos") {
            renderApp();
          }
          return;
        }

        // 4. Marcar al hacer clic en enlace/acción o tarjeta
        const markOnClick = e.target.closest("[data-mark-notif-on-click]");
        if (markOnClick) {
          const id = markOnClick.dataset.markNotifOnClick;
          completedNotices.add(id);
          notifMenu.setAttribute("hidden", "");
          notifBtn?.setAttribute("aria-expanded", "false");
          return;
        }

        // 5. Ver todos los avisos
        const viewAll = e.target.closest(".notif-view-all-link");
        if (viewAll) {
          notifMenu.setAttribute("hidden", "");
          notifBtn?.setAttribute("aria-expanded", "false");
          return;
        }
      });
    }

    document.addEventListener("click", e => {
      if (!e.target.closest("#roleSwitcherWrap")) {
        document.getElementById("roleDropdownMenu")?.setAttribute("hidden", "");
        document.getElementById("roleDropdownBtn")?.setAttribute("aria-expanded", "false");
      }
      if (!e.target.closest("#notifDropdownWrap")) {
        document.getElementById("notifDropdownMenu")?.setAttribute("hidden", "");
        document.getElementById("notifDropdownBtn")?.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        document.getElementById("roleDropdownMenu")?.setAttribute("hidden", "");
        document.getElementById("roleDropdownBtn")?.setAttribute("aria-expanded", "false");
        document.getElementById("notifDropdownMenu")?.setAttribute("hidden", "");
        document.getElementById("notifDropdownBtn")?.setAttribute("aria-expanded", "false");
      }
    });

    // Cambio de Player / Rol con preservación contextual de página equivalente
    function getEquivalentPath(targetRole) {
      if (targetRole === activeRole) {
        return location.hash || `#${targetRole}`;
      }
      // Mantener query params existentes (ej. tab, phase)
      const rawHash = location.hash.replace(/^#\/?/, "");
      const qIdx = rawHash.indexOf("?");
      const querySuffix = qIdx !== -1 ? rawHash.slice(qIdx) : "";

      // 1. Destinatario Final (solo tiene vista de pasaporte de expediente)
      if (targetRole === "destinatario") {
        return activeParam ? `#destinatario/pasaporte/${activeParam}${querySuffix}` : `#destinatario/pasaporte/SFN-2026-H6T4${querySuffix}`;
      }
      if (activeRole === "destinatario") {
        return `#${targetRole}/expedientes/${activeParam || "SFN-2026-H6T4"}${querySuffix}`;
      }

      // 2. Ficha o detalle de expediente
      if ((activeSection === "expedientes" || activeSection === "estudios") && activeParam) {
        const sec = (targetRole === "admin" || targetRole === "cliente") ? activeSection : "expedientes";
        return `#${targetRole}/${sec}/${activeParam}${querySuffix}`;
      }

      // 3. Selector & Matching de ofertas de un expediente
      if (activeSection === "selector" && activeParam) {
        return `#${targetRole}/selector/${activeParam}${querySuffix}`;
      }

      // 4. Creación de nuevo expediente
      if (activeSection === "nuevo" || (activeSection === "expedientes" && activeParam === "nuevo")) {
        return (targetRole === "admin" || targetRole === "cliente") ? `#${targetRole}/nuevo` : `#${targetRole}/expedientes`;
      }

      // 5. Suministros (compartido por admin, cliente y proveedor)
      if (activeSection === "suministros") {
        return (targetRole === "admin" || targetRole === "cliente" || targetRole === "proveedor")
          ? `#${targetRole}/suministros${querySuffix}`
          : `#${targetRole}/expedientes${querySuffix}`;
      }

      // 6. Bandeja de Avisos / Inbox
      if (activeSection === "avisos" || activeSection === "inbox") {
        return `#${targetRole}/avisos${querySuffix}`;
      }

      // 7. Perfil corporativo (cliente y proveedor)
      if (activeSection === "perfil") {
        if (targetRole === "cliente" || targetRole === "proveedor") {
          return `#${targetRole}/perfil${querySuffix}`;
        }
        return `#admin/${SHOW_ADMIN_HUB ? "overview" : "administracion"}${querySuffix}`;
      }

      // 8. Visión global (exclusiva de admin)
      if (activeSection === "overview") {
        if (targetRole === "admin") return `#admin/${SHOW_ADMIN_HUB ? "overview" : "administracion"}${querySuffix}`;
        if (targetRole === "cliente" || targetRole === "proveedor") return `#${targetRole}/perfil${querySuffix}`;
        return `#${targetRole}/expedientes${querySuffix}`;
      }

      // 9. Directorio (exclusivo de admin)
      if (activeSection === "directorio") {
        return targetRole === "admin" ? `#admin/directorio${querySuffix}` : `#${targetRole}/expedientes${querySuffix}`;
      }

      // 10. Cotizaciones (exclusivo de proveedor)
      if (activeSection === "cotizaciones" || activeSection === "contratos") {
        return targetRole === "proveedor" ? `#proveedor/${activeSection}${querySuffix}` : `#${targetRole}/expedientes${querySuffix}`;
      }

      // 11. Preservar sección activa si existe en el menú de navegación del rol de destino
      const targetNav = (PLAYERS[targetRole] && PLAYERS[targetRole].nav) || [];
      if (targetNav.some(n => n.id === activeSection)) {
        return `#${targetRole}/${activeSection}${activeParam ? "/" + activeParam : ""}${querySuffix}`;
      }

      // 12. Listado general de expedientes
      if (activeSection === "expedientes") {
        return `#${targetRole}/expedientes${querySuffix}`;
      }

      // Fallback predeterminado del rol destino
      const defaultNav = (PLAYERS[targetRole] && PLAYERS[targetRole].defaultNav) || "expedientes";
      return `#${targetRole}/${defaultNav}${querySuffix}`;
    }

    document.querySelectorAll("[data-switch-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetRole = btn.dataset.switchRole;
        document.getElementById("roleDropdownMenu")?.setAttribute("hidden", "");
        document.getElementById("roleDropdownBtn")?.setAttribute("aria-expanded", "false");
        location.hash = getEquivalentPath(targetRole);
      });
    });

    // Cambio de tema desde la configuración
    document.querySelectorAll("[data-set-theme]").forEach(btn => {
      btn.addEventListener("click", () => {
        const theme = btn.dataset.setTheme;
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("sofein-theme", theme);
        renderApp();
        showToast(`Modo ${theme === "dark" ? "oscuro (Attio)" : "claro"} activado`);
      });
    });

    // Toggle de Tema (Claro / Oscuro) en Topbar
    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem("sofein-theme", nextTheme);
      renderApp();
      showToast(`Modo ${nextTheme === "dark" ? "oscuro (Attio)" : "claro"} activado`);
    });

    // Menú móvil
    document.getElementById("menuToggleBtn")?.addEventListener("click", () => {
      document.getElementById("app")?.classList.toggle("nav-open");
    });
    document.getElementById("adminScrim")?.addEventListener("click", () => {
      document.getElementById("app")?.classList.remove("nav-open");
    });

    // Cambio de fase en el Constructor de Expedientes
    document.querySelectorAll("[data-select-dossier-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        const newPhase = Number(btn.dataset.selectDossierPhase);
        activeDossierPhase = newPhase;
        const [path, query] = (location.hash || "").split("?");
        if (query && query.includes("phase=")) {
          const q = new URLSearchParams(query);
          q.set("phase", newPhase);
          const newHash = `#${path.replace(/^#\/?/, "")}?${q.toString()}`;
          lastAppliedPhaseHash = newHash;
          location.hash = newHash;
        } else {
          renderApp();
        }
      });
    });

    // Cambio de pestaña dentro del expediente
    document.querySelectorAll("[data-switch-dossier-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const newTab = btn.dataset.switchDossierTab;
        activeDossierTab = newTab;
        const [path, query] = (location.hash || "").split("?");
        if (query) {
          const q = new URLSearchParams(query);
          q.set("tab", newTab);
          const newHash = `#${path.replace(/^#\/?/, "")}?${q.toString()}`;
          lastAppliedTabHash = newHash;
          location.hash = newHash;
        } else {
          renderApp();
        }
      });
    });

    // Drag & Drop simulado en las Ranuras Documentales
    document.querySelectorAll(".slot-dropzone").forEach(dropzone => {
      dropzone.addEventListener("dragover", e => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
      dropzone.addEventListener("drop", e => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        const expId = dropzone.dataset.dropzoneExp;
        const phaseIdx = dropzone.dataset.phase !== undefined ? Number(dropzone.dataset.phase) : activeDossierPhase;
        const slotIdx = Number(dropzone.dataset.slot);
        simulateFileUpload(expId, slotIdx, phaseIdx);
      });
      dropzone.addEventListener("click", () => {
        const expId = dropzone.dataset.dropzoneExp;
        const phaseIdx = dropzone.dataset.phase !== undefined ? Number(dropzone.dataset.phase) : activeDossierPhase;
        const slotIdx = Number(dropzone.dataset.slot);
        simulateFileUpload(expId, slotIdx, phaseIdx);
      });
    });

    // Subir versión subsanada en ranura rechazada (Pantalla 4)
    document.querySelectorAll("[data-reupload-exp]").forEach(btn => {
      btn.addEventListener("click", () => {
        const expId = btn.dataset.reuploadExp;
        const phaseIdx = Number(btn.dataset.phase);
        const slotIdx = Number(btn.dataset.slot);
        simulateFileUpload(expId, slotIdx, phaseIdx, true);
      });
    });

    // Filtros de Alcance y Estado de Gestión Documental (Pantalla 4)
    document.querySelectorAll("[data-doc-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        docScopeMode = btn.dataset.docScope;
        renderApp();
      });
    });

    document.querySelectorAll("[data-doc-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        docStatusFilter = btn.dataset.docFilter;
        renderApp();
      });
    });

    // Alcance en Avisos & Hitos (filtra esta fase o todas, y este suministro o todos)
    document.querySelectorAll("[data-comms-phase-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        commsPhaseScope = btn.dataset.commsPhaseScope;
        renderApp();
      });
    });

    document.querySelectorAll("[data-comms-sum-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        commsSumScope = btn.dataset.commsSumScope;
        renderApp();
      });
    });

    // Recordar estado de bloques colapsables dentro del expediente y en bandeja de expedientes
    document.querySelectorAll("details[data-profile-collapse] summary button, details[data-profile-collapse] summary [data-edit-dir], details[data-profile-collapse] summary [data-open-upload-profile-cert], details[data-profile-collapse] summary [data-go]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
      });
    });

    document.querySelectorAll("details[data-profile-collapse]").forEach(det => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.profileCollapse;
        if (k) profileCollapseState[k] = det.open;
      });
    });

    document.querySelectorAll("details[data-collapse-key]").forEach(det => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.collapseKey;
        if (k) dossierCollapseState[k] = det.open;
      });
    });

    document.querySelectorAll("details[data-exp-collapse]").forEach(det => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.expCollapse;
        if (k) expBandejaCollapseState[k] = det.open;
      });
    });

    // Documentación: Ver / Descargar abren el archivo; Editar y Eliminar (SOFEIN Admin)
    const getDocFromBtn = btn => {
      const exp = getActiveExpediente(btn.dataset.exp);
      const delivMap = getActiveDeliverablesMap(exp);
      const phaseIdx = Number(btn.dataset.phase);
      const slotIdx = Number(btn.dataset.slot);
      return { exp, delivMap, phaseIdx, slotIdx, del: delivMap[phaseIdx] && delivMap[phaseIdx][slotIdx] };
    };
    document.querySelectorAll("[data-view-doc]").forEach(btn => {
      btn.addEventListener("click", () => viewDocFile(getDocFromBtn(btn).del));
    });
    document.querySelectorAll("[data-download-doc]").forEach(btn => {
      btn.addEventListener("click", () => downloadDocFile(getDocFromBtn(btn).del));
    });
    document.querySelectorAll("[data-edit-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        const ref = getDocFromBtn(btn);
        if (ref.del) openEditDocModal(ref);
      });
    });
    // Convencional: SOFEIN reenvía (o deja de reenviar) un documento de una parte a la otra
    document.querySelectorAll("[data-forward-doc]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const exp = getActiveExpediente(btn.dataset.exp);
      const map = getActiveDeliverablesMap(exp);
      const del = map && (map[Number(btn.dataset.phase)] || [])[Number(btn.dataset.slot)];
      if (!del) return;
      del.reenviado = !del.reenviado;
      const to = /cliente/i.test(del.owner) ? "proveedor" : "cliente";
      addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: activeDossierSuministroId || "General", titulo: `SOFEIN ${del.reenviado ? "reenvía" : "deja de reenviar"} «${del.name}» al ${to}`, soloAdmin: true });
      showToast(del.reenviado ? `✓ Documento reenviado al ${to}` : "✓ El documento vuelve a ser solo de SOFEIN y su autor");
      renderApp();
    }));
    document.querySelectorAll("[data-delete-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        const ref = getDocFromBtn(btn);
        if (ref.del) openDeleteDocModal(ref);
      });
    });

    // Adjuntar Documento Adicional Libre (Pantalla 4)
    document.querySelectorAll("[data-open-upload-free-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        openUploadFreeDocModal(btn.dataset.openUploadFreeDoc);
      });
    });

    // Selección de suministro dentro del expediente (filtra fases y documentación)
    document.querySelectorAll("[data-select-exp-suministro]").forEach(card => {
      card.addEventListener("click", e => {
        if (e.target.closest("[data-toggle-suministro-closed]")) return;
        const sumId = card.dataset.selectExpSuministro;
        if (sumId && activeDossierSuministroId !== sumId) {
          activeDossierSuministroId = sumId;
          const selectedSum = SUMINISTROS.find(s => s.id === sumId);
          if (selectedSum) {
            activeDossierPhase = Math.min(selectedSum.faseActual ?? 0, PHASES.length - 1);
          }
          renderApp();
        }
      });
    });

    // Cerrar o Reabrir expediente con confirmación (SOFEIN Admin)
    document.querySelectorAll("[data-toggle-exp-closed]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const expId = btn.dataset.toggleExpClosed;
        openConfirmToggleExpClosedModal(expId);
      });
    });

    // Cerrar o Reabrir suministro individual con confirmación (SOFEIN Admin)
    document.querySelectorAll("[data-toggle-suministro-closed]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const sumId = btn.dataset.toggleSuministroClosed;
        const expId = btn.dataset.expId;
        openConfirmToggleSuministroClosedModal(sumId, expId);
      });
    });

    // Editar nota directamente desde la tabla "Documentación"
    document.querySelectorAll("[data-edit-doc-note]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const expId = btn.dataset.editDocNote;
        const phaseIdx = Number(btn.dataset.phase);
        const slotIdx = Number(btn.dataset.slot);
        openEditDocNoteModal(expId, phaseIdx, slotIdx);
      });
    });

    // Añadir nuevo cambio / anotación en la sección "Registro"
    document.querySelectorAll("[data-open-change-log-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        openAddCambioLogModal(btn.dataset.openChangeLogModal);
      });
    });

    // Subir documento a una ranura requerida existente (abre modal con visibilidad para Admin)
    document.querySelectorAll("[data-upload-slot-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const expId = btn.dataset.uploadSlotDoc;
        const phaseIdx = Number(btn.dataset.phase);
        const slotIdx = Number(btn.dataset.slot);
        openUploadSlotDocModal(expId, phaseIdx, slotIdx);
      });
    });

    // Validar documento (SOFEIN Admin elige quién puede verlo y notas)
    document.querySelectorAll("[data-admin-approve]").forEach(btn => {
      btn.addEventListener("click", () => {
        const expId = btn.dataset.adminApprove;
        const phaseIdx = btn.dataset.phase !== undefined ? Number(btn.dataset.phase) : activeDossierPhase;
        const slot = Number(btn.dataset.slot);
        openValidateDeliverableModal(expId, phaseIdx, slot);
      });
    });
    document.querySelectorAll("[data-admin-reject]").forEach(btn => {
      btn.addEventListener("click", () => {
        const expId = btn.dataset.adminReject;
        const phaseIdx = btn.dataset.phase !== undefined ? Number(btn.dataset.phase) : activeDossierPhase;
        const slot = Number(btn.dataset.slot);
        openRejectDeliverableModal(expId, phaseIdx, slot);
      });
    });

    // Validación de Expediente Pendiente (Admin valida solicitud de Cliente - Apuntes 06)
    document.querySelectorAll("[data-validate-exp]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        openValidateExpedienteModal(btn.dataset.validateExp);
      });
    });

    // Constructor de Expediente: Añadir Fila de Suministro Dinámico
    const mainFechaInput = document.querySelector('#createExpedienteFullForm input[name="fechaObjetivo"]');

    function bindSuministroFileInputs(root = document) {
      root.querySelectorAll(".suministro-item").forEach(row => {
        const fechaInput = row.querySelector(".suministro-fecha-input");
        if (fechaInput && !fechaInput.dataset.bound) {
          fechaInput.dataset.bound = "1";
          fechaInput.addEventListener("input", () => {
            fechaInput.dataset.customDate = "1";
            fechaInput.style.color = "var(--entity-text)";
          });
          fechaInput.addEventListener("change", () => {
            fechaInput.dataset.customDate = "1";
            fechaInput.style.color = "var(--entity-text)";
          });
        }
      });
    }
    bindSuministroFileInputs();
    bindCreateAttachments();
    const createSumsWrap = document.getElementById("suministrosContainer");
    if (createSumsWrap) {
      bindCreateSuministros(createSumsWrap);
      bindCreateNotas(document.getElementById("createExpedienteFullForm"));
      bindServiciosEditor(createSumsWrap.closest("form").querySelector("[data-servicios-editor]"));
      bindServiciosCobra(createSumsWrap.closest("form"));
      syncCreateExpSummary();
    }

    if (mainFechaInput && !mainFechaInput.dataset.syncBound) {
      mainFechaInput.dataset.syncBound = "1";
      const syncInheritedDates = () => {
        const val = mainFechaInput.value;
        document.querySelectorAll("#suministrosContainer .suministro-fecha-input").forEach(inp => {
          if (inp.dataset.customDate !== "1") {
            inp.value = val;
            inp.style.color = "#9ca3af";
          }
        });
      };
      mainFechaInput.addEventListener("input", syncInheritedDates);
      mainFechaInput.addEventListener("change", syncInheritedDates);
    }

    const addSuministroBtn = document.getElementById("addSuministroRowBtn");
    const suministrosWrap = document.getElementById("suministrosContainer");
    if (addSuministroBtn && suministrosWrap) {
      const renumberSuministroRows = () => {
        suministrosWrap.querySelectorAll(".suministro-item-num").forEach((el, i) => { el.textContent = i + 1; });
      };
      const addSuministroRow = () => {
        suministroRowCount++;
        const defaultDate = mainFechaInput ? mainFechaInput.value : getDefaultFechaSolicitada();
        const holder = document.createElement("div");
        holder.innerHTML = renderCreateSuministroRowHTML(suministroRowCount, activeRole === "admin", defaultDate, true);
        const item = holder.firstElementChild;
        suministrosWrap.appendChild(item);
        renumberSuministroRows();
        bindSuministroFileInputs(item);
        bindCreateAttachments(item);
        item.classList.add("is-new-row");
        syncCreateExpSummary();
        item.querySelector("[data-remove-suministro]")?.addEventListener("click", () => {
          item.remove();
          renumberSuministroRows();
          syncCreateExpSummary();
        });
        return item;
      };
      addSuministroBtn.addEventListener("click", addSuministroRow);
      bindCreateFromDoc(document.getElementById("createExpedienteFullForm"), addSuministroRow);
    }

    document.querySelector("[data-edit-servicios]")?.addEventListener("click", e => {
      const exp = EXPEDIENTES.find(x => x.id === e.currentTarget.dataset.editServicios);
      if (exp) openServiciosModal(exp);
    });

    // Constructor de Expediente: Envío del Formulario (Pantalla 1)
    const createForm = document.getElementById("createExpedienteFullForm");
    if (createForm) {
      createForm.addEventListener("submit", e => {
        e.preventDefault();
        if (createForm.dataset.reviewed !== "1") {
          // Un valor nuevo escrito sin pulsar «Añadir» también cuenta
          createForm.querySelectorAll(".create-nuevo:not([hidden])").forEach(box => commitNuevoValor(box.closest(".suministro-item"), box.dataset.nuevo));
          if (!readServiciosEditor(createForm.querySelector("[data-servicios-editor]"))) return;
          openCreateReviewModal(createForm, () => { createForm.dataset.reviewed = "1"; createForm.requestSubmit(); });
          return;
        }
        createForm.dataset.reviewed = "";
        const form = new FormData(e.currentTarget);
        const titulo = (form.get("titulo") || "").trim();
        const cliente = (form.get("cliente") || "Infraestructuras del Norte, S.A.").trim();
        const dest = (form.get("destinatarioFinal") || "").trim();
        const totals = readCreateExpTotals();
        const fechaObj = totals.last; // fecha objetivo del expediente = última entrega
        const presupuesto = totals.budget ? formatEuro(totals.budget) : "En cotización";

        // Recopilar lotes de suministros (cada uno con sus adjuntos)
        const items = document.querySelectorAll("#suministrosContainer .suministro-item");
        const suministrosList = [];
        items.forEach(it => {
          const { tipo: mat, subtipo, detalle } = readRowProducto(it);
          const units = it.querySelector('[name^="suministro_unidades"]')?.value.trim() || "Cantidad según pliego";
          const espec = it.querySelector('[name^="suministro_especificaciones"]')?.value.trim() || "";
          const pres = it.querySelector('[name^="suministro_presupuesto"]')?.value.trim() || "";
          const fechaSum = it.querySelector('[name^="suministro_fecha"]')?.value || "";
          const prvSum = it.querySelector("[data-sum-proveedor]")?.value || "";
          const costeSum = it.querySelector('[name^="suministro_coste"]')?.value.trim() || "";
          suministrosList.push({
            proveedor: prvSum,
            coste: costeSum,
            material: mat,
            subtipo,
            detalle,
            notasInternas: it.querySelector('[name^="suministro_notas"]')?.value.trim() || "",
            unidades: units,
            especificaciones: espec,
            presupuesto: pres,
            fechaObjetivo: fechaSum,
            adjuntos: readCreateAttachments(it.querySelector(".create-attach"))
          });
        });
        const adjuntosGenerales = readCreateAttachments(document.querySelector('#createExpedienteFullForm .create-attach[data-attach-scope="general"]'));

        const primaryMat = suministrosList[0] ? suministrosList[0].material : "Material Ferroviario";
        const unitsSummary = suministrosList.map(s => s.especificaciones ? `${s.unidades} (${s.especificaciones})` : s.unidades).join(" + ");

        const newYear = new Date().getFullYear(); // año de alta del expediente
        const newId = generateExpedienteId(newYear);

        const isRoleAdmin = activeRole === "admin";
        const directo = isRoleAdmin && e.currentTarget.dataset.origen === "directo";
        const firstPhase = directo ? EXP_FIRST_PHASE : (isRoleAdmin ? 1 : 0);
        const todayStr = new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");

        // Adjunto de creación → documento de Fase 1 (Alcance). SOFEIN fija la visibilidad al crear;
        // si lo solicita el cliente, queda visible solo para SOFEIN y el cliente hasta que SOFEIN valide.
        const toCreationDoc = (att, scope) => {
          const ext = (att.fileName.split(".").pop() || "").toUpperCase();
          return {
            docId: `DOC-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            fromCreation: true,
            scope,
            name: att.nombre,
            reqDate: null,
            owner: isRoleAdmin ? "SOFEIN" : "Cliente",
            state: isRoleAdmin ? "complete" : "review",
            format: ext || "Archivo",
            file: att.fileName,
            fileUrl: att.fileUrl,
            date: todayStr,
            visibleTo: att.visibleTo || ["admin", "cliente"],
            notes: "Adjunto de la creación del expediente"
          };
        };
        const generalDocs = adjuntosGenerales.map(a => toCreationDoc(a, "General"));
        const fase2Docs = isRoleAdmin && !directo ? [
          { name: "Preselección de Proveedores Homologados", owner: "SOFEIN", state: "review", format: "PDF", file: null, date: "Listo para lanzar" }
        ] : [];

        const newExpediente = {
          id: newId,
          tituloGenerico: titulo || `Suministro ferroviario — ${dest.split("(")[0].trim()}`,
          numSuministros: suministrosList.length || 1,
          proximaEntregaFecha: totals.first ? formatIsoDateEs(totals.first) : "Sin fecha",
          proximaEntregaDiff: "En plazo",
          proximaEntregaTone: "ontime",
          producto: primaryMat,
          tipoMaterial: "Superestructura Ferroviaria",
          subtipo: suministrosList.length > 1 ? `${suministrosList.length} lotes de suministro coordinados` : primaryMat,
          unidades: unitsSummary,
          cliente: cliente,
          destinatarioFinal: dest,
          solicitante: isRoleAdmin ? null : getClienteSolicitantes()[form.get("solicitante")] || null,
          proceso: isRoleAdmin && form.get("proceso") === "convencional" ? "convencional" : "no_convencional",
          proveedor: directo ? ([...new Set(suministrosList.map(x => x.proveedor))].length === 1 ? suministrosList[0].proveedor : "Varios proveedores") : isRoleAdmin ? "Pendiente de matching y cotización" : "Pendiente de asignación por SOFEIN",
          origen: directo ? "directo" : "estudio",
          presupuestoTotal: presupuesto,
          notas: readCreateNotas(createForm),
          servicios: directo ? readServiciosEditor(createForm.querySelector("[data-servicios-editor]")) || [] : [],
          faseActual: firstPhase, // Estudio: SOFEIN a Proveedores, cliente a Alcance (validación previa). Directo: Gestión del pedido
          plazoPactado: isRoleAdmin ? "45 días" : "Pendiente de cotización",
          plazoRealEstimado: isRoleAdmin ? "45 días" : "Pendiente de validación",
          desviacionDias: isRoleAdmin ? "0 días (En plazo)" : "Pendiente de validación SOFEIN",
          estado: isRoleAdmin ? "review" : "pending_validation",
          incidencias: [],
          deliverables: directo ? { 0: [], 1: [], 2: [], 3: [...generalDocs], 4: [] } : {
            0: [...generalDocs],
            1: fase2Docs.map(d => ({ ...d })),
            2: [], 3: [], 4: []
          }
        };

        EXPEDIENTES.unshift(newExpediente);
        const planDoc = () => ({ name: "Plan de fabricación y programa de ensayos", reqDate: "Hoy", owner: "Proveedor", state: "pending", format: "PDF", file: null, date: "Pendiente", visibleTo: ["admin", "cliente", "proveedor"], notes: "Primer entregable del pedido" });

        const isMultiSum = suministrosList.length > 1;
        const newSums = [];
        const lastNum = maxIdNum(SUMINISTROS);
        suministrosList.forEach((s, i) => {
          const nextIndex = lastNum + 1 + i;
          const numStr = String(nextIndex).padStart(2, "0");
          const effectiveDate = s.fechaObjetivo || fechaObj;
          const sumId = `SUM-${numStr}`;
          const sumDocs = s.adjuntos.map(a => toCreationDoc(a, sumId));
          const newSum = {
            id: sumId,
            num: numStr,
            tipo: s.material,
            subtipo: s.subtipo || "",
            detalle: s.detalle || "",
            notasInternas: s.notasInternas,
            // Subtipo o detalle escrito por el cliente que aún no está en el catálogo: entra al validar SOFEIN
            nuevoEnCatalogo: createNuevos.some(n => n.tipo === s.material && ((n.subtipo && n.subtipo === s.subtipo && !n.detalles.length) || (n.subtipo === s.subtipo && n.detalles.includes(s.detalle)))),
            descripcion: [s.subtipo, s.detalle, s.especificaciones].filter(Boolean).join(" · "),
            unidades: s.unidades,
            unidadesNum: parseCantidad(s.unidades) || 1,
            especificaciones: s.especificaciones,
            presupuesto: s.presupuesto || null,
            adjunto: sumDocs[0] ? sumDocs[0].file : null,
            expId: newId,
            proveedor: directo ? (s.proveedor || "Por determinar") : "Por determinar",
            cliente: cliente,
            destino: dest,
            ano: 2026,
            faseActual: firstPhase,
            faseNombre: `${PHASES[firstPhase].num}. ${PHASES[firstPhase].name}`,
            accionesPendientes: isRoleAdmin ? 1 : 0,
            fechaEntrega: effectiveDate ? new Date(effectiveDate).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }) : "10 nov 2026",
            fechaEntregaIso: effectiveDate || "2026-11-10",
            estado: "activo"
          };
          if (directo) {
            // Contratado fuera de la plataforma: sin contratos ni selector; la documentación empieza en Gestión del pedido
            newSum.expedienteNum = 1;
            newSum.contratos = [];
            newSum.contratoExterno = true;
            if (newExpediente.proceso === "convencional" && parseBudgetNumber(s.coste)) newSum.costeProveedor = formatEuro(parseBudgetNumber(s.coste));
            if (isMultiSum) newSum.deliverables = { 0: [], 1: [], 2: [], 3: [...generalDocs.map(d => ({ ...d, visibleTo: [...d.visibleTo] })), ...sumDocs, planDoc()], 4: [] };
            else newExpediente.deliverables[3].push(...sumDocs, planDoc());
          } else if (isMultiSum) {
            // Con varios suministros, cada uno tiene su propia Documentación: adjuntos generales + los suyos
            newSum.deliverables = {
              0: [...generalDocs.map(d => ({ ...d, visibleTo: [...d.visibleTo] })), ...sumDocs],
              1: fase2Docs.map(d => ({ ...d })),
              2: [], 3: [], 4: []
            };
          } else {
            newExpediente.deliverables[0].push(...sumDocs);
          }
          newSums.push(newSum);
        });
        SUMINISTROS.unshift(...newSums);

        if (directo) {
          if (newExpediente.servicios.length) recalcPresupuestoDirecto(newExpediente);
          addExpedienteCambioLog(newExpediente, {
            tipo: "Alta de expediente", suministro: "General", fase: EXP_FIRST_PHASE,
            titulo: `SOFEIN crea el expediente desde cero para ${cliente} (${procesoLabel(newExpediente)})`,
            detalle: newSums.map(x => `${x.id} ${x.tipo} · ${x.proveedor}`).join(", ")
          });
          setClientConfirmPending(newExpediente, confirmKeyFor("expediente", 1));
          pushAutoNotice({
            exp: newExpediente, roles: ["cliente"], categoria: "Nuevo Expediente",
            titulo: `SOFEIN ha abierto el expediente ${newId} para ti`,
            descripcion: `Revisa el expediente "${newExpediente.tituloGenerico}" y confirma que los datos son correctos.`,
            accion: "Confirmar expediente"
          });
          newSums.filter(x => /iberrail/i.test(x.proveedor)).forEach(x => pushAutoNotice({
            exp: newExpediente, sumId: x.id, roles: ["proveedor"], categoria: "Nuevo pedido",
            titulo: `Nuevo pedido en curso: ${x.id} (${x.tipo})`,
            descripcion: "SOFEIN ha abierto el expediente del pedido. Sube el plan de fabricación y el programa de ensayos.",
            accion: "Ver expediente"
          }));
          showToast(`✓ Expediente ${newId} creado. El cliente ha recibido un aviso para confirmarlo.`);
          location.hash = `#admin/expedientes/${newId}`;
          return;
        }
        addExpedienteCambioLog(newExpediente, {
          tipo: "Alta de expediente", suministro: "General", fase: 0,
          titulo: isRoleAdmin ? `SOFEIN crea el estudio para ${cliente}` : `${cliente} solicita el estudio${newExpediente.solicitante ? ` (${newExpediente.solicitante.nombre})` : ""}`,
          detalle: `${newSums.length} ${newSums.length === 1 ? "suministro" : "suministros"}: ${newSums.map(x => `${x.id} ${x.tipo}`).join(", ")}`
        });
        if (isRoleAdmin) {
          // El cliente recibe el expediente y debe confirmar que está correcto
          setClientConfirmPending(newExpediente, "estudio");
          pushAutoNotice({
            exp: newExpediente,
            roles: ["cliente"],
            categoria: "Nuevo Expediente",
            titulo: `SOFEIN ha creado el estudio ${newId} para ti`,
            descripcion: `Revisa el estudio "${newExpediente.tituloGenerico}" y confirma que los datos son correctos.`,
            accion: "Confirmar estudio"
          });
          showToast(`✓ Estudio ${newId} creado. El cliente ha recibido un aviso para confirmarlo.`);
          location.hash = `#admin/estudios/${newId}`;
        } else {
          pushAutoNotice({
            exp: newExpediente,
            roles: ["admin"],
            categoria: "Validación de Expediente",
            titulo: `Solicitud de nuevo estudio (${newId})`,
            descripcion: `${newExpediente.solicitante ? `${newExpediente.solicitante.nombre}, de ${cliente},` : cliente} ha solicitado el estudio "${newExpediente.tituloGenerico}". Revísalo y valídalo.`,
            accion: "Validar estudio"
          });
          showToast(`✓ Solicitud ${newId} enviada a SOFEIN para validación.`);
          location.hash = `#cliente/estudios/${newId}`;
        }
      });
    }

    // ============================================================
    // PANTALLA 5: REGISTRO DE INCIDENCIAS, MEDIACIÓN Y ADENDAS
    // ============================================================
    // Filtro de estado de incidencias
    document.querySelectorAll("[data-incident-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        incidentStatusFilter = btn.dataset.incidentFilter;
        renderApp();
      });
    });

    // Registro de incidencias y cambios: registrar / editar / eliminar (SOFEIN Admin) y firmar (Cliente o Proveedor)
    document.querySelectorAll("[data-open-reg-modal]").forEach(btn => {
      btn.addEventListener("click", () => openRegistroModal(btn.dataset.openRegModal));
    });
    document.querySelectorAll("[data-reg-edit]").forEach(btn => {
      btn.addEventListener("click", () => openRegistroModal(btn.dataset.expId, btn.dataset.regEdit));
    });
    document.querySelectorAll("[data-reg-delete]").forEach(btn => {
      btn.addEventListener("click", () => openDeleteRegistroModal(btn.dataset.expId, btn.dataset.regDelete));
    });
    document.querySelectorAll("[data-sign-incident-party]").forEach(btn => {
      btn.addEventListener("click", () => openSignIncidentModal(btn.dataset.expId, btn.dataset.incidentId, btn.dataset.signIncidentParty));
    });
    document.querySelectorAll("[data-order-state]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        const exp = getActiveExpediente(btn.dataset.expId);
        const sum = SUMINISTROS.find(x => x.id === btn.dataset.sumId);
        if (!exp || !sum) return;
        const idx = Number(btn.dataset.orderState);
        openOrderStateModal(exp, sum, idx, () => {
          sum.estadoPedido = idx;
          addExpedienteCambioLog(exp, { tipo: "Estado del pedido", suministro: sum.id, titulo: `${sum.id}: estado del pedido «${ORDER_STATES[idx].name}»` });
          pushAutoNotice({ exp, sumId: sum.id, roles: ["cliente", "proveedor"], categoria: "Estado del pedido", tagClass: "complete", titulo: `${sum.id} (${sum.tipo}): ${ORDER_STATES[idx].name}`, descripcion: "SOFEIN ha actualizado el estado del pedido.", accion: "Ver expediente", tab: "deliverables" });
          showToast(`✓ ${sum.id}: estado del pedido «${ORDER_STATES[idx].name}».`);
          renderApp();
        });
      });
    });
    document.querySelectorAll("[data-phase-bar]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDossierPhase = Number(btn.dataset.phaseBar);
        pendingScrollAnchor = "dossierAnchorPhases";
        renderApp();
      });
    });
    document.querySelectorAll("[data-pending-go]").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        const go = a.dataset.pendingGo;
        const anchor = /sumId=|\/selector\//.test(go) ? (/\/selector\//.test(go) ? null : "dossierAnchorSums") : "dossierAnchorTabs";
        pendingScrollAnchor = anchor;
        if (location.hash === go) renderApp(); else location.hash = go;
      });
    });
    document.querySelectorAll("[data-scroll-confirm]").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        document.getElementById("dossierConfirmBottom")?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    document.querySelectorAll("[data-dismiss-accepted-banner]").forEach(btn => {
      btn.addEventListener("click", () => {
        const exp = getActiveExpediente(btn.dataset.dismissAcceptedBanner);
        if (exp) exp.confirmacionAvisoPendienteAdmin = false;
        renderApp();
      });
    });
    // El cliente confirma el expediente que SOFEIN creó para él
    document.querySelectorAll("[data-confirm-exp]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "cliente") return;
        const exp = getActiveExpediente(btn.dataset.confirmExp);
        if (!exp) return;
        // Casilla obligatoria (Ángel Plaza, 4 dic)
        const check = document.getElementById("confirmExpCheck");
        if (check && !check.checked) {
          const err = document.getElementById("confirmExpError");
          if (err) err.hidden = false;
          showToast("Debe revisar toda la información y confirmar que es correcta marcando la casilla.");
          return;
        }
        const key = btn.dataset.confirmKey || "estudio";
        const what = key === "estudio" ? "estudio" : "expediente";
        const code = key === "estudio" ? exp.id : xpCode(exp, parseInt(key.slice(2), 10) || 1);
        getClientConfirm(exp, key);
        exp.confirmaciones[key] = { estado: "confirmado", fecha: todayDocDate() };
        if (key === "estudio") { exp.confirmacionCliente = "confirmado"; exp.confirmacionClienteFecha = todayDocDate(); }
        exp.confirmacionClienteFecha = todayDocDate();
        addExpedienteCambioLog(exp, { tipo: "Confirmación del cliente", suministro: "Expediente", titulo: `${exp.cliente} confirma el ${what} ${code}` });
        // Aviso a SOFEIN (Flor, vídeo 24/11): que al volver a entrar sepa qué ha aceptado el cliente
        pushAutoNotice({
          exp, roles: ["admin"], categoria: "Confirmación del cliente", tagClass: "complete",
          titulo: `El cliente ha aceptado el ${what} ${code}`,
          descripcion: `${exp.cliente} ha revisado y confirmado los datos, suministros y documentos de «${exp.tituloGenerico || exp.id}».`,
          accion: "Ver expediente", tab: "deliverables"
        });
        exp.confirmacionAvisoPendienteAdmin = true;
        showToast(`✓ ${what === "estudio" ? "Estudio" : "Expediente"} ${code} confirmado. SOFEIN recibe el aviso.`);
        renderApp();
      });
    });
    document.querySelectorAll("[data-history-filter]").forEach(ctrl => {
      ctrl.addEventListener("change", () => {
        const kind = ctrl.dataset.historyFilter;
        if (kind === "phase") historyPhaseFilter = ctrl.value;
        else if (kind === "sum") historySumFilter = ctrl.value;
        else if (kind === "notes") historyIncludeNotes = ctrl.checked;
        renderApp();
      });
    });
    document.querySelectorAll("[data-open-exp-notice-modal]").forEach(btn => {
      btn.addEventListener("click", () => openEmitExpNoticeModal(btn.dataset.openExpNoticeModal));
    });
    document.querySelectorAll("[data-reg-view-attach]").forEach(btn => {
      btn.addEventListener("click", () => {
        const exp = getActiveExpediente(btn.dataset.exp);
        const reg = (exp?.incidencias || []).find(r => r.id === btn.dataset.reg);
        const att = reg?.adjuntos?.[Number(btn.dataset.regViewAttach)];
        if (att) viewDocFile({ name: att.name, file: att.file, fileUrl: att.fileUrl });
      });
    });

    // Ver Documento Oficial de Adenda Consolidada
    document.querySelectorAll("[data-view-addendum]").forEach(btn => {
      btn.addEventListener("click", () => {
        const expId = btn.dataset.viewAddendum;
        const incId = btn.dataset.incidentId;
        openConsolidatedAddendumModal(expId, incId);
      });
    });

    // Modal de Alta en Directorio (Clientes y Proveedores)
    document.querySelectorAll("[data-open-add-dir-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        openAddEntityModal();
      });
    });

    // Filtrado interactivo en Visión Global (gráficos y métricas sin recarga total ni saltos)
    function applyOverviewFilter(target) {
      overviewFilter = overviewFilter === target ? null : target;
      const dynamicWrap = document.getElementById("overviewDynamicContent");
      if (!dynamicWrap) {
        renderApp();
        return;
      }

      // 1. Alternar clases activas en tarjetas métricas
      document.querySelectorAll(".admin-metric[data-overview-filter]").forEach(m => {
        m.classList.toggle("is-active-filter", m.dataset.overviewFilter === overviewFilter);
      });

      // 2. Alternar clases activas en barras del histograma (sin recargar el DOM ni re-disparar barGrow)
      document.querySelectorAll(".admin-histogram-bars article[data-overview-filter]").forEach(a => {
        a.classList.toggle("is-active-filter", a.dataset.overviewFilter === overviewFilter);
      });

      // 3. Reemplazar únicamente el bloque inferior dinámico con animación suave en fade
      dynamicWrap.innerHTML = getOverviewFilterHTML(overviewFilter);

      // 4. Vincular el botón de limpiar filtro si se renderizó
      dynamicWrap.querySelectorAll("[data-clear-overview-filter]").forEach(btn => {
        btn.addEventListener("click", () => applyOverviewFilter(null));
      });
    }

    document.querySelectorAll("[data-overview-filter]").forEach(el => {
      el.addEventListener("click", () => {
        applyOverviewFilter(el.dataset.overviewFilter);
      });
    });

    document.querySelectorAll("[data-clear-overview-filter]").forEach(el => {
      el.addEventListener("click", () => {
        applyOverviewFilter(null);
      });
    });

    // Buscador en directo de Expedientes
    const searchInput = document.getElementById("expSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", e => {
        expSearchQuery = e.target.value;
        const pos = e.target.selectionStart || expSearchQuery.length;
        renderApp();
        const newInput = document.getElementById("expSearchInput");
        if (newInput) {
          newInput.focus();
          try { newInput.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    document.getElementById("clearExpSearchBtn")?.addEventListener("click", () => {
      expSearchQuery = "";
      renderApp();
    });

    // Filtros KPI clicables en Expedientes (Activos, Acción pendiente, Completados, Cerrados)
    document.querySelectorAll("[data-exp-kpi]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const kpi = btn.dataset.expKpi;
        expKpiFilter = expKpiFilter === kpi ? "all" : kpi;
        renderApp();
      });
    });

    // Selectores de filtro por datos de la tarjeta de expediente
    document.querySelectorAll("[data-exp-card-filter]").forEach(sel => {
      sel.addEventListener("change", e => {
        const field = sel.dataset.expCardFilter;
        if (field && field in expCardFilters) {
          expCardFilters[field] = e.target.value;
          renderApp();
        }
      });
    });

    // Botón para limpiar todos los filtros de expedientes
    document.querySelectorAll("[data-reset-exp-filters]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        expKpiFilter = "all";
        expSearchQuery = "";
        expCardFilters = {
          fase: "all",
          cliente: "all",
          destino: "all",
          entrega: "all",
          presupuesto: "all"
        };
        renderApp();
      });
    });

    // Selectores de Filtro en Suministros (Cabeceras de tabla TH y selectores legacy)
    document.querySelectorAll("[data-th-filter], [data-suministro-filter]").forEach(sel => {
      sel.addEventListener("change", (e) => {
        e.stopPropagation();
        const key = sel.dataset.thFilter || sel.dataset.suministroFilter;
        if (key && suministrosFilters.hasOwnProperty(key)) {
          suministrosFilters[key] = sel.value;
          renderApp();
        }
      });
      sel.addEventListener("mousedown", (e) => e.stopPropagation());
      sel.addEventListener("click", (e) => e.stopPropagation());
    });

    // Botones de restablecer/limpiar filtros en Suministros
    document.querySelectorAll("[data-reset-suministros-filters]").forEach(btn => {
      btn.addEventListener("click", () => {
        suministrosFilters = {
          suministro: "all",
          tipo: "all",
          descripcion: "all",
          unidades: "all",
          expediente: "all",
          proveedor: "all",
          cliente: "all",
          destino: "all",
          ano: "all",
          fase: "all",
          acciones: "all",
          fechaEntrega: "all"
        };
        suministrosSearchQuery = "";
        renderApp();
      });
    });

    // Toggle Popover Gestor de Columnas
    const btnToggleCols = document.getElementById("btnToggleColsMenu");
    if (btnToggleCols) {
      btnToggleCols.addEventListener("click", (e) => {
        e.stopPropagation();
        isColsMenuOpen = !isColsMenuOpen;
        const popover = document.getElementById("suministrosColsPopover");
        if (popover) {
          popover.hidden = !isColsMenuOpen;
          btnToggleCols.setAttribute("aria-expanded", String(isColsMenuOpen));
        }
      });
    }

    // Ocultar/Mostrar Columnas con Checkbox
    document.querySelectorAll("[data-col-toggle]").forEach(chk => {
      chk.addEventListener("change", () => {
        const colId = chk.dataset.colToggle;
        if (!chk.checked) {
          const visibleCount = suministrosColumnOrder.filter(c => !suministrosHiddenCols.has(c)).length;
          if (visibleCount <= 1) {
            showToast("Al menos una columna debe permanecer visible");
            chk.checked = true;
            return;
          }
          suministrosHiddenCols.add(colId);
        } else {
          suministrosHiddenCols.delete(colId);
        }
        saveSuministrosColPrefs();
        renderApp();
      });
    });

    // Reordenar Columnas con Botones Arriba/Abajo
    document.querySelectorAll("[data-col-move]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dir = btn.dataset.colMove;
        const colId = btn.dataset.colId;
        const idx = suministrosColumnOrder.indexOf(colId);
        if (idx === -1) return;

        if (dir === "up" && idx > 0) {
          const temp = suministrosColumnOrder[idx - 1];
          suministrosColumnOrder[idx - 1] = colId;
          suministrosColumnOrder[idx] = temp;
          saveSuministrosColPrefs();
          renderApp();
        } else if (dir === "down" && idx < suministrosColumnOrder.length - 1) {
          const temp = suministrosColumnOrder[idx + 1];
          suministrosColumnOrder[idx + 1] = colId;
          suministrosColumnOrder[idx] = temp;
          saveSuministrosColPrefs();
          renderApp();
        }
      });
    });

    // Botón hover de ocultar columna directa desde cabecera TH
    document.querySelectorAll("[data-hide-col]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        const colId = btn.dataset.hideCol;
        const colDef = ALL_SUMINISTROS_COL_DEFS[colId] || { label: colId };
        const visibleCount = suministrosColumnOrder.filter(c => !suministrosHiddenCols.has(c)).length;
        if (visibleCount <= 1) {
          showToast("Al menos una columna debe permanecer visible");
          return;
        }
        suministrosHiddenCols.add(colId);
        saveSuministrosColPrefs();
        showToast(`Columna "${colDef.label}" ocultada. Puedes reactivarla desde "Columnas".`);
        renderApp();
      });
    });

    // Restablecer Columnas a Valores por Defecto (respetando las 4 ocultas para evitar scroll)
    const btnResetCols = document.getElementById("btnResetColsConfig");
    if (btnResetCols) {
      btnResetCols.addEventListener("click", (e) => {
        e.stopPropagation();
        suministrosColumnOrder = [...DEFAULT_SUMINISTROS_COL_ORDER];
        suministrosHiddenCols = new Set(DEFAULT_SUMINISTROS_HIDDEN_COLS);
        saveSuministrosColPrefs();
        showToast("Columnas restablecidas al orden y visibilidad por defecto");
        renderApp();
      });
    }

    // Exportar suministros visibles a Excel (CSV ; con BOM UTF-8)
    document.getElementById("btnExportSuministrosExcel")?.addEventListener("click", (e) => {
      e.stopPropagation();
      exportSuministrosCSV();
    });

    // Mantener estado del bloque colapsado de suministros finalizados
    const closedBlock = document.getElementById("suministrosClosedBlock");
    if (closedBlock) {
      closedBlock.addEventListener("toggle", () => {
        isClosedTableOpen = closedBlock.open;
      });
    }

    // Drag and Drop & Ordenación en Cabeceras de Suministros
    let draggedColId = null;
    let isDraggingColumn = false;

    document.querySelectorAll(".suministros-th[draggable]").forEach(th => {
      th.addEventListener("dragstart", (e) => {
        if (
          e.target.closest(".suministros-th-filter-wrap") ||
          e.target.closest(".suministros-th-filter-select") ||
          e.target.closest("[data-th-filter]") ||
          e.target.closest("[data-hide-col]") ||
          e.target.closest("select") ||
          e.target.closest("button")
        ) {
          e.preventDefault();
          return;
        }

        draggedColId = th.dataset.colId;
        isDraggingColumn = true;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", draggedColId);
        th.classList.add("is-dragging");
      });

      th.addEventListener("dragend", () => {
        th.classList.remove("is-dragging");
        document.querySelectorAll(".suministros-th").forEach(t => t.classList.remove("drag-over-left", "drag-over-right"));
        setTimeout(() => { isDraggingColumn = false; }, 80);
      });

      th.addEventListener("dragover", (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        const targetId = th.dataset.colId;
        if (!draggedColId || targetId === draggedColId) return;

        const rect = th.getBoundingClientRect();
        const isLeft = e.clientX < rect.left + rect.width / 2;
        if (isLeft) {
          th.classList.add("drag-over-left");
          th.classList.remove("drag-over-right");
        } else {
          th.classList.add("drag-over-right");
          th.classList.remove("drag-over-left");
        }
      });

      th.addEventListener("dragleave", () => {
        th.classList.remove("drag-over-left", "drag-over-right");
      });

      th.addEventListener("drop", (e) => {
        e.preventDefault();
        th.classList.remove("drag-over-left", "drag-over-right");
        const targetId = th.dataset.colId;
        if (!draggedColId || !targetId || draggedColId === targetId) return;

        const rect = th.getBoundingClientRect();
        const isInsertAfter = e.clientX >= rect.left + rect.width / 2;

        const fromIdx = suministrosColumnOrder.indexOf(draggedColId);
        if (fromIdx === -1) return;
        suministrosColumnOrder.splice(fromIdx, 1);

        let toIdx = suministrosColumnOrder.indexOf(targetId);
        if (toIdx === -1) toIdx = suministrosColumnOrder.length;
        if (isInsertAfter) toIdx += 1;

        suministrosColumnOrder.splice(toIdx, 0, draggedColId);
        saveSuministrosColPrefs();
        renderApp();
      });

      // Clic para ordenar columna (solo si no se estaba arrastrando ni pulsando controles)
      th.addEventListener("click", (e) => {
        if (isDraggingColumn) return;
        if (
          e.target.closest(".suministros-th-drag-grip") ||
          e.target.closest("[data-hide-col]") ||
          e.target.closest(".suministros-th-filter-wrap") ||
          e.target.closest(".suministros-th-filter-select") ||
          e.target.closest("[data-th-filter]") ||
          e.target.closest("select") ||
          e.target.closest("button")
        ) {
          return;
        }

        const col = th.dataset.colId;
        if (!col) return;

        if (suministrosSortCol === col) {
          suministrosSortDir = suministrosSortDir === "asc" ? "desc" : "asc";
        } else {
          suministrosSortCol = col;
          suministrosSortDir = "asc";
        }
        renderApp();
      });
    });

    // Cerrar menú de columnas al hacer clic fuera
    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("suministrosColsWrap");
      const popover = document.getElementById("suministrosColsPopover");
      if (wrap && popover && !popover.hidden) {
        if (!wrap.contains(e.target)) {
          isColsMenuOpen = false;
          popover.hidden = true;
          document.getElementById("btnToggleColsMenu")?.setAttribute("aria-expanded", "false");
        }
      }
    });

    // Buscador en directo de Suministros
    const sumSearchInput = document.getElementById("suministrosSearchInput");
    if (sumSearchInput) {
      sumSearchInput.addEventListener("input", e => {
        suministrosSearchQuery = e.target.value;
        renderApp();
        const inputNow = document.getElementById("suministrosSearchInput");
        if (inputNow) {
          inputNow.focus();
          const len = inputNow.value.length;
          inputNow.setSelectionRange(len, len);
        }
      });
    }

    const clearSumSearchBtn = document.getElementById("clearSuministrosSearchBtn");
    if (clearSumSearchBtn) {
      clearSumSearchBtn.addEventListener("click", () => {
        suministrosSearchQuery = "";
        renderApp();
      });
    }

    // Agrupación en Avisos
    document.querySelectorAll("[data-group-avisos]").forEach(btn => {
      btn.addEventListener("click", () => {
        avisosGroup = btn.dataset.groupAvisos;
        renderApp();
      });
    });

    // Ordenación por columnas en Avisos
    document.querySelectorAll("[data-sort-aviso]").forEach(th => {
      th.addEventListener("click", () => {
        const col = th.dataset.sortAviso;
        if (avisosSortCol === col) {
          avisosSortDir = avisosSortDir === "asc" ? "desc" : "asc";
        } else {
          avisosSortCol = col;
          avisosSortDir = col === "fecha" ? "desc" : "asc";
        }
        renderApp();
      });
    });

    // Completar y Reabrir Avisos
    document.querySelectorAll("[data-complete-notice], [data-dismiss-notice]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.completeNotice || btn.dataset.dismissNotice;
        completedNotices.add(id);
        showToast(`Aviso ${id} completado`);
        renderApp();
      });
    });

    document.querySelectorAll("[data-restore-notice]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.restoreNotice;
        completedNotices.delete(id);
        showToast(`Aviso ${id} reabierto`);
        renderApp();
      });
    });

    // Modo Tabla / Mosaico en Directorio de Clientes y Proveedores
    document.querySelectorAll("[data-dir-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        directorioViewMode = btn.dataset.dirMode;
        renderApp();
      });
    });

    // Exportar listado de Directorio visible a Excel (CSV con BOM UTF-8)
    document.getElementById("btnExportDirectorioExcel")?.addEventListener("click", (e) => {
      e.stopPropagation();
      exportDirectorioCSV();
    });

    // Filtros de Tipo en Directorio (Todos, Proveedores, Clientes)
    document.querySelectorAll("[data-dir-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        directorioTypeFilter = btn.dataset.dirType;
        renderApp();
      });
    });

    // Menú Popover de Columnas en Directorio
    const btnToggleDirCols = document.getElementById("btnToggleDirColsMenu");
    if (btnToggleDirCols) {
      btnToggleDirCols.addEventListener("click", (e) => {
        e.stopPropagation();
        isDirColsMenuOpen = !isDirColsMenuOpen;
        const popover = document.getElementById("directorioColsPopover");
        if (popover) {
          popover.hidden = !isDirColsMenuOpen;
          btnToggleDirCols.setAttribute("aria-expanded", String(isDirColsMenuOpen));
        }
      });
    }

    // Cerrar menú de columnas de Directorio al hacer clic fuera
    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("directorioColsWrap");
      const popover = document.getElementById("directorioColsPopover");
      if (wrap && popover && !popover.hidden) {
        if (!wrap.contains(e.target)) {
          isDirColsMenuOpen = false;
          popover.hidden = true;
          document.getElementById("btnToggleDirColsMenu")?.setAttribute("aria-expanded", "false");
        }
      }
    });

    // Selector Proveedor / Cliente dentro del Popover de Columnas en modo 'Todos'
    document.querySelectorAll("[data-dir-pop-entity]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        directorioPopoverEntity = btn.dataset.dirPopEntity;
        renderApp();
      });
    });

    // Ocultar/Mostrar Columnas de Directorio con Checkbox
    document.querySelectorAll("[data-dir-col-toggle]").forEach(chk => {
      chk.addEventListener("change", () => {
        const colId = chk.dataset.dirColToggle;
        const popEntity = chk.dataset.popoverEntity;
        const isCli = popEntity ? popEntity === "cliente" : (directorioTypeFilter === "clientes");
        const activeOrder = isCli ? dirCliColOrder : dirPrvColOrder;
        const activeHidden = isCli ? dirCliHiddenCols : dirPrvHiddenCols;

        if (!chk.checked) {
          const visibleCount = activeOrder.filter(c => !activeHidden.has(c)).length;
          if (visibleCount <= 1) {
            showToast("Al menos una columna debe permanecer visible");
            chk.checked = true;
            return;
          }
          activeHidden.add(colId);
        } else {
          activeHidden.delete(colId);
        }
        saveDirColPrefs();
        renderApp();
      });
    });

    // Reordenar Columnas de Directorio con Flechas
    document.querySelectorAll("[data-dir-col-move]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dir = btn.dataset.dirColMove;
        const colId = btn.dataset.colId;
        const popEntity = btn.dataset.popoverEntity;
        const isCli = popEntity ? popEntity === "cliente" : (directorioTypeFilter === "clientes");
        const activeOrder = isCli ? dirCliColOrder : dirPrvColOrder;
        const idx = activeOrder.indexOf(colId);
        if (idx === -1) return;

        if (dir === "up" && idx > 0) {
          const temp = activeOrder[idx - 1];
          activeOrder[idx - 1] = colId;
          activeOrder[idx] = temp;
          saveDirColPrefs();
          renderApp();
        } else if (dir === "down" && idx < activeOrder.length - 1) {
          const temp = activeOrder[idx + 1];
          activeOrder[idx + 1] = colId;
          activeOrder[idx] = temp;
          saveDirColPrefs();
          renderApp();
        }
      });
    });

    // Ocultar columna directa desde cabecera (botón hover ojo tachado)
    document.querySelectorAll("[data-hide-dir-col]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        const colId = btn.dataset.hideDirCol;
        const entity = btn.dataset.dirEntity;
        const isCli = entity === "cliente";
        const activeOrder = isCli ? dirCliColOrder : dirPrvColOrder;
        const activeHidden = isCli ? dirCliHiddenCols : dirPrvHiddenCols;
        const colDef = (isCli ? ALL_DIR_CLI_COL_DEFS : ALL_DIR_PRV_COL_DEFS)[colId] || { label: colId };

        const visibleCount = activeOrder.filter(c => !activeHidden.has(c)).length;
        if (visibleCount <= 1) {
          showToast("Al menos una columna debe permanecer visible");
          return;
        }
        activeHidden.add(colId);
        saveDirColPrefs();
        showToast(`Columna "${colDef.label}" ocultada. Puedes reactivarla desde "Columnas".`);
        renderApp();
      });
    });

    // Restablecer Columnas de Directorio por Defecto
    const btnResetDirCols = document.getElementById("btnResetDirColsConfig");
    if (btnResetDirCols) {
      btnResetDirCols.addEventListener("click", (e) => {
        e.stopPropagation();
        dirPrvColOrder = [...DEFAULT_DIR_PRV_COL_ORDER];
        dirPrvHiddenCols.clear();
        dirCliColOrder = [...DEFAULT_DIR_CLI_COL_ORDER];
        dirCliHiddenCols.clear();
        saveDirColPrefs();
        showToast("Columnas de directorio restablecidas al orden y visibilidad por defecto");
        renderApp();
      });
    }

    // Drag and Drop & Ordenación en Cabeceras de Directorio
    let draggedDirColId = null;
    let draggedDirEntity = null;
    let isDraggingDirColumn = false;

    document.querySelectorAll(".b2b-dir-table th.is-sortable[draggable]").forEach(th => {
      th.addEventListener("dragstart", (e) => {
        draggedDirColId = th.dataset.dirColId;
        draggedDirEntity = th.dataset.dirEntity;
        isDraggingDirColumn = true;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", draggedDirColId);
        th.classList.add("is-dragging");
      });

      th.addEventListener("dragend", () => {
        th.classList.remove("is-dragging");
        document.querySelectorAll(".b2b-dir-table th").forEach(t => t.classList.remove("drag-over-left", "drag-over-right"));
        setTimeout(() => { isDraggingDirColumn = false; }, 80);
      });

      th.addEventListener("dragover", (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        const targetId = th.dataset.dirColId;
        const targetEntity = th.dataset.dirEntity;
        if (!draggedDirColId || targetId === draggedDirColId || targetEntity !== draggedDirEntity) return;

        const rect = th.getBoundingClientRect();
        const isLeft = e.clientX < rect.left + rect.width / 2;
        if (isLeft) {
          th.classList.add("drag-over-left");
          th.classList.remove("drag-over-right");
        } else {
          th.classList.add("drag-over-right");
          th.classList.remove("drag-over-left");
        }
      });

      th.addEventListener("dragleave", () => {
        th.classList.remove("drag-over-left", "drag-over-right");
      });

      th.addEventListener("drop", (e) => {
        e.preventDefault();
        th.classList.remove("drag-over-left", "drag-over-right");
        const targetId = th.dataset.dirColId;
        const targetEntity = th.dataset.dirEntity;
        if (!draggedDirColId || !targetId || draggedDirColId === targetId || targetEntity !== draggedDirEntity) return;

        const isCli = targetEntity === "cliente";
        const activeOrder = isCli ? dirCliColOrder : dirPrvColOrder;

        const rect = th.getBoundingClientRect();
        const isInsertAfter = e.clientX >= rect.left + rect.width / 2;

        const fromIdx = activeOrder.indexOf(draggedDirColId);
        if (fromIdx === -1) return;
        activeOrder.splice(fromIdx, 1);

        let toIdx = activeOrder.indexOf(targetId);
        if (toIdx === -1) toIdx = activeOrder.length;
        if (isInsertAfter) toIdx += 1;

        activeOrder.splice(toIdx, 0, draggedDirColId);
        saveDirColPrefs();
        renderApp();
      });

      // Clic para ordenar columna (solo si no se estaba arrastrando)
      th.addEventListener("click", (e) => {
        if (isDraggingDirColumn) return;
        if (e.target.closest(".dir-th-drag-grip") || e.target.closest("[data-hide-dir-col]")) return;

        if (th.dataset.sortDirPrv) {
          const col = th.dataset.sortDirPrv;
          if (directorioPrvSortCol === col) {
            directorioPrvSortDir = directorioPrvSortDir === "asc" ? "desc" : "asc";
          } else {
            directorioPrvSortCol = col;
            directorioPrvSortDir = "asc";
          }
          renderApp();
        } else if (th.dataset.sortDirCli) {
          const col = th.dataset.sortDirCli;
          if (directorioCliSortCol === col) {
            directorioCliSortDir = directorioCliSortDir === "asc" ? "desc" : "asc";
          } else {
            directorioCliSortCol = col;
            directorioCliSortDir = "asc";
          }
          renderApp();
        }
      });
    });

    // Buscador en directo de Directorio (manteniendo el foco y posición del cursor)
    const dirSearchInput = document.getElementById("directorioSearchInput");
    if (dirSearchInput) {
      dirSearchInput.addEventListener("input", e => {
        directorioSearchQuery = e.target.value;
        const pos = e.target.selectionStart || directorioSearchQuery.length;
        renderApp();
        const newInput = document.getElementById("directorioSearchInput");
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(pos, pos);
        }
      });
    }

    const clearDirSearchBtn = document.getElementById("clearDirectorioSearchBtn");
    if (clearDirSearchBtn) {
      clearDirSearchBtn.addEventListener("click", () => {
        directorioSearchQuery = "";
        renderApp();
      });
    }

    // Botones de Editar en Directorio
    document.querySelectorAll("[data-edit-dir]").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.editDir;
        const id = btn.dataset.id;
        const entity = type === "proveedor" 
          ? DIRECTORIO_PROVEEDORES.find(p => p.id === id)
          : DIRECTORIO_CLIENTES.find(c => c.id === id);
        if (entity) {
          openAddOrEditEntityModal(entity, type);
        }
      });
    });

    /* ---------- Eventos del Selector de Proveedores (por suministro) ---------- */
    const selCtx = el => {
      const exp = getActiveExpediente(el.dataset.expId);
      const sum = SUMINISTROS.find(s => s.id === el.dataset.sumId) || null;
      return { exp, sum, matching: ensureSuministroMatching(exp, sum), ruta: `selector/${exp.id}${sum ? `?sum=${sum.id}` : ""}`, sumRef: sum ? sum.id : "General", sumLabel: sum ? `${sum.id} (${sum.tipo})` : exp.id };
    };
    // En el proceso convencional la selección es interna de SOFEIN: el registro solo lo ve SOFEIN
    const selLog = (c, titulo, detalle = "") => addExpedienteCambioLog(c.exp, { tipo: "Selección de proveedores", suministro: c.sumRef, fase: 1, titulo, detalle, soloAdmin: isConvencional(c.exp) });

    // Navegación entre pasos (solo consulta; el estado avanza con los botones de cada paso)
    document.querySelectorAll("[data-switch-selector-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole === "cliente" && btn.dataset.switchSelectorStep === "preseleccion") return;
        selectorViewStep = btn.dataset.switchSelectorStep;
        renderApp();
      });
    });

    // 1. Búsqueda: SOFEIN marca los proveedores a incluir
    document.querySelectorAll("[data-preselect-prv]").forEach(chk => {
      chk.addEventListener("change", e => {
        const c = selCtx(chk);
        const set = new Set(c.matching.proveedoresPreseleccionadosPorAdmin);
        e.target.checked ? set.add(chk.dataset.preselectPrv) : set.delete(chk.dataset.preselectPrv);
        c.matching.proveedoresPreseleccionadosPorAdmin = Array.from(set);
        renderApp();
      });
    });

    document.getElementById("approvePreselectionBtn")?.addEventListener("click", e => {
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.proveedoresPreseleccionadosPorAdmin.length) {
        showToast("⚠️ Incluye al menos un proveedor");
        return;
      }
      m.faseSelector = "seleccion_cliente";
      selectorViewStep = null;
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"],
        categoria: "Selección de Proveedores",
        titulo: `SOFEIN te propone ${m.proveedoresPreseleccionadosPorAdmin.length} proveedores para ${c.sumLabel}`,
        descripcion: "Preselecciona a qué proveedores quieres pedir cotización.",
        accion: "Preseleccionar proveedores", ruta: c.ruta
      });
      selLog(c, `SOFEIN valida la búsqueda: ${m.proveedoresPreseleccionadosPorAdmin.length} proveedores para ${c.sumLabel}`);
      showToast("✓ Búsqueda validada. El cliente ha recibido aviso para preseleccionar.");
      renderApp();
    });

    // ---------- Proceso convencional (selector simplificado) ----------
    // 1. SOFEIN pide cotización directamente a los proveedores marcados (el cliente no preselecciona)
    document.getElementById("convRequestQuotesBtn")?.addEventListener("click", e => {
      if (activeRole !== "admin") return;
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.proveedoresPreseleccionadosPorAdmin.length) { showToast("⚠️ Marca al menos un proveedor"); return; }
      m.proveedoresSeleccionadosPorCliente = m.proveedoresPreseleccionadosPorAdmin.slice();
      m.proveedoresSeleccionadosPorCliente.forEach(pId => {
        if (!m.cotizaciones[pId]) {
          const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === pId);
          if (prv) m.cotizaciones[pId] = emptyQuote(prv);
        }
      });
      m.seleccionClienteEnviada = true;
      m.faseSelector = "peticion_cotizaciones";
      selectorViewStep = null;
      if (m.proveedoresSeleccionadosPorCliente.includes(SELECTOR_MY_PROVIDER_ID)) {
        pushAutoNotice({
          exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"],
          categoria: "Cotización",
          titulo: `SOFEIN te pide cotización para ${c.sumLabel}`,
          descripcion: c.sum ? `${cantidadTexto(c.sum.unidades, c.sum.tipo)} · entrega objetivo ${c.sum.fechaEntrega}` : "",
          accion: "Presentar oferta", ruta: c.ruta
        });
      }
      selLog(c, `SOFEIN pide oferta a ${m.proveedoresSeleccionadosPorCliente.length} proveedores (${c.sumLabel})`);
      showToast(`✓ Cotizaciones pedidas a ${m.proveedoresSeleccionadosPorCliente.length} proveedores.`);
      renderApp();
    });

    // Añadir proveedores a una petición ya enviada
    document.getElementById("addProvidersBtn")?.addEventListener("click", e => {
      if (activeRole !== "admin") return;
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!canGestionarOfertas(m)) return;
      const nuevos = Array.from(document.querySelectorAll("[data-add-prv]:checked")).map(i => DIRECTORIO_PROVEEDORES.find(p => p.id === i.value)).filter(Boolean);
      if (!nuevos.length) { showToast("⚠️ Marca al menos un proveedor"); return; }
      nuevos.forEach(prv => {
        if (!m.proveedoresPreseleccionadosPorAdmin.includes(prv.id)) m.proveedoresPreseleccionadosPorAdmin.push(prv.id);
        m.proveedoresSeleccionadosPorCliente = [...new Set([...m.proveedoresSeleccionadosPorCliente, prv.id])];
        if (!m.cotizaciones[prv.id]) m.cotizaciones[prv.id] = emptyQuote(prv);
      });
      if (nuevos.some(p => p.id === SELECTOR_MY_PROVIDER_ID)) pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"], categoria: "Cotización",
        titulo: `SOFEIN te pide cotización para ${c.sumLabel}`,
        descripcion: c.sum ? `${cantidadTexto(c.sum.unidades, c.sum.tipo)} · entrega objetivo ${c.sum.fechaEntrega}` : "",
        accion: "Presentar oferta", ruta: c.ruta
      });
      selLog(c, `SOFEIN pide oferta también a ${nuevos.map(p => p.nombre).join(", ")} (${c.sumLabel})`);
      selectorViewStep = "peticion_cotizaciones";
      showToast(`✓ Cotización pedida a ${nuevos.length === 1 ? nuevos[0].nombre : `${nuevos.length} proveedores más`}.`);
      renderApp();
    });

    // 2. Oferta de SOFEIN: lo escrito se guarda en el borrador y los totales se calculan en vivo
    const convForm = document.getElementById("convOfferForm");
    if (convForm && activeRole === "admin") {
      const exp = getActiveExpediente(convForm.dataset.expId);
      const draft = getOfertaDraft(exp);
      const num = v => { const n = parseFloat(v); return n > 0 ? Math.round(n * 100) / 100 : 0; };
      const refresh = () => {
        let coste = 0;
        convForm.querySelectorAll("[data-conv-line]").forEach(line => {
          const id = line.dataset.convLine;
          const pick = line.querySelector("[data-conv-pick]:checked");
          const c = Number(pick?.dataset.coste) || 0;
          const precio = num(draft.precios[id]);
          coste += c;
          const hint = line.querySelector("[data-conv-hint]");
          if (!hint) return;
          hint.textContent = precio ? `${formatEuroUnit(precio / (Number(line.dataset.units) || 1))} por unidad${precio < c ? ` · por debajo del coste (${formatEuro(c)})` : ""}` : `Coste del proveedor: ${formatEuro(c)}`;
          hint.classList.toggle("is-warning-text", precio > 0 && precio < c);
        });
        const lineIds = Array.from(convForm.querySelectorAll("[data-conv-line]")).map(l => l.dataset.convLine);
        const total = sumaPrecios([...lineIds.map(id => ({ precio: num(draft.precios[id]) })), ...draft.servicios.map(x => ({ precio: num(x.precio) }))]);
        const out = document.getElementById("convTotalPreview");
        const costeOut = document.getElementById("convCostePreview");
        if (out) out.textContent = total ? formatEuro(total) : "—";
        if (costeOut) costeOut.textContent = `Coste de los suministros: ${formatEuro(coste)}`;
      };
      convForm.querySelectorAll("[data-conv-pick]").forEach(r => r.addEventListener("change", () => { draft.picks[r.dataset.convPick] = r.value; refresh(); }));
      convForm.querySelectorAll("[data-conv-price]").forEach(i => i.addEventListener("input", () => { draft.precios[i.dataset.convPrice] = i.value; refresh(); }));
      convForm.querySelectorAll("[data-conv-serv-name]").forEach(i => i.addEventListener("input", () => { draft.servicios[i.dataset.convServName].nombre = i.value; }));
      convForm.querySelectorAll("[data-conv-serv-price]").forEach(i => i.addEventListener("input", () => { draft.servicios[i.dataset.convServPrice].precio = i.value; refresh(); }));
      convForm.querySelectorAll("[data-conv-serv-del]").forEach(b => b.addEventListener("click", () => { draft.servicios.splice(Number(b.dataset.convServDel), 1); renderApp(); }));
      convForm.querySelectorAll("[data-conv-serv-add]").forEach(b => b.addEventListener("click", () => {
        const nombre = b.dataset.convServAdd;
        draft.servicios.push({ nombre, precio: "" });
        renderApp();
        document.querySelector(`[data-conv-serv-${nombre ? "price" : "name"}="${draft.servicios.length - 1}"]`)?.focus();
      }));
      refresh();

      document.getElementById("sendOfertaClienteBtn")?.addEventListener("click", () => {
        const items = getConvOfferSums(exp).map(sum => ({ sum, q: getOfertaPick(draft, sum, getQuotesValidadas(ensureSuministroMatching(exp, sum))), precio: num(draft.precios[sum.id]) }));
        const sinPrecio = items.find(x => !x.precio);
        if (!items.length || items.some(x => !x.q)) { showToast("⚠️ Falta validar alguna cotización"); return; }
        if (sinPrecio) { showToast(`⚠️ Escribe el precio al cliente de ${sinPrecio.sum.id}`); convForm.querySelector(`[data-conv-price="${sinPrecio.sum.id}"]`)?.focus(); return; }
        const servicios = draft.servicios.map(x => ({ nombre: String(x.nombre || "").trim(), precio: num(x.precio) })).filter(x => x.nombre || x.precio);
        if (servicios.some(x => !x.nombre || !x.precio)) { showToast("⚠️ Cada servicio necesita nombre y precio"); return; }
        const prev = exp.ofertaSofein ? exp.ofertaSofein.versiones : [];
        const ver = buildOfertaVersion(items, servicios, prev.length + 1, todayDocDate());
        exp.ofertaSofein = { versiones: [...prev, ver] };
        delete exp.ofertaBorrador;
        syncConvOferta(exp);
        items.forEach(({ sum }) => { const m = sum.matching; m.faseSelector = "oferta_cliente"; m.adjudicacionConfirmadaCliente = false; });
        selectorViewStep = null;
        const n = items.length;
        const ruta = `selector/${exp.id}?sum=${items[0].sum.id}`;
        pushAutoNotice({
          exp, roles: ["cliente"], categoria: "Cotización",
          titulo: ver.v > 1 ? `SOFEIN te envía una nueva versión de la oferta (${exp.id})` : `SOFEIN te envía su oferta (${exp.id})`,
          descripcion: `${formatEuro(ver.total)} por ${n === 1 ? "1 suministro" : `${n} suministros`}${servicios.length ? " y servicios" : ""}. Acéptala o pide cambios.`,
          accion: "Ver oferta", ruta
        });
        addExpedienteCambioLog(exp, { tipo: "Oferta", suministro: "General", fase: 1, titulo: `Detalle interno de la oferta v${ver.v}`, detalle: ver.lineas.map(l => `${l.sumId}: ${l.proveedorNombre}, coste ${formatEuro(l.coste)}, precio ${formatEuro(l.precio)}`).join(" · "), soloAdmin: true });
        addExpedienteCambioLog(exp, { tipo: "Oferta", suministro: "General", fase: 1, titulo: `SOFEIN envía la oferta v${ver.v} al cliente`, detalle: formatEuro(ver.total) });
        showToast(`✓ Oferta v${ver.v} enviada al cliente (${formatEuro(ver.total)}).`);
        renderApp();
      });
    }

    // 3. El cliente acepta la oferta de SOFEIN o pide cambios (vale para todo el estudio)
    const responderOferta = (el, estado) => {
      if (activeRole !== "cliente") return null;
      const c = selCtx(el);
      const of = getConvOferta(c.exp);
      if (!of || of.estado !== "enviada") return null;
      const txt = (document.getElementById("convOfferComment")?.value || "").trim();
      if (estado === "cambios" && !txt) { showToast("⚠️ Escribe qué quieres cambiar"); document.getElementById("convOfferComment")?.focus(); return null; }
      of.estado = estado;
      of.comentarioCliente = txt;
      syncConvOferta(c.exp);
      return { c, of, txt };
    };
    document.getElementById("acceptOfertaBtn")?.addEventListener("click", e => {
      const r = responderOferta(e.currentTarget, "aceptada");
      if (!r) return;
      const { c, of } = r;
      of.lineas.forEach(l => {
        const m = SUMINISTROS.find(s => s.id === l.sumId)?.matching;
        if (!m) return;
        m.adjudicacionConfirmadaCliente = true;
        m.proveedorAdjudicado = l.proveedorNombre;
        m.requisitosExigidosCliente = (l.conformidades || []).slice();
      });
      pushAutoNotice({
        exp: c.exp, roles: ["admin"], categoria: "Adjudicación", tagClass: "complete",
        titulo: `El cliente acepta la oferta v${of.v} (${c.exp.id})`,
        descripcion: `${formatEuro(of.total)}. Valida y pasa el estudio a Contrato.`,
        accion: "Validar y pasar a Contrato", ruta: c.ruta
      });
      addExpedienteCambioLog(c.exp, { tipo: "Oferta", suministro: "General", fase: 1, titulo: `El cliente acepta la oferta v${of.v}`, detalle: formatEuro(of.total) });
      showToast("✓ Oferta aceptada. SOFEIN prepara el contrato.");
      renderApp();
    });

    document.getElementById("requestOfertaChangesBtn")?.addEventListener("click", e => {
      const r = responderOferta(e.currentTarget, "cambios");
      if (!r) return;
      const { c, of, txt } = r;
      pushAutoNotice({
        exp: c.exp, roles: ["admin"], categoria: "Cotización", tagClass: "rejected",
        titulo: `El cliente pide cambios en la oferta v${of.v} (${c.exp.id})`,
        descripcion: txt,
        accion: "Preparar nueva versión", ruta: c.ruta
      });
      addExpedienteCambioLog(c.exp, { tipo: "Oferta", suministro: "General", fase: 1, titulo: `El cliente pide cambios en la oferta v${of.v}`, detalle: txt });
      showToast("✓ Petición de cambios enviada a SOFEIN.");
      renderApp();
    });

    // SOFEIN valida la aceptación: todos los suministros de la oferta pasan juntos a Contrato
    const formalizarConvOferta = (c, of) => {
      const exp = c.exp;
      const sums = of.lineas.map(l => ({ l, sum: SUMINISTROS.find(s => s.id === l.sumId) })).filter(x => x.sum);
      sums.forEach(({ l, sum }) => {
        ensureSuministroMatching(exp, sum).faseSelector = "adjudicado";
        sum.proveedor = l.proveedorNombre;
        sum.faseActual = Math.max(sum.faseActual ?? 0, CONTRACT_PHASE);
        sum.faseNombre = `${PHASES[CONTRACT_PHASE].num}. ${PHASES[CONTRACT_PHASE].name}`;
        sum.costeProveedor = formatEuro(l.coste);
        sum.presupuesto = formatEuro(l.precio);
        if (l.fechaEntregaIso) { sum.fechaEntregaIso = l.fechaEntregaIso; sum.fechaEntrega = formatIsoDateEs(l.fechaEntregaIso); }
        const map = getSumDelivMap(exp, sum);
        if (!map[CONTRACT_PHASE]) map[CONTRACT_PHASE] = [];
        if (/iberrail/i.test(l.proveedorNombre)) pushAutoNotice({
          exp, sumId: sum.id, roles: ["proveedor"], categoria: "Adjudicación",
          titulo: `Tu oferta para ${sum.id} (${sum.tipo}) ha sido adjudicada`,
          descripcion: "SOFEIN prepara el contrato de fabricación; te llegará para firmarlo.",
          accion: "Ver cotizaciones", ruta: "cotizaciones"
        });
      });
      const prvs = [...new Set(of.lineas.map(l => l.proveedorNombre))];
      exp.proveedor = prvs.length === 1 ? prvs[0] : "Varios proveedores";
      exp.presupuestoTotal = formatEuro(of.total);
      exp.faseActual = Math.max(exp.faseActual ?? 0, CONTRACT_PHASE);
      selectorViewStep = null;
      activeDossierSuministroId = sums[0].sum.id;
      activeDossierPhase = CONTRACT_PHASE;
      pushAutoNotice({
        exp, roles: ["cliente"], categoria: "Adjudicación", tagClass: "complete",
        titulo: `SOFEIN confirma tu aceptación de la oferta (${exp.id})`,
        descripcion: "El estudio pasa a la fase Contrato: te llegarán los contratos comerciales para firmarlos.",
        accion: "Ver estudio", tab: "deliverables"
      });
      selLog(c, `SOFEIN valida la oferta v${of.v} y pasa a Contrato ${of.lineas.map(l => l.sumId).join(", ")}`, formatEuro(of.total));
      showToast(`✓ Oferta validada. ${sums.length === 1 ? `${sums[0].sum.id} pasa` : `Los ${sums.length} suministros pasan`} a la fase Contrato.`);
      location.hash = `#admin/estudios/${exp.id}?sumId=${sums[0].sum.id}`;
    };

    // 2. Preselección: el cliente (o SOFEIN en su nombre) marca a quién pedir cotización
    document.querySelectorAll("[data-client-select-prv]").forEach(chk => {
      chk.addEventListener("change", e => {
        const c = selCtx(chk);
        const set = new Set(c.matching.proveedoresSeleccionadosPorCliente);
        e.target.checked ? set.add(chk.dataset.clientSelectPrv) : set.delete(chk.dataset.clientSelectPrv);
        c.matching.proveedoresSeleccionadosPorCliente = Array.from(set);
        renderApp();
      });
    });

    // SOFEIN ajusta la lista de proveedores a los que pide oferta (parte de la preselección del cliente)
    document.querySelectorAll("[data-admin-request-prv]").forEach(chk => {
      chk.addEventListener("change", e => {
        const m = selCtx(chk).matching;
        const set = new Set(m.solicitudSofein || m.proveedoresSeleccionadosPorCliente);
        e.target.checked ? set.add(chk.dataset.adminRequestPrv) : set.delete(chk.dataset.adminRequestPrv);
        m.solicitudSofein = Array.from(set);
        renderApp();
      });
    });

    document.getElementById("requestClientQuotesBtn")?.addEventListener("click", e => {
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.proveedoresSeleccionadosPorCliente.length) {
        showToast("⚠️ Marca al menos un proveedor al que pedir cotización");
        return;
      }
      m.seleccionClienteEnviada = true;
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"],
        categoria: "Selección de Proveedores",
        titulo: `El cliente ha preseleccionado ${m.proveedoresSeleccionadosPorCliente.length} proveedores (${c.sumLabel})`,
        descripcion: "Confirma la preselección y solicita las ofertas.",
        accion: "Confirmar preselección", ruta: c.ruta
      });
      selLog(c, `El cliente preselecciona ${m.proveedoresSeleccionadosPorCliente.length} proveedores para ${c.sumLabel}`);
      showToast("✓ Preselección enviada a SOFEIN.");
      renderApp();
    });

    // SOFEIN confirma la preselección y pide las ofertas
    document.querySelectorAll("[data-prv-note]").forEach(area => area.addEventListener("input", () => {
      const c = selCtx(area);
      if (!c || !c.matching) return;
      const key = area.dataset.prvNote;
      c.matching[key] = c.matching[key] || {};
      c.matching[key][area.dataset.prvId] = area.value.trim();
    }));
    document.querySelectorAll("[data-sel-note]").forEach(area => area.addEventListener("input", () => {
      const c = selCtx(area);
      if (c && c.matching) c.matching[area.dataset.selNote] = area.value.trim();
    }));

    document.getElementById("emitRfqOrdersBtn")?.addEventListener("click", e => {
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.seleccionClienteEnviada) { showToast("⚠️ El cliente aún no ha confirmado su preselección"); return; }
      if (m.solicitudSofein) {
        if (!m.solicitudSofein.length) { showToast("⚠️ Marca al menos un proveedor al que pedir cotización"); return; }
        m.preseleccionCliente = [...m.proveedoresSeleccionadosPorCliente];
        m.proveedoresSeleccionadosPorCliente = [...m.solicitudSofein];
        delete m.solicitudSofein;
      }
      if (!m.proveedoresSeleccionadosPorCliente.length) {
        showToast("⚠️ No hay proveedores preseleccionados");
        return;
      }
      m.proveedoresSeleccionadosPorCliente.forEach(pId => {
        if (!m.cotizaciones[pId]) {
          const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === pId);
          if (prv) m.cotizaciones[pId] = emptyQuote(prv);
        }
      });
      m.seleccionClienteEnviada = true;
      m.faseSelector = "peticion_cotizaciones";
      selectorViewStep = null;
      if (m.proveedoresSeleccionadosPorCliente.includes(SELECTOR_MY_PROVIDER_ID)) {
        pushAutoNotice({
          exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"],
          categoria: "Cotización",
          titulo: `SOFEIN te pide cotización para ${c.sumLabel}`,
          descripcion: `Expediente ${c.exp.id} · ${c.sum ? `${cantidadTexto(c.sum.unidades, c.sum.tipo)} · entrega objetivo ${c.sum.fechaEntrega}` : ""}`,
          accion: "Presentar oferta", ruta: c.ruta
        });
      }
      selLog(c, `SOFEIN confirma la preselección y pide oferta a ${m.proveedoresSeleccionadosPorCliente.length} proveedores (${c.sumLabel})`);
      showToast(`✓ Ofertas solicitadas a ${m.proveedoresSeleccionadosPorCliente.length} proveedores.`);
      renderApp();
    });

    // Demo: simular que responden los proveedores pendientes
    document.getElementById("simulateAllQuotesBtn")?.addEventListener("click", e => {
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      m.proveedoresSeleccionadosPorCliente.forEach((pId, idx) => {
        if (getQuoteEstado(m, pId) === "pendiente") {
          const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === pId);
          if (prv) m.cotizaciones[pId] = { ...buildDemoQuote(prv, c.sum, idx), fechaEnvio: "Hoy, ahora" };
        }
      });
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"],
        categoria: "Cotización",
        titulo: `Ofertas recibidas para ${c.sumLabel}`,
        descripcion: "Valida las cotizaciones para que el cliente pueda compararlas.",
        accion: "Validar cotizaciones", ruta: c.ruta
      });
      selLog(c, `Ofertas recibidas para ${c.sumLabel} (simulación)`);
      showToast("✓ Ofertas recibidas. Pendientes de validación por SOFEIN.");
      renderApp();
    });

    // Precio total en vivo (precio unitario × unidades)
    const unitInput = document.getElementById("quoteUnitPrice");
    const totalInput = document.getElementById("quoteTotalPrice");
    if (unitInput && totalInput) {
      const syncTotal = () => {
        const unit = parseFloat(unitInput.value);
        totalInput.value = unit > 0 ? formatEuro(unit * Number(totalInput.dataset.units || 1)) : "";
      };
      unitInput.addEventListener("input", syncTotal);
      // Total con servicios, a medida que el proveedor los escribe
      const quoteForm = document.getElementById("providerQuoteForm");
      const servBox = quoteForm?.querySelector("[data-servicios-editor]");
      const servTotal = document.getElementById("quoteServicesTotal");
      if (servBox && servTotal) {
        bindServiciosEditor(servBox);
        const syncServ = () => {
          const servicios = Array.from(servBox.querySelectorAll("[data-servicio-precio]")).map(i => ({ precio: parseFloat(i.value) || 0 }));
          const suministro = (parseFloat(unitInput.value) || 0) * Number(totalInput.dataset.units || 1);
          servTotal.textContent = sumaPrecios(servicios) > 0 ? `Total con servicios: ${formatEuro(sumaPrecios([{ precio: suministro }, ...servicios]))}` : "";
        };
        quoteForm.addEventListener("input", syncServ);
        syncServ();
      }
    }

    // 3. El proveedor envía o actualiza su oferta
    document.getElementById("providerQuoteForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = e.currentTarget;
      const c = selCtx(form);
      const m = c.matching;
      const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === SELECTOR_MY_PROVIDER_ID);
      const unit = parseFloat(document.getElementById("quoteUnitPrice")?.value);
      const validez = parseInt(document.getElementById("quoteValidity")?.value, 10);
      if (!(unit > 0)) return;
      if (!(validez >= QUOTE_MIN_VALIDEZ_DIAS)) {
        showToast(`⚠️ La validez mínima de la oferta es de ${QUOTE_MIN_VALIDEZ_DIAS} días naturales`);
        return;
      }
      const servicios = readServiciosEditor(form.querySelector("[data-servicios-editor]"));
      if (!servicios) return;
      const units = getSumUnidadesNum(c.sum);
      const isUpdate = getQuoteEstado(m, SELECTOR_MY_PROVIDER_ID) === "enviada";
      const now = new Date();
      const prevQuote = m.cotizaciones[SELECTOR_MY_PROVIDER_ID] || {};
      m.cotizaciones[SELECTOR_MY_PROVIDER_ID] = {
        devolucionAtendida: prevQuote.validacion === "devuelta" ? prevQuote.motivoDevolucion : undefined,
        proveedorId: prv.id,
        nombre: prv.nombre,
        cif: prv.cif,
        sede: prv.sede,
        precioUnitario: Math.round(unit * 100) / 100,
        precioTotal: Math.round(unit * units * 100) / 100,
        servicios,
        fechaEntregaIso: document.getElementById("quoteDeliveryDate")?.value || c.sum?.fechaEntregaIso || "",
        condicionesPago: document.getElementById("quotePaymentCond")?.value || prv.condicionesPago,
        validezDias: validez,
        conformidades: Array.from(form.querySelectorAll('input[name="quoteConf"]:checked')).map(i => i.value),
        anotaciones: (document.getElementById("quoteNotes")?.value || "").trim(),
        estado: "enviada",
        fechaEnvio: `${now.toLocaleDateString("es-ES", { day: "2-digit", month: "short" }).replace(/\./g, "")}, ${now.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`
      };
      const q = m.cotizaciones[SELECTOR_MY_PROVIDER_ID];
      const mj = m.mejoras && m.mejoras[SELECTOR_MY_PROVIDER_ID];
      if (mj && mj.estado === "enviada") {
        mj.estado = "respondida";
        q.validacion = prevQuote.validacion === "validada" ? "validada" : prevQuote.validacion;
        pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"], categoria: "Cotización", tagClass: "complete", titulo: `${prv.nombre} ha mejorado su oferta (${c.sumLabel})`, descripcion: `${formatEuro(getQuoteTotal(q))} · entrega ${formatIsoDateEs(q.fechaEntregaIso)}. Revísala en la comparativa.`, accion: "Ver comparativa", ruta: c.ruta });
      }
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"],
        categoria: "Cotización",
        titulo: `${prv.nombre} ha ${isUpdate ? "actualizado" : "enviado"} su cotización (${c.sumLabel})`,
        descripcion: `${formatEuro(getQuoteTotal(q))} · entrega ${formatIsoDateEs(q.fechaEntregaIso)}. Valídala para que el cliente pueda compararla.`,
        accion: "Validar cotización", ruta: c.ruta
      });
      selLog(c, `${prv.nombre} ${isUpdate ? "actualiza" : "envía"} su cotización: ${formatEuro(getQuoteTotal(q))}`, `Entrega ${formatIsoDateEs(q.fechaEntregaIso)} · ${q.condicionesPago} · validez ${q.validezDias} días`);
      showToast(`✓ Cotización ${isUpdate ? "actualizada" : "enviada"} a SOFEIN.`);
      renderApp();
    });

    // SOFEIN valida o devuelve cada oferta por separado (vídeo de Flor)
    document.querySelectorAll("[data-quote-validate],[data-quote-unvalidate]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        const c = selCtx(btn);
        const id = btn.dataset.quoteValidate || btn.dataset.quoteUnvalidate;
        const q = c.matching.cotizaciones[id];
        if (!q) return;
        q.validacion = btn.dataset.quoteValidate ? "validada" : undefined;
        if (q.validacion) selLog(c, `SOFEIN valida la oferta de ${q.nombre} (${c.sumLabel})`);
        if (q.validacion && c.matching.faseSelector === "comparativa") {
          pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"], categoria: "Cotización", titulo: `Nueva oferta para ${c.sumLabel}`, descripcion: `SOFEIN ha añadido la oferta de ${q.nombre} a la comparativa.`, accion: "Comparar ofertas", ruta: c.ruta });
          showToast(`✓ Oferta de ${q.nombre} añadida a la comparativa del cliente.`);
        }
        renderApp();
      });
    });
    document.querySelectorAll("[data-quote-return]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin") return;
        const c = selCtx(btn);
        const id = btn.dataset.quoteReturn;
        const q = c.matching.cotizaciones[id];
        const msg = (document.querySelector(`[data-quote-return-msg="${id}"]`)?.value || "").trim();
        if (!q) return;
        if (!msg) { showToast("Indica qué debe cambiar el proveedor"); return; }
        q.validacion = "devuelta";
        q.motivoDevolucion = msg;
        pushAutoNotice({
          exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"],
          categoria: "Cotización", tagClass: "rejected",
          titulo: `SOFEIN te devuelve la oferta de ${c.sumLabel}`,
          descripcion: msg,
          accion: "Revisar oferta", ruta: c.ruta
        });
        selLog(c, `SOFEIN devuelve la oferta de ${q.nombre} (${c.sumLabel})`, msg);
        showToast(`✓ Oferta devuelta a ${q.nombre}`);
        renderApp();
      });
    });

    // SOFEIN envía las ofertas validadas → el cliente pasa a 4. Selección
    document.getElementById("goToComparisonBtn")?.addEventListener("click", e => {
      if (activeRole !== "admin") return;
      const c = selCtx(e.currentTarget);
      c.matching.faseSelector = "comparativa";
      c.matching.soloValidadas = true; // las que lleguen después se ven cuando SOFEIN las valide
      selectorViewStep = null;
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"],
        categoria: "Cotización",
        titulo: `Ofertas disponibles para ${c.sumLabel}`,
        descripcion: "SOFEIN ha validado las ofertas. Compáralas y elige proveedor.",
        accion: "Elegir proveedor", ruta: c.ruta
      });
      selLog(c, `SOFEIN valida las ofertas de ${c.sumLabel} y las muestra al cliente`);
      showToast("✓ Ofertas validadas. El cliente ya puede compararlas.");
      renderApp();
    });

    // 4. El cliente elige proveedor y los requisitos exigibles
    document.querySelectorAll("[data-select-winning-prv]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "cliente") return;
        const c = selCtx(btn);
        const m = c.matching;
        m.proveedorAdjudicado = btn.dataset.selectWinningPrv;
        const q = Object.values(m.cotizaciones).find(x => x.nombre === m.proveedorAdjudicado);
        m.requisitosExigidosCliente = [...(q?.conformidades || [])];
        renderApp();
      });
    });

    document.querySelectorAll("[data-req-exigible-check]").forEach(chk => {
      chk.addEventListener("change", e => {
        const c = selCtx(chk);
        const set = new Set(c.matching.requisitosExigidosCliente);
        e.target.checked ? set.add(chk.dataset.reqExigibleCheck) : set.delete(chk.dataset.reqExigibleCheck);
        c.matching.requisitosExigidosCliente = Array.from(set);
      });
    });

    document.getElementById("confirmAwardBtn")?.addEventListener("click", e => {
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.proveedorAdjudicado) {
        showToast("⚠️ Elige primero un proveedor");
        return;
      }
      m.adjudicacionConfirmadaCliente = true;
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"],
        categoria: "Adjudicación",
        titulo: `El cliente ha elegido a ${m.proveedorAdjudicado} (${c.sumLabel})`,
        descripcion: `Requisitos exigidos: ${(m.requisitosExigidosCliente || []).join(", ") || "ninguno"}. Valida la adjudicación.`,
        accion: "Validar adjudicación", ruta: c.ruta
      });
      selLog(c, `El cliente elige a ${m.proveedorAdjudicado} para ${c.sumLabel}`, `Requisitos: ${(m.requisitosExigidosCliente || []).join(", ") || "ninguno"}`);
      showToast(`✓ Adjudicación a ${m.proveedorAdjudicado} enviada a SOFEIN.`);
      renderApp();
    });

    // Mejora de oferta: cliente → SOFEIN → proveedor
    document.querySelectorAll("[data-mejora-send]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "cliente") return;
      const c = selCtx(btn);
      const pid = btn.dataset.mejoraSend;
      const msg = (document.querySelector(`[data-mejora-msg="${pid}"]`)?.value || "").trim();
      if (!msg) { showToast("⚠️ Escribe qué debería mejorar"); return; }
      const q = c.matching.cotizaciones[pid];
      c.matching.mejoras = { ...(c.matching.mejoras || {}), [pid]: { mensaje: msg, estado: "pendiente_sofein", fecha: todayDocDate() } };
      pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"], categoria: "Cotización", titulo: `El cliente pide mejorar la oferta de ${q ? q.nombre : pid} (${c.sumLabel})`, descripcion: msg, accion: "Revisar petición", ruta: c.ruta });
      selLog(c, `El cliente pide mejorar la oferta de ${q ? q.nombre : pid}`, msg);
      showToast("✓ Petición de mejora enviada a SOFEIN.");
      renderApp();
    }));
    document.querySelectorAll("[data-mejora-forward]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const c = selCtx(btn);
      const pid = btn.dataset.mejoraForward;
      const mj = (c.matching.mejoras || {})[pid];
      if (!mj) return;
      const txt = (document.querySelector(`[data-mejora-sofein-msg="${pid}"]`)?.value || "").trim();
      if (!txt) { showToast("⚠️ Escribe lo que pides al proveedor"); return; }
      mj.mensajeSofein = txt;
      mj.estado = "enviada";
      const q = c.matching.cotizaciones[pid];
      if (pid === SELECTOR_MY_PROVIDER_ID) pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"], categoria: "Cotización", titulo: `SOFEIN te pide mejorar tu oferta (${c.sumLabel})`, descripcion: mj.mensajeSofein, accion: "Mejorar oferta", ruta: c.ruta });
      pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"], categoria: "Cotización", titulo: `SOFEIN ha enviado tu petición de mejora a ${q ? q.nombre : pid}`, descripcion: mj.mensaje, accion: "Ver comparativa", ruta: c.ruta });
      selLog(c, `SOFEIN envía al proveedor la petición de mejora (${q ? q.nombre : pid})`, mj.mensajeSofein);
      showToast("✓ Petición de mejora enviada al proveedor.");
      renderApp();
    }));
    document.querySelectorAll("[data-mejora-reject]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const c = selCtx(btn);
      const pid = btn.dataset.mejoraReject;
      const mj = (c.matching.mejoras || {})[pid];
      if (!mj) return;
      mj.estado = "rechazada";
      mj.motivoRechazo = (document.querySelector(`[data-mejora-reject-msg="${pid}"]`)?.value || "").trim() || "No procede";
      pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"], categoria: "Cotización", tagClass: "rejected", titulo: `SOFEIN no envía la petición de mejora (${c.sumLabel})`, descripcion: mj.motivoRechazo, accion: "Ver comparativa", ruta: c.ruta });
      selLog(c, "SOFEIN rechaza la petición de mejora", mj.motivoRechazo);
      showToast("✓ Petición rechazada. El cliente ha recibido el motivo.");
      renderApp();
    }));

    document.querySelectorAll("[data-propio-send]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "cliente") return;
      const c = selCtx(btn);
      const box = btn.closest(".propio-form");
      const val = k => (box?.querySelector(`[data-propio-field="${k}"]`)?.value || "").trim();
      const pp = { id: "PP-" + Date.now().toString(36), nombre: val("nombre"), lugar: val("lugar"), contacto: val("contacto"), contactoDato: val("contactoDato"), estado: "pendiente", fecha: todayDocDate() };
      if (!pp.nombre || !pp.lugar || !pp.contacto || !pp.contactoDato) { showToast("⚠️ Completa nombre, lugar, persona de contacto y teléfono o email"); return; }
      c.matching.proveedoresPropios = [...(c.matching.proveedoresPropios || []), pp];
      pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["admin"], categoria: "Selección", titulo: `El cliente propone incluir a ${pp.nombre} (${c.sumLabel})`, descripcion: `${pp.lugar} · ${pp.contacto} · ${pp.contactoDato}`, accion: "Estudiar proveedor", ruta: c.ruta });
      selLog(c, `El cliente propone un proveedor propio: ${pp.nombre}`);
      showToast("✓ Propuesta enviada a SOFEIN.");
      renderApp();
    }));
    document.querySelectorAll("[data-propio-accept], [data-propio-reject]").forEach(btn => btn.addEventListener("click", () => {
      if (activeRole !== "admin") return;
      const c = selCtx(btn);
      const accept = !!btn.dataset.propioAccept;
      const id = btn.dataset.propioAccept || btn.dataset.propioReject;
      const pp = (c.matching.proveedoresPropios || []).find(x => x.id === id);
      if (!pp) return;
      if (accept) {
        let prv = DIRECTORIO_PROVEEDORES.find(p => sameEntity(p.nombre, pp.nombre));
        if (!prv) {
          const isMail = /@/.test(pp.contactoDato);
          prv = { id: `PRV-P${DIRECTORIO_PROVEEDORES.length + 1}`, nombre: pp.nombre, cif: "Pendiente", sede: pp.lugar, suministros: c.sum ? [sumTipoKey(c.sum)] : [], suministrosCondiciones: {}, conformidades: [], materiales: c.sum ? c.sum.tipo : "", contacto: pp.contacto, email: isMail ? pp.contactoDato : "", telefono: isMail ? "" : pp.contactoDato, telefonos: isMail ? [] : [pp.contactoDato], leadTimeMedio: "—", condicionesPago: "—", propuestoPorCliente: true };
          DIRECTORIO_PROVEEDORES.push(prv);
        }
        pp.estado = "aceptado"; pp.proveedorId = prv.id;
        if (!c.matching.proveedoresPreseleccionadosPorAdmin.includes(prv.id)) c.matching.proveedoresPreseleccionadosPorAdmin.push(prv.id);
      } else {
        pp.estado = "descartado";
        pp.motivo = (document.querySelector(`[data-propio-motivo="${id}"]`)?.value || "").trim() || "No cumple los requisitos";
      }
      pushAutoNotice({ exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"], categoria: "Selección", tagClass: accept ? "warning" : "rejected", titulo: accept ? `SOFEIN incluye a ${pp.nombre} en la preselección (${c.sumLabel})` : `SOFEIN descarta a ${pp.nombre} (${c.sumLabel})`, descripcion: accept ? "Ya puedes pedirle cotización." : pp.motivo, accion: "Ver preselección", ruta: c.ruta });
      selLog(c, accept ? `SOFEIN incluye el proveedor propio ${pp.nombre}` : `SOFEIN descarta el proveedor propio ${pp.nombre}`, accept ? "" : pp.motivo);
      showToast(accept ? `✓ ${pp.nombre} incluido en la preselección y en el directorio.` : "✓ Propuesta descartada. El cliente ha recibido el motivo.");
      renderApp();
    }));

    // SOFEIN valida la adjudicación: el suministro pasa a Gestión del pedido con el proveedor elegido
    document.getElementById("formalizePedidoBtn")?.addEventListener("click", e => {
      if (activeRole !== "admin") return;
      const c = selCtx(e.currentTarget);
      const m = c.matching;
      if (!m.proveedorAdjudicado || !m.adjudicacionConfirmadaCliente) return;
      const ofEstudio = isConvencional(c.exp) ? getConvOferta(c.exp) : null;
      if (ofEstudio) { formalizarConvOferta(c, ofEstudio); return; }
      const q = Object.values(m.cotizaciones).find(x => x.nombre === m.proveedorAdjudicado);
      m.faseSelector = "adjudicado";
      selectorViewStep = null;
      if (c.sum) {
        c.sum.proveedor = m.proveedorAdjudicado;
        // La adjudicación lleva el suministro a la fase Contrato del Estudio
        c.sum.faseActual = Math.max(c.sum.faseActual ?? 0, CONTRACT_PHASE);
        c.sum.faseNombre = `${PHASES[CONTRACT_PHASE].num}. ${PHASES[CONTRACT_PHASE].name}`;
        if (q) {
          c.sum.presupuesto = formatEuro(getQuoteTotal(q));
          c.sum.servicios = (q.servicios || []).map(x => ({ ...x, cobra: q.nombre }));
          if (q.fechaEntregaIso) {
            c.sum.fechaEntregaIso = q.fechaEntregaIso;
            c.sum.fechaEntrega = formatIsoDateEs(q.fechaEntregaIso);
          }
        }
        const map = getSumDelivMap(c.exp, c.sum);
        if (!map[CONTRACT_PHASE]) map[CONTRACT_PHASE] = [];
        activeDossierSuministroId = c.sum.id;
      }
      const expSums = SUMINISTROS.filter(s => s.expId === c.exp.id);
      c.exp.faseActual = Math.max(c.exp.faseActual ?? 0, ...expSums.map(s => s.faseActual ?? 0));
      if (expSums.length <= 1) c.exp.proveedor = m.proveedorAdjudicado;
      activeDossierPhase = CONTRACT_PHASE;

      if (/iberrail/i.test(m.proveedorAdjudicado || "")) {
        pushAutoNotice({
          exp: c.exp, sumId: c.sum?.id || null, roles: ["proveedor"],
          categoria: "Adjudicación",
          titulo: `Tu oferta para ${c.sumLabel} ha sido adjudicada`,
          descripcion: "SOFEIN prepara el contrato; te llegará para firmarlo.",
          accion: "Ver cotizaciones", ruta: "cotizaciones"
        });
      }
      pushAutoNotice({
        exp: c.exp, sumId: c.sum?.id || null, roles: ["cliente"],
        categoria: "Adjudicación", tagClass: "complete",
        titulo: `SOFEIN ha validado la adjudicación de ${c.sumLabel} a ${m.proveedorAdjudicado}`,
        descripcion: "El suministro pasa a la fase Contrato.",
        accion: "Ver estudio", tab: "deliverables"
      });
      selLog(c, `SOFEIN valida la adjudicación de ${c.sumLabel} a ${m.proveedorAdjudicado}`, q ? `${formatEuro(getQuoteTotal(q))} · entrega ${formatIsoDateEs(q.fechaEntregaIso)}` : "");
      showToast(`✓ Adjudicación validada. ${c.sumLabel} pasa a la fase Contrato.`);
      location.hash = `#admin/estudios/${c.exp.id}?sumId=${c.sum ? c.sum.id : ""}`;
    });

    /* ---------- Eventos de Pantalla 3: Formalización del Acuerdo y Gestión Operativa ---------- */
    // 1. Firma digital de Hoja de Pedido por Cliente o Proveedor
    document.querySelectorAll("[data-sign-contract-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        const signRole = btn.dataset.signContractRole;
        const exp = getActiveExpediente(btn.dataset.expId);
        const formalizacion = ensureExpedienteFormalizacion(exp);
        if (signRole === "cliente") {
          formalizacion.firmaCliente = true;
          formalizacion.fechaFirmaCliente = "Hoy, ahora";
          addExpedienteCambioLog(exp, { tipo: "Formalización", suministro: "General", fase: 2, titulo: "El cliente firma la hoja de pedido" });
          showToast(`✓ Hoja de Pedido firmada digitalmente por ${exp.cliente}`);
        } else if (signRole === "proveedor") {
          formalizacion.firmaProveedor = true;
          formalizacion.fechaFirmaProveedor = "Hoy, ahora";
          addExpedienteCambioLog(exp, { tipo: "Formalización", suministro: "General", fase: 2, titulo: "El proveedor firma la hoja de pedido" });
          showToast(`✓ Compromiso de suministro firmado por ${exp.proveedor}`);
        }
        renderApp();
      });
    });

    // 2. Validación de Acuerdo por SOFEIN Admin y Arranque de Fabricación (Fase 3 -> Fase 4)
    document.querySelectorAll("[data-validate-contract-sofein]").forEach(btn => {
      btn.addEventListener("click", () => {
        const exp = getActiveExpediente(btn.dataset.validateContractSofein);
        const formalizacion = ensureExpedienteFormalizacion(exp);
        formalizacion.firmaCliente = true;
        if (!formalizacion.fechaFirmaCliente) formalizacion.fechaFirmaCliente = "Hoy";
        formalizacion.firmaProveedor = true;
        if (!formalizacion.fechaFirmaProveedor) formalizacion.fechaFirmaProveedor = "Hoy";
        formalizacion.validadoSofein = true;
        formalizacion.fechaValidacionSofein = "Hoy, ahora";

        // Marcar entregables de Fase 3 como validados
        if (exp.deliverables[CONTRACT_PHASE] && exp.deliverables[CONTRACT_PHASE].length) {
          exp.deliverables[CONTRACT_PHASE].forEach(d => { d.state = "complete"; });
        } else {
          exp.deliverables[CONTRACT_PHASE] = [
            { name: "Hoja de Pedido Formalizada (Delimitación Responsabilidad)", owner: "SOFEIN", state: "complete", format: "PDF", file: `Hoja-Pedido-${exp.id}.pdf`, date: "Hoy" },
            { name: "Acuerdo Marco Plataforma Firmado", owner: "Cliente", state: "complete", format: "Digital", file: `Acuerdo-Marco-${exp.id}.pdf`, date: "Hoy" }
          ];
        }

        // Avanzar a Fase 4 (Fabricación & Calidad) si estaba en Fase 3 o anterior
        if (exp.faseActual <= CONTRACT_PHASE) {
          exp.faseActual = EXP_FIRST_PHASE;
          activeDossierPhase = EXP_FIRST_PHASE;
          if (!exp.deliverables[EXP_FIRST_PHASE] || exp.deliverables[EXP_FIRST_PHASE].length === 0) {
            exp.deliverables[EXP_FIRST_PHASE] = [
              { name: "Orden de Fabricación y Programa de Ensayos", owner: "SOFEIN", state: "complete", format: "PDF", file: `OF-${exp.id}.pdf`, date: "Hoy" },
              { name: "Ficha Técnica de Lote y Análisis de Material", owner: "Proveedor", state: "pending", format: "PDF", file: null, date: "Requerido en fabricación" },
              { name: "Certificado de Ensayos en Laboratorio Acreditado ENAC", owner: "Proveedor", state: "pending", format: "PDF / Lab", file: null, date: "Requerido en fabricación" }
            ];
          }
        }

        NOTICES.unshift({
          id: `AV-0${NOTICES.length + 1}`,
          expId: exp.id,
          categoria: "Formalización",
          tagClass: "complete",
          titulo: `Acuerdo formalizado y Orden de Fabricación activada (${exp.id})`,
          descripcion: `SOFEIN ha validado la Hoja de Pedido ${formalizacion.codigoContrato}. El expediente avanza a Fase 4: Fabricación & Calidad.`,
          fecha: "Hoy, ahora",
          roles: ["admin", "cliente", "proveedor"],
          accion: "Ver Fabricación",
          enlace: `#admin/expedientes/${exp.id}`
        });

        addExpedienteCambioLog(exp, { tipo: "Formalización", suministro: "General", fase: 2, titulo: `SOFEIN valida la hoja de pedido ${formalizacion.codigoContrato}` });
        showToast(`✓ Acuerdo ${formalizacion.codigoContrato} validado. Fase 4 (Fabricación) activada.`);
        renderApp();
      });
    });

    // 3. Completar Fase Actual y Avanzar a la Siguiente (Exclusivo SOFEIN Admin y solo si la fase no está ya completada)
    document.querySelectorAll("[data-advance-dossier-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin" || btn.disabled) return;
        const exp = getActiveExpediente(btn.dataset.advanceDossierPhase);
        const currentSum = getActiveExpSuministro(exp);
        const expSuministros = SUMINISTROS.filter(s => s.expId === exp.id);
        const activeEntityPhaseActual = (currentSum && expSuministros.length > 1)
          ? Math.min(currentSum.faseActual, PHASES.length - 1)
          : Math.min(exp.faseActual, PHASES.length - 1);
        const currentIdx = activeDossierPhase;
        if (currentIdx === CONTRACT_PHASE && currentSum && !areSumContratosFirmados(exp, currentSum)) {
          showToast("Sin contrato firmado por las partes el suministro no pasa a expediente.");
          return;
        }
        if (currentIdx === FINAL_PHASE && currentSum && !isActaValidada(exp, currentSum) && !(currentSum.estado === "finalizado" || exp.finalizado)) {
          showToast("El certificado necesita el acta de recepción validada por el cliente.");
          return;
        }
        const isAlreadyDone = currentIdx < activeEntityPhaseActual || !!exp.cerrado || (currentSum && currentSum.estado === "cerrado") || (currentIdx === PHASES.length - 1 && (exp.finalizado || (currentSum && currentSum.estado === "finalizado")));
        if (isAlreadyDone) {
          showToast("Esta fase ya está completada.");
          return;
        }
        const delivMap = getActiveDeliverablesMap(exp);

        // Se puede avanzar con documentación incompleta, pero se avisa antes (los pendientes quedan a la vista en la fase)
        const incompletos = getPhaseIncompleteDocs(delivMap, currentIdx);
        if (incompletos.length && btn.dataset.confirmed !== "1") {
          openAdvancePhaseWarningModal(currentIdx, incompletos, () => {
            btn.dataset.confirmed = "1";
            btn.click();
          });
          return;
        }

        if (currentIdx < PHASES.length - 1) {
          const nextIdx = currentIdx + 1;
          activeDossierPhase = nextIdx;
          if (currentSum && expSuministros.length > 1) {
            currentSum.faseActual = Math.max(currentSum.faseActual, nextIdx);
            currentSum.faseNombre = `${PHASES[nextIdx].num}. ${PHASES[nextIdx].name}`;
            // Actualizar fase general del expediente a la mínima/media activa
            exp.faseActual = Math.max(exp.faseActual, nextIdx);
          } else {
            exp.faseActual = nextIdx;
            if (currentSum) {
              currentSum.faseActual = nextIdx;
              currentSum.faseNombre = `${PHASES[nextIdx].num}. ${PHASES[nextIdx].name}`;
            }
          }

          if (!delivMap[nextIdx] || delivMap[nextIdx].length === 0) {
            const defaultByPhase = {
              1: [{ name: "Comparativa de Proveedores Homologados", reqDate: "Hoy", owner: "SOFEIN", state: "review", format: "PDF", file: null, date: "En curso", visibleTo: ["admin", "cliente"], notes: "Fase de selección de proveedor" }],
              2: [
                { name: "Contrato del suministro", reqDate: "Hoy", owner: "SOFEIN", state: "pending", format: "PDF", file: null, date: "Pendiente de firmas", visibleTo: ["admin", "cliente", "proveedor"], notes: "Sin contrato firmado no se abre el expediente" }
              ],
              3: [
                { name: "Hoja de Pedido Formalizada", reqDate: "Hoy", owner: "SOFEIN", state: "review", format: "PDF", file: `Hoja-Pedido-${exp.id}.pdf`, date: "Hoy", visibleTo: ["admin", "cliente", "proveedor"], notes: "Acuerdo vinculante" },
                { name: "Certificado de Ensayos de Calidad ENAC", reqDate: "Hoy", owner: "Proveedor", state: "pending", format: "PDF / Lab", file: null, date: "Pendiente", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Control de fabricación" }
              ],
              4: [
                { name: "Certificado SOFEIN", reqDate: "Hoy", owner: "SOFEIN", state: "pending", format: "Certificado", file: null, date: "Al cierre", visibleTo: ["admin", "cliente", "proveedor", "destinatario"], notes: "Trazabilidad consolidada" }
              ]
            };
            delivMap[nextIdx] = defaultByPhase[nextIdx] || [];
          }

          const leavesStudy = phasePageOf(currentIdx) === "estudio" && phasePageOf(nextIdx) === "expediente";
          addExpedienteCambioLog(exp, {
            tipo: leavesStudy ? "Paso a expediente" : "Avance de fase",
            suministro: currentSum && expSuministros.length > 1 ? currentSum.id : "Expediente",
            titulo: leavesStudy
              ? `Contrato firmado · ${currentSum ? currentSum.id : exp.id} pasa del Estudio al Expediente`
              : `Fase ${PHASES[currentIdx].num} (${phaseNameFor(exp, currentIdx)}) completada · Avance a ${phaseNameFor(exp, nextIdx)}`,
            detalle: "Hitos de la fase validados por SOFEIN Admin.",
            fase: currentIdx
          });
          pushAutoNotice({
            exp, sumId: currentSum ? currentSum.id : null, roles: ["cliente", "proveedor"],
            categoria: "Avance de Fase", tagClass: "complete",
            titulo: leavesStudy
              ? `${currentSum ? currentSum.id : exp.id} pasa a Expedientes: ${PHASES[nextIdx].name}`
              : `${currentSum ? currentSum.id : exp.id} pasa a la fase ${PHASES[nextIdx].num}. ${phaseNameFor(exp, nextIdx)}`,
            descripcion: `SOFEIN ha completado la fase ${PHASES[currentIdx].num} (${phaseNameFor(exp, currentIdx)}).`,
            accion: leavesStudy ? "Ver expediente" : (phasePageOf(nextIdx) === "estudio" ? "Ver estudio" : "Ver expediente"), tab: "deliverables"
          });
          if (leavesStudy) {
            // El suministro sale del Estudio: se abre en la página de Expedientes
            showToast(`✓ Contrato completado. ${currentSum ? currentSum.id : exp.id} pasa a Expedientes (${PHASES[nextIdx].name}).`);
            const stillInStudy = SUMINISTROS.some(x => x.expId === exp.id && (x.faseActual ?? 0) <= CONTRACT_PHASE && x.estado !== "cerrado");
            if (!stillInStudy) {
              location.hash = `#admin/expedientes/${exp.id}${currentSum ? `?sumId=${currentSum.id}` : ""}`;
              return;
            }
            activeDossierSuministroId = null;
            lastOpenedExpId = null;
            renderApp();
            return;
          }
          showToast(`✓ Fase ${PHASES[currentIdx].num} completada. Avanzado a ${PHASES[nextIdx].num}. ${phaseNameFor(exp, nextIdx)}`);
          renderApp();
        } else {
          // Si está en la última fase (Finalización), marca finalizado
          if (currentSum) currentSum.estadoPedido = ORDER_IDX.certificado;
          if (currentSum && expSuministros.length > 1) {
            currentSum.estado = "finalizado";
            currentSum.accionesPendientes = 0;
            showToast(`✓ Finalización completada para el suministro ${currentSum.id}.`);
          } else {
            exp.finalizado = true;
            showToast(`✓ Finalización completada para el expediente ${exp.id}.`);
          }
          renderApp();
        }
      });
    });
    // 3a. Reabrir una fase ya completada (Exclusivo SOFEIN Admin): la fase seleccionada vuelve a quedar en curso
    document.querySelectorAll("[data-reopen-dossier-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (activeRole !== "admin" || btn.disabled) return;
        const exp = getActiveExpediente(btn.dataset.reopenDossierPhase);
        const currentSum = getActiveExpSuministro(exp);
        const expSuministros = SUMINISTROS.filter(s => s.expId === exp.id);
        const isMultiSum = currentSum && expSuministros.length > 1;
        if (exp.cerrado || (currentSum && currentSum.estado === "cerrado")) return;

        const reopenIdx = activeDossierPhase;
        if (isMultiSum) {
          currentSum.faseActual = reopenIdx;
          currentSum.faseNombre = `${PHASES[reopenIdx].num}. ${PHASES[reopenIdx].name}`;
          if (currentSum.estado === "finalizado") currentSum.estado = "activo";
          exp.faseActual = Math.max(...expSuministros.map(s => s.faseActual ?? 0));
        } else {
          exp.faseActual = reopenIdx;
          exp.finalizado = false;
          if (currentSum) {
            currentSum.faseActual = reopenIdx;
            currentSum.faseNombre = `${PHASES[reopenIdx].num}. ${PHASES[reopenIdx].name}`;
            if (currentSum.estado === "finalizado") currentSum.estado = "activo";
          }
        }

        addExpedienteCambioLog(exp, {
          tipo: "Reapertura de fase",
          suministro: isMultiSum ? currentSum.id : "Expediente",
          titulo: `Fase ${PHASES[reopenIdx].num} (${phaseNameFor(exp, reopenIdx)}) reabierta`,
          detalle: "Fase reabierta por SOFEIN Admin.",
          fase: reopenIdx
        });
        showToast(`✓ Fase ${PHASES[reopenIdx].num} (${phaseNameFor(exp, reopenIdx)}) reabierta.`);
        renderApp();
      });
    });

    // 3b. Cierre del expediente (Fase 7): emite y sella el Certificado SOFEIN
    document.querySelectorAll("[data-close-dossier]").forEach(btn => {
      btn.addEventListener("click", () => {
        const exp = getActiveExpediente(btn.dataset.closeDossier);
        if (exp.cerrado || exp.faseActual !== PHASES.length - 1) return;

        const openIncidents = (exp.incidencias || []).filter(i => !i.adendaId);
        if (openIncidents.length) {
          showToast(`No se puede cerrar: hay ${openIncidents.length} incidencia(s) sin consolidar (${openIncidents.map(i => i.id).join(", ")}).`);
          return;
        }
        const missing = PHASES.reduce((n, _, idx) => n + (idx === PHASES.length - 1 ? 0 : (exp.deliverables[idx] || []).filter(d => d.state !== "complete").length), 0);
        if (missing) {
          showToast(`No se puede cerrar: faltan ${missing} documento(s) por validar en fases anteriores.`);
          return;
        }

        const today = new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");
        (exp.deliverables[PHASES.length - 1] || []).forEach(d => {
          d.state = "complete";
          d.date = "Hoy";
          if (!d.file) d.file = `Certificado-SOFEIN-${exp.id}.pdf`;
        });
        exp.cerrado = true;
        exp.estado = "complete";
        exp.fechaCierre = today;

        NOTICES.unshift({
          id: `AV-0${NOTICES.length + 1}`,
          expId: exp.id,
          categoria: "Avance de Fase",
          tagClass: "complete",
          titulo: `Expediente ${exp.id} cerrado · Certificado SOFEIN emitido`,
          descripcion: "SOFEIN ha cerrado el expediente y emitido el Certificado SOFEIN con la trazabilidad consolidada.",
          fecha: "Hoy, ahora",
          roles: ["admin", "cliente", "proveedor"],
          accion: "Ver Certificado SOFEIN",
          enlace: `#admin/expedientes/${exp.id}?tab=passport`
        });

        addExpedienteCambioLog(exp, { tipo: "Cierre", suministro: "General", fase: PHASES.length - 1, titulo: "Expediente cerrado y Certificado SOFEIN emitido" });
        showToast(`✓ Expediente ${exp.id} cerrado. Certificado SOFEIN emitido.`);
        renderApp();
      });
    });

    // 4. Modal para Actualizar Plazo / Fase del Expediente
    document.querySelectorAll("[data-open-timeline-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        openUpdateTimelineModal(btn.dataset.openTimelineModal);
      });
    });

    // 5. Modal para Requerir / Añadir Ranura Documental a la Fase
    document.querySelectorAll("[data-open-add-slot-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        openAddDeliverableModal(btn.dataset.openAddSlotModal);
      });
    });

    // Recordar apertura/cierre de descartados en Avisos
    document.querySelector(".admin-discarded-details")?.addEventListener("toggle", e => {
      showCompletedAvisos = e.currentTarget.open;
      showDiscardedAvisos = showCompletedAvisos;
    });

    // Toasts genéricos
    document.querySelectorAll("[data-toast]").forEach(el => {
      el.addEventListener("click", () => showToast(el.dataset.toast));
    });

    document.querySelectorAll("[data-download]").forEach(el => {
      el.addEventListener("click", () => showToast(`Descarga iniciada: ${el.dataset.download}`));
    });
    } catch (err) {
      console.error("CRITICAL ERROR in bindEvents:", err);
    }
  }

  function openUpdateTimelineModal(expId) {
    const exp = getActiveExpediente(expId);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="timelineModalBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Gestión Operativa del Expediente (${exp.id})</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Actualiza la fase activa y el seguimiento de plazos reales vs. pactados</p>
            </div>
            <button type="button" id="closeTimelineModalBtn">×</button>
          </div>
          <form id="modalTimelineForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Fase Activa del Expediente
                <select name="faseActual" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0">
                  ${PHASES.map((p, idx) => `<option value="${idx}" ${exp.faseActual === idx ? "selected" : ""}>Fase ${p.num}: ${p.name}</option>`).join("")}
                </select>
              </label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;min-width:0;box-sizing:border-box">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Plazo Pactado Contractual
                  <input name="plazoPactado" value="${exp.plazoPactado}" required style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
                </label>
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Plazo Real Estimado
                  <input name="plazoRealEstimado" value="${exp.plazoRealEstimado}" required style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
                </label>
              </div>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Estado de Desviación / Nota de Seguimiento
                <input name="desviacionDias" value="${exp.desviacionDias}" required placeholder="Ej: 0 días (En cronograma) o +4 días (Ajuste logístico)" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelTimelineModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">Guardar Actualización</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeTimelineModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelTimelineModalBtn")?.addEventListener("click", close);
    document.getElementById("timelineModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "timelineModalBackdrop") close();
    });

    document.getElementById("modalTimelineForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const newPhase = parseInt(form.get("faseActual"), 10);
      exp.faseActual = newPhase;
      if (exp.cerrado && newPhase < PHASES.length - 1) { exp.cerrado = false; exp.estado = "review"; }
      activeDossierPhase = newPhase;
      exp.plazoPactado = (form.get("plazoPactado") || "").trim();
      exp.plazoRealEstimado = (form.get("plazoRealEstimado") || "").trim();
      exp.desviacionDias = (form.get("desviacionDias") || "").trim();
      close();
      showToast(`✓ Seguimiento operativo de ${exp.id} actualizado`);
      renderApp();
    });
  }

  function renderVisibilityCheckboxesHTML(selectedRoles = ["admin", "cliente", "proveedor"]) {
    const opt = (role, label) => `
      <label class="doc-vis-check-item">
        <input type="checkbox" name="vis_${role}" value="${role}" ${selectedRoles.includes(role) ? "checked" : ""} />
        <span>${label}</span>
      </label>
    `;
    return `
      <div class="doc-visibility-box">
        <span class="doc-visibility-title">${icon("eye", 14)} ¿Quién puede ver este documento?</span>
        <div class="doc-visibility-checks">
          <span class="doc-vis-check-item is-fixed" title="SOFEIN siempre puede ver los documentos">${icon("check", 13)} SOFEIN</span>
          ${opt("cliente", "Cliente")}
          ${opt("proveedor", "Proveedor")}
        </div>
        <small class="doc-vis-warning" hidden></small>
      </div>
    `;
  }

  function readVisibilityFromForm(form) {
    const roles = ["admin"];
    if (form.get("vis_cliente")) roles.push("cliente");
    if (form.get("vis_proveedor")) roles.push("proveedor");
    if (form.get("vis_destinatario")) roles.push("destinatario");
    return roles;
  }

  // Adjuntos de la creación del expediente (uno por docId: los generales se copian en cada suministro)
  function getExpCreationDocs(exp) {
    const all = [];
    (exp.deliverables?.[0] || []).forEach(d => all.push(d));
    SUMINISTROS.filter(s => s.expId === exp.id).forEach(s => (s.deliverables?.[0] || []).forEach(d => all.push(d)));
    return all.filter(d => d.fromCreation);
  }

  // SOFEIN valida la solicitud de un cliente y decide quién ve cada adjunto
  function openValidateExpedienteModal(expId) {
    const exp = getActiveExpediente(expId);
    const modalWrap = document.getElementById("modalContainer");
    if (!exp || !modalWrap) return;

    const nuevosCatalogo = SUMINISTROS.filter(s => s.expId === exp.id && s.nuevoEnCatalogo);
    const allDocs = getExpCreationDocs(exp);
    const uniqueDocs = [];
    const seen = new Set();
    allDocs.forEach(d => {
      if (seen.has(d.docId)) return;
      seen.add(d.docId);
      uniqueDocs.push(d);
    });

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="validateExpModalBackdrop">
        <div class="procurement-modal" style="width:min(640px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Validar solicitud (${exp.id})</h3>
            </div>
            <button type="button" id="closeValidateExpModalBtn">×</button>
          </div>
          <form id="modalValidateExpForm">
            <div class="procurement-modal-body" style="gap:14px">
              ${exp.solicitante ? `
                <div class="dossier-exp-notes" style="margin:0">
                  <span class="exp-v2-label">${icon("users", 12)} Solicitado por</span>
                  <p>${escHTML(solicitanteTexto(exp.solicitante))} (${escHTML(exp.cliente)})</p>
                </div>` : ""}
              ${getExpNotas(exp).map(n => `
                <div class="dossier-exp-notes" style="margin:0">
                  <span class="exp-v2-label">${icon("edit", 12)} Notas del cliente</span>
                  <p>${escHTML(n.texto)}</p>
                </div>
              `).join("")}
              ${nuevosCatalogo.length ? `
                <div class="dossier-exp-notes" style="margin:0">
                  <span class="exp-v2-label">${icon("box", 12)} Nuevo en el catálogo</span>
                  <p>Al validar se añadirá al catálogo de Productos: ${nuevosCatalogo.map(x => escHTML(productoLabel(x))).join(", ")}.</p>
                </div>
              ` : ""}
              <div style="display:grid;gap:8px">
                <span style="font-size:0.75rem;font-weight:650;color:var(--entity-muted)">Adjuntos de la solicitud · ¿Quién puede ver cada uno?</span>
                ${uniqueDocs.length ? uniqueDocs.map(d => `
                  <div class="validate-exp-doc-row">
                    <div class="validate-exp-doc-info">
                      <strong>${escHTML(d.name)}</strong>
                      <span>${icon("file", 11)} ${escHTML(d.file)} · ${d.scope === "General" ? "General del expediente" : escHTML(d.scope)}</span>
                    </div>
                    <div class="create-attach-vis">
                      <span class="create-attach-vis-fixed">${icon("eye", 12)} SOFEIN</span>
                      <label><input type="checkbox" name="${d.docId}_cliente" checked /> Cliente</label>
                      <label><input type="checkbox" name="${d.docId}_proveedor" checked /> Proveedor</label>
                    </div>
                  </div>
                `).join("") : `<p style="margin:0;font-size:0.78rem;color:var(--entity-muted)">La solicitud no incluye adjuntos.</p>`}
              </div>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelValidateExpModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Validar y activar estudio</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeValidateExpModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelValidateExpModalBtn")?.addEventListener("click", close);
    document.getElementById("validateExpModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "validateExpModalBackdrop") close();
    });

    document.getElementById("modalValidateExpForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const visById = {};
      uniqueDocs.forEach(d => {
        const roles = ["admin"];
        if (form.get(`${d.docId}_cliente`)) roles.push("cliente");
        if (form.get(`${d.docId}_proveedor`)) roles.push("proveedor");
        visById[d.docId] = roles;
      });
      allDocs.forEach(d => {
        d.visibleTo = [...(visById[d.docId] || d.visibleTo)];
        d.state = "complete";
      });

      nuevosCatalogo.forEach(s => {
        addProductoToCatalog(s.tipo, s.subtipo, s.detalle);
        s.nuevoEnCatalogo = false;
      });
      exp.estado = "review";
      exp.faseActual = 1;
      exp.desviacionDias = "0 días (En plazo)";
      exp.plazoRealEstimado = "45 días";
      exp.plazoPactado = "45 días";
      const preseleccion = { name: "Preselección de Proveedores Homologados", owner: "SOFEIN", state: "review", format: "PDF", file: null, date: "Listo para lanzar" };
      if (!exp.deliverables[1] || !exp.deliverables[1].length) exp.deliverables[1] = [{ ...preseleccion }];
      SUMINISTROS.filter(s => s.expId === exp.id).forEach(s => {
        if ((s.faseActual ?? 0) < 1) {
          s.faseActual = 1;
          s.faseNombre = "Fase 2: Cotización";
        }
        if (s.deliverables && (!s.deliverables[1] || !s.deliverables[1].length)) s.deliverables[1] = [{ ...preseleccion }];
      });

      addExpedienteCambioLog(exp, { tipo: "Validación de solicitud", suministro: "General", fase: 0, titulo: "SOFEIN valida la solicitud del cliente", detalle: `${uniqueDocs.length} adjunto(s) con visibilidad asignada` });
      close();
      showToast(`✓ Expediente ${exp.id} validado por SOFEIN. Avanza a Fase 2: Proveedores`);
      renderApp();
    });
  }

  // Campo «Fase» de los modales de documentos. En el Estudio la documentación es un único apartado: no se pregunta
  const isStudyPhase = idx => phasePageOf(idx) === "estudio";
  const renderDocPhaseField = idx => (isStudyPhase(idx) ? `<input type="hidden" name="phaseIdx" value="${idx}">` : `
    <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
      Fase
      <select name="phaseIdx" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0">
        ${PAGE_PHASES.expediente.map(i => `<option value="${i}" ${i === idx ? "selected" : ""}>${PHASES[i].num}. ${PHASES[i].name}</option>`).join("")}
      </select>
    </label>`);
  const docPlaceText = (exp, idx) => (isStudyPhase(idx) ? "la documentación del estudio" : `la fase ${PHASES[idx].num}. ${phaseNameFor(exp, idx)}`);

  function openAddDeliverableModal(expId) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const reqSum = getActiveExpSuministro(exp);
    const reqProveedorName = reqSum && reqSum.proveedor && reqSum.proveedor !== "Por determinar" ? reqSum.proveedor : "";

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="addSlotModalBackdrop">
        <div class="procurement-modal" style="width:min(540px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>+ Requerir Documento (${exp.id})</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Añade un nuevo requerimiento en la tabla de Documentación</p>
            </div>
            <button type="button" id="closeAddSlotModalBtn">×</button>
          </div>
          <form id="modalAddSlotForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Nombre del Documento Requerido
                <input name="name" required placeholder="Ej: Certificado de Ultrasonidos y Colada EN 10204 3.1" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              <div style="display:grid;grid-template-columns:${isStudyPhase(activeDossierPhase) ? "1fr" : "1fr 1fr"};gap:12px">
                ${renderDocPhaseField(activeDossierPhase)}
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Requerido a
                  <select name="owner" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0">
                    ${isConvencional(exp) && activeDossierPhase < CONTRACT_PHASE ? "" : `<option value="Proveedor">Proveedor${reqProveedorName ? ` · ${reqProveedorName}` : ""}</option>`}
                    <option value="Cliente">Cliente · ${exp.cliente}</option>
                  </select>
                </label>
              </div>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Notas / Indicaciones
                <input name="notes" placeholder="Ej: Imprescindible sello de laboratorio ENAC" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              ${activeRole === "admin" ? renderVisibilityCheckboxesHTML(["admin", "cliente", "proveedor"]) : ""}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelAddSlotModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">Requerir Documento</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeAddSlotModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelAddSlotModalBtn")?.addEventListener("click", close);
    document.getElementById("addSlotModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "addSlotModalBackdrop") close();
    });

    document.getElementById("modalAddSlotForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const docName = (form.get("name") || "").trim();
      const targetPhase = parseInt(form.get("phaseIdx"), 10);
      const owner = form.get("owner") || "Proveedor";
      const notes = (form.get("notes") || "").trim();
      const visibleTo = activeRole === "admin" ? readVisibilityFromForm(form) : ["admin", "cliente", "proveedor"];
      const todayStr = new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");

      if (!delivMap[targetPhase]) delivMap[targetPhase] = [];
      delivMap[targetPhase].push({
        name: docName,
        reqDate: todayStr,
        owner,
        state: "pending",
        format: "PDF",
        file: null,
        date: "Pendiente",
        visibleTo,
        notes: notes || "Requerido por SOFEIN"
      });

      addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: reqSum?.id || "General", fase: targetPhase, titulo: `Documento requerido al ${owner === "Cliente" ? "cliente" : "proveedor"}: «${docName}»`, detalle: notes });
      const reqRole = ownerToRole(owner);
      if (reqRole) {
        pushAutoNotice({
          exp, sumId: reqSum?.id || null, roles: [reqRole],
          categoria: "Requerimiento Documental",
          titulo: `SOFEIN te requiere «${docName}»`,
          descripcion: `Sube el documento en ${docPlaceText(exp, targetPhase)}.${notes ? ` Indicaciones: ${notes}` : ""}`,
          accion: "Subir documento", tab: "deliverables"
        });
      }
      activeDossierPhase = targetPhase;
      close();
      showToast(`✓ Documento "${docName}" requerido en ${docPlaceText(exp, targetPhase)}`);
      renderApp();
    });
  }

  // Fase en la que está guardado un documento (para el historial)
  function getDocPhaseIdx(exp, del) {
    const map = getActiveDeliverablesMap(exp);
    const found = Object.keys(map).find(k => (map[k] || []).includes(del));
    return found !== undefined ? Number(found) : activeDossierPhase;
  }

  // Aviso al subir un documento: si sube SOFEIN, a las partes que lo ven; si sube cliente/proveedor, a SOFEIN para validar
  function notifyDocUploaded(exp, del) {
    const sumId = getActiveExpSuministro(exp)?.id || null;
    addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: sumId || "General", fase: getDocPhaseIdx(exp, del), titulo: `Documento subido: «${del.name}»`, detalle: del.file });
    if (activeRole === "admin") {
      pushAutoNotice({
        exp, sumId, roles: docAudience(del, null, exp),
        categoria: "Documentación", tagClass: "review",
        titulo: `SOFEIN ha subido «${del.name}»`,
        descripcion: `Nuevo documento disponible en ${exp.id}: ${del.file}.`,
        accion: "Ver documentación", tab: "deliverables"
      });
    } else {
      pushAutoNotice({
        exp, sumId, roles: ["admin"],
        categoria: "Validación Documental",
        titulo: `${roleLabel(activeRole)} ha subido «${del.name}»`,
        descripcion: `Documento pendiente de validar en ${exp.id}: ${del.file}.`,
        accion: "Validar documento", tab: "deliverables"
      });
    }
  }

  // Editar documento (SOFEIN Admin): nombre, fase y quién lo ve
  function openEditDocModal({ exp, delivMap, phaseIdx, slotIdx, del }) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="editDocModalBackdrop">
        <div class="procurement-modal" style="width:min(540px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Editar documento</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${escHTML(del.file || "Sin archivo")} · ${exp.id}</p>
            </div>
            <button type="button" id="closeEditDocModalBtn">×</button>
          </div>
          <form id="modalEditDocForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Nombre del documento
                <input name="name" required value="${escHTML(del.name)}" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              ${renderDocPhaseField(phaseIdx)}
              ${renderVisibilityCheckboxesHTML(del.visibleTo || ["admin", "cliente", "proveedor"])}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelEditDocModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Guardar cambios</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeEditDocModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelEditDocModalBtn")?.addEventListener("click", close);
    document.getElementById("editDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "editDocModalBackdrop") close();
    });

    document.getElementById("modalEditDocForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      del.name = (form.get("name") || "").trim() || del.name;
      del.visibleTo = readVisibilityFromForm(form);
      const newPhase = parseInt(form.get("phaseIdx"), 10);
      if (!isNaN(newPhase) && newPhase !== phaseIdx) {
        delivMap[phaseIdx].splice(slotIdx, 1);
        if (!delivMap[newPhase]) delivMap[newPhase] = [];
        delivMap[newPhase].push(del);
      }
      addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: getActiveExpSuministro(exp)?.id || "General", fase: isNaN(newPhase) ? phaseIdx : newPhase, titulo: `Documento editado: «${del.name}»`, detalle: `Visible: ${formatVisibleToLabel(del.visibleTo)}` });
      close();
      showToast(`✓ Documento "${del.name}" actualizado`);
      renderApp();
    });
  }

  function openDeleteDocModal({ exp, delivMap, phaseIdx, slotIdx, del }) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="deleteDocModalBackdrop">
        <div class="procurement-modal" style="width:min(460px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Eliminar documento</h3>
            </div>
            <button type="button" id="closeDeleteDocModalBtn">×</button>
          </div>
          <div class="procurement-modal-body">
            <p style="margin:0;font-size:0.82rem;color:var(--entity-text)">
              Se eliminará <b>${escHTML(del.name)}</b>${del.file ? ` (${escHTML(del.file)})` : ""} de la documentación de ${exp.id}. Esta acción no se puede deshacer.
            </p>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelDeleteDocModalBtn">Cancelar</button>
            <button class="admin-primary-button is-danger" type="button" id="confirmDeleteDocBtn">${icon("x", 14)} Eliminar</button>
          </div>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeDeleteDocModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelDeleteDocModalBtn")?.addEventListener("click", close);
    document.getElementById("deleteDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "deleteDocModalBackdrop") close();
    });
    document.getElementById("confirmDeleteDocBtn")?.addEventListener("click", () => {
      delivMap[phaseIdx].splice(slotIdx, 1);
      addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: getActiveExpSuministro(exp)?.id || "General", fase: phaseIdx, titulo: `Documento eliminado: «${del.name}»`, detalle: del.file || "" });
      close();
      showToast(`✓ Documento "${del.name}" eliminado`);
      renderApp();
    });
  }

  function openUploadFreeDocModal(expId) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const defaultOwner = activeRole === "cliente" ? "Cliente" : activeRole === "proveedor" ? "Proveedor" : "SOFEIN";
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="freeDocModalBackdrop">
        <div class="procurement-modal" style="width:min(540px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Subir Documento (${exp.id})</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Sube un documento a la tabla de Documentación${activeRole === "admin" ? " y elige quién puede verlo" : ""}</p>
            </div>
            <button type="button" id="closeFreeDocModalBtn">×</button>
          </div>
          <form id="modalFreeDocForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Nombre del Documento
                <input name="name" required placeholder="Ej: Informe Complementario de Trazabilidad de Lote" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              <div style="display:grid;grid-template-columns:${isStudyPhase(activeDossierPhase) ? "1fr" : "1fr 1fr"};gap:12px">
                ${renderDocPhaseField(activeDossierPhase)}
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Archivo
                  <input name="file" type="file" required accept=".pdf,.dwg,.xlsx,.docx,.jpg,.png" style="padding:7px 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.8rem;width:100%;box-sizing:border-box;min-width:0" />
                </label>
              </div>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Notas (Opcional)
                <input name="notes" placeholder="Añade una nota sobre este documento..." style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              ${activeRole === "admin" ? renderVisibilityCheckboxesHTML(["admin", "cliente", "proveedor"]) : ""}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelFreeDocModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("upload", 14)} Subir Documento</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeFreeDocModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelFreeDocModalBtn")?.addEventListener("click", close);
    document.getElementById("freeDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "freeDocModalBackdrop") close();
    });

    document.getElementById("modalFreeDocForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const docName = (form.get("name") || "").trim();
      const targetPhase = parseInt(form.get("phaseIdx"), 10);
      const file = form.get("file");
      if (!file || !file.name) return;
      const notes = (form.get("notes") || "").trim();
      const visibleTo = activeRole === "admin" ? readVisibilityFromForm(form) : ["admin", activeRole];

      if (!delivMap[targetPhase]) delivMap[targetPhase] = [];
      const newDoc = {
        name: docName,
        reqDate: null, // subido sin requerimiento previo
        owner: defaultOwner,
        state: activeRole === "admin" ? "complete" : "review",
        visibleTo,
        notes: notes || (activeRole === "admin" ? `Validado · Visible: ${formatVisibleToLabel(visibleTo)}` : "Pendiente de validación SOFEIN")
      };
      applyUploadedFileToDoc(newDoc, file);
      delivMap[targetPhase].push(newDoc);
      notifyDocUploaded(exp, newDoc);

      activeDossierPhase = targetPhase;
      close();
      showToast(`✓ Documento "${newDoc.file}" subido en ${docPlaceText(exp, targetPhase)}`);
      renderApp();
    });
  }

  function openUploadSlotDocModal(expId, phaseIdx, slotIdx) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const del = delivMap[phaseIdx] && delivMap[phaseIdx][slotIdx];
    if (!del) return;
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    const isReplacing = !!del.file;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="slotUploadModalBackdrop">
        <div class="procurement-modal" style="width:min(540px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>${isReplacing ? "Subsanar documento" : "Subir Documento Requerido"}</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${escHTML(del.name)} (${exp.id})${isReplacing ? ` · Sustituye a ${escHTML(del.file)}` : ""}</p>
            </div>
            <button type="button" id="closeSlotUploadModalBtn">×</button>
          </div>
          <form id="modalSlotUploadForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                ${isReplacing ? "Nuevo archivo" : "Archivo a subir"}
                <input name="file" type="file" required accept=".pdf,.dwg,.xlsx,.docx,.jpg,.png" style="padding:7px 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.8rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Notas
                <input name="notes" value="${del.notes || ""}" placeholder="Añade notas o comentarios..." style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              ${activeRole === "admin" ? renderVisibilityCheckboxesHTML(del.visibleTo || ["admin", "cliente", "proveedor"]) : ""}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelSlotUploadModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("upload", 14)} Subir Documento</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeSlotUploadModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelSlotUploadModalBtn")?.addEventListener("click", close);
    document.getElementById("slotUploadModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "slotUploadModalBackdrop") close();
    });

    document.getElementById("modalSlotUploadForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const file = form.get("file");
      if (!file || !file.name) return;
      applyUploadedFileToDoc(del, file);
      del.rejectReason = null;
      notifyDocUploaded(exp, del);
      const notes = (form.get("notes") || "").trim();
      if (activeRole === "admin") {
        del.state = "complete";
        del.visibleTo = readVisibilityFromForm(form);
        del.notes = notes || `Validado · Visible: ${formatVisibleToLabel(del.visibleTo)}`;
      } else {
        del.state = "review";
        del.notes = notes || "Subido · En revisión por SOFEIN";
      }
      close();
      showToast(`✓ Archivo "${del.file}" registrado correctamente`);
      renderApp();
    });
  }

  function openValidateDeliverableModal(expId, phaseIdx, slotIdx) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const del = delivMap[phaseIdx] && delivMap[phaseIdx][slotIdx];
    if (!del) return;
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="validateDocModalBackdrop">
        <div class="procurement-modal" style="width:min(540px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Validar Documento y Visibilidad (SOFEIN Admin)</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${del.name} · Origen: <b>${del.owner}</b></p>
            </div>
            <button type="button" id="closeValidateDocModalBtn">×</button>
          </div>
          <form id="modalValidateDocForm">
            <div class="procurement-modal-body" style="gap:14px">
              <div style="padding:10px 12px;border-radius:8px;background:var(--entity-panel-2);border:1px solid var(--entity-line);display:flex;align-items:center;justify-content:space-between;gap:10px">
                <span style="font-size:0.78rem;color:var(--entity-text);font-weight:600">${icon("file", 14)} ${del.file || "Documento pendiente de archivo (se certificará de oficio)"}</span>
                <span class="dossier-chip">${PHASES[phaseIdx]?.name || ""}</span>
              </div>

              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Resolución de SOFEIN Admin
                <select name="decision" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0">
                  <option value="complete" ${del.state !== "rejected" ? "selected" : ""}>✓ Validado (Aprobar y certificar)</option>
                  <option value="review" ${del.state === "review" ? "" : ""}>En revisión</option>
                  <option value="rejected" ${del.state === "rejected" ? "selected" : ""}>⚠️ Con observaciones (Solicitar subsanación)</option>
                </select>
              </label>

              ${renderVisibilityCheckboxesHTML(del.visibleTo || ["admin", "cliente", "proveedor"])}

              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                <span>Notas / Observaciones ${renderVisibilityHint("quien marques arriba como visible")}</span>
                <textarea name="notes" rows="2" placeholder="Añade notas de validación o instrucciones..." style="padding:8px 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem">${del.notes || ""}</textarea>
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelValidateDocModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Guardar Validación y Permisos</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeValidateDocModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelValidateDocModalBtn")?.addEventListener("click", close);
    document.getElementById("validateDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "validateDocModalBackdrop") close();
    });

    document.getElementById("modalValidateDocForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const decision = form.get("decision") || "complete";
      const visibleTo = readVisibilityFromForm(form);
      const notes = (form.get("notes") || "").trim();

      if (!del.file && decision === "complete") {
        del.file = `${del.name.replace(/[^a-zA-Z0-9]/g, "-").slice(0, 26)}-${exp.id}.pdf`;
      }
      del.state = decision;
      del.visibleTo = visibleTo;
      if (decision === "rejected") {
        del.rejectReason = notes || "Subsanación requerida por SOFEIN";
        del.notes = del.rejectReason;
      } else {
        del.rejectReason = null;
        del.notes = notes || `Validado · Visible: ${formatVisibleToLabel(visibleTo)}`;
      }
      addExpedienteCambioLog(exp, {
        tipo: "Documentación", suministro: getActiveExpSuministro(exp)?.id || "General", fase: phaseIdx,
        titulo: `Documento ${decision === "complete" ? "validado" : decision === "rejected" ? "con observaciones" : "en revisión"}: «${del.name}»`,
        detalle: `Visible: ${formatVisibleToLabel(visibleTo)}`
      });
      const uploaderRole = ownerToRole(del.uploadedBy || del.owner);
      if (decision === "complete" && del.file) {
        pushAutoNotice({
          exp, sumId: getActiveExpSuministro(exp)?.id || null, roles: docAudience(del, uploaderRole, exp),
          categoria: "Documentación", tagClass: "review",
          titulo: `SOFEIN ha validado «${del.name}»`,
          descripcion: `Documento validado y disponible en ${exp.id}: ${del.file}.`,
          accion: "Ver documentación", tab: "deliverables"
        });
      }
      close();
      showToast(`✓ Documento actualizado (${decision === "complete" ? "Validado" : decision === "rejected" ? "Con observaciones" : "En revisión"}) · Visibilidad: ${formatVisibleToLabel(visibleTo)}`);
      renderApp();
    });
  }
  function openConfirmToggleExpClosedModal(expId) {
    const exp = getActiveExpediente(expId);
    if (!exp) return;
    const isReopen = !!exp.cerrado;
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="toggleExpClosedBackdrop">
        <div class="procurement-modal" style="width:min(460px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>${isReopen ? "Reabrir expediente" : "Confirmar cierre de expediente"}</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Expediente <b>${exp.id}</b></p>
            </div>
            <button type="button" id="closeToggleExpModalBtn">×</button>
          </div>
          <form id="modalToggleExpForm">
            <div class="procurement-modal-body" style="gap:12px">
              <p style="margin:0;font-size:0.83rem;color:var(--entity-text);line-height:1.5">
                ${isReopen
                  ? `¿Deseas <b>reabrir</b> el expediente <b>${exp.id}</b> para volver a habilitar la gestión operativa de sus fases y suministros?`
                  : `¿Confirmas que deseas <b>cerrar</b> el expediente <b>${exp.id}</b> en este momento? Podrás volver a hacer clic cuando quieras si necesitas reabrirlo.`
                }
              </p>
              ${isReopen ? "" : `
                <p style="margin:0;font-size:0.76rem;color:var(--entity-muted);line-height:1.45">Cerrar es interrumpir el expediente antes de finalizarlo. Las fases quedan como están y no se emite certificado final. Para terminarlo con normalidad, completa la fase 4. Finalización.</p>
                <label style="display:grid;gap:6px;font-size:0.74rem;font-weight:600;color:var(--entity-muted)">
                  Motivo del cierre
                  <select name="motivoCierre" required class="create-exp-select" style="height:36px">
                    <option value="">Elige un motivo…</option>
                    ${MOTIVOS_CIERRE.map(m => `<option value="${m.id}">${m.label}</option>`).join("")}
                  </select>
                </label>
              `}
              <label style="display:grid;gap:6px;font-size:0.74rem;font-weight:600;color:var(--entity-muted)">
                ${isReopen ? "Motivo de la reapertura (opcional)" : "Detalle del cierre (lo verán SOFEIN, el cliente y el proveedor)"}
                <input name="motivo" placeholder="${isReopen ? "Ej: Reapertura para adjuntar adenda complementaria" : "Ej: Adif suspende la obra y el cliente anula el pedido"}" style="height:36px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.8rem" />
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelToggleExpModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">
                ${isReopen ? "Sí, reabrir expediente" : "Sí, cerrar expediente"}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeToggleExpModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelToggleExpModalBtn")?.addEventListener("click", close);
    document.getElementById("toggleExpClosedBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "toggleExpClosedBackdrop") close();
    });

    document.getElementById("modalToggleExpForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const motivo = (form.get("motivo") || "").trim();
      const today = new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" }).replace(/\./g, "");

      if (isReopen) {
        exp.cerrado = false;
        exp.finalizado = false;
        exp.estado = "review";
        exp.fechaCierre = null;
        exp.motivoCierre = null;
        exp.motivoCierreDetalle = "";
        if (exp.faseActual >= PHASES.length - 1) {
          exp.faseActual = PHASES.length - 2; // Gestión del pedido
        }
        SUMINISTROS.filter(s => s.expId === exp.id).forEach(s => {
          if (s.estado === "cerrado") {
            s.estado = "activo";
            if (s.faseActual >= PHASES.length - 1) s.faseActual = PHASES.length - 2;
            s.faseNombre = `${s.faseActual + 1}. ${PHASES[s.faseActual].name}`;
          }
        });
        addExpedienteCambioLog(exp, {
          tipo: "Reapertura",
          suministro: "Expediente",
          titulo: `Expediente ${exp.id} reabierto por SOFEIN Admin`,
          detalle: motivo || "Reapertura administrativa del expediente."
        });
        close();
        showToast(`✓ Expediente ${exp.id} reabierto correctamente.`);
      } else {
        // Cerrar = interrumpir: las fases se quedan donde estaban (no es una finalización)
        const motivoCierre = String(form.get("motivoCierre") || "otro");
        exp.cerrado = true;
        exp.estado = "complete";
        exp.fechaCierre = today;
        exp.motivoCierre = motivoCierre;
        exp.motivoCierreDetalle = motivo;
        SUMINISTROS.filter(s => s.expId === exp.id).forEach(s => {
          if (s.estado === "finalizado") return;
          s.estado = "cerrado";
          s.motivoCierre = motivoCierre;
          s.accionesPendientes = 0;
        });
        addExpedienteCambioLog(exp, {
          tipo: "Cierre de expediente",
          suministro: "Todos",
          titulo: `Expediente ${exp.id} cerrado por SOFEIN Admin: ${getMotivoCierreLabel(exp)}`,
          detalle: motivo || getMotivoCierreLabel(exp)
        });
        pushAutoNotice({
          exp, roles: ["cliente", "proveedor"],
          categoria: "Cierre", tagClass: "rejected",
          titulo: `Expediente ${exp.id} cerrado`,
          descripcion: `Motivo: ${getMotivoCierreLabel(exp)}${motivo ? `. ${motivo}` : ""}`,
          accion: "Ver expediente", tab: "deliverables"
        });
        close();
        showToast(`✓ Expediente ${exp.id} cerrado por SOFEIN Admin.`);
      }
      renderApp();
    });
  }

  function openConfirmToggleSuministroClosedModal(sumId, expId) {
    const sum = SUMINISTROS.find(s => s.id === sumId);
    if (!sum) return;
    const exp = getActiveExpediente(expId || sum.expId);
    const isReopen = sum.estado === "cerrado" || (exp && exp.cerrado);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="toggleSumClosedBackdrop">
        <div class="procurement-modal" style="width:min(460px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>${isReopen ? "Reabrir suministro" : "Confirmar cierre de suministro"}</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${sum.id} · ${sum.tipo}</p>
            </div>
            <button type="button" id="closeToggleSumModalBtn">×</button>
          </div>
          <form id="modalToggleSumForm">
            <div class="procurement-modal-body" style="gap:12px">
              <p style="margin:0;font-size:0.83rem;color:var(--entity-text);line-height:1.5">
                ${isReopen
                  ? `¿Deseas <b>reabrir</b> el suministro <b>${sum.id} (${sum.tipo})</b> para continuar su gestión por fases?`
                  : `¿Confirmas que deseas <b>cerrar</b> el suministro <b>${sum.id} (${sum.tipo})</b>? Si vuelves a hacer clic sobre él podrás reabrirlo.`
                }
              </p>
              <label style="display:grid;gap:6px;font-size:0.74rem;font-weight:600;color:var(--entity-muted)">
                Motivo o anotación para el Registro (opcional)
                <input name="motivo" placeholder="${isReopen ? "Ej: Reapertura de suministro por ajuste de lote" : "Ej: Recepción completada y validada"}" style="height:36px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.8rem" />
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelToggleSumModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">
                ${isReopen ? "Sí, reabrir suministro" : "Sí, cerrar suministro"}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeToggleSumModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelToggleSumModalBtn")?.addEventListener("click", close);
    document.getElementById("toggleSumClosedBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "toggleSumClosedBackdrop") close();
    });

    document.getElementById("modalToggleSumForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const motivo = (form.get("motivo") || "").trim();

      if (isReopen) {
        sum.estado = "activo";
        if (sum.faseActual >= PHASES.length - 1) {
          sum.faseActual = PHASES.length - 2;
        }
        sum.faseNombre = `${sum.faseActual + 1}. ${PHASES[sum.faseActual].name}`;
        if (exp && exp.cerrado) {
          exp.cerrado = false;
          exp.estado = "review";
          exp.fechaCierre = null;
        }
        if (activeDossierSuministroId === sum.id) {
          activeDossierPhase = sum.faseActual;
        }
        addExpedienteCambioLog(exp, {
          tipo: "Reapertura de suministro",
          suministro: sum.id,
          titulo: `Suministro ${sum.id} (${sum.tipo}) reabierto`,
          detalle: motivo || "Suministro reabierto por SOFEIN Admin."
        });
        close();
        showToast(`✓ Suministro ${sum.id} reabierto correctamente.`);
      } else {
        sum.estado = "cerrado";
        sum.faseActual = PHASES.length - 1;
        sum.faseNombre = `${PHASES.length}. ${PHASES[PHASES.length - 1].name}`;
        sum.accionesPendientes = 0;

        if (activeDossierSuministroId === sum.id) {
          activeDossierPhase = PHASES.length - 1;
        }

        const allSum = SUMINISTROS.filter(s => s.expId === exp.id);
        if (allSum.length > 0 && allSum.every(s => s.estado === "cerrado")) {
          exp.cerrado = true;
          exp.estado = "complete";
          exp.faseActual = PHASES.length - 1;
          exp.fechaCierre = "Hoy";
        }
        addExpedienteCambioLog(exp, {
          tipo: "Cierre de suministro",
          suministro: sum.id,
          titulo: `Suministro ${sum.id} (${sum.tipo}) cerrado`,
          detalle: motivo || "Suministro cerrado formalmente por SOFEIN Admin."
        });
        close();
        showToast(`✓ Suministro ${sum.id} cerrado por SOFEIN Admin.`);
      }
      renderApp();
    });
  }

  function openEditDocNoteModal(expId, phaseIdx, slotIdx) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const del = delivMap[phaseIdx] && delivMap[phaseIdx][slotIdx];
    if (!del) return;
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    const currentNote = del.rejectReason || del.notes || "";

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="editDocNoteBackdrop">
        <div class="procurement-modal" style="width:min(480px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Editar Nota del Documento</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${del.name} (${exp.id})</p>
            </div>
            <button type="button" id="closeEditDocNoteBtn">×</button>
          </div>
          <form id="modalEditDocNoteForm">
            <div class="procurement-modal-body" style="gap:12px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                <span>Nota / Comentario en tabla de Documentación ${renderVisibilityHint("quien marques como visible")}</span>
                <textarea name="notes" rows="3" placeholder="Escribe una nota o indicación para este documento..." style="padding:9px 11px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;line-height:1.45">${currentNote}</textarea>
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelEditDocNoteBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Guardar nota</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeEditDocNoteBtn")?.addEventListener("click", close);
    document.getElementById("cancelEditDocNoteBtn")?.addEventListener("click", close);
    document.getElementById("editDocNoteBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "editDocNoteBackdrop") close();
    });

    document.getElementById("modalEditDocNoteForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const newNote = (form.get("notes") || "").trim();
      del.notes = newNote;
      if (del.rejectReason && newNote) {
        del.rejectReason = newNote;
      }
      addExpedienteCambioLog(exp, {
        tipo: "Nota documental",
        suministro: activeDossierSuministroId || "General",
        titulo: `Nota actualizada en "${del.name}"`,
        detalle: newNote || "Nota limpiada."
      });
      close();
      showToast(`✓ Nota actualizada en "${del.name}"`);
      renderApp();
    });
  }

  // Anotación interna (solo SOFEIN) en el registro privado del expediente
  function openAddCambioLogModal(expId) {
    const exp = getActiveExpediente(expId);
    if (!exp || activeRole !== "admin") return;
    const expSuministros = SUMINISTROS.filter(s => s.expId === exp.id);
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const inputStyle = "height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0";

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="addCambioLogBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>${icon("lock", 15)} Añadir anotación interna</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Solo la ve SOFEIN. No aparece al cliente ni al proveedor.</p>
            </div>
            <button type="button" id="closeAddCambioLogBtn">×</button>
          </div>
          <form id="modalAddCambioLogForm">
            <div class="procurement-modal-body" style="gap:12px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Suministro
                <select name="suministro" style="${inputStyle}">
                  <option value="General">Todo el expediente</option>
                  ${expSuministros.map(s => `<option value="${s.id}" ${activeDossierSuministroId === s.id ? "selected" : ""}>${s.id} · ${s.tipo}</option>`).join("")}
                </select>
              </label>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Título
                <input name="titulo" required placeholder="Ej: Llamada con jefe de obra sobre ventana de descarga" style="${inputStyle}" />
              </label>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                <span>Detalle <small class="create-exp-visibility">${icon("lock", 11)} Solo SOFEIN</small></span>
                <textarea name="detalle" rows="3" placeholder="Notas internas de seguimiento…" style="padding:9px 11px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;line-height:1.45"></textarea>
              </label>
              ${renderCreateAttachHTML("anotacion", false)}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelAddCambioLogBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Guardar anotación</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeAddCambioLogBtn")?.addEventListener("click", close);
    document.getElementById("cancelAddCambioLogBtn")?.addEventListener("click", close);
    document.getElementById("addCambioLogBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "addCambioLogBackdrop") close();
    });
    bindCreateAttachments(document.getElementById("modalAddCambioLogForm") || document);

    document.getElementById("modalAddCambioLogForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      addExpedienteCambioLog(exp, {
        tipo: "Anotación interna (SOFEIN)",
        suministro: form.get("suministro") || "General",
        titulo: (form.get("titulo") || "").trim(),
        detalle: (form.get("detalle") || "").trim(),
        soloAdmin: true,
        adjuntos: readCreateAttachments(e.currentTarget.querySelector(".create-attach")).map(a => ({ name: a.nombre, file: a.fileName, fileUrl: a.fileUrl }))
      });
      close();
      showToast(`✓ Anotación interna añadida a ${exp.id}`);
      renderApp();
    });
  }

  function openRejectDeliverableModal(expId, phaseIdx, slotIdx) {
    const exp = getActiveExpediente(expId);
    const del = exp.deliverables[phaseIdx] && exp.deliverables[phaseIdx][slotIdx];
    if (!del) return;
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="rejectDocModalBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Rechazar Documento con Observaciones</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${del.name} (${exp.id})</p>
            </div>
            <button type="button" id="closeRejectDocModalBtn">×</button>
          </div>
          <form id="modalRejectDocForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                <span>Motivo Técnico del Rechazo / Subsanación Requerida ${renderVisibilityHint("SOFEIN y quien subió el documento")}</span>
                <textarea name="motivo" rows="3" required style="padding:10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem">Falta el sello y firma del laboratorio acreditado ENAC en el anexo de resultados de la página 4.</textarea>
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelRejectDocModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit" style="background:#dc2626;border-color:#dc2626">Notificar Rechazo a ${del.owner}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeRejectDocModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelRejectDocModalBtn")?.addEventListener("click", close);
    document.getElementById("rejectDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "rejectDocModalBackdrop") close();
    });

    document.getElementById("modalRejectDocForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const motivo = (form.get("motivo") || "").trim();
      addExpedienteCambioLog(exp, { tipo: "Documentación", suministro: getActiveExpSuministro(exp)?.id || "General", fase: phaseIdx, titulo: `Documento con observaciones: «${del.name}»`, detalle: motivo });
      del.state = "rejected";
      del.rejectReason = motivo;

      NOTICES.unshift({
        id: `AV-0${NOTICES.length + 1}`,
        expId: exp.id,
        categoria: "Documentación Observada",
        tagClass: "warning",
        titulo: `Subsanación requerida en "${del.name}" (${exp.id})`,
        descripcion: `SOFEIN ha rechazado el documento con observaciones: "${motivo}".`,
        fecha: "Hoy, ahora",
        roles: ["admin", del.owner === "Cliente" ? "cliente" : "proveedor"],
        accion: "Subsanar Documento",
        enlace: `#${del.owner === "Cliente" ? "cliente" : "proveedor"}/expedientes/${exp.id}`
      });

      close();
      showToast(`⚠️ Documento rechazado. Se ha enviado aviso de subsanación a ${del.owner}.`);
      renderApp();
    });
  }

  function openInspectDeliverableModal(expId, phaseIdx, slotIdx) {
    const exp = getActiveExpediente(expId);
    const delivMap = getActiveDeliverablesMap(exp);
    const del = delivMap[phaseIdx] && delivMap[phaseIdx][slotIdx];
    if (!del) return;
    const phaseObj = PHASES[phaseIdx] || PHASES[0];
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="inspectDocModalBackdrop">
        <div class="procurement-modal" style="width:min(580px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Auditoría y Trazabilidad Documental</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Expediente ${exp.id} · ${phaseObj.name}</p>
            </div>
            <button type="button" id="closeInspectDocModalBtn">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:14px">
            <div style="padding:16px;border-radius:10px;background:var(--entity-panel-2);border:1px solid var(--entity-line);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:12px">
                <span style="display:grid;place-items:center;width:42px;height:42px;border-radius:8px;background:var(--entity-accent-soft);color:var(--entity-accent)">
                  ${icon("file", 22)}
                </span>
                <div>
                  <strong style="display:block;font-size:0.94rem;color:var(--entity-text)">${del.file || del.name}</strong>
                  <small style="color:var(--entity-muted);font-size:0.75rem">${del.name} · Formato ${del.format}</small>
                </div>
              </div>
              ${getStatusPill(del.state)}
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div style="padding:12px;border-radius:8px;border:1px solid var(--entity-line);background:var(--entity-bg)">
                <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:600">Entidad Emisora / Responsable</span>
                <strong style="display:block;margin-top:4px;font-size:0.84rem;color:var(--entity-text)">${del.owner}</strong>
              </div>
              <div style="padding:12px;border-radius:8px;border:1px solid var(--entity-line);background:var(--entity-bg)">
                <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:600">Sello Temporal de Registro</span>
                <strong style="display:block;margin-top:4px;font-size:0.84rem;color:var(--entity-text)">${del.date || "Registrado"}</strong>
              </div>
            </div>

            <div style="padding:12px 14px;border-radius:8px;border:1px solid var(--entity-line);background:var(--entity-bg)">
              <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:600">Huella Digital de Trazabilidad (Certificado SOFEIN)</span>
              <code style="display:block;margin-top:4px;font-size:0.73rem;color:var(--entity-accent);word-break:break-all">SHA256: 8f94e2c1a04d73b912e85b02c48f19a7d6c31f09e2a4b78c9d01f3a6e4c1928d</code>
            </div>

            ${del.rejectReason ? `
              <div class="slot-rejection-box" style="margin-top:0">
                <div>
                  <strong>Observación Técnica Registrada por SOFEIN:</strong>
                  <p>${del.rejectReason}</p>
                </div>
              </div>
            ` : ""}
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="closeInspectDocFooterBtn">Cerrar</button>
            <button class="admin-primary-button" type="button" id="downloadInspectedDocBtn">${icon("download", 14)} Descargar Original (${del.file})</button>
          </div>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeInspectDocModalBtn")?.addEventListener("click", close);
    document.getElementById("closeInspectDocFooterBtn")?.addEventListener("click", close);
    document.getElementById("inspectDocModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "inspectDocModalBackdrop") close();
    });
    document.getElementById("downloadInspectedDocBtn")?.addEventListener("click", () => {
      close();
      showToast(`Descarga iniciada: ${del.file}`);
    });
  }

  function simulateFileUpload(expId, slotIdx, phaseIdx = activeDossierPhase, isReupload = false) {
    const exp = getActiveExpediente(expId);
    showToast(isReupload ? "Subiendo versión corregida a la ranura..." : "Subiendo entregable a la ranura documental...");
    setTimeout(() => {
      if (exp.deliverables[phaseIdx] && exp.deliverables[phaseIdx][slotIdx]) {
        const suffix = isReupload ? "rev02-subsanado.pdf" : "subido.pdf";
        exp.deliverables[phaseIdx][slotIdx].file = `${exp.deliverables[phaseIdx][slotIdx].name.replace(/[^a-zA-Z0-9]/g, "-")}-${suffix}`;
        exp.deliverables[phaseIdx][slotIdx].state = "review";
        exp.deliverables[phaseIdx][slotIdx].rejectReason = null;
        exp.deliverables[phaseIdx][slotIdx].date = isReupload ? "Hoy, versión subsanada" : "Hoy, recién subido";
        showToast("✓ Archivo subido. Estado actualizado a: 'En revisión por SOFEIN'");
        renderApp();
      }
    }, 500);
  }

  // Registrar (regId vacío) o editar una incidencia/cambio. Solo SOFEIN Admin.
  function openRegistroModal(expId, regId = null) {
    const exp = getActiveExpediente(expId);
    const modalWrap = document.getElementById("modalContainer");
    if (!exp || !modalWrap || activeRole !== "admin") return;
    const reg = regId ? (exp.incidencias || []).find(r => r.id === regId) : null;
    const expSums = SUMINISTROS.filter(s => s.expId === exp.id);
    const defaultSumId = reg ? reg.sumId : (getActiveExpSuministro(exp)?.id || expSums[0]?.id || "");
    const code = reg ? reg.id : nextRegistroId(exp);
    const inputStyle = "height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0";
    const labelStyle = "display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)";
    const areaStyle = "padding:9px 11px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;line-height:1.45;width:100%;box-sizing:border-box;resize:vertical";

    // Valores "igual" de referencia: los del registro (al editar con el mismo suministro) o los actuales del suministro
    const previoFor = sumId => {
      if (reg && reg.sumId === sumId && reg.previo) return reg.previo;
      const s = expSums.find(x => x.id === sumId) || {};
      return { fechaEntrega: s.fechaEntrega || "", fechaEntregaIso: s.fechaEntregaIso || "", unidades: s.unidades || "", presupuesto: s.presupuesto || "" };
    };
    const changeRow = (key, label, type, currentVal, newVal, placeholder) => `
      <div class="reg-change-row" data-reg-change="${key}">
        <span class="reg-change-label">${label}</span>
        <label class="reg-change-opt"><input type="radio" name="${key}_mode" value="igual" ${newVal ? "" : "checked"} /> Igual <em data-reg-current="${key}">(${escHTML(currentVal || "—")})</em></label>
        <label class="reg-change-opt"><input type="radio" name="${key}_mode" value="nuevo" ${newVal ? "checked" : ""} /> Nuevo</label>
        <input name="${key}_valor" type="${type}" value="${escHTML(newVal || "")}" placeholder="${placeholder}" style="${inputStyle};height:34px" ${newVal ? "" : "disabled"} />
      </div>
    `;
    const prev0 = previoFor(defaultSumId);

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="regModalBackdrop">
        <div class="procurement-modal" style="width:min(680px,100%);max-height:92vh;overflow-y:auto">
          <div class="procurement-modal-head">
            <div>
              <h3>${reg ? "Editar Mediación" : "Registrar incidencia/cambio"}</h3>
            </div>
            <button type="button" id="closeRegModalBtn">×</button>
          </div>
          <form id="modalRegForm">
            <div class="procurement-modal-body" style="gap:14px">
              ${reg && (reg.firmaCliente || reg.firmaProveedor) ? `
                <p class="reg-edit-warning">${icon("alert", 14)} Al guardar los cambios se borrarán las firmas actuales y habrá que volver a pedirlas al cliente y al proveedor.</p>
              ` : ""}
              <div style="display:grid;grid-template-columns:140px 1fr;gap:12px">
                <label style="${labelStyle}">
                  Código
                  <input value="${code}" readonly style="${inputStyle};opacity:0.8;cursor:not-allowed;font-family:ui-monospace,monospace" />
                </label>
                <label style="${labelStyle}">
                  Suministro afectado
                  <select name="sumId" required style="${inputStyle}">
                    ${expSums.map(s => `<option value="${s.id}" ${s.id === defaultSumId ? "selected" : ""}>${s.id} · ${escHTML(s.tipo)}${s.descripcion ? ` — ${escHTML(s.descripcion)}` : ""}</option>`).join("")}
                  </select>
                </label>
              </div>
              ${isConvencional(exp) ? `
              <label style="${labelStyle}">
                Parte con la que se registra <small style="font-weight:400">(proceso convencional: cliente y proveedor no se ven; firma solo esa parte)</small>
                <select name="parte" required style="${inputStyle}">
                  <option value="proveedor" ${reg?.parte === "cliente" ? "" : "selected"}>Proveedor</option>
                  <option value="cliente" ${reg?.parte === "cliente" ? "selected" : ""}>Cliente</option>
                </select>
              </label>` : ""}
              <label style="${labelStyle}">
                Título de la incidencia/cambio
                <input name="titulo" required value="${escHTML(reg?.titulo || "")}" placeholder="Ej: Retraso en la expedición del segundo lote" style="${inputStyle}" />
              </label>
              <label style="${labelStyle}">
                <span>Descripción detallada ${renderVisibilityHint("SOFEIN y las partes del registro")}</span>
                <textarea name="descripcion" rows="4" required placeholder="Qué ha ocurrido, quién lo comunica y cómo afecta al suministro…" style="${areaStyle}">${escHTML(reg?.descripcion || "")}</textarea>
              </label>
              <label style="${labelStyle}">
                <span>Solución propuesta por SOFEIN ${renderVisibilityHint("SOFEIN y las partes del registro")}</span>
                <textarea name="solucion" rows="3" required placeholder="Acuerdo que SOFEIN propone a cliente y proveedor…" style="${areaStyle}">${escHTML(reg?.solucion || "")}</textarea>
              </label>
              <div class="reg-change-grid">
                ${changeRow("fecha", "Nueva fecha de entrega", "date", prev0.fechaEntrega, reg?.nuevaFechaEntregaIso, "")}
                ${changeRow("unidades", "Nueva cantidad de unidades", "text", prev0.unidades, reg?.nuevasUnidades, "Ej: 15.000")}
                ${changeRow("presupuesto", "Nuevo presupuesto", "text", prev0.presupuesto, reg?.nuevoPresupuesto, "Ej: 295.000 €")}
              </div>
              ${renderCreateAttachHTML("registro", true)}
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelRegModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} ${reg ? "Guardar y pedir firmas" : "Registrar"}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const form = document.getElementById("modalRegForm");
    const attachBox = form.querySelector(".create-attach");
    bindCreateAttachments(form);
    (reg?.adjuntos || []).forEach(a => addCreateAttachRow(attachBox, null, a));

    form.querySelectorAll(".reg-change-row").forEach(row => {
      const valInput = row.querySelector('input[name$="_valor"]');
      row.querySelectorAll('input[type="radio"]').forEach(radio => radio.addEventListener("change", () => {
        valInput.disabled = radio.value === "igual" && radio.checked;
        if (!valInput.disabled) valInput.focus();
      }));
    });
    form.querySelector('[name="sumId"]').addEventListener("change", e => {
      const p = previoFor(e.target.value);
      form.querySelector('[data-reg-current="fecha"]').textContent = `(${p.fechaEntrega || "—"})`;
      form.querySelector('[data-reg-current="unidades"]').textContent = `(${p.unidades || "—"})`;
      form.querySelector('[data-reg-current="presupuesto"]').textContent = `(${p.presupuesto || "—"})`;
    });

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeRegModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelRegModalBtn")?.addEventListener("click", close);
    document.getElementById("regModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "regModalBackdrop") close();
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(form);
      const valueOf = key => fd.get(`${key}_mode`) === "nuevo" ? (fd.get(`${key}_valor`) || "").trim() || null : null;
      const sumId = fd.get("sumId");
      const target = reg || { id: code, fechaRegistro: todayDocDate(), adendaId: null };
      Object.assign(target, {
        sumId,
        parte: isConvencional(exp) ? (fd.get("parte") === "cliente" ? "cliente" : "proveedor") : null,
        titulo: (fd.get("titulo") || "").trim(),
        descripcion: (fd.get("descripcion") || "").trim(),
        solucion: (fd.get("solucion") || "").trim(),
        previo: previoFor(sumId),
        nuevaFechaEntregaIso: valueOf("fecha"),
        nuevasUnidades: valueOf("unidades"),
        nuevoPresupuesto: valueOf("presupuesto"),
        adjuntos: readCreateAttachments(attachBox).map(a => ({ name: a.nombre, file: a.fileName, fileUrl: a.fileUrl, visibleTo: a.visibleTo }))
      });
      // Registro nuevo o editado: las firmas se (re)piden
      Object.assign(target, {
        firmaCliente: false, firmaClienteFecha: null, firmaClienteUsuario: null,
        firmaProveedor: false, firmaProveedorFecha: null, firmaProveedorUsuario: null
      });
      syncRegistroLegacyFields(target);
      if (!reg) exp.incidencias.unshift(target);

      pushAutoNotice({
        exp, sumId, roles: target.parte ? [target.parte] : ["cliente", "proveedor"],
        categoria: "Incidencia / cambio",
        titulo: reg ? `${target.id} modificado: vuelve a firmarlo` : `SOFEIN ha registrado ${target.id}: pendiente de tu firma`,
        descripcion: target.titulo,
        accion: "Firmar", tab: "incidents"
      });
      addExpedienteCambioLog(exp, {
        tipo: reg ? "Edición de registro" : "Nuevo registro",
        suministro: sumId,
        titulo: `${target.id} ${reg ? "editado (firmas reiniciadas)" : "registrado"} · ${target.titulo}`
      });
      close();
      showToast(reg ? `✓ ${target.id} actualizado. Se han reiniciado las firmas.` : `✓ ${target.id} registrado. Pendiente de firma de cliente y proveedor.`);
      renderApp();
    });
  }

  function openDeleteRegistroModal(expId, regId) {
    const exp = getActiveExpediente(expId);
    const reg = exp ? (exp.incidencias || []).find(r => r.id === regId) : null;
    const modalWrap = document.getElementById("modalContainer");
    if (!reg || !modalWrap || activeRole !== "admin") return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="delRegModalBackdrop">
        <div class="procurement-modal" style="width:min(460px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Eliminar ${reg.id}</h3></div>
            <button type="button" id="closeDelRegModalBtn">×</button>
          </div>
          <div class="procurement-modal-body">
            <p style="margin:0;font-size:0.82rem;color:var(--entity-text)">Se eliminará <b>${reg.id} · ${escHTML(reg.titulo)}</b> del registro de ${exp.id}, con sus firmas. Esta acción no se puede deshacer.</p>
          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="cancelDelRegModalBtn">Cancelar</button>
            <button class="admin-primary-button is-danger" type="button" id="confirmDelRegBtn">${icon("x", 14)} Eliminar</button>
          </div>
        </div>
      </div>
    `;
    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeDelRegModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelDelRegModalBtn")?.addEventListener("click", close);
    document.getElementById("delRegModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "delRegModalBackdrop") close();
    });
    document.getElementById("confirmDelRegBtn")?.addEventListener("click", () => {
      exp.incidencias = exp.incidencias.filter(r => r.id !== reg.id);
      addExpedienteCambioLog(exp, { tipo: "Eliminación de registro", suministro: reg.sumId || "General", titulo: `${reg.id} eliminado · ${reg.titulo}` });
      close();
      showToast(`✓ ${reg.id} eliminado del registro`);
      renderApp();
    });
  }

  function openSignIncidentModal(expId, incId, signerRole) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const exp = getActiveExpediente(expId);
    const inc = exp ? exp.incidencias.find(i => i.id === incId) : null;
    if (!inc || activeRole !== signerRole) return;

    const isCliente = signerRole === "cliente";
    const sum = SUMINISTROS.find(s => s.id === inc.sumId);
    const partyName = isCliente ? exp.cliente : (sum?.proveedor || exp.proveedor || "Proveedor");
    const imp = describeRegistroImpact(inc);

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="signModalBackdrop">
        <div class="procurement-modal" style="width:min(580px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>Firmar ${inc.id}</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">${escHTML(inc.titulo)} · ${exp.id}</p>
            </div>
            <button type="button" id="closeSignModalBtn" aria-label="Cerrar">×</button>
          </div>
          <form id="modalSignForm">
            <div class="procurement-modal-body" style="gap:14px">
              <div class="reg-sign-summary">
                <span class="reg-section-label">Solución propuesta por SOFEIN</span>
                <p>${escHTML(inc.solucion || "")}</p>
                <div class="reg-sign-impacts">
                  <span><b>Plazo:</b> ${imp.plazo}</span>
                  <span><b>Unidades:</b> ${imp.unidades}</span>
                  <span><b>Presupuesto:</b> ${imp.coste}</span>
                </div>
              </div>
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Persona que firma
                <input name="signerUser" required value="${isCliente ? `Luis M. Aranzadi (${partyName})` : `Carlos Mendía (${partyName})`}" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0" />
              </label>
              <label style="display:flex;align-items:flex-start;gap:10px;font-size:0.77rem;line-height:1.5;color:var(--entity-text);cursor:pointer;padding:10px 12px;background:var(--entity-panel-2);border-radius:6px;border:1px solid var(--entity-line)">
                <input type="checkbox" required style="margin-top:2px;accent-color:var(--entity-accent)" />
                <span>Acepto, en representación de <b>${escHTML(partyName)}</b>, la solución y los nuevos términos de este registro.</span>
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelSignModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} Firmar</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeSignModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelSignModalBtn")?.addEventListener("click", close);
    document.getElementById("signModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "signModalBackdrop") close();
    });

    document.getElementById("modalSignForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const user = form.get("signerUser");
      const nowStr = `${todayDocDate()}, ${new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;

      if (isCliente) {
        inc.firmaCliente = true;
        inc.firmaClienteFecha = nowStr;
        inc.firmaClienteUsuario = user;
      } else {
        inc.firmaProveedor = true;
        inc.firmaProveedorFecha = nowStr;
        inc.firmaProveedorUsuario = user;
      }
      addExpedienteCambioLog(exp, { tipo: "Firma de registro", suministro: inc.sumId || "General", titulo: `${roleLabel(signerRole)} firma ${inc.id}`, detalle: `${user} · ${inc.titulo}` });
      syncRegistroLegacyFields(inc);
      const closed = closeRegistroIfSigned(exp, inc);
      pushAutoNotice({
        exp, sumId: inc.sumId, roles: inc.parte ? ["admin"] : ["admin", isCliente ? "proveedor" : "cliente"],
        categoria: "Incidencia / cambio", tagClass: closed ? "complete" : "review",
        titulo: `${roleLabel(signerRole)} ha firmado ${inc.id}`,
        descripcion: closed ? `${inc.titulo}. ${inc.parte ? "Con su firma" : "Con las dos firmas"}, el registro queda cerrado con la ${inc.adendaId}.` : inc.titulo,
        accion: "Ver registro", tab: "incidents"
      });

      close();
      showToast(closed
        ? `✓ ${inc.id} firmado${inc.parte ? "" : " por las dos partes"}. Cerrado con la ${inc.adendaId}.`
        : `✓ ${inc.id} firmado. Pendiente de la firma del ${isCliente ? "proveedor" : "cliente"}.`);
      renderApp();
    });
  }

  function openConsolidatedAddendumModal(expId, incId) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const exp = getActiveExpediente(expId);
    const inc = exp ? exp.incidencias.find(i => i.id === incId) : null;
    if (!inc) return;

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="addendumDocBackdrop">
        <div class="procurement-modal" style="width:min(780px,100%);max-height:92vh;overflow-y:auto">
          <div class="procurement-modal-head">
            <div>
              <h3>Documento Oficial de Adenda Contractual Consolidada</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">Sello Oficial SOFEIN Digital · Trazabilidad Inmutable</p>
            </div>
            <button type="button" id="closeAddendumDocBtn" aria-label="Cerrar">×</button>
          </div>
          
          <div class="procurement-modal-body" style="gap:20px;padding:24px">
            
            <div class="addendum-official-doc">
              <!-- Membrete Oficial -->
              <div class="addendum-doc-header">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                    <span style="font-size:0.75rem;font-weight:800;letter-spacing:0.08em;color:var(--entity-accent);text-transform:uppercase">SOFEIN Digital HQ</span>
                    <span class="dossier-chip" style="font-size:0.68rem;background:rgba(16, 185, 129, 0.12);color:#065F46">Certificado Oficial</span>
                  </div>
                  <h4 style="margin:0 0 4px;font-size:1.15rem;color:var(--entity-text);letter-spacing:-0.02em">
                    ADENDA CONTRACTUAL VINCULANTE AL EXPEDIENTE ${exp.id}
                  </h4>
                  <span style="font-size:0.76rem;color:var(--entity-muted)">Código Registral: <b>${inc.adendaId || "ADENDA-014-01"}</b> · Fecha de emisión: <b>${inc.adendaFecha || "Hoy"}</b></span>
                </div>
                <div style="text-align:right">
                  <span style="display:inline-block;padding:4px 10px;border-radius:4px;background:var(--entity-panel-2);border:1px solid var(--entity-line);font-size:0.72rem;font-family:monospace;font-weight:600">
                    LOTE: ${exp.producto.split(" ")[0]}
                  </span>
                </div>
              </div>

              <!-- Comparecencia -->
              <div class="addendum-doc-clause">
                <h5>1. Comparecencia de las Partes</h5>
                <p>
                  Intervienen en el presente instrumento contractual: de una parte, <b>SOFEIN Digital, S.L.</b>, en calidad de plataforma gestora imparcial y garante del protocolo de suministro; de segunda parte, <b>${exp.cliente}</b>, en calidad de Cliente Contratista principal de obra; y de tercera parte, <b>${exp.proveedor || "Taller Homologado"}</b>, en calidad de Proveedor Industrial Suministrador.
                </p>
              </div>

              <!-- Exposición de Motivos -->
              <div class="addendum-doc-clause">
                <h5>2. Antecedentes y Hechos Sobrevenidos (Registro ${inc.id})</h5>
                <p>
                  Con fecha <b>${inc.fecha}</b> se comunicó formalmente la alteración calificada como <i>"${inc.tipo}"</i> (${inc.categoria}), consistente en: "${inc.descripcion}". Analizado el impacto operativo por el gabinete técnico de SOFEIN, se formuló propuesta de mediación resolutiva.
                </p>
              </div>

              <!-- Cláusulas Vinculantes -->
              <div class="addendum-doc-clause">
                <h5>3. Cláusula Primera — Modificación del Cronograma y Entregas de Vía</h5>
                <p>
                  Las partes pactan formalmente la reestructuración de la entrega en los siguientes términos definitivos: <b>${inc.nuevoPlazoAcordado || "Cronograma reajustado"}</b>. El suministrador se compromete a priorizar la expedición para evitar la alteración del plan de obra.
                </p>
              </div>

              <div class="addendum-doc-clause">
                <h5>4. Cláusula Segunda — Régimen Económico y Precios</h5>
                <p>
                  El régimen económico del expediente se fija en <b>${inc.nuevoCosteAcordado || "Sin alteración económica"}</b>, ratificando las condiciones de pago del Acuerdo Marco original sin sobrecostes indebidos para el constructor.
                </p>
              </div>

              <div class="addendum-doc-clause">
                <h5>5. Cláusula Tercera — Garantías Técnicas y Homologación Adif</h5>
                <p>
                  ${inc.resolucionTecnica || "Se mantiene la obligatoriedad de aportar los certificados de ensayo destructivo de laboratorio conforme a norma europea EN y pliego técnico de Adif para cada partida expedida."}
                </p>
              </div>

              <div class="addendum-doc-clause">
                <h5>6. Cláusula Cuarta — Eficacia Jurídica</h5>
                <p>
                  La presente adenda tiene plenos efectos vinculantes entre las partes, habiendo sido ratificada mediante firma electrónica del cliente y del proveedor en la plataforma SOFEIN.
                </p>
              </div>

              <!-- Cuadro de Firmas Electrónicas Acreditadas -->
              <div class="addendum-signatures-box">
                <div class="addendum-sign-block">
                  <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:700">Validación Garante SOFEIN</span>
                  <strong>${inc.firmaSofeinUsuario || "Ángel Plaza (SOFEIN HQ)"}</strong>
                  <span>✓ Certificado digitalmente</span>
                  <small style="color:var(--entity-muted);font-size:0.68rem">${inc.firmaSofeinFecha || "Fecha de emisión"}</small>
                </div>
                <div class="addendum-sign-block">
                  <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:700">Firma Proveedor</span>
                  <strong>${inc.firmaProveedorUsuario || "Proveedor"}</strong>
                  <span>${inc.firmaProveedor ? "✓ Firma electrónica acreditada" : "⏳ Pendiente de firma"}</span>
                  <small style="color:var(--entity-muted);font-size:0.68rem">${inc.firmaProveedorFecha || "Conforme"}</small>
                </div>
                <div class="addendum-sign-block">
                  <span style="font-size:0.68rem;text-transform:uppercase;color:var(--entity-faint);font-weight:700">Firma Cliente</span>
                  <strong>${inc.firmaClienteUsuario || "Cliente"}</strong>
                  <span>${inc.firmaCliente ? "✓ Firma electrónica acreditada" : "⏳ Pendiente de firma"}</span>
                  <small style="color:var(--entity-muted);font-size:0.68rem">${inc.firmaClienteFecha || "Conforme"}</small>
                </div>
              </div>

              <!-- Huella Criptográfica SHA-256 -->
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:10px;border-top:1px solid var(--entity-line);font-size:0.72rem;color:var(--entity-muted)">
                <span>Huella Digital Inmutable: <code style="font-family:monospace;background:var(--entity-panel-2);padding:2px 6px;border-radius:4px">${inc.adendaHash || "sha256-e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}</code></span>
                <span style="font-weight:600;color:#10B981">✓ Incorporado al Certificado SOFEIN</span>
              </div>
            </div>

          </div>
          <div class="procurement-modal-footer">
            <button class="admin-quiet-button" type="button" id="closeAddendumFooterBtn">Cerrar</button>
            <button class="admin-primary-button" type="button" id="printAddendumBtn">${icon("download", 14)} Imprimir / Guardar Copia PDF</button>
          </div>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeAddendumDocBtn")?.addEventListener("click", close);
    document.getElementById("closeAddendumFooterBtn")?.addEventListener("click", close);
    document.getElementById("addendumDocBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "addendumDocBackdrop") close();
    });
    document.getElementById("printAddendumBtn")?.addEventListener("click", () => {
      document.body.classList.add("printing-modal");
      const cleanup = () => {
        document.body.classList.remove("printing-modal");
        window.removeEventListener("afterprint", cleanup);
      };
      window.addEventListener("afterprint", cleanup);
      window.print();
      setTimeout(cleanup, 2000);
    });
  }

  // Emitir aviso desde un expediente (solo SOFEIN Admin). General → solo Cliente; suministro → Cliente, Proveedor o ambos.
  const NOTICE_PRIORIDADES = {
    normal: { label: "Normal", tagClass: "review" },
    alta: { label: "Alta", tagClass: "warning" },
    urgente: { label: "Urgente", tagClass: "warning" }
  };

  const NOTICE_CATEGORIAS = ["Aviso SOFEIN", "Requerimiento documental", "Plazo / calendario", "Instrucción técnica", "Coordinación", "Información de suministro"];

  // pickExp: desde la bandeja de Avisos se elige el expediente (código y título) y la categoría
  function openEmitExpNoticeModal(expId, { pickExp = false, keep = {} } = {}) {
    const exp = getActiveExpediente(expId || EXPEDIENTES[0]?.id);
    const modalWrap = document.getElementById("modalContainer");
    if (!exp || !modalWrap || activeRole !== "admin") return;
    const expSums = SUMINISTROS.filter(s => s.expId === exp.id);
    const inputStyle = "height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box;min-width:0";
    const labelStyle = "display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)";
    const proveedorOf = sumId => {
      const s = expSums.find(x => x.id === sumId);
      return s && s.proveedor && s.proveedor !== "Por determinar" ? s.proveedor : "";
    };

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="expNoticeModalBackdrop">
        <div class="procurement-modal" style="width:min(560px,100%)">
          <div class="procurement-modal-head">
            <div><h3>Emitir Aviso</h3></div>
            <button type="button" id="closeExpNoticeModalBtn" aria-label="Cerrar">×</button>
          </div>
          <form id="modalExpNoticeForm">
            <div class="procurement-modal-body" style="gap:14px">
              <div style="display:grid;grid-template-columns:${pickExp ? "1fr" : "minmax(0,0.8fr) minmax(0,1.2fr)"};gap:12px">
                <label style="${labelStyle}">
                  Expediente
                  ${pickExp ? `
                    <select name="expId" style="${inputStyle}">
                      ${EXPEDIENTES.map(e => `<option value="${e.id}" ${e.id === exp.id ? "selected" : ""}>${e.id} · ${escHTML(getExpVisualMeta(e).tituloGenerico)}</option>`).join("")}
                    </select>
                  ` : `<input value="${exp.id}" readonly style="${inputStyle};opacity:0.8;cursor:not-allowed;font-family:ui-monospace,monospace" />`}
                </label>
                <label style="${labelStyle}">
                  Suministro
                  <select name="sumId" style="${inputStyle}">
                    <option value="">General del expediente</option>
                    ${expSums.map(s => `<option value="${s.id}">${s.id} · ${escHTML(s.tipo)}</option>`).join("")}
                  </select>
                </label>
              </div>
              <fieldset class="exp-notice-recipients">
                <legend>Destinatarios</legend>
                <label><input type="radio" name="destino" value="cliente" checked /> Cliente <em>${escHTML(exp.cliente)}</em></label>
                <label data-needs-sum><input type="radio" name="destino" value="proveedor" disabled /> Proveedor <em data-proveedor-name></em></label>
                <label data-needs-sum><input type="radio" name="destino" value="ambos" disabled /> Ambos</label>
                <p class="exp-notice-hint" data-general-hint>Un aviso general del expediente solo puede ir al cliente, porque puede haber varios proveedores.</p>
              </fieldset>
              ${pickExp ? `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                  <label style="${labelStyle}">
                    Categoría
                    <select name="categoria" style="${inputStyle}">
                      ${NOTICE_CATEGORIAS.map(c => `<option value="${escHTML(c)}" ${keep.categoria === c ? "selected" : ""}>${escHTML(c)}</option>`).join("")}
                    </select>
                  </label>
                  <label style="${labelStyle}">
                    Prioridad (opcional)
                    <select name="prioridad" style="${inputStyle}">
                      ${Object.entries(NOTICE_PRIORIDADES).map(([k, p]) => `<option value="${k}" ${keep.prioridad === k ? "selected" : ""}>${p.label}</option>`).join("")}
                    </select>
                  </label>
                </div>
              ` : ""}
              <label style="${labelStyle}">
                Título del aviso
                <input name="titulo" required placeholder="Ej: Confirmar ventana de descarga en obra" value="${escHTML(keep.titulo || "")}" style="${inputStyle}" />
              </label>
              ${pickExp ? "" : `
                <label style="${labelStyle}">
                  Prioridad (opcional)
                  <select name="prioridad" style="${inputStyle}">
                    ${Object.entries(NOTICE_PRIORIDADES).map(([k, p]) => `<option value="${k}">${p.label}</option>`).join("")}
                  </select>
                </label>
              `}
              <label style="${labelStyle}">
                <span>Descripción del aviso ${renderVisibilityHint("el destinatario y SOFEIN")}</span>
                <textarea name="descripcion" rows="4" required placeholder="Qué debe saber o hacer el destinatario…" style="padding:9px 11px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;line-height:1.45;resize:vertical">${escHTML(keep.descripcion || "")}</textarea>
              </label>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelExpNoticeModalBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("inbox", 14)} Emitir Aviso</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const form = document.getElementById("modalExpNoticeForm");
    const sumSelect = form.querySelector('[name="sumId"]');
    const syncRecipients = () => {
      const isGeneral = !sumSelect.value;
      form.querySelectorAll("[data-needs-sum] input").forEach(inp => { inp.disabled = isGeneral; });
      form.querySelectorAll("[data-needs-sum]").forEach(l => l.classList.toggle("is-disabled", isGeneral));
      form.querySelector("[data-general-hint]").style.display = isGeneral ? "" : "none";
      form.querySelector("[data-proveedor-name]").textContent = isGeneral ? "" : (proveedorOf(sumSelect.value) || "por asignar");
      if (isGeneral) form.querySelector('input[name="destino"][value="cliente"]').checked = true;
    };
    sumSelect.addEventListener("change", syncRecipients);
    syncRecipients();
    form.querySelector('[name="expId"]')?.addEventListener("change", e => {
      const fd = new FormData(form);
      openEmitExpNoticeModal(e.target.value, {
        pickExp: true,
        keep: { titulo: fd.get("titulo"), descripcion: fd.get("descripcion"), categoria: fd.get("categoria"), prioridad: fd.get("prioridad") }
      });
    });

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeExpNoticeModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelExpNoticeModalBtn")?.addEventListener("click", close);
    document.getElementById("expNoticeModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "expNoticeModalBackdrop") close();
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(form);
      const sumId = fd.get("sumId") || null;
      const destino = sumId ? fd.get("destino") : "cliente";
      const prioridad = NOTICE_PRIORIDADES[fd.get("prioridad")] ? fd.get("prioridad") : "normal";
      const sum = sumId ? expSums.find(s => s.id === sumId) : null;
      const roles = ["admin", ...(destino === "ambos" ? ["cliente", "proveedor"] : [destino])];

      NOTICES.unshift({
        id: `AV-${Date.now()}`,
        expId: exp.id,
        sumId,
        suministro: sum ? `${sum.num} · ${sum.tipo}` : "General del Expediente",
        categoria: (() => {
          const base = (pickExp && fd.get("categoria")) || "Aviso SOFEIN";
          return prioridad === "normal" ? base : `${base} · ${NOTICE_PRIORIDADES[prioridad].label}`;
        })(),
        prioridad,
        tagClass: NOTICE_PRIORIDADES[prioridad].tagClass,
        titulo: (fd.get("titulo") || "").trim(),
        descripcion: (fd.get("descripcion") || "").trim(),
        fecha: "Hoy, recién emitido",
        roles,
        accion: "Ver expediente",
        enlace: `#${activeRole}/expedientes/${exp.id}?tab=comms`
      });
      close();
      addExpedienteCambioLog(exp, { tipo: "Aviso emitido", suministro: sumId || "General", titulo: `Aviso a ${destino === "ambos" ? "cliente y proveedor" : destino}: ${(fd.get("titulo") || "").trim()}`, detalle: NOTICE_PRIORIDADES[prioridad].label });
      const destLabel = destino === "ambos" ? "cliente y proveedor" : destino;
      showToast(`✓ Aviso emitido al ${destLabel === "cliente y proveedor" ? "cliente y al proveedor" : destLabel}`);
      renderApp();
    });
  }

  // Fila de teléfono del formulario de cliente/proveedor (la primera no se puede quitar)
  function renderPhoneInputRow(value = "", first = false) {
    return `
      <div class="dir-phone-row">
        <input name="telefono" type="tel" value="${String(value).replace(/"/g, '&quot;')}" placeholder="Ej: +34 945 393 210" aria-label="Teléfono" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
        ${first ? "" : `<button type="button" class="dir-phone-remove" data-remove-phone aria-label="Quitar teléfono">${icon("x", 12)}</button>`}
      </div>
    `;
  }

  /* ---------- Altas, cambios de nombre y bajas en Clientes, Proveedores, catálogos y Suministros ---------- */
  const maxIdNum = list => list.reduce((m, x) => Math.max(m, parseInt(String(x.id).split("-")[1], 10) || 0), 0);
  const nextDirId = (list, prefix) => `${prefix}-${String(maxIdNum(list) + 1).padStart(2, "0")}`;

  // El nombre va copiado en estudios, expedientes y suministros: al cambiarlo se actualiza también ahí
  function renameEntityInRecords(kind, antes, ahora) {
    if (!antes || antes === ahora) return;
    [...EXPEDIENTES, ...SUMINISTROS].forEach(r => { if (r[kind] === antes) r[kind] = ahora; });
    if (kind !== "proveedor") return;
    EXPEDIENTES.forEach(e => (e.servicios || []).forEach(x => { if (x.cobra === antes) x.cobra = ahora; }));
    EXPEDIENTES.forEach(e => (e.ofertaSofein?.versiones || []).forEach(v => v.lineas.forEach(l => { if (l.proveedorNombre === antes) l.proveedorNombre = ahora; })));
    SUMINISTROS.forEach(s => {
      const m = s.matching;
      if (!m) return;
      if (m.proveedorAdjudicado === antes) m.proveedorAdjudicado = ahora;
      if (m.ofertaSofein && m.ofertaSofein.proveedorNombre === antes) m.ofertaSofein.proveedorNombre = ahora;
      Object.values(m.cotizaciones || {}).forEach(q => { if (q.nombre === antes) q.nombre = ahora; });
      (s.servicios || []).forEach(x => { if (x.cobra === antes) x.cobra = ahora; });
    });
  }

  // Estudios y expedientes que usan una ficha: mientras haya alguno, no se puede eliminar
  function getRecordUses(kind, item) {
    const uses = new Map();
    const add = (s, exp) => {
      if (!exp) { uses.set(s.id, { label: `${s.id} · ${s.tipo}`, sub: "Suministro sin estudio", go: "#admin/suministros" }); return; }
      const enExp = s ? sumPageOf(s, exp) === "expediente" : phasePageOf(exp.faseActual ?? 0) === "expediente";
      uses.set(exp.id + enExp, { label: exp.id, sub: `${enExp ? "Expediente" : "Estudio"} · ${exp.tituloGenerico || exp.producto || ""}`, go: `#admin/${enExp ? "expedientes" : "estudios"}/${exp.id}` });
    };
    const expOf = s => EXPEDIENTES.find(e => e.id === s.expId) || null;
    if (kind === "cliente") EXPEDIENTES.filter(e => e.cliente && sameEntity(e.cliente, item.nombre)).forEach(e => add(SUMINISTROS.find(s => s.expId === e.id), e));
    else if (kind === "suministro") { const e = expOf(item); if (e) add(item, e); }
    else SUMINISTROS.forEach(s => {
      const exp = expOf(s);
      const m = exp ? ensureSuministroMatching(exp, s) : null;
      const usa = kind === "proveedor" ? (s.proveedor && s.proveedor !== "Por determinar" && sameEntity(s.proveedor, item.nombre)) || !!(m && m.cotizaciones[item.id])
        : kind === "productos" ? sameText(s.tipo, prodTipo(item)) && (!prodSubtipo(item) || sameText(s.subtipo, prodSubtipo(item)) || (!s.subtipo && String(s.descripcion || "").toLowerCase().includes(prodSubtipo(item).toLowerCase())))
        : !!m && ((m.requisitosExigidosCliente || []).includes(item.nombre) || Object.values(m.cotizaciones).some(q => (q.conformidades || []).includes(item.nombre)));
      if (usa) add(s, exp);
    });
    return [...uses.values()];
  }

  // Pide confirmación o, si la ficha está en uso, explica por qué no se puede eliminar y enlaza dónde se usa
  function openDeleteRecordModal(kind, item, { nombre, extra = "", onDelete }) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;
    const uses = getRecordUses(kind, item);
    const blocked = uses.length > 0;
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="deleteRecordBackdrop">
        <div class="procurement-modal" style="width:min(500px,100%)" role="dialog" aria-modal="true" aria-labelledby="deleteRecordTitle">
          <div class="procurement-modal-head">
            <div><h3 id="deleteRecordTitle">${blocked ? "No se puede eliminar" : "Eliminar"} «${escHTML(nombre)}»</h3></div>
            <button type="button" data-delete-close aria-label="Cerrar">×</button>
          </div>
          <div class="procurement-modal-body" style="gap:12px">
            ${blocked ? `
              <p class="delete-record-text">Está en ${uses.length === 1 ? "este registro" : `estos ${uses.length} registros`}. Solo se pueden eliminar fichas sin estudios ni expedientes.</p>
              <ul class="delete-record-uses">
                ${uses.slice(0, 6).map(u => `<li><a href="${u.go}" data-delete-close><strong>${escHTML(u.label)}</strong><span>${escHTML(u.sub)}</span></a></li>`).join("")}
                ${uses.length > 6 ? `<li class="is-more">y ${uses.length - 6} más</li>` : ""}
              </ul>` : `<p class="delete-record-text">No tiene estudios ni expedientes. ${extra}Esta acción no se puede deshacer.</p>`}
          </div>
          <div class="procurement-modal-footer">
            ${blocked ? `<button class="admin-primary-button" type="button" data-delete-close>Entendido</button>` : `
              <button class="admin-quiet-button" type="button" data-delete-close>Cancelar</button>
              <button class="admin-primary-button is-danger" type="button" id="confirmDeleteRecordBtn">${icon("x", 14)} Eliminar</button>`}
          </div>
        </div>
      </div>`;
    const close = () => { modalWrap.innerHTML = ""; };
    modalWrap.querySelectorAll("[data-delete-close]").forEach(b => b.addEventListener("click", close));
    document.getElementById("deleteRecordBackdrop")?.addEventListener("click", e => { if (e.target.id === "deleteRecordBackdrop") close(); });
    document.getElementById("confirmDeleteRecordBtn")?.addEventListener("click", () => {
      close();
      onDelete();
      showToast(`✓ «${nombre}» eliminado`);
      renderApp();
    });
    modalWrap.querySelector(".procurement-modal-footer button")?.focus();
  }

  function deleteDirEntity(kind, id) {
    const list = kind === "proveedor" ? DIRECTORIO_PROVEEDORES : DIRECTORIO_CLIENTES;
    const item = list.find(x => x.id === id);
    if (!item || activeRole !== "admin") return;
    openDeleteRecordModal(kind, item, {
      nombre: item.nombre,
      onDelete: () => {
        list.splice(list.indexOf(item), 1);
        if (kind !== "proveedor") return;
        // Sale también de las preselecciones en las que aún no se le había pedido oferta
        SUMINISTROS.forEach(({ matching: m }) => {
          if (!m) return;
          ["proveedoresRecomendados", "proveedoresPreseleccionadosPorAdmin", "proveedoresSeleccionadosPorCliente", "solicitudSofein"].forEach(k => {
            if (Array.isArray(m[k])) m[k] = m[k].filter(x => x !== id);
          });
        });
      }
    });
  }

  // Con ofertas pedidas o contrato, los datos del suministro ya son un compromiso: solo se tocan las notas internas
  const isSumDatosFijos = (exp, sum) => !!exp && ((sum.faseActual ?? 0) > 1 || ((sum.faseActual ?? 0) === 1 && Object.keys(ensureSuministroMatching(exp, sum).cotizaciones).length > 0));
  // Estudios en los que todavía cabe otro suministro
  const getEstudiosAbiertos = () => EXPEDIENTES.filter(e => !e.cerrado && e.origen !== "directo" && (e.faseActual ?? 0) <= 1 && !(isConvencional(e) && e.ofertaSofein));

  // Alta y edición de un suministro desde la página Suministros (solo SOFEIN)
  function openSuministroModal(sum = null) {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap || activeRole !== "admin") return;
    const exp = sum ? EXPEDIENTES.find(e => e.id === sum.expId) || null : null;
    const fijo = sum ? isSumDatosFijos(exp, sum) : false;
    const tipos = uniqueTexts(getActiveProductos().map(prodTipo));
    const tipo = sum ? sum.tipo : (tipos.find(t => !sameText(t, "Otros")) || "Otros");
    const dis = fijo ? "disabled" : "";
    const unidad = getUnidadInfo(tipo);
    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="sumModalBackdrop">
        <div class="procurement-modal" style="width:min(680px,100%)" role="dialog" aria-modal="true" aria-labelledby="sumModalTitle">
          <div class="procurement-modal-head">
            <div><h3 id="sumModalTitle">${sum ? `Editar ${sum.id}` : "Nuevo suministro"}</h3></div>
            <button type="button" data-sum-close aria-label="Cerrar">×</button>
          </div>
          <form id="sumModalForm">
            <div class="procurement-modal-body sum-modal-body">
              ${fijo ? `<p class="sum-modal-aviso">${icon("lock", 13)} Este suministro ya tiene ofertas pedidas o contrato, así que aquí solo puedes cambiar las notas internas.</p>` : ""}
              <div class="suministro-item sum-modal-item">
                <div class="create-exp-grid-3 is-even">
                  <label class="create-exp-label">Tipo de suministro
                    <select name="tipo" class="create-exp-select" data-sum-tipo ${dis}>${renderProductoOptions()}${tipos.some(t => sameText(t, tipo)) ? "" : optionHTML(tipo)}</select>
                  </label>
                  <div class="create-exp-field">
                    <label class="create-exp-label">Subtipo<select class="create-exp-select" data-sum-subtipo ${dis}></select></label>
                    <small class="create-especial-hint" hidden>Descríbelo en las especificaciones.</small>
                    ${renderNuevoValorHTML("subtipo", "Nombre del nuevo subtipo")}
                  </div>
                  <div class="create-exp-field">
                    <label class="create-exp-label">Detalle<select class="create-exp-select" data-sum-detalle ${dis}></select></label>
                    ${renderNuevoValorHTML("detalle", "Nombre del nuevo detalle")}
                  </div>
                </div>
                <div class="create-exp-grid-3 is-even">
                  <label class="create-exp-label"><span data-unidad-label>${unidad.label}</span>
                    <input name="suministro_unidades" class="create-exp-input" required value="${escHTML(sum?.unidades || "")}" placeholder="Ej: ${unidad.ejemplo}" data-unidad-tipo="${escHTML(tipo)}" ${dis} />
                  </label>
                  <label class="create-exp-label">Fecha solicitada
                    <input name="fecha" type="date" class="create-exp-input" value="${sum ? sum.fechaEntregaIso || "" : getDefaultFechaSolicitada()}" ${dis} />
                  </label>
                  <label class="create-exp-label">Estudio
                    ${exp ? `<input class="create-exp-input" value="${exp.id}" disabled />` : `
                    <select name="expId" class="create-exp-select">
                      <option value="">Sin estudio todavía</option>
                      ${getEstudiosAbiertos().map(e => `<option value="${e.id}">${e.id} · ${escHTML(e.tituloGenerico || e.producto || "")}</option>`).join("")}
                    </select>`}
                  </label>
                </div>
                <label class="create-exp-label"><span>Especificaciones ${renderVisibilityHint("SOFEIN, el cliente y los proveedores a los que se pida oferta")}</span>
                  <textarea name="especificaciones" class="create-exp-input create-exp-textarea" rows="3" data-spec-suggest ${dis}>${escHTML(sum ? sum.especificaciones || sum.descripcion || "" : "")}</textarea>
                </label>
                <label class="create-exp-label"><span>Notas internas ${SOLO_SOFEIN_TAG}</span>
                  <textarea name="notasInternas" class="create-exp-input create-exp-textarea is-short" rows="2">${escHTML(sum?.notasInternas || "")}</textarea>
                </label>
              </div>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" data-sum-close>Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("check", 14)} ${sum ? "Guardar cambios" : "Crear suministro"}</button>
            </div>
          </form>
        </div>
      </div>`;

    const row = modalWrap.querySelector(".sum-modal-item");
    const form = document.getElementById("sumModalForm");
    const tipoSel = row.querySelector("[data-sum-tipo]");
    tipoSel.value = Array.from(tipoSel.options).find(o => sameText(o.value, tipo))?.value || tipo;
    refreshRowProducto(row, { subtipo: sum?.subtipo || "", detalle: sum?.detalle || "" });
    if (fijo) row.querySelector("[data-sum-detalle]").disabled = true;
    const close = () => { modalWrap.innerHTML = ""; };
    modalWrap.querySelectorAll("[data-sum-close]").forEach(b => b.addEventListener("click", close));
    row.addEventListener("change", e => {
      if (e.target.matches("[data-sum-tipo]")) refreshRowProducto(row);
      else if (e.target.matches("[data-sum-subtipo]")) refreshRowProducto(row, { subtipo: e.target.value });
      else if (e.target.matches("[data-sum-detalle]")) refreshRowProducto(row, { subtipo: row.querySelector("[data-sum-subtipo]").value, detalle: e.target.value });
      else if (e.target.name === "suministro_unidades") e.target.value = cantidadTexto(e.target.value, tipoSel.value);
    });
    const addNuevo = kind => {
      const p = readRowProducto(row);
      if (!p[kind]) return;
      addProductoToCatalog(p.tipo, p.subtipo, p.detalle);
      refreshRowProducto(row, p);
    };
    row.addEventListener("click", e => {
      const kind = e.target.closest(".create-nuevo")?.dataset.nuevo;
      if (e.target.closest("[data-nuevo-add]")) addNuevo(kind);
      else if (e.target.closest("[data-nuevo-cancel]")) refreshRowProducto(row, kind === "detalle" ? { subtipo: readRowProducto(row).subtipo } : {});
    });
    row.addEventListener("keydown", e => {
      const box = e.target.closest(".create-nuevo");
      if (e.key !== "Enter" || !box || e.target.tagName !== "INPUT") return;
      e.preventDefault();
      addNuevo(box.dataset.nuevo);
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const notas = form.elements.notasInternas.value.trim();
      if (fijo) {
        sum.notasInternas = notas;
      } else {
        const p = readRowProducto(row);
        if (row.querySelector(".create-nuevo:not([hidden])")) addProductoToCatalog(p.tipo, p.subtipo, p.detalle);
        const espec = form.elements.especificaciones.value.trim();
        const unidades = cantidadTexto(form.elements.suministro_unidades.value, p.tipo);
        const iso = form.elements.fecha.value;
        const tipoAntes = sum ? sum.tipo : p.tipo;
        const target = sum || createSuministroSuelto();
        Object.assign(target, p, {
          especificaciones: espec,
          descripcion: uniqueTexts([p.subtipo, p.detalle, espec]).join(" · "),
          unidades, unidadesNum: parseCantidad(unidades) || 1, notasInternas: notas,
          fechaEntregaIso: iso, fechaEntrega: iso ? formatIsoDateEs(iso) : "Sin fecha"
        });
        if (!sameText(tipoAntes, p.tipo)) delete target.matching; // otro producto, otros proveedores
        const destino = EXPEDIENTES.find(x => x.id === form.elements.expId?.value);
        if (destino) addSuministroToEstudio(target, destino);
        else if (exp) addExpedienteCambioLog(exp, { tipo: "Alcance", suministro: target.id, fase: 0, titulo: `SOFEIN actualiza los datos de ${target.id}`, detalle: `${productoLabel(target)} · ${unidades}` });
        sum = sum || target;
      }
      close();
      showToast(`✓ ${sum.id} guardado`);
      renderApp();
    });
  }

  function createSuministroSuelto() {
    const n = String(maxIdNum(SUMINISTROS) + 1).padStart(2, "0");
    const s = { id: `SUM-${n}`, num: n, subtipo: "", detalle: "", presupuesto: null, adjunto: null, expId: "", proveedor: "Por determinar", cliente: "", destino: "", ano: new Date().getFullYear(), faseActual: 0, faseNombre: "", accionesPendientes: 0, estado: "activo" };
    SUMINISTROS.unshift(s);
    return s;
  }

  // Al entrar en un estudio, el suministro toma su cliente, su destino y su fase
  function addSuministroToEstudio(sum, exp) {
    const otros = SUMINISTROS.filter(s => s.expId === exp.id && s !== sum);
    // Con un solo suministro la documentación era la del estudio: pasa a ser también la de ese suministro
    if (otros.length === 1 && !otros[0].deliverables) otros[0].deliverables = exp.deliverables;
    const fase = exp.estado === "pending_validation" ? 0 : 1;
    Object.assign(sum, { expId: exp.id, cliente: exp.cliente, destino: exp.destinatarioFinal, faseActual: fase, faseNombre: `${PHASES[fase].num}. ${PHASES[fase].name}` });
    if (otros.length) sum.deliverables = { 0: (exp.deliverables[0] || []).filter(d => d.scope === "General").map(d => ({ ...d })), 1: [], 2: [], 3: [], 4: [] };
    exp.numSuministros = otros.length + 1;
    addExpedienteCambioLog(exp, { tipo: "Alcance", suministro: sum.id, fase: 0, titulo: `SOFEIN añade ${sum.id} al estudio`, detalle: `${productoLabel(sum)} · ${sum.unidades}` });
    pushAutoNotice({ exp, sumId: sum.id, roles: ["cliente"], categoria: "Alcance", titulo: `SOFEIN ha añadido ${sum.id} (${sum.tipo}) a tu estudio`, descripcion: `${sum.unidades}${sum.descripcion ? ` · ${sum.descripcion}` : ""}`, accion: "Ver estudio" });
  }

  function deleteSuministro(id) {
    const sum = SUMINISTROS.find(s => s.id === id);
    if (!sum || activeRole !== "admin") return;
    openDeleteRecordModal("suministro", sum, { nombre: `${sum.id} · ${sum.tipo}`, onDelete: () => SUMINISTROS.splice(SUMINISTROS.indexOf(sum), 1) });
  }

  /* ---------- Especificaciones ya usadas: se proponen al escribir ---------- */
  function getSpecSuggestions(area) {
    const row = area.closest(".suministro-item");
    if (!row) return [];
    const { tipo, subtipo } = readRowProducto(row);
    const words = area.value.toLowerCase().split(/\s+/).filter(Boolean);
    const propias = activeRole === "cliente" ? getSuministrosForRole("cliente") : SUMINISTROS;
    const mismas = propias.filter(s => sameText(s.tipo, tipo));
    const orden = [...mismas.filter(s => subtipo && sameText(s.subtipo, subtipo)), ...mismas];
    return uniqueTexts(orden.map(s => (s.especificaciones || s.descripcion || "").trim()))
      .filter(t => !sameText(t, area.value) && words.every(w => t.toLowerCase().includes(w))).slice(0, 4);
  }
  function showSpecSuggestions(area) {
    document.querySelectorAll(".spec-suggest").forEach(x => x.remove());
    const list = getSpecSuggestions(area);
    if (!list.length) return;
    const box = document.createElement("div");
    box.className = "spec-suggest";
    box.innerHTML = `<small>Especificaciones ya usadas</small>${list.map(t => `<button type="button" data-spec="${escHTML(t)}">${escHTML(t)}</button>`).join("")}`;
    box.addEventListener("mousedown", e => e.preventDefault()); // el clic no debe quitar el foco antes de elegir
    box.addEventListener("click", e => {
      e.preventDefault();
      const b = e.target.closest("[data-spec]");
      if (!b) return;
      area.value = b.dataset.spec;
      area.focus();
      area.dispatchEvent(new Event("input", { bubbles: true }));
      box.remove();
    });
    area.after(box);
  }
  ["focusin", "input"].forEach(ev => document.addEventListener(ev, e => {
    if (e.target.matches?.("[data-spec-suggest]")) showSpecSuggestions(e.target);
  }));
  document.addEventListener("focusout", e => {
    if (!e.target.matches?.("[data-spec-suggest]")) return;
    setTimeout(() => { if (!document.activeElement?.closest(".spec-suggest")) document.querySelectorAll(".spec-suggest").forEach(x => x.remove()); }, 0);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !document.querySelector(".spec-suggest")) return;
    document.querySelectorAll(".spec-suggest").forEach(x => x.remove());
  });

  function openAddOrEditEntityModal(entityToEdit = null, defaultType = "proveedor") {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    const isEdit = !!entityToEdit;
    const targetType = isEdit ? (entityToEdit.id && entityToEdit.id.startsWith("CLI") ? "cliente" : "proveedor") : defaultType;

    // Título limpio sin subtítulo
    const modalTitle = isEdit 
      ? (targetType === "proveedor" ? "Editar proveedor" : "Editar cliente")
      : "Añadir cliente o proveedor";

    // Conformidades disponibles: catálogo de conformidades SOFEIN + ya asignadas
    const catalogConfList = getActiveConformidades().map(c => c.nombre);
    const initialConf = entityToEdit?.conformidades || entityToEdit?.homologaciones || (isEdit ? [] : ["ISO 9001", "ISO 14001"]);
    const allConfOptions = Array.from(new Set([...catalogConfList, ...initialConf]));

    // Suministros iniciales y condiciones por suministro
    const rawInitialSums = entityToEdit?.suministros || (entityToEdit?.materiales ? [entityToEdit.materiales] : []);
    const initialSums = isEdit ? getGenericSuministrosList(rawInitialSums) : [];
    const selectedSuministrosSet = new Set(initialSums);

    // Mapa de condiciones por suministro
    const suministrosCondMap = {};
    const existingCondMap = entityToEdit?.suministrosCondiciones || {};
    GENERIC_SUMINISTROS.forEach(s => {
      suministrosCondMap[s] = {
        leadTime: existingCondMap[s]?.leadTime || (entityToEdit?.leadTimeMedio && initialSums.includes(s) ? entityToEdit.leadTimeMedio : ""),
        condicionesPago: existingCondMap[s]?.condicionesPago || (entityToEdit?.condicionesPago && initialSums.includes(s) ? entityToEdit.condicionesPago : ""),
        conformidades: [...(existingCondMap[s]?.conformidades || [])]
      };
    });

    const selectedConformidadesSet = new Set(initialConf);

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="addEntityModalBackdrop">
        <div class="procurement-modal" style="width:min(600px,100%)">
          <div class="procurement-modal-head" style="padding:18px 24px">
            <h3 style="margin:0;font-size:1.15rem;font-weight:600">${modalTitle}</h3>
            <button type="button" id="closeAddEntityModalBtn" aria-label="Cerrar">×</button>
          </div>
          <form id="modalAddEntityForm">
            <div class="procurement-modal-body" style="gap:16px;max-height:calc(85vh - 130px);overflow-y:auto;overflow-x:hidden;padding:20px 24px;box-sizing:border-box">
              
              <!-- Tipo -->
              <div style="display:grid;gap:6px">
                <label style="font-size:0.75rem;font-weight:600;color:var(--entity-muted)">Tipo <span style="color:#ef4444">*</span></label>
                <select id="entityTypeSelect" name="tipo" ${isEdit ? "disabled" : ""} required style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box">
                  <option value="proveedor" ${targetType === "proveedor" ? "selected" : ""}>Proveedor</option>
                  <option value="cliente" ${targetType === "cliente" ? "selected" : ""}>Cliente</option>
                </select>
                ${isEdit ? `<input type="hidden" name="tipo" value="${targetType}">` : ''}
              </div>

              <!-- Razón Social / Nombre (Obligatorio) y CIF (Opcional) -->
              <div style="display:grid;grid-template-columns:1fr 140px;gap:12px">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  <span>Razón Social / Nombre <span style="color:#ef4444">*</span></span>
                  <input name="nombre" required value="${(entityToEdit?.nombre || '').replace(/"/g, '&quot;')}" placeholder="Ej: Aceros Ferroviarios, S.L." style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  CIF
                  <input name="cif" value="${(entityToEdit?.cif || '').replace(/"/g, '&quot;')}" placeholder="Ej: B-48192837" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
              </div>

              <!-- Sede (Opcional) -->
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Sede / Fábrica principal
                <input name="sede" value="${(entityToEdit?.sede || '').replace(/"/g, '&quot;')}" placeholder="Ej: Amurrio (Álava) / Bilbao" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
              </label>

              <!-- Email y Teléfono (Opcionales) -->
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Email de contacto
                  <input name="email" type="email" value="${(entityToEdit?.email || entityToEdit?.contacto || '').replace(/"/g, '&quot;')}" placeholder="contacto@empresa.es" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
                <div style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted);align-content:start">
                  Teléfono de contacto
                  <div class="dir-phone-inputs" id="dirPhoneInputs">
                    ${(getTelefonos(entityToEdit).length ? getTelefonos(entityToEdit) : [""]).map((t, i) => renderPhoneInputRow(t, i === 0)).join("")}
                  </div>
                  <button type="button" class="dir-phone-add" id="dirPhoneAddBtn">${icon("plus", 12)} Añadir otro teléfono</button>
                </div>
              </div>

              <!-- CAMPOS DE PROVEEDOR -->
              <div id="proveedorFields" style="display:${targetType === 'proveedor' ? 'grid' : 'none'};gap:16px">
                
                <!-- Dropdown de Suministros -->
                <div style="display:grid;gap:6px">
                  <label style="font-size:0.75rem;font-weight:600;color:var(--entity-muted)">Suministros</label>
                  <div class="dir-multiselect-wrap" id="wrapDropSuministros">
                    <div class="dir-multiselect-box" id="btnDropSuministros" tabindex="0">
                      <div class="dir-multiselect-tags" id="tagsSelectedSuministros"></div>
                      <span style="color:var(--entity-muted);display:inline-flex">${icon("chevronDown", 13)}</span>
                    </div>
                    <div class="dir-multiselect-menu" id="menuDropSuministros" hidden>
                      ${GENERIC_SUMINISTROS.map(s => `
                        <label class="dir-multiselect-option">
                          <input type="checkbox" data-opt-suministro="${s}" ${selectedSuministrosSet.has(s) ? 'checked' : ''} />
                          <span class="dir-tag dir-tag-sum" style="font-size:0.74rem">${s}</span>
                        </label>
                      `).join("")}
                    </div>
                  </div>
                </div>

                <!-- Dropdown de Conformidades -->
                <div style="display:grid;gap:6px">
                  <label style="font-size:0.75rem;font-weight:600;color:var(--entity-muted)">Cumplimientos</label>
                  <div class="dir-multiselect-wrap" id="wrapDropConformidades">
                    <div class="dir-multiselect-box" id="btnDropConformidades" tabindex="0">
                      <div class="dir-multiselect-tags" id="tagsSelectedConformidades"></div>
                      <span style="color:var(--entity-muted);display:inline-flex">${icon("chevronDown", 13)}</span>
                    </div>
                    <div class="dir-multiselect-menu" id="menuDropConformidades" hidden>
                      ${allConfOptions.map(c => {
                        const cl = c.toLowerCase();
                        let tagClass = "";
                        if (cl.includes("tratamiento") || cl.includes("creosota") || cl.includes("autoclave")) tagClass = "dir-tag-treatment";
                        else if (cl.includes("iso") || cl.includes("ce") || cl.includes("aenor") || cl.includes("en ") || cl.includes("nav-") || cl.includes("tipo 1")) tagClass = "dir-tag-iso";
                        return `
                          <label class="dir-multiselect-option">
                            <input type="checkbox" data-opt-conformidad="${escHTML(c)}" ${selectedConformidadesSet.has(c) ? 'checked' : ''} />
                            <span class="dir-tag ${tagClass}" style="font-size:0.72rem">${c}</span>
                          </label>
                        `;
                      }).join("")}
                    </div>
                  </div>
                </div>

                <!-- Cajas específicas de Plazo Medio y Condiciones de Pago por cada suministro -->
                <div style="display:grid;gap:10px;margin-top:2px">
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    <span style="font-size:0.75rem;font-weight:600;color:var(--entity-muted)">Condiciones por suministro</span>
                    <small style="font-size:0.7rem;color:var(--entity-muted)">(Plazo, pago y cumplimientos propios de cada producto)</small>
                  </div>
                  <div id="suministrosCondBoxesWrap" style="display:grid;gap:10px"></div>
                </div>

              </div>

              <!-- CAMPOS DE CLIENTE -->
              <div id="clienteFields" style="display:${targetType === 'cliente' ? 'grid' : 'none'};gap:14px">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Actividad / Especialidad ferroviaria
                  <input name="actividad" value="${(entityToEdit?.actividad || '').replace(/"/g, '&quot;')}" placeholder="Ej: Constructora Ferroviaria (Licitaciones Adif / Metro)" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                  <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                    Representante Legal / Dirección Compras
                    <input name="representante" value="${(entityToEdit?.representante || '').replace(/"/g, '&quot;')}" placeholder="Ej: María González López" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                  </label>
                  <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                    Condiciones de pago habituales
                    <input name="condicionesPagoCli" value="${(entityToEdit?.condicionesPago || '').replace(/"/g, '&quot;')}" placeholder="Ej: Confirming 60 días" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                  </label>
                </div>
              </div>

              ${activeRole === "admin" ? `
              <label class="create-exp-label">
                <span>Notas internas ${SOLO_SOFEIN_TAG}</span>
                <textarea name="notasInternas" class="create-exp-input create-exp-textarea is-short" rows="3" maxlength="1000" placeholder="Ej: responde rápido, pero conviene confirmar el plazo por teléfono">${escHTML(entityToEdit?.notasInternas || "")}</textarea>
                <small class="selector-note-hint">En los proveedores aparecen también al pedir cotizaciones, pasando el ratón por «Nota interna».</small>
              </label>` : ""}
            </div>
            <div class="procurement-modal-footer" style="padding:16px 24px">
              <button class="admin-quiet-button" type="button" id="cancelAddEntityBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${isEdit ? 'Guardar cambios' : 'Dar de alta'}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeAddEntityModalBtn")?.addEventListener("click", close);
    document.getElementById("cancelAddEntityBtn")?.addEventListener("click", close);
    document.getElementById("addEntityModalBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "addEntityModalBackdrop") close();
    });

    const typeSelect = document.getElementById("entityTypeSelect");
    const prvFields = document.getElementById("proveedorFields");
    const cliFields = document.getElementById("clienteFields");

    typeSelect?.addEventListener("change", e => {
      if (e.target.value === "proveedor") {
        prvFields.style.display = "grid";
        cliFields.style.display = "none";
      } else {
        prvFields.style.display = "none";
        cliFields.style.display = "grid";
      }
    });

    // Renderizar tags de Suministros seleccionados
    const tagsSuministrosEl = document.getElementById("tagsSelectedSuministros");
    const renderSuministrosTagsUI = () => {
      if (!tagsSuministrosEl) return;
      if (selectedSuministrosSet.size === 0) {
        tagsSuministrosEl.innerHTML = `<span class="dir-multiselect-placeholder">Seleccionar suministros...</span>`;
      } else {
        tagsSuministrosEl.innerHTML = Array.from(selectedSuministrosSet).map(s => `
          <span class="dir-tag dir-tag-sum dir-multiselect-tag">
            ${s}
            <button type="button" class="dir-multiselect-tag-remove" data-remove-sum="${s}">×</button>
          </span>
        `).join("");
      }
    };

    // Renderizar cajas de Condiciones por cada suministro
    const condBoxesWrap = document.getElementById("suministrosCondBoxesWrap");
    // Los cumplimientos por producto se leen de su campo de etiquetas antes de repintar o guardar
    const readCondConformidades = () => condBoxesWrap?.querySelectorAll("[data-cond-conf]").forEach(el => {
      suministrosCondMap[el.dataset.condConf].conformidades = readTagInputValues(el.querySelector(".tag-input"));
    });
    const renderCondBoxesUI = () => {
      if (!condBoxesWrap) return;
      readCondConformidades();
      const sums = Array.from(selectedSuministrosSet);
      if (sums.length === 0) {
        condBoxesWrap.innerHTML = `
          <div style="padding:12px;border:1px dashed var(--entity-line);border-radius:6px;text-align:center;font-size:0.75rem;color:var(--entity-muted)">
            Selecciona uno o más suministros en el desplegable superior para indicar su plazo y condiciones.
          </div>
        `;
        return;
      }
      condBoxesWrap.innerHTML = sums.map(s => {
        const cond = suministrosCondMap[s] || { leadTime: "", condicionesPago: "" };
        return `
          <div style="padding:10px 12px;border-radius:6px;background:var(--entity-panel-2, rgba(255,255,255,0.03));border:1px solid var(--entity-line);display:grid;gap:8px">
            <div style="display:flex;align-items:center;gap:6px">
              <span class="dir-tag dir-tag-sum" style="font-weight:600;font-size:0.74rem">${s}</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <label style="display:grid;gap:4px;font-size:0.72rem;font-weight:500;color:var(--entity-muted)">
                Plazo medio (lead time)
                <input type="text" data-sum-lead-time="${s}" value="${(cond.leadTime || '').replace(/"/g, '&quot;')}" placeholder="Ej: 42 días" style="height:34px;padding:0 8px;border-radius:5px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.78rem" />
              </label>
              <label style="display:grid;gap:4px;font-size:0.72rem;font-weight:500;color:var(--entity-muted)">
                Condiciones de pago habituales
                <input type="text" data-sum-cond-pago="${s}" value="${(cond.condicionesPago || '').replace(/"/g, '&quot;')}" placeholder="Ej: Confirming 60 días" style="height:34px;padding:0 8px;border-radius:5px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.78rem" />
              </label>
            </div>
            <div class="cond-conf" data-cond-conf="${s}">
              <span>Cumplimientos solo para ${s}</span>
              ${renderTagInputHTML({ key: `conf_${s}`, label: `Cumplimientos solo para ${s}`, placeholder: "Añadir cumplimiento", createLabel: "Añadir", suggest: () => getActiveConformidades().map(c => c.nombre) }, cond.conformidades || [])}
            </div>
          </div>
        `;
      }).join("");

      // Listeners de input en cajas de condiciones
      condBoxesWrap.querySelectorAll("[data-sum-lead-time]").forEach(inp => {
        inp.addEventListener("input", e => {
          const s = inp.dataset.sumLeadTime;
          if (!suministrosCondMap[s]) suministrosCondMap[s] = {};
          suministrosCondMap[s].leadTime = e.target.value.trim();
        });
      });
      condBoxesWrap.querySelectorAll("[data-sum-cond-pago]").forEach(inp => {
        inp.addEventListener("input", e => {
          const s = inp.dataset.sumCondPago;
          if (!suministrosCondMap[s]) suministrosCondMap[s] = {};
          suministrosCondMap[s].condicionesPago = e.target.value.trim();
        });
      });
    };

    // Renderizar tags de Conformidades seleccionadas
    const tagsConformidadesEl = document.getElementById("tagsSelectedConformidades");
    const renderConformidadesTagsUI = () => {
      if (!tagsConformidadesEl) return;
      if (selectedConformidadesSet.size === 0) {
        tagsConformidadesEl.innerHTML = `<span class="dir-multiselect-placeholder">Seleccionar cumplimientos...</span>`;
      } else {
        tagsConformidadesEl.innerHTML = Array.from(selectedConformidadesSet).map(c => {
          const cl = c.toLowerCase();
          let tagClass = "";
          if (cl.includes("tratamiento") || cl.includes("creosota") || cl.includes("autoclave")) tagClass = "dir-tag-treatment";
          else if (cl.includes("iso") || cl.includes("ce") || cl.includes("aenor") || cl.includes("en ") || cl.includes("nav-") || cl.includes("tipo 1")) tagClass = "dir-tag-iso";
          return `
            <span class="dir-tag ${tagClass} dir-multiselect-tag">
              ${c}
              <button type="button" class="dir-multiselect-tag-remove" data-remove-conf="${escHTML(c)}">×</button>
            </span>
          `;
        }).join("");
      }
    };

    renderSuministrosTagsUI();
    renderCondBoxesUI();
    renderConformidadesTagsUI();

    // Toggle Dropdown Suministros
    const btnDropSum = document.getElementById("btnDropSuministros");
    const menuDropSum = document.getElementById("menuDropSuministros");
    btnDropSum?.addEventListener("click", e => {
      if (e.target.closest(".dir-multiselect-tag-remove")) return;
      menuDropSum.hidden = !menuDropSum.hidden;
      if (!menuDropSum.hidden && menuDropConf) menuDropConf.hidden = true;
    });

    // Checkboxes en Dropdown Suministros
    menuDropSum?.querySelectorAll("[data-opt-suministro]").forEach(chk => {
      chk.addEventListener("change", e => {
        const sum = chk.dataset.optSuministro;
        if (e.target.checked) {
          selectedSuministrosSet.add(sum);
        } else {
          selectedSuministrosSet.delete(sum);
        }
        renderSuministrosTagsUI();
        renderCondBoxesUI();
      });
    });

    // Quitar tag individual de suministro
    tagsSuministrosEl?.addEventListener("click", e => {
      const rmBtn = e.target.closest("[data-remove-sum]");
      if (!rmBtn) return;
      e.stopPropagation();
      const sum = rmBtn.dataset.removeSum;
      selectedSuministrosSet.delete(sum);
      const chk = menuDropSum?.querySelector(`[data-opt-suministro="${sum}"]`);
      if (chk) chk.checked = false;
      renderSuministrosTagsUI();
      renderCondBoxesUI();
    });

    // Toggle Dropdown Conformidades
    const btnDropConf = document.getElementById("btnDropConformidades");
    const menuDropConf = document.getElementById("menuDropConformidades");
    btnDropConf?.addEventListener("click", e => {
      if (e.target.closest(".dir-multiselect-tag-remove")) return;
      menuDropConf.hidden = !menuDropConf.hidden;
      if (!menuDropConf.hidden && menuDropSum) menuDropSum.hidden = true;
    });

    // Checkboxes en Dropdown Conformidades
    menuDropConf?.querySelectorAll("[data-opt-conformidad]").forEach(chk => {
      chk.addEventListener("change", e => {
        const conf = chk.dataset.optConformidad;
        if (e.target.checked) {
          selectedConformidadesSet.add(conf);
        } else {
          selectedConformidadesSet.delete(conf);
        }
        renderConformidadesTagsUI();
      });
    });

    // Quitar tag individual de conformidad
    tagsConformidadesEl?.addEventListener("click", e => {
      const rmBtn = e.target.closest("[data-remove-conf]");
      if (!rmBtn) return;
      e.stopPropagation();
      const conf = rmBtn.dataset.removeConf;
      selectedConformidadesSet.delete(conf);
      const chk = menuDropConf?.querySelector(`[data-opt-conformidad="${conf}"]`);
      if (chk) chk.checked = false;
      renderConformidadesTagsUI();
    });

    // Cerrar dropdowns al hacer clic fuera
    document.addEventListener("click", e => {
      if (!document.getElementById("wrapDropSuministros")?.contains(e.target)) {
        if (menuDropSum) menuDropSum.hidden = true;
      }
      if (!document.getElementById("wrapDropConformidades")?.contains(e.target)) {
        if (menuDropConf) menuDropConf.hidden = true;
      }
    });

    // Teléfonos: «+» añade otra fila; la «×» la quita
    const phoneInputsEl = document.getElementById("dirPhoneInputs");
    document.getElementById("dirPhoneAddBtn")?.addEventListener("click", () => {
      if (!phoneInputsEl) return;
      phoneInputsEl.insertAdjacentHTML("beforeend", renderPhoneInputRow("", false));
      phoneInputsEl.querySelector(".dir-phone-row:last-child input")?.focus();
    });
    phoneInputsEl?.addEventListener("click", e => {
      const rm = e.target.closest("[data-remove-phone]");
      if (rm) rm.closest(".dir-phone-row")?.remove();
    });

    // Envío del formulario
    document.getElementById("modalAddEntityForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const tipo = form.get("tipo");
      const nombre = (form.get("nombre") || "").trim();
      const cif = (form.get("cif") || "").trim() || "B-00000000";
      const sede = (form.get("sede") || "").trim() || "España";
      const email = (form.get("email") || "").trim();
      const telefonos = form.getAll("telefono").map(t => String(t).trim()).filter(Boolean);
      const telefono = telefonos[0] || "";
      const notasInternas = (form.get("notasInternas") || "").trim();

      if (tipo === "proveedor") {
        let suministros = Array.from(selectedSuministrosSet);
        if (!suministros.length) suministros = ["otros"];
        let conformidades = Array.from(selectedConformidadesSet);
        if (!conformidades.length) conformidades = ["ISO 9001"];

        // Recoger condiciones por suministro
        readCondConformidades();
        const finalCondMap = {};
        let firstLeadTime = "";
        let firstCondPago = "";
        suministros.forEach(s => {
          finalCondMap[s] = suministrosCondMap[s] || { leadTime: "", condicionesPago: "" };
          if (!firstLeadTime && finalCondMap[s].leadTime) firstLeadTime = finalCondMap[s].leadTime;
          if (!firstCondPago && finalCondMap[s].condicionesPago) firstCondPago = finalCondMap[s].condicionesPago;
        });

        const generalLeadTime = firstLeadTime || "42 días";
        const generalCondPago = firstCondPago || "60 días confirmada";

        if (isEdit && entityToEdit) {
          const prv = DIRECTORIO_PROVEEDORES.find(p => p.id === entityToEdit.id);
          if (prv) {
            renameEntityInRecords("proveedor", prv.nombre, nombre);
            prv.nombre = nombre;
            if (activeRole === "admin") prv.notasInternas = notasInternas;
            prv.cif = cif;
            prv.sede = sede;
            prv.email = email;
            prv.contacto = email;
            prv.telefono = telefono;
            prv.telefonos = telefonos;
            prv.suministros = suministros;
            prv.suministrosCondiciones = finalCondMap;
            prv.conformidades = conformidades;
            prv.leadTimeMedio = generalLeadTime;
            prv.condicionesPago = generalCondPago;
            showToast(`✓ Proveedor "${prv.nombre}" actualizado correctamente`);
          }
        } else {
          const newPrv = {
            id: nextDirId(DIRECTORIO_PROVEEDORES, "PRV"),
            nombre,
            notasInternas,
            cif,
            sede,
            suministros,
            suministrosCondiciones: finalCondMap,
            conformidades,
            materiales: suministros.join(" · "),
            homologado: true,
            leadTimeMedio: generalLeadTime,
            condicionesPago: generalCondPago,
            email,
            telefono,
            telefonos,
            contacto: email
          };
          DIRECTORIO_PROVEEDORES.unshift(newPrv);
          showToast(`✓ Proveedor "${newPrv.nombre}" añadido correctamente`);
        }
      } else {
        const actividad = (form.get("actividad") || "").trim() || "Constructora Ferroviaria";
        const representante = (form.get("representante") || "").trim();
        const condicionesPago = (form.get("condicionesPagoCli") || "").trim() || "Confirming 60 días tras acta recepción";

        if (isEdit && entityToEdit) {
          const cli = DIRECTORIO_CLIENTES.find(c => c.id === entityToEdit.id);
          if (cli) {
            renameEntityInRecords("cliente", cli.nombre, nombre);
            cli.nombre = nombre;
            if (activeRole === "admin") cli.notasInternas = notasInternas;
            cli.cif = cif;
            cli.sede = sede;
            cli.actividad = actividad;
            cli.email = email;
            cli.contacto = email;
            cli.telefono = telefono;
            cli.telefonos = telefonos;
            cli.representante = representante || cli.representante || "Dirección de Compras";
            cli.condicionesPago = condicionesPago;
            showToast(`✓ Cliente "${cli.nombre}" actualizado correctamente`);
          }
        } else {
          const newCli = {
            id: nextDirId(DIRECTORIO_CLIENTES, "CLI"),
            nombre,
            notasInternas,
            cif,
            sede,
            actividad,
            expedientesActivos: 0,
            homologado: true,
            email,
            telefono,
            telefonos,
            contacto: email,
            representante: representante || "Dirección de Compras",
            condicionesPago: condicionesPago
          };
          DIRECTORIO_CLIENTES.unshift(newCli);
          showToast(`✓ Cliente "${newCli.nombre}" añadido correctamente`);
        }
      }
      close();
      renderApp();
    });
  }

    function openUploadProfileCertModal(roleType = "proveedor") {
    const modalWrap = document.getElementById("modalContainer");
    if (!modalWrap) return;

    const isPrv = roleType === "proveedor";
    const entity = isPrv
      ? (DIRECTORIO_PROVEEDORES.find(p => p.id === "PRV-01") || DIRECTORIO_PROVEEDORES[0])
      : (DIRECTORIO_CLIENTES.find(c => c.id === "CLI-01") || DIRECTORIO_CLIENTES[0]);

    modalWrap.innerHTML = `
      <div class="procurement-modal-backdrop" id="uploadProfileCertBackdrop">
        <div class="procurement-modal" style="width:min(520px,100%)">
          <div class="procurement-modal-head">
            <div>
              <h3>${isPrv ? "Subir certificado u homologación" : "Subir acreditación corporativa"}</h3>
              <p style="margin:2px 0 0;font-size:0.75rem;color:var(--entity-muted)">
                Se registrará en el perfil de <b>${entity.nombre}</b> para validación SOFEIN.
              </p>
            </div>
            <button type="button" id="closeUploadProfileCertBtn" aria-label="Cerrar">×</button>
          </div>
          <form id="uploadProfileCertForm">
            <div class="procurement-modal-body" style="gap:14px">
              <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                Nombre del certificado / acreditación
                <input name="nombre" required ${isPrv ? 'list="catalogConformidadesList"' : ""} autocomplete="off" placeholder="${isPrv ? 'Ej: Homologación Adif Eje Ancho / ISO 45001' : 'Ej: Certificado ROLECE actualizado / ISO 45001'}" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                ${isPrv ? `<datalist id="catalogConformidadesList">${getActiveConformidades().map(c => `<option value="${escHTML(c.nombre)}">${escHTML([c.tipo, toCatalogList(c.emisor).join(" / ")].filter(Boolean).join(" · "))}</option>`).join("")}</datalist>` : ""}
              </label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Norma / Alcance técnico
                  <input name="norma" required placeholder="${isPrv ? 'Ej: UNE-EN 13230 / ET Adif' : 'Ej: Grupo D Subgrupo 1'}" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Entidad emisora / Laboratorio
                  <input name="entidad" required placeholder="Ej: AENOR / ENAC / Adif" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Fecha de vigencia / renovación
                  <input name="vigencia" required value="31 dic 2028" style="height:38px;padding:0 10px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.82rem;width:100%;box-sizing:border-box" />
                </label>
                <label style="display:grid;gap:6px;font-size:0.75rem;font-weight:600;color:var(--entity-muted)">
                  Archivo PDF acreditativo
                  <input name="archivo" type="file" accept=".pdf" style="padding:6px;border-radius:6px;border:1px solid var(--entity-line);background:var(--entity-bg);color:var(--entity-text);font:inherit;font-size:0.76rem;width:100%;box-sizing:border-box" />
                </label>
              </div>
            </div>
            <div class="procurement-modal-footer">
              <button class="admin-quiet-button" type="button" id="cancelUploadProfileCertBtn">Cancelar</button>
              <button class="admin-primary-button" type="submit">${icon("upload", 13)} Registrar y vincular al perfil</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const close = () => { modalWrap.innerHTML = ""; };
    document.getElementById("closeUploadProfileCertBtn")?.addEventListener("click", close);
    document.getElementById("cancelUploadProfileCertBtn")?.addEventListener("click", close);
    document.getElementById("uploadProfileCertBackdrop")?.addEventListener("click", e => {
      if (e.target.id === "uploadProfileCertBackdrop") close();
    });

    document.getElementById("uploadProfileCertForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const nombre = (form.get("nombre") || "").trim();
      const norma = (form.get("norma") || "").trim();
      const entidad = (form.get("entidad") || "").trim();
      const vigencia = (form.get("vigencia") || "").trim();
      const fileObj = e.currentTarget.querySelector('input[type="file"]')?.files?.[0];
      const archivo = fileObj ? fileObj.name : `${nombre.replace(/\s+/g, "-")}.pdf`;

      if (!entity.certificadosDetalle) entity.certificadosDetalle = [];
      entity.certificadosDetalle.unshift({
        nombre,
        norma,
        entidad,
        vigencia,
        estado: "Vigente",
        archivo,
        hash: Math.random().toString(16).slice(2, 18)
      });
      if (isPrv) {
        if (!entity.conformidades) entity.conformidades = [];
        if (!entity.conformidades.includes(nombre)) entity.conformidades.push(nombre);
      }
      close();
      showToast(`✓ Certificado "${nombre}" registrado en tu perfil`);
      renderApp();
    });
  }

  function openAddEntityModal() {
    openAddOrEditEntityModal(null, directorioTypeFilter === "clientes" ? "cliente" : "proveedor");
  }

  // Navegación y acciones delegadas globales
  document.addEventListener("click", e => {
    // El mini icono de fases por suministro solo muestra tooltip: no navega al expediente
    if (e.target.closest("[data-exp-sum-info]")) {
      e.preventDefault();
      return;
    }

    // Altas, ediciones y bajas (van antes de data-go: los botones están dentro de filas que navegan)
    const recordBtn = e.target.closest("[data-delete-dir],[data-sum-delete],[data-sum-edit],[data-sum-new]");
    if (recordBtn) {
      const d = recordBtn.dataset;
      if (d.deleteDir) deleteDirEntity(d.deleteDir, d.id);
      else if (d.sumDelete) deleteSuministro(d.sumDelete);
      else openSuministroModal(SUMINISTROS.find(s => s.id === d.sumEdit) || null);
      return;
    }

    const go = e.target.closest("[data-go]");
    // En filas de Suministros, los enlaces internos (p. ej. el del expediente) siguen su propio href
    if (go && go.classList.contains("suministros-row") && e.target.closest("a[href]")) {
      return;
    }
    if (go) {
      e.preventDefault();
      let target = go.dataset.go;
      if (target.startsWith("#")) {
        target = target.replace(/^#(admin|cliente|proveedor|destinatario)\//, `#${activeRole}/`);
      }
      location.hash = target;
      document.getElementById("app")?.classList.remove("nav-open");
      return;
    }

    // Catálogos maestros de Administración (Productos / Conformidades)
    const catAdd = e.target.closest("[data-cat-add]");
    if (catAdd) {
      catalogEditing = { kind: catAdd.dataset.catAdd, id: "__new" };
      renderApp();
      document.querySelector('[data-cat-row="__new"] [data-cat-field="nombre"]')?.focus();
      return;
    }
    const catEdit = e.target.closest("[data-cat-edit]");
    if (catEdit) {
      catalogEditing = { kind: catEdit.dataset.catKind, id: catEdit.dataset.catEdit };
      renderApp();
      document.querySelector(`[data-cat-row="${catEdit.dataset.catEdit}"] [data-cat-field="nombre"]`)?.focus();
      return;
    }
    const catSave = e.target.closest("[data-cat-save]");
    if (catSave) {
      saveCatalogRow(catSave.dataset.catKind, catSave.dataset.catSave);
      return;
    }
    if (e.target.closest("[data-cat-cancel]")) {
      catalogEditing = null;
      renderApp();
      return;
    }
    const catToggle = e.target.closest("[data-cat-toggle]");
    if (catToggle) {
      const kind = catToggle.dataset.catKind;
      const item = CATALOGOS[kind].find(i => i.id === catToggle.dataset.catToggle);
      if (item) {
        item.activo = item.activo === false;
        saveCatalog(kind);
        showToast(`"${item.nombre}" ${item.activo ? "activado" : "desactivado"} en los selectores`);
        renderApp();
      }
      return;
    }
    const catDelete = e.target.closest("[data-cat-delete]");
    if (catDelete) {
      const kind = catDelete.dataset.catKind;
      const list = CATALOGOS[kind];
      const idx = list.findIndex(i => i.id === catDelete.dataset.catDelete);
      if (idx === -1) return;
      const item = list[idx];
      const enUso = CATALOG_DEFS[kind].usage(item);
      openDeleteRecordModal(kind, item, {
        nombre: item.nombre,
        extra: enUso ? `${enUso === 1 ? "Un proveedor lo tiene" : `${enUso} proveedores lo tienen`} en su ficha, que lo conservará. ` : "",
        onDelete: () => { list.splice(list.indexOf(item), 1); saveCatalog(kind); }
      });
      return;
    }

    const createNoticeBtn = e.target.closest("[data-open-create-notice-modal]");
    if (createNoticeBtn) {
      e.preventDefault();
      if (activeRole === "admin") openEmitExpNoticeModal(createNoticeBtn.dataset.openCreateNoticeModal || null, { pickExp: true });
      return;
    }

    const viewAddendumBtn = e.target.closest("[data-view-addendum]");
    if (viewAddendumBtn) {
      e.preventDefault();
      openConsolidatedAddendumModal(viewAddendumBtn.dataset.viewAddendum, viewAddendumBtn.dataset.incidentId);
      return;
    }

    const printPassportBtn = e.target.closest("[data-print-passport]");
    if (printPassportBtn) {
      e.preventDefault();
      document.body.classList.add("printing-passport");
      window.addEventListener("afterprint", () => document.body.classList.remove("printing-passport"), { once: true });
      window.print();
      return;
    }

    const cryptoPassportBtn = e.target.closest("[data-inspect-passport-crypto]");
    if (cryptoPassportBtn) {
      e.preventDefault();
      const exp = getActiveExpediente(cryptoPassportBtn.dataset.inspectPassportCrypto);
      openPassportCryptoModal(exp);
      return;
    }

    const uploadProfileCertBtn = e.target.closest("[data-open-upload-profile-cert]");
    if (uploadProfileCertBtn) {
      e.preventDefault();
      openUploadProfileCertModal(uploadProfileCertBtn.dataset.openUploadProfileCert);
      return;
    }

    const inspectCertBtn = e.target.closest("[data-inspect-cert]");
    if (inspectCertBtn) {
      e.preventDefault();
      openCertificateAuditModal({
        titulo: inspectCertBtn.dataset.certName,
        archivo: inspectCertBtn.dataset.certFile,
        laboratorio: inspectCertBtn.dataset.certLab,
        norma: inspectCertBtn.dataset.certNorm,
        resultado: inspectCertBtn.dataset.certRes,
        hash: inspectCertBtn.dataset.inspectCert
      });
      return;
    }

    const filterBtn = e.target.closest("[data-incident-filter]");
    if (filterBtn) {
      e.preventDefault();
      incidentStatusFilter = filterBtn.dataset.incidentFilter;
      renderApp();
      return;
    }
  });

  // Accesibilidad de modales (procurement-modal): role="dialog", aria-modal
  // y cierre con Escape. Observador único (no se re-asocia por apertura,
  // evitando fugas de listeners) porque #modalContainer se recrea en cada renderApp().
  new MutationObserver(() => {
    const modal = document.querySelector(".procurement-modal-backdrop .procurement-modal");
    if (modal && !modal.hasAttribute("role")) {
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
    }
  }).observe(document.body, { childList: true, subtree: true });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const modalWrap = document.getElementById("modalContainer");
    if (modalWrap && modalWrap.firstElementChild) modalWrap.innerHTML = "";
  });

  // Filas de Suministros como enlace: nota flotante inmediata que sigue al cursor y Enter para abrir
  const rowHint = document.createElement("div");
  rowHint.className = "suministros-row-hint";
  rowHint.setAttribute("aria-hidden", "true");
  document.body.appendChild(rowHint);
  const hideRowHint = () => rowHint.classList.remove("is-visible");
  document.addEventListener("mousemove", e => {
    const row = e.target.closest?.(".suministros-row");
    // Texto dinámico: el de la celda/enlace bajo el cursor (proveedor, expediente…) o, si no, el de la fila
    const hintEl = row && e.target.closest("[data-row-hint]");
    if (!hintEl || e.target.closest("button, select, input")) {
      hideRowHint();
      return;
    }
    const hintText = hintEl.dataset.rowHint;
    if (rowHint.dataset.text !== hintText) {
      rowHint.dataset.text = hintText;
      rowHint.innerHTML = `<span>${escHTML(hintText)}</span>${icon("arrow", 12)}`;
    }
    const pad = 14;
    const w = rowHint.offsetWidth;
    const x = Math.min(e.clientX + pad, window.innerWidth - w - 8);
    rowHint.style.transform = `translate(${Math.max(8, x)}px, ${e.clientY + pad}px)`;
    rowHint.classList.add("is-visible");
  });
  // F3: aviso al dar visibilidad a cliente o proveedor (documentos y notas)
  document.addEventListener("change", e => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "checkbox") return;
    const box = input.closest(".doc-visibility-box, .create-exp-visibility-picker");
    const warn = box && box.querySelector(".doc-vis-warning");
    if (!warn) return;
    const who = [...box.querySelectorAll('input[type="checkbox"]:checked:not([disabled])')]
      .map(i => /cliente/i.test(i.name || i.value) ? "el cliente" : /proveedor/i.test(i.name || i.value) ? "el proveedor" : /destinatario/i.test(i.name || i.value) ? "el destinatario" : "")
      .filter(Boolean);
    const justGranted = input.checked && /cliente|proveedor|destinatario/i.test(input.name || input.value);
    warn.hidden = !(justGranted || (!warn.hidden && who.length));
    if (!who.length) { warn.hidden = true; return; }
    warn.innerHTML = `${icon("alert", 12)} Atención: ${who.join(" y ")} ${who.length > 1 ? "podrán" : "podrá"} verlo.${who.includes("el cliente") && who.includes("el proveedor") ? " En convencional, comprueba que no revela a la otra parte." : ""}`;
  });
  document.addEventListener("scroll", hideRowHint, true);
  window.addEventListener("hashchange", hideRowHint);
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const row = e.target.closest?.(".suministros-row[data-go]");
    if (row && e.target === row) row.click();
  });

  // Catálogos: Enter guarda y Escape cancela la fila en edición
  document.addEventListener("keydown", e => {
    const field = e.target.closest?.("[data-cat-field], .tag-input-text");
    if (!field || !catalogEditing) return;
    if (e.key === "Enter") {
      e.preventDefault();
      saveCatalogRow(catalogEditing.kind, catalogEditing.id);
    } else if (e.key === "Escape") {
      catalogEditing = null;
      renderApp();
    }
  });

  // Cabecera fija de la ficha del expediente: visible cuando la tarjeta del expediente sale de pantalla
  function syncDossierStickyBar() {
    const bar = document.getElementById("dossierStickyBar");
    const card = document.querySelector(".dossier-exp-summary-card");
    if (!bar || !card) return;
    bar.classList.toggle("is-visible", card.getBoundingClientRect().bottom < 0);
  }
  document.addEventListener("scroll", syncDossierStickyBar, { capture: true, passive: true });
  document.addEventListener("click", e => {
    const jump = e.target.closest?.("[data-sticky-jump]");
    if (!jump) return;
    const target = document.getElementById(jump.dataset.stickyJump);
    if (!target) return;
    if (target.tagName === "DETAILS") target.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  window.addEventListener("resize", syncDossierStickyBar, { passive: true });

  // Campo de etiquetas: sugerencias, crear/añadir, quitar
  function tagInputAdd(box, value) {
    const v = String(value || "").trim();
    if (!v) return;
    const single = box.dataset.tagSingle === "1";
    const inner = box.querySelector(".tag-input-box");
    const input = box.querySelector(".tag-input-text");
    if (single) inner.querySelectorAll(".tag-chip").forEach(c => c.remove());
    else if (Array.from(inner.querySelectorAll(".tag-chip")).some(c => c.dataset.tagValue.toLowerCase() === v.toLowerCase())) { input.value = ""; return; }
    const chip = document.createElement("span");
    chip.className = "tag-chip";
    chip.dataset.tagValue = v;
    chip.innerHTML = `${escHTML(v)}<button type="button" data-tag-remove aria-label="Quitar ${escHTML(v)}">×</button>`;
    inner.insertBefore(chip, input);
    input.value = "";
    if (single) input.style.display = "none";
    const sug = box.querySelector(".tag-input-suggest");
    sug.hidden = true;
    sug.innerHTML = "";
    if (!single) input.focus();
  }

  function tagInputSuggest(box) {
    const input = box.querySelector(".tag-input-text");
    const sug = box.querySelector(".tag-input-suggest");
    const q = input.value.trim().toLowerCase();
    let all = [];
    try { all = JSON.parse(box.dataset.tagSuggest || "[]"); } catch (err) { all = []; }
    const chosen = Array.from(box.querySelectorAll(".tag-chip")).map(c => c.dataset.tagValue.toLowerCase());
    const matches = all.filter(v => !chosen.includes(v.toLowerCase()) && (!q || v.toLowerCase().includes(q))).slice(0, 8);
    const exact = all.some(v => v.toLowerCase() === q);
    const items = matches.map(v => `<button type="button" class="tag-suggest-item" data-tag-pick="${escHTML(v)}">${escHTML(v)}</button>`);
    if (q && !exact) items.push(`<button type="button" class="tag-suggest-item is-create" data-tag-pick="${escHTML(input.value.trim())}">«${escHTML(input.value.trim())}» <em>(${escHTML(box.dataset.tagCreate || "Añadir")})</em></button>`);
    sug.innerHTML = items.join("");
    sug.hidden = !items.length;
  }

  document.addEventListener("input", e => {
    const input = e.target.closest?.(".tag-input-text");
    if (input) tagInputSuggest(input.closest(".tag-input"));
  });
  document.addEventListener("focusin", e => {
    const input = e.target.closest?.(".tag-input-text");
    if (input) tagInputSuggest(input.closest(".tag-input"));
  });
  document.addEventListener("mousedown", e => {
    const pick = e.target.closest?.("[data-tag-pick]");
    if (pick) {
      e.preventDefault();
      tagInputAdd(pick.closest(".tag-input"), pick.dataset.tagPick);
      return;
    }
    const remove = e.target.closest?.("[data-tag-remove]");
    if (remove) {
      e.preventDefault();
      const box = remove.closest(".tag-input");
      remove.closest(".tag-chip").remove();
      const input = box.querySelector(".tag-input-text");
      input.style.display = "";
      input.focus();
      return;
    }
    document.querySelectorAll(".tag-input-suggest").forEach(sug => {
      if (!sug.closest(".tag-input").contains(e.target)) sug.hidden = true;
    });
  });
  document.addEventListener("keydown", e => {
    const input = e.target.closest?.(".tag-input-text");
    if (!input) return;
    const box = input.closest(".tag-input");
    if (e.key === "Enter" || e.key === ",") {
      if (!input.value.trim()) return; // Enter vacío: deja que la fila se guarde
      e.preventDefault();
      e.stopPropagation();
      const first = box.querySelector(".tag-suggest-item:not(.is-create)");
      const q = input.value.trim().toLowerCase();
      const exactMatch = first && first.dataset.tagPick.toLowerCase() === q;
      tagInputAdd(box, exactMatch ? first.dataset.tagPick : input.value);
    } else if (e.key === "Backspace" && !input.value) {
      const chips = box.querySelectorAll(".tag-chip");
      if (chips.length) chips[chips.length - 1].remove();
    } else if (e.key === "Escape") {
      box.querySelector(".tag-input-suggest").hidden = true;
      e.stopPropagation();
    }
  }, true);

  /* Invitación a dejar sugerencias: una sola vez por navegador, tras un rato de uso real (acumulado entre
     visitas). No se abre sobre un modal ni mientras se rellena un formulario. */
  const USO_KEY = "sofein_uso_ms_v1";
  const INVITA_KEY = "sofein_invita_sugerencias_v1";
  const INVITA_TRAS_MS = 10 * 60 * 1000;
  function startInvitacionSugerencias() {
    const leer = k => { try { return localStorage.getItem(k); } catch (e) { return "1"; } }; // sin almacenamiento no se podría recordar: no se invita
    const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
    if (leer(INVITA_KEY)) return;
    const PASO_MS = 15000;
    let activo = true;
    ["pointerdown", "keydown", "scroll"].forEach(ev => document.addEventListener(ev, () => { activo = true; }, { capture: true, passive: true }));
    const timer = setInterval(() => {
      if (document.hidden || !activo) return;
      activo = false;
      const uso = (Number(leer(USO_KEY)) || 0) + PASO_MS;
      guardar(USO_KEY, String(uso));
      if (uso < INVITA_TRAS_MS) return;
      const ocupado = document.getElementById("modalContainer")?.childElementCount > 0
        || document.activeElement?.matches?.("input, textarea, select")
        || document.getElementById("createExpedienteFullForm") || document.getElementById("convOfferForm")
        || activeSection === "sugerencias" || activeRole === "destinatario";
      if (ocupado) return;
      clearInterval(timer);
      guardar(INVITA_KEY, "1");
      showInvitacionSugerencias();
    }, PASO_MS);
  }
  function showInvitacionSugerencias() {
    const box = document.createElement("aside");
    box.className = "sug-invite";
    box.setAttribute("role", "status");
    box.innerHTML = `
      <div><strong>¿Qué mejorarías de la plataforma?</strong><p>Llevas un rato usándola. Si echas algo en falta, cuéntanoslo en Sugerencias.</p></div>
      <div class="sug-invite-actions">
        <button class="admin-quiet-button" type="button" data-sug-close>Ahora no</button>
        <button class="admin-primary-button" type="button" data-sug-open>Dejar una sugerencia</button>
      </div>`;
    box.querySelector("[data-sug-close]").addEventListener("click", () => box.remove());
    box.querySelector("[data-sug-open]").addEventListener("click", () => { box.remove(); location.hash = `#${activeRole}/sugerencias`; });
    document.body.appendChild(box);
  }

  // Catálogos: filtrado en vivo sin re-renderizar (conserva el foco del buscador)
  document.addEventListener("input", e => {
    const input = e.target.closest?.("[data-catalog-search]");
    if (!input) return;
    const kind = input.dataset.catalogSearch;
    const q = input.value.toLowerCase().trim();
    catalogSearch[kind] = input.value;
    let visible = 0;
    document.querySelectorAll(".catalog-table tbody tr[data-cat-search]").forEach(tr => {
      const match = !q || tr.dataset.catSearch.includes(q);
      tr.hidden = !match;
      if (match) visible++;
    });
    const emptyRow = document.querySelector(".catalog-table .catalog-empty-row");
    if (emptyRow) emptyRow.hidden = visible > 0 || !!document.querySelector(".catalog-table tr.is-editing");
  });

  window.addEventListener("hashchange", () => {
    catalogEditing = null;
    renderApp();
  });

  // Inicializar al cargar
  if (!location.hash) {
    location.hash = "#admin/expedientes";
  }
  // La oferta de la demo convencional vive en el estudio: se prepara antes de pintar nada
  SUMINISTROS.filter(s => s.expId === "SFN-2026-R7C2").forEach(s => ensureSuministroMatching(EXPEDIENTES.find(e => e.id === s.expId), s));
  renderApp();
  startInvitacionSugerencias();
})();
