<script setup lang="ts">
// Middleware inline untuk redirect
definePageMeta({
  middleware: [
    function (to, from) {
      return navigateTo('/articlesx')
    }
  ]
})
</script>

<template>
  <div>Memuat Dashboard...</div>
</template>