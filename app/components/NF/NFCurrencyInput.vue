<script setup lang="ts">
import { ref, watch, computed } from 'vue'

interface Props {
  modelValue: number | string | null
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string | null
  helpText?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  disabled: false,
  required: false,
})

const emit = defineEmits(['update:modelValue'])

const inputId = computed(() => props.id || `nf-currency-${Math.random().toString(36).substr(2, 9)}`)
const displayValue = ref('')

// Fungsi Format: Angka -> String "1.000.000"
const formatRupiah = (val: number | string | null) => {
  if (val === null || val === undefined || val === '') return ''
  const numString = val.toString().replace(/\D/g, '') // Hapus non-digit
  if (!numString) return ''
  return new Intl.NumberFormat('id-ID').format(Number(numString))
}

// Watcher: Update tampilan jika data dari Parent berubah (misal fetch dari API)
watch(() => props.modelValue, (newVal) => {
  displayValue.value = formatRupiah(newVal)
}, { immediate: true })

// Handler saat user mengetik
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  
  // 1. Ambil value mentah & Hapus karakter selain angka
  // Kita biarkan user menghapus semua isi (jadi kosong)
  const rawString = target.value.replace(/\D/g, '')
  
  // 2. Format ulang untuk tampilan (tambah titik)
  const formatted = formatRupiah(rawString)
  
  // 3. Update tampilan input
  target.value = formatted
  displayValue.value = formatted

  // 4. Emit angka murni ke parent (v-model)
  // Jika kosong, kirim null agar bersih di database
  emit('update:modelValue', rawString ? Number(rawString) : null)
}
</script>

<template>
  <div class="w-full">
    <label 
      v-if="label" 
      :for="inputId" 
      class="block text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wide mb-2"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <div class="relative">
      <span 
        class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none font-bold text-sm transition-colors"
        :class="[
          disabled ? 'text-neutral-400' : 'text-neutral-500 dark:text-neutral-400',
          error ? 'text-red-400' : ''
        ]"
      >
        Rp
      </span>
      
      <input 
        :id="inputId"
        :value="displayValue"
        @input="handleInput"
        type="text" 
        :placeholder="placeholder || '0'"
        :disabled="disabled"
        class="block w-full pl-12 pr-4 py-3 border rounded-sm transition-colors text-sm font-mono text-right focus:outline-none focus:ring-1 disabled:cursor-not-allowed"
        :class="[
          // Error State vs Normal State
          error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500 text-red-600' 
            : 'border-neutral-300 dark:border-neutral-700 text-nf-semiblack dark:text-white focus:border-nf-blue focus:ring-nf-blue',
          
          // Disabled State
          disabled ? 'bg-neutral-100 dark:bg-neutral-900 border-neutral-200 text-neutral-400' : 'bg-white dark:bg-neutral-800'
        ]"
      >
    </div>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500 dark:text-neutral-500">
      {{ helpText }}
    </p>

    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>

  </div>
</template>

<!-- cara penggunaan -->
<!-- <NFCurrencyInput
  v-model="form.salary"
  label="Gaji Pokok"
  placeholder="Contoh: 5.000.000"
  :required="true"
  help-text="Masukkan nominal tanpa titik/koma."
/> -->