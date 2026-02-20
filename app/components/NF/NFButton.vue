<script setup lang="ts">
interface Props {
  // Jenis tampilan tombol
  variant?: 'primary' | 'secondary' | 'danger'
  
  // HTML Button type
  type?: 'button' | 'submit' | 'reset'
  
  // State
  loading?: boolean
  disabled?: boolean
  
  // Fitur Tambahan
  icon?: string
  block?: boolean // Jika true, lebar 100%
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  type: 'button',
  loading: false,
  disabled: false,
  block: false,
})

// Mapping Style berdasarkan Variant
const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-nf-blue hover:bg-blue-700 text-white shadow-sm border border-transparent'
    case 'secondary':
      return 'bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700'
    case 'danger':
      return 'bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400'
    default:
      return ''
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="font-bold py-2.5 px-6 rounded-sm transition-colors text-sm flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-nf-blue disabled:opacity-70 disabled:cursor-not-allowed"
    :class="[
      variantClasses,
      block ? 'w-full' : ''
    ]"
  >
    <Icon 
      v-if="loading" 
      name="heroicons:arrow-path" 
      class="animate-spin" 
      size="18" 
    />

    <Icon 
      v-else-if="icon" 
      :name="icon" 
      size="18" 
    />

    <slot>
      Submit
    </slot>
  </button>
</template>

<!-- cara penggunaan -->
 <!-- <section class="bg-white dark:bg-neutral-900 border border-nf-semiwhite dark:border-neutral-800 p-6 rounded-sm shadow-sm transition-colors">
  <h2 class="text-lg font-bold text-nf-semiblack dark:text-white mb-6 border-b border-neutral-100 dark:border-neutral-800 pb-2">
    4. Action Buttons
  </h2>
  
  <div class="flex flex-wrap gap-4 items-center">
    
    <NFButton 
      variant="primary" 
      icon="heroicons:paper-airplane"
      @click="saveData"
    >
      Simpan Data
    </NFButton>

    <NFButton 
      variant="secondary"
      @click="cancel"
    >
      Batal
    </NFButton>

    <NFButton 
      variant="danger" 
      icon="heroicons:trash"
      @click="deleteData"
    >
      Hapus
    </NFButton>

    <NFButton 
      :loading="true"
      variant="primary"
    >
      Memproses...
    </NFButton>

  </div>
</section> -->