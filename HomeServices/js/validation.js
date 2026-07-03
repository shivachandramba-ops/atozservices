/* ==========================================================================
   DOMUS — validation.js — Client-side form validation (no backend)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  const forms = document.querySelectorAll('.validate-form');

  const validators = {
    name: (v) => v.trim().length >= 3 ? '' : 'Please enter your full name (min. 3 characters).',
    mobile: (v) => /^[6-9]\d{9}$/.test(v.trim()) ? '' : 'Enter a valid 10-digit mobile number.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
    service: (v) => v ? '' : 'Please select a service.',
    message: (v) => v.trim().length >= 10 ? '' : 'Message should be at least 10 characters.'
  };

  forms.forEach(form => {
    const successBox = form.querySelector('.form-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      form.querySelectorAll('[data-validate]').forEach(field => {
        const type = field.dataset.validate;
        const group = field.closest('.form-group');
        const errorEl = group ? group.querySelector('.form-error') : null;
        const rule = validators[type];
        if (!rule) return;

        const message = rule(field.value);
        if (message) {
          isValid = false;
          if (group) group.classList.add('invalid');
          if (errorEl) errorEl.textContent = message;
        } else {
          if (group) group.classList.remove('invalid');
          if (errorEl) errorEl.textContent = '';
        }
      });

      if (isValid) {
        form.reset();
        if (successBox) {
          successBox.classList.add('show');
          successBox.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your request has been received — our team will call you shortly.';
          setTimeout(() => successBox.classList.remove('show'), 6000);
        }
      } else {
        const firstInvalid = form.querySelector('.invalid');
        if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // Live-clear validation state as user types
    form.querySelectorAll('[data-validate]').forEach(field => {
      field.addEventListener('input', function () {
        const group = field.closest('.form-group');
        if (group && group.classList.contains('invalid')) {
          const rule = validators[field.dataset.validate];
          if (rule && !rule(field.value)) {
            group.classList.remove('invalid');
            const errorEl = group.querySelector('.form-error');
            if (errorEl) errorEl.textContent = '';
          }
        }
      });
    });
  });
});
