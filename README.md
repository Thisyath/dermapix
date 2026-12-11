# DermaPiX

Website edukasi deteksi dini lesi kulit (dermatologi) berbasis Vue 3 + Tailwind CSS.

## Struktur dan Komponen Wajib

| Komponen | Pemenuhan di DermaPiX (master) |
|---|---|
| Framework | Vue 3 (Composition API) |
| Styling | Tailwind CSS |
| Routing | Vue Router, 5 halaman: Home, About, Gallery, Contact, Detail |
| Komponen | 15+ komponen terpisah (Navbar, Footer, HeroSection, LesiCard, ContactForm, Modal, FAQAccordion, dll.) |
| Navigasi | Navbar berfungsi penuh |
| Responsif | Layout mobile, tablet, dan desktop |
| Interaktivitas | Form kontak + modal/FAQ accordion |
| Asset Visual | Gambar lesi lokal + ikon SVG |
| Layout | Flex/Grid Tailwind (tanpa `<table>` untuk layout utama) |

## Struktur Project (branch master)

```text
dermapix/
├─ public/
│  └─ images/
├─ src/
│  ├─ assets/
│  ├─ components/
│  ├─ data/
│  ├─ pages/
│  ├─ router/
│  ├─ styles/
│  ├─ App.vue
│  └─ main.ts
├─ docs/
├─ .env.example
├─ package.json
└─ vite.config.ts
```

## Menjalankan

```bash
npm install
cp .env.example .env   # isi VITE_EMAILJS_* (opsional untuk form kontak)
npm run dev
npm run build
```

## Catatan

- Branch `master`: website stabil, analisis foto simulasi, form kontak via EmailJS.
- Branch `implement-model`: integrasi model inferensi lokal (backend FastAPI).
