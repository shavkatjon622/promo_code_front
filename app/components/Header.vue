<script setup lang="ts">
const mobileMenuOpen = ref(false)
const colorMode = useColorMode()

const toggleDark = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-xl text-red-600">
          <span>PROMO</span><span class="text-gray-800 dark:text-white">KOD.UZ</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-300">
          <NuxtLink to="/" class="hover:text-red-600 transition-colors">Bosh sahifa</NuxtLink>
          <NuxtLink to="/categories" class="hover:text-red-600 transition-colors">Kategoriyalar</NuxtLink>
          <NuxtLink to="/brands" class="hover:text-red-600 transition-colors">Brendlar</NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <ClientOnly>
            <button
              class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              @click="toggleDark"
            >
              <span v-if="colorMode.value === 'dark'">☀️</span>
              <span v-else>🌙</span>
            </button>
            <template #fallback>
              <div class="w-9 h-9"></div>
            </template>
          </ClientOnly>

          <button class="md:hidden p-2" @click="mobileMenuOpen = !mobileMenuOpen">
            <span class="text-2xl dark:text-white">☰</span>
          </button>
        </div>
      </div>

      <nav v-if="mobileMenuOpen" class="md:hidden flex flex-col gap-3 pb-4 text-sm font-medium text-gray-700 dark:text-gray-300">
        <NuxtLink to="/" @click="mobileMenuOpen = false">Bosh sahifa</NuxtLink>
        <NuxtLink to="/categories" @click="mobileMenuOpen = false">Kategoriyalar</NuxtLink>
        <NuxtLink to="/brands" @click="mobileMenuOpen = false">Brendlar</NuxtLink>
      </nav>
    </div>
  </header>
</template>