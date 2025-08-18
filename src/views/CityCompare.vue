<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { useCityStore } from '../store/cities'

const store = useCityStore()
const router = useRouter()

onMounted(() => store.fetch())

async function toggle(c) {
  await store.setFavorite(c.id, !c.favorite)
}
function go(id) {
  router.push({ name: 'dashboard', query: { city: id } })
}
function fmtCoord(v) {
  return Number.isFinite(Number(v)) ? Number(v).toFixed(2) : '--'
}
</script>

<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-semibold">도시 비교</h2>
    <div class="grid md:grid-cols-3 gap-4">
      <div v-for="c in (store.items || [])" :key="c.id" class="card p-4">
        <div class="flex items-center justify-between">
          <div class="font-semibold">{{ c.name }}</div>
          <label class="text-sm flex items-center gap-1">
            <input type="checkbox" :checked="c.favorite" @change="toggle(c)" />
            즐겨찾기
          </label>
        </div>
        <div class="text-xs text-gray-500">
          {{ c.country }} · {{ fmtCoord(c.lat) }}, {{ fmtCoord(c.lon) }}
        </div>
        <button class="btn btn-primary mt-3" @click="go(c.id)">대시보드로</button>
      </div>
    </div>
  </div>
</template>
