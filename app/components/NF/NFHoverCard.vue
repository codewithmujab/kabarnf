<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  width?: string      // Lebar kartu (w-64, w-80)
  placement?: 'top' | 'bottom' | 'left' | 'right' // Arah muncul
  delay?: number      // Delay sebelum hilang (ms)
}

const props = withDefaults(defineProps<Props>(), {
  width: 'w-72',
  placement: 'bottom',
  delay: 200
})

const isOpen = ref(false)
let timer: any = null

// --- LOGIC OPEN/CLOSE ---
const open = () => {
  if (timer) clearTimeout(timer)
  isOpen.value = true
}

const close = () => {
  // Beri jeda sedikit sebelum menutup, agar mouse sempat pindah ke card
  timer = setTimeout(() => {
    isOpen.value = false
  }, props.delay)
}

// --- LOGIC POSISI ---
const positionClasses = computed(() => {
  switch (props.placement) {
    case 'top': return 'bottom-full mb-2 left-1/2 -translate-x-1/2'
    case 'bottom': return 'top-full mt-2 left-1/2 -translate-x-1/2'
    case 'left': return 'right-full mr-2 top-1/2 -translate-y-1/2'
    case 'right': return 'left-full ml-2 top-1/2 -translate-y-1/2'
    default: return 'top-full mt-2 left-1/2 -translate-x-1/2'
  }
})
</script>

<template>
  <div 
    class="relative inline-block"
    @mouseenter="open" 
    @mouseleave="close"
  >
    <div class="cursor-pointer">
      <slot name="trigger" />
    </div>

    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <div 
        v-if="isOpen"
        class="absolute z-50 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-none shadow-xl p-4 text-left"
        :class="[width, positionClasses]"
        @mouseenter="open" 
        @mouseleave="close"
      >
        <slot />
      </div>
    </Transition>

  </div>
</template>


<!-- cara pemakaian -->
<!-- <script setup lang="ts">
// Data Dummy Karyawan
const employees = [
  { id: 1, name: 'Intan Chandra', role: 'Senior Frontend', bio: 'Vue.js Enthusiast & UI/UX Lover. 5 Tahun pengalaman.', avatar: null },
  { id: 2, name: 'Budi Santoso', role: 'Backend Engineer', bio: 'Golang & Microservices Architect.', avatar: null },
]
</script>

<template>
  <div class="p-10 space-y-8">
    
    <h1 class="text-2xl font-bold">Daftar Tim (Hover Nama Mereka)</h1>

    <div class="space-y-4">
      
      <div v-for="emp in employees" :key="emp.id" class="flex items-center gap-4 p-4 border rounded-sm">
        
        <NFAvatar :name="emp.name" />
        
        <div>
          <NFHoverCard width="w-80" placement="top">
            
            <template #trigger>
              <h3 class="font-bold text-nf-blue hover:underline">
                {{ emp.name }}
              </h3>
            </template>

            <div class="flex flex-col gap-3">
              <div class="flex items-start gap-3">
                <NFAvatar :name="emp.name" size="lg" />
                <div>
                  <p class="font-bold text-lg text-nf-semiblack">{{ emp.name }}</p>
                  <p class="text-xs text-neutral-500">{{ emp.role }}</p>
                </div>
              </div>
              
              <p class="text-sm text-neutral-600 leading-relaxed">
                {{ emp.bio }}
              </p>

              <div class="flex gap-2 pt-2 border-t border-neutral-100">
                <div class="text-center flex-1">
                  <span class="block font-bold text-nf-semiblack">120</span>
                  <span class="text-xs text-neutral-400">Projects</span>
                </div>
                <div class="text-center flex-1">
                  <span class="block font-bold text-nf-semiblack">4.9</span>
                  <span class="text-xs text-neutral-400">Rating</span>
                </div>
              </div>
              
              <NFButton size="sm" block>Lihat Profil Lengkap</NFButton>
            </div>

          </NFHoverCard>

          <p class="text-sm text-neutral-400">{{ emp.role }}</p>
        </div>

      </div>

    </div>

  </div>
</template> -->