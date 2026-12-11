<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <section id="pencegahan" class="bg-white">
    <div class="container-page section-pad space-y-6">
      <div class="max-w-[690px] space-y-2">
        <h2
          class="font-display text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-text-primary md:text-3xl"
        >
          Pencegahan dan Konsultasi
        </h2>
        <p class="text-base leading-[1.6] text-text-secondary">
          Mulai dari kebiasaan yang mendukung kesehatan kulit, dan kenali perubahan yang perlu
          diperiksa.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div class="panel space-y-2">
          <div class="icon-box">
            <AppIcon name="matahari" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Tabir Surya
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            Gunakan tabir surya berspektrum luas SPF 30 atau lebih tinggi. Saat di luar ruangan,
            ulangi setelah dua jam, berenang, atau berkeringat.
          </p>
        </div>

        <div class="panel space-y-2">
          <div class="icon-box">
            <AppIcon name="info" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Perhatikan Perubahan Kulit
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            Perhatikan lesi yang baru muncul, berbeda dari lesi lain, tumbuh, berdarah, atau tidak
            sembuh. Gunakan pakaian pelindung dan cari tempat teduh saat matahari terik.
          </p>
        </div>

        <div class="panel space-y-2">
          <div class="icon-box bg-soft-yellow">
            <AppIcon name="peringatan" class="h-6 w-6" />
          </div>
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Kenali Aturan ABCDE
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            A: asimetri · B: batas tidak rata · C: warna beragam · D: diameter, terutama &gt;6 mm ·
            E: perubahan. Lesi yang lebih kecil juga perlu diperiksa bila berubah atau mencurigakan.
          </p>
        </div>
      </div>

      <div class="flex gap-3 rounded-xl bg-light-aqua p-4">
        <AppIcon name="info" class="mt-0.5 h-6 w-6 shrink-0" />
        <div class="space-y-1">
          <h3 class="text-[15px] font-semibold leading-[1.6] text-text-primary">
            Disclaimer medis
          </h3>
          <p class="text-[15px] leading-[1.6] text-text-primary">
            Materi DermaPiX bersifat edukatif. Informasi ini bukan diagnosis, rencana pengobatan,
            atau pengganti konsultasi dengan tenaga medis.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
