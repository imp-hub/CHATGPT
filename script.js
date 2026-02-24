const openEnvelopeBtn = document.getElementById('openEnvelope');
const heroSection = document.querySelector('.hero');
const letterPreview = document.querySelector('.letter-preview');

openEnvelopeBtn?.addEventListener('click', () => {
  const isOpen = heroSection?.classList.toggle('open');
  openEnvelopeBtn.setAttribute('aria-expanded', String(isOpen));

  if (letterPreview) {
    letterPreview.textContent = isOpen ? 'Blessings Await You' : 'Tap the seal to open';
  }

  if (isOpen) {
    setTimeout(() => {
      document.getElementById('invitationCard')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 380);
  }
});
