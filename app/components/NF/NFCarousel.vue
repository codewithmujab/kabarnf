<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  items: any[]        // Data Array
  autoplay?: boolean  // Otomatis geser?
  interval?: number   // Kecepatan (ms)
  showArrows?: boolean
  showDots?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  autoplay: true,
  interval: 5000,
  showArrows: true,
  showDots: true
})

const currentSlide = ref(0)
let slideInterval: any = null

// --- NAVIGATION LOGIC ---
const next = () => {
  currentSlide.value = (currentSlide.value + 1) % props.items.length
}

const prev = () => {
  currentSlide.value = currentSlide.value === 0 
    ? props.items.length - 1 
    : currentSlide.value - 1
}

const goTo = (index: number) => {
  currentSlide.value = index
}

// --- AUTOPLAY LOGIC ---
const startAutoplay = () => {
  if (props.autoplay && props.items.length > 1) {
    slideInterval = setInterval(next, props.interval)
  }
}

const stopAutoplay = () => {
  if (slideInterval) clearInterval(slideInterval)
}

// Pause saat mouse hover, Resume saat mouse keluar
const pause = () => stopAutoplay()
const resume = () => startAutoplay()

onMounted(startAutoplay)
onUnmounted(stopAutoplay)
</script>

<template>
  <div 
    class="relative w-full overflow-hidden group rounded-lg"
    @mouseenter="pause"
    @mouseleave="resume"
  >
    
    <div 
      class="flex transition-transform duration-500 ease-in-out h-full"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
    >
      <div 
        v-for="(item, index) in items" 
        :key="index" 
        class="min-w-full h-full flex items-center justify-center"
      >
        <slot :item="item" :index="index"></slot>
      </div>
    </div>

    <div v-if="showArrows && items.length > 1">
  
  <button 
    @click="prev"
    class="absolute z-10 left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black text-neutral-800 dark:text-white shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
  >
    <Icon name="heroicons:chevron-left" size="20" />
  </button>

  <button 
    @click="next"
    class="absolute z-10 right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black text-neutral-800 dark:text-white shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
  >
    <Icon name="heroicons:chevron-right" size="20" />
  </button>

</div>

    <div 
      v-if="showDots && items.length > 1" 
      class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
    >
      <button 
        v-for="(_, index) in items" 
        :key="index"
        @click="goTo(index)"
        class="w-2.5 h-2.5 rounded-full transition-all duration-300"
        :class="currentSlide === index ? 'bg-nf-blue w-6' : 'bg-neutral-300/80 hover:bg-white'"
      ></button>
    </div>

  </div>
</template>


<!-- cara pemakaian 1 -->
 <!-- <script setup lang="ts">
const banners = [
  { id: 1, img: 'https://picsum.photos/800/400?random=1', title: 'Promo Awal Tahun' },
  { id: 2, img: 'https://picsum.photos/800/400?random=2', title: 'Fitur Baru SikoCloud' },
  { id: 3, img: 'https://picsum.photos/800/400?random=3', title: 'Tutorial Penggunaan' },
]
</script>

<template>
  <div class="max-w-4xl mx-auto py-10">
    <h2 class="text-2xl font-bold mb-4">Highlight Minggu Ini</h2>
    
    <NFCarousel :items="banners" :interval="3000">
      
      <template #default="{ item }">
        <div class="relative w-full h-64 md:h-80">
          <img :src="item.img" class="w-full h-full object-cover" />
          
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <h3 class="text-white text-xl font-bold">{{ item.title }}</h3>
          </div>
        </div>
      </template>

    </NFCarousel>

  </div>
</template> -->



<!-- cara pemaiakaian 2 -->

<!-- <script setup lang="ts">
const testimonials = [
  { name: 'Budi Santoso', role: 'Kepala Sekolah', text: 'Aplikasi ini sangat membantu administrasi sekolah kami.' },
  { name: 'Siti Aminah', role: 'Bendahara', text: 'Fitur keuangannya akurat dan mudah digunakan oleh awam.' },
  { name: 'Joko Anwar', role: 'Guru', text: 'Absensi siswa jadi lebih cepat, tidak perlu kertas lagi.' },
]
</script>

<template>
  <div class="max-w-2xl mx-auto py-10">
    <h2 class="text-center text-2xl font-bold mb-8">Apa Kata Mereka?</h2>

    <NFCarousel :items="testimonials" :autoplay="false" class="bg-neutral-50 border border-neutral-200">
      
      <template #default="{ item }">
        <div class="flex flex-col items-center justify-center p-10 text-center h-64">
          <NFAvatar :name="item.name" size="lg" class="mb-4" />
          <p class="text-lg italic text-neutral-600 mb-4">"{{ item.text }}"</p>
          <div>
            <h4 class="font-bold text-nf-semiblack">{{ item.name }}</h4>
            <span class="text-xs text-neutral-500">{{ item.role }}</span>
          </div>
        </div>
      </template>

    </NFCarousel>
  </div>
</template> -->