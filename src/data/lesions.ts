export interface Lesion {
  id: string
  code: string
  name: string
  nameId: string
  short: string
  description: string
  characteristics: string[]
  factors: string[]
  prevention: string
  consult: string
  risk: 'jinak' | 'prakanker' | 'kanker'
  riskLabel: string
  badgeBg: string
  badgeText: string
  image: string
}

export const LESIONS: Lesion[] = [
  {
    id: 'akiec',
    code: 'akiec',
    name: 'Actinic Keratoses and Intraepithelial Carcinoma',
    nameId: 'Keratosis Aktinik dan Karsinoma Intraepitelial',
    short: 'Bercak kasar dan bersisik di area yang sering terpapar matahari.',
    description:
      'Bercak kasar, bersisik, berwarna merah muda hingga coklat pada kulit yang terpapar matahari.',
    characteristics: [
      'Bercak kasar dan bersisik',
      'Warna merah muda hingga coklat',
      'Muncul pada area terpapar matahari (wajah, tangan, lengan)',
    ],
    factors: ['Paparan sinar UV/matahari jangka panjang', 'Usia tua', 'Kulit terang'],
    prevention: 'Gunakan tabir surya, hindari paparan matahari puncak, kenakan pakaian pelindung.',
    consult: 'Segera jika bercak berubah ukuran, warna, atau tekstur.',
    risk: 'prakanker',
    riskLabel: 'Pra-kanker',
    badgeBg: 'bg-warning-bg',
    badgeText: 'text-warning-text',
    image: '/images/akiec.png',
  },
  {
    id: 'bcc',
    code: 'bcc',
    name: 'Basal Cell Carcinoma',
    nameId: 'Kanker Sel Basal',
    short: 'Benjolan berkilau, bercak bersisik, atau luka yang tidak sembuh.',
    description: 'Benjolan berkilau (pearly bump), luka yang tidak sembuh, atau bercak merah bersisik.',
    characteristics: ['Benjolan berkilau', 'Luka yang tidak sembuh', 'Bercak merah bersisik', 'Tumbuh lambat'],
    factors: ['Paparan sinar UV', 'Genetik', 'Usia tua'],
    prevention: 'Lindungi kulit dari UV, periksa kulit secara rutin.',
    consult: 'Segera untuk pengangkatan medis.',
    risk: 'kanker',
    riskLabel: 'Ganas',
    badgeBg: 'bg-error-bg',
    badgeText: 'text-error-text',
    image: '/images/bcc.png',
  },
  {
    id: 'bkl',
    code: 'bkl',
    name: 'Benign Keratosis-like Lesions',
    nameId: 'Keratosis Jinak',
    short: 'Bercak kecokelatan atau gelap yang dapat terasa kasar atau seperti lilin.',
    description: 'Bercak coklat, hitam, atau abu-abu dengan permukaan kasar seperti "lumut" atau "lilin".',
    characteristics: ['Bercak coklat/hitam/abu-abu', 'Permukaan kasar', 'Sering disebut age spots'],
    factors: ['Penuaan kulit', 'Faktor genetik'],
    prevention: 'Tidak memerlukan pencegahan khusus; jaga kesehatan kulit.',
    consult: 'Hanya jika tampilan berubah (asimetri, warna tidak merata).',
    risk: 'jinak',
    riskLabel: 'Jinak',
    badgeBg: 'bg-success-bg',
    badgeText: 'text-success-text',
    image: '/images/bkl.png',
  },
  {
    id: 'df',
    code: 'df',
    name: 'Dermatofibroma',
    nameId: 'Dermatofibroma',
    short: 'Benjolan kecil dan keras yang sering muncul di tungkai.',
    description: 'Benjolan kecil, keras, berwarna coklat atau merah; biasanya muncul di kaki (betis).',
    characteristics: ['Benjolan kecil dan keras', 'Warna coklat atau merah', 'Sering di kaki/betis', 'Terasa keras saat ditekan'],
    factors: ['Gigitan serangga', 'Luka kecil', 'Tusukan'],
    prevention: 'Hindari trauma kulit bila memungkinkan.',
    consult: 'Hanya jika mengganggu atau untuk kepastian diagnosis.',
    risk: 'jinak',
    riskLabel: 'Jinak',
    badgeBg: 'bg-success-bg',
    badgeText: 'text-success-text',
    image: '/images/df.png',
  },
  {
    id: 'mel',
    code: 'mel',
    name: 'Melanoma',
    nameId: 'Melanoma',
    short: 'Lesi yang dapat berubah bentuk, warna, ukuran, atau tepinya.',
    description: 'Bercak asimetris dengan tepi tidak rata, warna bervariasi, diameter >6mm, berubah seiring waktu.',
    characteristics: ['Asimetris', 'Tepi tidak rata', 'Warna bervariasi', 'Diameter >6mm', 'Berubah seiring waktu (ABCDE)'],
    factors: ['Paparan sinar UV intens', 'Genetik', 'Tahi lalat yang berubah'],
    prevention: 'Hindari UV intens, gunakan tabir surya, periksa tahi lalat rutin.',
    consult: 'Segera jika ada perubahan pada tahi lalat.',
    risk: 'kanker',
    riskLabel: 'Ganas',
    badgeBg: 'bg-error-bg',
    badgeText: 'text-error-text',
    image: '/images/mel.png',
  },
  {
    id: 'nv',
    code: 'nv',
    name: 'Melanocytic Nevi',
    nameId: 'Tahi Lalat Jinak (Nevi)',
    short: 'Tahi lalat yang sering tampak simetris dan berwarna relatif seragam.',
    description: 'Bercak coklat kecil, simetris, tepi rata, warna seragam.',
    characteristics: ['Bercak coklat kecil', 'Simetris', 'Tepi rata', 'Warna seragam'],
    factors: ['Genetik', 'Paparan sinar matahari'],
    prevention: 'Pantau perubahan tahi lalat.',
    consult: 'Jika tahi lalat berubah (ABCDE).',
    risk: 'jinak',
    riskLabel: 'Jinak',
    badgeBg: 'bg-success-bg',
    badgeText: 'text-success-text',
    image: '/images/nv.png',
  },
  {
    id: 'vasc',
    code: 'vasc',
    name: 'Vascular Lesions',
    nameId: 'Lesi Pembuluh Darah',
    short: 'Bercak atau benjolan merah hingga ungu yang berasal dari pembuluh darah.',
    description: 'Bercak merah, ungu, atau biru; benjolan kecil (angioma) atau bercak datar.',
    characteristics: ['Bercak merah/ungu/biru', 'Benjolan kecil (angioma)', 'Bercak datar (hemangioma)'],
    factors: ['Genetik', 'Penuaan', 'Trauma'],
    prevention: 'Tidak memerlukan pencegahan khusus.',
    consult: 'Hanya jika mengganggu secara kosmetik atau sering berdarah.',
    risk: 'jinak',
    riskLabel: 'Jinak',
    badgeBg: 'bg-success-bg',
    badgeText: 'text-success-text',
    image: '/images/vasc.png',
  },
]