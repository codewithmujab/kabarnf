<script setup lang="ts">
import { ref, computed } from 'vue'

// Definisi Tipe Data Menu
export interface SidebarItem {
  name: string
  to: string
  icon: string
}

export interface SidebarGroup {
  title?: string // Judul Group (Misal: "AKUN", "SETTING") - Opsional
  items: SidebarItem[]
}

interface Props {
  collapsed: boolean
  // PROPS BARU: Menerima array grup menu
  menuGroups?: SidebarGroup[] 
  logoutLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  menuGroups: () => [],
  logoutLabel: 'Keluar'
})

const emit = defineEmits(['logout'])

// State Hover
const isHovered = ref(false)

// Logic Expand
const isExpanded = computed(() => {
  return !props.collapsed || isHovered.value
})
</script>

<template>
  <!-- border-r border-nf-blue dark:border-neutral-800  -->
  <aside 
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    class="flex flex-col border-r border-nf-blue dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-all duration-300 ease-in-out overflow-hidden z-30 shadow-xl md:shadow-none h-full"
    :class="isExpanded ? 'w-64 absolute md:relative' : 'w-20 hidden md:flex'"
  >
    
    <div class="flex-1 overflow-y-auto py-6 custom-scrollbar">
      
      <div v-for="(group, gIndex) in menuGroups" :key="gIndex" class="mb-6">
        
        <div 
          v-if="group.title"
          class="px-4 mb-2 text-xs font-bold text-nf-softblack uppercase tracking-wider dark:text-neutral-500 transition-opacity duration-200 whitespace-nowrap"
          :class="!isExpanded ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'"
        >
          {{ group.title }}
        </div>
        
        <ul class="space-y-1">
          <li v-for="(item, i) in group.items" :key="i">
            <NuxtLink 
              :to="item.to"
              class="flex items-center gap-3 py-3 text-sm font-medium transition-all border-l-4 border-transparent text-nf-semiblack hover:bg-nf-semiwhite hover:text-nf-semiblack dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white group relative"
              :class="!isExpanded ? 'justify-center px-0' : 'px-4'"
              active-class="!bg-nf-semiwhite !text-nf-blue !border-nf-blue dark:!bg-neutral-800 dark:!text-blue-400 dark:!border-blue-500"
            >
              <Icon :name="item.icon" size="20" class="flex-shrink-0" />
              
              <span 
                class="whitespace-nowrap transition-all duration-300 overflow-hidden"
                :class="!isExpanded ? 'w-0 opacity-0' : 'w-auto opacity-100'"
              >
                {{ item.name }}
              </span>
            </NuxtLink>
          </li>
        </ul>

      </div>

    </div>

    <div class="flex-none p-4 bg-white dark:bg-neutral-900 z-10 transition-all">
       <button 
         @click="$emit('logout')"
         class="w-full flex items-center text-red-500 gap-2 bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-900 py-2 rounded-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm font-medium overflow-hidden whitespace-nowrap"
         :class="!isExpanded ? 'justify-center px-0' : 'justify-center px-4'"
         :title="!isExpanded ? logoutLabel : ''"
       >
         <span v-if="isExpanded">{{ logoutLabel }}</span>
         <Icon name="heroicons:arrow-right-on-rectangle" size="18" />
       </button>
    </div>

  </aside>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #e2e8f0; border-radius: 4px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #334155; }
</style>


<!-- cara penggunaan -->
<!-- <script setup lang="ts">
import { ref } from 'vue'

const isCollapsed = ref(false)

// --- DEFINISI MENU DI SINI (PARENT) ---
const appMenu = [
  // GROUP 1: UTAMA
  {
    title: 'AKUN',
    items: [
      { name: 'Dashboard', icon: 'heroicons:home', to: '/' },
      { name: 'Program Bimbel', icon: 'heroicons:academic-cap', to: '/paket' },
      { name: 'Data Siswa', icon: 'heroicons:user-group', to: '/induk' },
      { name: 'Chat Pegawai', icon: 'heroicons:chat-bubble-left-right', to: '/chat' },
    ]
  },
  // GROUP 2: LAPORAN
  {
    title: 'LAPORAN',
    items: [
       { name: 'Tagihan Kerjasama', icon: 'heroicons:banknotes', to: '/tagihan' },
       { name: 'Laporan Evaluasi', icon: 'heroicons:chart-bar', to: '/laporan' },
    ]
  },
  // GROUP 3: LAINNYA
  {
    title: 'TENTANG',
    items: [
      { name: 'Syarat & Ketentuan', icon: 'heroicons:document-text', to: '/terms' }
    ]
  }
]

const handleLogout = () => {
  // Logic logout...
  alert('Logout Clicked')
}
</script>

<template>
  <div class="h-screen flex flex-col">
    <NFNavbar ... />

    <div class="flex-1 flex overflow-hidden relative">
      
      <NFSidebar 
        :collapsed="isCollapsed" 
        :menu-groups="appMenu"
        logout-label="Keluar Aplikasi"
        @logout="handleLogout"
      />

      <main class="flex-1 overflow-y-auto bg-gray-50 p-4">
        <slot />
      </main>

    </div>
  </div>
</template> -->