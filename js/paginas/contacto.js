/* =========================================================
   PÁGINA · contacto
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, $$, C, toast } = AC;

  AC.paginas["contacto"] = () => {
    // Enlaces de cada postal según los datos de CONTACTO (js/datos.js)
    $$("[data-c]").forEach(el => {
      const k = el.dataset.c;
      const map = {
        whatsapp: [AC.wa(), "Abrir chat"],
        instagram: ["https://instagram.com/" + C.instagram, "@" + C.instagram],
        correo: ["mailto:" + C.correo, C.correo],
        behance: [C.behance, "Ver perfil"],
        tiktok: [C.tiktok, C.tiktok ? "@" + C.tiktok.split("@").pop() : ""]
      }[k];
      if (!map) return;
      // sin dato real: no mostramos el canal
      const postal = el.closest(".postal");
      // Behance sin enlace todavía: la postal se queda, con aviso
      if (k === "behance" && !C.behance) {
        el.href = "#";
        el.addEventListener("click", e => { e.preventDefault(); toast("Muy pronto encontrarás aquí mi perfil de Behance."); });
        const s = postal && $(".postal__pie small", postal); if (s) s.textContent = "Muy pronto";
        return;
      }
      if (!C[k]) { if (postal) postal.remove(); return; }
      el.href = map[0];
      const sm = postal && $(".postal__pie small", postal);
      if (sm) sm.textContent = map[1];
    });

    // Botón de copiar el correo
    $$("[data-copiar]").forEach(b => b.addEventListener("click", async () => {
      const v = C.correo;
      try {
        await navigator.clipboard.writeText(v);
        toast(`${AC.t("Copiado:")} ${v}`);
        b.textContent = AC.t("¡Listo!");
        setTimeout(() => b.textContent = AC.t("Copiar"), 1800);
      } catch (e) { toast(v); }
    }));
  };

})(window.AC);
