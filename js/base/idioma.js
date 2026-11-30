/* =========================================================
   IDIOMA · versión en inglés de toda la web
   Alejandra Correa · Portafolio

   La web está escrita en español. Si la persona elige inglés,
   este archivo recorre la página y cambia cada texto por su
   traducción del diccionario (js/i18n/en.js). Así no hay que
   duplicar las páginas: basta con mantener el diccionario.

   - Un párrafo con <b>, <em>, <i>… se traduce completo (con su formato).
   - Un texto suelto dentro de otra estructura se traduce solo.
   - También se traducen alt, aria-label, title, placeholder y las metas.
   - Lo que aparece después (lista de proyectos, avisos, cursor) se
     traduce al vuelo con un MutationObserver.
   ========================================================= */
(function (AC) {
  "use strict";
  const { store } = AC;
  const idioma = store.get("ac-idioma", "es") === "en" ? "en" : "es";
  AC.idioma = idioma;

  const DIC = window.EN || {};
  const REGLAS = window.EN_REGLAS || [];
  const FORMATO = new Set(["B", "STRONG", "EM", "I", "BR", "SMALL", "SUP", "SUB", "U"]);
  const NO = new Set(["SCRIPT", "STYLE", "SVG", "NOSCRIPT", "TEXTAREA", "CODE"]);
  const ATRIBUTOS = ["alt", "aria-label", "title", "placeholder", "data-cursor-txt", "data-pestana"];

  const limpiar = t => t.replace(/\s+/g, " ").trim();

  // traduce un texto: diccionario exacto o, si no, una regla (p. ej. "7 proyectos")
  function t(es) {
    const k = limpiar(es);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(DIC, k)) return DIC[k];
    // reglas para textos que cambian (conteos, "Abrir …", etiquetas con número)
    for (const [re, en] of REGLAS) if (re.test(k)) return k.replace(re, typeof en === "function" ? (...m) => en(m, x => t(x) || x) : en);
    // listas separadas por " · ": se traduce cada parte
    if (k.includes(" · ")) {
      const partes = k.split(" · "), tr = partes.map(x => t(x));
      if (tr.some(Boolean)) return partes.map((x, i) => tr[i] || x).join(" · ");
    }
    return null;
  }
  AC.t = es => (idioma === "en" && t(es)) || es;

  // un elemento "puro" solo tiene texto y etiquetas de formato
  const puro = el => Array.from(el.childNodes).every(n => n.nodeType === 3 || n.nodeType === 8 || (n.nodeType === 1 && FORMATO.has(n.tagName) && puro(n)));

  const hechos = new WeakSet();
  function traducirTexto(nodo, claves) {
    const padre = nodo.parentElement;
    if (!padre || NO.has(padre.tagName) || padre.closest("svg, [data-no-traducir]") || !limpiar(nodo.data)) return;
    // sube hasta el bloque de formato más grande (p. ej. un <p> con <b> dentro)
    let el = padre;
    while (el.parentElement && FORMATO.has(el.tagName) && puro(el.parentElement)) el = el.parentElement;
    if (puro(el) && el.children.length) {
      if (hechos.has(el)) return;
      const k = limpiar(el.innerHTML);
      if (claves) { claves.add(k); hechos.add(el); return; }
      const en = t(k); hechos.add(el);
      if (en && en !== k) el.innerHTML = en;
      return;
    }
    if (claves) { claves.add(limpiar(nodo.data)); return; }
    const en = t(nodo.data);
    if (en && en !== limpiar(nodo.data)) {
      const [, antes, , despues] = nodo.data.match(/^(\s*)([\s\S]*?)(\s*)$/);
      nodo.data = antes + en + despues;
    }
  }

  function traducirAtributos(el, claves) {
    ATRIBUTOS.forEach(a => {
      const v = el.getAttribute && el.getAttribute(a);
      if (!v || !limpiar(v)) return;
      if (claves) { claves.add(limpiar(v)); return; }
      const en = t(v); if (en && en !== limpiar(v)) el.setAttribute(a, en);
    });
  }

  function recorrer(raiz, claves) {
    if (!raiz) return;
    if (raiz.nodeType === 3) { traducirTexto(raiz, claves); return; }
    if (raiz.nodeType !== 1 || NO.has(raiz.tagName) || raiz.closest("[data-no-traducir]")) return;
    traducirAtributos(raiz, claves);
    raiz.querySelectorAll("*").forEach(el => { if (!NO.has(el.tagName) && !el.closest("svg")) traducirAtributos(el, claves); });
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const textos = []; while (w.nextNode()) textos.push(w.currentNode);
    textos.forEach(n => traducirTexto(n, claves));
  }

  function metas(claves) {
    const ms = Array.from(document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[property="og:site_name"]'));
    if (claves) { ms.forEach(m => claves.add(limpiar(m.content))); claves.add(limpiar(document.title)); return; }
    ms.forEach(m => { const en = t(m.content); if (en) m.content = en; });
    const ti = t(document.title); if (ti) document.title = ti;
    const loc = document.querySelector('meta[property="og:locale"]'); if (loc) loc.content = "en_US";
  }

  // para la página en inglés: traduce lo que hay y lo que vaya apareciendo
  AC.traducir = raiz => {
    if (idioma === "en") recorrer(raiz || document.body);
    else if (window.__claves) recorrer(raiz || document.body, window.__claves);   // solo para armar el diccionario
  };
  AC.idiomaIniciar = () => {
    document.documentElement.lang = idioma;
    if (idioma !== "en") { document.documentElement.classList.remove("traduciendo"); return; }
    metas(); recorrer(document.body);
    new MutationObserver(lista => lista.forEach(m => {
      if (m.type === "attributes") { traducirAtributos(m.target); return; }
      if (m.type === "characterData") { traducirTexto(m.target); return; }
      m.addedNodes.forEach(n => recorrer(n));
    })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
    // el título de la página de proyecto cambia después de cargar
    new MutationObserver(() => { const ti = t(document.title); if (ti && ti !== document.title) document.title = ti; })
      .observe(document.querySelector("title"), { childList: true });
    document.documentElement.classList.remove("traduciendo");
  };

  // herramienta para mantener el diccionario: AC.textosSinTraducir() en la consola
  AC.textosDePagina = () => {
    const c = new Set(window.__claves || []); metas(c);
    recorrer(document.body, c);
    // los títulos animados se parten en palabras: cuentan los textos de antes de partirlos
    document.querySelectorAll(".titulo-anim .palabra").forEach(p => c.delete(limpiar(p.textContent)));
    if (window.__claves) window.__claves.forEach(k => c.add(k));
    return Array.from(c);
  };
  AC.textosSinTraducir = () => AC.textosDePagina().filter(k => /[a-záéíóúñ]/i.test(k) && !t(k));
})(window.AC);
