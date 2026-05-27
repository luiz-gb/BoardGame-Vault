import { register } from '../../shared/services/auth.js'

const form = document.querySelector('#register-form')

const nameInput = document.querySelector('#reg-name')
const emailInput = document.querySelector('#reg-email')
const passwordInput = document.querySelector('#reg-password')
const passwordConfirmInput = document.querySelector('#reg-password-confirm')

const errorDiv = document.querySelector('#register-error')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  errorDiv.classList.add('hidden')

  try {
    const name = nameInput.value.trim()
    const email = emailInput.value.trim()
    const password = passwordInput.value.trim()
    const passwordConfirm = passwordConfirmInput.value.trim()

    if (name.length < 3) {
      throw new Error('Nome deve ter no mínimo 3 caracteres')
    }

    if (password.length < 6) {
      throw new Error('Senha deve ter no mínimo 6 caracteres')
    }

    if (password !== passwordConfirm) {
      throw new Error('As senhas não coincidem')
    }

    const response = await register({
      name,
      email,
      password,
    })

    localStorage.setItem('token', response.token)
    window.location.href = '../dashboard/'

  } catch (error) {
    errorDiv.textContent = error.message
    errorDiv.classList.remove('hidden')
  }
})