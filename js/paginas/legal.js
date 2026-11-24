/* =========================================================
   PÁGINA · política de datos y términos
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $$, C } = AC;

  AC.paginas["legal"] = () => {
    // enlaces de contacto desde CONTACTO (js/datos.js)
    $$("[data-legal]").forEach(a => {
      const k = a.dataset.legal;
      if (k === "correo") { a.href = "mailto:" + C.correo; a.textContent = a.textContent.includes("@") ? C.correo : a.textContent; }
      if (k === "whatsapp") { a.href = "https://wa.me/" + C.whatsapp; a.target = "_blank"; a.rel = "noopener"; }
    });
  };

})(window.AC);
