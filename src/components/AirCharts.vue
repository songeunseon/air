<template>
  <div class="grid md:grid-cols-2 gap-6">
    <div class="card chart-card">
      <h3 class="chart-title">PM10 / PM2.5 추세</h3>
      <div class="chart-wrap">
        <Line :data="pmData" :options="pmOpts" />
      </div>
    </div>

    <div class="card chart-card">
      <h3 class="chart-title">O₃ / NO₂ 추세</h3>
      <div class="chart-wrap">
        <Line :data="gasData" :options="gasOpts" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title, Tooltip, Legend,
  LineElement, PointElement,
  CategoryScale, LinearScale,
  Filler
} from 'chart.js'

/* --- Chart.js 등록 + 커스텀 플러그인(WHO 기준선) --- */
const thresholdPlugin = {
  id: 'threshold',
  afterDraw(chart, args, pluginOptions) {
    const lines = pluginOptions?.lines || []
    const y = chart.scales.y
    const x = chart.scales.x
    if (!y || !x) return
    const ctx = chart.ctx
    lines.forEach(l => {
      const yPx = y.getPixelForValue(l.y)
      ctx.save()
      ctx.setLineDash([6, 6])
      ctx.strokeStyle = l.color || '#ef4444'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x.left, yPx)
      ctx.lineTo(x.right, yPx)
      ctx.stroke()
      // 라벨
      ctx.setLineDash([])
      ctx.fillStyle = l.color || '#ef4444'
      ctx.font = '12px system-ui, -apple-system, Segoe UI, Roboto, "Noto Sans KR", sans-serif'
      ctx.fillText(l.label || `${l.y}`, x.left + 8, yPx - 6)
      ctx.restore()
    })
  }
}

ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale, Filler, thresholdPlugin)

/* --- 유틸 --- */
const colors = {
  pm10:  '#2563eb',  // blue
  pm25:  '#ef4444',  // red
  o3:    '#10b981',  // green
  no2:   '#f59e0b'   // amber
}
// 투명도 있는 색
const withAlpha = (hex, a) => {
  const v = hex.replace('#','')
  const r = parseInt(v.slice(0,2),16), g = parseInt(v.slice(2,4),16), b = parseInt(v.slice(4,6),16)
  return `rgba(${r},${g},${b},${a})`
}

const props = defineProps({ items: { type: Array, default: () => [] } })

const labels = computed(() => props.items.map(i => {
  // HH:mm만 보이게
  const d = new Date(i.ts)
  const hh = String(d.getHours()).padStart(2,'0')
  const mm = String(d.getMinutes()).padStart(2,'0')
  return `${hh}:${mm}`
}))

const pmData = computed(() => {
  const items = props.items || []
  return {
    labels: labels.value,
    datasets: [
      {
        label: 'PM10 (µg/m³)',
        data: items.map(i => i.pm10),
        borderColor: colors.pm10,
        backgroundColor: withAlpha(colors.pm10, 0.18),
        fill: true, tension: 0.35, pointRadius: 0, pointHoverRadius: 3, borderWidth: 2, spanGaps: true
      },
      {
        label: 'PM2.5 (µg/m³)',
        data: items.map(i => i.pm25),
        borderColor: colors.pm25,
        backgroundColor: withAlpha(colors.pm25, 0.18),
        fill: true, tension: 0.35, pointRadius: 0, pointHoverRadius: 3, borderWidth: 2, spanGaps: true
      }
    ]
  }
})

const gasData = computed(() => {
  const items = props.items || []
  return {
    labels: labels.value,
    datasets: [
      {
        label: 'O₃ (ppb)',
        data: items.map(i => i.o3),
        borderColor: colors.o3,
        backgroundColor: withAlpha(colors.o3, 0.18),
        fill: true, tension: 0.35, pointRadius: 0, pointHoverRadius: 3, borderWidth: 2, spanGaps: true
      },
      {
        label: 'NO₂ (ppb)',
        data: items.map(i => i.no2),
        borderColor: colors.no2,
        backgroundColor: withAlpha(colors.no2, 0.18),
        fill: true, tension: 0.35, pointRadius: 0, pointHoverRadius: 3, borderWidth: 2, spanGaps: true
      }
    ]
  }
})

/* --- 축 최대값을 데이터에 맞게 자동 스케일 --- */
const yMaxPM = computed(() => {
  const vals = props.items.flatMap(i => [i.pm10, i.pm25]).filter(v => Number.isFinite(v))
  const max = Math.max(10, ...(vals.length ? vals : [10]))
  return Math.ceil(max * 1.2)
})
const yMaxGas = computed(() => {
  const vals = props.items.flatMap(i => [i.o3, i.no2]).filter(v => Number.isFinite(v))
  const max = Math.max(10, ...(vals.length ? vals : [10]))
  return Math.ceil(max * 1.2)
})

/* --- 공통 옵션 + PM 전용 옵션(WHO 기준선) --- */
const baseOpts = (yMax) => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  animation: { duration: 300 },
  plugins: {
    legend: { display: true, position: 'top', labels: { boxWidth: 12, usePointStyle: true } },
    tooltip: {
      callbacks: {
        label: (ctx) => {
          const v = ctx.parsed.y
          const unit = /PM/.test(ctx.dataset.label) ? 'µg/m³' : 'ppb'
          return ` ${ctx.dataset.label}: ${Number.isFinite(v) ? v.toFixed(1) : '-'} ${unit}`
        }
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { maxRotation: 0, autoSkipPadding: 10 }
    },
    y: {
      suggestedMin: 0,
      suggestedMax: yMax,
      grid: { color: '#eef2f7' },
      ticks: { stepSize: Math.max(5, Math.round(yMax / 5)) }
    }
  }
})

const pmOpts = computed(() => ({
  ...baseOpts(yMaxPM.value),
  plugins: {
    ...baseOpts(yMaxPM.value).plugins,
    // WHO 24시간 권고: PM2.5=15, PM10=45 (2021 가이드라인)
    threshold: {
      lines: [
        { y: 15, label: 'WHO PM2.5 24h 15', color: '#ef4444' },
        { y: 45, label: 'WHO PM10 24h 45', color: '#2563eb' }
      ]
    }
  }
}))

const gasOpts = computed(() => baseOpts(yMaxGas.value))
</script>
