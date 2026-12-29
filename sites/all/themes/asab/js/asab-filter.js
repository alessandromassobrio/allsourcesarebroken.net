/* Client-side filters for the static archive (replaces Drupal exposed views). */
(function () {
  var form = document.querySelector('form[id^="views-exposed-form-frontpage"]');
  var view = document.querySelector('.view-frontpage');
  if (!form || !view) return;

  var STEP = 24;
  var rows = [].slice.call(view.querySelectorAll('.views-row'));
  var fields = [].slice.call(form.querySelectorAll('select[name], input[type="text"][name]'));
  var pager = view.querySelector('.pager-show-more');
  var limit = STEP;

  var status = document.createElement('p');
  status.className = 'asab-filter-status';
  status.setAttribute('role', 'status');
  status.style.cssText = 'clear:both;text-align:center;padding:0 0 1em;';
  view.insertBefore(status, view.firstChild);

  function norm(s) {
    s = (s || '').toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ').trim();
  }
  var texts = rows.map(function (r) {
    var el = r.querySelector('[data-search]');
    return norm(el ? el.textContent : r.textContent);
  });

  function isSet(f) { return f.value !== '' && f.value !== 'All'; }

  function apply() {
    var active = fields.filter(isSet), found = 0;
    rows.forEach(function (row, i) {
      var ok = active.every(function (f) {
        if (f.tagName === 'SELECT') {
          return (' ' + (row.getAttribute('data-' + f.name) || '') + ' ').indexOf(' ' + f.value + ' ') > -1;
        }
        return texts[i].indexOf(norm(f.value)) > -1;
      });
      if (ok) found++;
      row.style.display = ok && (!pager || found <= limit) ? '' : 'none';
    });
    if (pager) pager.style.display = found > limit ? '' : 'none';
    status.textContent = !active.length ? '' :
      found === 0 ? 'No results.' : found + (found === 1 ? ' result' : ' results');
  }

  function query() {
    return fields.filter(isSet).map(function (f) {
      return encodeURIComponent(f.name) + '=' + encodeURIComponent(f.value);
    }).join('&');
  }

  function fromUrl() {
    var p = {};
    location.search.slice(1).split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('='), k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? '' : kv.slice(i + 1);
      try { p[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) {}
    });
    fields.forEach(function (f) {
      f.value = p[f.name] || (f.tagName === 'SELECT' ? 'All' : '');
      if (f.tagName === 'SELECT' && f.selectedIndex < 0) f.value = 'All';
    });
    limit = (history.state && history.state.asabLimit) || STEP;
    apply();
  }

  function update() {
    var q = query();
    if (q === location.search.slice(1)) return;
    history.pushState(null, '', location.pathname + (q ? '?' + q : ''));
    limit = STEP;
    apply();
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); update(); });
  form.addEventListener('change', update);

  // Infinite scrolling: append the next rows in the same page. The "Show more"
  // button stays below the list as a fallback.
  function more() {
    limit += STEP;
    history.replaceState({ asabLimit: limit }, '');
    apply();
  }
  if (pager) {
    pager.style.cssText = 'position:static;transform:none;clear:both;text-align:center;';
    pager.addEventListener('click', function (e) { e.preventDefault(); more(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[entries.length - 1].isIntersecting) return;
        more();
        io.unobserve(pager); // re-observe, so short batches keep loading
        io.observe(pager);
      }, { rootMargin: '600px 0px' });
      io.observe(pager);
    }
  }
  window.addEventListener('popstate', fromUrl);
  window.addEventListener('pageshow', function (e) { if (e.persisted) fromUrl(); });
  fromUrl();
})();
