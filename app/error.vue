<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-red-600 mb-4">
        {{ error.statusCode }}
      </h1>
      <p class="text-xl text-gray-700 dark:text-gray-300 mb-2">
        {{ error.statusCode === 404 ? 'Sahifa topilmadi' : 'Xatolik yuz berdi' }}
      </p>
      <p class="text-gray-500 dark:text-gray-400 mb-8">
        Siz qidirayotgan sahifa mavjud emas yoki o'chirilgan bo'lishi mumkin.
      </p>
      <button
        class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        @click="handleError"
      >
        Bosh sahifaga qaytish
      </button>
    </div>
  </div>
</template>