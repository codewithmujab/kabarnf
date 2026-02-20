<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  rows?: number | string  // Fitur khusus Textarea
  required?: boolean
  error?: string | null
  disabled?: boolean
  id?: string
  helpText?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  rows: 4,        // Default 4 baris
  required: false,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

// Generate ID unik otomatis
const inputId = computed(() => props.id || `nf-textarea-${Math.random().toString(36).substr(2, 9)}`)

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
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

    <textarea
      :id="inputId"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="handleInput"
      class="block w-full px-4 py-3 border rounded-sm bg-white dark:bg-neutral-800 text-nf-semiblack dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 transition-colors text-sm resize-none disabled:bg-neutral-100 disabled:cursor-not-allowed dark:disabled:bg-neutral-800/50"
      :class="[
        error 
          ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
          : 'border-neutral-300 dark:border-neutral-700 focus:border-nf-blue focus:ring-nf-blue'
      ]"
    ></textarea>

    <p v-if="helpText && !error" class="mt-1 text-xs text-neutral-500 dark:text-neutral-500">
      {{ helpText }}
    </p>

    <p v-if="error" class="mt-1 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>
  </div>
</template>


<!-- contoh penggunaan --> 
 <!-- <NFTextarea
  v-model="form.bio"
  label="Catatan / Bio"
  placeholder="Tulis deskripsi singkat..."
  :rows="4"
/> -->