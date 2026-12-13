/* Garden of Knowledge: circle-to-page transitions, after the quantumsalzman.com orbit.
   Loaded in <head> so an arriving page is covered in the circle's colour before it paints. */
(function () {
  var ORDER = ['belief', 'spirit', 'body', 'food', 'art', 'garden', 'family', 'community'];
  var C = { belief: '#8A7CC0', spirit: '#5E93C9', body: '#C9A227', food: '#D07F45', art: '#C25D69', garden: '#6FA35A', family: '#C08B5E', community: '#4BA3A5' };
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = root.getAttribute('data-gk-circle');
  var GK = window.GK = { order: ORDER, colors: C, page: page, reduce: reduce, back: null };

  // Arriving from a transition: cover the page in that colour, then let it settle away.
  var st = null;
  try { st = JSON.parse(sessionStorage.getItem('gk-t') || 'null'); sessionStorage.removeItem('gk-t'); } catch (e) {}
  if (st && Date.now() - st.t < 5000 && !reduce) {
    root.style.setProperty('--gk-veil', st.c);
    root.classList.add('gk-veil');
    if (st.kind === 'back' && !page) {
      GK.back = st; // the homepage plays the closing iris itself
    } else {
      addEventListener('DOMContentLoaded', function () {
        setTimeout(function () {
          root.classList.add('gk-settled');
          setTimeout(function () { root.classList.remove('gk-veil', 'gk-settled'); }, 650);
        }, 140);
      });
    }
  }

  function maxR(x, y) {
    return Math.ceil(Math.max(Math.hypot(x, y), Math.hypot(innerWidth - x, y), Math.hypot(x, innerHeight - y), Math.hypot(innerWidth - x, innerHeight - y))) + 4;
  }
  GK.maxR = maxR;

  // A circle of colour that opens from (x, y) to fill the screen, then calls done.
  GK.iris = function (color, x, y, delay, dur, done) {
    if (reduce) { done(); return; }
    var d = document.createElement('div');
    d.className = 'gk-iris';
    d.style.background = color;
    d.style.clipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
    document.body.appendChild(d);
    d.getBoundingClientRect();
    d.style.transition = 'clip-path ' + dur + 'ms cubic-bezier(.7,0,.2,1) ' + delay + 'ms';
    d.style.clipPath = 'circle(' + maxR(x, y) + 'px at ' + x + 'px ' + y + 'px)';
    setTimeout(done, dur + delay + 30);
  };

  function remember(kind, c, extra) {
    var o = { kind: kind, c: c, t: Date.now() };
    for (var k in extra) o[k] = extra[k];
    try { sessionStorage.setItem('gk-t', JSON.stringify(o)); } catch (e) {}
  }

  // Open a circle's page with its colour.
  GK.go = function (key, x, y, delay) {
    remember('in', C[key]);
    GK.iris(C[key], x, y, delay || 0, 800, function () { location.href = key + '.html'; });
  };

  // Return to the homepage; it closes the colour back into the ring.
  GK.home = function (x, y) {
    var c = C[page];
    remember('back', c, { i: ORDER.indexOf(page) });
    GK.iris(c, x, y, 0, 520, function () { location.href = 'index.html'; });
  };

  function point(e, el) {
    if (e && (e.clientX || e.clientY)) return [e.clientX, e.clientY];
    var r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  // Every link to a circle page opens with that circle's colour.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    var m = h.match(/^(belief|spirit|body|food|art|garden|family|community)\.html$/);
    var p = point(e, a);
    if (m) {
      if (m[1] === page) return;
      e.preventDefault();
      GK.go(m[1], p[0], p[1]);
    } else if (page && h === 'index.html') {
      e.preventDefault();
      GK.home(p[0], p[1]);
    }
  });

  // Keep the current circle visible in the colour bar on narrow screens.
  addEventListener('DOMContentLoaded', function () {
    var spec = document.querySelector('.gk-spec'), cur = spec && spec.querySelector('[aria-current]');
    if (cur && spec.scrollWidth > spec.clientWidth) spec.scrollLeft = cur.offsetLeft - (spec.clientWidth - cur.offsetWidth) / 2 - spec.offsetLeft;
  });

  // On a circle page: arrows step through the circles, Escape goes back to all circles.
  if (page) {
    document.addEventListener('keydown', function (e) {
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'VIDEO' || e.metaKey || e.ctrlKey || e.altKey) return;
      var i = ORDER.indexOf(page);
      if (e.key === 'ArrowRight') GK.go(ORDER[(i + 1) % 8], innerWidth / 2, innerHeight / 2);
      else if (e.key === 'ArrowLeft') GK.go(ORDER[(i + 7) % 8], innerWidth / 2, innerHeight / 2);
      else if (e.key === 'Escape') GK.home(innerWidth / 2, innerHeight / 2);
    });
  }

  // Coming back with the browser's Back button: clear any leftover colour.
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    document.querySelectorAll('.gk-iris').forEach(function (d) { d.remove(); });
    document.querySelectorAll('.gk-zoomed').forEach(function (w) { w.style.transition = 'none'; w.style.transform = ''; w.classList.remove('gk-zoomed'); w.getBoundingClientRect(); w.style.transition = ''; });
    root.classList.remove('gk-veil', 'gk-settled');
  });
})();
