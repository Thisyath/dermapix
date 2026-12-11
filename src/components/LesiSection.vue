<script setup lang="ts">
import { LESIONS } from '@/data/lesions'
import LesiCard from '@/components/LesiCard.vue'
</script>

<template>
  <section id="lesi" class="bg-off-white">
    <div class="container-page section-pad space-y-6">
      <div class="max-w-[690px] space-y-2">
        <h2
          class="font-display text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-text-primary md:text-3xl"
        >
          Kenali 7 Kelas Lesi Kulit
        </h2>
        <p class="text-base leading-[1.6] text-text-secondary">
          Bandingkan contoh dermoskopi, karakteristik, dan kapan perlu berkonsultasi. Detail terbuka
          di halaman yang sama.
        </p>
      </div>

      <div class="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <LesiCard v-for="l in LESIONS" :key="l.id" :lesion="l" />
      </div>
    </div>
  </section>
</template>
