/* Buttons on the home page (index.mdx): search, the Runtime and Kafka switch, and Copy. */
(function () {
  function say(button, text) {
    button.textContent = text;
    clearTimeout(button.hubTimer);
    button.hubTimer = setTimeout(function () { button.textContent = 'Copy'; }, 2000);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('.hub [data-hub]');
    if (!button) return;
    var action = button.getAttribute('data-hub');

    if (action === 'search') {
      var entry = document.getElementById('search-bar-entry') || document.getElementById('search-bar-entry-mobile');
      if (entry) entry.click();
      return;
    }

    var box = button.closest('.hub-ai');
    if (action === 'copy') {
      var prompt = box.querySelector('.hub-prompt-' + box.getAttribute('data-product'));
      navigator.clipboard.writeText(prompt.textContent.trim()).then(
        function () { say(button, 'Copied'); },
        function () { say(button, 'Select and copy'); }
      );
      return;
    }

    box.setAttribute('data-product', action);
    box.querySelectorAll('.hub-ai-tabs button').forEach(function (tab) {
      tab.setAttribute('aria-pressed', String(tab === button));
    });
  });
})();
