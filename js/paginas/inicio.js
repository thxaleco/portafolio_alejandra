/* =========================================================
   PÁGINA · inicio
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, mesa } = AC;

  AC.paginas["inicio"] = () => {
    const d = $("#mesa-inicio");
    if (d) mesa(d, window.PROYECTOS.slice(0, 4), { reserva: 70 });
  };

})(window.AC);
