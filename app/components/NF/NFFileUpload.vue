<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  modelValue: File | null
  label?: string
  accept?: string
  maxSize?: number // MB
  error?: string | null
  helpText?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  accept: '*',
  maxSize: 5,
})

const emit = defineEmits<{
  (e: 'update:modelValue', file: File | null): void
  (e: 'error', msg: string | null): void
}>()

const inputId = computed(() => props.id || `nf-file-${Math.random().toString(36).substr(2, 9)}`)
const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)

// --- ACTIONS ---

const triggerSelect = () => {
  fileInput.value?.click()
}

// --- FIX 1: Handler Input Change ---
const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const fileList = target.files

  // 1. Cek apakah FileList ada (tidak null)
  if (!fileList) return

  // 2. Cek apakah array kosong
  if (fileList.length === 0) return

  // 3. Ambil file pertama
  const file = fileList[0]

  // 4. Cek lagi apakah file tersebut benar-benar ada (tidak undefined)
  if (file) {
    processFile(file)
  }
}

// --- DRAG & DROP LOGIC ---

const onDragOver = () => {
  isDragging.value = true
}

const onDragLeave = () => {
  isDragging.value = false
}

// --- FIX 2: Handler Drop ---
const onDrop = (event: DragEvent) => {
  isDragging.value = false
  
  // 1. Ambil DataTransfer (bisa null)
  const dt = event.dataTransfer
  if (!dt) return

  // 2. Ambil FileList (bisa null)
  const fileList = dt.files
  if (!fileList) return

  // 3. Cek panjang array
  if (fileList.length === 0) return

  // 4. Ambil file pertama & Cek eksistensinya
  const file = fileList[0]
  if (file) {
    processFile(file)
  }
}

// --- VALIDATION & PROCESS ---

const processFile = (file: File) => {
  // Validasi Ukuran
  const fileSizeMB = file.size / 1024 / 1024
  if (fileSizeMB > props.maxSize) {
    emit('error', `Ukuran file terlalu besar (Max: ${props.maxSize}MB)`)
    
    // Reset input
    if (fileInput.value) {
      fileInput.value.value = '' 
    }
    return
  }

  // Update Model
  emit('update:modelValue', file)
  emit('error', null)
}

const removeFile = () => {
  emit('update:modelValue', null)
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// --- FORMATTER ---
const formatSize = (bytes: number) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
</script>

<template>
  <div class="w-full">
    <label 
      v-if="label" 
      class="block text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wide mb-2"
    >
      {{ label }}
    </label>

    <div
      @click="triggerSelect"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
      class="relative flex flex-col justify-center rounded-sm border-2 border-dashed px-6 py-6 transition-all cursor-pointer group"
      :class="[
        // State: Dragging
        isDragging 
          ? 'border-nf-blue bg-blue-50 dark:bg-blue-900/20' 
          : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:border-nf-blue hover:bg-blue-50 dark:hover:bg-blue-900/10',
        
        // State: Error
        error ? '!border-red-500 bg-red-50 dark:bg-red-900/10' : ''
      ]"
    >
      <input
        ref="fileInput"
        :id="inputId"
        type="file"
        class="sr-only"
        :accept="accept"
        @change="handleFileChange"
      >

      <div v-if="!modelValue" class="space-y-2 text-center pointer-events-none">
        <Icon 
          name="heroicons:cloud-arrow-up" 
          size="40" 
          class="mx-auto text-neutral-400 transition-colors"
          :class="isDragging ? 'text-nf-blue scale-110' : 'group-hover:text-nf-blue'"
        />
        <div class="text-sm text-neutral-600 dark:text-neutral-400">
          <span class="font-bold text-nf-blue">Upload file</span>
          <span class="pl-1">atau drag and drop</span>
        </div>
        <p class="text-xs text-neutral-500">
          {{ helpText || `Format ${accept} (Max ${maxSize}MB)` }}
        </p>
      </div>

      <div v-else class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="p-2 bg-blue-100 dark:bg-blue-900 rounded-sm text-nf-blue">
            <Icon name="heroicons:document-text" size="24" />
          </div>
          
          <div class="flex flex-col min-w-0 text-left">
            <span class="text-sm font-bold text-nf-semiblack dark:text-white truncate max-w-[200px]">
              {{ modelValue.name }}
            </span>
            <span class="text-xs text-neutral-500">
              {{ formatSize(modelValue.size) }}
            </span>
          </div>
        </div>

        <button 
          @click.stop="removeFile"
          type="button"
          class="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
          title="Hapus file"
        >
          <Icon name="heroicons:trash" size="20" />
        </button>
      </div>
    </div>

    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>

  </div>
</template>
<!-- cara penggunaan -->
 <!-- <div class="md:col-span-2">
  <NFFileUpload
    v-model="form.document"
    label="Upload Dokumen / Foto"
    accept=".png, .jpg, .jpeg, .pdf"
    :max-size="10" 
    help-text="PNG, JPG, PDF max 10MB"
    @error="(msg) => toast.error('Gagal Upload', msg)"
  />
</div> -->

<!-- kirim backend -->
 <!-- const submit = async () => {
  const formData = new FormData()
  formData.append('name', form.name)
  
  if (form.document) {
    formData.append('file', form.document) // File object langsung masuk sini
  }

  // Kirim formData ke API...
} -->