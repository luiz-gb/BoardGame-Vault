import { api } from '../api.js'

const baseUrl = "/v1/games"

export async function register(data) {
  return api(baseUrl, {
    method: 'POST',
    body: JSON.stringify(data)
  })
}

export async function getGames() {
  return api(baseUrl, {
    method: 'GET'
  })
}

export async function updateStatus(id, status) {
  return api(baseUrl + "/" + id + "/status", {
    method: 'PATCH',
    body: JSON.stringify({status: status})
  })
}

export async function getById(id) {
  return api(baseUrl + "/" + id, {
    method: 'GET'
  })
}

export async function updateGame(id, newGame) {
  return api(baseUrl + "/" + id, {
    method: 'PUT',
    body: JSON.stringify(newGame)
  })
}

export async function deleteGame(id) {
  return api(baseUrl + "/" + id, {
    method: 'DELETE',
  })
}

export async function getStatusCount(id) {
  return api(baseUrl + "/status", {
    method: 'GET',
  })
}

export async function searchGames(filters = {}) {
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, value]) => value !== undefined && value !== '')
  )

  const queryString = new URLSearchParams(cleanFilters).toString()
  const url = queryString ? `${baseUrl}/search?${queryString}` : `${baseUrl}/search`

  return api(url, {
    method: 'GET'
  })
}