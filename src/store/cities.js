import { defineStore } from 'pinia'
import { listCities, toggleFavorite } from '../api/airApi'

export const useCityStore = defineStore('cities', {
  state: () => ({
    items: [],        // 항상 배열 유지
    loading: false,
    error: null
  }),
  getters: {
    favorites: (s) => Array.isArray(s.items) ? s.items.filter(c => c.favorite) : [],
    byId: (s) => (id) => Array.isArray(s.items) ? s.items.find(c => c.id === id) : undefined
  },
  actions: {
    async fetch() {
      this.loading = true
      this.error = null
      try {
        const data = await listCities()
        const arr = Array.isArray(data) ? data : []
        // 필드 정규화: lat/lon을 숫자로 고정
        this.items = arr.filter(Boolean).map(c => ({
          id: String(c.id),
          name: c.name || '',
          country: c.country || '',
          lat: Number(c.lat ?? NaN),
          lon: Number(c.lon ?? NaN),
          favorite: !!c.favorite
        }))
        if (!Array.isArray(data)) {
          console.warn('Expected array from /api/cities, got:', typeof data, data)
        }
      } catch (e) {
        this.error = e?.message || '로드 실패'
        this.items = [] // 실패 시에도 배열 유지
      } finally {
        this.loading = false
      }
    },
    async setFavorite(id, fav) {
      await toggleFavorite(id, fav)
      const c = Array.isArray(this.items) ? this.items.find(c => c.id === id) : null
      if (c) c.favorite = fav
    }
  }
})
