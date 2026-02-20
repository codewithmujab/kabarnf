<script setup lang="ts">
definePageMeta({
  layout: 'kabar'
})

const route = useRoute()

// --- INTERFACE DATA ---
interface RelatedArticle {
  id: number
  title: string
  slug: string
  category: string
  image: string
  date: string
}

interface ArticleDetail {
  title: string
  category: string
  date: string
  author: string
  authorRole: string
  readTime: string
  image: string
  imageCaption: string
  content: string
  related: RelatedArticle[]
}

// --- DUMMY DATA ---
const article = ref<ArticleDetail>({
  title: '5 Strategi Jitu Lolos UTBK SNBT 2026 Pilihan Pertama',
  category: 'Tips Belajar',
  date: '14 Jan 2026',
  author: 'Budi Santoso',
  authorRole: 'Konselor Pendidikan NF',
  readTime: '5 min read',
  image:
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
  imageCaption:
    'Ilustrasi siswa sedang fokus mengerjakan latihan soal di perpustakaan. (Sumber: Unsplash)',
  content: `
    <p class="lead">UTBK SNBT 2026 semakin dekat. Persaingan masuk Perguruan Tinggi Negeri (PTN) favorit tentu semakin ketat. Tidak cukup hanya dengan belajar keras, kamu juga perlu belajar cerdas.</p>

    <h2 id="pahami-irt">1. Pahami Bobot Materi (IRT)</h2>
    <p>Sistem penilaian Item Response Theory (IRT) tidak menilai berdasarkan jumlah soal benar saja, tapi tingkat kesulitan soal. Soal yang dijawab benar oleh sedikit siswa akan memiliki bobot nilai yang lebih tinggi.</p>
    <p>Strateginya: Jangan terjebak mengerjakan soal susah yang memakan waktu lama di awal. Amankan poin di soal-soal moderat terlebih dahulu.</p>
    
    <h2 id="konsistensi">2. Konsistensi Latihan Soal</h2>
    <p>Otak manusia bekerja seperti otot. Semakin sering dilatih, semakin kuat ingatannya. Cobalah mengerjakan minimal 20 soal per hari secara rutin daripada 100 soal tapi hanya seminggu sekali.</p>
    
    <blockquote>"Keberhasilan bukan milik mereka yang pintar, tapi milik mereka yang senantiasa berusaha."</blockquote>
    
    <h2 id="kesehatan-mental">3. Jaga Kesehatan Mental & Fisik</h2>
    <p>Jangan begadang. Otak membutuhkan tidur minimal 7 jam untuk memproses memori jangka panjang (konsolidasi memori). Makan makanan bergizi juga sangat berpengaruh pada fokus saat ujian.</p>
    
    <h3 id="tips-sehat">Tips Sehat H-7 Ujian:</h3>
    <ul>
       <li>Minum air putih 2 liter sehari.</li>
       <li>Olahraga ringan 15 menit (jogging/stretching).</li>
       <li>Hindari gadget 30 menit sebelum tidur (Blue light mengganggu hormon tidur).</li>
    </ul>

    <h2 id="simulasi-ujian">4. Ikuti Simulasi Ujian (Tryout)</h2>
    <p>Suasana ujian asli itu menegangkan. Biasakan dirimu dengan tekanan waktu dan suasana hening melalui Tryout Online maupun Offline. Analisis hasil tryoutmu untuk mengetahui kelemahan.</p>

    <p>Semoga strategi ini membantumu meraih impian masuk kampus idaman! Semangat pejuang PTN!</p>
  `,
  related: [
    {
      id: 2,
      title: 'Bedah Jurusan Ilmu Komputer: Prospek & Tantangan',
      slug: 'bedah-jurusan',
      category: 'Info PTN',
      image:
        'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=600',
      date: '12 Jan 2026'
    },
    {
      id: 3,
      title: 'Mengatasi Burnout Saat Persiapan Ujian Nasional',
      slug: 'cara-atasi-burnout',
      category: 'Kesehatan',
      image:
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
      date: '10 Jan 2026'
    }
  ]
})

// --- TABLE OF CONTENTS LOGIC ---
// Kita buat manual untuk contoh, tapi bisa di-generate otomatis dari parsing HTML content
const toc = ref([
  { id: 'pahami-irt', text: '1. Pahami Bobot Materi (IRT)' },
  { id: 'konsistensi', text: '2. Konsistensi Latihan Soal' },
  { id: 'kesehatan-mental', text: '3. Jaga Kesehatan Mental & Fisik' },
  { id: 'simulasi-ujian', text: '4. Ikuti Simulasi Ujian' }
])

// --- READING PROGRESS LOGIC ---
const scrollProgress = ref(0)
const updateScrollProgress = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const percent = (scrollTop / docHeight) * 100
  scrollProgress.value = Math.min(100, Math.max(0, percent))
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollProgress)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress)
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-nf-black font-sans transition-colors duration-300">
    <div class="fixed top-0 left-0 h-1.5 bg-gray-100 dark:bg-gray-800 z-50 w-full">
      <div
        class="h-full bg-nf-blue transition-all duration-100 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>

    <div
      class="pt-7 pb-10 px-4 sm:px-6 bg-gray-50 dark:bg-nf-semiblack border-b border-gray-100 dark:border-nf-borderblack"
    >
      <div class="max-w-4xl mx-auto text-center">
        <div class="mb-6">
          <span
            class="px-4 py-1.5 bg-white dark:bg-nf-black border border-gray-200 dark:border-nf-borderblack text-nf-blue text-xs font-bold uppercase tracking-widest"
          >
            {{ article.category }}
          </span>
        </div>

        <h1
          class="text-3xl md:text-5xl font-black text-nf-semiblack dark:text-white leading-tight mb-8"
        >
          {{ article.title }}
        </h1>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
          <div class="flex items-center gap-3">
            <img
              :src="`https://ui-avatars.com/api/?name=${article.author}&background=random`"
              class="w-10 h-10 rounded-full border-2 border-white dark:border-gray-700 shadow-sm"
            />
            <div class="text-left">
              <p class="font-bold text-gray-900 dark:text-white leading-none">
                {{ article.author }}
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {{ article.authorRole }}
              </p>
            </div>
          </div>
          <div class="hidden sm:block w-px h-8 bg-gray-300 dark:bg-gray-700"></div>
          <div class="flex items-center gap-4 text-gray-500 dark:text-gray-400 font-medium">
            <span class="flex items-center gap-1.5">
              <Icon name="heroicons:calendar" class="w-4 h-4" /> {{ article.date }}
            </span>
            <span class="flex items-center gap-1.5">
              <Icon name="heroicons:clock" class="w-4 h-4" /> {{ article.readTime }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto py-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="hidden lg:block lg:col-span-1">
          <div class="sticky top-24 flex flex-col gap-4 items-center">
            <p
              class="text-[10px] font-bold text-gray-400 uppercase tracking-widest writing-vertical-lr mb-2"
            >
              Share
            </p>

            <button
              class="p-3 rounded-none border border-gray-200 dark:border-nf-borderblack text-gray-500 hover:text-blue-600 hover:border-blue-600 transition-all bg-white dark:bg-nf-semiblack"
            >
              <Icon name="uil:facebook-f" class="w-5 h-5" />
            </button>
            <button
              class="p-3 rounded-none border border-gray-200 dark:border-nf-borderblack text-gray-500 hover:text-sky-500 hover:border-sky-500 transition-all bg-white dark:bg-nf-semiblack"
            >
              <Icon name="uil:twitter" class="w-5 h-5" />
            </button>
            <button
              class="p-3 rounded-none border border-gray-200 dark:border-nf-borderblack text-gray-500 hover:text-green-500 hover:border-green-500 transition-all bg-white dark:bg-nf-semiblack"
            >
              <Icon name="uil:whatsapp" class="w-5 h-5" />
            </button>
            <div class="w-px h-10 bg-gray-200 dark:bg-nf-borderblack my-2"></div>
            <button
              class="p-3 rounded-none border border-gray-200 dark:border-nf-borderblack text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all bg-white dark:bg-nf-semiblack"
            >
              <Icon name="heroicons:bookmark" class="w-5 h-5" />
            </button>
          </div>
        </div>

        <article class="col-span-1 lg:col-span-8">
          <figure class="mb-12">
            <div
              class="border border-gray-100 dark:border-nf-borderblack p-1 bg-white dark:bg-nf-semiblack shadow-sm"
            >
              <img
                :src="article.image"
                class="w-full h-auto object-cover max-h-[500px]"
                :alt="article.title"
              />
            </div>
            <figcaption
              class="mt-3 text-center text-sm text-gray-500 italic flex items-center justify-center gap-2"
            >
              <Icon name="heroicons:camera" class="w-4 h-4" /> {{ article.imageCaption }}
            </figcaption>
          </figure>

          <div
            class="prose prose-lg prose-blue max-w-none dark:prose-invert prose-headings:font-black prose-headings:text-nf-semiblack dark:prose-headings:text-white prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-a:text-nf-blue prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-4 prose-blockquote:border-nf-blue prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-nf-semiblack prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:font-medium prose-img:rounded-none prose-img:border prose-img:border-gray-200"
            v-html="article.content"
          ></div>

          <div class="mt-12 pt-8 border-t border-gray-200 dark:border-nf-borderblack">
            <div class="flex flex-wrap gap-2">
              <span
                class="px-4 py-1 bg-gray-100 dark:bg-nf-semiblack text-gray-600 dark:text-gray-300 text-sm font-bold border border-gray-200 dark:border-nf-borderblack"
              >
                #UTBK2026
              </span>
              <span
                class="px-4 py-1 bg-gray-100 dark:bg-nf-semiblack text-gray-600 dark:text-gray-300 text-sm font-bold border border-gray-200 dark:border-nf-borderblack"
              >
                #StrategiBelajar
              </span>
              <span
                class="px-4 py-1 bg-gray-100 dark:bg-nf-semiblack text-gray-600 dark:text-gray-300 text-sm font-bold border border-gray-200 dark:border-nf-borderblack"
              >
                #MasukPTN
              </span>
            </div>
          </div>

          <div
            class="mt-12 bg-gray-50 dark:bg-nf-semiblack p-8 border border-gray-100 dark:border-nf-borderblack flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left"
          >
            <div
              class="w-16 h-16 shrink-0 rounded-full overflow-hidden border-2 border-white shadow-md"
            >
              <img :src="`https://ui-avatars.com/api/?name=${article.author}&background=random`" />
            </div>
            <div>
              <h4 class="text-lg font-black text-nf-semiblack dark:text-white mb-1">
                Ditulis oleh {{ article.author }}
              </h4>
              <p class="text-sm text-nf-blue font-bold mb-3">{{ article.authorRole }}</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Berpengalaman lebih dari 10 tahun membimbing siswa masuk PTN favorit. Hobi menulis
                tentang psikologi pendidikan dan strategi belajar efektif.
              </p>
            </div>
          </div>

          <div class="mt-16">
            <h3
              class="text-2xl font-black text-nf-semiblack dark:text-white mb-8 flex items-center gap-3"
            >
              <span class="w-2 h-8 bg-nf-blue"></span>
              Artikel Lainnya
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <NuxtLink
                v-for="rel in article.related"
                :key="rel.id"
                :to="`/articlesx/${rel.slug}`"
                class="group block border border-gray-200 hover:shadow-lg dark:border-nf-borderblack transition-all"
              >
                <div class="h-48 overflow-hidden bg-gray-200 relative">
                  <img
                    :src="rel.image"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    class="absolute top-0 left-0 bg-nf-blue text-white text-[10px] font-bold px-3 py-1 uppercase"
                    >{{ rel.category }}</span
                  >
                </div>
                <div class="p-5">
                  <h4
                    class="font-bold text-lg text-nf-semiblack dark:text-white leading-tight mb-2 group-hover:text-nf-blue transition-colors"
                  >
                    {{ rel.title }}
                  </h4>
                  <span class="text-xs text-gray-400">{{ rel.date }}</span>
                </div>
              </NuxtLink>
            </div>
          </div>
        </article>

        <div class="col-span-1 lg:col-span-3">
          <div class="sticky top-24 space-y-8">
            <div
              class="border border-gray-200 dark:border-nf-borderblack bg-white dark:bg-nf-semiblack p-6"
            >
              <h4 class="font-bold text-sm text-gray-400 uppercase tracking-widest mb-4">
                Daftar Isi
              </h4>
              <nav class="space-y-3">
                <a
                  v-for="item in toc"
                  :key="item.id"
                  :href="`#${item.id}`"
                  class="block text-sm text-gray-600 dark:text-gray-300 hover:text-nf-blue dark:hover:text-nf-blue transition-colors border-l-2 border-transparent hover:border-nf-blue pl-3 py-0.5"
                >
                  {{ item.text }}
                </a>
              </nav>
            </div>

            <div class="bg-nf-black text-white p-6 border-t-4 border-nf-green text-center">
              <p class="text-nf-green text-xs font-bold uppercase tracking-widest mb-2">
                Tryout Akbar
              </p>
              <h3 class="text-xl font-black mb-4">Siap Hadapi UTBK 2026?</h3>
              <p class="text-sm text-gray-400 mb-6">
                Ukur kemampuanmu sekarang dengan soal-soal prediksi terakurat.
              </p>
              <button
                class="w-full py-3 bg-nf-blue font-bold text-white hover:bg-blue-600 transition-colors rounded-none"
              >
                Daftar Gratis
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Custom CSS untuk styling konten HTML dari DB */
:deep(.lead) {
  font-size: 1.25rem;
  line-height: 1.75;
  color: #4b5563; /* gray-600 */
  margin-bottom: 2rem;
  font-weight: 500;
}
:deep(h2) {
  margin-top: 2.5rem;
  margin-bottom: 1rem;
  scroll-margin-top: 100px; /* Biar kalau diklik ToC gak ketutup header */
}
</style>
