<script setup lang="ts">
// Kita gunakan generic <T> agar tipe datanya fleksibel
interface Props {
  modelValue: string | number | null | undefined
  options: any[]        // Data Array (bisa string[] atau object[])
  label?: string
  placeholder?: string  // Opsi paling atas (misal: Pilih Role...)
  required?: boolean
  error?: string | null
  disabled?: boolean
  id?: string
  helpText?: string
  
  // Konfigurasi jika options berupa Object
  // Contoh: options="users" value-key="id" label-key="full_name"
  valueKey?: string     // Key untuk nilai (default: 'value' atau item itu sendiri)
  labelKey?: string     // Key untuk tampilan (default: 'label' atau item itu sendiri)
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  options: () => [],
  required: false,
  disabled: false,
  valueKey: 'value', // Default
  labelKey: 'label', // Default
})

const emit = defineEmits(['update:modelValue'])

const inputId = computed(() => props.id || `nf-select-${Math.random().toString(36).substr(2, 9)}`)

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}

// Helper untuk mengambil Value dari item opsi
const getValue = (item: any) => {
  if (typeof item === 'object') return item[props.valueKey]
  return item
}

// Helper untuk mengambil Label dari item opsi
const getLabel = (item: any) => {
  if (typeof item === 'object') return item[props.labelKey]
  return item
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
      <select
        :id="inputId"
        :value="modelValue"
        :disabled="disabled"
        @change="handleChange"
        class="block w-full px-4 py-3 pr-10 border rounded-sm bg-white dark:bg-neutral-800 text-nf-semiblack dark:text-white focus:outline-none focus:ring-1 transition-colors text-sm appearance-none cursor-pointer disabled:bg-neutral-100 disabled:cursor-not-allowed dark:disabled:bg-neutral-800/50"
        :class="[
          error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
            : 'border-neutral-300 dark:border-neutral-700 focus:border-nf-blue focus:ring-nf-blue',
          
          // Jika belum ada nilai dipilih (placeholder), warnanya agak abu
          !modelValue ? 'text-neutral-500' : ''
        ]"
      >
        <option v-if="placeholder" value="" disabled selected>
          {{ placeholder }}
        </option>

        <option 
          v-for="(item, index) in options" 
          :key="index" 
          :value="getValue(item)"
        >
          {{ getLabel(item) }}
        </option>
      </select>

      <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
        <Icon name="heroicons:chevron-down" size="16" />
      </div>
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

<!-- <script setup>
const roles = ['Admin', 'Staff', 'Finance', 'HRD']
</script> -->

         <!-- <NFSelect
  v-model="form.role"
  :options="roles"
  label="Jabatan / Role"
  placeholder="Pilih Jabatan..."
  :required="true"
/> -->

  <!-- jika dari database -->
   <!-- <NFSelect
  v-model="form.role_id"
  :options="roleListFromDB"
  label="Jabatan (Database)"
  placeholder="Pilih Jabatan..."
  value-key="id"        
  label-key="role_name" 
/> -->