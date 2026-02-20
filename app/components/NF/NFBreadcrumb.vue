<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string      // Link tujuan (kalau kosong = teks biasa)
  icon?: string    // Icon opsional
}

interface Props {
  items: BreadcrumbItem[]
  separatorIcon?: string // Icon pemisah (bisa diganti slash/panah)
}

withDefaults(defineProps<Props>(), {
  items: () => [],
  separatorIcon: 'heroicons:chevron-right'
})
</script>

<template>
  <nav class="flex" aria-label="Breadcrumb">
    <ol class="inline-flex items-center space-x-1 md:space-x-2">
      
      <li v-for="(item, index) in items" :key="index" class="inline-flex items-center">
        
        <NuxtLink 
          v-if="index < items.length - 1 && item.to" 
          :to="item.to"
          class="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-nf-blue dark:text-neutral-400 dark:hover:text-white transition-colors"
        >
          <Icon v-if="item.icon" :name="item.icon" class="w-4 h-4 mr-2" />
          {{ item.label }}
        </NuxtLink>

        <span 
          v-else 
          class="inline-flex items-center text-sm font-bold text-nf-semiblack dark:text-white"
          aria-current="page"
        >
          <Icon v-if="item.icon" :name="item.icon" class="w-4 h-4 mr-2" />
          {{ item.label }}
        </span>

        <Icon 
          v-if="index < items.length - 1" 
          :name="separatorIcon" 
          class="w-4 h-4 text-neutral-400 mx-1" 
        />

      </li>

    </ol>
  </nav>
</template>


<!-- cara pemakaian -->
<!-- <script setup lang="ts">
// Definisikan Jalur Navigasi
const crumbs = [
  { label: 'Dashboard', to: '/', icon: 'heroicons:home' },
  { label: 'Keuangan', to: '/finance' },
  { label: 'Payroll', to: '/finance/payroll' },
  { label: 'Detail Slip Gaji' } // Item terakhir gak perlu 'to'
]
</script>

<template>
  <div class="p-8 space-y-4">
    
    <NFBreadcrumb :items="crumbs" />

    <NFPageHeader 
      title="Detail Slip Gaji" 
      subtitle="Periode Januari 2026 - Intan Chandra" 
    />

    <NFCard>
       ...
    </NFCard>

  </div>
</template> -->



<!-- mengganti panah icon -->
 <!-- <NFBreadcrumb 
  :items="crumbs" 
  separator-icon="heroicons:slash" 
/> -->