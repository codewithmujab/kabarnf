<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string        // Label Judul di Atas
  textEnabled?: string  // Teks saat ON (Default: Nyala)
  textDisabled?: string // Teks saat OFF (Default: Mati)
  required?: boolean
  error?: string | null
  disabled?: boolean
  helpText?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  textEnabled: 'Nyala',
  textDisabled: 'Mati',
  required: false,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

const toggle = () => {
  if (!props.disabled) {
    emit('update:modelValue', !props.modelValue)
  }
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

    <div class="flex items-center gap-3">
      
      <button 
        type="button"
        role="switch"
        :aria-checked="modelValue"
        @click="toggle"
        :disabled="disabled"
        class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-nf-blue focus:ring-offset-2"
        :class="[
          // Warna Background
          modelValue 
            ? 'bg-nf-blue' 
            : 'bg-neutral-200 dark:bg-neutral-700',
          
          // State Disabled
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        ]"
      >
        <span class="sr-only">Use setting</span>
        <span
          aria-hidden="true"
          class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
          :class="modelValue ? 'translate-x-5' : 'translate-x-0'"
        />
      </button>

      <span 
        class="text-sm font-medium cursor-pointer select-none"
        :class="[
          disabled ? 'text-neutral-400' : 'text-neutral-600 dark:text-neutral-300',
          // Jika ON, teks jadi lebih gelap/tegas
          modelValue && !disabled ? 'text-nf-semiblack dark:text-white font-bold' : ''
        ]"
        @click="toggle"
      >
        {{ modelValue ? textEnabled : textDisabled }}
      </span>

    </div>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500">{{ helpText }}</p>
    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>
  </div>
</template>


<!-- contoh penggunaan-->
<!-- 
<NFToggle
  v-model="form.notifications"
  label="Notifikasi Email"
  text-enabled="Nyala"
  text-disabled="Mati"
/> -->