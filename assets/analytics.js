/* diorame.com · analytics.js · GoatCounter (hosted). Sin dependencias.
   - Solo envía desde diorame.com. En cualquier otro host: modo consola, sin red.
   - ?internal=1 excluye este navegador (?internal=0 lo revierte).
   - Eventos: <a data-lp="lp_open_app/hero">. Cargar antes que site.js. */
(function () {
  'use strict';
  var PROD_HOST = 'diorame.com';
  var ENDPOINT = 'https://diorame.goatcounter.com/count';
  var SCRIPT_SRC = 'https://gc.zgo.at/count.v5.js';
  var SCRIPT_SRI = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
  var APP_ORIGIN = 'https://diorame.dumaker.com/';
  var isProd = location.hostname === PROD_HOST;

  /* ── Tráfico interno (misma clave que la app) ──────────────────────
     Tiene que resolverse ANTES de cargar count.js: 'skipgc' es la clave
     que su filtro consulta (la misma que usa #toggle-goatcounter). */
  var internal = false;
  try {
    var q = new URLSearchParams(location.search).get('internal');
    if (q === '1') localStorage.setItem('diorame_internal', '1');
    else if (q === '0') { localStorage.removeItem('diorame_internal'); localStorage.removeItem('skipgc'); }
    internal = localStorage.getItem('diorame_internal') === '1';
    if (internal) localStorage.setItem('skipgc', 't');
  } catch (e) {
    /* Sin storage no se puede persistir: al menos esta carga queda excluida. */
    internal = /[?&]internal=1(&|$)/.test(location.search);
  }
  if (internal) {
    console.warn('[analytics] INTERNAL TRAFFIC: este navegador no se cuenta.');
    /* La app tiene su propio localStorage: el flag viaja en el enlace. */
    Array.prototype.forEach.call(document.querySelectorAll('a[href^="' + APP_ORIGIN + '"]'), function (a) {
      var u = new URL(a.href);
      u.searchParams.set('internal', '1');
      a.href = u.href;
    });
  }

  /* ── Referrer original tras el redirect de la raíz (se lee una vez) ── */
  var referrer;                       /* undefined = el de siempre (document.referrer) */
  try {
    var stored = sessionStorage.getItem('diorame-entry-ref');
    if (stored !== null) { referrer = stored; sessionStorage.removeItem('diorame-entry-ref'); }
  } catch (e) {}
  /* Recarga o storage bloqueado: nunca contar el router como origen. */
  if (referrer === undefined && document.referrer) {
    try {
      var from = new URL(document.referrer);
      if (from.origin === location.origin && from.pathname === '/') referrer = '';
    } catch (e) {}
  }

  /* ── Carga del contador ────────────────────────────────────────── */
  var send = !internal && isProd;
  var queue = [];
  var ready = false;
  var count = function (vars) {
    try { window.goatcounter.count(vars); } catch (e) { /* la analítica nunca rompe la página */ }
  };

  if (send) {
    window.goatcounter = { no_events: true };   /* los clics se enlazan abajo */
    if (referrer !== undefined) window.goatcounter.referrer = referrer;
    var s = document.createElement('script');
    s.async = true;
    s.src = SCRIPT_SRC;
    s.integrity = SCRIPT_SRI;
    s.crossOrigin = 'anonymous';
    s.setAttribute('data-goatcounter', ENDPOINT);
    s.onload = function () { ready = true; queue.splice(0).forEach(count); };
    document.head.appendChild(s);
  } else if (!isProd) {
    console.info('[analytics] modo consola · pageview', JSON.stringify({
      path: location.pathname,
      referrer: referrer === undefined ? document.referrer : referrer
    }));
  }

  var track = function (name) {
    if (!isProd) {
      console.info('[analytics] modo consola · event', name, internal ? '(interno: en producción no se enviaría)' : '');
      return;
    }
    if (!send) return;
    var vars = { path: name, title: name, referrer: '', event: true };
    if (ready) count(vars); else queue.push(vars);
  };

  /* ── Clics: principal y central. auxclick también salta con el derecho. */
  var onClick = function (e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var el = e.target.closest ? e.target.closest('[data-lp]') : null;
    if (el) track(el.getAttribute('data-lp'));
  };
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);

  /* ── Compartir (móvil): método que se intenta usar ─────────────── */
  var share = document.getElementById('share-btn');
  if (share) {
    share.addEventListener('click', function () {
      if (navigator.share) track('lp_share/web_share');
      else if (navigator.clipboard) track('lp_share/clipboard');
    });
  }
})();
