// Lectura de documentos en el navegador para «Crear desde documento».
// Excel y Word son ZIP con XML: se descomprimen aquí y a la IA solo le llega el texto. El PDF se envía tal cual.
(() => {
  const MAX_PDF = 3 * 1024 * 1024;
  const MAX_OFFICE = 15 * 1024 * 1024;
  const MAX_XML = 40 * 1024 * 1024; // tope descomprimido por pieza
  const MAX_TEXTO = 80000;

  const errorDoc = msg => Object.assign(new Error(msg), { esDocumento: true });

  /* ---------- ZIP ---------- */
  function leerIndiceZip(buf) {
    const dv = new DataView(buf);
    let fin = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { fin = i; break; }
    }
    if (fin < 0) throw errorDoc("El archivo está dañado o protegido con contraseña.");
    const total = dv.getUint16(fin + 10, true);
    let p = dv.getUint32(fin + 16, true);
    const piezas = new Map();
    for (let n = 0; n < total && dv.getUint32(p, true) === 0x02014b50; n++) {
      const largoNombre = dv.getUint16(p + 28, true);
      const nombre = new TextDecoder().decode(new Uint8Array(buf, p + 46, largoNombre));
      piezas.set(nombre, { metodo: dv.getUint16(p + 10, true), largo: dv.getUint32(p + 20, true), pos: dv.getUint32(p + 42, true) });
      p += 46 + largoNombre + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true);
    }
    return piezas;
  }

  async function leerXml(buf, piezas, nombre) {
    const z = piezas.get(nombre);
    if (!z) return null;
    const dv = new DataView(buf);
    const ini = z.pos + 30 + dv.getUint16(z.pos + 26, true) + dv.getUint16(z.pos + 28, true);
    let datos = new Uint8Array(buf, ini, z.largo);
    if (z.metodo === 8) {
      const lector = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
      const trozos = [];
      let leido = 0;
      for (;;) {
        const { done, value } = await lector.read();
        if (done) break;
        leido += value.length;
        if (leido > MAX_XML) { lector.cancel(); throw errorDoc("El archivo es demasiado grande para leerlo."); }
        trozos.push(value);
      }
      datos = new Uint8Array(await new Blob(trozos).arrayBuffer());
    } else if (z.metodo !== 0) {
      throw errorDoc("No se puede abrir este archivo.");
    }
    return new DOMParser().parseFromString(new TextDecoder().decode(datos), "application/xml");
  }

  const porNombre = (nodo, nombre) => Array.from(nodo.getElementsByTagNameNS("*", nombre));
  const hijos = (nodo, nombre) => Array.from(nodo.children).filter(h => h.localName === nombre);

  /* ---------- Word ---------- */
  function textoParrafo(p) {
    let t = "";
    porNombre(p, "*").forEach(n => {
      if (n.localName === "t") t += n.textContent;
      else if (n.localName === "tab" && n.parentNode.localName === "r") t += " ";
      else if (n.localName === "br") t += "\n";
    });
    return t.trim();
  }
  function textoCuerpoWord(nodo) {
    const lineas = [];
    Array.from(nodo.children).forEach(h => {
      if (h.localName === "p") lineas.push(textoParrafo(h));
      else if (h.localName === "tbl") {
        hijos(h, "tr").forEach(tr => lineas.push(hijos(tr, "tc").map(tc => textoCuerpoWord(tc).replace(/\s*\n\s*/g, " / ")).join(" | ")));
      } else if (h.localName === "sdt" || h.localName === "sdtContent") lineas.push(textoCuerpoWord(h));
    });
    return lineas.filter(Boolean).join("\n");
  }
  async function leerWord(buf) {
    const piezas = leerIndiceZip(buf);
    const doc = await leerXml(buf, piezas, "word/document.xml");
    const cuerpo = doc && porNombre(doc, "body")[0];
    if (!cuerpo) throw errorDoc("El archivo no parece un documento de Word.");
    const cabeceras = [];
    for (const nombre of [...piezas.keys()].filter(n => /^word\/header\d*\.xml$/.test(n))) {
      const x = await leerXml(buf, piezas, nombre);
      const t = x && textoCuerpoWord(x.documentElement);
      if (t && !cabeceras.includes(t)) cabeceras.push(t);
    }
    return [...cabeceras, textoCuerpoWord(cuerpo)].join("\n");
  }

  /* ---------- Excel ---------- */
  const FORMATOS_FECHA = new Set([14, 15, 16, 17, 22]);
  function estilosDeFecha(estilos) {
    if (!estilos) return [];
    const propios = new Map(porNombre(estilos, "numFmt").map(f => [Number(f.getAttribute("numFmtId")), f.getAttribute("formatCode") || ""]));
    const xfs = porNombre(estilos, "cellXfs")[0];
    if (!xfs) return [];
    return hijos(xfs, "xf").map(x => {
      const id = Number(x.getAttribute("numFmtId"));
      const codigo = (propios.get(id) || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
      return FORMATOS_FECHA.has(id) || /[dy]/i.test(codigo);
    });
  }
  function serieAFecha(n, base1904) {
    const f = new Date(Math.round((n - (base1904 ? 24107 : 25569)) * 86400000));
    return Number.isNaN(f.getTime()) ? String(n) : `${String(f.getUTCDate()).padStart(2, "0")}/${String(f.getUTCMonth() + 1).padStart(2, "0")}/${f.getUTCFullYear()}`;
  }
  const textoRico = nodo => porNombre(nodo, "t").filter(t => t.parentNode.localName !== "rPh").map(t => t.textContent).join("");

  async function leerExcel(buf) {
    const piezas = leerIndiceZip(buf);
    const libro = await leerXml(buf, piezas, "xl/workbook.xml");
    if (!libro) throw errorDoc("El archivo no parece un libro de Excel.");
    const rels = await leerXml(buf, piezas, "xl/_rels/workbook.xml.rels");
    const rutas = new Map((rels ? porNombre(rels, "Relationship") : []).map(r => {
      const destino = r.getAttribute("Target") || "";
      return [r.getAttribute("Id"), destino.startsWith("/") ? destino.slice(1) : `xl/${destino}`];
    }));
    const compartidasXml = await leerXml(buf, piezas, "xl/sharedStrings.xml");
    const compartidas = compartidasXml ? porNombre(compartidasXml, "si").map(textoRico) : [];
    const esFecha = estilosDeFecha(await leerXml(buf, piezas, "xl/styles.xml"));
    const pr = porNombre(libro, "workbookPr")[0];
    const base1904 = !!pr && ["1", "true"].includes(pr.getAttribute("date1904"));
    const salida = [];
    for (const hoja of porNombre(libro, "sheet")) {
      if ((hoja.getAttribute("state") || "visible") !== "visible") continue; // las hojas ocultas no se envían
      const idRel = Array.from(hoja.attributes).find(a => a.localName === "id" && a.name !== "id")?.value;
      const xml = await leerXml(buf, piezas, rutas.get(idRel) || "");
      if (!xml) continue;
      const filas = porNombre(xml, "row").map(fila => hijos(fila, "c").map(c => {
        const tipo = c.getAttribute("t");
        if (tipo === "inlineStr") return textoRico(c);
        const v = hijos(c, "v")[0]?.textContent ?? "";
        if (v === "" || tipo === "e") return "";
        if (tipo === "s") return compartidas[Number(v)] || "";
        if (tipo === "str") return v;
        if (tipo === "b") return v === "1" ? "Sí" : "No";
        // Decimales con coma, como en el resto del documento
        return esFecha[Number(c.getAttribute("s") || 0)] ? serieAFecha(Number(v), base1904) : String(Math.round(Number(v) * 1e6) / 1e6).replace(".", ",");
      }).map(t => t.replace(/\s+/g, " ").trim()).join(" | ")).filter(f => f.replace(/[|\s]/g, ""));
      if (filas.length) salida.push(`Hoja «${hoja.getAttribute("name")}»`, ...filas);
    }
    return salida.join("\n");
  }

  /* ---------- Entrada ---------- */
  const aBase64 = archivo => new Promise((ok, mal) => {
    const lector = new FileReader();
    lector.onload = () => ok(String(lector.result).split(",")[1] || "");
    lector.onerror = () => mal(errorDoc("No se puede abrir este archivo."));
    lector.readAsDataURL(archivo);
  });

  // Devuelve { nombre, pdf } o { nombre, texto, recortado }
  async function preparar(archivo) {
    const ext = (archivo.name.match(/\.([^.]+)$/) || ["", ""])[1].toLowerCase();
    if (ext === "doc" || ext === "xls") throw errorDoc(`Es un formato antiguo. Ábrelo y guárdalo como .${ext}x o PDF.`);
    if (!["pdf", "docx", "xlsx", "xlsm"].includes(ext)) throw errorDoc("Solo se pueden leer PDF, Excel (.xlsx) y Word (.docx).");
    if (ext === "pdf") {
      if (archivo.size > MAX_PDF) throw errorDoc("El PDF pesa más de 3 MB. Prueba con una versión más ligera.");
      return { nombre: archivo.name, pdf: await aBase64(archivo) };
    }
    if (archivo.size > MAX_OFFICE) throw errorDoc("El archivo pesa más de 15 MB. Prueba con una versión más ligera.");
    if (typeof DecompressionStream === "undefined") throw errorDoc("Este navegador no puede abrir Excel ni Word. Actualízalo o usa un PDF.");
    let texto;
    try {
      const buf = await archivo.arrayBuffer();
      texto = (ext === "docx" ? await leerWord(buf) : await leerExcel(buf)).trim();
    } catch (e) {
      throw e.esDocumento ? e : errorDoc("El archivo está dañado o no se puede abrir.");
    }
    if (!texto) throw errorDoc("El documento no tiene texto que leer.");
    return { nombre: archivo.name, texto: texto.slice(0, MAX_TEXTO), recortado: texto.length > MAX_TEXTO };
  }

  async function leer(archivo, catalogo) {
    const { recortado, ...envio } = await preparar(archivo);
    let r;
    try {
      r = await fetch("/api/leer-documento", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...envio, catalogo }) });
    } catch (e) {
      throw errorDoc("No hay conexión con el servicio de lectura. Rellena los datos a mano.");
    }
    const datos = await r.json().catch(() => null);
    if (!r.ok || !datos) throw errorDoc((datos && datos.error) || "La lectura de documentos no está disponible aquí. Rellena los datos a mano.");
    if (recortado) datos.dudas = ["El documento es muy largo y solo se ha leído la primera parte.", ...(datos.dudas || [])];
    return datos;
  }

  window.SofeinDocumento = { leer, preparar };
})();
