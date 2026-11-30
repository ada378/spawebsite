// ==========================================================================
// Nightly Spa & Wellness — Interactive Scripts
// Phone & WhatsApp Integration: +91 6290217207
// ==========================================================================

const SPA_PHONE_DISPLAY = '6290217207';
const SPA_PHONE_INTL = '916290217207';

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initCallPopupModal();
  initWhatsAppForms();
  initQuickServiceButtons();
});

/**
 * Mobile navigation toggle
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Call & Inquiry Popup Modal
 * Auto-opens on page load after 2.5s, and can also be opened
 * manually from any [data-open-call-modal] button.
 */
function initCallPopupModal() {
  const modal = document.getElementById('callModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('[data-close-modal]');
  const openButtons = document.querySelectorAll('[data-open-call-modal]');
  let userClosed = false;

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    userClosed = true;
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Auto-show popup after 2.5 seconds on every page load
  setTimeout(() => {
    if (!userClosed && !modal.classList.contains('open')) {
      openModal();
    }
  }, 2500);
}

/**
 * Send booking / inquiry form directly to WhatsApp
 */
function initWhatsAppForms() {
  const forms = document.querySelectorAll('.js-whatsapp-form');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const phone = (form.querySelector('[name="phone"]')?.value || '').trim();
      const service = (form.querySelector('[name="service"]')?.value || 'Spa Therapy').trim();
      const date = (form.querySelector('[name="date"]')?.value || '').trim();
      const time = (form.querySelector('[name="time"]')?.value || '').trim();
      const notes = (form.querySelector('[name="notes"]')?.value || '').trim();

      if (!name || !phone) {
        alert('Please enter your name and mobile number.');
        return;
      }

      const lines = [
        'Hello! I would like to book a spa appointment.',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
      ];

      if (date) lines.push(`Preferred Date: ${date}`);
      if (time) lines.push(`Preferred Time: ${time}`);
      if (notes) lines.push(`Notes: ${notes}`);

      const encodedText = encodeURIComponent(lines.join('\n'));
      const whatsappUrl = `https://wa.me/${SPA_PHONE_INTL}?text=${encodedText}`;

      window.open(whatsappUrl, '_blank', 'noopener');
    });
  });
}

/**
 * Direct WhatsApp booking buttons on service cards
 */
function initQuickServiceButtons() {
  const buttons = document.querySelectorAll('[data-wa-service]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-wa-service') || 'Spa Therapy';
      const msg = encodeURIComponent(
        `Hello! I am interested in booking: ${serviceName}. Please share availability and details.`
      );
      window.open(`https://wa.me/${SPA_PHONE_INTL}?text=${msg}`, '_blank', 'noopener');
    });
  });
}
