<script setup lang="ts">
import { ref, computed } from 'vue'

// Definisi Struktur Kolom
export interface NFColumn {
  key: string           // Key di object data (misal: 'amount')
  label: string         // Judul Header (misal: 'Total Tagihan')
  align?: 'left' | 'center' | 'right' // Alignment
  width?: string        // CSS Width (opsional)
}

interface Props {
  columns: NFColumn[]
  data: any[]
  searchPlaceholder?: string
  pageSize?: number
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  searchPlaceholder: 'Cari data...',
  pageSize: 5,
  loading: false
})

// --- STATE ---
const searchQuery = ref('')
const currentPage = ref(1)

// --- LOGIC: SEARCHING ---
const filteredData = computed(() => {
  if (!searchQuery.value) return props.data

  const query = searchQuery.value.toLowerCase()
  return props.data.filter(item => {
    return Object.values(item).some(val => 
      String(val).toLowerCase().includes(query)
    )
  })
})

// --- LOGIC: PAGINATION ---
const totalPages = computed(() => Math.ceil(filteredData.value.length / props.pageSize))

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * props.pageSize
  const end = start + props.pageSize
  return filteredData.value.slice(start, end)
})

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}

// Reset halaman jika search berubah
watch(searchQuery, () => {
  currentPage.value = 1
})
</script>

<template>
  <div class="bg-white dark:bg-neutral-900 border border-nf-semiwhite dark:border-neutral-800 rounded-sm shadow-sm">
    
    <div class="flex flex-col md:flex-row md:items-end justify-between border-b border-nf-semiwhite dark:border-neutral-800 gap-4 md:gap-0">
      
      <div class="flex overflow-x-auto">
        <slot name="tabs" />
      </div>

      <div class="p-4 w-full md:w-auto">
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="heroicons:magnifying-glass" size="18" class="text-neutral-400" />
          </span>
          <input 
            v-model="searchQuery"
            type="text" 
            :placeholder="searchPlaceholder"
            class="block w-full md:w-64 pl-9 pr-3 py-1.5 text-sm border border-neutral-300 dark:border-neutral-700 rounded-sm bg-white dark:bg-neutral-800 text-nf-semiblack dark:text-white placeholder-neutral-400 focus:outline-none focus:border-nf-blue focus:ring-1 focus:ring-nf-blue transition duration-150 ease-in-out"
          >
        </div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-nf-semiwhite dark:divide-neutral-800">
        
        <thead class="bg-neutral-50 dark:bg-neutral-800/50">
          <tr>
            <th 
              v-for="col in columns" 
              :key="col.key"
              scope="col" 
              class="px-6 py-4 text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wider whitespace-nowrap"
              :class="{
                'text-left': !col.align || col.align === 'left',
                'text-center': col.align === 'center',
                'text-right': col.align === 'right',
              }"
              :style="{ width: col.width }"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>

        <tbody class="bg-white dark:bg-neutral-900 divide-y divide-nf-semiwhite dark:divide-neutral-800">
          
          <tr v-if="loading">
            <td :colspan="columns.length" class="px-6 py-10 text-center text-neutral-400">
              <Icon name="heroicons:arrow-path" class="animate-spin mx-auto mb-2" size="24" />
              Loading data...
            </td>
          </tr>

          <tr v-else-if="paginatedData.length === 0">
            <td :colspan="columns.length" class="px-6 py-10 text-center text-neutral-400 text-sm italic">
               <div class="flex flex-col items-center">
                 <Icon name="heroicons:inbox" size="32" class="mb-2 opacity-50" />
                 Tidak ada data ditemukan
               </div>
            </td>
          </tr>

          <tr 
            v-else
            v-for="(row, rowIndex) in paginatedData" 
            :key="rowIndex" 
            class="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
          >
            <td 
              v-for="col in columns" 
              :key="col.key"
              class="px-6 py-4 whitespace-nowrap text-sm"
              :class="{
                'text-left': !col.align || col.align === 'left',
                'text-center': col.align === 'center',
                'text-right': col.align === 'right',
              }"
            >
              <slot :name="`cell-${col.key}`" :row="row" :index="rowIndex">
                <span class="text-neutral-600 dark:text-neutral-300">{{ row[col.key] }}</span>
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="px-6 py-4 border-t border-nf-semiwhite dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <span class="text-sm text-neutral-500 dark:text-neutral-400">
        Menampilkan 
        <span class="font-bold text-nf-semiblack dark:text-white">{{ paginatedData.length }}</span> 
        dari 
        <span class="font-bold text-nf-semiblack dark:text-white">{{ filteredData.length }}</span> 
        data
      </span>

      <div class="flex gap-2">
        <button 
          @click="prevPage"
          :disabled="currentPage === 1"
          class="px-3 py-1 border border-nf-semiwhite dark:border-neutral-700 rounded-sm text-sm text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Prev
        </button>
        <button 
          @click="nextPage"
          :disabled="currentPage === totalPages"
          class="px-3 py-1 border border-nf-semiwhite dark:border-neutral-700 rounded-sm text-sm text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>

  </div>
</template>

<!-- cara penggunaan simple -->
<!-- <script setup lang="ts">
// 1. Definisi Kolom (Cukup Key & Label saja)
const columns = [
  { key: 'nik', label: 'NIK' },
  { key: 'name', label: 'Nama Lengkap' },
  // Tambahkan 'as const' di properti align
  { key: 'phone', label: 'No. HP', align: 'right' as const } 
]

// 2. Data (Array Object Biasa)
const employees = ref([
  { nik: 'EMP001', name: 'Intan Chandra', role: 'Senior Dev', email: 'intan@siko.id', phone: '08123456789' },
  { nik: 'EMP002', name: 'Budi Santoso', role: 'Manager', email: 'budi@siko.id', phone: '08129876543' },
  { nik: 'EMP003', name: 'Siti Aminah', role: 'HR Staff', email: 'siti@siko.id', phone: '08121112223' },
  { nik: 'EMP004', name: 'Joko Anwar', role: 'Marketing', email: 'joko@siko.id', phone: '08125556667' },
])
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">Data Karyawan</h1>

    <NFDataTable 
      :columns="columns" 
      :data="employees" 
      search-placeholder="Cari karyawan..."
    />

  </div>
</template> -->




<!-- cara penggunaan kompleks -->
 <!-- <script setup lang="ts">
import NFDataTable, { type NFColumn } from '~/components/NF/NFDataTable.vue'



// 1. Definisi Kolom
const columns: NFColumn[] = [
  { key: 'invoice', label: 'No. Invoice & Mitra', align: 'left' },
  { key: 'date', label: 'Tanggal & Jatuh Tempo', align: 'left' },
  { key: 'amount', label: 'Total Tagihan', align: 'left' },
  { key: 'status', label: 'Status', align: 'left' },
  { key: 'actions', label: 'Aksi', align: 'right' },
]

// 2. Data Dummy (Bisa dari API)
const invoices = ref([
  { 
    id: 'INV/2026/001', 
    partner: 'SMK Telkom Malang', 
    items: '3 Layanan Cloud', 
    date: '12 Jan 2026', 
    dueDate: '20 Jan 2026', 
    amount: 'Rp 15.000.000', 
    status: 'Lunas' 
  },
  { 
    id: 'INV/2026/002', 
    partner: 'SMK 1 Jakarta', 
    items: 'Setup Server', 
    date: '15 Jan 2026', 
    dueDate: '25 Jan 2026', 
    amount: 'Rp 8.500.000', 
    status: 'Jatuh Tempo' 
  },
   { 
    id: 'INV/2026/003', 
    partner: 'SMA 3 Bandung', 
    items: 'Maintenance', 
    date: '18 Jan 2026', 
    dueDate: '28 Jan 2026', 
    amount: 'Rp 2.500.000', 
    status: 'Menunggu' 
  }
])

const activeTab = ref('Semua')
const tabs = ['Semua', 'Menunggu', 'Lunas', 'Jatuh Tempo']

// Filter Data berdasarkan Tab (Opsional Logic)
const filteredInvoices = computed(() => {
  if (activeTab.value === 'Semua') return invoices.value
  return invoices.value.filter(i => i.status.includes(activeTab.value))
})

// Helper untuk warna badge
const getStatusColor = (status: string) => {
  if (status === 'Lunas') return 'green'
  if (status === 'Jatuh Tempo') return 'red'
  return 'yellow'
}
</script>

<template>
  <div class="space-y-8">
    
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-nf-semiblack dark:text-white">Tagihan Kerjasama</h1>
        <p class="text-sm text-gray-500">Kelola invoice dan pembayaran mitra sekolah</p>
      </div>
      <NFButton icon="heroicons:plus">Buat Tagihan Baru</NFButton>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <NFStatCard title="Total Tagihan" value="Rp 142.5Jt" />
      <NFStatCard title="Sudah Dibayar" value="Rp 77.5Jt">
        <template #visual><Icon name="heroicons:check-circle" class="text-green-500" /></template>
      </NFStatCard>
      </div>

    <NFDataTable
      :columns="columns" 
      :data="filteredInvoices" 
      search-placeholder="Cari No. Invoice / Mitra..."
    >
      
      <template #tabs>
        <button 
          v-for="tab in tabs" 
          :key="tab"
          @click="activeTab = tab"
          class="px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap"
          :class="activeTab === tab ? 'border-nf-blue text-nf-blue' : 'border-transparent text-gray-500 hover:text-nf-semiblack'"
        >
          {{ tab }}
        </button>
      </template>

      <template #cell-invoice="{ row }">
        <div class="flex items-start gap-3">
          <div class="mt-0.5 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-sm text-gray-500">
            <Icon name="heroicons:document-text" size="20" />
          </div>
          <div>
            <div class="text-sm font-bold text-nf-semiblack dark:text-white">{{ row.partner }}</div>
            <div class="text-xs text-nf-blue font-medium mt-0.5">{{ row.id }}</div>
            <div class="text-xs text-gray-400 mt-0.5">{{ row.items }}</div>
          </div>
        </div>
      </template>

      <template #cell-date="{ row }">
        <div class="flex flex-col gap-1 text-xs">
          <span class="text-gray-600 dark:text-gray-300">
            <span class="text-gray-400 w-10 inline-block">Terbit:</span> {{ row.date }}
          </span>
          <span :class="row.status === 'Jatuh Tempo' ? 'text-red-500 font-bold' : 'text-gray-600 dark:text-gray-300'">
            <span class="text-gray-400 w-10 inline-block">Tempo:</span> {{ row.dueDate }}
          </span>
        </div>
      </template>

      <template #cell-amount="{ row }">
        <span class="font-bold text-nf-semiblack dark:text-white">{{ row.amount }}</span>
      </template>

      <template #cell-status="{ row }">
        <NFBadge :color="getStatusColor(row.status)" :dot="true">
          {{ row.status }}
        </NFBadge>
      </template>

      <template #cell-actions>
        <div class="flex items-center justify-end gap-2">
          <button class="text-gray-400 hover:text-nf-blue p-1" title="Download">
            <Icon name="heroicons:arrow-down-tray" size="18" />
          </button>
          <button class="text-gray-400 hover:text-nf-blue p-1" title="Reminder">
            <Icon name="heroicons:paper-airplane" size="18" />
          </button>
          <button class="text-gray-400 hover:text-nf-blue p-1">
            <Icon name="heroicons:ellipsis-vertical" size="18" />
          </button>
        </div>
      </template>

    </NFDataTable>

  </div>
</template> -->