<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import CityPicker from '../components/CityPicker.vue'
import MetricCard from '../components/MetricCard.vue'
import AirCharts from '../components/AirCharts.vue'
import { useCityStore } from '../store/cities'
import { useSeriesStore } from '../store/series'

const cities = useCityStore()
const seriesStore = useSeriesStore()
const cityId = ref('seoul')

onMounted(async () => {
  await cities.fetch()
  if (!Array.isArray(cities.items) || cities.items.length === 0) {
    console.warn('도시 목록이 비어있습니다. /api/cities 응답 확인 필요')
    return
  }
  if (!cities.byId(cityId.value)) {
    cityId.value = cities.items[0].id
  }
  await seriesStore.loadCity(cityId.value)
})

watch(cityId, async (v) => {
  if (!v || !cities.byId(v)) return
  await seriesStore.loadCity(v)
})

const loading = computed(() => seriesStore.loading)
const series = computed(() => seriesStore.series[cityId.value] || [])
const weather = computed(() => seriesStore.weather[cityId.value] || null)
const fmtTemp = computed(() => weather.value ? weather.value.temp.toFixed(1) + '°C' : '--')

function avg(key) {
  const s = series.value || []
  if (!s.length) return '--'
  const v = s.reduce((a, b) => a + (Number(b?.[key]) || 0), 0) / s.length
  return Number.isFinite(v) ? v.toFixed(1) : '--'
}
function refresh() { if (cityId.value) seriesStore.loadCity(cityId.value) }
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <h2 class="text-2xl font-semibold">대시보드</h2>
      <CityPicker v-model="cityId" @refresh="refresh" />
    </div>

    <div v-if="loading" class="text-gray-500">로딩 중...</div>

    <div v-else class="grid md:grid-cols-4 gap-4">
      <MetricCard label="현재 기온" :value="fmtTemp" :sub="weather?.desc || ''" />
      <MetricCard label="습도" :value="(weather?.humidity ?? '--') + '%'" :sub="'풍속 ' + (weather?.wind ?? '--') + ' m/s'" />
      <MetricCard label="평균 PM2.5" :value="avg('pm25')" sub="마지막 24h" />
      <MetricCard label="평균 PM10" :value="avg('pm10')" sub="마지막 24h" />
    </div>

    <AirCharts v-if="series && series.length" :items="series" />
  </div>
</template>
