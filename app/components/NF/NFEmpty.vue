<script setup lang="ts">
interface Props {
  title?: string
  message?: string
  icon?: string
  actionLabel?: string   // Label tombol (jika ada)
  actionIcon?: string    // Icon tombol
}

withDefaults(defineProps<Props>(), {
  title: 'Data Tidak Ditemukan',
  message: 'Belum ada data yang tersedia untuk saat ini.',
  icon: 'heroicons:inbox', // Icon default (kotak kosong)
  actionLabel: '',
  actionIcon: 'heroicons:plus'
})

const emit = defineEmits(['action'])
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 px-4 text-center border-2 border-dashed border-neutral-100 dark:border-neutral-800 rounded-md bg-neutral-50/50 dark:bg-neutral-900/50">
    
    <div class="bg-white dark:bg-neutral-800 p-4 rounded-full shadow-sm mb-4">
      <Icon 
        :name="icon" 
        size="40" 
        class="text-neutral-400 dark:text-neutral-500" 
      />
    </div>

    <h3 class="text-lg font-bold text-nf-semiblack dark:text-white mb-1">
      {{ title }}
    </h3>
    <p class="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto mb-6 leading-relaxed">
      {{ message }}
    </p>

    <NFButton 
      v-if="actionLabel" 
      variant="primary" 
      :icon="actionIcon"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </NFButton>

    <slot name="action" />

  </div>
</template>


<!-- cara pakai dalam tabel -->
 <!-- <template>
  <NFCard>
    <NFDataTable 
      v-if="employees.length > 0" 
      :data="employees" 
      :columns="columns" 
    />

    <NFEmpty 
      v-else 
      title="Belum Ada Karyawan" 
      message="Silakan tambahkan data karyawan baru untuk memulai."
      action-label="Tambah Karyawan"
      @action="showCreateModal = true"
    />
  </NFCard>
</template> -->


<!-- hasil pencarian -->
 <!-- <template>
  <div v-if="filteredData.length === 0">
    <NFEmpty 
      icon="heroicons:magnifying-glass"
      title="Pencarian Tidak Ditemukan" 
      :message="`Tidak ada hasil untuk kata kunci '${searchQuery}'. Coba kata kunci lain.`"
    >
      <template #action>
        <NFButton variant="secondary" @click="searchQuery = ''">
          Reset Pencarian
        </NFButton>
      </template>
    </NFEmpty>
  </div>
</template> -->



<!-- pemakaian jika state error -->
 <!-- <template>
  <NFEmpty 
    icon="heroicons:exclamation-triangle"
    title="Gagal Memuat Data" 
    message="Terjadi kesalahan pada server. Silakan coba beberapa saat lagi."
    action-label="Coba Lagi"
    action-icon="heroicons:arrow-path"
    @action="fetchData"
  />
</template> -->