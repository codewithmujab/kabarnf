<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  icon: string
  iconColor?: string // Class text-color (misal 'text-blue-500')
}

defineProps<Props>()
</script>

<template>
  <div class="p-6 flex items-start justify-between bg-white dark:bg-neutral-900 border border-nf-semiwhite dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors h-full">
    <div>
      <p class="text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wide mb-1">
        {{ title }}
      </p>
      <p class="text-2xl font-bold text-nf-semiblack dark:text-white">
        {{ value }}
      </p>
    </div>
    <div class="p-2 bg-nf-semiwhite dark:bg-neutral-800 rounded-sm">
      <Icon :name="icon" size="24" :class="iconColor || 'text-nf-semiblack'" />
    </div>
  </div>
</template>


<!-- pemakaian -->

<!-- data -->
 <!-- const stats = [
  { title: 'Total Siswa', value: '1,240', icon: 'heroicons:users', iconColor: 'text-blue-600' },
  { title: 'Hadir Hari Ini', value: '1,180', icon: 'heroicons:user-group', iconColor: 'text-green-600' },
  { title: 'Izin / Sakit', value: '45', icon: 'heroicons:document-text', iconColor: 'text-yellow-600' },
  { title: 'Tanpa Keterangan', value: '15', icon: 'heroicons:exclamation-circle', iconColor: 'text-red-600' },
] -->

<!-- ui -->
  <!-- <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <NFMetricCard 
        v-for="(stat, i) in stats" 
        :key="i"
        v-bind="stat"
      />
    </div> -->