<template>
  <div class="card p-4">
    <div class="text-sm text-gray-500">{{ label }}</div>
    <div class="text-2xl font-semibold">{{ value }}</div>
    <div class="text-xs mt-1 text-gray-500" v-if="sub">{{ sub }}</div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  sub: { type: String, default: '' }
})
</script>
