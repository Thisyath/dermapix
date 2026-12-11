<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <section id="edukasi" class="bg-white">
    <div class="container-page section-pad space-y-6">
      <div class="max-w-[690px] space-y-2">
        <h2
          class="font-display text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-text-primary md:text-3xl"
        >
          Apa Itu Lesi Kulit?
        </h2>
        <p class="text-base leading-[1.6] text-text-secondary">
          Lesi kulit adalah bercak, benjolan, atau bagian kulit yang tampak berbeda dari sekitarnya.
          Sebagian lesi jinak; sebagian lain perlu diperiksa lebih awal.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div class="panel space-y-2">
          <div class="icon-box">
            <AppIcon name="buku" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Kenali perubahan pada kulit
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            Amati bercak atau benjolan baru. Perhatikan pula perubahan pada lesi yang sudah ada.
          </p>
        </div>

        <div class="panel space-y-2">
          <div class="icon-box">
            <AppIcon name="info" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Jinak, pra-kanker, dan ganas
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            Lesi jinak bukan kanker. Lesi pra-kanker dapat berkembang. Foto saja tidak cukup untuk
            membedakannya dari lesi ganas.
          </p>
        </div>

        <div class="panel space-y-2">
          <div class="icon-box">
            <AppIcon name="matahari" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Faktor yang berkaitan
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            Paparan UV, usia, faktor genetik, atau cedera dapat berperan, tergantung jenis lesinya.
          </p>
        </div>
      </div>

      <div class="space-y-2 rounded-xl border border-border-default bg-white p-4">
        <h3 class="text-base font-semibold leading-[1.6] text-text-primary">
          Tujuh kelas yang dibahas
        </h3>
        <p class="text-sm leading-[1.6] text-text-secondary">
          AKIEC - Keratosis Aktinik dan Karsinoma Intraepitelial; BCC - Kanker Sel Basal; BKL -
          Keratosis Jinak; DF - Dermatofibroma; MEL - Melanoma; NV - Tahi Lalat Jinak (Nevi); VASC -
          Lesi Pembuluh Darah.
        </p>
      </div>

      <div class="flex gap-3 rounded-xl bg-soft-yellow p-4">
        <AppIcon name="info" class="mt-0.5 h-6 w-6 shrink-0" />
        <div class="space-y-1">
          <h3 class="text-[15px] font-semibold leading-[1.6] text-text-primary">
            Kapan perlu diperiksa
          </h3>
          <p class="text-[15px] leading-[1.6] text-text-primary">
            Periksakan lesi yang berubah, berdarah, atau tidak kunjung sembuh. Jangan gunakan foto
            contoh untuk mendiagnosis sendiri.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
