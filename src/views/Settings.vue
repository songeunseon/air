<template>
  <div class="space-y-6 max-w-2xl">
    <h2 class="text-2xl font-semibold">설정</h2>
    <div class="card p-4">
      <div class="text-sm text-gray-600">
        개발 모드에서는 MSW로 API가 모킹됩니다. 실제 API(OpenWeather)를 쓰려면 루트 <code>.env</code>에 키를 넣고 확장하세요.
      </div>
      <pre class="mt-3 bg-gray-100 rounded-xl p-3 text-xs">OPENWEATHER_KEY=YOUR_KEY</pre>
    </div>
  </div>
</template>

<script setup>
</script>
