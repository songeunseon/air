<template>
  <div class="card metric-card">
    <div class="metric-label">{{ label }}</div>
    <div class="metric-value">{{ value }}</div>
    <div class="metric-sub" v-if="sub">{{ sub }}</div>
  </div>
</template>
<script setup>
defineProps({ label: String, value: [String, Number], sub: String })
</script>
