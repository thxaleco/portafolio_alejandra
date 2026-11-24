/* =========================================================
   ÁTOMO · medio: imagen, video o placeholder, y capa de boceto
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $ } = AC;

  /* trazos de boceto (capa que revela la lupa) */
  const TRAZOS = '<svg class="trazos" viewBox="0 0 200 200" preserveAspectRatio="none" fill="none" stroke="#683651" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity=".75">' +
    '<path d="M18 22c40-3 120-2 164 1M20 22c-2 40-1 120 1 158M182 23c2 50 1 110-1 157M21 179c50 2 110 1 160-1"/>' +
    '<path d="M38 44c30-2 70-1 96 1M38 56c22-1 44 0 60 1"/>' +
    '<path d="M44 90c10-14 30-18 44-8s10 34-8 40-38-6-38-20" stroke="#AE7F97"/>' +
    '<path d="M110 84l52 2-2 60-52-2z"/><path d="M110 84l50 62M162 86l-52 58" stroke="#849078"/>' +
    '<path d="M36 150c20 4 30-8 46-2s28 6 40-2" stroke="#AE7F97"/>' +
    '<path d="M140 160c8-6 16-6 22 0M150 152l12 8-10 8"/>' +
    '</svg>';

  /* ---------------- Placeholder / medio ---------------- */
  function medio(item = {}, extra = "") {
    const natural = item.natural && item.src && !item.fijo;
    const arv = item.fijo || item.ar;
    const ar = !natural && arv ? ` style="--ar:${arv}"` : "";
    const cls = (extra || item.color || "ph--mora") + (natural ? " ph--natural" : "");
    if (item.src) {
      const esVideo = /\.(mp4|webm|mov)$/i.test(item.src);
      const tag = esVideo
        ? `<video src="${item.src}" muted loop playsinline autoplay></video>`
        : `<img src="${item.src}" alt="${item.label || ""}" loading="lazy"${item.pos || item.contener ? ` style="${item.pos ? `object-position:${item.pos};` : ""}${item.contener ? "object-fit:contain;" : ""}"` : ""}${/maxresdefault/.test(item.src) ? ` onerror="if(this.dataset.f){this.onerror=null;this.style.visibility='hidden'}else{this.dataset.f=1;this.src=this.src.replace('maxresdefault','hqdefault')}"` : ""}>`;
      return `<div class="ph ${cls}"${ar}>${tag}</div>`;
    }
    return `<div class="ph ${cls}${item.video ? " ph--video" : ""}"${ar} data-label="${item.label || "Imagen"}" role="img" aria-label="Espacio para: ${item.label || "imagen"}"></div>`;
  }
  /* Video de YouTube: miniatura con botón; el reproductor se carga solo al tocar play */
  function youtube(item = {}) {
    const id = item.id;
    return `<div class="yt" data-yt="${id}" data-inicio="${item.inicio || 0}">
      <button class="yt__play" type="button" aria-label="Reproducir: ${item.label || "video"}">
        <img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${item.label || ""}" loading="lazy" onerror="if(this.dataset.f){this.onerror=null;this.style.visibility='hidden'}else{this.dataset.f=1;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'}">
        <span class="yt__icono" aria-hidden="true"></span>
      </button>
    </div>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest(".yt__play"); if (!b) return;
    const caja = b.closest(".yt"), id = caja.dataset.yt;
    caja.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${caja.dataset.inicio || 0}" title="${b.getAttribute("aria-label").replace("Reproducir: ", "")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  });
  function boceto(item = {}) {
    if (item.src) return medio(item);
    return `<div class="ph ph--boceto" data-label="${item.label || "Boceto"}">${TRAZOS}</div>`;
  }
  window.MEDIO = medio;
  window.BOCETO = boceto;
  Object.assign(AC, { medio, boceto, youtube });
})(window.AC);
