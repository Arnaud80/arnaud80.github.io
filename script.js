/* ============================================================
   Bascule bilingue FR / EN — duhamel.biz
   Chaque texte porte ses deux versions dans data-fr / data-en.
   Langue par défaut : français. Préférence memorisée (localStorage).
   ============================================================ */

(function () {
  'use strict';

  var STORAGE_KEY = 'duhamel-lang';

  var titles = {
    fr: 'Arnaud Duhamel — Développeur passionné | DuduCorp',
    en: 'Arnaud Duhamel — Passionate developer | DuduCorp'
  };

  var descriptions = {
    fr: 'Portfolio d\'Arnaud Duhamel, développeur passionné : découvrez ses applications OpenRanking et TidyKinly, son parcours et ses projets personnels.',
    en: 'Portfolio of Arnaud Duhamel, a passionate developer: discover his applications OpenRanking and TidyKinly, his background and personal projects.'
  };

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') {
      lang = 'fr';
    }

    document.documentElement.lang = lang;

    // Textes : data-fr / data-en
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      var value = el.getAttribute('data-' + lang);
      if (value !== null) {
        el.textContent = value;
      }
    });

    // Textes alternatifs des images : data-fr-alt / data-en-alt
    document.querySelectorAll('[data-fr-alt]').forEach(function (el) {
      var value = el.getAttribute('data-' + lang + '-alt');
      if (value !== null) {
        el.setAttribute('alt', value);
      }
    });

    document.title = titles[lang];

    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', descriptions[lang]);
    }

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* navigation privée : on ignore */
    }
  }

  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* navigation privée : on ignore */
  }

  setLanguage(saved === 'en' ? 'en' : 'fr');
})();
