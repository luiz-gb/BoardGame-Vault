const API_URL = 'http://localhost:3003/api'

export async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  const notProtectedRoutes = ["/v1/auth/login", "/v1/auth/register"]

  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
      ...options.headers
    },

    ...options
  })

  console.log(response)

  if (!response.ok) {
    if (response.status === 401 && !notProtectedRoutes.includes(path)) {
      window.location.href = "../pages/login/"
    }

    const error = await response.json()
    throw new Error(error.message || 'Erro na requisição')
  }

  return response.json()
}