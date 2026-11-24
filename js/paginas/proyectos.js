/* =========================================================
   PÁGINA · proyectos
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, $$, store, revelar, tarjeta, mesa } = AC;

  AC.paginas["proyectos"] = () => {
    const lista = $("#lista-proy"), mesaEl = $("#mesa"), filtros = $("#filtros");
    const PR = window.PROYECTOS;
    lista.innerHTML = PR.map(tarjeta).join("");

    // conteo por categoría
    const cats = Object.keys(window.CATEGORIAS);
    filtros.innerHTML = `<button class="filtro activo" data-f="todos" type="button" aria-pressed="true">Todos<sup>${PR.length}</sup></button>` +
      cats.map(c => `<button class="filtro" data-f="${c}" type="button" aria-pressed="false">${window.CATEGORIAS[c]}<sup>${PR.filter(p => p.categorias.includes(c)).length}</sup></button>`).join("");

    // mesa de trabajo
    // mesa de trabajo: se acomoda sola según el tamaño real de cada imagen
    const w = innerWidth;
    mesa(mesaEl, PR, { reserva: 190 });
    // decoraciones y estrella escondida en la franja libre de abajo (sin tapar la pista)
    const deco = $$(".mesa__deco", mesaEl), oculta = $(".estrella-oculta", mesaEl), movil = w < 600;
    const fija = (el, est) => el && Object.assign(el.style, { top: "auto" }, est);
    fija(deco[0], movil ? { right: "2%", bottom: "84px", width: "96px" } : { right: "3%", bottom: "24px" });
    fija(deco[1], { left: movil ? "6%" : "34%", bottom: movil ? "100px" : "70px" });
    fija(deco[2], { left: movil ? "24%" : "48%", bottom: movil ? "108px" : "60px" });
    fija(oculta, { left: movil ? "44%" : "62%", bottom: movil ? "102px" : "64px" });

    // filtros
    filtros.addEventListener("click", e => {
      const b = e.target.closest(".filtro"); if (!b) return;
      $$(".filtro", filtros).forEach(x => { x.classList.toggle("activo", x === b); x.setAttribute("aria-pressed", x === b); });
      const f = b.dataset.f;
      $$(".fila-proy, .mesa__item").forEach(t => {
        t.classList.toggle("oculto", f !== "todos" && !t.dataset.cats.split(" ").includes(f));
      });
      store.set("ac-filtro", f);
    });

    // vistas
    const vistas = $$(".vista");
    const usar = v => {
      vistas.forEach(x => { const on = x.dataset.v === v; x.classList.toggle("activa", on); x.setAttribute("aria-pressed", on); });
      lista.hidden = v !== "lista"; mesaEl.hidden = v !== "mesa";
      store.set("ac-vista", v);
      if (v === "mesa" && mesaEl.acomodar) mesaEl.acomodar();
      revelar();
    };
    vistas.forEach(b => b.addEventListener("click", () => usar(b.dataset.v)));
    usar(store.get("ac-vista", "mesa"));
    const f = store.get("ac-filtro", "todos");
    const bf = $(`.filtro[data-f="${f}"]`, filtros); if (bf && f !== "todos") bf.click();
  };

})(window.AC);
