// Tienda Agencia Mus — lógica de pago directo a wallet (sin librerías externas)
(function () {
  var resumen = document.getElementById('resumen');
  var importeEl = document.getElementById('importe');
  var refEl = document.getElementById('refpedido');
  var mailBtn = document.getElementById('yaPague');
  var toast = document.getElementById('toast');
  var L = document.body.dataset;

  function mostrarToast(texto) {
    toast.textContent = texto;
    toast.style.display = 'block';
    setTimeout(function () { toast.style.display = 'none'; }, 3500);
  }

  document.querySelectorAll('.buy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nombre = btn.dataset.name, precio = btn.dataset.price, ref = btn.dataset.ref;
      resumen.textContent = nombre;
      importeEl.textContent = precio + ' USDT';
      refEl.textContent = ref;
      var bb = document.getElementById('bbTxt');
      if (bb) { bb.textContent = nombre + ' — ' + precio + ' USDT'; }
      var asunto = encodeURIComponent(L.mailSubject + ' ' + ref);
      var cuerpoTxt = L.mailBody.split('%0A').join('\n').replace('{prod}', nombre).replace('{ref}', ref).replace('{imp}', precio);
      var cuerpo = encodeURIComponent(cuerpoTxt);
      mailBtn.href = 'mailto:mus.agente.pmc@gmail.com?subject=' + asunto + '&body=' + cuerpo;
      var tgBtn = document.getElementById('tgAviso');
      if (tgBtn && L.tgBody) {
        var tgTxt = L.tgBody.split('%0A').join('\n').replace('{prod}', nombre).replace('{ref}', ref).replace('{imp}', precio);
        tgBtn.href = 'https://t.me/PMCShopCuba?text=' + encodeURIComponent(tgTxt);
      var waBtn = document.getElementById('waAviso');
      if (waBtn && L.waBody) {
        var waTxt = L.waBody.split('%0A').join('\n').replace('{prod}', nombre).replace('{ref}', ref).replace('{imp}', precio);
        waBtn.href = 'https://wa.me/5355495059?text=' + encodeURIComponent(waTxt);
      }
      }
      document.getElementById('pago').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.copybtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var full = btn.dataset.full;
      function ok() { mostrarToast(L.copiedMsg + ' …' + full.slice(-6)); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = full; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); ok(); } catch (e) { mostrarToast(full); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(full).then(ok, fallback);
      } else { fallback(); }
    });
  });
})();

// v3.2 — reveal al hacer scroll, contadores animados y terminal que se escribe sola
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.card, h2, .viaje, .aprende, .bento, .term, .ticker');
  if ('IntersectionObserver' in window && !reduce) {
    els.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }
  function animCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) { return; }
    if (reduce) { el.textContent = target; return; }
    var t0 = null;
    function step(ts) {
      if (!t0) { t0 = ts; }
      var p = Math.min((ts - t0) / 1100, 1);
      var ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease);
      if (p < 1) { requestAnimationFrame(step); }
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { animCount(e.target); io2.unobserve(e.target); } }); }, { threshold: 0.4 });
    counters.forEach(function (el) { io2.observe(el); });
  } else { counters.forEach(animCount); }
  var pre = document.getElementById('term');
  if (pre && !reduce) {
    var full = pre.textContent;
    pre.textContent = '';
    var started = false;
    function type() {
      var i = 0;
      (function tick() { i += 2; pre.textContent = full.slice(0, i); if (i < full.length) { setTimeout(tick, 16); } })();
    }
    if ('IntersectionObserver' in window) {
      var io3 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !started) { started = true; type(); io3.disconnect(); } }); }, { threshold: 0.3 });
      io3.observe(pre);
    } else { type(); }
  }
})();
