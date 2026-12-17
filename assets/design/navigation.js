// Native disclosures retain every link when scripts are unavailable.
const mast = document.querySelector('.mast');
const menu = mast.querySelector('.menu');
const nav = mast.querySelector('nav');
const groups = [...nav.querySelectorAll('details')];
const compact = matchMedia('(max-width:960px)');

function closeGroups(except) {
  for (const group of groups) if (group !== except) group.open = false;
}
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = compact.matches && !open;
  if (!open) closeGroups();
}
function layout() {
  const contact = mast.querySelector('.contact');
  if (compact.matches) menu.before(contact);
  else nav.after(contact);
  menu.hidden = !compact.matches;
  setMenu(false);
}
layout();
compact.addEventListener('change', layout);
menu.addEventListener('click', () => setMenu(nav.hidden));
for (const group of groups) {
  group.addEventListener('toggle', () => {
    if (group.open) closeGroups(group);
  });
}
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const expanded = groups.find(group => group.open);
  if (expanded) {
    expanded.open = false;
    expanded.querySelector('summary').focus();
  } else if (compact.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
for (const name of ['focusin','pointerdown']) {
  document.addEventListener(name, event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
}
const activePage = location.pathname.split('/').pop() || 'index.html';
for (const a of document.querySelectorAll('.mast a, .foot a')) {
  if (a.getAttribute('href') === activePage) a.setAttribute('aria-current','page');
}
window.addEventListener('pageshow', () => setMenu(false));
