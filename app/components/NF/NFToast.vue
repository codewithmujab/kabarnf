<script setup lang="ts">
// Mengambil state dari composable yang baru kita buat
const { toasts, remove } = useNFToast()
</script>

<template>
  <Teleport to="body">
    <div class="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 w-full max-w-xs sm:max-w-md pointer-events-none px-4 sm:px-0">
      
      <TransitionGroup
        enter-active-class="transform ease-out duration-300 transition"
        enter-from-class="-translate-y-4 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0 -translate-y-4 scale-95"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto w-full rounded-sm shadow-xl border p-4 flex items-start gap-3 backdrop-blur-md transition-all bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800"
          :class="{
            'border-l-4 border-l-green-500': toast.type === 'success',
            'border-l-4 border-l-red-500': toast.type === 'error',
            'border-l-4 border-l-yellow-500': toast.type === 'warning',
            'border-l-4 border-l-blue-500': toast.type === 'info'
          }"
        >
          <div class="shrink-0 mt-0.5">
            <Icon v-if="toast.type === 'success'" name="heroicons:check-circle" class="w-6 h-6 text-green-500" />
            <Icon v-else-if="toast.type === 'error'" name="heroicons:x-circle" class="w-6 h-6 text-red-500" />
            <Icon v-else-if="toast.type === 'warning'" name="heroicons:exclamation-triangle" class="w-6 h-6 text-yellow-500" />
            <Icon v-else-if="toast.type === 'info'" name="heroicons:information-circle" class="w-6 h-6 text-blue-500" />
          </div>

          <div class="flex-1 min-w-0 text-left">
            <h3 class="text-sm font-bold text-neutral-900 dark:text-white leading-tight">
              {{ toast.title }}
            </h3>
            <p v-if="toast.message" class="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
              {{ toast.message }}
            </p>
          </div>

          <button @click="remove(toast.id)" class="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors">
            <Icon name="heroicons:x-mark" class="w-4 h-4" />
          </button>
        </div>
      </TransitionGroup>

    </div>
  </Teleport>
</template>

<!-- butuh composables useNFToast.ts -->
<!-- cara pakai -->
<!-- tambahkan <NFToast /> di dalam yout default.vue -->

<!-- contoh di component lain -->
<!-- <script setup lang="ts">
// 1. Panggil Composable
const toast = useNFToast()

const handleLogin = () => {
  try {
    // ... proses login ...
    
    // 2. Tampilkan Sukses
    toast.success('Login Berhasil', 'Selamat datang kembali, Pak Intan!')
    
  } catch (err) {
    // 3. Tampilkan Error
    toast.error('Login Gagal', 'Username atau password salah.')
  }
}
</script> -->