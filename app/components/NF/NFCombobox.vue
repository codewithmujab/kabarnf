<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'

// Tipe Data
type OptionValue = string | number | null
type OptionItem = string | number | Record<string, any>

interface Props {
  modelValue: OptionValue
  options: OptionItem[]
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string | null
  helpText?: string
  id?: string
  
  // Konfigurasi Key untuk Object (Sama seperti NFSelect)
  valueKey?: string // Default: 'value'
  labelKey?: string // Default: 'label'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  options: () => [],
  required: false,
  disabled: false,
  valueKey: 'value',
  labelKey: 'label'
})

const emit = defineEmits(['update:modelValue'])

// --- STATE ---
const isOpen = ref(false)
const searchQuery = ref('')
const wrapperRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)

// --- COMPUTED ---

// 1. Normalisasi Options agar seragam jadi format { label, value }
const normalizedOptions = computed(() => {
  return props.options.map(opt => {
    // Jika options berbentuk Object (dari Database)
    if (typeof opt === 'object' && opt !== null) {
      return {
        label: String(opt[props.labelKey]),
        value: opt[props.valueKey]
      }
    }
    // Jika options berbentuk String/Number sederhana
    return { label: String(opt), value: opt }
  })
})

// 2. Filter Options berdasarkan Search Query
const filteredOptions = computed(() => {
  if (!searchQuery.value) return normalizedOptions.value
  
  const query = searchQuery.value.toLowerCase()
  return normalizedOptions.value.filter(opt => 
    opt.label.toLowerCase().includes(query)
  )
})

// 3. Label dari item yang sedang terpilih
const selectedLabel = computed(() => {
  const found = normalizedOptions.value.find(opt => opt.value === props.modelValue)
  return found ? found.label : ''
})

// --- ACTIONS ---

const toggleDropdown = async () => {
  if (props.disabled) return
  
  if (isOpen.value) {
    closeDropdown()
  } else {
    isOpen.value = true
    // Auto focus ke search input saat dibuka
    await nextTick()
    searchInputRef.value?.focus()
  }
}

const closeDropdown = () => {
  isOpen.value = false
  // Delay clear search agar transisi mulus
  setTimeout(() => {
    searchQuery.value = ''
  }, 200)
}

const selectOption = (value: OptionValue) => {
  emit('update:modelValue', value)
  closeDropdown()
}

// Click Outside Logic
const handleClickOutside = (event: MouseEvent) => {
  if (wrapperRef.value && !wrapperRef.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('click', handleClickOutside)
  }
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', handleClickOutside)
  }
})
</script>

<template>
  <div class="w-full relative" ref="wrapperRef">
    
    <label v-if="label" class="block text-xs font-bold text-nf-softblack dark:text-neutral-400 uppercase tracking-wide mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div 
      @click="toggleDropdown"
      class="relative w-full px-4 py-3 border rounded-sm bg-white dark:bg-neutral-800 flex items-center justify-between cursor-pointer transition-colors"
      :class="[
        // Logic Error vs Normal
        error 
          ? 'border-red-500 focus:ring-red-500' 
          : isOpen 
            ? 'border-nf-blue ring-1 ring-nf-blue' 
            : 'border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600',

        // Logic Disabled
        disabled ? 'bg-neutral-100 dark:bg-neutral-900 cursor-not-allowed opacity-70' : ''
      ]"
    >
      <span v-if="selectedLabel" class="text-sm text-nf-semiblack dark:text-white truncate">
        {{ selectedLabel }}
      </span>
      <span v-else class="text-sm text-neutral-400 truncate">
        {{ placeholder || 'Pilih opsi...' }}
      </span>

      <span class="ml-2 flex items-center text-neutral-400 transition-transform duration-200" :class="isOpen ? 'rotate-180' : ''">
        <Icon name="heroicons:chevron-down" size="16" />
      </span>
    </div>

    <div 
      v-if="isOpen"
      class="absolute left-0 mt-1 w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-sm shadow-xl z-[60] overflow-hidden animate-fade-in-down"
    >
      
      <div class="p-2 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50">
        <div class="relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
            <Icon name="heroicons:magnifying-glass" size="16" />
          </span>
          <input 
            ref="searchInputRef"
            v-model="searchQuery"
            type="text" 
            placeholder="Cari..." 
            class="block w-full pl-9 pr-3 py-1.5 text-xs border border-neutral-300 dark:border-neutral-600 rounded-sm bg-white dark:bg-neutral-900 text-nf-semiblack dark:text-white focus:outline-none focus:border-nf-blue focus:ring-1 focus:ring-nf-blue"
            @click.stop
          >
        </div>
      </div>

      <ul class="max-h-60 overflow-y-auto custom-scrollbar">
        <li 
          v-for="opt in filteredOptions" 
          :key="String(opt.value)"
          @click="selectOption(opt.value)"
          class="px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center justify-between group"
          :class="modelValue === opt.value 
            ? 'bg-blue-50 dark:bg-blue-900/20 text-nf-blue font-bold' 
            : 'text-nf-semiblack dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'"
        >
          <span>{{ opt.label }}</span>
          
          <Icon v-if="modelValue === opt.value" name="heroicons:check" size="16" class="text-nf-blue" />
        </li>

        <li v-if="filteredOptions.length === 0" class="px-4 py-6 text-center text-neutral-400 text-xs italic">
          <div class="flex flex-col items-center gap-1">
             <Icon name="heroicons:face-frown" size="20" class="text-neutral-300" />
             <span>Tidak ada hasil untuk "{{ searchQuery }}"</span>
          </div>
        </li>
      </ul>

    </div>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500">{{ helpText }}</p>
    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>

  </div>
</template>

<style scoped>
/* Animasi Muncul Dropdown */
.animate-fade-in-down {
  animation: fadeInDown 0.15s ease-out;
}
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background-color: #CBD5E1; border-radius: 4px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #475569; }
</style>

<!-- contoh penggunaan -->

<!-- // Contoh Data Dummy
const teachers = [
  { value: 101, label: 'Budi Santoso, S.Pd' },
  { value: 102, label: 'Siti Aminah, M.Pd' },
  { value: 103, label: 'Dedi Corbuzier, S.Kom' }
]

const subjects = [
  'Matematika', 
  'Bahasa Indonesia', 
  'Fisika', 
  'Kimia', 
  'Biologi'
] -->

<!-- <NFCombobox
  v-model="form.homeroomTeacher"
  :options="teachersList"
  label="Wali Kelas"
  placeholder="Cari nama guru..."
  value-key="id"        
  label-key="fullname"
  :required="true"
  help-text="Ketik untuk mencari nama guru."
/> -->

<!-- aray sederhana -->
 <!-- <NFCombobox
  v-model="form.favoriteSubject"
  :options="['Matematika', 'Bahasa Inggris', 'Fisika', 'Sejarah']"
  label="Mata Pelajaran Favorit"
  placeholder="Cari mapel..."
/> -->