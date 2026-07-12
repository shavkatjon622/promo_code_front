<script setup lang="ts">
import type { BrandSlider } from '~/types'

const props = defineProps<{
  slides: BrandSlider[]
}>()

const AUTOPLAY_MS = 4500
const currentIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const go = (i: number) => {
  const n = props.slides.length
  if (!n) return
  currentIndex.value = (i + n) % n
}
const next = () => go(currentIndex.value + 1)
const prev = () => go(currentIndex.value - 1)

const stop = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
const start = () => {
  stop()
  if (props.slides.length > 1) {
    timer = setInterval(next, AUTOPLAY_MS)
  }
}

// Qo'lda o'tkazgandan keyin avtomatik o'tishni qayta boshlash
const onPrev = () => { prev(); start() }
const onNext = () => { next(); start() }
const onDot = (i: number) => { go(i); start() }

onMounted(start)
onBeforeUnmount(stop)

watch(() => props.slides.length, (n) => {
  if (currentIndex.value >= n) currentIndex.value = 0
  start()
})
</script>

<template>
  <div
    v-if="slides.length"
    class="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[21/9] md:aspect-[3/1]"
    @mouseenter="stop"
    @mouseleave="start"
  >
    <NuxtLink
      v-for="(slide, i) in slides"
      :key="slide.id"
      :to="`/brands/${slide.brand}`"
      class="absolute inset-0 block transition-opacity duration-700 ease-in-out"
      :class="i === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'"
    >
      <img :src="slide.image" alt="" class="w-full h-full object-cover" />
    </NuxtLink>

    <button
      v-if="slides.length > 1"
      type="button"
      aria-label="Oldingi"
      class="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-900/80 hover:bg-white dark:hover:bg-gray-900 rounded-full w-9 h-9 flex items-center justify-center text-2xl leading-none text-gray-800 dark:text-white shadow transition"
      @click="onPrev"
    >
      &#8249;
    </button>
    <button
      v-if="slides.length > 1"
      type="button"
      aria-label="Keyingi"
      class="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-900/80 hover:bg-white dark:hover:bg-gray-900 rounded-full w-9 h-9 flex items-center justify-center text-2xl leading-none text-gray-800 dark:text-white shadow transition"
      @click="onNext"
    >
      &#8250;
    </button>

    <div
      v-if="slides.length > 1"
      class="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2"
    >
      <button
        v-for="(slide, i) in slides"
        :key="slide.id"
        type="button"
        :aria-label="`Slayd ${i + 1}`"
        class="h-2.5 rounded-full transition-all"
        :class="i === currentIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'"
        @click="onDot(i)"
      />
    </div>
  </div>
</template>
