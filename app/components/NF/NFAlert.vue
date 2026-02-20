<script setup lang="ts">
interface Props {
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  closable: false
})

const show = ref(true)

const classes = computed(() => {
  switch (props.type) {
    case 'info': return 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800'
    case 'success': return 'bg-green-50 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800'
    case 'warning': return 'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800'
    case 'error': return 'bg-red-50 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800'
    default: return ''
  }
})

const iconName = computed(() => {
  switch (props.type) {
    case 'info': return 'heroicons:information-circle'
    case 'success': return 'heroicons:check-circle'
    case 'warning': return 'heroicons:exclamation-triangle'
    case 'error': return 'heroicons:x-circle'
    default: return ''
  }
})
</script>

<template>
  <div v-if="show" class="p-4 rounded-none border flex gap-3 items-start" :class="classes">
    <Icon :name="iconName" class="w-5 h-5 mt-0.5 shrink-0" />
    <div class="flex-1 text-sm">
      <h3 v-if="title" class="font-bold mb-1">{{ title }}</h3>
      <div class="leading-relaxed opacity-90"><slot /></div>
    </div>
    <button v-if="closable" @click="show = false" class="hover:opacity-60 transition-opacity">
      <Icon name="heroicons:x-mark" class="w-4 h-4" />
    </button>
  </div>
</template>

<!-- cara penggunaan -->
 <!-- <NFAlert type="warning" title="Perhatian" :closable="true">
  Masa berlaku password Anda akan habis dalam 3 hari. Segera ganti password.
</NFAlert> -->