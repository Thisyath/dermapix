<script setup lang="ts">
import { ref } from 'vue'
import InputField from '@/components/InputField.vue'
import Button from '@/components/Button.vue'

const name = ref('')
const email = ref('')
const message = ref('')
const errors = ref<{ name?: string; email?: string; message?: string }>({})
const submitted = ref(false)

function validate() {
  const e: typeof errors.value = {}
  if (!name.value.trim()) e.name = 'Nama wajib diisi.'
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) e.email = 'Email tidak valid.'
  if (message.value.trim().length < 10) e.message = 'Pesan minimal 10 karakter.'
  errors.value = e
  return Object.keys(e).length === 0
}

function submit() {
  if (!validate()) return
  submitted.value = true
  name.value = ''
  email.value = ''
  message.value = ''
  errors.value = {}
}
</script>

<template>
  <form class="card space-y-3" @submit.prevent="submit">
    <h3 class="font-display text-xl font-semibold leading-[1.25] text-text-primary">
      Masukan dan Kontak
    </h3>
    <InputField
      id="cf-name"
      label="Nama Lengkap"
      v-model="name"
      placeholder="Contoh: Rian Pratama"
      :error="errors.name"
    />
    <InputField
      id="cf-email"
      label="Alamat Email"
      type="email"
      v-model="email"
      placeholder="nama@domain.com"
      :error="errors.email"
    />
    <div>
      <label for="cf-msg" class="mb-2 block text-sm font-semibold text-text-primary">
        Pertanyaan atau Masukan
      </label>
      <textarea
        id="cf-msg"
        v-model="message"
        placeholder="Tuliskan masukan..."
        rows="3"
        class="h-24 w-full resize-none rounded-lg border border-border-default px-3 py-3 text-base leading-[1.6] text-text-primary placeholder:text-text-secondary focus:border-muted-blue focus:outline-none focus:ring-2 focus:ring-muted-blue/20"
        :class="errors.message ? 'border-error' : ''"
      />
      <p v-if="errors.message" class="mt-1 text-xs text-error">{{ errors.message }}</p>
    </div>
    <Button type="submit" variant="primary" class="w-full">Kirim Tanggapan</Button>
    <p v-if="submitted" class="text-sm text-success">
      Pesan tercatat (simulasi). Prototipe tidak mengirim ke server. Terima kasih!
    </p>
  </form>
</template>
