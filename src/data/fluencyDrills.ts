export interface MinimalPair {
  id: string;
  contrastLabel: string;
  wordA: string;
  ipaA: string;
  meaningA: string;
  wordB: string;
  ipaB: string;
  meaningB: string;
  tipId: string;
}

export interface FluencyTopic {
  id: string;
  category: 'Kehidupan Harian' | 'Teknologi & Karier' | 'Opini & IELTS';
  titleEn: string;
  titleId: string;
  guidingPoints: string[];
}

export const MINIMAL_PAIRS: MinimalPair[] = [
  {
    id: 'mp-1',
    contrastLabel: '/ɪ/ pendek vs /iː/ panjang',
    wordA: 'ship',
    ipaA: '/ʃɪp/',
    meaningA: 'kapal',
    wordB: 'sheep',
    ipaB: '/ʃiːp/',
    meaningB: 'domba',
    tipId: 'Tarik bibir tersenyum & tahan lebih lama untuk /iː/ ("sheep"); pendek & santai untuk /ɪ/ ("ship").',
  },
  {
    id: 'mp-2',
    contrastLabel: '/ɪ/ pendek vs /iː/ panjang',
    wordA: 'live',
    ipaA: '/lɪv/',
    meaningA: 'tinggal',
    wordB: 'leave',
    ipaB: '/liːv/',
    meaningB: 'berangkat / meninggalkan',
    tipId: '"I live here" (pendek) vs "I leave at 7" (panjang).',
  },
  {
    id: 'mp-3',
    contrastLabel: '/θ/ (lidah di gigi) vs /s/',
    wordA: 'think',
    ipaA: '/θɪŋk/',
    meaningA: 'berpikir',
    wordB: 'sink',
    ipaB: '/sɪŋk/',
    meaningB: 'tenggelam / wastafel',
    tipId: 'Keluarkan sedikit ujung lidah di antara gigi untuk /θ/ ("think"), jangan mendesis /s/!',
  },
  {
    id: 'mp-4',
    contrastLabel: '/θ/ vs /t/',
    wordA: 'three',
    ipaA: '/θriː/',
    meaningA: 'tiga',
    wordB: 'tree',
    ipaB: '/triː/',
    meaningB: 'pohon',
    tipId: 'Jebakan #1 penutur Indonesia! "three" tiup udara lembut di lidah; "tree" sentuh gusi atas.',
  },
  {
    id: 'mp-5',
    contrastLabel: '/v/ bergetar vs /f/ tak bergetar',
    wordA: 'very',
    ipaA: '/ˈveri/',
    meaningA: 'sangat',
    wordB: 'ferry',
    ipaB: '/ˈferi/',
    meaningB: 'kapal feri',
    tipId: 'Pegang tenggorokan: "very" harus terasa bergetar kuat, "ferry" hanya hembusan udara.',
  },
  {
    id: 'mp-6',
    contrastLabel: '/v/ vs /f/',
    wordA: 'van',
    ipaA: '/væn/',
    meaningA: 'mobil van',
    wordB: 'fan',
    ipaB: '/fæn/',
    meaningB: 'kipas / penggemar',
    tipId: 'Gigi atas menyentuh bibir bawah pada keduanya; bedanya hanya getaran pita suara.',
  },
  {
    id: 'mp-7',
    contrastLabel: '/æ/ lebar vs /e/ sedang',
    wordA: 'bad',
    ipaA: '/bæd/',
    meaningA: 'buruk',
    wordB: 'bed',
    ipaB: '/bed/',
    meaningB: 'tempat tidur',
    tipId: 'Buka rahang lebih lebar untuk "bad" (/æ/), sedangkan "bed" (/e/) lebih sempit & cepat.',
  },
  {
    id: 'mp-8',
    contrastLabel: '/ʊ/ pendek vs /uː/ panjang',
    wordA: 'full',
    ipaA: '/fʊl/',
    meaningA: 'penuh',
    wordB: 'fool',
    ipaB: '/fuːl/',
    meaningB: 'orang bodoh / menipu',
    tipId: '"Full" santai & singkat; "fool" bibir membulat kencang dan lebih panjang.',
  },
  {
    id: 'mp-9',
    contrastLabel: '/ɔː/ vs /ɜː/',
    wordA: 'walk',
    ipaA: '/wɔːk/',
    meaningA: 'berjalan kaki',
    wordB: 'work',
    ipaB: '/wɜːrk/',
    meaningB: 'bekerja',
    tipId: '"Walk" berbunyi "o" terbuka (huruf l diam!); "work" berbunyi "e" panjang + /r/.',
  },
  {
    id: 'mp-10',
    contrastLabel: '/tʃ/ vs /ʃ/',
    wordA: 'cheap',
    ipaA: '/tʃiːp/',
    meaningA: 'murah',
    wordB: 'sheep',
    ipaB: '/ʃiːp/',
    meaningB: 'domba',
    tipId: '"Cheap" diawali letupan /tʃ/ (c); "sheep" langsung aliran udara /ʃ/ (sy).',
  },
  {
    id: 'mp-11',
    contrastLabel: 'Tekanan kata (-ty vs -teen)',
    wordA: 'thirty',
    ipaA: '/ˈθɜːrti/',
    meaningA: '30',
    wordB: 'thirteen',
    ipaB: '/ˌθɜːrˈtiːn/',
    meaningB: '13',
    tipId: 'THIR-ty menekankan suku kata pertama; thir-TEEN menekankan akhir + /n/.',
  },
  {
    id: 'mp-12',
    contrastLabel: '/s/ vs /z/ di akhir kata',
    wordA: 'ice',
    ipaA: '/aɪs/',
    meaningA: 'es',
    wordB: 'eyes',
    ipaB: '/aɪz/',
    meaningB: 'mata',
    tipId: 'Vokal sebelum /z/ ("eyes") terdengar lebih panjang dibanding sebelum /s/ ("ice").',
  },
  {
    id: 'mp-13',
    contrastLabel: '/æ/ vs /eɪ/',
    wordA: 'snack',
    ipaA: '/snæk/',
    meaningA: 'camilan',
    wordB: 'snake',
    ipaB: '/sneɪk/',
    meaningB: 'ular',
    tipId: 'Hati-hati! "Snake" meluncur /eɪ/ ("sneik"); "snack" terbuka pendek /æ/.',
  },
  {
    id: 'mp-14',
    contrastLabel: 'Tekanan suku kata (Noun vs Sweet)',
    wordA: 'desert',
    ipaA: '/ˈdezərt/',
    meaningA: 'gurun pasir',
    wordB: 'dessert',
    ipaB: '/dɪˈzɜːrt/',
    meaningB: 'makanan penutup',
    tipId: 'DE-sert (tekanan awal) = gurun; de-SSERT (tekanan akhir) = hidangan penutup.',
  },
  {
    id: 'mp-15',
    contrastLabel: '/oʊ/ vs /ɔː/',
    wordA: 'coat',
    ipaA: '/koʊt/',
    meaningA: 'mantel',
    wordB: 'caught',
    ipaB: '/kɔːt/',
    meaningB: 'menangkap (V2/V3 catch)',
    tipId: '"Coat" meluncur dari o ke u (/oʊ/); "caught" vokal terbuka lebar /ɔː/ atau /ɑː/.',
  },
  {
    id: 'mp-16',
    contrastLabel: '/r/ vs /l/',
    wordA: 'right',
    ipaA: '/raɪt/',
    meaningA: 'benar / kanan',
    wordB: 'light',
    ipaB: '/laɪt/',
    meaningB: 'cahaya / ringan',
    tipId: '/r/ Inggris lidah melengkung ke belakang tanpa menyentuh langit-langit; /l/ ujung lidah menyentuh gusi atas.',
  },
];

export const FLUENCY_TOPICS: FluencyTopic[] = [
  {
    id: 'ft-1',
    category: 'Kehidupan Harian',
    titleEn: 'My Ideal Morning Routine & Energy Habits',
    titleId: 'Rutinitas Pagi Ideal & Cara Saya Menjaga Energi',
    guidingPoints: [
      'Jam berapa Anda bangun dan apa 2 hal pertama yang dilakukan',
      'Bagaimana rutinitas pagi memengaruhi fokus kerja/kuliah',
      'Satu kebiasaan yang ingin Anda ubah bulan ini',
    ],
  },
  {
    id: 'ft-2',
    category: 'Teknologi & Karier',
    titleEn: 'Why I Am Learning English & My 1-Year Career Target',
    titleId: 'Alasan Saya Belajar Bahasa Inggris & Target Karier 1 Tahun',
    guidingPoints: [
      'Mengapa bahasa Inggris penting di bidang Anda sekarang',
      'Kesulitan terbesar Anda dulu vs kemajuan yang mulai terasa',
      'Peluang apa yang ingin Anda raih setelah mencapai B2/C1',
    ],
  },
  {
    id: 'ft-3',
    category: 'Teknologi & Karier',
    titleEn: 'Explaining a Tool or Website I Built to a Non-Technical Friend',
    titleId: 'Menjelaskan Alat/Website Buatan Sendiri ke Teman Non-Teknis',
    guidingPoints: [
      'Masalah apa yang diselesaikan oleh alat tersebut',
      'Bagaimana cara kerjanya dengan bahasa sederhana (tanpa jargon berat)',
      'Fitur apa yang paling bermanfaat bagi penggunanya',
    ],
  },
  {
    id: 'ft-4',
    category: 'Opini & IELTS',
    titleEn: 'Self-Study Online vs. Traditional Classroom Courses',
    titleId: 'Belajar Mandiri Online vs. Kelas Kursus Tradisional',
    guidingPoints: [
      'Kelebihan utama belajar mandiri (fleksibel, biaya, personalisasi)',
      'Risiko terbesar belajar mandiri (kurang disiplin / kurang umpan balik)',
      'Bagaimana menggabungkan hal terbaik dari keduanya',
    ],
  },
  {
    id: 'ft-5',
    category: 'Opini & IELTS',
    titleEn: 'How AI Tools Are Changing the Way We Learn and Work',
    titleId: 'Bagaimana AI Mengubah Cara Kita Belajar dan Bekerja',
    guidingPoints: [
      'Contoh nyata pemakaian AI yang mempercepat belajar',
      'Keterampilan manusia apa yang justru makin berharga di era AI',
      'Batas sehat agar kita tetap berpikir kritis dan tidak ketergantungan',
    ],
  },
];
