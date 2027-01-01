/* The footer from condense.io, on every docs page. It goes inside Mintlify's own footer,
   which keeps its last row (theme switch). Styles are in footer.css. */
(function () {
  var NEWSLETTER = 'https://www.condense.io/#:~:text=Subscribe%20to%20Our%20Newsletter';
  var year = new Date().getFullYear();

  var html =
    '<div class="sf-top">' +
      '<div class="sf-brand">' +
        '<a class="sf-logo" href="https://www.condense.io/" aria-label="Condense website">' +
          '<img class="sf-light" src="/logo/light.svg" alt="" width="160" height="28"><img class="sf-dark" src="/logo/dark.svg" alt="" width="160" height="28">' +
        '</a>' +
        '<p>Redefining the Future of<br>Real-Time Data Streaming</p>' +
        '<div class="sf-social">' +
          '<a href="https://www.linkedin.com/company/realzeliot/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M4.2 9h3.3v11H4.2zM5.85 3.8a1.95 1.95 0 1 1 0 3.9 1.95 1.95 0 0 1 0-3.9zM9.7 9h3.15v1.5h.05c.45-.85 1.55-1.75 3.2-1.75 3.4 0 4.05 2.2 4.05 5.1V20h-3.3v-5.45c0-1.3 0-2.95-1.8-2.95s-2.1 1.4-2.1 2.85V20H9.7z"/></svg></a>' +
          '<a href="https://www.instagram.com/condense.io/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg></a>' +
        '</div>' +
      '</div>' +
      '<div class="sf-news">' +
        '<p class="sf-title">Subscribe to Our Newsletter</p>' +
        '<p>By subscribing, you agree to our <a class="sf-line" href="https://www.condense.io/terms-and-conditions">Terms &amp; Conditions</a></p>' +
        '<a class="sf-subscribe" href="' + NEWSLETTER + '" target="_blank" rel="noopener">Subscribe on condense.io</a>' +
      '</div>' +
    '</div>' +
    '<div class="sf-bottom">' +
      '<div><p>\u00a9 ' + year + ' Zeliot. All rights reserved.</p>' +
        '<div class="sf-legal"><a href="https://www.condense.io/privacy-policy">Privacy Policy</a><a href="https://www.condense.io/terms-and-conditions">Terms of Service</a></div></div>' +
      '<div class="sf-badges">' +
        '<img src="/images/footer/soc-2.png" alt="SOC 2 compliant" width="72" height="72" loading="lazy">' +
        '<img src="/images/footer/iso-9001.png" alt="ISO 9001:2015" width="72" height="72" loading="lazy">' +
        '<img src="/images/footer/iso-27001.png" alt="ISO 27001:2022" width="72" height="72" loading="lazy">' +
        '<img src="/images/footer/gdpr.png" alt="GDPR compliant" width="72" height="72" loading="lazy">' +
      '</div>' +
    '</div>';

  function update() {
    var footer = document.getElementById('footer');
    if (!footer || footer.querySelector('.site-footer')) return;
    var ours = document.createElement('div');
    ours.className = 'site-footer';
    ours.innerHTML = html;
    footer.appendChild(ours);
    /* Mintlify hides its footer on the home page; only an inline style can bring it back */
    footer.style.setProperty('display', 'flex', 'important');
  }

  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  update();
})();
