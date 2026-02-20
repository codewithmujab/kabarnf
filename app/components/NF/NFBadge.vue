<script setup lang="ts">
interface Props {
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'gray'
  dot?: boolean // Apakah mau pakai titik kecil?
}

withDefaults(defineProps<Props>(), {
  color: 'gray',
  dot: false
})
</script>

<template>
  <span 
    class="inline-flex items-center px-2.5 py-0.5 rounded-none text-xs font-bold capitalize transition-colors"
    :class="{
      'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300': color === 'blue',
      'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300': color === 'green',
      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300': color === 'red',
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300': color === 'yellow',
      'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300': color === 'gray',
    }"
  >
    <svg v-if="dot" class="mr-1.5 h-2 w-2" :class="{
      'text-blue-400': color === 'blue',
      'text-green-400': color === 'green',
      'text-red-400': color === 'red',
      'text-yellow-400': color === 'yellow',
      'text-gray-400': color === 'gray',
    }" fill="currentColor" viewBox="0 0 8 8">
      <circle cx="4" cy="4" r="3" />
    </svg>
    
    <slot></slot>
  </span>
</template>


<!-- cara penggunaan -->
 <!-- <NFBadge color="green" :dot="true">Active</NFBadge>
<NFBadge color="red">Rejected</NFBadge>
<NFBadge color="yellow">Pending</NFBadge> -->