<script setup lang="ts">
import { ref, watch, nextTick, onMounted } from 'vue'

interface Props {
  length?: number     // Jumlah digit (Default 6)
  modelValue: string  // Value gabungan ("123456")
  error?: boolean     // Status error (merah)
}

const props = withDefaults(defineProps<Props>(), {
  length: 6,
  modelValue: '',
  error: false
})

const emit = defineEmits(['update:modelValue', 'complete'])

// Array untuk menyimpan referensi DOM input
const inputRefs = ref<HTMLInputElement[]>([])
// Array untuk menyimpan nilai per digit
const digits = ref<string[]>(new Array(props.length).fill(''))

// Sinkronisasi awal (jika modelValue sudah ada isinya)
watch(() => props.modelValue, (newVal) => {
  if (newVal.length === props.length) {
    digits.value = newVal.split('')
  } else if (newVal === '') {
    digits.value = new Array(props.length).fill('')
  }
}, { immediate: true })

// --- LOGIC INPUT ---
const handleInput = (event: Event, index: number) => {
  const target = event.target as HTMLInputElement
  const val = target.value

  // 1. Pastikan hanya angka
  if (!/^\d*$/.test(val)) {
    digits.value[index] = ''
    return
  }

  // 2. Ambil karakter terakhir saja (jika user mengetik cepat)
  const lastChar = val.slice(-1)
  digits.value[index] = lastChar

  triggerUpdate()

  // 3. Pindah ke kotak berikutnya jika ada isi
  if (lastChar && index < props.length - 1) {
    inputRefs.value[index + 1]?.focus()
  }
}

// --- LOGIC BACKSPACE ---
const handleKeydown = (event: KeyboardEvent, index: number) => {
  if (event.key === 'Backspace') {
    // Jika kotak sekarang kosong, dan bukan kotak pertama -> Pindah ke belakang & Hapus
    if (!digits.value[index] && index > 0) {
      digits.value[index - 1] = ''
      inputRefs.value[index - 1]?.focus()
      triggerUpdate()
    } 
    // Jika kotak sekarang ada isi -> Hapus saja (fokus tetap)
    else {
      digits.value[index] = ''
      triggerUpdate()
    }
  }
}

// --- LOGIC PASTE (The Magic) ---
const handlePaste = (event: ClipboardEvent) => {
  event.preventDefault() // Stop paste default
  const pasteData = event.clipboardData?.getData('text') || ''
  
  // Ambil hanya angka
  const numbers = pasteData.replace(/\D/g, '').slice(0, props.length).split('')

  if (numbers.length > 0) {
    // Isi array digits
    numbers.forEach((num, i) => {
      digits.value[i] = num
    })
    
    triggerUpdate()

    // Fokus ke kotak terakhir yang terisi
    const nextFocusIndex = Math.min(numbers.length, props.length - 1)
    nextTick(() => {
      inputRefs.value[nextFocusIndex]?.focus()
    })
  }
}

// Helper untuk update v-model
const triggerUpdate = () => {
  const code = digits.value.join('')
  emit('update:modelValue', code)
  
  if (code.length === props.length) {
    emit('complete', code)
  }
}

// Helper Ref Function (Vue 3 style)
const setRef = (el: any, index: number) => {
  if (el) inputRefs.value[index] = el
}
</script>

<template>
  <div class="flex gap-2 sm:gap-4 justify-center">
    <input
      v-for="(digit, index) in length"
      :key="index"
      :ref="(el) => setRef(el, index)"
      type="text"
      inputmode="numeric"
      maxlength="1"
      class="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-none border outline-none transition-all shadow-sm focus:ring-2 focus:ring-offset-1 dark:bg-neutral-900 dark:text-white"
      :class="[
        error 
          ? 'border-red-500 text-red-600 focus:border-red-500 focus:ring-red-200' 
          : 'border-neutral-300 dark:border-neutral-700 text-nf-semiblack focus:border-nf-blue focus:ring-blue-100 dark:focus:ring-blue-900/30'
      ]"
      :value="digits[index]"
      @input="handleInput($event, index)"
      @keydown="handleKeydown($event, index)"
      @paste="handlePaste"
    />
  </div>
</template>


<!-- cara penggunaan -->
<!-- <script setup lang="ts">
const otpCode = ref('')
const isLoading = ref(false)
const isError = ref(false)
const timer = ref(60) // Timer hitung mundur

// Simulasi Timer
onMounted(() => {
  const interval = setInterval(() => {
    if (timer.value > 0) timer.value--
    else clearInterval(interval)
  }, 1000)
})

// Fungsi Verifikasi (Otomatis jalan saat OTP penuh)
const verifyOtp = (code: string) => {
  isLoading.value = true
  isError.value = false // Reset error

  console.log('Verifying:', code)

  setTimeout(() => {
    if (code === '123456') {
      isLoading.value = false
      alert('Login Berhasil!')
      navigateTo('/dashboard')
    } else {
      isLoading.value = false
      isError.value = true // Trigger border merah
      // Opsional: Kosongkan input
      // otpCode.value = ''
    }
  }, 1500)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 px-4">
    
    <NFCard class="w-full max-w-md text-center py-10">
      
      <div class="mb-6">
        <div class="w-16 h-16 bg-blue-50 text-nf-blue rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="heroicons:shield-check" size="32" />
        </div>
        <h1 class="text-2xl font-bold text-nf-semiblack dark:text-white">Verifikasi OTP</h1>
        <p class="text-sm text-neutral-500 mt-2">
          Masukkan 6 digit kode yang telah kami kirim ke WhatsApp <b>+62 812-xxxx-7890</b>
        </p>
      </div>

      <div class="mb-8">
        <NFOtpInput 
          v-model="otpCode" 
          :length="6" 
          :error="isError"
          @complete="verifyOtp" 
        />
        
        <p v-if="isError" class="text-xs text-red-500 mt-2 font-bold animate-pulse">
          Kode OTP salah. Silakan coba lagi.
        </p>
      </div>

      <div class="flex flex-col gap-4">
        <NFButton 
          block 
          variant="primary" 
          :loading="isLoading"
          :disabled="otpCode.length < 6"
          @click="verifyOtp(otpCode)"
        >
          Verifikasi Sekarang
        </NFButton>

        <p class="text-sm text-neutral-500">
          Tidak menerima kode? 
          <button 
            v-if="timer === 0" 
            class="text-nf-blue font-bold hover:underline"
          >
            Kirim Ulang
          </button>
          <span v-else class="font-bold text-neutral-400">
            {{ timer }}s
          </span>
        </p>
      </div>

    </NFCard>

  </div>
</template> -->