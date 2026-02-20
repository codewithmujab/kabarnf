<script setup lang="ts">
interface TimelineItem {
  title: string
  time: string
  color?: string // Kelas warna background (bg-blue-500)
}

defineProps<{
  items: TimelineItem[]
}>()
</script>

<template>
  <ul class="space-y-6">
    <li 
      v-for="(item, idx) in items" 
      :key="idx" 
      class="relative pl-6 border-l-2 border-nf-semiwhite dark:border-gray-700"
    >
      <div 
        class="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-gray-900"
        :class="item.color || 'bg-gray-300'"
      ></div>
      
      <p class="text-sm font-medium text-nf-semiblack dark:text-white leading-tight">
        {{ item.title }}
      </p>
      <p class="text-xs text-gray-400 mt-1">
        {{ item.time }}
      </p>
    </li>
  </ul>
</template>


<!-- cara pemakaian -->
  <!-- data -->
  <!-- // Data Timeline
const activities = [
  { title: 'Input Nilai Tryout XII IPA 1 Selesai', time: '20 Menit yang lalu • Oleh Admin', color: 'bg-blue-500' },
  { title: 'Pembayaran SPP 5 Siswa Diterima', time: '1 Jam yang lalu • Bag. Keuangan', color: 'bg-green-500' },
  { title: 'Update Data Siswa Baru (Batch 2)', time: 'Kemarin • Oleh Resepsionis', color: 'bg-gray-300' },
] -->


 <!-- <div class="space-y-4">
        <h2 class="text-lg font-bold text-nf-semiblack dark:text-white">Aktivitas Terbaru</h2>
        
      
          <NFTimeline :items="activities" />
        
      </div> -->