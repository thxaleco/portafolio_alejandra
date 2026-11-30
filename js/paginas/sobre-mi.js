/* =========================================================
   PÁGINA · sobre-mi
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, $$ } = AC;

  /* "Lo que pasa detrás": las fotos se acomodan en columnas, cada una en su
     espacio y con aire para su inclinación, así ninguna tapa a otra.
     Se pueden seguir arrastrando; si alguien mueve una, ya no se reacomodan. */
  function acomodarDetras() {
    const caja = $(".bts"); if (!caja) return;
    const fotos = $$(".bts__foto", caja);
    let movida = false, anchoPrevio = 0;
    const acomodar = () => {
      const w = caja.clientWidth; if (!w || movida) return;
      const cols = w < 560 ? 2 : w < 900 ? 3 : 4;
      const colW = w / cols, ancho = Math.min(240, colW - 40), alturas = Array(cols).fill(16);
      fotos.forEach(f => { f.style.width = ancho + "px"; });
      fotos.forEach((f, i) => {
        const c = alturas.indexOf(Math.min(...alturas));
        f.style.left = (c * colW + (colW - ancho) / 2) + "px";
        f.style.top = (alturas[c] + [0, 14, 6, 20][(i + c) % 4]) + "px";
        alturas[c] += f.offsetHeight + 46 + [0, 14, 6, 20][(i + c) % 4];
      });
      caja.style.height = Math.max(...alturas) + 20 + "px";
      anchoPrevio = w;
    };
    caja.addEventListener("pointerdown", e => { if (e.target.closest(".bts__foto")) movida = true; });
    $$("img", caja).forEach(img => { if (!img.complete) img.addEventListener("load", acomodar, { once: true }); });
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (caja.clientWidth !== anchoPrevio) { movida = false; acomodar(); } }, 200); });
    acomodar();
  }

  AC.paginas["sobre-mi"] = () => {
    acomodarDetras();
  };

})(window.AC);
