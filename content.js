// Fills in editable text on public pages from the site_content table.
// Elements marked data-edit="key" get their text replaced.
// Links marked data-edit-href="prefix" get href = prefix + value (for tel: and mailto:).
// If the database cannot be reached, the original text in the page is kept.
(function () {
  var URL = 'https://tybtjdvdxguwpspowuqg.supabase.co';
  var KEY = 'sb_publishable_ZQxjJOyRzeNrUGw6qiv6qw_jTDi3cda';

  function apply(values) {
    document.querySelectorAll('[data-edit]').forEach(function (el) {
      var key = el.getAttribute('data-edit');
      if (!Object.prototype.hasOwnProperty.call(values, key)) return;
      el.textContent = values[key];
      var prefix = el.getAttribute('data-edit-href');
      if (prefix !== null) el.setAttribute('href', prefix + values[key]);
    });
  }

  try {
    fetch(URL + '/rest/v1/site_content?select=key,value', {
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        if (!rows) return;
        var values = {};
        rows.forEach(function (row) { values[row.key] = row.value; });
        apply(values);
      })
      .catch(function () { /* keep the original text */ });
  } catch (e) { /* keep the original text */ }
})();
