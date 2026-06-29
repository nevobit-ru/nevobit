function toggleLogoMenu(event) {
  event.preventDefault();
  event.stopPropagation();
  const menu = document.getElementById('logoMenu');
  const btn = event.currentTarget;
  const isOpen = menu.classList.contains('open');
  if (isOpen) {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  } else {
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

function closeLogoMenu() {
  const menu = document.getElementById('logoMenu');
  const btn = document.querySelector('.logo-bars-btn');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', function (e) {
  if (!e.target.closest('.logo-wrap')) closeLogoMenu();
});

function scrollTo(id, event) {
  if (event) event.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top: y, behavior: 'smooth' });
}
