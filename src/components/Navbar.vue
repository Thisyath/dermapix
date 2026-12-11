<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

const mobileOpen = ref(false)
const current = ref('beranda')

const links = [
  { label: 'Beranda', to: '/#beranda', hash: 'beranda' },
  { label: 'Edukasi', to: '/#edukasi', hash: 'edukasi' },
  { label: 'Lesi Kulit', to: '/#lesi', hash: 'lesi' },
  { label: 'Pencegahan', to: '/#pencegahan', hash: 'pencegahan' },
  { label: 'Analisis Foto', to: '/#analisis', hash: 'analisis' },
  { label: 'Tentang', to: '/#tentang', hash: 'tentang' },
]

function syncHash() {
  const h = window.location.hash.replace('#', '')
  if (h) current.value = h
}

function setActive(hash: string) {
  current.value = hash
}

function closeMobile() {
  mobileOpen.value = false
}

onMounted(() => {
  syncHash()
  window.addEventListener('hashchange', syncHash)

  const ids = links.map((l) => l.hash)
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length) {
        const id = (visible[0].target as HTMLElement).id
        if (id && ids.includes(id)) current.value = id
      }
    },
    { rootMargin: '-80px 0px -55% 0px', threshold: 0 },
  )
  ids.forEach((id) => {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  })
  // simpan observer di closure; cleanup saat unmount via disconnect
  ;(window as any).__dermapixNavObserver = observer
})

onUnmounted(() => {
  window.removeEventListener('hashchange', syncHash)
  const obs = (window as any).__dermapixNavObserver as IntersectionObserver | undefined
  obs?.disconnect()
})
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-border-default bg-white">
    <nav class="container-page flex h-16 items-center justify-between">
      <router-link to="/" class="flex items-center" @click="closeMobile">
        <span class="font-display text-xl font-bold leading-none text-text-primary">DermaPiX</span>
      </router-link>

      <ul class="hidden items-center gap-6 lg:flex">
        <li v-for="l in links" :key="l.label">
          <router-link
            :to="l.to"
            :aria-current="current === l.hash ? 'true' : undefined"
            class="text-[15px] font-semibold transition-colors"
            :class="
              current === l.hash
                ? 'text-link-blue underline decoration-1 underline-offset-4'
                : 'text-text-primary hover:text-link-blue'
            "
            @click="setActive(l.hash)"
          >
            {{ l.label }}
          </router-link>
        </li>
      </ul>

      <button
        type="button"
        class="rounded-lg bg-off-white p-2 text-text-primary lg:hidden"
        aria-label="Buka menu"
        @click="mobileOpen = !mobileOpen"
      >
        <AppIcon :name="mobileOpen ? 'tutup' : 'menu'" class="h-6 w-6" />
      </button>
    </nav>

    <div v-if="mobileOpen" class="border-t border-border-default bg-white lg:hidden">
      <ul class="container-page flex flex-col gap-1 py-3">
        <li v-for="l in links" :key="l.label">
          <router-link
            :to="l.to"
            class="block rounded-lg px-3 py-2 text-[15px] font-semibold"
            :class="
              current === l.hash
                ? 'bg-off-white text-link-blue'
                : 'text-text-primary hover:bg-off-white'
            "
            @click="setActive(l.hash); closeMobile()"
          >
            {{ l.label }}
          </router-link>
        </li>
      </ul>
    </div>
  </header>
</template>
