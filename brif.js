// Прогресс-рейл: подсветка активного шага при скролле
const steps = document.querySelectorAll('.brif-section[data-step]');
const railBtns = document.querySelectorAll('.brif-step-btn');

function updateRail() {
  let active = 1;
  steps.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight * 0.5) active = +sec.dataset.step;
  });
  railBtns.forEach((btn, i) => {
    btn.classList.toggle('is-active', i + 1 === active);
    btn.classList.toggle('is-done',   i + 1 < active);
  });
}
window.addEventListener('scroll', () => {
  updateRail();
  document.getElementById('scrollTopBtn').classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
updateRail();

// Скролл к шагу из рейла
function scrollToStep(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
}

// Отправка
function submitBrif() {
  const name  = document.getElementById('brifName').value.trim();
  const phone = document.getElementById('brifPhone').value.trim();
  const email = document.getElementById('brifEmail').value.trim();
  if (!name || (!phone && !email)) { alert('Укажите имя и хотя бы один контакт.'); return; }
  document.getElementById('brifForm').style.display = 'none';
  document.getElementById('brifSuccessName').textContent = name;
  document.getElementById('brifSuccess').classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
