const form = document.querySelector('.contact-form');
const emailInput = document.querySelector('#email');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const emailIsValid = emailInput.checkValidity();
  form.classList.toggle('invalid', !emailIsValid);

  if (emailIsValid) {
    alert('Mensaje preparado correctamente. En un proyecto real aquí se conectaría con un servidor.');
    form.reset();
  }
});
