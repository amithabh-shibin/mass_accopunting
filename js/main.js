const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const slides = [...document.querySelectorAll('.slide')];
if (slides.length) {
  let active = 0;
  let timer;
  const pause = document.querySelector('#pause');
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function move(offset) {
    slides[active].hidden = true;
    active = (active + offset + slides.length) % slides.length;
    slides[active].hidden = false;
    document.querySelector('#count').textContent = '0' + (active + 1) + ' / 03';
  }
  function refresh() {
    clearInterval(timer);
    if (playing) timer = setInterval(() => move(1), 8500);
    pause.textContent = playing ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  }
  for (const [id, offset] of [['prev', -1], ['next', 1]]) {
    document.getElementById(id).addEventListener('click', () => { move(offset); refresh(); });
  }
  pause.addEventListener('click', () => { playing = !playing; refresh(); });
  document.querySelector('.hero').addEventListener('focusin', event => {
    if (event.target.closest('.hero-copy')) { playing = false; refresh(); }
  });
  refresh();
}
const form = document.querySelector('#enquiry');
if (form) {
  const service = new URLSearchParams(location.search).get('service');
  const select = form.elements.service;
  if ([...select.options].some(option => option.value === service)) select.value = service;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const topic = select.selectedOptions[0].text;
    const message = 'Hello MASS Accounting, my name is ' + form.elements.name.value.trim() + '.\nService: ' + topic + '\n' + form.elements.message.value.trim();
    location.assign('https://wa.me/971566991547?text=' + encodeURIComponent(message));
  });
}
