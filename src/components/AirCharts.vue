<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale } from 'chart.js'
ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale)

const props = defineProps({ items: { type: Array, default: () => [] } })

const safeItems = computed(() =>
  Array.isArray(props.items) ? props.items : []
)

const labels = computed(() =>
  safeItems.value.map(i => new Date(i.ts).toLocaleString())
)

const pmData = computed(() => ({
  labels: labels.value,
  datasets: [
    { label: 'PM10 (µg/m³)', data: safeItems.value.map(i => Number(i.pm10) || 0) },
    { label: 'PM2.5 (µg/m³)', data: safeItems.value.map(i => Number(i.pm25) || 0) }
  ]
}))

const gasData = computed(() => ({
  labels: labels.value,
  datasets: [
    { label: 'O₃ (ppb)', data: safeItems.value.map(i => Number(i.o3) || 0) },
    { label: 'NO₂ (ppb)', data: safeItems.value.map(i => Number(i.no2) || 0) }
  ]
}))

const opts = { responsive: true, maintainAspectRatio: false }
</script>
<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-semibold">대기질 차트</h2>
    <div class="grid md:grid-cols-2 gap-4">
      <div class="card p-4">
        <Line :data="pmData" :options="opts" />
      </div>
      <div class="card p-4">
        <Line :data="gasData" :options="opts" />
      </div>
    </div>
  </div>
</template>