/* News — Spanish translations (and English strings used from JavaScript).
   Loaded after i18n.js on blog.html, index.html and every news article.
   English of the articles is authored in the article's HTML; Spanish lives here
   under news.<id>.* keys.

   Conventions: «guillemets» for quotation marks inside Spanish text. */
(function () {
  var d = window.CSAT_I18N && window.CSAT_I18N.dict;
  if (!d) return;

  /* ---- English strings that JavaScript needs at run time ---- */
  Object.assign(d.en, {
    "news.readmore": "Read more",
    "news.by": "By",
    "news.filter.all": "All",
    "news.showall": "Show full history ({n})",
    "news.showless": "Show only the latest",
    "news.count": "{n} news",
    "news.count.one": "1 news",
    "news.empty": "No news in this category yet.",
    "news.older": "Older",
    "news.newer": "Newer",
    "news.share.copy": "Copy link",
    "news.share.copied": "Link copied",
    "news.share.native": "Share…"
  });

  Object.assign(d.es, {
    /* ---- Interface ---- */
    "news.eyebrow": "Novedades del CSAT",
    "news.lead": "Actividades, proyectos e hitos del Centro de Tecnología Espacial y nano/micro SATélites.",
    "news.filter.label": "Tema",
    "news.filter.all": "Todas",
    "news.readmore": "Leer más",
    "news.by": "Por",
    "news.showall": "Ver todo el historial ({n})",
    "news.showless": "Ver solo las más recientes",
    "news.count": "{n} noticias",
    "news.count.one": "1 noticia",
    "news.empty": "Todavía no hay noticias en esta categoría.",
    "news.older": "Anterior",
    "news.newer": "Siguiente",
    "news.back": "Todas las noticias",
    "news.share": "Compartir",
    "news.share.copy": "Copiar enlace",
    "news.share.copied": "Enlace copiado",
    "news.share.native": "Compartir…",
    "news.sh.linkedin": "Compartir en LinkedIn",
    "news.sh.x": "Compartir en X",
    "news.sh.facebook": "Compartir en Facebook",
    "news.sh.whatsapp": "Compartir en WhatsApp",
    "news.sh.email": "Compartir por correo",
    "news.tag.outreach": "Divulgación",
    "news.tag.projects": "Proyectos",
    "news.tag.st3llarsat1": "ST3LLARsat1",
    "news.tag.facilities": "Instalaciones",
    "news.tag.team": "Equipo",
    "news.related": "Relacionado",
    "news.related.outreach": "Divulgación: todas nuestras actividades y material educativo gratuito",

    /* ---- Article: Semana de la Ciencia e Innovación 2026 ---- */
    "news.sc26.title": "Aprendiendo cómo se controlan los CubeSats en el CSAT",
    "news.sc26.sub": "durante nuestra actividad de divulgación para la «Semana de la Ciencia e Innovación 2026».",
    "news.sc26.p1": "El pasado sábado 21 de noviembre de 2026, y una vez más en un día de lluvia, el <a href=\"index.html\">CSAT</a> recibió a 30 personas (entre ellas bastantes niños y niñas) en el marco de nuestra actividad para la «<em>Semana de la Ciencia y la Innovación</em> 2026».",
    "news.sc26.p2": "El Prof. <a href=\"https://aero.uc3m.es/people/andres-marcos-esteban/\" target=\"_blank\" rel=\"noopener\">Andrés Marcos</a>, el Dr. <a href=\"https://aero.uc3m.es/people/gabriele-dessena/\" target=\"_blank\" rel=\"noopener\">Gabriele Dessena</a> y el joven investigador del CSAT D. <a href=\"https://www.linkedin.com/in/guillermotoledoa/?locale=en\" target=\"_blank\" rel=\"noopener\">Guillermo Toledo</a> ofrecieron una <a href=\"downloads/outreach/01-controlando-cubesats-es.pdf\" target=\"_blank\" rel=\"noopener\">presentación sobre cómo se controlan los CubeSats</a> alrededor de la Tierra mediante su magnetosfera y unos componentes actuadores especiales llamados magnetopares —que aprovechan la relación entre electricidad y magnetismo para interactuar con la magnetosfera y provocar un cambio de actitud—. A continuación se hizo una visita al CSAT, donde mostramos nuestros bancos de pruebas y equipos de verificación y validación, tanto los de bajo coste (normalmente construidos por nuestros estudiantes) como los más costosos: desde el laboratorio de ADCS (que alberga una gran jaula de Helmholtz de 2,5 m y una mesa de cojinetes de aire de primer nivel, capaz de ensayar microsatélites de hasta 200 kg) hasta el laboratorio SIL/HIL (con instrumentación avanzada de GNSS y de procesado de señal), y también nuestro Centro de Operaciones de CubeSats (CSOC) y la sala blanca de 70 m² (esta última desde fuera, para conservar sus condiciones de limpieza espacial).",
    "news.sc26.p3": "La actividad concluyó con nuestro taller «hazlo tú mismo» (DIY) «Cómo fabricar un magnetopar», en el que nuestros invitados aprendieron a construir un actuador casero para CubeSats con un tornillo, un poco de hilo de cobre y una pila de 9 V. Niños y adultos disfrutaron montando el magnetopar y midiendo con sus teléfonos móviles los campos magnéticos que generaba, lo que ayudó a consolidar los conceptos explicados en la presentación —y, con suerte, despertó también la chispa de la curiosidad y el interés en algunos de nuestros futuros jóvenes ingenieros, científicos y matemáticos.",
    "news.sc26.p4": "Gracias a los participantes por su interés; a los equipos de organización y apoyo de la UC3M (de la Oficina de Información y Divulgación de la Ciencia y la Innovación (<a href=\"https://www.uc3m.es/about-uc3m/oidci\" target=\"_blank\" rel=\"noopener\">OIDCI</a>), de la Oficina de Infraestructuras, Obras y Sostenibilidad Ambiental (<a href=\"https://www.uc3m.es/isoc/home\" target=\"_blank\" rel=\"noopener\">ISOC</a>) y de la <a href=\"https://www.uc3m.es/library/home\" target=\"_blank\" rel=\"noopener\">Biblioteca</a> de la Escuela Politécnica Superior); y a la <a href=\"https://www.madrimasd.org/\" target=\"_blank\" rel=\"noopener\">Fundación MadrI+D</a> por su impulso a las actividades de investigación y divulgación.",
    "news.sc26.p5": "También queremos agradecer al Clúster del Espacio de la Comunidad de Madrid (<a href=\"https://citt-espacio.madrimasd.org/\" target=\"_blank\" rel=\"noopener\">CITT-Espacio</a>) su apoyo económico para desarrollar esta actividad y otras actividades y materiales de promoción del espacio, que pueden encontrarse en nuestra página de «Divulgación» (<a href=\"outreach.html\">https://csat.uc3m.es/outreach.html</a>).",
    "news.sc26.li": "Publicación en LinkedIn",
    "news.sc26.alt": "Montaje de la actividad: cartel de la Semana de la Ciencia y la Innovación 2026, fotos de la presentación y de la visita al laboratorio, y logos del CSAT, CITT-Espacio, la Fundación madri+d y los organismos financiadores."
  });
})();
