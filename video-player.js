/* Plays YouTube videos on the page. Each video is a link to YouTube with a
   thumbnail. The YouTube player loads only when someone clicks, and the title
   under the video stays a link to YouTube. */
(function () {
  function videoId(href) {
    var m = /[?&]v=([\w-]{11})/.exec(href || '');
    return m ? m[1] : null;
  }

  function stop(box) {
    var old = box.querySelector('.cds-player-frame');
    if (old) old.remove();
    box.removeAttribute('data-playing');
  }

  function play(box, id, title, start) {
    stop(box);
    var holder = document.createElement('div');
    holder.className = 'cds-player-frame';
    var frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1' + (start ? '&start=' + start : '');
    holder.appendChild(frame);
    box.insertBefore(holder, box.firstChild);
    box.setAttribute('data-playing', id);
    frame.focus({ preventScroll: true });
  }

  function titleOf(box) {
    var t = box.querySelector('.cds-video-title');
    return t ? t.textContent.trim() : 'Video';
  }

  document.addEventListener('click', function (e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest && e.target.closest('#content a[href*="youtube.com/watch"]');
    if (!link) return;
    var id = videoId(link.href);
    var box = link.closest('.cds-player');

    if (box) {
      /* The thumbnail (or Enter on the keyboard) plays here. The title and
         "Watch on YouTube" open YouTube, as does Enter while it plays. */
      if (box.hasAttribute('data-playing')) return;
      if (e.detail && !e.target.closest('.cds-video-thumb')) return;
      e.preventDefault();
      play(box, id, titleOf(box), 0);
      return;
    }

    /* Chapter links: start the player on this page at that time */
    var at = /[?&]t=(\d+)/.exec(link.href);
    if (!at) return;
    var boxes = document.querySelectorAll('#content .cds-player');
    for (var i = 0; i < boxes.length; i++) {
      var a = boxes[i].querySelector('a.cds-video');
      if (a && videoId(a.href) === id) {
        e.preventDefault();
        play(boxes[i], id, titleOf(boxes[i]), at[1]);
        boxes[i].scrollIntoView({ block: 'center' });
        return;
      }
    }
  });

  /* When the page changes, remove a player that belongs to the previous page */
  new MutationObserver(function () {
    var on = document.querySelectorAll('.cds-player[data-playing]');
    for (var i = 0; i < on.length; i++) {
      var a = on[i].querySelector('a.cds-video');
      if (!a || videoId(a.href) !== on[i].getAttribute('data-playing')) stop(on[i]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
})();
