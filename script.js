// Basculer entre le français et le turc.
const button = document.getElementById('lang-toggle');
let language = localStorage.getItem('sengun-language') || 'fr';
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-fr][data-tr]').forEach(el => {
    el.innerHTML = el.dataset[next];
  });
  button.textContent = next === 'fr' ? 'TR' : 'FR';
  button.setAttribute('aria-label', next === 'fr' ? 'Türkçeye geç' : 'Passer en français');
  localStorage.setItem('sengun-language', next);
}
button.addEventListener('click', () => setLanguage(language === 'fr' ? 'tr' : 'fr'));
setLanguage(language);
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});