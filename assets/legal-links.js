(function () {
  if (/^\/(terms|privacy|refund)(\/|$)/.test(location.pathname)) return;
  var links = [
    ['/terms/', 'قوانین و شرایط سفارش'],
    ['/privacy/', 'حریم خصوصی'],
    ['/refund/', 'لغو سفارش و بازگشت وجه']
  ];
  function add() {
    var footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.mehab-legal-links')) {
      var nav = document.createElement('nav');
      nav.className = 'mehab-legal-links';
      nav.setAttribute('aria-label', 'صفحات حقوقی');
      nav.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:14px auto 4px;padding:0 16px;font-size:13px;line-height:1.9;text-align:center';
      links.forEach(function (item) {
        var a = document.createElement('a');
        a.href = item[0];
        a.textContent = item[1];
        a.style.cssText = 'color:#d4af37;text-decoration:none';
        nav.appendChild(a);
      });
      footer.appendChild(nav);
    }
    var form = document.querySelector('form');
    var buttons = form ? Array.prototype.slice.call(form.querySelectorAll('button')) : [];
    var submit = form ? (form.querySelector('button[type="submit"]') || buttons.filter(function (b) { return b.textContent.indexOf('ثبت سفارش') !== -1; })[0] || buttons[0]) : null;
    if (submit && !form.querySelector('.mehab-legal-notice')) {
      var p = document.createElement('p');
      p.className = 'mehab-legal-notice';
      p.style.cssText = 'margin:12px 0;font-size:12.5px;line-height:1.9;text-align:center;color:rgba(255,247,224,.72)';
      p.innerHTML = 'با ارسال فرم، <a href="/terms/" style="color:#d4af37">قوانین و شرایط سفارش</a> و <a href="/privacy/" style="color:#d4af37">سیاست حریم خصوصی</a> را می‌پذیرید.';
      submit.parentNode.insertBefore(p, submit);
    }
    return !!(footer && footer.querySelector('.mehab-legal-links') && form && form.querySelector('.mehab-legal-notice'));
  }
  function start() {
    if (add()) return;
    var observer = new MutationObserver(function () { if (add()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { observer.disconnect(); add(); }, 20000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
