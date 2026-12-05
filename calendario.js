/* Lógica compartida del calendario (página pública y panel) */
(function () {
  const C = window.JAVIDEOS;
  const MESES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  const DIAS = ["Lu","Ma","Mi","Ju","Vi","Sá","Do"];
  const DIAS_LARGO = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];

  const pad = n => String(n).padStart(2, "0");
  const clave = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  function hoy() { const t = new Date(); return clave(t.getFullYear(), t.getMonth(), t.getDate()); }

  function fechaLarga(k) {
    const [y, m, d] = k.split("-").map(Number);
    const f = new Date(y, m - 1, d);
    return `${DIAS_LARGO[f.getDay()]} ${d} de ${MESES[m - 1].toLowerCase()} de ${y}`;
  }

  function rangoMeses() {
    const [ay, am] = C.desde.split("-").map(Number);
    const [by, bm] = C.hasta.split("-").map(Number);
    const t = new Date();
    let y = ay, m = am - 1;
    if (t.getFullYear() * 12 + t.getMonth() > y * 12 + m) { y = t.getFullYear(); m = t.getMonth(); }
    const lista = [];
    while (y * 12 + m <= by * 12 + bm - 1) {
      lista.push([y, m]);
      if (++m > 11) { m = 0; y++; }
    }
    return lista;
  }

  function ocupadasDe(datos, k) {
    const dia = (datos && datos.ocupados && datos.ocupados[k]) || {};
    return C.franjas.map(f => f.id).filter(id => id in dia);
  }

  /* opts: { raiz, datos: () => datos, alClick: k => {}, permitirPasado } */
  function crear(opts) {
    const meses = rangoMeses();
    let i = 0;
    opts.raiz.innerHTML = `
      <div class="cal-nav">
        <button class="nav-btn" data-dir="-1" aria-label="Mes anterior">‹</button>
        <select class="cal-select" aria-label="Elegir mes">
          ${meses.map(([y, m], idx) => `<option value="${idx}">${MESES[m]} ${y}</option>`).join("")}
        </select>
        <button class="nav-btn" data-dir="1" aria-label="Mes siguiente">›</button>
      </div>
      <div class="cal-semana">${DIAS.map(d => `<span>${d}</span>`).join("")}</div>
      <div class="cal-grilla"></div>`;
    const sel = opts.raiz.querySelector(".cal-select");
    const prev = opts.raiz.querySelector('[data-dir="-1"]');
    const next = opts.raiz.querySelector('[data-dir="1"]');
    const grilla = opts.raiz.querySelector(".cal-grilla");

    function dibujar() {
      if (!meses.length) { grilla.innerHTML = "<p>No hay meses disponibles.</p>"; return; }
      const [y, m] = meses[i];
      const datos = opts.datos();
      const h = hoy();
      sel.value = i;
      prev.disabled = i === 0;
      next.disabled = i === meses.length - 1;
      const primero = (new Date(y, m, 1).getDay() + 6) % 7;
      const total = new Date(y, m + 1, 0).getDate();
      let html = '<span class="dia vacio"></span>'.repeat(primero);
      for (let d = 1; d <= total; d++) {
        const k = clave(y, m, d);
        const oc = ocupadasDe(datos, k);
        const pasado = k < h;
        let cls = "dia";
        if (pasado) cls += " pasado";
        if (oc.length === C.franjas.length) cls += " lleno";
        else if (oc.length) cls += " parcial";
        if (k === h) cls += " hoy";
        const puntos = C.franjas.map(f => `<i class="${oc.includes(f.id) ? "oc" : ""}"></i>`).join("");
        const off = pasado && !opts.permitirPasado ? "disabled" : "";
        html += `<button class="${cls}" data-k="${k}" ${off} aria-label="${fechaLarga(k)}"><span class="num">${d}</span><span class="puntos">${puntos}</span></button>`;
      }
      grilla.innerHTML = html;
    }

    prev.onclick = () => { if (i > 0) { i--; dibujar(); } };
    next.onclick = () => { if (i < meses.length - 1) { i++; dibujar(); } };
    sel.onchange = () => { i = Number(sel.value); dibujar(); };
    grilla.addEventListener("click", e => {
      const b = e.target.closest("button.dia");
      if (b && !b.disabled) opts.alClick(b.dataset.k);
    });

    // deslizar en celular para cambiar de mes
    let x0 = null;
    grilla.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    grilla.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) (dx < 0 ? next : prev).click();
    });

    dibujar();
    return { dibujar };
  }

  window.Calendario = { crear, fechaLarga, ocupadasDe, hoy, MESES };
})();
