const textButton = document.querySelector('#large-text');
document.querySelector('a[href="#sobre-projeto"]').addEventListener('click', () => {
  document.querySelector('#sobre-projeto').open = true;
});
function revealAbout() {
  if (location.hash === '#sobre-projeto') document.querySelector('#sobre-projeto').open = true;
}
window.addEventListener('hashchange', revealAbout);
revealAbout();
textButton.addEventListener('click', () => {
  const enabled = textButton.getAttribute('aria-pressed') !== 'true';
  document.documentElement.dataset.largeText = String(enabled);
  textButton.setAttribute('aria-pressed', String(enabled));
  textButton.textContent = enabled ? 'A− Texto padrão' : 'A+ Ampliar texto';
});
