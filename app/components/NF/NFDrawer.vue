<script setup lang="ts">
import { watch, onMounted, onUnmounted, computed } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  position?: 'right' | 'left' | 'top' | 'bottom'
  width?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  position: 'right',
  width: 'w-80 md:w-96'
})

const emit = defineEmits(['update:modelValue', 'close'])

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) close()
}

watch(() => props.modelValue, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))

// --- STYLE LOGIC ---

const positionClasses = computed(() => {
  // PERBAIKAN 1: Hapus class 'border-*' dari sini!
  // Biarkan container ini transparan sepenuhnya.
  switch (props.position) {
    case 'right': return 'inset-y-0 right-0 h-full pl-10' // pl-10 biar ada sela buat klik backdrop
    case 'left': return 'inset-y-0 left-0 h-full pr-10'
    case 'top': return 'inset-x-0 top-0 mb-10'
    case 'bottom': return 'inset-x-0 bottom-0 mt-10'
    default: return 'inset-y-0 right-0 h-full pl-10'
  }
})

const transitionName = computed(() => `slide-${props.position}`)
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="relative z-[60]" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      
      <Transition
        enter-active-class="ease-out duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="ease-in duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div 
          class="fixed inset-0 bg-neutral-900/50 backdrop-blur-sm"
          @click="close"
          v-if="modelValue"
        ></div>
      </Transition>

      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute inset-0 overflow-hidden">
          <div class="pointer-events-none fixed flex max-w-full" :class="positionClasses">
            
            <Transition :name="transitionName" appear>
              <div 
                v-if="modelValue"
                class="pointer-events-auto bg-white dark:bg-neutral-900 shadow-2xl flex flex-col transform transition-transform"
                :class="[
                  (position === 'top' || position === 'bottom') ? 'w-full h-auto max-h-[85vh]' : width
                ]"
              >
                
                <div class="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
                  <h2 class="text-lg font-bold text-nf-semiblack dark:text-white">
                    {{ title }}
                  </h2>
                  <button @click="close" class="text-neutral-400 hover:text-neutral-500 transition-colors focus:outline-none">
                    <Icon name="heroicons:x-mark" size="24" />
                  </button>
                </div>

                <div class="flex-1 overflow-y-auto p-6 custom-scrollbar">
                  <slot />
                </div>

                <div v-if="$slots.footer" class="border-t border-neutral-100 dark:border-neutral-800 px-6 py-4 bg-neutral-50 dark:bg-neutral-800/50">
                  <slot name="footer" />
                </div>

              </div>
            </Transition>
          
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* PERBAIKAN 2: Gunakan 'cubic-bezier' agar animasi lebih luwes (seperti iOS/Android).
   Rumus: cubic-bezier(0.16, 1, 0.3, 1) -> Cepat di awal, mengerem halus di akhir.
*/
.slide-right-enter-active, .slide-right-leave-active,
.slide-left-enter-active, .slide-left-leave-active,
.slide-top-enter-active, .slide-top-leave-active,
.slide-bottom-enter-active, .slide-bottom-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* State Awal/Akhir */
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
.slide-left-enter-from, .slide-left-leave-to { transform: translateX(-100%); }
.slide-top-enter-from, .slide-top-leave-to { transform: translateY(-100%); }
.slide-bottom-enter-from, .slide-bottom-leave-to { transform: translateY(100%); }
</style>



<!-- cara penggunaan -->
<!-- <script setup lang="ts">
const showFilter = ref(false)
const showMobileMenu = ref(false)

// --- TAMBAHKAN INI PAK ---
const showDetail = ref(false) 
// --------------------------

const filters = ref({
  status: '',
  dateRange: null,
  category: ''
})

const applyFilter = () => {
  // Logic fetch data ulang...
  showFilter.value = false
}
</script>

<template>
  <div>
    <div class="flex gap-3 mb-4">
      <NFButton variant="secondary" @click="showFilter = true">Filter Kanan</NFButton>
      <NFButton variant="secondary" @click="showMobileMenu = true">Menu Kiri</NFButton>
      
      <NFButton variant="primary" @click="showDetail = true">
        Lihat Detail (Bawah)
      </NFButton>
    </div>

    <NFDrawer v-model="showFilter" title="Filter Pencarian" position="right">
       </NFDrawer>

    <NFDrawer v-model="showMobileMenu" title="Menu" position="left">
       </NFDrawer>

    <NFDrawer 
      v-model="showDetail" 
      title="Detail Transaksi" 
      position="bottom"
    >
       <div class="p-4">
         <p>Ini adalah konten detail yang muncul dari bawah layar.</p>
         <p class="text-sm text-gray-500">Cocok untuk tampilan mobile view detail.</p>
       </div>
    </NFDrawer>

  </div>
</template> -->