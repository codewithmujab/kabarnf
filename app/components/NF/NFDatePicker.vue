<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  modelValue: string | null // Format YYYY-MM-DD
  label?: string
  placeholder?: string
  required?: boolean
  error?: string | null
  disabled?: boolean
  helpText?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  required: false,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

// --- STATE ---
const show = ref(false)
const view = ref<'dates' | 'years'>('dates') // Mode tampilan
const wrapperRef = ref<HTMLElement | null>(null)
const navDate = ref(new Date()) // Tanggal navigasi (bukan value terpilih)

// ID Unik untuk Label
const inputId = computed(() => props.id || `nf-date-${Math.random().toString(36).substr(2, 9)}`)

// --- FORMATTER ---
// Mengubah YYYY-MM-DD menjadi "20 Januari 2026"
const formattedValue = computed(() => {
  if (!props.modelValue) return ''
  const date = new Date(props.modelValue)
  if (isNaN(date.getTime())) return props.modelValue
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
})

// --- LOGIC KALENDER ---
const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const daysShort = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const currentMonthName = computed(() => monthNames[navDate.value.getMonth()])
const currentYear = computed(() => navDate.value.getFullYear())

// Generate Grid Tanggal
const calendarDays = computed(() => {
  const year = navDate.value.getFullYear()
  const month = navDate.value.getMonth()
  
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  
  const days = []
  // Padding hari kosong
  for (let i = 0; i < firstDay; i++) days.push(null)
  // Hari aktif
  for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i))
  
  return days
})

// Generate Grid Tahun (12 tahun per halaman)
const yearRangeStart = computed(() => Math.floor(currentYear.value / 12) * 12)
const yearsList = computed(() => {
  const years = []
  for (let i = 0; i < 12; i++) {
    years.push(yearRangeStart.value + i)
  }
  return years
})

// --- ACTIONS ---

const openPicker = () => {
  if (props.disabled) return
  if (props.modelValue) {
    navDate.value = new Date(props.modelValue)
  }
  show.value = true
  view.value = 'dates'
}

const selectDate = (date: Date) => {
  // Konversi ke YYYY-MM-DD dengan aman (mengatasi masalah Timezone)
  const offset = date.getTimezoneOffset()
  const localDate = new Date(date.getTime() - (offset * 60 * 1000))
  const val = localDate.toISOString().split('T')[0]
  
  emit('update:modelValue', val)
  show.value = false
}

const selectYear = (year: number) => {
  navDate.value = new Date(year, navDate.value.getMonth(), 1)
  view.value = 'dates' // Kembali ke mode tanggal
}

const changeMonth = (step: number) => {
  navDate.value = new Date(navDate.value.getFullYear(), navDate.value.getMonth() + step, 1)
}

const changeYearPage = (step: number) => {
  navDate.value = new Date(navDate.value.getFullYear() + (step * 12), navDate.value.getMonth(), 1)
}

// Helpers
const isSelected = (date: Date) => {
  if (!props.modelValue) return false
  const selected = new Date(props.modelValue)
  return date.getDate() === selected.getDate() &&
         date.getMonth() === selected.getMonth() &&
         date.getFullYear() === selected.getFullYear()
}

const isToday = (date: Date) => {
  const today = new Date()
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear()
}

// Click Outside
const handleClickOutside = (event: MouseEvent) => {
  if (wrapperRef.value && !wrapperRef.value.contains(event.target as Node)) {
    show.value = false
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
    
    <label 
      v-if="label" 
      :for="inputId"
      class="block text-xs font-bold text-nf-softblack uppercase tracking-wide mb-2 dark:text-neutral-400"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <div class="relative cursor-pointer" @click="openPicker">
      <span class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
        <Icon name="heroicons:calendar-days" size="20" />
      </span>
      
      <input 
        :id="inputId"
        type="text" 
        readonly 
        :value="formattedValue" 
        :placeholder="placeholder || 'Pilih tanggal...'"
        :disabled="disabled"
        class="block w-full pl-10 pr-4 py-3 border rounded-sm text-nf-semiblack dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 transition-colors text-sm cursor-pointer"
        :class="[
          // Error vs Normal
          error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
            : 'border-neutral-300 dark:border-neutral-700 focus:border-nf-blue focus:ring-nf-blue',
          
          // Disabled State
          disabled ? 'bg-neutral-100 dark:bg-neutral-900 cursor-not-allowed opacity-70' : 'bg-white dark:bg-neutral-800'
        ]"
      >
      
      <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-neutral-400">
        <Icon name="heroicons:chevron-down" size="16" />
      </div>
    </div>

    <div 
      v-if="show" 
      class="absolute left-0 mt-1 w-72 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-sm shadow-xl z-[60] p-4 animate-fade-in-down"
    >
      
      <div v-if="view === 'dates'">
        <div class="flex justify-between items-center mb-4">
          <button type="button" @click.stop="changeMonth(-1)" class="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-sm text-neutral-500">
            <Icon name="heroicons:chevron-left" size="20" />
          </button>
          
          <button type="button" @click.stop="view = 'years'" class="text-sm font-bold text-nf-semiblack dark:text-white hover:text-nf-blue transition-colors">
            {{ currentMonthName }} {{ currentYear }}
          </button>
          
          <button type="button" @click.stop="changeMonth(1)" class="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-sm text-neutral-500">
            <Icon name="heroicons:chevron-right" size="20" />
          </button>
        </div>

        <div class="grid grid-cols-7 mb-2">
          <div v-for="d in daysShort" :key="d" class="text-center text-xs font-bold text-neutral-400 mb-2">
            {{ d }}
          </div>
          
          <template v-for="(day, idx) in calendarDays" :key="idx">
            <div v-if="!day" class="h-9"></div> 
            <button 
              v-else 
              type="button"
              @click.stop="selectDate(day)"
              class="h-9 w-9 text-sm rounded-sm flex items-center justify-center transition-colors relative"
              :class="[
                isSelected(day) 
                  ? 'bg-nf-blue text-white font-bold' 
                  : 'text-nf-semiblack dark:text-neutral-200 hover:bg-blue-50 dark:hover:bg-neutral-800',
                
                isToday(day) && !isSelected(day) ? 'text-nf-blue font-bold border border-nf-blue' : ''
              ]"
            >
              {{ day.getDate() }}
            </button>
          </template>
        </div>
      </div>

      <div v-else>
        <div class="flex justify-between items-center mb-4">
          <button type="button" @click.stop="changeYearPage(-1)" class="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-sm text-neutral-500">
            <Icon name="heroicons:chevron-double-left" size="20" />
          </button>
          <span class="text-sm font-bold text-nf-semiblack dark:text-white">
            {{ yearRangeStart }} - {{ yearRangeStart + 11 }}
          </span>
          <button type="button" @click.stop="changeYearPage(1)" class="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-sm text-neutral-500">
            <Icon name="heroicons:chevron-double-right" size="20" />
          </button>
        </div>

        <div class="grid grid-cols-4 gap-2">
          <button 
            v-for="year in yearsList" 
            :key="year"
            type="button"
            @click.stop="selectYear(year)"
            class="py-2 text-sm rounded-sm hover:bg-blue-50 dark:hover:bg-neutral-800 transition-colors"
            :class="year === currentYear ? 'bg-nf-blue text-white font-bold hover:!bg-blue-700' : 'text-neutral-600 dark:text-neutral-300'"
          >
            {{ year }}
          </button>
        </div>
      </div>

    </div>

    <p v-if="helpText && !error" class="mt-2 text-xs text-neutral-500">{{ helpText }}</p>
    <p v-if="error" class="mt-2 text-xs text-red-500 flex items-center gap-1 animate-pulse">
      <Icon name="heroicons:exclamation-circle" size="12" />
      {{ error }}
    </p>

  </div>
</template>

<style scoped>
.animate-fade-in-down {
  animation: fadeInDown 0.2s ease-out;
}
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

<!-- cara penggunaan -->
<!-- input tgl lahir wajib -->
<!-- <NFDatePicker
  v-model="form.birthdate"
  label="Tanggal Lahir"
  placeholder="Pilih tanggal lahir"
  :required="true"
/>

// Input Tanggal dengan Validasi Error
<NFDatePicker
  v-model="form.startDate"
  label="Mulai Bekerja"
  :error="errors.startDate" 
  help-text="Pilih tanggal mulai kontrak."
/> -->