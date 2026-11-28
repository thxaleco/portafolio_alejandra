/* =========================================================
   ORGANISMOS · preferencias: tema claro/oscuro e idioma español/inglés
   Alejandra Correa · Portafolio
   Se guardan en el navegador (ac-tema, ac-idioma). El tema se aplica
   al instante; el idioma recarga la página ya traducida.
   El <head> de cada página aplica ambos antes de pintar (sin parpadeo).
   ========================================================= */
(function (AC) {
  "use strict";
  const { $$, store } = AC;
  const raiz = document.documentElement;

  function pintarBotones() {
    const oscuro = raiz.dataset.tema === "oscuro", en = AC.idioma === "en";
    $$("button[data-tema]").forEach(b => {
      b.setAttribute("aria-pressed", oscuro);
      b.setAttribute("aria-label", en ? (oscuro ? "Switch to light theme" : "Switch to dark theme") : (oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"));
      b.title = en ? (oscuro ? "Light theme" : "Dark theme") : (oscuro ? "Tema claro" : "Tema oscuro");
    });
    $$("button[data-idioma]").forEach(b => {
      b.firstElementChild.textContent = en ? "ES" : "EN";
      b.setAttribute("aria-label", en ? "Ver la página en español" : "View this page in English");
      b.title = en ? "Español" : "English";
      b.setAttribute("lang", en ? "es" : "en");
    });
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = oscuro ? "#1E1619" : "#683651";
  }

  AC.preferencias = () => {
    // estos botones ya tienen su texto en los dos idiomas: no se traducen
    $$("button[data-tema], button[data-idioma]").forEach(b => b.setAttribute("data-no-traducir", ""));
    pintarBotones();
    document.addEventListener("click", e => {
      if (e.target.closest("button[data-tema]")) {
        const oscuro = raiz.dataset.tema !== "oscuro";
        raiz.classList.add("cambiando-tema");
        if (oscuro) raiz.dataset.tema = "oscuro"; else delete raiz.dataset.tema;
        store.set("ac-tema", oscuro ? "oscuro" : "claro");
        pintarBotones();
        setTimeout(() => raiz.classList.remove("cambiando-tema"), 500);
      }
      if (e.target.closest("button[data-idioma]")) {
        store.set("ac-idioma", AC.idioma === "en" ? "es" : "en");
        location.reload();
      }
    });
  };
})(window.AC);
