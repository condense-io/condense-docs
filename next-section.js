/* On the last page of a top menu section, add a Next button that opens the
   first page of the following section. Styled like Mintlify's own button. */
(function () {
  var MARK = 'data-cds-next';

  function tabs() {
    return Array.prototype.slice.call(document.querySelectorAll('.nav-tabs-item'));
  }

  function nextTab() {
    var all = tabs();
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute('data-active') === 'true') return all[i + 1] || null;
    }
    return null;
  }

  function update() {
    var content = document.getElementById('content');
    if (!content) return;
    var nav = document.getElementById('pagination');
    var ours = document.querySelector('[' + MARK + ']');
    var native = nav && nav.querySelector('a[rel="next"]:not([' + MARK + '])');
    var next = nextTab();

    if (!next || native) {
      if (ours) ours.remove();
      return;
    }
    var href = next.getAttribute('href');
    if (ours && ours.getAttribute('href') === href) return;
    if (ours) ours.remove();

    var name = next.textContent.trim();
    var link = document.createElement('a');
    link.setAttribute(MARK, '');
    link.href = href;
    link.rel = 'next';
    link.className = 'cds-next';
    link.setAttribute('aria-label', 'Next section: ' + name);
    link.innerHTML = '<span></span><svg viewBox="0 0 3 6" aria-hidden="true"><path d="M0 0L3 3L0 6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    link.firstChild.textContent = name;
    /* Plain clicks go through the menu, so the page changes without a reload */
    link.addEventListener('click', function (e) {
      var tab = nextTab();
      if (!tab || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      tab.click();
    });

    if (nav) nav.appendChild(link);
    else content.insertAdjacentElement('afterend', link);
  }

  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  update();
})();
