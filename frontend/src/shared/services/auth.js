import { api } from '../api.js'

const baseUrl = "/v1/auth"

export async function login(login, password) {
  return api(baseUrl + '/login', {
    method: 'POST',

    body: JSON.stringify({
      login,
      password
    })
  })
}

export async function register(data) {
  return api(baseUrl + '/register', {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export async function getMe() {
  return api(baseUrl + '/me', {
    method: 'GET',
  })
}