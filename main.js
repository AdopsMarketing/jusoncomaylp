// ── WhatsApp form redirect ────────────────────────────────────────────
function wireForm(form) {
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name       = (form.querySelector('[name="name"]')?.value || '').trim();
    const phone      = (form.querySelector('[name="phone"]')?.value || '').trim();
    const cancerType = (form.querySelector('[name="cancer-type"]')?.value || '').trim();

    // Basic validation
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      } else {
        field.classList.remove('error');
      }
    });
    if (!valid) return;

    const lines = [
      "Hi, I'd like to book a free counseling session at Jus' Onco.",
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
    ];
    if (cancerType) lines.push(`Cancer type: ${cancerType}`);

    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/916379123455?text=${msg}`, '_blank');
  });

  // Clear error state on input
  form.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => input.classList.remove('error'));
  });
}

document.querySelectorAll('.form').forEach(wireForm);

// ── FAQ accordion ─────────────────────────────────────────────────────
document.querySelectorAll('.faq__q').forEach(btn => {
  btn.addEventListener('click', function () {
    const isOpen = this.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.faq__q').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.hidden = true;
    });

    // Toggle clicked
    if (!isOpen) {
      this.setAttribute('aria-expanded', 'true');
      this.nextElementSibling.hidden = false;
    }
  });
});

// ── Smooth scroll for # links ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 24;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
