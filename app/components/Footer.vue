<template>
  <footer class="bg-gray-900 dark:bg-black text-gray-300 mt-16 transition-colors">
    <div class="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 class="text-white font-bold text-lg mb-2">PROMOKOD.UZ</h3>
        <p class="text-sm text-gray-400">
          O'zbekistondagi promokodlar va chegirmalar platformasi.
        </p>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-3">Ma'lumot</h4>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="/" class="hover:text-white">Bosh sahifa</NuxtLink></li>
          <li><NuxtLink to="/categories" class="hover:text-white">Kategoriyalar</NuxtLink></li>
          <li><NuxtLink to="/brands" class="hover:text-white">Brendlar</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-semibold mb-3">Bog'lanish</h4>
        <p class="text-sm text-gray-400">Telegram bot orqali yangiliklardan xabardor bo'ling.</p>
      </div>
    </div>

    <div class="border-t border-gray-800 text-center text-xs text-gray-500 py-4">
      © {{ new Date().getFullYear() }} PromoKod. Barcha huquqlar himoyalangan.
    </div>
  </footer>
</template>