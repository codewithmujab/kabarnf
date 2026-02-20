<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  percent: number          // 0 - 100
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'neutral'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showLabel?: boolean      // Tampilkan teks "%" di kanan atas?
  labelInside?: boolean    // Tampilkan teks "%" di DALAM bar? (Hanya work di size lg/xl)
  striped?: boolean        // Efek garis-garis gerak?
  animate?: boolean        // Efek loading gerak?
}

const props = withDefaults(defineProps<Props>(), {
  percent: 0,
  color: 'blue',
  size: 'md',
  showLabel: false,
  labelInside: false,
  striped: false,
  animate: false
})

// --- STYLE LOGIC ---

const heightClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'h-1.5 text-[0px]' // text-0 biar label inside gak nongol
    case 'md': return 'h-2.5 text-[0px]'
    case 'lg': return 'h-4 text-xs'
    case 'xl': return 'h-6 text-sm'
    default: return 'h-2.5'
  }
})

const colorClass = computed(() => {
  switch (props.color) {
    case 'blue': return 'bg-nf-blue'
    case 'green': return 'bg-green-500'
    case 'red': return 'bg-red-500'
    case 'yellow': return 'bg-yellow-400'
    case 'neutral': return 'bg-neutral-500'
    default: return 'bg-nf-blue'
  }
})

// Mencegah value > 100 atau < 0
const normalizedPercent = computed(() => {
  return Math.min(100, Math.max(0, props.percent))
})
</script>

<template>
  <div class="w-full">
    
    <div v-if="showLabel && !labelInside" class="flex justify-between mb-1">
      <span class="text-xs font-medium text-nf-semiblack dark:text-white">Progress</span>
      <span class="text-xs font-bold text-nf-semiblack dark:text-white">{{ normalizedPercent }}%</span>
    </div>

    <div class="w-full bg-neutral-200 rounded-full dark:bg-neutral-700 overflow-hidden" :class="heightClass">
      
      <div 
        class="flex items-center justify-center rounded-full transition-all duration-500 ease-out text-white font-bold leading-none"
        :class="[
          colorClass, 
          heightClass,
          { 'progress-striped': striped, 'progress-animate': animate }
        ]"
        :style="{ width: `${normalizedPercent}%` }"
      >
        <span v-if="labelInside && normalizedPercent > 10">
          {{ normalizedPercent }}%
        </span>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* LOGIC CSS UNTUK EFEK STRIPED */
.progress-striped {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.15) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0.15) 75%,
    transparent 75%,
    transparent
  );
  background-size: 1rem 1rem;
}

.progress-animate {
  animation: progress-bar-stripes 1s linear infinite;
}

@keyframes progress-bar-stripes {
  from { background-position: 1rem 0; }
  to { background-position: 0 0; }
}
</style>



<!-- cara penggunaan upload file -->
 <!-- <script setup lang="ts">
const uploadProgress = ref(45)

// Simulasi upload jalan
onMounted(() => {
  setInterval(() => {
    if (uploadProgress.value < 100) uploadProgress.value += 5
  }, 500)
})
</script>

<template>
  <div class="max-w-md p-6 bg-white border rounded-sm">
    <h3 class="text-sm font-bold mb-3">Mengupload Dokumen...</h3>
    
    <NFProgress 
      :percent="uploadProgress" 
      color="blue" 
      size="md" 
      :show-label="true"
      :striped="true"
      :animate="uploadProgress < 100"
    />
    
    <p v-if="uploadProgress === 100" class="text-xs text-green-600 mt-2 font-bold">
      Upload Selesai!
    </p>
  </div>
</template> -->


<!-- pemakaian 2  -->
 <!-- <template>
  <div class="space-y-6">
    
    <div>
      <p class="mb-1 text-sm">Target Penjualan Bulan Ini</p>
      <NFProgress 
        :percent="85" 
        color="green" 
        size="xl" 
        :label-inside="true" 
      />
    </div>

    <div>
      <p class="mb-1 text-sm">Penggunaan Server (Warning)</p>
      <NFProgress 
        :percent="92" 
        color="red" 
        size="lg" 
        :label-inside="true" 
      />
    </div>

  </div>
</template> -->


<!-- pemakaian 3 -->
 <!-- <template>
  <div class="w-full">
    <NFProgress :percent="33" size="sm" color="blue" />
    <div class="p-4">
      Langkah 1 dari 3
    </div>
  </div>
</template> -->