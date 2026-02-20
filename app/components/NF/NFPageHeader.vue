<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mb-8">
    <h1 class="text-3xl font-bold text-nf-semiblack dark:text-white">{{ title }}</h1>
    <p v-if="subtitle" class="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
      {{ subtitle }}
    </p>
    <div v-if="$slots.actions" class="mt-4 md:mt-0 md:absolute md:top-0 md:right-0">
      <slot name="actions" />
    </div>
  </div>
</template>


<!-- cara pemakaian -->
   <!-- <NFPageHeader 
      title="Dashboard" 
      subtitle="Ringkasan aktivitas sekolah hari ini" 
    /> -->