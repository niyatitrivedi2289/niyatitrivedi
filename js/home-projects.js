/* Builds the home page project cards from /js/projects.js.
   You shouldn't need to edit this file: change the list in projects.js instead. */
(function () {
  var P = window.PORTFOLIO_PROJECTS || [];
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function href(p) { return '/casestudy/' + p.slug + '/'; }
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* Selected Work: big cards */
  var grid = document.getElementById('workGrid');
  if (grid) {
    var d = 0;
    grid.innerHTML = P.filter(function (p) { return p.kind === 'featured'; }).map(function (p) {
      var meta = (p.meta || []).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('');
      if (p.live) meta += '<span class="cm-live"><i></i>' + esc(p.live) + '</span>';
      var imp = (p.impact || []).slice(0, 2);
      var badge = imp.length ? '<span class="case-badge" aria-hidden="true"><b>' + esc(imp[0].n) + '</b><span>' + esc(imp[0].l) + '</span></span>' : '';
      var stats = imp.length ? '<dl class="case-stats">' + imp.map(function (m) {
        return '<div><dt>' + esc(m.n) + '</dt><dd>' + esc(m.l) + '</dd></div>';
      }).join('') + '</dl>' : '';
      var delay = d ? ' data-d="' + d + '"' : '';
      d = (d + 1) % 3;
      return '<a class="case case--' + esc(p.size || 'md') + ' reveal"' + delay + ' href="' + href(p) + '" data-screen-label="Case: ' + esc(p.title) + '">' +
        '<div class="case-media case-media--full"><img src="' + esc(p.tile) + '" alt="' + esc(p.alt || p.title) + '" />' + badge + '</div>' +
        '<div class="case-foot"><div>' +
          '<div class="ct-title">' + esc(p.title) + '</div>' +
          '<div class="ct-metric">' + esc(p.summary) + '</div>' +
          stats +
          '<div class="case-meta">' + meta + '</div>' +
          (p.aside ? '<p class="case-aside">' + esc(p.aside) + '</p>' : '') +
        '</div><span class="case-arrow">' + ARROW + '</span></div></a>';
    }).join('');
  }

  /* Short projects strip */
  var el = document.getElementById('pocMq');
  if (el) {
    var S = P.filter(function (p) { return p.kind === 'short'; });
    var one = S.map(function (p) {
      return '<a class="pmc" href="' + href(p) + '"><span class="pmc-logo"><img src="' + esc(p.logo) + '" alt="" /></span>' +
        '<span class="pmc-txt"><b>' + esc(p.title) + '</b><small>' + esc(p.tag) + ' · ' + esc(p.year) + '</small></span>' +
        '<span class="pmc-arr">' + ARROW + '</span></a>';
    }).join('');
    var moving = S.length > 4;
    var wrap = el.closest('.poc-mq');
    if (wrap) wrap.classList.toggle('is-static', !moving);
    el.innerHTML = moving ? one + one + one + one : one;
    if (moving) el.querySelectorAll('.pmc').forEach(function (a, i) {
      if (i >= S.length) { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; }
    });
  }
})();
