<script setup lang="ts">
import Buku from '@/assets/icon/Buku.svg'
import Centang from '@/assets/icon/Centang.svg'
import Chevron from '@/assets/icon/Chevron.svg'
import Info from '@/assets/icon/Info.svg'
import Kamera from '@/assets/icon/Kamera.svg'
import Matahari from '@/assets/icon/Matahari.svg'
import Menu from '@/assets/icon/Menu.svg'
import Muat from '@/assets/icon/Muat.svg'
import Peringatan from '@/assets/icon/Peringatan.svg'
import Tutup from '@/assets/icon/Tutup.svg'
import Unggah from '@/assets/icon/Unggah.svg'

const icons = {
  buku: Buku,
  centang: Centang,
  chevron: Chevron,
  info: Info,
  kamera: Kamera,
  matahari: Matahari,
  menu: Menu,
  muat: Muat,
  peringatan: Peringatan,
  tutup: Tutup,
  unggah: Unggah,
} as const

export type IconName = keyof typeof icons

defineProps<{ name: IconName }>()
</script>

<template>
  <img :src="icons[name]" alt="" aria-hidden="true" class="inline-block shrink-0" />
</template>
