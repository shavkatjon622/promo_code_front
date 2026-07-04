<script setup lang="ts">
defineProps<{
  currentPage: number
  hasNext: boolean
  hasPrev: boolean
}>()

const emit = defineEmits<{
  change: [page: number]
}>()
</script>

<template>
  <div class="flex items-center justify-center gap-3 mt-8">
    <button
      :disabled="!hasPrev"
      class="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
      @click="emit('change', currentPage - 1)"
    >
      ← Oldingi
    </button>

    <span class="text-sm text-gray-500 dark:text-gray-400">
      {{ currentPage }} - sahifa
    </span>

    <button
      :disabled="!hasNext"
      class="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800"
      @click="emit('change', currentPage + 1)"
    >
      Keyingi →
    </button>
  </div>
</template>