// Escena breve al crear un estudio o expediente y al completar una fase: un tren avanza por la vía
// hasta la estación (fase) siguiente. No bloquea la pantalla y se cierra con un clic, una tecla o sola.
(() => {
  const VIAJE = 900;
  const PAUSA = 1100;
  const reducido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cerrarActual = null;

  const TREN = `<svg viewBox="0 0 64 30" width="64" height="30" aria-hidden="true">
    <path d="M3 23V8a5 5 0 0 1 5-5h32c9 0 17 7 20 15 1 3-1 5-4 5Z" fill="currentColor"/>
    <path d="M10 9h8v6h-8zM22 9h8v6h-8zM34 9h7c4 0 7 3 9 6H34z" class="hito-ventana"/>
    <circle cx="14" cy="25" r="3.4"/><circle cx="24" cy="25" r="3.4"/><circle cx="42" cy="25" r="3.4"/><circle cx="52" cy="25" r="3.4"/>
  </svg>`;

  // { titulo, detalle, estaciones: [nombre], desde: índice (-1 = entra desde fuera), hasta: índice, completo }
  function hito({ titulo, detalle = "", estaciones, desde, hasta, completo = false }) {
    if (cerrarActual) cerrarActual();
    if (reducido() || !estaciones.length) return; // el aviso de texto ya cuenta lo mismo
    const n = estaciones.length;
    const pos = i => (n === 1 ? 50 : 8 + (84 * i) / (n - 1));
    const caja = document.createElement("div");
    caja.className = "hito";
    caja.setAttribute("aria-hidden", "true"); // el texto ya se anuncia en el aviso inferior
    caja.innerHTML = `
      <div class="hito-tarjeta">
        <strong class="hito-titulo"></strong>
        <span class="hito-detalle"></span>
        <div class="hito-via">
          <i class="hito-railes"></i><i class="hito-recorrido"></i>
          ${estaciones.map((_, i) => `<span class="hito-estacion ${i <= desde ? "is-hecha" : ""}" style="left:${pos(i)}%"><b><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg></b><small></small></span>`).join("")}
          <span class="hito-tren">${TREN}</span>
        </div>
      </div>`;
    caja.querySelector(".hito-titulo").textContent = titulo;
    caja.querySelector(".hito-detalle").textContent = detalle;
    caja.querySelectorAll(".hito-estacion small").forEach((el, i) => { el.textContent = estaciones[i]; });
    document.body.appendChild(caja);

    const tren = caja.querySelector(".hito-tren");
    const recorrido = caja.querySelector(".hito-recorrido");
    const ini = desde < 0 ? -14 : pos(desde);
    const fin = pos(hasta);
    const curva = { duration: VIAJE, delay: 220, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "both" };
    tren.animate([{ left: `${ini}%` }, { left: `${fin}%` }], curva);
    recorrido.animate([{ width: `${Math.max(ini, 0)}%` }, { width: `${fin}%` }], curva);

    const llegada = setTimeout(() => {
      const estaciones = caja.querySelectorAll(".hito-estacion");
      estaciones.forEach((el, i) => {
        if (i < hasta || (completo && i === hasta)) el.classList.add("is-hecha");
        if (i === hasta) el.classList.add("is-actual");
      });
    }, 220 + VIAJE * 0.86);

    const cerrar = () => {
      if (cerrarActual !== cerrar) return;
      cerrarActual = null;
      clearTimeout(llegada);
      clearTimeout(final);
      document.removeEventListener("pointerdown", cerrar, true);
      document.removeEventListener("keydown", cerrar, true);
      caja.classList.add("is-saliendo");
      setTimeout(() => caja.remove(), 240);
    };
    const final = setTimeout(cerrar, 220 + VIAJE + PAUSA);
    cerrarActual = cerrar;
    document.addEventListener("pointerdown", cerrar, true);
    document.addEventListener("keydown", cerrar, true);
  }

  window.SofeinAnimaciones = { hito, reducido };
})();
