<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  src?: string | null
  name?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  src: null,
  name: 'User',
  size: 'md'
})

// Generate Inisial (Safe Mode)
const initials = computed(() => {
  // 1. Guard: Jika name kosong/null
  if (!props.name) return 'U'

  // 2. Split berdasarkan spasi (menghandle spasi ganda juga) & filter string kosong
  const parts = props.name.trim().split(/\s+/).filter(Boolean)

  // 3. Guard: Jika hasil split kosong (misal inputnya cuma spasi doang)
  if (parts.length === 0) return 'U'

  // 4. Ambil Huruf Pertama (Safe Access dengan Optional Chaining)
  // parts[0] bisa undefined menurut TS, jadi kita pakai ?.charAt(0)
  const firstInitial = parts[0]?.charAt(0).toUpperCase() ?? ''

  // 5. Ambil Huruf Kedua (Cek index 1 ada atau tidak)
  const secondInitial = parts[1]?.charAt(0).toUpperCase() ?? ''

  // 6. Gabungkan (Jika secondInitial kosong, otomatis cuma 1 huruf)
  return firstInitial + secondInitial
})

// Mapping Ukuran
const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm': return 'h-8 w-8 text-xs'
    case 'md': return 'h-10 w-10 text-sm'
    case 'lg': return 'h-14 w-14 text-base'
    case 'xl': return 'h-20 w-20 text-xl'
    default: return 'h-10 w-10 text-sm'
  }
})
</script>

<template>
  <div 
    class="relative inline-flex items-center justify-center rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 select-none shrink-0"
    :class="sizeClasses"
  >
    <img 
      v-if="src" 
      :src="src" 
      :alt="name"
      class="h-full w-full object-cover"
    >
    
    <span v-else class="font-bold text-gray-500 dark:text-gray-400">
      {{ initials }}
    </span>
  </div>
</template>

<!-- penggunaan -->
 <!-- <NFAvatar src="/img/intan.jpg" name="Intan Chandra" size="lg" />
<NFAvatar name="Intan Chandra" size="md" /> -->