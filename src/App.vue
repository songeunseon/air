<template>
  <div class="min-h-screen flex flex-col">
    <header class="app-header">
      <div class="header-inner">
        <router-link to="/" class="brand">AirViz</router-link>
        <nav class="flex items-center gap-2">
          <router-link class="btn" to="/">대시보드</router-link>
          <router-link class="btn" to="/compare">비교</router-link>
          <router-link class="btn" to="/settings">설정</router-link>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import './styles/app.css'
</script>
