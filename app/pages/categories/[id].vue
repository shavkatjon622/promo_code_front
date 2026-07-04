<script setup lang="ts">
const route = useRoute()
const categoryId = Number(route.params.id)

const { getPromos, getCategories } = useApi()

const { data: promosData, pending, error } = await useAsyncData(
  `category-${categoryId}-promos`,
  () => getPromos({ category: categoryId })
)

const { data: categories } = await useAsyncData('categories', () => getCategories())
const categoryName = computed(() =>
  categories.value?.find((c) => c.id === categoryId)?.name ?? ''
)
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
    <NuxtLink to="/categories" class="text-red-600 dark:text-red-400 hover:underline text-sm mb-4 inline-block">
      ← Barcha kategoriyalar
    </NuxtLink>

    <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
      {{ categoryName || 'Kategoriya' }}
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
      v-else-if="!promosData?.results.length"
      class="text-center py-12 text-gray-400 dark:text-gray-500"
    >
      Bu kategoriyada promo kodlar topilmadi.
    </div>

    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      <PromoCard
        v-for="promo in promosData.results"
        :key="promo.id"
        :promo="promo"
      />
    </div>
  </div>
</template>