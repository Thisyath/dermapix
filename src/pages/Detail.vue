<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LESIONS } from '@/data/lesions'

const route = useRoute()
const lesion = computed(() => LESIONS.find((l) => l.id === String(route.params.id)))
</script>

<template>
  <section class="container-page section-pad">
    <div v-if="lesion" class="card max-w-3xl">
      <h1 class="font-display text-3xl font-bold text-text-primary">{{ lesion.nameId }}</h1>
      <p class="mt-1 text-sm text-text-secondary">{{ lesion.code }} · {{ lesion.name }}</p>
      <img :src="lesion.image" :alt="lesion.nameId" class="mt-4 w-full rounded-xl object-cover" />
      <p class="mt-4 text-base text-text-primary">{{ lesion.description }}</p>
      <h2 class="mt-4 font-display text-xl font-semibold text-text-primary">Karakteristik</h2>
      <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-text-secondary">
        <li v-for="c in lesion.characteristics" :key="c">{{ c }}</li>
      </ul>
      <h2 class="mt-4 font-display text-xl font-semibold text-text-primary">Pencegahan</h2>
      <p class="mt-2 text-sm text-text-secondary">{{ lesion.prevention }}</p>
      <h2 class="mt-4 font-display text-xl font-semibold text-text-primary">Kapan konsultasi</h2>
      <p class="mt-2 text-sm text-text-secondary">{{ lesion.consult }}</p>
    </div>
    <div v-else class="card max-w-3xl">
      <h1 class="font-display text-2xl font-bold text-text-primary">Lesi tidak ditemukan</h1>
      <router-link to="/gallery" class="mt-4 inline-block text-muted-blue hover:underline">Kembali ke daftar</router-link>
    </div>
  </section>
</template>