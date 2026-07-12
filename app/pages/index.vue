<script setup lang="ts">
const { getPromos, getCategories, getSliders, getSettings } = useApi()

const activeCategory = ref<number | null>(null)
const currentPage = ref(1)
const searchInput = ref('')
const debouncedSearch = useDebounce(searchInput, 400)

const { data: categories } = await useAsyncData('categories', () => getCategories())

const { data: promosData, pending, error, refresh } = await useAsyncData(
  'promos',
  () =>
    getPromos({
      category: activeCategory.value ?? undefined,
      search: debouncedSearch.value || undefined,
      page: currentPage.value
    })
)

watch([activeCategory, debouncedSearch], () => {
  currentPage.value = 1
  refresh()
})

watch(currentPage, () => {
  refresh()
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

// Hero slider — barcha brend slaydlari, admin belgilagan songacha cheklangan
const { data: sliders } = await useAsyncData('sliders', () => getSliders())
const { data: siteSettings } = await useAsyncData('site-settings', () => getSettings())
const heroSlides = computed(() =>
  (sliders.value ?? []).slice(0, siteSettings.value?.max_sliders ?? 5)
)

useSeoMeta({
  title: 'PromoKod — Barcha aktual promokodlar va chegirmalar',
  description: 'O\'zbekistondagi eng so\'nggi promokodlar, chegirma kodlari va aksiyalar shu yerda.',
})
</script>

<template>
  <div class="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <BrandSlider v-if="heroSlides.length" :slides="heroSlides" class="mb-8" />

      <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Barcha promokodlar
      </h1>

      <SearchBar v-model="searchInput" class="mb-4" />

      <CategoryFilter
        v-if="categories"
        :categories="categories"
        :active-id="activeCategory"
        class="mb-6"
        @select="(id) => (activeCategory = id)"
      />

      <div
        v-if="pending"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <SkeletonCard v-for="n in 6" :key="n" />
      </div>

      <div v-else-if="error" class="text-center py-12 text-red-500 dark:text-red-400">
        Ma'lumotlarni yuklashda xatolik yuz berdi.
      </div>

      <div
        v-else-if="!promosData?.results.length"
        class="text-center py-12 text-gray-400 dark:text-gray-500"
      >
        Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.
      </div>

      <template v-else>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <PromoCard
            v-for="promo in promosData.results"
            :key="promo.id"
            :promo="promo"
          />
        </div>

        <Pagination
          :current-page="currentPage"
          :has-next="!!promosData?.next"
          :has-prev="!!promosData?.previous"
          @change="(page) => (currentPage = page)"
        />
      </template>
    </div>
  </div>
</template>
