/* DANI BOSS · Landing "Detrás del trono": links, starfield, reveal, video, tilt. */
(function () {
  'use strict';
  var C = window.DB_CONTENT || {}, ct = C.contact || {}, msgs = C.waMessages || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // WhatsApp + Calendly links (real hrefs so the pixel sees wa.me clicks)
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var m = msgs[a.getAttribute('data-wa')] || msgs.nav || '';
    a.href = 'https://wa.me/' + (ct.whatsapp || '') + (m ? '?text=' + encodeURIComponent(m) : '');
  });
  document.querySelectorAll('[data-calendly]').forEach(function (a) { if (ct.calendly) a.href = ct.calendly; });
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  // Reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Video: play with sound on click
  var v = document.getElementById('vdVideo'), vp = document.getElementById('vdPlay'), vb = document.getElementById('vbox');
  if (v && vp) vp.addEventListener('click', function () {
    v.muted = false; v.controls = true; vb.classList.add('on'); var p = v.play(); if (p && p.catch) p.catch(function () {});
  });

  // Hero tilt (desktop pointer only)
  var st = document.getElementById('stage'), fr = document.getElementById('frame');
  if (st && fr && !reduce && matchMedia('(pointer:fine)').matches) {
    st.addEventListener('pointermove', function (e) {
      var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      fr.style.transform = 'rotateY(' + (-14 + x * 16) + 'deg) rotateX(' + (6 - y * 12) + 'deg) rotateZ(2deg)';
    });
    st.addEventListener('pointerleave', function () { fr.style.transform = ''; });
  }

  // Starfield
  var cv = document.getElementById('stars');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), stars = [], W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    var size = function () {
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 9000); stars = [];
      for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .25, a: Math.random(), s: Math.random() * .015 + .004, v: Math.random() < .12 });
    };
    var draw = function () {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i]; s.a += s.s; var al = .35 + .65 * Math.abs(Math.sin(s.a));
        ctx.globalAlpha = al; ctx.fillStyle = s.v ? '#c9b8ff' : '#fff';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && !document.hidden) requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener('resize', function () { size(); if (reduce) draw(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !reduce) requestAnimationFrame(draw); });
  }
})();
