<script setup lang="ts">
const route = useRoute()
const brandId = Number(route.params.id)

const { getPromos, getBrandDetail } = useApi()

const { data: promosData, pending, error } = await useAsyncData(
  `brand-${brandId}-promos`,
  () => getPromos({ brand: brandId })
)

const { data: brand } = await useAsyncData(
  `brand-${brandId}-detail`,
  () => getBrandDetail(brandId)
)
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
    <NuxtLink to="/brands" class="text-red-600 dark:text-red-400 hover:underline text-sm mb-4 inline-block">
      ← Barcha brendlar
    </NuxtLink>

    <div class="flex items-center gap-4 mb-6">
      <div class="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
        <img
          v-if="brand?.image"
          :src="brand.image"
          :alt="brand.name"
          class="w-full h-full object-cover"
        />
      </div>
      <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
        {{ brand?.name || 'Brend' }}
      </h1>
    </div>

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
      Bu brendda promo kodlar topilmadi.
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