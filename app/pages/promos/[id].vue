<script setup lang="ts">
const route = useRoute()
const { getPromoDetail } = useApi()

const promoId = Number(route.params.id)

const { data: promo, pending, error } = await useAsyncData(
  `promo-${promoId}`,
  () => getPromoDetail(promoId)
)

const copied = ref(false)

const copyCode = async () => {
  if (!promo.value) return
  await navigator.clipboard.writeText(promo.value.code)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

const formattedExpiry = computed(() => {
  if (!promo.value?.expires_at) return null
  return new Date(promo.value.expires_at).toLocaleDateString('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

watchEffect(() => {
  if (promo.value) {
    useSeoMeta({
      title: `${promo.value.title} — ${promo.value.brand.name} promokod`,
      description: promo.value.description?.slice(0, 150) ?? ''
    })
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <div class="max-w-2xl mx-auto px-4 py-8">
      <NuxtLink
        to="/"
        class="text-blue-600 dark:text-blue-400 hover:underline text-sm mb-6 inline-block"
      >
        ← Orqaga
      </NuxtLink>

      <SkeletonDetail v-if="pending" />

      <div v-else-if="error" class="text-center py-12 text-red-500 dark:text-red-400">
        Promo kod topilmadi yoki yuklashda xatolik yuz berdi.
      </div>

      <div v-else-if="promo" class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div class="aspect-video bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          <NuxtImg
            v-if="promo.image"
            :src="promo.image"
            :alt="promo.title"
            class="w-full h-full object-cover"
            loading="lazy"
            width="800"
            height="450"
          />
          <span v-else class="text-gray-400 dark:text-gray-500">Rasm yo'q</span>
        </div>

        <div class="p-6">
          <p class="text-sm text-gray-500 dark:text-gray-400">
            {{ promo.brand.name }} · {{ promo.category.name }}
          </p>
          <h1 class="text-2xl font-bold text-gray-800 dark:text-white mt-1">
            {{ promo.title }}
          </h1>

          <p v-if="promo.description" class="text-gray-600 dark:text-gray-300 mt-4">
            {{ promo.description }}
          </p>

          <div class="mt-6 flex items-center gap-3">
            <code class="flex-1 bg-gray-100 dark:bg-gray-700 dark:text-white border-2 border-dashed border-gray-300 dark:border-gray-600 rounded px-4 py-3 text-lg font-mono text-center tracking-wider">
              {{ promo.code }}
            </code>
            <button
              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded font-medium transition-colors"
              @click="copyCode"
            >
              {{ copied ? "Nusxalandi ✓" : "Nusxalash" }}
            </button>
          </div>

          <p v-if="formattedExpiry" class="text-sm text-gray-500 dark:text-gray-400 mt-4">
            ⏳ Amal qilish muddati: {{ formattedExpiry }}
          </p>

          
          <component
            :is="'a'"
            v-if="promo.url"
            :href="promo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 block text-center bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white px-4 py-3 rounded font-medium transition-colors"
          >
            Saytga o'tish →
          </component>
        </div>
      </div>
    </div>
  </div>
</template>