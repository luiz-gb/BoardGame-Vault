import { login } from '../../shared/services/auth.js'

const form = document.querySelector('form')
const email = document.querySelector('#login-email')
const password = document.querySelector('#login-password')
const errorDiv = document.getElementById('login-error');

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  errorDiv.classList.add('hidden')

  try {
    const emailValue = email.value
    const passwordValue = password.value

    const response = await login(emailValue, passwordValue)

    localStorage.setItem('token', response.token)
    window.location.href = '../dashboard/'
  }
  catch (error) {
    errorDiv.textContent = error.message;
    errorDiv.classList.remove('hidden');
  }
})