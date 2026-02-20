<script setup lang="ts">
const nuxtApp = useNuxtApp()
const isLoading = ref(false)

// Logic: Tampilkan Spinner saat navigasi dimulai, sembunyikan saat selesai
nuxtApp.hook('page:start', () => {
  isLoading.value = true
})

nuxtApp.hook('page:finish', () => {
  // Sedikit delay agar tidak "kedip" terlalu cepat jika koneksi ngebut
  setTimeout(() => {
    isLoading.value = false
  }, 300) 
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    
   <div 
      v-if="isLoading" 
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-white/80 backdrop-blur-sm transition-opacity duration-300"
    >
      <div class="flex flex-col items-center gap-4">
        <div class="animate-spin h-14 w-14 border-4 border-gray-200 border-t-green-600 border-l-green-600 rounded-none"></div>
        
        <p class="text-xs font-bold text-gray-900 uppercase tracking-widest animate-pulse">
          Loading...
        </p>
      </div>
    </div>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    
  </div>
</template>

<style>
/* TRANSISI HALAMAN */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease-out;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* SCROLLBAR CUSTOM */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #CBD5E1; 
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94A3B8; 
}
</style>