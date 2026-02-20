<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: number // Halaman saat ini (v-model)
  totalPages: number // Total halaman
  siblingCount?: number // Jumlah angka di kiri-kanan halaman aktif
}

const props = withDefaults(defineProps<Props>(), {
  siblingCount: 1
})

const emit = defineEmits(['update:modelValue'])

// --- LOGIC GENERATE ANGKA HALAMAN ---
const visiblePages = computed(() => {
  const total = props.totalPages
  const current = props.modelValue
  const delta = props.siblingCount
  
  // Jika halaman sedikit (< 7), tampilkan semua (1 2 3 4 5)
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const range = []
  const rangeWithDots = []
  let l

  // Algoritma untuk menentukan range (misal: 1 ... 4 5 6 ... 10)
  range.push(1)
  for (let i = current - delta; i <= current + delta; i++) {
    if (i > 1 && i < total) {
      range.push(i)
    }
  }
  range.push(total)

  // Tambahkan '...' di sela-sela
  for (let i of range) {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1)
      } else if (i - l !== 1) {
        rangeWithDots.push('...')
      }
    }
    rangeWithDots.push(i)
    l = i
  }

  return rangeWithDots
})

// --- ACTIONS ---
const setPage = (p: number | string) => {
  if (p === '...') return
  if (typeof p === 'number') {
    emit('update:modelValue', p)
  }
}

const prev = () => {
  if (props.modelValue > 1) emit('update:modelValue', props.modelValue - 1)
}

const next = () => {
  if (props.modelValue < props.totalPages) emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div v-if="totalPages > 1" class="flex items-center gap-1">
    
    <button 
      @click="prev"
      :disabled="modelValue === 1"
      class="p-2 rounded-sm border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <Icon name="heroicons:chevron-left" size="16" />
    </button>

    <button 
      v-for="(page, index) in visiblePages" 
      :key="index"
      @click="setPage(page)"
      :disabled="page === '...'"
      class="min-w-[32px] h-8 px-2 text-sm font-medium rounded-sm border transition-colors flex items-center justify-center"
      :class="[
        page === modelValue 
          ? 'bg-nf-blue border-nf-blue text-white z-10' 
          : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800',
        page === '...' ? 'border-none cursor-default hover:bg-transparent' : ''
      ]"
    >
      {{ page }}
    </button>

    <button 
      @click="next"
      :disabled="modelValue === totalPages"
      class="p-2 rounded-sm border border-neutral-200 dark:border-neutral-700 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <Icon name="heroicons:chevron-right" size="16" />
    </button>

  </div>
</template>


<!-- cara pakai -->
 <!-- <script setup lang="ts">
// State Pagination
const page = ref(1)
const totalPages = ref(20) // Misal total data 200, per page 10 = 20 halaman

// Simulasi Fetch Data saat halaman berubah
watch(page, (newPage) => {
  console.log(`Fetching data for page ${newPage}...`)
  // Panggil API: /api/users?page=newPage
})
</script>

<template>
  <div class="space-y-4">
    <NFDataTable :data="currentData" :columns="columns" />

    <div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-neutral-100">
      
      <span class="text-sm text-neutral-500">
        Menampilkan halaman <span class="font-bold text-nf-semiblack">{{ page }}</span> dari {{ totalPages }}
      </span>

      <NFPagination 
        v-model="page" 
        :total-pages="totalPages" 
      />
      
    </div>
  </div>
</template> -->


<!-- atau menggunakan ini -->
 <!-- <template>
  <div>
    <div class="grid grid-cols-4 gap-4 mb-8">
       </div>

    <div class="flex justify-center">
      <NFPagination v-model="currentPage" :total-pages="50" :sibling-count="2" />
    </div>
  </div>
</template> -->