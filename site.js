(function () {
  var COUNTER_ID = 115171163;

  // Yandex.Metrika counter
  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < document.scripts.length; j++) {
      if (document.scripts[j].src === r) { return; }
    }
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + COUNTER_ID, 'ym');

  window.ym(COUNTER_ID, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true
  });

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    // Goal: click on any download button/link to GitHub Releases
    document.addEventListener('click', function (event) {
      var target = event.target;
      var link = target && target.closest ? target.closest('a[href*="focus-releases"]') : null;
      if (link && typeof window.ym === 'function') {
        window.ym(COUNTER_ID, 'reachGoal', 'download');
      }
    });

    // Cookie notice
    var STORAGE_KEY = 'focus_cookie_notice_v1';
    var accepted = false;
    try {
      accepted = window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      accepted = false;
    }

    if (!accepted && !document.getElementById('cookie-banner')) {
      var banner = document.createElement('div');
      banner.id = 'cookie-banner';
      banner.className = 'cookie-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Уведомление о cookie');
      banner.innerHTML =
        '<div class="cookie-banner__text">' +
          'Мы используем cookie и Яндекс.Метрику для анализа посещаемости. ' +
          'Данные обезличены и не позволяют идентифицировать пользователя. ' +
          '<a href="/focus-landing/privacy.html#cookies">Подробнее</a>' +
        '</div>' +
        '<div class="cookie-banner__actions">' +
          '<button type="button" class="btn btn-primary btn-small" id="cookie-accept">Понятно</button>' +
        '</div>';
      document.body.appendChild(banner);

      var acceptButton = document.getElementById('cookie-accept');
      acceptButton.addEventListener('click', function () {
        try {
          window.localStorage.setItem(STORAGE_KEY, '1');
        } catch (e) {}
        if (banner.parentNode) {
          banner.parentNode.removeChild(banner);
        }
      });
    }
  });
})();
