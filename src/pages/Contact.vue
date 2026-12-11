<script setup lang="ts">
import ContactForm from '@/components/ContactForm.vue'
</script>

<template>
  <section class="container-page section-pad">
    <h1 class="font-display text-3xl font-bold text-text-primary">Kontak</h1>
    <p class="mt-3 text-base text-text-secondary">Kirim pertanyaan atau masukan Anda.</p>
    <div class="mt-6 max-w-xl">
      <ContactForm />
    </div>
  </section>
</template>