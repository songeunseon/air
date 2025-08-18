import { defineStore } from 'pinia'
import { getAirSeries, getWeatherNow } from '../api/airApi'

export const useSeriesStore = defineStore('series', {
  state: () => ({ series: {}, weather: {}, loading: false }),
  actions: {
    async loadCity(cityId) {
      this.loading = true
      try {
        const [s, w] = await Promise.allSettled([
          getAirSeries(cityId, 24),   // 공공데이터포털 시계열
          getWeatherNow(cityId)      // 날씨(없어도 됨)
        ])

        this.series[cityId]  = s.status === 'fulfilled' ? s.value : []
        this.weather[cityId] = w.status === 'fulfilled' ? w.value : null
      } finally {
        this.loading = false
      }
    }
  }
})
