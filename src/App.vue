<template>
  <div class="min-h-screen flex flex-col">
    <header class="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      <router-link to="/" class="font-semibold">AirViz</router-link>
      <nav class="flex items-center gap-2">
        <router-link class="btn" to="/">대시보드</router-link>
        <router-link class="btn" to="/compare">비교</router-link>
        <router-link class="btn" to="/settings">설정</router-link>
      </nav>
    </header>
    <main class="p-6">
      <router-view />
    </main>
  </div>
</template>

<script setup>
// JS 버전: 타입 사용 안 함
</script>
