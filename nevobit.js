function submitForm() {
  const name = document.getElementById('inputName').value.trim();
  const phone = document.getElementById('inputPhone').value.trim();
  if (!name || !phone) return;
  document.getElementById('successBody').textContent =
    'Спасибо, ' + name + '. Свяжемся с вами в течение часа.';
  document.getElementById('formFields').classList.add('hidden');
  document.getElementById('formSuccess').classList.add('visible');
}
