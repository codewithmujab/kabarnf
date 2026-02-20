<script setup lang="ts">
// --- STATE ---
const isMobileMenuOpen = ref(false)

// --- DATA MENU ---
const navLinks = [
  { name: 'Beranda', to: '/' },
  { name: 'Program Belajar', to: '#' },
  { name: 'Tryout Akbar', to: '#' },
  { name: 'KabarNF', to: '/articlesx' }, // Halaman Artikel Bapak
  { name: 'Tentang Kami', to: '#' }
]

// --- ACTIONS ---
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Tutup menu saat pindah halaman (Mobile UX)
const route = useRoute()
watch(
  () => route.path,
  () => {
    isMobileMenuOpen.value = false
  }
)
</script>

<template>
  <div
    class="min-h-screen flex flex-col font-sans bg-gray-50 dark:bg-nf-black text-nf-semiblack dark:text-gray-200"
  >
    <header
      class="sticky top-0 z-50 w-full bg-white/90 dark:bg-nf-semiblack/90 backdrop-blur-md border-b border-gray-200 dark:border-nf-borderblack transition-colors"
    >
      <div class="max-w-6xl mx-auto">
        <div class="flex justify-between items-center h-20">
          <NuxtLink to="/articlesx" class="flex items-center gap-2 group">
            <div
              class="w-10 h-10 bg-nf-blue text-white flex items-center justify-center font-black text-xl rounded-none group-hover:bg-nf-green transition-colors"
            >
              KB
            </div>
            <div class="flex flex-col">
              <span class="text-xl font-black leading-none text-nf-semiblack dark:text-white">
                Kabar<strong class="text-nf-green group-hover:text-nf-green transition-colors"
                  >NF</strong
                >
              </span>
              <span class="text-[10px] font-normal tracking-widest text-gray-400"
                >Media Informasi Terkini</span
              >
            </div>
          </NuxtLink>

          <nav class="hidden md:flex items-center gap-8">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.name"
              :to="link.to"
              active-class="text-nf-blue border-b-2 border-nf-blue"
              class="text-sm font-bold text-gray-500 hover:text-nf-blue py-7 border-b-2 border-transparent transition-all"
            >
              {{ link.name }}
            </NuxtLink>
          </nav>

          <div class="hidden md:flex items-center gap-3">
            <button
              class="px-6 py-2.5 text-sm font-bold text-gray-600 hover:text-nf-blue transition-colors"
            >
              Masuk
            </button>
            <button
              class="px-6 py-2.5 bg-nf-blue text-white text-sm font-bold hover:bg-blue-600 transition-colors rounded-none shadow-sm"
            >
              Daftar Kontributor
            </button>
          </div>

          <button @click="toggleMobileMenu" class="md:hidden p-2 text-gray-600 dark:text-white">
            <Icon
              :name="isMobileMenuOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'"
              class="w-8 h-8"
            />
          </button>
        </div>
      </div>

      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div
          v-if="isMobileMenuOpen"
          class="md:hidden bg-white dark:bg-nf-semiblack border-b border-gray-200 dark:border-nf-borderblack shadow-xl"
        >
          <div class="px-4 pt-2 pb-6 space-y-2">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.name"
              :to="link.to"
              active-class="bg-nf-blue/10 text-nf-blue border-l-4 border-nf-blue"
              class="block px-4 py-3 text-base font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-none border-l-4 border-transparent"
            >
              {{ link.name }}
            </NuxtLink>

            <div
              class="pt-4 mt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-3"
            >
              <button
                class="py-3 text-center font-bold text-gray-600 border border-gray-200 dark:border-gray-600 dark:text-white rounded-none"
              >
                Masuk
              </button>
              <button class="py-3 text-center font-bold text-white bg-nf-blue rounded-none">
                Daftar
              </button>
            </div>
          </div>
        </div>
      </transition>
    </header>

    <main class="grow">
      <slot />
    </main>

    <footer
      class="bg-white dark:bg-nf-semiblack border-t border-nf-semiwhite dark:border-nf-borderblack pt-16 pb-8"
    >
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div class="col-span-1 md:col-span-1">
            <div class="flex items-center gap-2 mb-6">
              <div
                class="w-8 h-8 bg-nf-blue text-white flex items-center justify-center font-black rounded-none"
              >
                KB
              </div>
              <span class="font-black text-xl text-nf-semiblack dark:text-white">KabarNF</span>
            </div>
            <p class="text-sm text-gray-500 leading-relaxed">
              Membimbing siswa Indonesia meraih impian masuk PTN favorit sejak tahun 1985.
              Terpercaya, Teruji, dan Berprestasi.
            </p>
          </div>

          <div>
            <h4
              class="font-bold text-nf-semiblack dark:text-white mb-4 uppercase text-xs tracking-widest"
            >
              Program
            </h4>
            <ul class="space-y-3 text-sm text-gray-500">
              <li><a href="#" class="hover:text-nf-blue">Reguler SMA</a></li>
              <li><a href="#" class="hover:text-nf-blue">Intensif UTBK</a></li>
              <li><a href="#" class="hover:text-nf-blue">Kedokteran</a></li>
              <li><a href="#" class="hover:text-nf-blue">Alumni</a></li>
            </ul>
          </div>

          <div>
            <h4
              class="font-bold text-nf-semiblack dark:text-white mb-4 uppercase text-xs tracking-widest"
            >
              Dukungan
            </h4>
            <ul class="space-y-3 text-sm text-gray-500">
              <li><a href="#" class="hover:text-nf-blue">Cek Jadwal</a></li>
              <li><a href="#" class="hover:text-nf-blue">Hasil Tryout</a></li>
              <li><a href="#" class="hover:text-nf-blue">Konsultasi Jurusan</a></li>
              <li><a href="#" class="hover:text-nf-blue">Hubungi Admin</a></li>
            </ul>
          </div>

          <div>
            <h4
              class="font-bold text-nf-semiblack dark:text-white mb-4 uppercase text-xs tracking-widest"
            >
              Tetap Terhubung
            </h4>
            <p class="text-xs text-gray-500 mb-4">Dapatkan info tryout gratis setiap minggu.</p>
            <div class="flex">
              <input
                type="email"
                placeholder="Email kamu..."
                class="w-full px-4 py-2 bg-gray-50 dark:bg-nf-black border border-gray-200 dark:border-nf-borderblack text-sm outline-none focus:border-nf-blue rounded-none"
              />
              <button class="bg-nf-blue text-white px-4 rounded-none hover:bg-blue-600 transition">
                <Icon name="heroicons:paper-airplane" class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          class="pt-8 border-t border-gray-100 dark:border-nf-borderblack flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p class="text-xs text-gray-400">© 2026 Nurul Fikri. All rights reserved.</p>
          <div class="flex gap-4 text-gray-400">
            <Icon name="uil:instagram" class="w-5 h-5 hover:text-nf-blue cursor-pointer" />
            <Icon name="uil:youtube" class="w-5 h-5 hover:text-red-600 cursor-pointer" />
            <Icon name="uil:twitter" class="w-5 h-5 hover:text-sky-500 cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
