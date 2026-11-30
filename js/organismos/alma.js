/* =========================================================
   ORGANISMO · enlaces a ALMA, la app de brief
   Alejandra Correa · Portafolio
   Todos los botones con data-alma descargan la app.
   La ruta está en CONTACTO.alma (js/datos.js).
   ========================================================= */
(function (AC) {
  "use strict";
  const { $$, C, toast } = AC;
  const esApk = url => /\.apk(\?|#|$)/i.test(url);
  const esIphone = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function alma() {
    $$("[data-alma]").forEach(a => {
      if (!C.alma) {
        a.addEventListener("click", e => { e.preventDefault(); toast(AC.t("Muy pronto podrás descargar ALMA, mi app de brief.")); });
        return;
      }
      a.href = C.alma;
      if (!esApk(C.alma)) { a.target = "_blank"; a.rel = "noopener"; return; }
      // la app es para Android: se descarga como archivo
      a.setAttribute("download", "ALMA.apk");
      a.setAttribute("type", "application/vnd.android.package-archive");
      a.addEventListener("click", e => {
        if (esIphone()) { e.preventDefault(); toast(AC.t("Por ahora ALMA está disponible para Android.")); return; }
        toast(AC.t("Descargando ALMA. Si tu celular lo pide, permite instalar apps de esta fuente."));
      });
    });
  }
  Object.assign(AC, { alma });
})(window.AC);
