/* =========================================================
   PÁGINA · proyectos
   Alejandra Correa · Portafolio
   Vistas: primero la mesa (collage), luego la lista por oficio.
   La lista es una fila por oficio que se despliega. Cada proyecto aparece
   en todas sus secciones, con una foto distinta en cada una:
   01 Dirección de arte (tablero) · 02 Identidad (polaroid)
   03 Piezas gráficas (polaroid) · 04 Fotografía (revelado, con una pantalla de cámara de adorno)
   05 Audiovisual (fotograma, con una claqueta de adorno) · 06 Web (navegador)
   ========================================================= */
(function (AC) {
  "use strict";
  const { $, $$, store, medio, mesa, revelar } = AC;

  // "fotos": la imagen exacta que va de cada proyecto en esa sección
  const SECCIONES = [
    { id: "direccion", nombre: "Dirección de arte", cats: ["direccion"], titulo: "Dirección <em>de arte</em>", frase: "Del concepto a la pieza: referencias, ambientes y decisiones que le dan una sola voz a todo.", pref: /foto-|frame|despues|postal|web|cartas|portada|ytimg/,
      fotos: { "velvet-club": "velvet-club/foto-2" } },
    { id: "identidad", nombre: "Identidad", cats: ["identidad"], titulo: "Identidad <em>visual</em>", frase: "Marcas que nacen de habitar a quien las lleva.", pref: /logo|sello|marca|portada/,
      fotos: { "media-kit": "media-kit/portada", "social-mind": "social-mind/biblia-marca", "bloom-store": "bloom-store/catalogo-2", "alba-lucia": "alba-lucia/logo", "tradicion-en-canasta": "tradicion-en-canasta/sello-cosecha", "nos-fui-pues-mijo": "nos-fui-pues-mijo/logo.", "marca-personal": "marca-personal/web-inicio" } },
    { id: "piezas", nombre: "Piezas gráficas", cats: ["piezas"], titulo: "Piezas <em>gráficas</em>", frase: "Las piezas que hacen circular una marca.", pref: /post|invitacion|postal|folleto|catalogo/,
      fotos: { "social-mind": "social-mind/post-1", "velvet-club": "velvet-club/invitacion-1", "media-kit": "media-kit/trabajo", "bloom-store": "bloom-store/post-1", "tradicion-en-canasta": "tradicion-en-canasta/postal-vertical-frente", "museos-pereira": "museos-pereira/folleto-2" } },
    { id: "fotografia", nombre: "Fotografía", cats: ["fotografia"], titulo: "Fotografía", frase: "Lo que veo, revelado con intención. Pasa el mouse por la foto para revelarla.", pref: /foto-|cartas|caja|nevera|platanos/, estricto: true },
    { id: "audiovisual", nombre: "Audiovisual", cats: ["audiovisual"], titulo: "Audiovisual <em>y set</em>", frase: "Videoclips, magazines, reels y VTR: dirección de arte, cámara y producción.", pref: /frame|ytimg|detras|logo-pantalla|post/, estricto: true,
      // Velvet y Bloom van al final y en formato vertical
      alFinal: ["velvet-club", "bloom-store"], verticales: ["velvet-club", "bloom-store"],
      fotos: { "velvet-club": "velvet-club/foto-1", "bloom-store": "bloom-store/post-3" } },
    { id: "web", nombre: "Web", cats: ["web"], titulo: "Diseño <em>web</em>", frase: "Sitios que se recorren como un relato, incluida esta web, que es parte de mi marca personal.", pref: /\/web/, estricto: true }
  ];

  /* ---------- fotos: cada aparición de un proyecto usa una imagen distinta ---------- */
  const usadas = {};
  const imagenes = p => [p.portada, p.cabecera, p.despues, p.antes].concat(p.galeria || [])
    .filter(g => g && g.src && (!g.tipo || g.tipo === "img"))
    .filter((g, i, a) => a.findIndex(x => x.src === g.src) === i);
  const elegir = (p, pref, evitar = [], estricto = false, fija = "") => {
    const todas = imagenes(p), u = usadas[p.slug] || (usadas[p.slug] = new Set());
    // si la foto elegida no está en la galería del proyecto, se toma directo de su carpeta
    const exacta = fija && (todas.find(x => x.src.includes(fija)) || { src: `assets/proyectos/${fija.replace(/\.$/, "")}.webp`, label: p.titulo });
    if (exacta) { u.add(exacta.src); return exacta; }
    const libre = g => !u.has(g.src) && !evitar.includes(g.src);
    // en las secciones "estrictas" pesa más que la foto sea del tipo correcto que no repetirla
    const g = todas.find(x => pref.test(x.src) && libre(x)) || (estricto && todas.find(x => pref.test(x.src))) || todas.find(libre) || todas.find(x => pref.test(x.src)) || todas[0] || p.portada;
    if (g && g.src) u.add(g.src);
    return g;
  };

  const servicios = p => p.categorias.filter(c => window.CATEGORIAS[c]).map(c => window.CATEGORIAS[c]).join(" · ");
  const herramientas = p => (p.herramientas || "").split(",").map(h => h.trim()).filter(Boolean)
    .map(h => `<span class="etiqueta">${h}</span>`).join("");
  const enlace = (p, clase, extra = "") => `<a class="${clase}" data-cats="${p.categorias.join(" ")}" href="proyecto.html#${p.slug}" data-cursor="ver" data-cursor-txt="Abrir" ${extra}>`;
  const nat = (g, p) => medio(Object.assign({}, g, { natural: true }), p.color);
  const fijo = (g, p, ar) => medio(Object.assign({}, g, { fijo: ar }), p.color);
  const foto = (p, s) => elegir(p, s.pref, [], s.estricto, (s.fotos || {})[p.slug]);

  /* 01 · Dirección de arte: tablero con la pieza y su referencia pegada encima.
     Todas las piezas tienen el mismo tamaño, y todas las referencias también. */
  const tablero = (p, i, s) => {
    const ref = p.antes && p.antes.src && !(usadas[p.slug] || new Set()).has(p.antes.src) ? p.antes : null;
    if (ref) (usadas[p.slug] || (usadas[p.slug] = new Set())).add(ref.src);
    return `${enlace(p, "tablero-proy", 'data-anim="subir"')}
      <span class="tablero-proy__pieza">${fijo(foto(p, s), p, "4/3")}</span>
      ${ref ? `<span class="tablero-proy__ref" style="--r:${[-6, 5, -4].at(i % 3)}deg"><span class="cinta${i % 2 ? " cinta--mora" : ""}"></span>${fijo(ref, p, "1/1")}<small>${ref.label || "Referencia"}</small></span>` : ""}
      <span class="tablero-proy__texto"><h3>${p.titulo}</h3><small>${p.rol}</small></span>
    </a>`;
  };

  /* 02 y 03 · Identidad y piezas gráficas: polaroids, solo la foto y el nombre */
  const polaroid = (p, i, s) => `${enlace(p, "sello-proy", `style="--r:${[-2.5, 1.8, -1.2].at(i % 3)}deg" data-anim="caer"`)}
      <span class="sello-proy__papel">
        <span class="sello-proy__foto">${nat(foto(p, s), p)}</span>
        <span class="sello-proy__pie"><b>${p.titulo}</b><small>${p.anio || ""}</small></span>
      </span>
    </a>`;

  /* 04 · Fotografía: la foto sale "sin revelar" y se revela al pasar el mouse */
  const revelado = (p, i, s) => `${enlace(p, "revelado", 'data-anim="subir"')}
      <span class="revelado__foto">${nat(foto(p, s), p)}<span class="revelado__marca">Revelar</span></span>
      <small>${servicios(p)}</small><h3>${p.titulo}</h3>
      <p>${p.resumen || ""}</p><span class="etiquetas">${herramientas(p)}</span>
    </a>`;

  /* 05 · Audiovisual: el fotograma con su ficha (la claqueta va de adorno al lado) */
  const toma = (p, i, s) => {
    const vertical = (s.verticales || []).includes(p.slug);
    return `${enlace(p, "toma-proy" + (vertical ? " toma-proy--vertical" : ""), 'data-anim="subir"')}
      <span class="toma-proy__foto">${fijo(foto(p, s), p, vertical ? "4/5" : "16/9")}</span>
      <small>${servicios(p)}</small><h3>${p.titulo}</h3>
      <p>${p.rol}</p><span class="etiquetas">${herramientas(p)}</span>
    </a>`;
  };

  /* adornos al lado de la frase: pantalla de cámara y claqueta */
  const ADORNO = {
    fotografia: () => `<span class="adorno-camara" aria-hidden="true">
        <span class="adorno-camara__pantalla"><img alt="" draggable="false"><i class="adorno-camara__rejilla"></i><i class="adorno-camara__foco"></i><i class="adorno-camara__bateria"></i></span>
        <span class="adorno-camara__botones"><i></i><i></i><i></i></span>
      </span>`,
    audiovisual: () => `<span class="adorno-claqueta" aria-hidden="true">
        <span class="adorno-claqueta__rayas"></span>
        <span class="adorno-claqueta__tabla"><i></i><i></i><i></i></span>
      </span>`
  };

  /* 07 · Web: cada sitio en su ventana de navegador */
  const ventana = (p, i, s) => {
    const url = p.enlace && !/youtu/.test(p.enlace.url) ? p.enlace.url.replace(/^https?:\/\//, "") : p.slug === "marca-personal" ? "alejandracorrea · portafolio" : p.titulo.toLowerCase();
    return `${enlace(p, "ventana-proy", 'data-anim="subir"')}
      <span class="ventana-proy__marco">
        <span class="ventana-proy__barra" aria-hidden="true"><i></i><i></i><i></i><span>${url}</span></span>
        <span class="ventana-proy__pantalla">${nat(foto(p, s), p)}</span>
      </span>
      <h3>${p.titulo}</h3><small>${p.rol}</small>
    </a>`;
  };

  const FORMA = {
    direccion: ["tableros", tablero], identidad: ["hoja-sellos", polaroid], piezas: ["hoja-sellos hoja-sellos--piezas", polaroid],
    fotografia: ["revelados", revelado], audiovisual: ["tomas", toma], web: ["ventanas", ventana]
  };

  AC.paginas["proyectos"] = () => {
    const PR = window.PROYECTOS, cont = $("#secciones-proy");

    cont.innerHTML = SECCIONES.map((s, n) => {
      const lista = PR.filter(p => p.categorias.some(c => s.cats.includes(c)));
      // algunos proyectos van al final de su sección
      if (s.alFinal) lista.sort((a, b) => s.alFinal.indexOf(a.slug) - s.alFinal.indexOf(b.slug));
      if (!lista.length) return "";
      const [clase, pinta] = FORMA[s.id];
      return `<section class="sec-proy sec-proy--${s.id}" id="sec-${s.id}">
        <h2 class="sec-proy__titulo">
          <button class="sec-proy__fila" type="button" aria-expanded="false" aria-controls="cuerpo-${s.id}">
            <span class="sec-proy__num">${String(n + 1).padStart(2, "0")}</span>
            <span class="sec-proy__nombre">${s.titulo}</span>
            <span class="sec-proy__conteo">${lista.length} ${lista.length === 1 ? "proyecto" : "proyectos"}</span>
            <span class="sec-proy__icono" aria-hidden="true"></span>
          </button>
        </h2>
        <div class="sec-proy__cuerpo" id="cuerpo-${s.id}" hidden>
          <div class="sec-proy__cabeza"><p class="sec-proy__frase">${s.frase}</p>${ADORNO[s.id] ? ADORNO[s.id](lista, s) : ""}</div>
          <div class="${clase}">${lista.map((p, i) => pinta(p, i, s)).join("")}</div>
        </div>
      </section>`;
    }).join("");

    // la pantalla de la cámara muestra la foto que estás mirando
    const pantalla = $(".adorno-camara__pantalla img", cont);
    if (pantalla) {
      const fotos = $$(".revelado", cont), poner = a => { const im = $("img", a); if (im) pantalla.src = im.currentSrc || im.src; };
      if (fotos[0]) poner(fotos[0]);
      fotos.forEach(a => ["mouseenter", "focus"].forEach(ev => a.addEventListener(ev, () => poner(a))));
    }
    // la claqueta marca cada toma al pasar por un video
    const claqueta = $(".adorno-claqueta", cont);
    if (claqueta) $$(".toma-proy", cont).forEach(a => ["mouseenter", "focus"].forEach(ev => a.addEventListener(ev, () => {
      claqueta.classList.remove("marca"); void claqueta.offsetWidth; claqueta.classList.add("marca");
    })));

    // lista simple: cada oficio es una fila que se despliega
    const abrir = (sec, si) => {
      const b = $(".sec-proy__fila", sec), c = $(".sec-proy__cuerpo", sec);
      b.setAttribute("aria-expanded", si); c.hidden = !si; sec.classList.toggle("abierta", si);
      if (si) { revelar(); $$("[data-anim]", c).forEach(e => e.classList.add("visible")); }
    };
    $$(".sec-proy", cont).forEach(sec => $(".sec-proy__fila", sec).addEventListener("click", () => {
      const si = !sec.classList.contains("abierta"); abrir(sec, si);
      if (si) {
        const barra = document.querySelector(".barra-proy");
        const fija = barra && getComputedStyle(barra).position === "sticky" ? barra.getBoundingClientRect().bottom : 90;
        const y = sec.getBoundingClientRect().top + scrollY - fija - 16;
        scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    }));

    // la mesa: todos los proyectos sueltos
    const mesaEl = $("#mesa"), w = innerWidth, movil = w < 600;
    mesa(mesaEl, PR, { reserva: 190 });
    const deco = $$(".mesa__deco", mesaEl), oculta = $(".estrella-oculta", mesaEl);
    const fija = (el, est) => el && Object.assign(el.style, { top: "auto" }, est);
    fija(deco[0], movil ? { right: "2%", bottom: "84px", width: "96px" } : { right: "3%", bottom: "24px" });
    fija(deco[1], { left: movil ? "6%" : "34%", bottom: movil ? "100px" : "70px" });
    fija(deco[2], { left: movil ? "24%" : "48%", bottom: movil ? "108px" : "60px" });
    fija(oculta, { left: movil ? "44%" : "62%", bottom: movil ? "102px" : "64px" });

    // filtros: en la mesa filtran las fotos; en la lista muestran solo la sección elegida
    const filtros = $("#filtros");
    const catsDe = id => (SECCIONES.find(s => s.id === id) || { cats: [id] }).cats;
    filtros.innerHTML = `<button class="filtro activo" data-f="todos" type="button" aria-pressed="true">Todos<sup>${PR.length}</sup></button>` +
      SECCIONES.map(s => `<button class="filtro" data-f="${s.id}" type="button" aria-pressed="false">${s.nombre}<sup>${PR.filter(p => p.categorias.some(c => s.cats.includes(c))).length}</sup></button>`).join("");
    const aplicar = f => {
      $$(".mesa__item").forEach(t => t.classList.toggle("oculto", f !== "todos" && !t.dataset.cats.split(" ").some(c => catsDe(f).includes(c))));
      $$(".sec-proy", cont).forEach(sec => {
        sec.hidden = f !== "todos" && sec.id !== "sec-" + f;
        abrir(sec, false);   // la lista siempre empieza cerrada: solo las filas; cada oficio se abre con un clic
      });
      // la primera sección visible va sobre el papel oscuro de la cabecera
      $$(".sec-proy", cont).forEach(sec => sec.classList.remove("sec-proy--primera"));
      const primera = $$(".sec-proy", cont).find(sec => !sec.hidden); if (primera) primera.classList.add("sec-proy--primera");
      if (mesaEl.acomodar) mesaEl.acomodar();
      revelar();
    };
    filtros.addEventListener("click", e => {
      const b = e.target.closest(".filtro"); if (!b) return;
      $$(".filtro", filtros).forEach(x => { x.classList.toggle("activo", x === b); x.setAttribute("aria-pressed", x === b); });
      aplicar(b.dataset.f); store.set("ac-filtro", b.dataset.f);
    });

    // vistas: primero la mesa, luego la lista por oficio
    const vistas = $$(".vista");
    const usar = v => {
      vistas.forEach(x => { const on = x.dataset.v === v; x.classList.toggle("activa", on); x.setAttribute("aria-pressed", on); });
      cont.hidden = v !== "lista"; mesaEl.hidden = v !== "mesa";
      store.set("ac-vista", v);
      if (v === "mesa" && mesaEl.acomodar) mesaEl.acomodar();
      revelar();
    };
    vistas.forEach(b => b.addEventListener("click", () => usar(b.dataset.v)));
    usar(store.get("ac-vista", "mesa"));
    aplicar("todos");
    const f = store.get("ac-filtro", "todos");
    const bf = $(`.filtro[data-f="${f}"]`, filtros); if (bf && f !== "todos") bf.click();

    revelar();
  };

})(window.AC);
