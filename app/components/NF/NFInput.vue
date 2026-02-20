<script setup lang="ts">
interface Props {
  modelValue: string | number
  label?: string
  placeholder?: string
  type?: string
  required?: boolean
  error?: string | null
  disabled?: boolean
  id?: string
  icon?: string       // Icon Kiri
  helpText?: string   // Teks Bawah
  mono?: boolean      // [BARU] Mode Monospace (untuk ID/Token)
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  required: false,
  disabled: false,
  mono: false,        // Default false
})

const emit = defineEmits(['update:modelValue'])
const inputId = computed(() => props.id || `nf-input-${Math.random().toString(36).substr(2, 9)}`)

// --- LOGIKA PASSWORD ---
const isPasswordVisible = ref(false)

// Menentukan tipe input: 
// Jika type='password' dan isPasswordVisible=true -> jadi 'text'
// Selain itu ikuti props.type asli
const computedType = computed(() => {
  if (props.type === 'password') {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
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

    <div class="relative">
      <span 
        v-if="icon" 
        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400"
      >
        <Icon :name="icon" size="18" />
      </span>

      <input
        :id="inputId"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="handleInput"
        class="block w-full py-3 border rounded-sm bg-white dark:bg-neutral-800 text-nf-semiblack dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 transition-colors text-sm disabled:bg-neutral-100 disabled:cursor-not-allowed dark:disabled:bg-neutral-800/50"
        :class="[
          // Padding Kiri (jika ada icon)
          icon ? 'pl-10' : 'px-4',
          
          // Padding Kanan (jika password, kasih space buat tombol mata)
          type === 'password' ? 'pr-10' : 'pr-4',

          // [BARU] Font Monospace jika props mono=true
          mono ? 'font-mono' : '',

          // Error State vs Normal State
          error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
            : 'border-neutral-300 dark:border-neutral-700 focus:border-nf-blue focus:ring-nf-blue'
        ]"
      />

      <button 
        v-if="type === 'password'"
        type="button"
        @click="isPasswordVisible = !isPasswordVisible"
        class="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-nf-blue transition-colors outline-none"
        tabindex="-1"
      >
        <Icon :name="isPasswordVisible ? 'heroicons:eye-slash' : 'heroicons:eye'" size="18" />
      </button>
    </div>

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
     <!-- <NFInput
            v-model="form.text"
            label="Nama Lengkap"
            placeholder="Masukkan Nama"
            :required="true"
          />

          <NFInput
  v-model="form.email"
  label="Email Sekolah"
  type="email"
  placeholder="admin@sekolah.sch.id"
  icon="heroicons:envelope"
  help-text="Gunakan email resmi instansi."
/>

          <NFInput
  v-model="form.password"
  label="Kata Sandi"
  type="password"
  placeholder="••••••••"
  :required="true"
/>

          <NFInput
  model-value="PEG-2026-001"
  label="ID Pegawai (Read Only)"
  :disabled="true"
  :mono="true"
/> -->