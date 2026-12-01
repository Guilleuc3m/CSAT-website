/* News — behaviour. One script for three places (each looks for its own hook):
   - [data-news-list]    News page: list of articles, topic filter, "show full history".
   - [data-news-latest]  Home: the three most recent articles.
   - [data-news-nav]     Article: older / newer links.  [data-news-share]: share buttons.
   Data comes from js/news-data.js (window.CSAT_NEWS). Cards are written in the
   active language and redrawn when the language is switched. */
(function () {
  "use strict";

  var NEWS = window.CSAT_NEWS || [];
  var TAGS = window.CSAT_NEWS_TAGS || {};
  var I18N = window.CSAT_I18N;
  var INITIAL = 6;                       // articles shown before "show full history"

  function lang() {
    try { return localStorage.getItem("csat-lang") === "es" ? "es" : "en"; } catch (e) { return "en"; }
  }
  function t(key) { return (I18N && I18N.t) ? I18N.t(key, lang()) : key; }
  function L(v) { return (v && typeof v === "object") ? (v[lang()] || v.en || "") : (v || ""); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function fmt(d) {
    try {
      return new Date(d + "T12:00:00").toLocaleDateString(lang() === "es" ? "es-ES" : "en-GB",
        { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d; }
  }
  var sorted = NEWS.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });

  function tagHtml(item) {
    return (item.tags || []).map(function (k) {
      return '<span class="news-tag">' + esc(TAGS[k] ? L(TAGS[k]) : k) + "</span>";
    }).join(" ");
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* ============================================================ News page */
    var list = document.querySelector("[data-news-list]");
    if (list) {
      var chipsEl = document.querySelector("[data-news-chips]");
      var countEl = document.querySelector("[data-news-count]");
      var moreEl = document.querySelector("[data-news-more]");
      var moreBtn = moreEl ? moreEl.querySelector("button") : null;
      var tag = "all", expanded = false;

      var drawChips = function () {
        if (!chipsEl) return;
        var used = [];
        sorted.forEach(function (n) { (n.tags || []).forEach(function (k) { if (used.indexOf(k) === -1) used.push(k); }); });
        var html = '<span class="news-chips__label">' + esc(t("news.filter.label")) + "</span>" +
          '<button type="button" class="news-chip" data-tag="all" aria-pressed="' + (tag === "all") + '">' + esc(t("news.filter.all")) + "</button>";
        used.forEach(function (k) {
          html += '<button type="button" class="news-chip" data-tag="' + esc(k) + '" aria-pressed="' + (tag === k) + '">' +
            esc(TAGS[k] ? L(TAGS[k]) : k) + "</button>";
        });
        chipsEl.innerHTML = html;
        chipsEl.style.display = used.length > 1 ? "" : "none";   // a single topic needs no filter
      };

      var draw = function () {
        var items = sorted.filter(function (n) { return tag === "all" || (n.tags || []).indexOf(tag) !== -1; });
        var shown = expanded ? items : items.slice(0, INITIAL);
        if (!items.length) {
          list.innerHTML = '<p class="news-empty">' + esc(t("news.empty")) + "</p>";
        } else {
          list.innerHTML = shown.map(function (n) {
            return '<article class="news-item">' +
              '<a class="news-item__img" href="' + esc(n.url) + '" tabindex="-1" aria-hidden="true">' +
                '<img class="no-zoom" src="' + esc(n.cover) + '" alt="" loading="lazy" decoding="async"></a>' +
              '<div class="news-item__body">' +
                '<div class="news-meta"><time datetime="' + esc(n.date) + '">' + esc(fmt(n.date)) + "</time> " + tagHtml(n) + "</div>" +
                '<h2 class="news-item__title"><a href="' + esc(n.url) + '">' + esc(L(n.title)) + "</a></h2>" +
                '<p class="news-item__summary">' + esc(L(n.summary)) + "</p>" +
                '<div class="news-item__foot"><span>' + esc(t("news.by")) + " " + esc(L(n.author)) + "</span>" +
                  '<a class="news-item__more" href="' + esc(n.url) + '">' + esc(t("news.readmore")) + " →</a></div>" +
              "</div></article>";
          }).join("");
        }
        if (countEl) countEl.textContent = t(items.length === 1 ? "news.count.one" : "news.count").replace("{n}", items.length);
        if (moreEl && moreBtn) {
          moreEl.hidden = items.length <= INITIAL;
          moreBtn.textContent = expanded ? t("news.showless") : t("news.showall").replace("{n}", items.length);
          moreBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
        }
      };

      if (chipsEl) chipsEl.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-tag]") : null;
        if (!b) return;
        tag = b.getAttribute("data-tag"); expanded = false;
        drawChips(); draw();
      });
      if (moreBtn) moreBtn.addEventListener("click", function () { expanded = !expanded; draw(); });
      document.addEventListener("csat:langchange", function () { drawChips(); draw(); });
      drawChips(); draw();
    }

    /* ====================================================== Home: latest 3 */
    var latest = document.querySelector("[data-news-latest]");
    if (latest) {
      var drawLatest = function () {
        var html = sorted.slice(0, 3).map(function (n) {
          return '<a class="card news-card news-card--link" href="' + esc(n.url) + '">' +
            '<div class="thumb"><img class="no-zoom" src="' + esc(n.cover) + '" alt="' + esc(L(n.coverAlt)) + '" loading="lazy" decoding="async"></div>' +
            '<span class="date">' + esc(fmt(n.date)) + "</span>" +
            "<h3>" + esc(L(n.title)) + "</h3><p>" + esc(L(n.summary)) + "</p></a>";
        }).join("");
        for (var i = sorted.length; i < 3; i++) {       // keep the grid full until there are three
          html += '<article class="card news-card"><div class="thumb">16 : 9</div>' +
            '<span class="date">— · — · 2026</span><h3>' + esc(t("home.news.placeholder.title")) + "</h3></article>";
        }
        latest.innerHTML = html;
      };
      document.addEventListener("csat:langchange", drawLatest);
      drawLatest();
    }

    /* ====================================== Article: publication date */
    var dates = document.querySelectorAll("[data-news-date]");
    if (dates.length) {
      var drawDates = function () {
        Array.prototype.forEach.call(dates, function (el) { el.textContent = fmt(el.getAttribute("data-news-date")); });
      };
      document.addEventListener("csat:langchange", drawDates);
      drawDates();
    }

    /* ============================================== Article: older / newer */
    var nav = document.querySelector("[data-news-nav]");
    var id = (document.querySelector("[data-news-id]") || {}).getAttribute ? document.querySelector("[data-news-id]").getAttribute("data-news-id") : null;
    var pos = -1;
    sorted.forEach(function (n, i) { if (n.id === id) pos = i; });

    if (nav && pos !== -1) {
      var drawNav = function () {
        var older = sorted[pos + 1], newer = sorted[pos - 1], html = "";
        if (older) html += '<a class="is-older" href="' + esc(older.url) + '"><small>← ' + esc(t("news.older")) + "</small>" + esc(L(older.title)) + "</a>";
        if (newer) html += '<a class="is-newer" href="' + esc(newer.url) + '"><small>' + esc(t("news.newer")) + " →</small>" + esc(L(newer.title)) + "</a>";
        nav.innerHTML = html;
      };
      document.addEventListener("csat:langchange", drawNav);
      drawNav();
    }

    /* ======================================================== Article: share */
    var share = document.querySelector("[data-news-share]");
    if (share && pos !== -1) {
      var canon = document.querySelector('link[rel="canonical"]');
      var url = canon ? canon.href : location.href.split("#")[0];
      var item = sorted[pos];
      var native_ = share.querySelector("[data-share=native]");
      var copy = share.querySelector("[data-share=copy]");
      var note = share.querySelector("[data-share-note]");
      var copied = false;

      var setLinks = function () {
        var title = L(item.title), u = encodeURIComponent(url), tt = encodeURIComponent(title);
        var map = {
          linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + u,
          x: "https://twitter.com/intent/tweet?text=" + tt + "&url=" + u,
          facebook: "https://www.facebook.com/sharer/sharer.php?u=" + u,
          whatsapp: "https://wa.me/?text=" + encodeURIComponent(title + " " + url),
          email: "mailto:?subject=" + tt + "&body=" + encodeURIComponent(title + "\n" + url)
        };
        Object.keys(map).forEach(function (k) {
          var a = share.querySelector("[data-share=" + k + "]");
          if (a) a.setAttribute("href", map[k]);
        });
        if (native_) { native_.setAttribute("aria-label", t("news.share.native")); native_.setAttribute("title", t("news.share.native")); }
        if (copy) { copy.setAttribute("aria-label", t("news.share.copy")); copy.setAttribute("title", t("news.share.copy")); }
        if (note) note.textContent = copied ? t("news.share.copied") : "";
      };

      if (native_ && navigator.share) {                     // phones and some browsers: the device's own share sheet
        native_.hidden = false;
        native_.addEventListener("click", function () {
          navigator.share({ title: L(item.title), text: L(item.summary), url: url }).catch(function () {});
        });
      }
      if (copy) copy.addEventListener("click", function () {
        var done = function () {
          copied = true; setLinks();
          setTimeout(function () { copied = false; setLinks(); }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt("", url); });
        else window.prompt("", url);
      });
      share.hidden = false;
      document.addEventListener("csat:langchange", setLinks);
      setLinks();
    }
  });
})();
