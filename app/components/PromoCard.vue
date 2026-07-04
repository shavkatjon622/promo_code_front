<script setup lang="ts">
import type { PromoCodeList } from '~/types'

const props = defineProps<{
  promo: PromoCodeList
}>()

const maskedPreview = '••••••'
</script>

<template>
  <NuxtLink
    :to="`/promos/${promo.id}`"
    class="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-500 hover:shadow-md transition-all p-5"
  >
    <div class="flex items-start gap-3">
      <div class="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-700 flex-shrink-0 overflow-hidden flex items-center justify-center">
        <NuxtImg
          v-if="promo.brand.image"
          :src="promo.brand.image"
          :alt="promo.brand.name"
          class="w-full h-full object-cover"
          loading="lazy"
          width="56"
          height="56"
        />
        <span v-else class="text-gray-400 dark:text-gray-500 text-xs">{{ promo.brand.name[0] }}</span>
      </div>

      <div class="flex-1 min-w-0">
        <span class="inline-block text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded-full">
          {{ promo.category.name }}
        </span>
        <h3 class="font-bold text-gray-900 dark:text-white mt-1 truncate">
          {{ promo.brand.name }}
        </h3>
      </div>
    </div>

    <h4 class="text-sm font-semibold text-gray-800 dark:text-gray-200 mt-3">
      {{ promo.title }}
    </h4>

    <div v-if="promo.expires_at" class="text-xs text-gray-400 dark:text-gray-500 mt-2">
      Amal qilish muddati: {{ new Date(promo.expires_at).toLocaleDateString('uz-UZ') }}
    </div>

    <div class="mt-4 flex items-center justify-between border-t border-dashed border-gray-200 dark:border-gray-700 pt-3">
      <code class="text-sm font-mono text-gray-400 dark:text-gray-500 tracking-widest">
        {{ maskedPreview }}
      </code>
      <span class="text-sm font-semibold text-red-600 dark:text-red-400">
        Kodni ko'rish →
      </span>
    </div>
  </NuxtLink>
</template>