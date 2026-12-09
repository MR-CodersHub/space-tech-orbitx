/* ==========================================================================
   OrbitX — Client-Side Form Validation & Success Acknowledgements
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  // 1. Contact Page Form (#orbitx-contact-form)
  const contactForm = document.getElementById('orbitx-contact-form');
  if (contactForm) {
    const nameInput = document.getElementById('full-name');
    const orgInput = document.getElementById('org');
    const emailInput = document.getElementById('email');
    const msgInput = document.getElementById('message');
    const statusBanner = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const errName = document.getElementById('err-full-name');
      const errOrg = document.getElementById('err-org');
      const errEmail = document.getElementById('err-email');
      const errMsg = document.getElementById('err-message');

      if (!nameInput || nameInput.value.trim().length < 2) {
        setError(nameInput, errName, 'Please enter your full name (min 2 characters).');
        isValid = false;
      } else {
        setError(nameInput, errName, '');
      }

      if (!orgInput || orgInput.value.trim().length < 2) {
        setError(orgInput, errOrg, 'Please enter your organization or agency.');
        isValid = false;
      } else {
        setError(orgInput, errOrg, '');
      }

      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        setError(emailInput, errEmail, 'Please enter a valid work email address.');
        isValid = false;
      } else {
        setError(emailInput, errEmail, '');
      }

      if (!msgInput || msgInput.value.trim().length < 12) {
        setError(msgInput, errMsg, 'Please provide at least 12 characters describing your enquiry.');
        isValid = false;
      } else {
        setError(msgInput, errMsg, '');
      }

      if (isValid && statusBanner) {
        const sender = nameInput.value.trim();
        statusBanner.textContent = `Transmission confirmed, ${sender}. Your OrbitX mission enquiry has been logged and our systems desk will respond within 24 hours.`;
        statusBanner.style.display = 'block';
        contactForm.reset();
      } else if (statusBanner) {
        statusBanner.style.display = 'none';
      }
    });
  }

  // 2. Shared Footer Newsletter Form (#newsletter-form)
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form) return;

    if (form.id === 'newsletter-form') {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      if (!input || !feedback) return;

      const val = input.value.trim();
      if (!emailRegex.test(val)) {
        feedback.textContent = 'Enter a valid email address.';
        feedback.style.color = '#fca5a5';
        return;
      }
      feedback.textContent = `Subscribed (${val}) to OrbitX launch & telemetry briefings.`;
      feedback.style.color = '#ffffff';
      form.reset();
    }

    // 3. Coming Soon Launch Notification Form (#launch-notify-form)
    if (form.id === 'launch-notify-form') {
      e.preventDefault();
      const input = document.getElementById('launch-notify-email');
      const feedback = document.getElementById('launch-notify-feedback');
      if (!input || !feedback) return;

      const val = input.value.trim();
      if (!emailRegex.test(val)) {
        feedback.textContent = 'Please enter a valid email address for launch alerts.';
        feedback.style.color = '#b91c1c';
        return;
      }
      feedback.textContent = `Confirmed! ${val} is registered for Aurora-PNT 04 launch window alerts.`;
      feedback.style.display = 'block';
      form.reset();
    }
  });
});
