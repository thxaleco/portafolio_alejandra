/* =========================================================
   MOLÉCULA · tarjeta de proyecto y mesa de fotografías
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, I, rot, medio, arrastrables } = AC;

  /* Vista lista: con el mismo estilo de los bloques de la ficha de proyecto
     (número grande + nombre + servicios), sin fotos. Toda la fila es un enlace. */
  function tarjeta(p, i) {
    const num = String(i + 1).padStart(2, "0");
    return `<a class="fila-proy" href="proyecto.html#${p.slug}" data-cats="${p.categorias.join(" ")}" data-cursor="ver" data-cursor-txt="Abrir">
      <span class="fila-proy__num">${num}</span>
      <h3 class="fila-proy__titulo">${p.titulo}</h3>
      <span class="fila-proy__servicios">${p.categorias.map(c => window.CATEGORIAS[c]).join(" · ")}</span>
      <span class="fila-proy__ir" aria-hidden="true">${I.flechaDiag}</span>
    </a>`;
  }

  /* mesa de trabajo: proyectos como fotografías sueltas.
     Cada foto conserva su proporción real y la mesa las acomoda en columnas
     (como fotos apiladas), creciendo en alto según lo que haya. */
  function mesa(el, lista, opciones = {}) {
    const cintas = ["", "cinta--mora"];
    el.insertAdjacentHTML("beforeend", lista.map((p, i) => `
      <div class="mesa__item" data-arrastrable data-cursor="ver" data-cursor-txt="Abrir" data-cats="${p.categorias.join(" ")}" style="left:0;top:0;--r:${rot[i % rot.length] * 1.8}deg;z-index:${10 + i}">
        <a class="abrir" href="proyecto.html#${p.slug}" aria-label="Abrir ${p.titulo}" data-cursor="ver" data-cursor-txt="Abrir">${I.flechaDiag}</a>
        <div class="marco"><span class="cinta ${cintas[i % 2]}"></span>${p.tira ? `<div class="tira-mesa">${p.tira.map(t => medio(Object.assign({ fijo: "27/14" }, t), p.color)).join("")}</div>` : medio(Object.assign({}, p.portada, { natural: true }), p.color)}<h3>${p.titulo}</h3><small>${p.cliente}</small></div>
      </div>`).join(""));
    const items = [...el.querySelectorAll(".mesa__item")];
    const reserva = opciones.reserva || 40;
    let anchoPrevio = 0, movida = false;
    const acomodar = () => {
      if (movida) return;
      const w = el.clientWidth; if (!w) return;
      const cols = w < 560 ? 2 : w < 900 ? 3 : 4;
      const colW = w / cols, alturas = Array(cols).fill(22);
      // cada foto cabe en su columna, con aire para su inclinación: no se tapan entre sí
      const ancho = Math.min(250, colW - 44);
      items.forEach(it => { it.style.width = ancho + "px"; });
      items.forEach((it, i) => {
        const c = alturas.indexOf(Math.min(...alturas));
        const iw = it.offsetWidth, dx = [0, 4, -4, 2].at(i % 4), dy = [0, 18, 8, 26].at((i + c) % 4);
        it.style.left = Math.min(w - iw - 16, Math.max(6, c * colW + (colW - iw) / 2 + dx)) + "px";
        it.style.top = (alturas.at(c) + dy) + "px";
        alturas[c] = alturas.at(c) + dy + it.offsetHeight + 40;
      });
      el.style.height = Math.max(...alturas) + reserva + "px";
      anchoPrevio = w;
    };
    // cuando alguien arrastra una foto, la mesa deja de reacomodarse sola
    el.addEventListener("pointerdown", e => { if (e.target.closest(".mesa__item") && !e.target.closest(".abrir")) movida = true; });
    // tocar la foto (sin arrastrarla) abre el proyecto
    items.forEach(it => {
      const abrir = () => it.querySelector(".abrir").click();
      it.addEventListener("click", e => { if (e.defaultPrevented || e.target.closest(".abrir")) return; abrir(); });
      it.addEventListener("keydown", e => { if (e.key === "Enter" && e.target === it) abrir(); });
    });
    el.querySelectorAll("img").forEach(img => { if (!img.complete) img.addEventListener("load", acomodar, { once: true }); });
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (el.clientWidth !== anchoPrevio) { movida = false; acomodar(); } }, 200); });
    el.acomodar = () => { movida = false; acomodar(); };
    acomodar();
    arrastrables(el);
  }

  Object.assign(AC, { tarjeta, mesa });
})(window.AC);
