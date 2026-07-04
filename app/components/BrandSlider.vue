<script setup lang="ts">
import type { BrandDetail } from '~/types'

defineProps<{
  brand: BrandDetail
}>()

const currentIndex = ref(0)

const next = (total: number) => {
  currentIndex.value = (currentIndex.value + 1) % total
}

const prev = (total: number) => {
  currentIndex.value = (currentIndex.value - 1 + total) % total
}
</script>

<template>
  <div v-if="brand.sliders.length" class="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[21/9] md:aspect-[3/1]">
    <NuxtLink :to="`/brands/${brand.id}`" class="block w-full h-full">
      <img
        :src="brand.sliders[currentIndex].image"
        :alt="brand.name"
        class="w-full h-full object-cover"
      />
    </NuxtLink>

    <button
      v-if="brand.sliders.length > 1"
      class="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-900/80 hover:bg-white dark:hover:bg-gray-900 rounded-full w-8 h-8 flex items-center justify-center text-gray-800 dark:text-white"
      @click="prev(brand.sliders.length)"
    >
      ‹
    </button>
    <button
      v-if="brand.sliders.length > 1"
      class="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-900/80 hover:bg-white dark:hover:bg-gray-900 rounded-full w-8 h-8 flex items-center justify-center text-gray-800 dark:text-white"
      @click="next(brand.sliders.length)"
    >
      ›
    </button>
  </div>
</template>