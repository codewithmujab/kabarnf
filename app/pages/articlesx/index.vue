<script setup lang="ts">
// 1. Meta
definePageMeta({
  layout: 'kabar'
})

// 2. Interface Data
interface Article {
  id: number
  slug: string
  title: string
  excerpt: string
  category: string
  image: string
  date: string
  author: string
  readTime: string
}

// 3. State & Ref
const categories = ref<string[]>([
  'Semua',
  'Tips Belajar',
  'Info PTN',
  'Tryout',
  'Motivasi',
  'Kesehatan'
])
const activeCategory = ref<string>('Semua')
const searchQuery = ref<string>('')
const currentPage = ref<number>(1)
const itemsPerPage = 6

// Timer
let slideTimer: ReturnType<typeof setInterval> | null = null

// 4. Data Dummy
const articles = ref<Article[]>([
  {
    id: 1,
    slug: 'strategi-lolos-utbk-2026',
    title: '5 Strategi Jitu Lolos UTBK SNBT 2026 Pilihan Pertama',
    excerpt:
      'Jangan asal belajar! Simak strategi manajemen waktu dan prioritas materi yang sering keluar di ujian tahun lalu.',
    category: 'Tips Belajar',
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    date: '14 Jan 2026',
    author: 'Budi Santoso',
    readTime: '5 min read'
  },
  {
    id: 2,
    slug: 'bedah-jurusan-favorit',
    title: 'Bedah Jurusan: Apa Saja yang Dipelajari di Ilmu Komputer?',
    excerpt:
      'Tertarik masuk IT? Ketahui mata kuliah, prospek kerja, dan tantangan jurusan Ilmu Komputer sebelum memilih.',
    category: 'Info PTN',
    image:
      'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=800',
    date: '12 Jan 2026',
    author: 'Siti Aminah',
    readTime: '7 min read'
  },
  {
    id: 3,
    slug: 'cara-mengatasi-burnout',
    title: 'Mengatasi Burnout Saat Persiapan Ujian Nasional',
    excerpt:
      'Lelah mental itu wajar. Ini cara istirahat yang produktif agar semangat belajarmu kembali membara.',
    category: 'Kesehatan',
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    date: '10 Jan 2026',
    author: 'Dr. Rina Psikolog',
    readTime: '4 min read'
  },
  {
    id: 4,
    slug: 'update-sistem-penilaian-irt',
    title: 'Update Sistem Penilaian IRT di TO-NF Terbaru',
    excerpt:
      'Kami memperbarui algoritma penilaian tryout menggunakan Item Response Theory. Apa bedanya dengan sistem lama?',
    category: 'Tryout',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    date: '08 Jan 2026',
    author: 'Tim Teknis NF',
    readTime: '3 min read'
  },
  {
    id: 5,
    slug: 'teknik-belajar-feynman',
    title: 'Belajar Cepat Paham dengan Teknik Feynman',
    excerpt:
      'Susah hafal materi sejarah atau biologi? Coba teknik "menjelaskan kembali" ala fisikawan Richard Feynman ini.',
    category: 'Tips Belajar',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    date: '05 Jan 2026',
    author: 'Ahmad Tutor',
    readTime: '6 min read'
  },
  {
    id: 6,
    slug: 'prospek-kerja-dkv',
    title: 'Masuk DKV Cuma Gambar doang? Mitos atau Fakta?',
    excerpt:
      'Desain Komunikasi Visual (DKV) adalah salah satu jurusan terfavorit soshum. Simak realita kuliahnya di sini.',
    category: 'Info PTN',
    image:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
    date: '03 Jan 2026',
    author: 'Kak Oki',
    readTime: '5 min read'
  },
  {
    id: 7,
    slug: 'manajemen-waktu-pomodoro',
    title: 'Fokus Belajar Tanpa Stress dengan Metode Pomodoro',
    excerpt:
      'Belajar 25 menit, istirahat 5 menit. Pola sederhana ini terbukti ampuh meningkatkan fokus hingga 200%.',
    category: 'Motivasi',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
    date: '01 Jan 2026',
    author: 'Admin NF',
    readTime: '3 min read'
  },
  {
    id: 8,
    slug: 'pola-makan-saat-ujian',
    title: 'Makanan Terbaik untuk Meningkatkan Daya Ingat Otak',
    excerpt:
      'Hindari mie instan berlebih! Ini daftar superfood yang wajib kamu konsumsi H-7 sebelum ujian dimulai.',
    category: 'Kesehatan',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    date: '28 Des 2025',
    author: 'Dr. Gizi',
    readTime: '4 min read'
  },

  // --- DATA BARU (9-18) ---
  {
    id: 9,
    slug: 'passing-grade-kedokteran',
    title: 'Prediksi Skor UTBK untuk Masuk Kedokteran UI, UGM, dan Unair',
    excerpt:
      'Cita-cita jadi dokter? Simak analisis skor aman berdasarkan data penerimaan tahun lalu di 3 PTN raksasa ini.',
    category: 'Info PTN',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    date: '25 Des 2025',
    author: 'Tim Riset NF',
    readTime: '8 min read'
  },
  {
    id: 10,
    slug: 'gap-year-bukan-aib',
    title: 'Gap Year Bukan Aib: Kisah Sukses Masuk PTN Impian',
    excerpt:
      'Gagal tahun lalu bukan akhir segalanya. Baca cerita inspiratif alumni yang berhasil bangkit dan lolos pilihan pertama.',
    category: 'Motivasi',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    date: '22 Des 2025',
    author: 'Kak Sarah Alumni',
    readTime: '6 min read'
  },
  {
    id: 11,
    slug: 'trik-cepat-kuantitatif',
    title: 'Trik Cepat Mengerjakan Soal Penalaran Kuantitatif Tanpa Rumus Rumit',
    excerpt:
      'Waktu ujian sangat terbatas. Pelajari cara "menembak" jawaban logis dan pola bilangan yang sering muncul.',
    category: 'Tryout',
    image:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
    date: '20 Des 2025',
    author: 'Master Matematika',
    readTime: '5 min read'
  },
  {
    id: 12,
    slug: 'bahaya-mata-lelah',
    title: 'Waspada "Computer Vision Syndrome" Bagi Pejuang UTBK',
    excerpt:
      'Mata sering berair dan kepala pusing saat Tryout Online? Ini senam mata sederhana untuk menjaga kesehatan penglihatanmu.',
    category: 'Kesehatan',
    image:
      'https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?auto=format&fit=crop&q=80&w=800',
    date: '18 Des 2025',
    author: 'Dr. Mata',
    readTime: '4 min read'
  },
  {
    id: 13,
    slug: 'catatan-metode-cornell',
    title: 'Metode Mencatat Cornell: Ringkas Materi Sejarah Jadi Mudah',
    excerpt:
      'Jangan catat semua ucapan guru! Gunakan layout Cornell untuk memisahkan kata kunci, inti materi, dan kesimpulan.',
    category: 'Tips Belajar',
    image:
      'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800',
    date: '15 Des 2025',
    author: 'Bu Guru Susi',
    readTime: '5 min read'
  },
  {
    id: 14,
    slug: 'biaya-kuliah-ukt-ipi',
    title: 'Siapkan Dananya! Daftar Biaya UKT dan IPI di 10 PTN Terfavorit',
    excerpt:
      'Masuk PTN tidak selalu murah. Pahami golongan UKT dan besaran IPI (Uang Pangkal) jalur mandiri tahun ini.',
    category: 'Info PTN',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    date: '12 Des 2025',
    author: 'Admin Keuangan',
    readTime: '9 min read'
  },
  {
    id: 15,
    slug: 'jurusan-sepi-peminat',
    title: '5 Jurusan Sepi Peminat dengan Prospek Gaji Tinggi',
    excerpt:
      'Jangan cuma ikut-ikutan teman. Jurusan seperti Oseanografi dan Aktuaria punya peluang lolos besar dan karir cemerlang.',
    category: 'Info PTN',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    date: '10 Des 2025',
    author: 'Konsultan Karir',
    readTime: '6 min read'
  },
  {
    id: 16,
    slug: 'mind-mapping-efektif',
    title: 'Mind Mapping vs Rangkuman Tulis: Mana yang Lebih Efektif?',
    excerpt:
      'Tipe belajar visual atau auditori? Temukan metode merangkum yang paling cocok dengan cara kerja otakmu.',
    category: 'Tips Belajar',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800',
    date: '08 Des 2025',
    author: 'Kak Bimo',
    readTime: '4 min read'
  },
  {
    id: 17,
    slug: 'pentingnya-stretching',
    title: 'Pentingnya Stretching 5 Menit di Sela Belajar Maraton',
    excerpt:
      'Duduk terlalu lama bisa menghambat aliran darah ke otak. Lakukan gerakan peregangan ini agar fokus tetap terjaga.',
    category: 'Kesehatan',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    date: '05 Des 2025',
    author: 'Coach Adi',
    readTime: '3 min read'
  },
  {
    id: 18,
    slug: 'bedah-soal-ppu',
    title: 'Bedah Soal PPU: Cara Membedakan Frasa dan Klausa',
    excerpt:
      'Materi Bahasa Indonesia yang sering menjebak. Pelajari perbedaan mendasar frasa dan klausa dalam soal UTBK.',
    category: 'Tryout',
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    date: '01 Des 2025',
    author: 'Guru Bahasa',
    readTime: '5 min read'
  }
])

// --- LOGIC CAROUSEL & FILTER ---

// 1. Filter Data (Computed)
const allFilteredArticles = computed<Article[]>(() => {
  return articles.value.filter((article) => {
    const matchCat = activeCategory.value === 'Semua' || article.category === activeCategory.value
    const matchSearch = article.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchCat && matchSearch
  })
})

// 2. Split Data: Carousel vs Grid
const carouselSize = 3
const currentSlideIndex = ref<number>(0)

const carouselSlides = computed<Article[]>(() => {
  return allFilteredArticles.value.slice(0, carouselSize)
})

const remainingArticles = computed<Article[]>(() => {
  return allFilteredArticles.value.slice(carouselSize)
})

// --- FIX DISINI: Buat Computed Helper untuk Slide Aktif ---
// Ini menghilangkan error "Object is possibly undefined"
const activeSlide = computed<Article | undefined>(() => {
  return carouselSlides.value[currentSlideIndex.value]
})

// 3. Carousel Controls
const nextSlide = () => {
  if (carouselSlides.value.length > 0) {
    currentSlideIndex.value = (currentSlideIndex.value + 1) % carouselSlides.value.length
  }
}

const prevSlide = () => {
  if (carouselSlides.value.length > 0) {
    currentSlideIndex.value =
      (currentSlideIndex.value - 1 + carouselSlides.value.length) % carouselSlides.value.length
  }
}

const setSlide = (index: number) => {
  currentSlideIndex.value = index
}

// 4. Auto Play
const startAutoPlay = () => {
  if (slideTimer) clearInterval(slideTimer)
  slideTimer = setInterval(nextSlide, 5000)
}

const stopAutoPlay = () => {
  if (slideTimer) clearInterval(slideTimer)
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})

watch([activeCategory, searchQuery], () => {
  currentSlideIndex.value = 0
  currentPage.value = 1
})

// 5. Pagination
const totalPages = computed<number>(() => Math.ceil(remainingArticles.value.length / itemsPerPage))

const paginatedGridArticles = computed<Article[]>(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return remainingArticles.value.slice(start, end)
})

const changePage = (newPage: number) => {
  if (newPage >= 1 && newPage <= totalPages.value) {
    currentPage.value = newPage
    const gridEl = document.getElementById('article-grid')
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-nf-black font-sans pb-20 transition-colors duration-300"
  >
    <div
      class="bg-white dark:bg-nf-semiblack border-b border-nf-semiwhite dark:border-nf-borderblack py-2 px-4 sm:px-8"
    >
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div class="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <button
              v-for="cat in categories"
              :key="cat"
              @click="activeCategory = cat"
              class="px-4 py-2 rounded-none text-sm font-bold whitespace-nowrap transition-all border"
              :class="
                activeCategory === cat
                  ? 'bg-nf-semiwhite text-nf-black border-nf-semiwhite shadow-lg shadow-nf-semiwhite/30'
                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 dark:bg-nf-borderblack dark:border-nf-borderblack dark:text-gray-400 dark:hover:bg-nf-black'
              "
            >
              {{ cat }}
            </button>
          </div>

          <div class="relative w-full md:w-72">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari artikel"
              class="w-full pl-10 pr-4 py-2.5 rounded-none border border-gray-200 dark:border-nf-borderblack bg-white dark:bg-nf-black focus:ring-2 focus:ring-nf-blue outline-none transition-all text-sm"
            />
            <Icon
              name="heroicons:magnifying-glass"
              class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto mt-8">
      <div v-if="allFilteredArticles.length === 0" class="text-center py-20">
        <div
          class="w-20 h-20 bg-gray-100 dark:bg-nf-semiblack rounded-none flex items-center justify-center mx-auto mb-4"
        >
          <Icon name="heroicons:newspaper" class="w-10 h-10 text-gray-400" />
        </div>
        <h3 class="font-bold text-gray-900 dark:text-white mb-1">Artikel tidak ditemukan</h3>
        <p class="text-sm text-gray-500">Coba kata kunci lain atau ganti kategori.</p>
      </div>

      <div v-else>
        <div
          v-if="carouselSlides.length > 0 && currentPage === 1"
          class="mb-12 relative group"
          @mouseenter="stopAutoPlay"
          @mouseleave="startAutoPlay"
        >
          <div
            class="relative overflow-hidden border border-nf-semiwhite dark:border-nf-borderblack bg-white dark:bg-nf-semiblack rounded-none h-auto lg:h-[450px]"
          >
            <Transition
              mode="out-in"
              enter-active-class="transition-opacity duration-500 ease-in-out"
              enter-from-class="opacity-0"
              enter-to-class="opacity-100"
              leave-active-class="transition-opacity duration-500 ease-in-out"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div :key="currentSlideIndex" class="h-full">
                <NuxtLink
                  v-if="activeSlide"
                  :to="`/articlesx/${activeSlide.slug}`"
                  class="grid grid-cols-1 lg:grid-cols-2 gap-0 h-full"
                >
                  <div class="relative h-64 lg:h-full overflow-hidden bg-gray-200">
                    <img
                      :src="activeSlide.image"
                      class="w-full h-full object-cover transition-transform duration-2000 ease-out hover:scale-105"
                    />
                    <div class="absolute top-0 left-0">
                      <span
                        class="px-5 py-2 bg-nf-blue text-white text-xs font-bold uppercase tracking-wider rounded-none shadow-md"
                      >
                        Artikel Utama
                      </span>
                    </div>
                  </div>

                  <div class="p-8 lg:p-12 flex flex-col justify-center h-full">
                    <div
                      class="text-xs font-bold text-nf-green mb-3 uppercase tracking-wide flex items-center gap-2"
                    >
                      <span class="w-2 h-2 bg-nf-green rounded-full"></span>
                      {{ activeSlide.category }}
                    </div>

                    <h2
                      class="text-2xl lg:text-4xl font-black text-nf-semiblack dark:text-white mb-4 leading-tight hover:text-nf-blue transition-colors"
                    >
                      {{ activeSlide.title }}
                    </h2>

                    <p
                      class="text-base text-gray-500 dark:text-gray-300 mb-8 line-clamp-3 leading-relaxed"
                    >
                      {{ activeSlide.excerpt }}
                    </p>

                    <div
                      class="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-nf-borderblack mt-auto"
                    >
                      <div class="w-10 h-10 rounded-full bg-gray-200 overflow-hidden shrink-0">
                        <img
                          :src="`https://ui-avatars.com/api/?name=${activeSlide.author}&background=random`"
                        />
                      </div>
                      <div class="flex flex-col">
                        <span class="text-sm font-bold text-gray-900 dark:text-white">{{
                          activeSlide.author
                        }}</span>
                        <span class="text-xs text-gray-500">{{ activeSlide.date }}</span>
                      </div>
                      <span class="ml-auto text-nf-blue font-bold text-sm flex items-center gap-1">
                        Baca Lengkap <Icon name="heroicons:arrow-right" class="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </NuxtLink>
              </div>
            </Transition>

            <button
              @click.prevent="prevSlide"
              class="absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/90 text-white hover:text-nf-blue backdrop-blur-sm transition-all rounded-r-lg opacity-0 group-hover:opacity-100 hidden lg:block"
            >
              <Icon name="heroicons:chevron-left" class="w-8 h-8" />
            </button>

            <button
              @click.prevent="nextSlide"
              class="absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/90 text-white hover:text-nf-blue backdrop-blur-sm transition-all rounded-l-lg opacity-0 group-hover:opacity-100 hidden lg:block"
            >
              <Icon name="heroicons:chevron-right" class="w-8 h-8" />
            </button>

            <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              <button
                v-for="(_, idx) in carouselSlides"
                :key="idx"
                @click.prevent="setSlide(idx)"
                class="h-1.5 transition-all duration-300 rounded-full"
                :class="
                  currentSlideIndex === idx ? 'w-8 bg-nf-blue' : 'w-2 bg-gray-300 hover:bg-gray-400'
                "
              ></button>
            </div>
          </div>
        </div>

        <div
          id="article-grid"
          v-if="paginatedGridArticles.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <NuxtLink
            v-for="article in paginatedGridArticles"
            :key="article.id"
            :to="`/articlesx/${article.slug}`"
            class="group bg-white dark:bg-nf-semiblack rounded-none border border-nf-semiwhite dark:border-nf-borderblack overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
          >
            <div class="relative h-48 overflow-hidden bg-gray-200">
              <img
                :src="article.image"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div class="absolute top-4 left-4">
                <span
                  class="px-3 py-1 bg-white/90 backdrop-blur-md text-nf-blue text-[10px] font-bold uppercase tracking-wider rounded-none shadow-sm"
                >
                  {{ article.category }}
                </span>
              </div>
            </div>

            <div class="p-6 flex flex-col flex-1">
              <h2
                class="text-lg font-bold text-nf-semiblack dark:text-white mb-3 line-clamp-2 group-hover:text-nf-blue transition-colors"
              >
                {{ article.title }}
              </h2>

              <p class="text-sm text-gray-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
                {{ article.excerpt }}
              </p>

              <div
                class="flex items-center gap-3 pt-4 border-t border-nf-semiwhite dark:border-nf-borderblack mt-auto"
              >
                <div
                  class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden shrink-0 border border-gray-100 dark:border-gray-600"
                >
                  <img
                    :src="`https://ui-avatars.com/api/?name=${article.author}&background=random`"
                  />
                </div>

                <div class="flex flex-col">
                  <span
                    class="text-sm font-bold text-gray-700 dark:text-gray-200 truncate leading-tight"
                  >
                    {{ article.author }}
                  </span>

                  <div class="flex items-center gap-2 text-[11px] text-gray-400 mt-0.5 font-medium">
                    <span>{{ article.date }}</span>
                  </div>
                </div>

                <span class="ml-auto text-gray-300 group-hover:text-nf-blue transition-colors">
                  <Icon name="heroicons:arrow-right" class="w-5 h-5" />
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <div v-if="totalPages > 1" class="mt-16 flex justify-center items-center gap-2 pb-10">
          <button
            @click="changePage(currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-5 py-2.5 bg-white dark:bg-nf-semiblack border border-gray-200 dark:border-nf-borderblack text-gray-600 dark:text-gray-300 font-bold text-sm rounded-none hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            <Icon name="heroicons:chevron-left" class="w-4 h-4" /> Prev
          </button>

          <div class="flex gap-1">
            <button
              v-for="page in totalPages"
              :key="page"
              @click="changePage(page)"
              class="w-10 h-10 flex items-center justify-center font-bold text-sm border rounded-none transition-all"
              :class="
                currentPage === page
                  ? 'bg-nf-blue text-white border-nf-blue'
                  : 'bg-white dark:bg-nf-semiblack text-gray-600 dark:text-gray-300 border-gray-200 dark:border-nf-borderblack hover:bg-gray-50'
              "
            >
              {{ page }}
            </button>
          </div>

          <button
            @click="changePage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-5 py-2.5 bg-white dark:bg-nf-semiblack border border-gray-200 dark:border-nf-borderblack text-gray-600 dark:text-gray-300 font-bold text-sm rounded-none hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            Next <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
