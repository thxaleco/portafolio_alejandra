/* =========================================================
   DATOS DE PROYECTOS
   ---------------------------------------------------------
   Para cambiar imágenes: escribe la ruta en "src", por ejemplo
   src: "assets/proyectos/bloom-portada.jpg"
   Si "src" está vacío, la web muestra un placeholder.
   Para videos usa un archivo .mp4 (tipo: "video" o "telefono").
   ========================================================= */

window.PROYECTOS = [
  {
    slug: "bloom-store",
    titulo: "Bloom Store",
    cliente: "Marca de accesorios · desde 2023",
    anio: "2023 – hoy",
    rol: "Identidad de marca, dirección de arte, contenido",
    entregables: "Logo, piezas para redes, catálogo PDF y web, reel",
    herramientas: "Illustrator, InDesign, Lightroom, CapCut",
    categorias: ["identidad", "piezas", "editorial", "audiovisual"],
    enlace: { url: "https://www.instagram.com/reel/Dcy8AifBgAV/", texto: "Ver el reel en Instagram" },
    color: "ph--mora",
    portada: { src: "assets/proyectos/bloom-store/post-3.webp", label: "Bloom Store · post de producto" },
    cabecera: { src: "assets/proyectos/bloom-store/catalogo-4.webp", label: "Bloom Store · catálogo de aretes", pos: "50% 60%" },
    resumen: "Una marca que se queda: acompaño a Bloom Store desde 2023, con un logo que no ha cambiado y una identidad que evoluciona sin perder su esencia.",
    concepto: {
      titulo: "Florecer en los detalles",
      texto: "Bloom vende piezas pequeñas, así que el concepto fue mirar de cerca: encuadres cerrados, aire alrededor y una paleta lila que deja protagonismo a cada accesorio. La identidad combina una serif delicada con fotografía de producto limpia y recursos hechos a mano: etiquetas, cajas y texturas."
    },
    pasos: [
      ["Habitar", "Conocer la tienda, el producto y a quien lo compra."],
      ["Conceptualizar", "Lilas, luz suave y joyería sobre texturas."],
      ["Sistema", "Retículas para feed, catálogo y stories."],
      ["Materializar", "Fotos de producto, piezas y edición de reel."]
    ],
    antes: { src: "assets/proyectos/bloom-store/logo-proceso.webp", label: "Proceso del logo en Illustrator" },
    despues: { src: "assets/proyectos/bloom-store/catalogo-4.webp", label: "Pieza final", ar: "16/9" },
    resultado: "Un ecosistema visual que crece con la marca: piezas para redes con identidad propia, un catálogo que funciona en PDF y en web, y un reel tipo vlog que muestra la marca desde adentro.",
    paleta: ["#B9A6E0", "#E9E3F7", "#6B5A9E", "#F6F2FB"],
    galeria: [
      { tipo: "reel", src: "assets/proyectos/bloom-store/post-2.webp", label: "Reel de Bloom Store", url: "https://www.instagram.com/reel/Dcy8AifBgAV/" },
      { tipo: "img", src: "assets/proyectos/bloom-store/post-1.webp", label: "Post · ¡Nueva colección!", ar: "4/5" },
      { tipo: "img", src: "assets/proyectos/bloom-store/post-2.webp", label: "Post · Save the date", ar: "4/5" },
      { tipo: "img", src: "assets/proyectos/bloom-store/post-3.webp", label: "Post · Mis favoritos", ar: "4/5" },
      { tipo: "img", src: "assets/proyectos/bloom-store/catalogo-2.webp", label: "Catálogo · portada", ar: "1042/1800" },
      { tipo: "img", src: "assets/proyectos/bloom-store/catalogo-1.webp", label: "Catálogo · información", ar: "1042/1800" },
      { tipo: "img", src: "assets/proyectos/bloom-store/catalogo-3.webp", label: "Catálogo · earcuff", ar: "1170/1800" },
      { tipo: "img", src: "assets/proyectos/bloom-store/catalogo-4.webp", label: "Catálogo · aretes", completo: true, ar: "1366/1595" }
    ]
  },
  {
    slug: "danny-road",
    titulo: "Danny Road",
    cliente: "Videoclip musical",
    anio: "2025",
    rol: "Equipo de arte: concepto, vestuario y ambientación",
    entregables: "Propuesta de arte, vestuario, ambientación del set",
    herramientas: "Moodboards, Illustrator, Lightroom",
    categorias: ["direccion", "audiovisual"],
    enlace: { url: "https://youtu.be/2KBNRGW3v3w", texto: "Ver el videoclip en YouTube" },
    color: "ph--ciruela",
    portada: { src: "assets/proyectos/danny-road/frame-1.webp", label: "Danny Road · fotograma del videoclip" },
    // en la mesa del inicio y de proyectos se muestra como tira de fotogramas
    tira: [
      { src: "assets/proyectos/danny-road/frame-1.webp", label: "Noche de sábado · fotograma 1" },
      { src: "assets/proyectos/danny-road/frame-3.webp", label: "Noche de sábado · fotograma 2" },
      { src: "assets/proyectos/danny-road/frame-4.webp", label: "Noche de sábado · fotograma 3" }
    ],
    resumen: "Cómo se arma el concepto de un videoclip: referentes de casino y rock convertidos en vestuario, ambientación y una atmósfera que acompaña la canción.",
    concepto: {
      titulo: "Casino, rock y una atmósfera propia",
      texto: "Partimos de dos mundos: el brillo del casino y la actitud del rock. Desde el equipo de arte traduje esos referentes en una paleta, en piezas de vestuario y en la ambientación de cada escena, para que todo lo que aparece en cuadro tenga un porqué."
    },
    pasos: [
      ["Habitar", "Escuchar la canción y entender al artista."],
      ["Referentes", "Casino, rock, texturas y luz."],
      ["Vestuario", "Siluetas, color y accesorios por personaje."],
      ["Set", "Ambientación y objetos en cuadro."]
    ],
    antes: { src: "assets/proyectos/danny-road/detras-de-camara-banda.webp", label: "Detrás de cámaras" },
    despues: { src: "assets/proyectos/danny-road/frame-3.webp", label: "Escena final" },
    resultado: "Un videoclip con una identidad visual coherente de principio a fin, en el que el arte cuenta tanto como la música.",
    paleta: ["#1E1A1C", "#B0263A", "#D4A64A", "#EFE6D6"],
    galeria: [
      { tipo: "youtube", id: "2KBNRGW3v3w", label: "Noche de sábado · videoclip", url: "https://youtu.be/2KBNRGW3v3w" },
      { tipo: "img", src: "assets/proyectos/danny-road/moodboard.webp", label: "Moodboard · elementos visuales", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/paleta.webp", label: "Paleta · juego de póker", ancho: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/vestuario-1.webp", label: "Propuesta de vestuario · 1", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/vestuario-2.webp", label: "Propuesta de vestuario · 2", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/frame-2.webp", label: "Fotograma", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/frame-3.webp", label: "Fotograma · la mesa", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/frame-4.webp", label: "Fotograma · detalle", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/danny-road/detras-de-camaras.webp", label: "Detrás de cámaras · el set" }
    ]
  },
  {
    slug: "tradicion-en-canasta",
    titulo: "Tradición en Canasta",
    cliente: "Tiendas de barrio · cultura",
    anio: "2026",
    rol: "Dirección de arte, identidad visual, diseño web, fotografía y edición (con Sofía Moncada)",
    entregables: "Registro fotográfico, postales, sellos y sitio web",
    herramientas: "Cámara, Lightroom, Illustrator",
    categorias: ["direccion", "fotografia", "identidad", "piezas", "web"],
    enlace: { url: "https://tradicionencanasta.netlify.app", texto: "Visitar el sitio web" },
    color: "ph--salvia",
    portada: { src: "assets/proyectos/tradicion-en-canasta/foto-platanos.webp", label: "Tradición en Canasta · tienda de barrio" },
    cabecera: { src: "assets/proyectos/tradicion-en-canasta/postal-horizontal-frente.webp", label: "Tradición en Canasta · postal" },
    resumen: "Lo que me enseñaron las tiendas de barrio: al habitar esos espacios descubrí que los detalles comunican más de lo que parece.",
    concepto: {
      titulo: "Los detalles comunican",
      texto: "Antes de diseñar, me senté en las tiendas: miré cómo se acomoda la mercancía, cómo se escriben los letreros a mano y cómo se saluda a cada vecino. El proyecto convierte esa cultura cotidiana en imagen, con respeto por las personas y las historias que retrata."
    },
    pasos: [
      ["Habitar", "Visitar, conversar y observar las tiendas."],
      ["Registrar", "Fotografía de objetos, letreros y gestos."],
      ["Conceptualizar", "Lo cotidiano como identidad."],
      ["Materializar", "Piezas que devuelven la mirada al barrio."]
    ],
    antes: { src: "assets/proyectos/tradicion-en-canasta/tienda-frutas.webp", label: "Registro de campo" },
    despues: { src: "assets/proyectos/tradicion-en-canasta/postal-horizontal-frente.webp", label: "Postal" },
    resultado: "Un proyecto que hace visibles prácticas que suelen pasar desapercibidas y las presenta con el detalle que merecen.",
    paleta: ["#C8553D", "#F2D0A4", "#588157", "#F7EFE2"],
    galeria: [
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/foto-platanos.webp", label: "Fotografía · tienda de barrio" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/foto-nevera.webp", label: "Fotografía · la nevera" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/foto-frutas.webp", label: "Fotografía · frutas y hierbas" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/postal-horizontal-frente.webp", label: "Postal horizontal · frente", ancho: true },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/postal-vertical-frente.webp", label: "Postal vertical · frente" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/postal-vertical-reverso.webp", label: "Postal vertical · reverso" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/postal-horizontal-reverso.webp", label: "Postal horizontal · reverso", ancho: true },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/sello-cosecha.webp", label: "Sello · Cosecha" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/web-inicio.webp", label: "Sitio web · inicio", ancho: true },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/web-tiendas.webp", label: "Sitio web · tiendas" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/web-galeria.webp", label: "Sitio web · galería" },
      { tipo: "img", src: "assets/proyectos/tradicion-en-canasta/web-relato.webp", label: "Sitio web · relato" }
    ]
  },
  {
    slug: "velvet-club",
    titulo: "Velvet Club",
    cliente: "Marca de ropa",
    anio: "2025",
    rol: "Concepto de marca, fotografía, planeación de contenidos",
    entregables: "Piezas para evento, sesión de fotos, reel",
    herramientas: "Illustrator, Lightroom, Canva, CapCut",
    categorias: ["direccion", "fotografia", "piezas", "audiovisual"],
    enlace: { url: "https://www.instagram.com/reel/DRsTl1_EWlI/", texto: "Ver el reel en Instagram" },
    color: "ph--ciruela",
    portada: { src: "assets/proyectos/velvet-club/invitacion-1.webp", label: "Velvet Club · invitación al evento" },
    cabecera: { src: "assets/proyectos/velvet-club/invitacion-1.webp", label: "Velvet Club · invitación", pos: "50% 52%" },
    resumen: "Una marca de ropa con espíritu de club: conceptualicé un evento, planeé el contenido y dirigí una sesión de fotos cálida y cercana.",
    concepto: {
      titulo: "Una invitación, no un anuncio",
      texto: "Cada pieza de Velvet Club se pensó como una invitación personal: sobres, sellos, tipografía cursiva y tonos rosa y vino. La fotografía siguió el mismo concepto, con luz natural y amigas compartiendo, para que la marca se viva como un plan y no como un catálogo."
    },
    pasos: [
      ["Conceptualizar", "El club como lugar de encuentro."],
      ["Evento", "Invitaciones con lenguaje de correspondencia."],
      ["Fotografía", "Locación, styling y dirección."],
      ["Reel", "Narrativa audiovisual de la marca."]
    ],
    antes: { src: "assets/proyectos/velvet-club/proceso-1.webp", label: "Detrás de cámaras" },
    despues: { src: "assets/proyectos/velvet-club/foto-final.webp", label: "Fotografía final" },
    resultado: "Un evento con identidad propia, una sesión fotográfica que alimenta meses de contenido y un reel que resume el espíritu de la marca.",
    paleta: ["#C7425A", "#F3D3D8", "#7A1E2E", "#E9B8C0"],
    galeria: [
      { tipo: "reel", src: "assets/proyectos/velvet-club/foto-1.webp", label: "Reel de Velvet Club", url: "https://www.instagram.com/reel/DRsTl1_EWlI/" },
      { tipo: "img", src: "assets/proyectos/velvet-club/invitacion-1.webp", label: "Invitación al evento de prelanzamiento", ar: "1012/1800" },
      { tipo: "img", src: "assets/proyectos/velvet-club/invitacion-2.webp", label: "Evento de prelanzamiento · detalles", ar: "1012/1800" },
      { tipo: "img", src: "assets/proyectos/velvet-club/foto-1.webp", label: "Fotografía · sesión en la montaña" },
      { tipo: "img", src: "assets/proyectos/velvet-club/foto-2.webp", label: "Fotografía · las tres" },
      { tipo: "img", src: "assets/proyectos/velvet-club/foto-3.webp", label: "Fotografía · cerezas" },
      { tipo: "img", src: "assets/proyectos/velvet-club/foto-4.webp", label: "Fotografía · encaje" },
      { tipo: "img", src: "assets/proyectos/velvet-club/proceso-1.webp", label: "Detrás de cámaras · dirección de la sesión" },
      { tipo: "img", src: "assets/proyectos/velvet-club/proceso-2.webp", label: "Detrás de cámaras · el set" }
    ]
  },
  {
    slug: "museos-pereira",
    titulo: "Museos de Pereira",
    cliente: "Pieza infográfica",
    anio: "2025",
    rol: "Diseño de información, diseño editorial",
    entregables: "Flyer infográfico interactivo con QR",
    herramientas: "Illustrator, InDesign",
    categorias: ["piezas", "editorial"],
    color: "ph--ciruela",
    portada: { src: "assets/proyectos/museos-pereira/folleto-2.webp", label: "Museos de Pereira · recorrido del arte" },
    cabecera: { src: "assets/proyectos/museos-pereira/folleto-2.webp", label: "Museos de Pereira · recorrido del arte", pos: "50% 0%" },
    resumen: "Una ruta por los museos y galerías de Pereira en un solo flyer: mucha información, ordenada para que den ganas de salir a recorrer la ciudad.",
    concepto: {
      titulo: "¿Por qué hablar de arte en Pereira?",
      texto: "La pieza responde a esa pregunta con una jerarquía clara: espacios, horarios y datos clave en bloques, tipografía condensada con carácter y un QR que conecta el papel con lo digital. Lo cultural, contado con orden."
    },
    pasos: [
      ["Habitar", "Visitar y listar museos y galerías."],
      ["Jerarquizar", "Decidir qué se lee primero."],
      ["Componer", "Retícula, tipografía y color."],
      ["Conectar", "QR e interacción con lo digital."]
    ],
    antes: { src: "assets/proyectos/museos-pereira/boceto.webp", label: "Proceso en Illustrator" },
    despues: { src: "assets/proyectos/museos-pereira/folleto-1.webp", label: "Folleto final", ar: "1600/1236" },
    resultado: "Un flyer que funciona como guía de bolsillo y como puerta a más información, pensado para circular impreso y en digital.",
    paleta: ["#6E1F2B", "#E8B04A", "#2F2A26", "#F1E4CC"],
    galeria: [
      { tipo: "img", src: "assets/proyectos/museos-pereira/folleto-1.webp", label: "Folleto · espacios y QR", completo: true, ar: "1600/1236" },
      { tipo: "img", src: "assets/proyectos/museos-pereira/folleto-2.webp", label: "Folleto · recorrido del arte", completo: true, ar: "1600/1236" }
    ]
  },
  {
    slug: "media-kit",
    titulo: "Media kit",
    cliente: "Valeria Alvarado · creadora de contenido",
    anio: "2026",
    rol: "Diseño editorial, dirección de arte, marca personal",
    entregables: "Media kit de una página para marcas y redes",
    herramientas: "Canva, Illustrator",
    categorias: ["identidad", "piezas", "editorial"],
    color: "ph--mora",
    portada: { src: "assets/proyectos/media-kit/portada.webp", label: "Portada · Media kit de Valeria Alvarado" },
    resumen: "El portafolio de Valeria Alvarado, cosmetóloga y creadora de contenido: quién es, su forma de conectar, su trabajo con marcas y sus planes, en una sola pieza rosa, cercana y llena de collage.",
    concepto: {
      titulo: "Un expediente que se abre",
      texto: "La pieza arranca con una carpeta rosa que dice «Portafolio», como si abriéramos su expediente. Desde ahí, estrellas de puntas, fotos recortadas con borde blanco y objetos retro (megáfono, cámara, teléfono) acompañan cada sección, y la tipografía mezcla una sans en itálica con una caligrafía para la palabra que se quiere destacar."
    },
    pasos: [
      ["Habitar", "Conocer a Valeria, su audiencia y las marcas con las que trabaja."],
      ["Identidad", "Rosa, estrellas de puntas, recortes y caligrafía."],
      ["Estructura", "Sobre mí, forma de conectar, trabajo, marcas, planes y contacto."],
      ["Materializar", "Fotos recortadas, reels en marcos y tabla de planes."]
    ],
    antes: { src: "assets/proyectos/media-kit/moodboard.webp", label: "Moodboard" },
    despues: { src: "assets/proyectos/media-kit/portada.webp", label: "Media kit final" },
    resultado: "Un media kit que se lee de arriba abajo como una conversación: presenta a Valeria, muestra su contenido real y sus marcas aliadas, y cierra con planes claros y botones para contactarla.",
    paleta: ["#E3B6C3", "#CB8A9B", "#A3536F", "#F0EAE5"],
    galeria: [
      { tipo: "img", src: "assets/proyectos/media-kit/sobre-mi.webp", label: "Sobre mí", ancho: true, ar: "1600/898" },
      { tipo: "scroll", src: "assets/proyectos/media-kit/completo.webp", label: "Vista completa", alto: "430px" },
      { tipo: "img", src: "assets/proyectos/media-kit/conectar.webp", label: "Mi forma de conectar", completo: true, ar: "1600/891" },
      { tipo: "img", src: "assets/proyectos/media-kit/trabajo.webp", label: "Conoce mi trabajo", completo: true, ar: "1600/987" },
      { tipo: "img", src: "assets/proyectos/media-kit/marcas.webp", label: "Marcas aliadas", completo: true, ar: "1600/475" },
      { tipo: "img", src: "assets/proyectos/media-kit/precios.webp", label: "Planes y precios", ancho: true, ar: "1600/929" },
      { tipo: "img", src: "assets/proyectos/media-kit/contacto.webp", label: "Trabajemos juntos", ar: "1600/894" }
    ]
  },
  {
    slug: "musica-del-alma",
    titulo: "Música del alma",
    cliente: "Producción audiovisual",
    rol: "Concepto, dirección de arte y cámara principal",
    anio: "2024",
    herramientas: "Illustrator",
    entregables: "Propuesta de concepto, referencias, locaciones y rodaje",
    concepto: { titulo: "Recuerdos de la Cali de los 70", texto: "Partimos de la Cali de los años 70 y de «¡Que viva la música!» de Andrés Caicedo para contar la historia de una chica que se reconecta con su madre, que falleció, a través de los recuerdos que encuentra de ella. Estuve en el concepto y fui la cámara principal y única del rodaje." },
    antes: { src: "assets/proyectos/musica-del-alma/referencias-visuales.webp", label: "Referencias visuales" },
    despues: { src: "assets/proyectos/musica-del-alma/frame-foto.webp", label: "Fotograma final" },
    categorias: ["direccion", "audiovisual"],
    enlace: { url: "https://youtu.be/3lxY1KhYqoY", texto: "Ver en YouTube" },
    color: "ph--ciruela",
    portada: { src: "assets/proyectos/musica-del-alma/frame-foto.webp", label: "Música del alma · fotograma" },
    cabecera: { src: "assets/proyectos/musica-del-alma/frame-titulo.webp", label: "Música del alma · título" },
    resumen: "Inspirado en la Cali de los años 70 y en «¡Que viva la música!» de Andrés Caicedo: una chica se reconecta con su madre, que falleció, a través de los recuerdos que encuentra de ella de esa época.",
    galeria: [
      { tipo: "youtube", id: "3lxY1KhYqoY", label: "Música del alma", url: "https://youtu.be/3lxY1KhYqoY" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/frame-titulo.webp", label: "Fotograma · título", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/frame-foto.webp", label: "Fotograma · los recuerdos de su madre", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/frame-escritorio.webp", label: "Fotograma · el escritorio", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/frame-fiesta.webp", label: "Fotograma · la Cali de los 70", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/referencias-70s.webp", label: "Propuesta · referencias inspiradas en los 70", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/referencias-visuales.webp", label: "Propuesta · referencias visuales", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/titulos.webp", label: "Propuesta · referencias de títulos", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/musica-del-alma/locaciones.webp", label: "Propuesta · locaciones", ar: "16/9" }
    ]
  },
  {
    slug: "social-mind",
    titulo: "Social Mind",
    cliente: "Proyecto transmedia",
    rol: "Identidad visual, diseño gráfico y editorial",
    entregables: "Biblia transmedia, piezas para redes y portadas del podcast Ecos Digitales",
    anio: "2024",
    herramientas: "Illustrator, Photoshop, InDesign",
    concepto: { titulo: "Redes en armonía, mentes en sintonía", texto: "Social Mind no busca prohibir ni rechazar las herramientas digitales, busca adaptación y manejo consciente. Presenta contenidos informativos y comparte experiencias reales de forma amigable y preventiva. Hice la identidad visual y toda la parte de diseño y editorial." },
    antes: { src: "assets/proyectos/social-mind/identidad-grafica.webp", label: "Identidad gráfica · referencias" },
    despues: { src: "assets/proyectos/social-mind/post-1.webp", label: "Pieza final" },
    categorias: ["identidad", "piezas", "editorial"],
    color: "ph--mora",
    portada: { src: "assets/proyectos/social-mind/biblia-portada.webp", label: "Social Mind · biblia transmedia" },
    resumen: "Un proyecto transmedia para transformar la forma en que vemos las herramientas digitales: no busca prohibirlas ni rechazarlas, sino aprender a usarlas de forma consciente.",
    galeria: [
      { tipo: "img", src: "assets/proyectos/social-mind/identidad-grafica.webp", label: "Identidad gráfica: logo, paleta y estilo" },
      { tipo: "img", src: "assets/proyectos/social-mind/biblia-marca.webp", label: "Biblia transmedia · portada", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/biblia-indice.webp", label: "Biblia transmedia · índice", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/biblia-ecosistema.webp", label: "Síntesis narrativa · mapa transmedia", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/biblia-piezas.webp", label: "Propuesta de identidad visual", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/biblia-piezas-2.webp", label: "Piezas del ecosistema", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/post-1.webp", label: "Post · ¿Quiénes somos?", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/post-2.webp", label: "Post · Nuestro objetivo", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/podcast-2.webp", label: "Ecos Digitales · episodio 2", ar: "1/1" },
      { tipo: "img", src: "assets/proyectos/social-mind/podcast-3.webp", label: "Ecos Digitales · episodio 3", ar: "1/1" }
    ]
  },
  {
    slug: "alba-lucia",
    titulo: "Albalucía Ángel",
    cliente: "Identidad y sitio web",
    rol: "Dirección de arte, identidad visual, diseño web, fotografía y edición",
    entregables: "Sello, paleta, ilustraciones, marcos, estampas, sesión fotográfica y sitio web",
    anio: "2025",
    herramientas: "Illustrator, Lightroom, Visual Studio Code",
    concepto: { titulo: "Cartas que nunca se envían", texto: "Un proyecto para rendir homenaje a artistas de Pereira con una marca personal que lleve su esencia. Nuestra narrativa tiene otro personaje, Mariana, que se identifica con las obras de Albalucía y con su forma de escribir; al leerlas, le escribe cartas que nunca envía para expresar lo que siente y piensa. Desarrollé toda la parte gráfica y gráfica conceptual a partir de elementos análogos, y pinté en acuarela las ilustraciones de las flores." },
    antes: { src: "assets/proyectos/alba-lucia/acuarelas-flores.webp", label: "Acuarelas pintadas a mano" },
    despues: { src: "assets/proyectos/alba-lucia/ilustraciones.webp", label: "Ilustraciones digitalizadas" },
    categorias: ["direccion", "identidad", "fotografia", "web"],
    color: "ph--salvia",
    portada: { src: "assets/proyectos/alba-lucia/cartas-2.webp", label: "Albalucía Ángel · cartas" },
    cabecera: { src: "assets/proyectos/alba-lucia/caja-1.webp", label: "Albalucía Ángel · la caja" },
    resumen: "Un homenaje a Albalucía Ángel, artista de Pereira: su marca personal y una narrativa con cartas, cajas y flores en acuarela pintadas a mano.",
    galeria: [
      { tipo: "img", src: "assets/proyectos/alba-lucia/caja-1.webp", label: "Fotografía · la caja", ancho: true },
      { tipo: "img", src: "assets/proyectos/alba-lucia/caja-2.webp", label: "Fotografía · libretas" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/cartas-2.webp", label: "Fotografía · la carta" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/cartas-1.webp", label: "Fotografía · cartas y diario", ancho: true },
      { tipo: "img", src: "assets/proyectos/alba-lucia/caja-3.webp", label: "Fotografía · abrir la caja" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/estampa-2.webp", label: "Estampa · flor" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/estampa-1.webp", label: "Estampa · la caja" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/web.webp", label: "Sitio web", completo: true },
      { tipo: "img", src: "assets/proyectos/alba-lucia/logo.webp", label: "Sello · versiones digital e impresa", ancho: true },
      { tipo: "img", src: "assets/proyectos/alba-lucia/paleta.webp", label: "Paleta" },
      { tipo: "img", src: "assets/proyectos/alba-lucia/ilustraciones.webp", label: "Ilustraciones", ancho: true },
      { tipo: "img", src: "assets/proyectos/alba-lucia/sellos.webp", label: "Marcos" }
    ]
  },
  {
    slug: "nos-fui-pues-mijo",
    titulo: "NosFui Pues Mijo",
    cliente: "Magazine audiovisual",
    rol: "Asistente de producción, identidad (logo)",
    entregables: "Logo del programa y apoyo en la producción",
    anio: "2025",
    herramientas: "Illustrator",
    concepto: { titulo: "La ruralidad del Eje Cafetero", texto: "NosFui es un magazine audiovisual y NosFui Pues Mijo fue su cuarta temporada. Quisimos mostrar distintos aspectos de la ruralidad: su cotidianidad y los planes que hay en el Eje Cafetero, principalmente en Risaralda, para conocer más la diversidad que nos ofrece. Los VTR Brújula cafetera y Raíces al fogón hacen parte de esta temporada." },
    antes: { src: "assets/proyectos/nos-fui-pues-mijo/boceto-logo.webp", label: "Proceso del logo en Illustrator" },
    despues: { src: "assets/proyectos/nos-fui-pues-mijo/logo.webp", label: "Logo final" },
    categorias: ["audiovisual", "identidad"],
    enlace: { url: "https://youtu.be/pH4I3-CPcwU", texto: "Ver el magazine completo" },
    color: "ph--ciruela",
    portada: { src: "assets/proyectos/nos-fui-pues-mijo/logo-pantalla.webp", label: "NosFui Pues Mijo · logo" },
    resumen: "La cuarta temporada de NosFui, un magazine audiovisual sobre la ruralidad del Eje Cafetero: su cotidianidad y los planes que hay, sobre todo en Risaralda. Participé en la producción y diseñé el logo.",
    galeria: [
      { tipo: "youtube", id: "pH4I3-CPcwU", label: "NosFui Pues Mijo · magazine audiovisual", url: "https://youtu.be/pH4I3-CPcwU" },
      { tipo: "img", src: "assets/proyectos/nos-fui-pues-mijo/logo.webp", label: "Logo", ar: "1013/928" },
      { tipo: "img", src: "assets/proyectos/nos-fui-pues-mijo/logo-pantalla.webp", label: "Logo en pantalla", ancho: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/nos-fui-pues-mijo/frame-1.webp", label: "Detrás de cámaras · set", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/nos-fui-pues-mijo/frame-2.webp", label: "Fotograma · conversación", ancho: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/nos-fui-pues-mijo/frame-3.webp", label: "Fotograma · escena", ar: "16/9" }
    ]
  },
  {
    slug: "vtr-nosfui",
    titulo: "Brújula cafetera y Raíces al fogón",
    tituloLineas: ["Brújula cafetera", "y Raíces al fogón"],
    cliente: "VTR · NosFui Pues Mijo",
    rol: "Concepto, producción y edición de fotografía",
    entregables: "Dos VTR",
    anio: "2025",
    herramientas: "Lightroom",
    concepto: { titulo: "Paisaje y cocina del Eje Cafetero", texto: "Dos VTR de NosFui Pues Mijo que hacen parte del mismo proyecto y pasaron por el mismo proceso. Brújula cafetera se enfoca en el paisaje cultural cafetero: los cultivos y el turismo del café. Raíces al fogón habla de la gastronomía local, las historias que se viven en la cocina y las tradiciones que pasan de generación en generación. En los dos estuve en el concepto, la producción y la edición de fotografía." },
    antes: { src: "assets/proyectos/brujula-cafetera/detras-de-camaras.webp", label: "Detrás de cámaras" },
    despues: { src: "assets/proyectos/raices-al-fogon/frame-1.webp", label: "Fotograma final" },
    categorias: ["audiovisual"],
    enlace: { url: "https://youtu.be/pH4I3-CPcwU?t=220", texto: "Ver en YouTube" },
    color: "ph--salvia",
    portada: { src: "assets/proyectos/brujula-cafetera/frame-1.webp", label: "Brújula cafetera · título", pos: "8% 50%" },
    cabecera: { src: "assets/proyectos/brujula-cafetera/frame-2.webp", label: "Brújula cafetera · cosecha" },
    resumen: "Dos VTR de NosFui Pues Mijo: Brújula cafetera, sobre el paisaje cultural cafetero, y Raíces al fogón, sobre la gastronomía local y las tradiciones que se heredan en la cocina.",
    galeria: [
      { tipo: "youtube", id: "pH4I3-CPcwU", inicio: 220, label: "Brújula cafetera · desde el minuto 3:40", url: "https://youtu.be/pH4I3-CPcwU?t=220" },
      { tipo: "img", src: "assets/proyectos/brujula-cafetera/frame-1.webp", label: "Brújula cafetera · cortinilla de título", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/brujula-cafetera/frame-2.webp", label: "Brújula cafetera · cosecha", ancho: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/brujula-cafetera/frame-3.webp", label: "Brújula cafetera · tostado", ar: "16/9" },
      { tipo: "youtube", id: "pH4I3-CPcwU", inicio: 738, label: "Raíces al fogón · desde el minuto 12:18", url: "https://youtu.be/pH4I3-CPcwU?t=738" },
      { tipo: "img", src: "assets/proyectos/raices-al-fogon/frame-titulo.webp", label: "Raíces al fogón · cortinilla de título", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/raices-al-fogon/frame-1.webp", label: "Raíces al fogón · el plato", ancho: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/raices-al-fogon/frame-2.webp", label: "Raíces al fogón · en la cocina", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/brujula-cafetera/detras-de-camaras.webp", label: "Detrás de cámaras" }
    ]
  },


  {
    slug: "marca-personal",
    titulo: "Marca personal",
    cliente: "Alejandra Correa",
    anio: "2025 – 2026",
    rol: "Identidad, relato de marca, dirección de arte, web",
    entregables: "Relato y manual de marca, portafolio PDF y web",
    herramientas: "Illustrator, Figma, HTML/CSS",
    categorias: ["direccion", "identidad", "web"],
    color: "ph--salvia",
    portada: { src: "assets/proyectos/marca-personal/web-inicio.webp", label: "Marca personal · esta web" },
    resumen: "Mi propia identidad: un collage editorial y digital con recortes, papel, puntos y trazos a mano sobre composiciones ordenadas, en ciruela, crema y verde salvia.",
    concepto: {
      titulo: "Busco estrellas en lo cotidiano",
      texto: "Construí mi marca desde tres arquetipos: la Creadora pone las manos, la Maga vuelve los fragmentos un universo y la Rebelde interrumpe lo impecable de la pantalla con lo imperfecto del papel. La estrella me acompaña a todas partes."
    },
    pasos: [
      ["Habitarme", "Qué me mueve y cómo trabajo."],
      ["Relato", "Propósito, arquetipos y voz."],
      ["Sistema", "Paleta, tipografías y recursos."],
      ["Ecosistema", "Redes, PDF y esta web."]
    ],
    resultado: "Un sistema visual que me representa en todos los formatos, incluida la web que estás viendo.",
    paleta: ["#EDEAE0", "#683651", "#849078", "#AE7F97", "#273222"],
    galeria: [
      { tipo: "img", src: "assets/proyectos/marca-personal/relato-portada.webp", label: "Marca personal · portada", completo: true, ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/marca-personal/paleta.webp", label: "Paleta de colores", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/marca-personal/estilo-visual.webp", label: "Estilo visual", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/marca-personal/estilo-redes.webp", label: "Estilo en redes", ar: "16/9" },
      { tipo: "img", src: "assets/proyectos/marca-personal/web-inicio.webp", label: "Web · inicio", completo: true },
      { tipo: "img", src: "assets/proyectos/marca-personal/web-sobre-mi.webp", label: "Web · sobre mí", ancho: true },
      { tipo: "img", src: "assets/proyectos/marca-personal/web-contacto.webp", label: "Web · contacto" }
    ]
  }
];

window.CATEGORIAS = {
  direccion: "Dirección de arte",
  identidad: "Identidad",
  editorial: "Editorial",
  piezas: "Piezas gráficas",
  audiovisual: "Audiovisual",
  fotografia: "Fotografía",
  web: "Web / UI"
};

/* Contacto: cambia aquí tus datos y se actualizan en toda la web */
window.CONTACTO = {
  whatsapp: "573103982677",
  // mensaje con el que se abre el chat de WhatsApp (el número no se muestra en la web)
  whatsappMensaje: "Hola Ale, me gustaría trabajar contigo. Esta es mi idea: ",
  instagram: "alewithluv",
  correo: "designsbyalejandrac@gmail.com",
  behance: "https://www.behance.net/alecdesign5",
  tiktok: "https://www.tiktok.com/@aleewithluv",
  // ALMA, la app de brief (Android). Si algún día la subes a otra parte, cambia solo esta ruta.
  alma: "descargas/alma.apk"
};
