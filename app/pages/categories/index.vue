<script setup lang="ts">
const { getCategories } = useApi()
const { data: categories, pending, error } = await useAsyncData('all-categories', () => getCategories())
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
    <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
      Kategoriyalar
    </h1>

    <div
      v-if="pending"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      <SkeletonCard v-for="n in 6" :key="n" />
    </div>

    <div v-else-if="error" class="text-center py-12 text-red-500 dark:text-red-400">
      Xatolik yuz berdi.
    </div>

    <div
      v-else
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
    >
      <NuxtLink
        v-for="category in categories"
        :key="category.id"
        :to="`/categories/${category.id}`"
        class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-500 hover:shadow-md transition-all p-5 flex flex-col items-center gap-2 text-center"
      >
        <div class="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
          <img
            v-if="category.image"
            :src="category.image"
            :alt="category.name"
            class="w-full h-full object-cover"
          />
          <span v-else class="text-gray-400 dark:text-gray-500 text-xs">{{ category.name[0] }}</span>
        </div>
        <span class="font-medium text-gray-800 dark:text-gray-200 text-sm">{{ category.name }}</span>
      </NuxtLink>
    </div>
  </div>
</template>