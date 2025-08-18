import client from './client'

export async function listCities() {
  const { data } = await client.get('/cities')
  return data
}

export async function toggleFavorite(cityId, favorite) {
  await client.post(`/cities/${cityId}/favorite`, { favorite })
}

export async function getAirSeries(cityId) {
  const { data } = await client.get(`/cities/${cityId}/air`)
  return data
}

export async function getWeatherNow(cityId) {
  const { data } = await client.get(`/cities/${cityId}/weather`)
  return data
}
