<template>
  <div class="flex items-center gap-2">
    <select class="input" v-model="model" @change="$emit('update:modelValue', model)">
      <option v-for="c in cities" :key="c.id" :value="c.id">
        {{ c.name }} ({{ c.country }})
      </option>
    </select>
    <button class="btn btn-primary" @click="$emit('refresh')">새로고침</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCityStore } from '../store/cities'

const props = defineProps({ modelValue: String })
const emit = defineEmits(['update:modelValue', 'refresh'])

const store = useCityStore()
const cities = computed(() => store.items)

const model = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})
</script>
<style scoped>

</style>