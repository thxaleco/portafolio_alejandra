/* =========================================================
   PÁGINA · proyecto
   Alejandra Correa · Portafolio
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, $$, reduce, I, rot, luz, medio, boceto, partirTitulos, revelar, lupas, toast } = AC;

  /* Bloques de la ficha: solo se muestran los que tienen información en datos.js */
  function secciones(p) {
    const { medio, boceto, rot, luz } = AC;
    const b = [];
    if (p.concepto) b.push(["Concepto", `<div><h2 class="titulo-anim">${p.concepto.titulo}</h2><p data-anim="subir">${p.concepto.texto}</p>
              ${p.paleta ? `<div class="paleta-proy" data-anim="subir">${p.paleta.map(c => `<button type="button" style="background:${c};color:${luz(c) ? "#4A2539" : "#F6F4EE"}" data-color="${c}" title="Copiar ${c}">${c}</button>`).join("")}</div>` : ""}
            </div>`]);
    if (p.pasos) b.push(["Proceso", `<div><h2 class="titulo-anim">Del primer trazo a la pieza</h2>
              <div class="proceso-pasos">${p.pasos.map((s, k) => `<div class="paso" data-anim="caer" style="--r:${rot[k]}deg;--d:${k * .1}s"><i>0${k + 1}</i><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
            </div>`]);
    if (p.antes && p.despues) b.push(["Antes / después", `<div data-anim="subir">
              <div class="antes-despues">
                <div class="antes-despues__marco">
                  ${medio(Object.assign({}, p.despues, { fijo: "16/9" }), p.color)}
                  <div class="capa-antes">${boceto(p.antes)}</div>
                  <span class="rotulo rotulo--a">Antes</span><span class="rotulo rotulo--d">Después</span>
                  <div class="divisor"></div>
                  <input type="range" min="0" max="100" value="50" aria-label="Comparar boceto y resultado">
                </div>
              </div>
            </div>`]);
    if (p.resultado) b.push(["Resultado", `<div><h2 class="titulo-anim">Así se materializó</h2><p data-anim="subir">${p.resultado}</p></div>`]);
    return b.map((x, k) => `<section class="bloque">
            <div class="bloque__num" data-anim="izq">${String(k + 1).padStart(2, "0")}<small>${x[0]}</small></div>
            ${x[1]}
          </section>`).join("\n          ");
  }

  AC.paginas["proyecto"] = () => {
    const raiz = $("#ficha");
    const render = () => {
      const PR = window.PROYECTOS;
      let slug = decodeURIComponent(location.hash.slice(1));
      // los dos VTR ahora son un solo proyecto: los enlaces viejos siguen funcionando
      if (slug === "brujula-cafetera" || slug === "raices-al-fogon") slug = "vtr-nosfui";
      let i = PR.findIndex(p => p.slug === slug); if (i < 0) i = 0;
      const p = PR[i], sig = PR[(i + 1) % PR.length];
      document.title = `${p.titulo} · Alejandra Correa`;
      raiz.innerHTML = `
        <section class="ficha-hero">
          <div class="contenedor">
            <a class="enlace" href="proyectos.html">← Todos los proyectos</a>
            <div class="row gy-4 gx-lg-5 align-items-end ficha-hero__top" style="margin-top:34px">
              <div class="col-12 col-lg-7">
                <h1 class="titulo-anim${p.tituloLineas ? " titulo-lineas" : ""}">${p.tituloLineas ? p.tituloLineas.map(l => `<span class="linea-titulo">${l}</span>`).join("") : p.titulo}</h1>
                <p class="cliente" data-anim="subir">${p.cliente}</p>
                <p class="lead" data-anim="subir" style="--d:.15s;margin-top:20px">${p.resumen}</p>
              </div>
              <div class="col-12 col-lg-5"><dl class="ficha-tecnica" data-anim="subir" style="--d:.25s">
                ${[["Año", p.anio], ["Rol", p.rol], ["Entregables", p.entregables], ["Herramientas", p.herramientas]].filter(f => f[1]).map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("")}
              </dl>
              ${p.enlace ? `<a class="btn ficha-enlace" href="${p.enlace.url}" target="_blank" rel="noopener" data-anim="subir" style="--d:.3s">${p.enlace.texto} ${I.flecha}</a>` : ""}
              </div>
            </div>
            <div class="ficha-portada" data-anim="subir" style="--d:.2s">
              <div class="marco">
                ${medio(Object.assign({ ar: "16/8" }, p.cabecera || p.portada, { natural: true }), p.color)}
              </div>
              <span class="estrella estrella--marca" data-dibujo="estrella2" style="right:-8px;top:-30px" data-girar=".08"></span>
            </div>
          </div>
        </section>
        <div class="contenedor">
          ${secciones(p)}
          
          <section class="galeria" style="padding-bottom:90px">
            ${p.galeria.map((g, k) => g.tipo === "scroll" && g.src
              ? `<div class="${g.completo ? "completo" : g.ancho ? "ancho" : ""}" data-anim="subir"><figure class="marco galeria-scroll" style="--r:${rot[k % rot.length] * .5}deg;--alto:${g.alto || "520px"}"><div class="galeria-scroll__ventana" tabindex="0" aria-label="${g.label}: desplázate para verla completa"><img src="${g.src}" alt="${g.label}" loading="lazy"></div><figcaption>${g.label} · desliza para recorrerla ↓</figcaption></figure></div>`
              : g.tipo === "youtube"
              ? `<div class="completo" data-anim="subir"><figure class="marco video-yt">${AC.youtube(g)}<figcaption>${g.label}${g.url ? ` · <a class="enlace" href="${g.url}" target="_blank" rel="noopener">Ver completo en YouTube ↗</a>` : ""}</figcaption></figure></div>`
              : g.tipo === "reel"
              ? `<div data-anim="caer" style="--r:${rot[k % rot.length]}deg"><a class="marco reel-ig" href="${g.url}" target="_blank" rel="noopener" style="--r:${rot[k % rot.length] * .5}deg" data-cursor="ver" data-cursor-txt="Ver">${medio(Object.assign({}, g, { fijo: "9/16" }), p.color)}<span class="reel-ig__play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="reel-ig__pie">${g.label} · Ver en Instagram ↗</span></a></div>`
              : g.tipo === "telefono"
              ? `<div data-anim="caer" style="--r:${rot[k]}deg"><div class="telefono" style="--r:${rot[k] * 1.5}deg">${medio(Object.assign({ video: true }, g), p.color)}</div></div>`
              : `<div class="${g.completo ? "completo" : g.ancho ? "ancho" : ""}" data-anim="subir" style="--d:${(k % 3) * .1}s"><div class="marco" style="--r:${rot[k % rot.length] * .5}deg">${medio(Object.assign({ video: g.tipo === "video", natural: true }, g), p.color)}</div></div>`).join("")}
          </section>
        </div>
        <a class="siguiente" href="proyecto.html#${sig.slug}" data-cursor="ver" data-cursor-txt="Siguiente">
          <small>Siguiente proyecto</small>
          <h2>${sig.tituloLineas ? sig.tituloLineas.map(l => `<span class="linea-titulo">${l}</span>`).join("") : sig.titulo}</h2>
          <div class="vista-previa">${medio(Object.assign({ ar: "4/5" }, sig.portada, { natural: true }), sig.color)}</div>
        </a>`;

      // antes/después
      $$(".antes-despues").forEach(ad => {
        const r = $("input", ad);
        const set = () => ad.style.setProperty("--pos", r.value + "%");
        r.addEventListener("input", set); set();
        // sin espacios sobrantes: el marco toma la proporción de la pieza final (se ve completa)
        // y la foto del antes la llena, recortada al centro
        const ph = $(".antes-despues__marco > .ph", ad), fin = $("img", ph);
        const ajustar = () => {
          if (!fin || !fin.naturalWidth) return;
          const prop = Math.min(1.78, Math.max(0.8, fin.naturalWidth / fin.naturalHeight));
          ph.style.setProperty("--ar", prop.toFixed(3));
          ad.style.setProperty("--prop", prop.toFixed(3));
        };
        if (fin && !fin.complete) fin.addEventListener("load", ajustar, { once: true });
        ajustar();
      });
      // copiar colores
      $$(".paleta-proy button").forEach(b => b.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(b.dataset.color); toast(`Color ${b.dataset.color} copiado`); }
        catch (e) { toast(`Color: ${b.dataset.color}`); }
      }));
      // vista previa que sigue al mouse
      const s = $(".siguiente"), vp = $(".vista-previa", s);
      s.addEventListener("pointermove", e => { const b = s.getBoundingClientRect(); vp.style.left = (e.clientX - b.left) + "px"; vp.style.top = (e.clientY - b.top) + "px"; });

      partirTitulos(); revelar(); lupas(); movimientoLocal();
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    };
    const movimientoLocal = () => {
      if (reduce) return;
      $$("[data-girar]", raiz).forEach(el => { if (el._g) return; el._g = 1; const f = parseFloat(el.dataset.girar); const up = () => { el.style.rotate = scrollY * f + "deg"; }; addEventListener("scroll", up, { passive: true }); up(); });
    };
    addEventListener("hashchange", render);
    render();
  };

})(window.AC);
