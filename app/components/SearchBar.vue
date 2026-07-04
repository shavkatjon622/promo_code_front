<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative">
    <input
      v-model="model"
      type="text"
      placeholder="Brend yoki promo kod nomini qidiring..."
      class="w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 border border-gray-200 dark:border-gray-700 rounded-full px-5 py-3 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
    />
    <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
      🔍
    </span>
  </div>
</template>