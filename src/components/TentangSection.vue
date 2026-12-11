<script setup lang="ts">
import FAQAccordion from '@/components/FAQAccordion.vue'
import ContactForm from '@/components/ContactForm.vue'

const faqs = [
  { q: 'Apakah DermaPiX dapat mendiagnosis penyakit kulit?', a: 'Tidak. DermaPiX adalah media edukasi. Hasil analisis bersifat simulasi dan bukan diagnosis medis.' },
  { q: 'Kapan lesi kulit perlu diperiksa?', a: 'Periksakan lesi yang berubah, berdarah, atau tidak kunjung sembuh kepada tenaga medis.' },
  { q: 'Apakah foto saya disimpan di server?', a: 'Tidak. Pada prototipe ini foto diproses lokal dan tidak disimpan.' },
]

const references = [
  {
    title: 'American Academy of Dermatology',
    description: 'Tanda ABCDE pada melanoma',
    href: 'https://www.aad.org/public/diseases/skin-cancer/find/at-risk/abcdes',
  },
  {
    title: 'DermNet',
    description: 'Lesi kulit, tumor, dan kanker',
    href: 'https://dermnetnz.org/topics/skin-lesions-tumours-and-cancers',
  },
  {
    title: 'Zenodo · DermaMNIST-C',
    description: 'Dataset penelitian, 7 kelas lesi',
    href: 'https://zenodo.org/records/11101338',
  },
]
</script>

<template>
  <section id="tentang" class="bg-white">
    <div class="container-page section-pad space-y-6">
      <div class="max-w-[690px] space-y-2">
        <h2
          class="font-display text-2xl font-semibold leading-[1.3] tracking-[-0.02em] text-text-primary md:text-3xl"
        >
          Tentang DermaPiX
        </h2>
        <p class="text-base leading-[1.6] text-text-secondary">
          DermaPiX adalah media edukasi lesi kulit. Pelajari sumber rujukannya atau sampaikan masukan
          tentang materi.
        </p>
      </div>

      <div class="grid items-start gap-6 md:grid-cols-2">
        <div class="panel space-y-3">
          <h3 class="font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-text-primary">
            Tujuan proyek & batasan
          </h3>
          <p class="text-base leading-[1.6] text-text-secondary">
            DermaPiX adalah proyek akademis klasifikasi tujuh kelas lesi pada DermaMNIST-C. Model hybrid
            ResNet50 + fitur LAB/ITA dan LBP/GLCM mencapai Macro-F1 0,7891 pada set uji, bukan bukti
            validasi klinis.
          </p>
          <p class="text-base leading-[1.6] text-text-secondary">
            Prototipe tidak mengambil foto dari kamera secara nyata, tidak mengunggah foto ke server, dan
            tidak menyimpan riwayat.
          </p>
        </div>

        <div class="panel space-y-3">
          <h3 class="font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-text-primary">
            Referensi medis dan dataset
          </h3>
          <div class="space-y-3">
            <a
              v-for="r in references"
              :key="r.title"
              :href="r.href"
              target="_blank"
              rel="noopener noreferrer"
              class="block rounded-lg border border-border-default bg-white p-3 transition-colors hover:bg-off-white"
            >
              <p class="font-display text-lg font-semibold text-link-blue">{{ r.title }}</p>
              <p class="mt-1 text-sm leading-[1.6] text-text-secondary">{{ r.description }}</p>
            </a>
          </div>
        </div>
      </div>

      <div class="grid items-start gap-6 md:grid-cols-2">
        <div class="card space-y-3">
          <h3 class="font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-text-primary">
            Pertanyaan umum
          </h3>
          <div class="space-y-3">
            <FAQAccordion v-for="(f, i) in faqs" :key="i" :question="f.q" :answer="f.a" />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  </section>
</template>
