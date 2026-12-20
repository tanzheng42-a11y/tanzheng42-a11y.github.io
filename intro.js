const root = document.documentElement;
const enter = document.querySelector('#enter');
const links = document.querySelector('main');
const replay = document.querySelector('#replay');
const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});

function updateClock() {
  clock.textContent = format.format(new Date());
}
updateClock();
setInterval(updateClock, 1000);

enter.addEventListener('click', () => {
  if (root.className !== 'welcome') return;
  root.className = 'entering';
  enter.disabled = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    enter.hidden = true;
    links.hidden = false;
    root.className = 'links';
    links.querySelector('h1').focus({ preventScroll: true });
  }, reduced ? 1050 : 2250);
});

replay.addEventListener('click', () => {
  root.className = 'welcome';
  links.hidden = true;
  enter.hidden = false;
  enter.disabled = false;
  enter.focus({ preventScroll: true });
});
