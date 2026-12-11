<script setup lang="ts">
import { LESIONS } from '@/data/lesions'
import LesiCard from '@/components/LesiCard.vue'
</script>

<template>
  <section class="container-page section-pad">
    <h1 class="font-display text-3xl font-bold text-text-primary">Daftar Lesi Kulit</h1>
    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <LesiCard v-for="l in LESIONS" :key="l.id" :lesion="l" />
    </div>
  </section>
</template>