<script setup lang="ts">
import Button from '@/components/Button.vue'
</script>

<template>
  <section id="beranda" class="bg-light-aqua">
    <div
      class="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,588px)_minmax(0,588px)] lg:items-center lg:justify-between lg:gap-10 lg:pb-16 lg:pt-28"
    >
      <div class="flex max-w-[588px] flex-col gap-4 text-left">
        <h1
          class="max-w-[510px] font-display text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-4xl"
        >
          Kenali Lesi Kulit dan Tanda yang Perlu Diperiksa
        </h1>
        <p class="max-w-[540px] text-lg leading-[1.6] text-text-primary">
          Pelajari tujuh jenis lesi kulit, bagaimana tampilannya pada berbagai rona kulit, dan kapan
          perlu berkonsultasi.
        </p>
        <div class="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="#lesi" variant="primary" class="w-full sm:w-auto">Pelajari Lesi Kulit</Button>
          <Button href="#analisis" variant="cta" class="w-full sm:w-auto">Coba Analisis</Button>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-[540px] pb-4 pr-1">
        <div
          class="absolute -left-1 -top-2 h-[76%] w-[88%] rounded-3xl bg-soft-yellow/[0.76]"
          aria-hidden="true"
        />
        <div
          class="absolute -bottom-3 -right-2 h-[82%] w-[92%] rounded-3xl bg-sky-blue/[0.78]"
          aria-hidden="true"
        />
        <div class="relative rounded-3xl bg-white p-2 shadow-xl-soft">
          <img
            src="/images/hero.png"
            alt="Ilustrasi edukasi lesi kulit pada berbagai rona kulit"
            class="aspect-[12/7] w-full rounded-2xl object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>
