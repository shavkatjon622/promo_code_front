<script setup lang="ts">
import type { Category } from '~/types'

defineProps<{
  categories: Category[]
  activeId: number | null
}>()

const emit = defineEmits<{
  select: [id: number | null]
}>()
</script>

<template>
  <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
    <button
      class="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors"
      :class="activeId === null
        ? 'bg-red-600 text-white'
        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
      @click="emit('select', null)"
    >
      Barchasi
    </button>
    <button
      v-for="category in categories"
      :key="category.id"
      class="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors"
      :class="activeId === category.id
        ? 'bg-red-600 text-white'
        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'"
      @click="emit('select', category.id)"
    >
      {{ category.name }}
    </button>
  </div>
</template>