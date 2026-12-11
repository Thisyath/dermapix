<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { LESIONS } from '@/data/lesions'
import Button from '@/components/Button.vue'
import AppIcon from '@/components/AppIcon.vue'

const mode = ref<'idle' | 'camera' | 'upload'>('idle')
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const selectedFile = ref<File | null>(null)
const apiError = ref<string | null>(null)
const previewUrl = ref<string | null>(null)
const videoEl = ref<HTMLVideoElement | null>(null)
const stream = ref<MediaStream | null>(null)
const cameraError = ref<string | null>(null)
const uploadWarning = ref<string | null>(null)
const analyzing = ref(false)
const result = ref<{ lesion: (typeof LESIONS)[number]; score: number } | null>(null)

const fileInput = ref<HTMLInputElement | null>(null)

async function openCamera() {
  cameraError.value = null
  mode.value = 'camera'
  try {
    stream.value = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    if (videoEl.value) videoEl.value.srcObject = stream.value
  } catch (e) {
    cameraError.value = 'Kamera tidak tersedia atau izin ditolak. Gunakan unggah foto.'
    mode.value = 'idle'
  }
}

function capturePhoto() {
  if (!videoEl.value) return
  const canvas = document.createElement('canvas')
  canvas.width = videoEl.value.videoWidth
  canvas.height = videoEl.value.videoHeight
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.drawImage(videoEl.value, 0, 0)
  canvas.toBlob((blob) => {
    if (blob) selectedFile.value = new File([blob], 'capture.jpg', { type: 'image/jpeg' })
  }, 'image/jpeg')
  previewUrl.value = canvas.toDataURL('image/jpeg')
  stopCamera()
  mode.value = 'upload'
}

function stopCamera() {
  if (stream.value) {
    stream.value.getTracks().forEach((t) => t.stop())
    stream.value = null
  }
}

function triggerUpload() {
  fileInput.value?.click()
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  uploadWarning.value = null
  cameraError.value = null
  if (!file.type.startsWith('image/')) {
    uploadWarning.value = 'Format tidak didukung. Gunakan gambar JPG/PNG.'
    if (fileInput.value) fileInput.value.value = ''
    return
  }
  if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
    uploadWarning.value = 'Format tidak didukung. Gunakan gambar JPG/PNG.'
    if (fileInput.value) fileInput.value.value = ''
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    previewUrl.value = reader.result as string
    mode.value = 'upload'
  }
  reader.readAsDataURL(file)
  selectedFile.value = file
}

function resetPhoto() {
  previewUrl.value = null
  result.value = null
  mode.value = 'idle'
  uploadWarning.value = null
  selectedFile.value = null
  apiError.value = null
  if (fileInput.value) fileInput.value.value = ''
}

async function startAnalysis() {
  if (!previewUrl.value) return
  analyzing.value = true
  result.value = null
  apiError.value = null
  try {
    if (selectedFile.value) {
      const form = new FormData()
      form.append('file', selectedFile.value)
      const res = await fetch(`${apiUrl}/predict`, { method: 'POST', body: form })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const lesion = LESIONS.find((l) => l.code === data.code) || LESIONS[0]
      result.value = { lesion, score: Math.round(data.score) }
    } else {
      await new Promise((r) => setTimeout(r, 1500))
      const idx = Math.floor(Math.random() * LESIONS.length)
      result.value = { lesion: LESIONS[idx], score: 72 + Math.floor(Math.random() * 24) }
    }
  } catch (e) {
    apiError.value = 'Backend tidak tersedia; menampilkan hasil simulasi.'
    await new Promise((r) => setTimeout(r, 800))
    const idx = Math.floor(Math.random() * LESIONS.length)
    result.value = { lesion: LESIONS[idx], score: 72 + Math.floor(Math.random() * 24) }
  } finally {
    analyzing.value = false
  }
}

function analyzeAnother() {
  resetPhoto()
}

onBeforeUnmount(() => stopCamera())
</script>

<template>
  <section id="analisis" class="bg-off-white">
    <div class="container-page section-pad space-y-6">
      <div class="max-w-[690px] space-y-2">
        <h2
          class="font-display text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-text-primary md:text-3xl"
        >
          Analisis Lesi Kulit
        </h2>
        <p class="text-base leading-[1.6] text-text-secondary">
          Coba kamera atau unggah foto untuk melihat cara membaca hasilnya. Fitur ini hanya simulasi,
          bukan diagnosis medis.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:flex lg:items-start">
        <!-- Input -->
        <div class="card space-y-3 md:col-start-1 md:row-start-1 lg:w-[calc(50%-12px)] lg:flex-none">
          <h3 class="font-display text-xl font-semibold leading-[1.25] text-text-primary">
            Pilih sumber foto
          </h3>
          <p class="text-base leading-[1.5] text-text-secondary">
            Gunakan foto dari kamera atau pilih JPG/PNG dari perangkat.
          </p>

          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <span class="icon-box">
                <AppIcon name="kamera" class="h-6 w-6" />
              </span>
              <Button variant="primary" class="flex-1" @click="openCamera">Gunakan Kamera</Button>
            </div>
            <div class="flex items-center gap-2">
              <span class="icon-box">
                <AppIcon name="unggah" class="h-6 w-6" />
              </span>
              <Button variant="secondary" class="flex-1" @click="triggerUpload">Unggah Foto</Button>
            </div>
            <input ref="fileInput" type="file" class="hidden" @change="onFileChange" />
          </div>

          <p v-if="cameraError" class="text-sm text-error">{{ cameraError }}</p>
          <p v-if="apiError" class="text-sm text-warning-text">{{ apiError }}</p>
          <p
            v-if="uploadWarning"
            class="rounded-lg border border-warning-bg bg-warning-bg px-3 py-2 text-sm font-medium text-warning-text"
          >
            {{ uploadWarning }}
          </p>

          <!-- Camera view -->
          <div v-if="mode === 'camera' && !previewUrl" class="space-y-3">
            <video ref="videoEl" autoplay playsinline class="w-full rounded-xl bg-black" />
            <div class="flex flex-wrap gap-2">
              <Button variant="primary" @click="capturePhoto">Ambil Foto</Button>
              <Button variant="secondary" @click="stopCamera(); mode = 'idle'">Kembali</Button>
            </div>
          </div>

          <!-- Preview -->
          <div class="space-y-1 rounded-xl border border-dashed border-border-default bg-off-white p-4">
            <p class="text-[15px] font-semibold leading-[1.5] text-text-primary">Pratinjau foto</p>
            <template v-if="previewUrl">
              <img :src="previewUrl" alt="Pratinjau foto" class="mt-2 w-full rounded-xl object-cover" />
              <div class="mt-2 flex flex-wrap gap-2">
                <Button variant="secondary" @click="resetPhoto">Ganti Foto</Button>
                <Button variant="cta" :loading="analyzing" @click="startAnalysis">
                  Mulai Analisis
                </Button>
              </div>
            </template>
            <p v-else class="text-sm leading-[1.5] text-text-secondary">
              Foto muncul di sini sebelum analisis dimulai.
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-4 md:contents lg:flex lg:w-[calc(50%-12px)] lg:flex-none lg:flex-col">
        <!-- Guide -->
        <div class="card order-1 space-y-3 md:col-start-2 md:row-start-1 lg:order-2">
          <h3 class="font-display text-lg font-semibold leading-[1.3] text-text-primary">
            Panduan foto
          </h3>
          <ul class="space-y-2">
            <li class="flex gap-2">
              <AppIcon name="matahari" class="mt-0.5 h-6 w-6" />
              <span class="text-base leading-[1.6] text-text-secondary"
                >Gunakan cahaya alami yang merata, tanpa bayangan keras atau kilau blitz.</span
              >
            </li>
            <li class="flex gap-2">
              <AppIcon name="kamera" class="mt-0.5 h-6 w-6" />
              <span class="text-base leading-[1.6] text-text-secondary"
                >Pastikan lensa bersih dan area kulit terlihat jelas.</span
              >
            </li>
            <li class="flex gap-2">
              <AppIcon name="unggah" class="mt-0.5 h-6 w-6" />
              <span class="text-base leading-[1.6] text-text-secondary"
                >Untuk alur unggah, pilih gambar JPG atau PNG.</span
              >
            </li>
          </ul>
          <p class="text-sm leading-[1.6] text-text-secondary">
            Foto contoh tidak dikirim atau disimpan permanen. Analisis menggunakan model hybrid
            (ResNet50 + fitur klasik) melalui backend lokal; hasil bukan diagnosis medis.
          </p>
        </div>

        <!-- Result -->
        <div id="hasil-analisis" class="card order-2 space-y-3 md:col-span-2 md:row-start-2 lg:order-1">
          <h3
            class="font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-text-primary"
          >
            Hasil Analisis
          </h3>
          <div v-if="analyzing" class="flex items-center gap-3 text-text-secondary">
            <AppIcon name="muat" class="h-5 w-5 animate-spin" />
            Memproses...
          </div>

          <div v-else-if="result" class="space-y-4">
            <div class="inline-flex rounded-full bg-soft-yellow px-3 py-1 text-xs font-semibold text-text-primary">
              Contoh Hasil Simulasi
            </div>
            <div class="space-y-1">
              <p class="text-sm text-text-secondary">Prediksi utama</p>
              <p class="font-display text-xl font-semibold text-text-primary">
                {{ result.lesion.code }} — {{ result.lesion.nameId }}
              </p>
              <p class="text-sm leading-[1.6] text-text-secondary">{{ result.lesion.short }}</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-text-secondary">Skor keyakinan (simulasi)</p>
              <div class="h-3 w-full overflow-hidden rounded-full bg-off-white">
                <div
                  class="h-full rounded-full bg-muted-blue transition-all"
                  :style="{ width: result.score + '%' }"
                />
              </div>
              <p class="text-sm font-semibold text-text-primary">{{ result.score }}%</p>
            </div>
            <div class="space-y-1">
              <p class="text-sm text-text-secondary">Visualisasi</p>
              <img
                :src="previewUrl || ''"
                alt="Foto masukan"
                class="w-full rounded-xl object-cover"
              />
              <p class="text-xs text-text-secondary">
                Overlay segmentasi tidak tersedia pada simulasi.
              </p>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <Button href="#lesi" variant="primary">Pelajari Lesi Ini</Button>
              <Button variant="secondary" @click="analyzeAnother">Analisis Foto Lain</Button>
              <Button href="#edukasi" variant="secondary">Kembali ke Edukasi</Button>
            </div>
          </div>

          <p v-else class="text-sm leading-[1.6] text-text-secondary">
            Hasil akan muncul setelah Anda memilih foto dan memulai analisis. Contoh hasil memuat satu
            kategori, gambar dengan penanda, dan skor ilustratif.
          </p>
        </div>
        </div>
      </div>
    </div>
  </section>
</template>
