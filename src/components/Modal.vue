<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const props = defineProps<{
  open: boolean
  title?: string
}>()

const emit = defineEmits<{
  close: []
}>()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-30 flex items-end justify-center bg-text-primary/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        @click.self="emit('close')"
      >
        <div
          class="w-full max-w-lg rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"
          role="dialog"
          aria-modal="true"
        >
          <div class="mb-4 flex items-center justify-between">
            <h3 class="font-display text-xl font-semibold text-text-primary">{{ title }}</h3>
            <button
              type="button"
              class="rounded-full p-1 text-text-secondary hover:bg-off-white"
              aria-label="Tutup"
              @click="emit('close')"
            >
              <AppIcon name="tutup" class="h-5 w-5" />
            </button>
          </div>
          <div class="max-h-[60vh] overflow-y-auto">
            <slot />
          </div>
          <div v-if="$slots.footer" class="mt-6 flex justify-end gap-3">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 250ms ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>