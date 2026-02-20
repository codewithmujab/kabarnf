<script setup lang="ts">
import { computed } from 'vue'

// Tipe Data Option
type TabValue = string | number
interface TabObj {
  label: string
  value: TabValue
  icon?: string // Opsional: Bisa pakai Icon
  count?: number // Opsional: Badge angka (misal: "Pesan (5)")
}
type TabItem = string | TabObj

interface Props {
  modelValue: TabValue
  options: TabItem[]
  block?: boolean // Jika true, tab akan memenuhi lebar (justify-between)
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  options: () => [],
  block: false
})

const emit = defineEmits(['update:modelValue'])

// Normalisasi Options (String -> Object)
const normalizedTabs = computed(() => {
  return props.options.map(opt => {
    if (typeof opt === 'object' && opt !== null) {
      return opt as TabObj
    }
    return { label: opt, value: opt } as TabObj
  })
})

const selectTab = (val: TabValue) => {
  emit('update:modelValue', val)
}
</script>

<template>
  <div class="w-full">
    <div class="border-b border-gray-200 dark:border-gray-800">
      <nav 
        class="-mb-px flex space-x-6 overflow-x-auto custom-scrollbar" 
        :class="block ? 'justify-between' : ''"
        aria-label="Tabs"
      >
        
        <button
          v-for="tab in normalizedTabs"
          :key="String(tab.value)"
          @click="selectTab(tab.value)"
          type="button"
          class="group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-all outline-none focus:text-nf-blue"
          :class="[
            modelValue === tab.value
              ? 'border-nf-blue text-nf-blue'
              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
          ]"
        >
          <Icon 
            v-if="tab.icon" 
            :name="tab.icon" 
            size="18" 
            class="mr-2"
            :class="modelValue === tab.value ? 'text-nf-blue' : 'text-gray-400 group-hover:text-gray-500'"
          />
          
          <span>{{ tab.label }}</span>

          <span 
            v-if="tab.count" 
            class="ml-2 py-0.5 px-2 rounded-full text-xs font-bold"
            :class="modelValue === tab.value ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-900'"
          >
            {{ tab.count }}
          </span>
        </button>

      </nav>
    </div>
  </div>
</template>

<style scoped>
/* Sembunyikan Scrollbar tapi tetap bisa discroll */
.custom-scrollbar::-webkit-scrollbar {
  height: 0px;
  background: transparent; 
}
</style>


<!-- cara penggunaan -->
 <!-- <script setup lang="ts">
const activeTab = ref('Profile')
const tabs = ['Profile', 'Keamanan', 'Notifikasi']
</script>

<template>
  <div class="p-6">
    <NFTabs 
      v-model="activeTab" 
      :options="tabs" 
      class="mb-6"
    />

    <div v-if="activeTab === 'Profile'">
       <h2 class="text-xl font-bold">Edit Profil</h2>
       <p>Form ganti nama, bio, dll disini...</p>
    </div>

    <div v-if="activeTab === 'Keamanan'">
       <h2 class="text-xl font-bold">Ganti Password</h2>
       <p>Form password lama & baru disini...</p>
    </div>

    <div v-if="activeTab === 'Notifikasi'">
       <h2 class="text-xl font-bold">Pengaturan Email</h2>
       <p>Toggle notifikasi disini...</p>
    </div>
  </div>
</template> -->




<!-- lebih kompleks -->
 <!-- <script setup lang="ts">
const currentView = ref('inbox')

// Opsi Tab dengan Icon & Counter
const menuTabs = [
  { label: 'Kotak Masuk', value: 'inbox', icon: 'heroicons:inbox', count: 5 },
  { label: 'Terkirim', value: 'sent', icon: 'heroicons:paper-airplane' },
  { label: 'Sampah', value: 'trash', icon: 'heroicons:trash', count: 12 }
]
</script>

<template>
  <NFCard padding="p-0"> <div class="px-6">
      <NFTabs v-model="currentView" :options="menuTabs" />
    </div>

    <div class="p-6 bg-gray-50 min-h-[200px]">
      <div v-if="currentView === 'inbox'">
        Isi Email Masuk...
      </div>
      <div v-else-if="currentView === 'sent'">
        Email Terkirim...
      </div>
      <div v-else>
        Tong Sampah...
      </div>
    </div>

  </NFCard>
</template> -->