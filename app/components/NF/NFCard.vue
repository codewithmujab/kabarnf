<script setup lang="ts">
interface Props {
  title?: string         // Opsional: Kalau diisi, otomatis muncul Header
  subtitle?: string      // Opsional: Penjelasan kecil di bawah judul
  padding?: string       // Default padding untuk konten
  noHeaderBorder?: boolean
}

// Default props
withDefaults(defineProps<Props>(), {
  padding: 'p-6',
  noHeaderBorder: false
})
</script>

<template>
  <div class="bg-white dark:bg-neutral-900 border border-nf-semiwhite dark:border-neutral-800 rounded-lg shadow-sm h-full flex flex-col overflow-hidden">
    
    <div 
      v-if="title || $slots.header || $slots.action" 
      class="flex items-center justify-between px-6 py-4 bg-white dark:bg-neutral-900 shrink-0"
      :class="{ 'border-b border-nf-semiwhite dark:border-neutral-800': !noHeaderBorder }"
    >
      <div>
        <slot name="header">
          <h3 v-if="title" class="font-bold text-lg text-nf-semiblack dark:text-white">
            {{ title }}
          </h3>
          <p v-if="subtitle" class="text-xs text-gray-500 mt-1">
            {{ subtitle }}
          </p>
        </slot>
      </div>

      <div v-if="$slots.action" class="flex items-center gap-2">
        <slot name="action" />
      </div>
    </div>

    <div class="flex-1 min-h-0" :class="padding">
      <slot />
    </div>

    <div v-if="$slots.footer" class="px-6 py-3 border-t border-nf-semiwhite dark:border-neutral-800 bg-gray-50 dark:bg-neutral-800/50 shrink-0">
      <slot name="footer" />
    </div>

  </div>
</template>

<!-- cara penggunaan -->

<!-- tanpa header -->
 <!-- <NFCard class="flex items-center">
   </NFCard> -->



<!-- contoh lain -->
<!-- <NFCard 
  title="Jadwal Kelas Hari Ini" 
  padding="p-0"
>
  <template #action>
    <NuxtLink to="/jadwal" class="text-sm text-blue-600 hover:underline">Lihat Semua</NuxtLink>
  </template>

  <div class="max-h-[320px] overflow-y-auto custom-scrollbar divide-y divide-gray-100 dark:divide-neutral-800">
    <div v-for="(cls, i) in upcomingClasses" :key="i" class="p-4 hover:bg-gray-50 ...">
       </div>
  </div>
</NFCard> -->


<!-- contoh timeline -->
 <!-- <NFCard title="Aktivitas Terbaru">
  
  <template #action>
    <button class="text-gray-400 hover:text-blue-500"><Icon name="heroicons:ellipsis-horizontal" /></button>
  </template>

  <div class="space-y-6">
     </div>

  <template #footer>
    <button class="text-xs font-bold text-gray-500">Lihat Semua Log</button>
  </template>

</NFCard> -->