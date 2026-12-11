<script setup lang="ts">
import type { Lesion } from '@/data/lesions'
import { ref } from 'vue'

const props = defineProps<{ lesion: Lesion }>()
const expanded = ref(false)
</script>

<template>
  <article
    class="group flex flex-col gap-3 rounded-xl border border-border-default bg-white p-4 shadow-card transition-all duration-250 hover:-translate-y-0.5 hover:shadow-card-hover"
  >
    <div class="aspect-[4/3] overflow-hidden rounded-lg bg-off-white">
      <img
        :src="lesion.image"
        :alt="lesion.nameId"
        class="h-full w-full object-cover"
        loading="lazy"
      />
    </div>

    <span
      class="inline-flex w-fit items-center rounded-full px-2 py-1 text-xs font-semibold leading-[1.6]"
      :class="lesion.badgeBg"
    >
      <span :class="lesion.badgeText">{{ lesion.riskLabel }}</span>
      <span class="pl-1 text-text-primary">· {{ lesion.code.toUpperCase() }}</span>
    </span>

    <h3 class="font-display text-lg font-semibold leading-[1.25] text-text-primary">
      {{ lesion.nameId }}
    </h3>
    <p class="text-[15px] leading-[1.5] text-text-secondary">{{ lesion.short }}</p>

    <div class="mt-auto pt-1">
      <button
        type="button"
        class="inline-flex h-11 items-center justify-center rounded-lg border border-muted-blue bg-white px-3 text-sm font-semibold text-link-blue transition-colors hover:bg-off-white focus:outline-none focus:ring-2 focus:ring-muted-blue focus:ring-offset-2"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        {{ expanded ? 'Tutup Detail' : 'Pelajari Lebih Lanjut' }}
      </button>
    </div>

    <div v-show="expanded" class="space-y-3 border-t border-border-default pt-3">
      <p class="text-sm leading-[1.6] text-text-primary">{{ lesion.description }}</p>
      <div>
        <h4 class="mb-1 text-sm font-semibold text-text-primary">Karakteristik</h4>
        <ul class="list-disc space-y-1 pl-5 text-sm leading-[1.6] text-text-secondary">
          <li v-for="c in lesion.characteristics" :key="c">{{ c }}</li>
        </ul>
      </div>
      <div>
        <h4 class="mb-1 text-sm font-semibold text-text-primary">Faktor terkait</h4>
        <p class="text-sm leading-[1.6] text-text-secondary">{{ lesion.factors.join(', ') }}</p>
      </div>
      <div>
        <h4 class="mb-1 text-sm font-semibold text-text-primary">Pencegahan</h4>
        <p class="text-sm leading-[1.6] text-text-secondary">{{ lesion.prevention }}</p>
      </div>
      <div>
        <h4 class="mb-1 text-sm font-semibold text-text-primary">Kapan konsultasi</h4>
        <p class="text-sm leading-[1.6] text-text-secondary">{{ lesion.consult }}</p>
      </div>
    </div>
  </article>
</template>
