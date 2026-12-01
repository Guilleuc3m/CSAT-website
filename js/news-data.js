/* News index — ONE entry per article.
   This file feeds the News page (blog.html), the "latest news" strip on the home
   page and the older/newer links at the foot of every article. The article itself
   lives in its own HTML page (copy tools/news-template.html).

   To publish a news item:
     1. Put the cover image (square, ~1000 px) and the article images in images/news/.
     2. Copy tools/news-template.html to news-<short-name>.html and fill it in
        (English in the HTML, Spanish in js/i18n-news.js).
     3. Add an entry at the top of NEWS below. The order does not matter (it is sorted
        by date, newest first), but keep the newest on top for readability.

   Fields
     id        short name, also used in the page (data-news-id)
     url       the article page
     date      publication date, YYYY-MM-DD
     tags      one or more keys of TAGS
     author    shown on the card and in the article
     cover     image for the cards (square works best)
     coverAlt  alt text of the cover   { en, es }
     title     { en, es }
     summary   one or two sentences for the card { en, es }                       */
(function () {
  "use strict";

  window.CSAT_NEWS_TAGS = {
    outreach:    { en: "Outreach",    es: "Divulgación" },
    projects:    { en: "Projects",    es: "Proyectos" },
    st3llarsat1: { en: "ST3LLARsat1", es: "ST3LLARsat1" },
    facilities:  { en: "Facilities",  es: "Instalaciones" },
    team:        { en: "Team",        es: "Equipo" }
  };

  window.CSAT_NEWS = [
    {
      id: "semana-ciencia-2026",
      url: "news-semana-ciencia-2026.html",
      date: "2026-11-23",
      tags: ["outreach"],
      author: "A. Marcos",
      cover: "images/news/semana-ciencia-2026-cover.jpg",
      coverAlt: {
        en: "Poster of the Semana de la Ciencia y la Innovación 2026: the title and a profile of a face made of leaves and geometry.",
        es: "Cartel de la Semana de la Ciencia y la Innovación 2026: el título y un rostro de perfil formado por hojas y geometría."
      },
      title: {
        en: "Learning how CubeSats are controlled at the CSAT",
        es: "Aprendiendo cómo se controlan los CubeSats en el CSAT"
      },
      summary: {
        en: "On Saturday 21 November the CSAT welcomed 30 people, many of them kids, for our Semana de la Ciencia e Innovación 2026 activity: a talk, a tour of the labs and a DIY workshop to build a magnetorquer.",
        es: "El sábado 21 de noviembre el CSAT recibió a 30 personas, muchas de ellas niños y niñas, en nuestra actividad de la Semana de la Ciencia e Innovación 2026: una charla, una visita a los laboratorios y un taller DIY para construir un magnetopar."
      }
    }
  ];
})();
