import { create } from 'zustand'
import { getAirSeries, getWeatherNow, type AirRecord, type WeatherInfo } from '@/api/airApi'
import { CITIES } from '@/constants/cities'

interface AirStore {
  cityId: string
  series: Record<string, AirRecord[]>
  weather: Record<string, WeatherInfo | null>
  loading: boolean
  error: string | null
  setCityId: (id: string) => void
  loadCity: (cityId: string) => Promise<void>
}

export const useAirStore = create<AirStore>((set, get) => ({
  cityId: 'seoul',
  series: {},
  weather: {},
  loading: false,
  error: null,

  setCityId: (id: string) => {
    set({ cityId: id })
    const { series, weather } = get()
    if (!series[id] || !weather[id]) {
      get().loadCity(id)
    }
  },

  loadCity: async (cityId: string) => {
    set({ loading: true, error: null })
    try {
      const [s, w] = await Promise.allSettled([
        getAirSeries(cityId, 24),
        getWeatherNow(cityId),
      ])
      set((state) => ({
        series: {
          ...state.series,
          [cityId]: s.status === 'fulfilled' ? s.value : [],
        },
        weather: {
          ...state.weather,
          [cityId]: w.status === 'fulfilled' ? w.value : null,
        },
        loading: false,
      }))
    } catch (e: any) {
      set({ loading: false, error: e?.message || '데이터 로드 실패' })
    }
  },
}))

export function useCityData() {
  const store = useAirStore()
  const city = CITIES.find(c => c.id === store.cityId) || CITIES[0]
  const series = store.series[store.cityId] || []
  const weather = store.weather[store.cityId] || null

  const avgPm25 = series.length
    ? Math.round(series.reduce((sum, r) => sum + r.pm25, 0) / series.length)
    : 0
  const avgPm10 = series.length
    ? Math.round(series.reduce((sum, r) => sum + r.pm10, 0) / series.length)
    : 0

  const { setCityId, loadCity, cityId, loading, error } = store
  return { city, series, weather, avgPm25, avgPm10, setCityId, loadCity, cityId, loading, error }
}
