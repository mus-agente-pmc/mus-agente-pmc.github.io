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
