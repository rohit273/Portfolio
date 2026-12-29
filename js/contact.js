(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('contact-status');
  const submit = document.getElementById('contact-submit');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = 'Sending your message…';
    status.className = 'form-status';
    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Message could not be sent. Please try again.');
      status.textContent = 'Thank you! Your message has been sent successfully.';
      status.className = 'form-status success';
      form.reset();
    } catch (error) {
      status.textContent = error.message || 'Something went wrong. Please email mail@rohitray.com.np directly.';
      status.className = 'form-status error';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send Message';
    }
  });
})();
