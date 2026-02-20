<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'

interface Props {
  modelValue: boolean     // Kontrol Show/Hide
  title?: string          // Judul Modal
  size?: 'sm' | 'md' | 'lg' | 'xl' // Ukuran Modal
  closable?: boolean      // Bisa ditutup via klik luar/ESC?
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  size: 'md',
  closable: true
})

const emit = defineEmits(['update:modelValue', 'close'])

// Fungsi Tutup
const close = () => {
  if (props.closable) {
    emit('update:modelValue', false)
    emit('close')
  }
}

// Handle tombol ESC untuk tutup
const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

// Prevent Scroll pada Body saat Modal terbuka
watch(() => props.modelValue, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))

// Mapping Ukuran
const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm': return 'max-w-sm'
    case 'md': return 'max-w-lg'
    case 'lg': return 'max-w-2xl'
    case 'xl': return 'max-w-4xl'
    default: return 'max-w-lg'
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="modelValue" 
        class="fixed inset-0 z-[50] flex items-center justify-center p-4 sm:p-6"
      >
        
        <div 
          class="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm transition-opacity" 
          @click="close"
        ></div>

        <div 
          class="relative w-full bg-white dark:bg-neutral-900 rounded-none shadow-2xl transform transition-all flex flex-col max-h-[90vh]"
          :class="sizeClasses"
          role="dialog"
          aria-modal="true"
        >
          
          <div class="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
            <h3 class="text-lg font-bold text-nf-semiblack dark:text-white">
              <slot name="header">{{ title }}</slot>
            </h3>
            
            <button 
              @click="close"
              class="text-neutral-400 hover:text-neutral-500 dark:hover:text-neutral-300 transition-colors focus:outline-none"
            >
              <Icon name="heroicons:x-mark" size="24" />
            </button>
          </div>

          <div class="p-6 overflow-y-auto custom-scrollbar">
            <slot />
          </div>

          <div v-if="$slots.footer" class="px-6 py-4 bg-neutral-50 dark:bg-neutral-800/50 border-t border-neutral-100 dark:border-neutral-800 rounded-b-none flex justify-end gap-3">
            <slot name="footer" />
          </div>

        </div>

      </div>
    </Transition>
  </Teleport>
</template>

<!-- penggunaan dialog hapus -->
 <!-- <script setup lang="ts">
const showDeleteModal = ref(false)

const deleteItem = () => {
  // Logic hapus ke API...
  showDeleteModal.value = false
}
</script>

<template>
  <NFButton variant="danger" @click="showDeleteModal = true">
    Hapus Data
  </NFButton>

  <NFModal 
    v-model="showDeleteModal" 
    title="Konfirmasi Hapus" 
    size="sm"
  >
    <p class="text-neutral-600 dark:text-neutral-300">
      Apakah Anda yakin ingin menghapus data karyawan ini? 
      Tindakan ini tidak dapat dibatalkan.
    </p>

    <template #footer>
      <NFButton variant="secondary" @click="showDeleteModal = false">Batal</NFButton>
      <NFButton variant="danger" icon="heroicons:trash" @click="deleteItem">Ya, Hapus</NFButton>
    </template>
  </NFModal>
</template> -->


<!-- modal form -->
 <!-- <script setup lang="ts">
const showEditModal = ref(false)
const form = ref({ name: 'Intan Chandra', role: 'Developer' })
</script>

<template>
  <NFButton @click="showEditModal = true">Edit Profil</NFButton>

  <NFModal 
    v-model="showEditModal" 
    title="Edit Profil Karyawan" 
    size="lg"
  >
    <div class="grid grid-cols-1 gap-4">
      <NFInput v-model="form.name" label="Nama Lengkap" />
      <NFSelect v-model="form.role" label="Jabatan" :options="['Developer', 'Manager']" />
    </div>

    <template #footer>
      <NFButton variant="secondary" @click="showEditModal = false">Tutup</NFButton>
      <NFButton variant="primary">Simpan Perubahan</NFButton>
    </template>
  </NFModal>
</template> -->