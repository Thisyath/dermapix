<script setup lang="ts">
defineProps<{
  id: string
  label: string
  type?: string
  modelValue: string
  placeholder?: string
  error?: string
  disabled?: boolean
  helper?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="w-full">
    <label :for="id" class="mb-2 block text-sm font-semibold text-text-primary">{{ label }}</label>
    <input
      :id="id"
      :type="type || 'text'"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :aria-invalid="!!error"
      class="h-[50px] w-full rounded-lg border px-3 py-3 text-base text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-muted-blue/20 disabled:bg-off-white disabled:opacity-60"
      :class="error ? 'border-error focus:border-error' : 'border-border-default focus:border-muted-blue'"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="error" class="mt-1 text-xs text-error">{{ error }}</p>
    <p v-else-if="helper" class="mt-1 text-xs text-text-secondary">{{ helper }}</p>
  </div>
</template>
