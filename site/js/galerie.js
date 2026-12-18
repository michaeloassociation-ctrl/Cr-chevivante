// Galerie « Retour en images » : visionneuse plein écran (clavier, glisser du doigt)
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.gal-link'));
  var box = document.getElementById('lightbox');
  if (!links.length || !box || typeof box.showModal !== 'function') return;
  var img = box.querySelector('img'), cap = box.querySelector('figcaption'), cur = 0, startX = null;

  function show(i) {
    cur = (i + links.length) % links.length;
    var a = links[cur], thumb = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = thumb.alt;
    cap.innerHTML = '';
    cap.appendChild(document.createTextNode(thumb.alt + ' '));
    var s = document.createElement('span');
    s.textContent = '· Photo : ' + a.getAttribute('data-credit') + ' · ' + (cur + 1) + '/' + links.length;
    cap.appendChild(s);
    history.replaceState(null, '', '#' + a.parentNode.id);
    // Précharge la suivante
    var n = links[(cur + 1) % links.length]; (new Image()).src = n.getAttribute('href');
  }
  function open(i) { show(i); if (!box.open) box.showModal(); }
  function close() { if (box.open) box.close(); }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  box.addEventListener('close', function () { history.replaceState(null, '', location.pathname); links[cur].focus(); });
  document.addEventListener('keydown', function (e) {
    if (!box.open) return;
    if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
  });
  box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX; startX = null;
    if (Math.abs(dx) > 50) show(dx < 0 ? cur + 1 : cur - 1);
  });

  // Lien direct vers une photo (depuis l'accueil : photos.html#photo-12)
  var m = /^#photo-(\d+)$/.exec(location.hash);
  if (m) { var k = links.findIndex(function (a) { return a.parentNode.id === 'photo-' + m[1]; }); if (k >= 0) open(k); }
})();
