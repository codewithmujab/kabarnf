<script setup lang="ts">
// --- PERBAIKAN 1: Interface ---
interface RadioOption {
  label: string
  value: string | number | boolean
  // Ubah ini agar menerima string biasa, biar tidak error saat dipanggil
  color?: 'blue' | 'red' | 'green' | string 
}

interface Props {
  modelValue: string | number | boolean
  options: RadioOption[]
  label?: string
  required?: boolean
  error?: string | null
  id?: string
  helpText?: string
  name?: string 
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  options: () => [], // Default array kosong
  required: false,
  // Generate ID unik jika name tidak diisi
  name: () => `nf-radio-${Math.random().toString(36).substr(2, 9)}`
})

const emit = defineEmits(['update:modelValue'])

const updateValue = (val: string | number | boolean) => {
  emit('update:modelValue', val)
}

// Helper untuk menentukan kelas warna
const getColorClasses = (option: RadioOption, isChecked: boolean) => {
  // Pastikan color aman (default blue jika kosong/salah)
  const color = option.color || 'blue' 

  if (!isChecked) {
    return 'border-neutral-300 dark:border-neutral-700 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800'
  }

  // Definisikan mapping warna
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-600 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-400',
    red: 'bg-red-50 border-red-500 text-red-500 dark:bg-red-900/20 dark:text-red-400 dark:border-red-400',
    green: 'bg-green-50 border-green-600 text-green-600 dark:bg-green-900/20 dark:text-green-400 dark:border-green-400',
  }

  // Jika warna yang diminta tidak ada di daftar (misal typo), fallback ke blue
  return colors[color] || colors.blue
}
</script>

<template>
  <div class="w-full">
    <label 
      v-if="label" 
      class="block text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wide mb-3"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div class="flex flex-wrap gap-4">
      <label 
        v-for="(option, index) in options" 
        :key="index"
        class="cursor-pointer group relative"
      >
        <input 
          type="radio" 
          :name="name"
          :value="option.value"
          :checked="modelValue === option.value"
          @change="updateValue(option.value)"
          class="peer sr-only"
        >

        <div 
          class="px-4 py-2 border rounded-sm text-sm font-bold transition-all flex items-center gap-2"
          :class="getColorClasses(option, modelValue === option.value)"
        >
          <div class="w-4 h-4 rounded-full border border-current flex items-center justify-center">
            <div 
              class="w-2 h-2 rounded-full bg-current transition-transform duration-200"
              :class="modelValue === option.value ? 'scale-100 opacity-100' : 'scale-0 opacity-0'"
            ></div>
          </div>

          <span>{{ option.label }}</span>
        </div>
      </label>
    </div>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500">{{ helpText }}</p>
    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>
  </div>
</template>


<!-- contoh penggunaan -->

<!-- // Opsi Status dengan Warna Custom
<!-- const statusOptions = [
  { label: 'Non-Aktif', value: 'inactive', color: 'red' }, // 'red' dianggap string
  { label: 'Aktif', value: 'active', color: 'green' } // 'green' dianggap string
] -->

<!-- di template -->
<!-- <NFRadioGroup
    v-model="form.status"
    label="Status Kepegawaian"
    :options="statusOptions"
    :required="true"
  /> -->