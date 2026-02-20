<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
  text?: string
  required?: boolean
  error?: string | null
  disabled?: boolean
  helpText?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  required: false,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

// --- PERBAIKAN UTAMA: Gunakan Computed Proxy ---
// Ini jembatan otomatis antara Parent (Form) dan Child (Checkbox)
const isChecked = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val)
  }
})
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

    <label 
      class="flex items-start gap-3 relative select-none"
      :class="disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer group'"
    >
      
      <input 
        type="checkbox" 
        v-model="isChecked"
        :disabled="disabled"
        class="absolute opacity-0 w-0 h-0"
      >
        
      <div 
        class="mt-0.5 h-5 w-5 border-2 rounded-sm transition-all flex items-center justify-center"
        :class="[
          // JIKA DICENTANG: Biru
          isChecked 
            ? 'bg-nf-blue border-nf-blue dark:bg-nf-blue dark:border-nf-blue' 
            // JIKA TIDAK: Putih/Abu (Hover jadi Biru tipis)
            : 'bg-white dark:bg-neutral-800 border-neutral-300 dark:border-neutral-600 group-hover:border-nf-blue dark:group-hover:border-nf-blue',
          
          // JIKA ERROR: Merah (Prioritas Tertinggi)
          error ? '!border-red-500' : ''
        ]"
      >
        <Icon 
          name="heroicons:check" 
          size="14" 
          class="text-white transition-all duration-200 transform" 
          :class="isChecked ? 'opacity-100 scale-100' : 'opacity-0 scale-75'"
        />
      </div>

      <div 
        class="text-sm leading-snug transition-colors"
        :class="[
          isChecked ? 'text-nf-semiblack dark:text-white' : 'text-neutral-600 dark:text-neutral-300',
          !disabled ? 'group-hover:text-nf-semiblack dark:group-hover:text-white' : '',
          error ? 'text-red-500' : ''
        ]"
      >
        <slot>{{ text }}</slot>
      </div>

    </label>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500">{{ helpText }}</p>
    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>
  </div>
</template>

<!-- contoh penggunaan -->

<!-- props -->
 <!-- <NFCheckbox
  v-model="form.agree"
  label="Persetujuan"
  text="Saya menyetujui syarat dan ketentuan yang berlaku."
  :required="true"
/> -->


<!-- // menggunakan link -->
<!-- <NFCheckbox
  v-model="form.agree"
  label="Persetujuan"
  :required="true"
>
  Saya menyetujui 
  <a href="#" class="text-nf-blue hover:underline font-bold">Syarat & Ketentuan</a> 
  yang berlaku.
</NFCheckbox> -->