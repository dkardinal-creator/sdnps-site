// Header shrinks once the page is scrolled
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  function update() { header.classList.toggle('shrink', window.scrollY > 40); }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Contact form: sends the enquiry, shows "Sending…", then a personal thank you
(function () {
  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var SUPABASE_URL = 'https://tybtjdvdxguwpspowuqg.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_ZQxjJOyRzeNrUGw6qiv6qw_jTDi3cda';
  var button = form.querySelector('button[type="submit"]');
  var error = document.getElementById('form-error');
  var thanks = document.getElementById('thanks');
  var label = button.textContent;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    error.textContent = '';
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    if (!name || !email || !message) { error.textContent = 'Please fill in your name, email and message.'; return; }

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending…';
    try {
      var res = await fetch(SUPABASE_URL + '/rest/v1/enquiries', {
        method: 'POST',
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: 'Bearer ' + SUPABASE_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ name: name, email: email, message: message })
      });
      if (!res.ok) throw new Error('bad response');
      var first = name.split(' ')[0];
      document.getElementById('thanks-name').textContent = first;
      document.getElementById('thanks-email').textContent = email;
      form.hidden = true;
      thanks.classList.add('show');
      thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      error.textContent = 'Sorry, your message did not go through. Please try again in a moment.';
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      button.textContent = label;
    }
  });
})();
