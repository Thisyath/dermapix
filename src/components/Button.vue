<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

type Variant = 'primary' | 'secondary' | 'cta'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    type?: 'button' | 'submit' | 'reset'
    href?: string
    disabled?: boolean
    loading?: boolean
    ariaLabel?: string
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
    loading: false,
  },
)

const variantClass: Record<Variant, string> = {
  primary: 'bg-muted-blue text-text-primary hover:bg-[#6A96BD] focus:ring-muted-blue',
  secondary:
    'bg-white text-link-blue border border-muted-blue hover:bg-off-white focus:ring-muted-blue',
  cta: 'bg-soft-yellow text-text-primary hover:bg-[#F0DD8A] focus:ring-muted-blue',
}
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled || loading"
    :aria-label="ariaLabel"
    :class="[
      'inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
      variantClass[props.variant],
    ]"
  >
    <AppIcon v-if="loading" name="muat" class="h-4 w-4 animate-spin" />
    <slot />
  </component>
</template>
