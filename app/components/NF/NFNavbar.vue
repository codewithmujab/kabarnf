<script setup lang="ts">
const colorMode = useColorMode()

// 1. Definisi Tipe Data (Export agar bisa dipakai di Parent)
export interface NavItem {
  name: string
  to: string
}

export interface AppItem {
  name: string
  icon: string
  to: string
  color: string
}

// 2. Props Definition
interface Props {
  collapsed: boolean
  title?: string
  icon?: string
  
  // Data Navigasi Atas (Teks)
  menus?: NavItem[] 
  
  // Data Aplikasi (Grid Icon) - PENGGANTI HARDCODE
  apps?: AppItem[]
  
  // Konfigurasi Modal Aplikasi
  appsLabel?: string     // Contoh: "Aplikasi HRD" atau "Keuangan"
  viewAllRoute?: string  // Link "Lihat Semua" di bawah modal
}

// 3. Default Values
const props = withDefaults(defineProps<Props>(), {
  title: 'NF UI Application', 
  icon: 'heroicons:building-library',
  menus: () => [],
  apps: () => [],
  appsLabel: 'Menu Aplikasi',
  viewAllRoute: '/'
})

const emit = defineEmits(['toggle'])

// --- STATE ---
const showAppsModal = ref(false)
const appSearch = ref('')

// --- COMPUTED ---
// Filter sekarang mengambil data dari PROPS, bukan variabel hardcode
const filteredApps = computed(() => {
  if (!appSearch.value) return props.apps
  return props.apps.filter(app => app.name.toLowerCase().includes(appSearch.value.toLowerCase()))
})

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="flex-none flex items-center justify-between px-4 py-3 border-b border-nf-blue bg-white dark:bg-neutral-900 dark:border-neutral-800 transition-colors shadow-sm z-50 relative h-[60px]">
    
    <div class="flex items-center gap-4">
      
      <slot name="brand">
        <NuxtLink to="/" class="group flex items-center gap-2" title="Kembali ke Dashboard">
          <div class="w-8 h-8 rounded-full bg-nf-blue flex items-center justify-center text-nf-white font-bold group-hover:bg-blue-700 transition-colors">
            <Icon :name="icon" size="20" />
          </div>
          <span class="font-bold text-nf-semiblack text-lg tracking-tight hidden md:block group-hover:text-nf-blue dark:text-white dark:group-hover:text-blue-400 transition-colors">
            {{ title }}
          </span>
        </NuxtLink>
      </slot>

      <button 
        @click="$emit('toggle')"
        class="flex items-center justify-center w-8 h-8 rounded-md text-nf-semiblack hover:text-nf-blue hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-400 dark:hover:bg-neutral-800 transition-colors"
        title="Toggle Sidebar"
      >
        <Icon 
           :name="collapsed ? 'heroicons:bars-3' : 'heroicons:bars-3-center-left'" 
           size="24" 
        />
      </button>

      <nav v-if="menus.length > 0" class="hidden lg:flex gap-6 text-sm font-medium ml-4">
        <NuxtLink 
          v-for="item in menus" 
          :key="item.name" 
          :to="item.to" 
          class="text-nf-semiblack hover:text-nf-blue dark:text-neutral-300 dark:hover:text-blue-400 transition-colors relative py-1"
          active-class="text-nf-blue font-bold dark:text-blue-400"
        >
          {{ item.name }}
        </NuxtLink>
      </nav>
    </div>

    <div class="flex items-center gap-2 sm:gap-4 text-neutral-500 dark:text-neutral-400">
      
      <div class="relative">
        <button 
          @click="showAppsModal = !showAppsModal"
          class="hover:text-nf-blue dark:hover:text-blue-400 transition-colors flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-800"
          :class="showAppsModal ? 'text-nf-blue dark:text-blue-400 bg-gray-50 dark:bg-neutral-800' : ''"
          title="Semua Aplikasi"
        >
          <Icon name="heroicons:squares-2x2" size="24" />
        </button>

        <Transition name="fade-slide">
          <div 
             v-if="showAppsModal" 
             class="
               fixed inset-x-0 top-[60px] bottom-auto p-4 border-b shadow-xl z-[100] origin-top
               md:absolute md:inset-auto md:top-full md:right-0 md:mt-2 md:w-96 md:rounded-none md:border
               bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-800
             "
          >
              
             <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100 dark:border-neutral-800">
                <h3 class="font-bold text-sm text-nf-semiblack dark:text-white uppercase tracking-wider">
                  {{ appsLabel }}
                </h3>
                <button @click="showAppsModal = false" class="text-gray-400 hover:text-red-500 p-1">
                   <Icon name="heroicons:x-mark" size="20"/>
                </button>
             </div>

             <div class="relative mb-4">
                <Icon name="heroicons:magnifying-glass" class="absolute left-3 top-2.5 text-gray-400" size="16"/>
                <input 
                  v-model="appSearch"
                  type="text" 
                  placeholder="Cari fitur..." 
                  class="w-full pl-9 pr-3 py-2 text-xs font-bold border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 rounded-none focus:outline-none focus:border-nf-blue dark:text-white placeholder-gray-400 transition-colors"
                >
             </div>

             <div class="grid grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                <NuxtLink 
                   v-for="app in filteredApps" 
                   :key="app.name"
                   :to="app.to"
                   @click="showAppsModal = false"
                   class="flex flex-col items-center text-center p-3 hover:bg-gray-50 dark:hover:bg-neutral-800 rounded-none transition-colors group border border-transparent hover:border-gray-100 dark:hover:border-neutral-700"
                >
                   <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-2 shadow-sm transition-transform group-hover:scale-110" :class="app.color">
                      <Icon :name="app.icon" size="20" class="text-current"/>
                   </div>
                   <span class="text-[10px] font-bold text-gray-600 dark:text-gray-300 leading-tight group-hover:text-nf-blue dark:group-hover:text-blue-400">
                      {{ app.name }}
                   </span>
                </NuxtLink>
             </div>

             <div v-if="filteredApps.length === 0" class="text-center py-6 text-xs text-gray-400">
                <Icon name="heroicons:magnifying-glass" class="mx-auto mb-1 opacity-50" size="20"/>
                Fitur tidak ditemukan.
             </div>

             <div class="mt-4 pt-3 border-t border-gray-100 dark:border-neutral-800 text-center">
                <NuxtLink :to="viewAllRoute" @click="showAppsModal = false" class="text-xs font-bold text-nf-blue dark:text-blue-400 hover:underline">
                   Lihat Semua Aplikasi &rarr;
                </NuxtLink>
             </div>
          </div>
        </Transition>
        
        <div v-if="showAppsModal" @click="showAppsModal = false" class="fixed inset-0 top-[60px] z-[90] bg-black/20 dark:bg-black/50 backdrop-blur-[1px] cursor-default"></div>
      </div>

      <button 
        @click="toggleTheme" 
        class="hover:text-nf-blue dark:hover:text-blue-400 transition-colors flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-800"
        :title="colorMode.value === 'dark' ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'"
      >
        <Icon :name="colorMode.value === 'dark' ? 'heroicons:moon' : 'heroicons:sun'" size="24" />
      </button>

      <slot name="actions">
        <div class="h-6 w-px bg-neutral-200 dark:bg-neutral-700 hidden sm:block"></div>

        <NuxtLink to="/notifikasi" class="hover:text-nf-blue dark:hover:text-blue-400 transition-colors flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-800">
          <Icon name="heroicons:bell" size="24" />
        </NuxtLink>

        <NuxtLink to="/profile" class="hover:text-nf-blue dark:hover:text-blue-400 transition-colors flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-100 dark:hover:bg-neutral-800">
          <Icon name="heroicons:user-circle" size="24" />
        </NuxtLink>
      </slot>
      
    </div>

  </header>
</template>

<style scoped>
/* Transisi Modal */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 2px;
}
</style>

<!-- cara penggunaan -->
<!-- <script setup lang="ts">
import { ref } from 'vue'

const isCollapsed = ref(false)

// Data Menu didefinisikan di sini (Parent)
const myTopMenu = [
  { name: 'Info', to: '/info' },
  { name: 'Bantuan', to: '/help' }
]
</script>

<template>
  <div class="flex h-screen bg-gray-50 dark:bg-black">
    
    <div class="flex-1 flex flex-col">
      
      <NFNavbar 
        :collapsed="isCollapsed"
        @toggle="isCollapsed = !isCollapsed"
        
        title="SikoCloud App"            
        icon="heroicons:cloud"           
        :menus="myTopMenu"              
      >
        
        <template #actions>
           <div class="h-6 w-px bg-gray-300 mx-2"></div>
           
           <button class="flex items-center gap-2 hover:text-nf-blue">
             <span class="text-sm font-bold">Admin</span>
             <NFAvatar name="Admin" size="sm" />
           </button>
        </template>

      </NFNavbar>

      <main class="p-4">
        <slot />
      </main>
    </div>

  </div>
</template> -->