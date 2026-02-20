<script setup lang="ts">
import { ref } from 'vue'

export interface AccordionItem {
  title: string
  content?: string
  icon?: string // Optional icon di kiri judul
  value?: string // Key unik (opsional)
}

interface Props {
  items: AccordionItem[]
  multiple?: boolean // Apakah bisa buka banyak sekaligus?
  defaultOpen?: number[] // Index mana yang terbuka default?
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  multiple: false,
  defaultOpen: () => []
})

// State untuk menyimpan index yang sedang terbuka
const activeIndices = ref<number[]>([...props.defaultOpen])

const isOpen = (index: number) => activeIndices.value.includes(index)

const toggle = (index: number) => {
  if (props.multiple) {
    // Logic Multiple: Kalau ada, hapus. Kalau gak ada, tambah.
    if (isOpen(index)) {
      activeIndices.value = activeIndices.value.filter(i => i !== index)
    } else {
      activeIndices.value.push(index)
    }
  } else {
    // Logic Single: Kalau diklik diri sendiri -> tutup. Kalau lain -> ganti.
    if (isOpen(index)) {
      activeIndices.value = []
    } else {
      activeIndices.value = [index]
    }
  }
}
</script>
<template>
  <div class="w-full border border-neutral-200 dark:border-neutral-800 rounded-sm bg-white dark:bg-neutral-900 overflow-hidden divide-y divide-neutral-100 dark:divide-neutral-800">
    
    <div 
      v-for="(item, index) in items" 
      :key="index" 
      class="group"
    >
      <button 
        @click="toggle(index)"
        type="button"
        class="flex items-center justify-between w-full p-4 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/50 focus:outline-none"
        :class="isOpen(index) ? 'bg-neutral-50 dark:bg-neutral-800/50' : ''"
      >
        <div class="flex items-center gap-3">
          <Icon 
            v-if="item.icon" 
            :name="item.icon" 
            size="20" 
            class="text-neutral-400 group-hover:text-nf-blue transition-colors"
            :class="isOpen(index) ? 'text-nf-blue' : ''"
          />
          
          <span 
            class="text-sm font-bold transition-colors"
            :class="isOpen(index) ? 'text-nf-blue' : 'text-nf-semiblack dark:text-neutral-200'"
          >
            {{ item.title }}
          </span>
        </div>

        <Icon 
          name="heroicons:chevron-down" 
          size="16" 
          class="text-neutral-400 transition-transform duration-300"
          :class="isOpen(index) ? 'rotate-180 text-nf-blue' : ''"
        />
      </button>

      <div 
        class="grid transition-[grid-template-rows] duration-300 ease-out"
        :style="{ gridTemplateRows: isOpen(index) ? '1fr' : '0fr' }"
      >
        <div class="overflow-hidden min-h-0"> <div 
            class="p-4 pt-0 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-transparent"
            :class="isOpen(index) ? 'pt-2' : 'invisible opacity-0'" 
          >
            <slot :name="`content-${index}`" :item="item">
              {{ item.content }}
            </slot>
            
          </div>
        </div>
      </div>
    </div>

  </div>
</template>



<!-- cara pemakaian simple -->

<!-- <script setup lang="ts">
const faqs = [
  { 
    title: 'Bagaimana cara reset password?', 
    content: 'Anda bisa klik tombol "Lupa Password" di halaman login, lalu masukkan email kantor Anda.' 
  },
  { 
    title: 'Berapa jatah cuti tahunan?', 
    content: 'Setiap karyawan mendapatkan jatah cuti 12 hari per tahun setelah masa percobaan 3 bulan.' 
  },
  { 
    title: 'Cara klaim reimbursement?', 
    content: 'Upload foto struk di menu "Keuangan", lalu tunggu approval dari Manager.' 
  }
]
</script>

<template>
  <div class="max-w-2xl mx-auto py-10">
    <h2 class="text-2xl font-bold mb-6">Pertanyaan Umum (FAQ)</h2>
    
    <NFAccordion :items="faqs" />
  </div>
</template> -->


<!-- pemakaian bertingkat -->
<!-- <script setup lang="ts">
const settingsSections = [
  { title: 'Informasi Dasar', icon: 'heroicons:user' },
  { title: 'Keamanan Akun', icon: 'heroicons:shield-check' },
  { title: 'Notifikasi', icon: 'heroicons:bell' }
]
</script>

<template>
  <div class="max-w-3xl mx-auto py-10">
    <h2 class="text-2xl font-bold mb-6">Pengaturan Akun</h2>

    <NFAccordion :items="settingsSections" :multiple="true" :default-open="[0]">
      
      <template #content-0>
        <div class="space-y-4 pt-2">
          <NFInput label="Nama Depan" placeholder="Intan" />
          <NFInput label="Nama Belakang" placeholder="Chandra" />
        </div>
      </template>

      <template #content-1>
        <div class="space-y-4 pt-2">
          <NFInput type="password" label="Password Lama" />
          <NFInput type="password" label="Password Baru" />
          <NFButton size="sm">Update Password</NFButton>
        </div>
      </template>

      <template #content-2>
        <div class="pt-2">
          <NFToggle label="Terima Email Newsletter" />
          <div class="mt-4">
             <NFToggle label="Notifikasi Login Baru" :model-value="true" />
          </div>
        </div>
      </template>

    </NFAccordion>
  </div>
</template> -->