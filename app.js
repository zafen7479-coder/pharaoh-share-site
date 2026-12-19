(function () {
  var html = document.documentElement;
  var btn = document.getElementById('lang');
  var KEY = 'ps-lang';

  function apply(lang) {
    var ar = lang === 'ar';
    html.lang = ar ? 'ar' : 'en';
    html.dir = ar ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
      var v = ar ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (v) el.textContent = v;
    });
    btn.textContent = ar ? 'EN' : 'ع';
    btn.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل للعربية');
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'en' ? 'en' : 'ar');
  btn.addEventListener('click', function () {
    apply(html.lang === 'ar' ? 'en' : 'ar');
  });
})();
