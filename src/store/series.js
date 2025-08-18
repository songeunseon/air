import { defineStore } from 'pinia'
import { getAirSeries, getWeatherNow } from '../api/airApi'

export const useSeriesStore = defineStore('series', {
  state: () => ({
    series: {},   // { [cityId]: AirPoint[] }
    weather: {},  // { [cityId]: WeatherNow }
    loading: false
  }),
  actions: {
    async loadCity(cityId) {
      this.loading = true
      try {
        const [s, w] = await Promise.all([
          getAirSeries(cityId),
          getWeatherNow(cityId)
        ])
        this.series[cityId] = s
        this.weather[cityId] = w
      } finally {
        this.loading = false
      }
    }
  }
})
