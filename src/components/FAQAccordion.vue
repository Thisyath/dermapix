<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  question: string
  answer: string
}>()

const open = ref(false)
</script>

<template>
  <div class="rounded-xl border border-border-default">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-base font-semibold text-text-primary focus:outline-none focus:ring-2 focus:ring-muted-blue"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ question }}</span>
      <AppIcon
        name="chevron"
        class="h-6 w-6 shrink-0 transition-transform duration-250"
        :class="open ? 'rotate-180' : ''"
      />
    </button>
    <div
      class="overflow-hidden transition-all duration-250"
      :style="{ maxHeight: open ? '500px' : '0px' }"
    >
      <p class="px-4 pb-4 pt-2 text-sm leading-[1.6] text-text-secondary">{{ answer }}</p>
    </div>
  </div>
</template>
