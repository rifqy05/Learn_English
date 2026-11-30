import type { QuizQuestion } from '../types/curriculum';

export interface IeltsListeningTrack {
  id: string;
  sectionLabel: string;
  title: string;
  contextId: string;
  scriptLines: { speaker: string; text: string }[];
  questions: QuizQuestion[];
}

export interface IeltsReadingTest {
  title: string;
  subtitle: string;
  paragraphs: { label: string; text: string }[];
  questions: QuizQuestion[];
}

export interface IeltsWritingTask {
  taskLabel: string;
  promptEn: string;
  promptId: string;
  minWords: number;
  timeMinutes: number;
  modelBand85: string;
}

export interface IeltsSpeakingPack {
  part1: { question: string; tipId: string }[];
  part2CueCard: {
    topic: string;
    bullets: string[];
    prepSeconds: number;
    speakSeconds: number;
  };
  part3: { question: string; tipId: string }[];
}

export const IELTS_LISTENING: IeltsListeningTrack = {
  id: 'ielts-listening-1',
  sectionLabel: 'Section 1 & 4 · Academic Briefing',
  title: 'University Library Digital Orientation & Urban Micro-Forests',
  contextId:
    'Putar audio lengkap di bawah (boleh sekali saja seperti ujian asli, atau ulangi untuk latihan), lalu jawab 6 pertanyaan di bawahnya.',
  scriptLines: [
    {
      speaker: 'Coordinator',
      text: 'Good morning everyone, and welcome to the postgraduate library briefing. Before we tour the archive wing, please note two updated schedules.',
    },
    {
      speaker: 'Coordinator',
      text: 'The main reading hall remains open until eleven PM on weekdays, whereas the quiet media lab closes at eight thirty PM for server maintenance.',
    },
    {
      speaker: 'Student',
      text: 'Excuse me, do we need to pay a deposit to borrow noise-canceling headphones or portable voice recorders?',
    },
    {
      speaker: 'Coordinator',
      text: 'No deposit is required for current students. However, items returned more than twenty-four hours late incur a five-dollar daily fee.',
    },
    {
      speaker: 'Lecturer',
      text: 'Moving to today’s short seminar on urban micro-forests: pioneered by Japanese botanist Akira Miyawaki, dense native mini-forests grow up to ten times faster than conventional tree plantations.',
    },
    {
      speaker: 'Lecturer',
      text: 'Critically, while critics once assumed small plots could barely affect city temperatures, sensors across twelve European cities recorded localized cooling of up to three degrees Celsius during summer heatwaves.',
    },
  ],
  questions: [
    {
      id: 'ielts-l-1',
      type: 'mcq',
      skill: 'listening',
      prompt: 'Pukul berapa Quiet Media Lab ditutup pada hari kerja?',
      options: ['8:00 PM', '8:30 PM', '10:30 PM', '11:00 PM'],
      answer: '8:30 PM',
      explanationId: 'Koordinator menyebut: "the quiet media lab closes at eight thirty PM for server maintenance" (11 PM adalah jam tutup main reading hall — jebakan distraktor khas IELTS!).',
    },
    {
      id: 'ielts-l-2',
      type: 'mcq',
      skill: 'listening',
      prompt: 'Berapa uang jaminan (deposit) yang harus dibayar mahasiswa aktif untuk meminjam perekam suara?',
      options: ['Tidak perlu deposit ($0)', '$5 deposit', '$15 deposit', '$24 deposit'],
      answer: 'Tidak perlu deposit ($0)',
      explanationId: '"No deposit is required for current students." ($5 adalah denda keterlambatan harian, bukan deposit!).',
    },
    {
      id: 'ielts-l-3',
      type: 'fill',
      skill: 'listening',
      prompt: 'Lengkapi angka denda per hari jika terlambat mengembalikan lebih dari 24 jam: "a ____-dollar daily fee" (tulis angka atau kata Inggris)',
      answer: 'five',
      acceptedAnswers: ['5', 'five'],
      explanationId: '"incur a five-dollar daily fee."',
    },
    {
      id: 'ielts-l-4',
      type: 'mcq',
      skill: 'listening',
      prompt: 'Siapa ahli botani Jepang yang mempelopori metode hutan mikro padat (urban micro-forests)?',
      options: ['Kenji Sato', 'Akira Miyawaki', 'Haruki Tanaka', 'Hiroshi Nakamura'],
      answer: 'Akira Miyawaki',
      explanationId: '"pioneered by Japanese botanist Akira Miyawaki".',
    },
    {
      id: 'ielts-l-5',
      type: 'mcq',
      skill: 'listening',
      prompt: 'Seberapa cepat hutan mikro native tumbuh dibandingkan penanaman pohon konvensional menurut dosen?',
      options: ['Dua kali lebih cepat', 'Lima kali lebih cepat', 'Hingga sepuluh kali lebih cepat', 'Sama cepatnya'],
      answer: 'Hingga sepuluh kali lebih cepat',
      explanationId: '"grow up to ten times faster than conventional tree plantations."',
    },
    {
      id: 'ielts-l-6',
      type: 'mcq',
      skill: 'listening',
      prompt: 'Berapa penurunan suhu lokal maksimal yang tercatat sensor di 12 kota Eropa selama gelombang panas?',
      options: ['Hingga 1°C', 'Hingga 3°C', 'Hingga 10°C', 'Hingga 12°C'],
      answer: 'Hingga 3°C',
      explanationId: '"localized cooling of up to three degrees Celsius during summer heatwaves."',
    },
  ],
};

export const IELTS_READING: IeltsReadingTest = {
  title: 'The Economics of Attention and Deep Reading in the Digital Era',
  subtitle: 'IELTS Academic Reading Practice · True / False / Not Given & Inference',
  paragraphs: [
    {
      label: 'A',
      text: 'Over the past two decades, the average adult’s daily word intake has actually expanded dramatically thanks to smartphones, messaging feeds, and online publications. Paradoxically, however, neuroscientists studying literacy report a measurable decline in "deep reading"—the slow, reflective comprehension required to follow dense arguments, detect subtle irony, and synthesize competing perspectives.',
    },
    {
      label: 'B',
      text: 'Maryanne Wolf and other cognitive researchers attribute this shift to neuroplasticity: the brain adapts its reading circuitry to the medium it encounters most frequently. When readers spend hours skimming fragmented headlines and rapid notifications, the brain optimizes for speed, novelty, and keyword hunting rather than sustained analytical patience. Consequently, even seasoned university students sometimes report feeling restless when confronted with an unbroken twenty-page academic chapter.',
    },
    {
      label: 'C',
      text: 'Yet attributing this phenomenon purely to screen technology oversimplifies the issue. Controlled experiments in Norway and Japan revealed that when participants deliberately slowed their pace, disabled notifications, and annotated digital texts actively, comprehension scores closely approached those achieved on printed paper. In other words, behavioral habits—not illuminated glass alone—govern whether digital reading remains shallow or becomes genuinely transformative.',
    },
    {
      label: 'D',
      text: 'Educators therefore advocate cultivating a "bi-literate brain": retaining brisk digital scanning for quick reference while intentionally protecting distraction-free blocks for long-form reading. For second-language learners in particular, alternating between rapid audio-assisted exposure and deliberate paragraph-by-paragraph analysis builds both automatic fluency and high-level critical judgment.',
    },
  ],
  questions: [
    {
      id: 'ielts-r-1',
      type: 'mcq',
      skill: 'reading',
      prompt: '[TRUE / FALSE / NOT GIVEN] Jumlah rata-rata kata yang dibaca orang dewasa setiap hari menurun drastis selama dua dekade terakhir.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'FALSE',
      explanationId: 'Paragraf A secara langsung membantahnya: "the average adult’s daily word intake has actually expanded dramatically." Yang menurun adalah "deep reading", bukan jumlah kata harian.',
    },
    {
      id: 'ielts-r-2',
      type: 'mcq',
      skill: 'reading',
      prompt: '[TRUE / FALSE / NOT GIVEN] Otak manusia menyesuaikan jalur membacanya dengan jenis media yang paling sering dikonsumsi.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'TRUE',
      explanationId: 'Paragraf B menyatakan: "the brain adapts its reading circuitry to the medium it encounters most frequently" (neuroplasticity).',
    },
    {
      id: 'ielts-r-3',
      type: 'mcq',
      skill: 'reading',
      prompt: '[TRUE / FALSE / NOT GIVEN] Pemerintah Norwegia dan Jepang kini mewajibkan seluruh buku teks universitas dicetak kembali di atas kertas.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'NOT GIVEN',
      explanationId: 'Paragraf C hanya menyebut adanya eksperimen terkendali di Norwegia dan Jepang, tetapi TIDAK pernah menyebut kebijakan pemerintah mewajibkan buku cetak.',
    },
    {
      id: 'ielts-r-4',
      type: 'mcq',
      skill: 'reading',
      prompt: 'Apa kesimpulan utama dari Paragraf C mengenai membaca di layar digital?',
      options: [
        'Layar digital secara permanen merusak daya ingat jangka panjang',
        'Kebiasaan perilaku membaca (kecepatan, fokus, anotasi aktif) jauh lebih menentukan pemahaman daripada sekadar media layar vs kertas',
        'Kertas cetak tidak lagi dibutuhkan dalam pendidikan',
        'Mahasiswa Jepang membaca lebih cepat daripada mahasiswa Norwegia',
      ],
      answer: 'Kebiasaan perilaku membaca (kecepatan, fokus, anotasi aktif) jauh lebih menentukan pemahaman daripada sekadar media layar vs kertas',
      explanationId: '"behavioral habits—not illuminated glass alone—govern whether digital reading remains shallow or becomes genuinely transformative."',
    },
    {
      id: 'ielts-r-5',
      type: 'mcq',
      skill: 'vocabulary',
      prompt: 'Apa arti paling dekat dari konsep "bi-literate brain" di Paragraf D?',
      options: [
        'Kemampuan membaca dua bahasa asing sekaligus',
        'Kemampuan fleksibel beralih antara pemindaian digital cepat dan membaca mendalam tanpa distraksi sesuai kebutuhan',
        'Membaca teks sambil mendengarkan musik',
        'Menghindari teknologi digital sepenuhnya',
      ],
      answer: 'Kemampuan fleksibel beralih antara pemindaian digital cepat dan membaca mendalam tanpa distraksi sesuai kebutuhan',
      explanationId: 'Paragraf D mendefinisikannya: "retaining brisk digital scanning for quick reference while intentionally protecting distraction-free blocks for long-form reading."',
    },
  ],
};

export const IELTS_WRITING_TASK2: IeltsWritingTask = {
  taskLabel: 'IELTS Writing Task 2 · Opinion & Discussion Essay',
  promptEn:
    'Some people argue that artificial intelligence and translation apps will soon make learning foreign languages unnecessary. Others believe that mastering a language like English remains irreplaceable for personal growth and global careers. Discuss both views and give your own opinion.',
  promptId:
    'Sebagian orang berpendapat AI dan aplikasi penerjemah akan segera membuat belajar bahasa asing tidak lagi diperlukan. Pihak lain meyakini penguasaan bahasa seperti Inggris tetap tak tergantikan untuk pertumbuhan diri dan karier global. Bahas kedua pandangan dan berikan opini Anda (minimal 250 kata).',
  minWords: 250,
  timeMinutes: 40,
  modelBand85: `Rapid breakthroughs in neural machine translation have prompted speculation that investing years in mastering a foreign language may soon become obsolete. While real-time translation tools undeniably remove basic travel and comprehension barriers, I strongly contend that genuine English proficiency remains indispensable for meaningful international collaboration and intellectual independence.

Admittedly, proponents of translation technology highlight compelling practical gains. Modern devices can already transcribe meetings, localize technical documentation, and assist travelers within milliseconds. For occasional transactional exchanges—such as booking accommodation or deciphering a menu—automated software delivers remarkable convenience without requiring years of disciplined study. From a purely utilitarian standpoint, delegating routine translation to software seems an attractive shortcut.

Nevertheless, equating real-time translation with human fluency overlooks how trust, persuasion, and nuanced leadership operate in the real world. High-stakes negotiations, creative brainstorming, and cross-cultural friendships rely heavily on tone, humor, timing, and unspoken subtext—dimensions that algorithmic intermediaries routinely flatten or misread. Furthermore, mastering English grants direct, unfiltered access to global research, engineering communities, and literature, allowing thinkers to synthesize ideas at full speed rather than waiting passively for translated summaries. Cognitive research also corroborates that bilingualism strengthens executive attention and mental flexibility throughout adulthood.

In conclusion, although AI translators serve as valuable safety nets for routine tasks, they cannot replicate the credibility, speed, and cultural depth of speaking a global language firsthand. Consequently, cultivating authentic English fluency remains one of the highest-return investments an individual can make in an interconnected century.`,
};

export const IELTS_SPEAKING_PACK: IeltsSpeakingPack = {
  part1: [
    {
      question: 'Do you prefer learning new skills on your own or in a structured classroom? Why?',
      tipId: 'Jawab langsung dalam 2–3 kalimat: posisi jelas + 1 alasan konkret + contoh pribadi.',
    },
    {
      question: 'How often do you read articles or books in English during a typical week?',
      tipId: 'Gunakan adverb of frequency (almost daily, a couple of times a week) & sebutkan topiknya.',
    },
    {
      question: 'What part of English do you find most challenging—listening, pronunciation, or writing?',
      tipId: 'Akui tantangannya secara spesifik, lalu sebutkan strategi yang sedang Anda lakukan untuk mengatasinya.',
    },
  ],
  part2CueCard: {
    topic: 'Describe a skill or project you built by yourself that made you feel proud.',
    bullets: [
      'What the skill or project was',
      'Why you decided to start it',
      'What challenges you faced along the way',
      'And explain how it changed the way you learn or work today.',
    ],
    prepSeconds: 60,
    speakSeconds: 120,
  },
  part3: [
    {
      question: 'How has open-access online education changed career opportunities for young people in developing countries?',
      tipId: 'Berbicara di level masyarakat (bukan hanya "I"), pakai contrast marker (Whereas..., Nevertheless...).',
    },
    {
      question: 'Do you think standardized language exams accurately measure real-world communication ability?',
      tipId: 'Berikan jawaban seimbang (di satu sisi terukur, di sisi lain terbatas pada tekanan waktu ujian).',
    },
  ],
};

// ================= TOEFL ITP FULL SIMULATOR =================
export const TOEFL_ITP_EXAM: {
  title: string;
  subtitleId: string;
  readingPassage: { title: string; paragraphs: string[] };
  questions: QuizQuestion[];
} = {
  title: 'Simulasi TOEFL ITP Lengkap (Listening · Structure · Reading)',
  subtitleId:
    '15 soal bergaya resmi TOEFL ITP: Section 1 Listening, Section 2 Structure & Written Expression (termasuk Error Identification), dan Section 3 Academic Reading. Estimasi skor langsung di skala 310–677.',
  readingPassage: {
    title: 'Bioluminescence in Deep-Sea Ecosystems',
    paragraphs: [
      'Below a depth of roughly 200 meters—known to oceanographers as the mesopelagic or "twilight" zone—sunlight fades too rapidly to sustain photosynthesis. Yet this vast, frigid realm is far from lifeless. Remarkably, marine biologists estimate that more than seventy-five percent of organisms inhabiting the deep ocean generate their own light through a chemical reaction called bioluminescence.',
      'Unlike incandescent bulbs, which waste most of their energy as heat, bioluminescent reactions convert chemical energy almost entirely into cool blue-green wavelengths. Blue light travels farther through seawater than red or yellow frequencies, making it the optimal medium for deep-sea signaling. Species deploy this living glow for strikingly diverse functions: lanternfish illuminate their undersides to match faint downwelling light and conceal their silhouettes from predators below, whereas deep-sea anglerfish dangle glowing lures to attract unsuspecting prey.',
      'In recent decades, bioluminescent proteins isolated from jellyfish and marine bacteria have revolutionized molecular biology. By tagging specific genes with fluorescent markers, researchers can track cellular processes in real time without harming living tissues—demonstrating how an evolutionary adaptation forged in pitch-black trenches has become an indispensable instrument in modern medicine.',
    ],
  },
  questions: [
    // Section 1: Listening (4 questions)
    {
      id: 'toefl-l-1',
      type: 'listening',
      skill: 'listening',
      prompt: '[Section 1 · Short Dialogue] Dengarkan percakapan kampus lalu pilih apa yang dimaksud pembicara kedua:',
      audioText: 'Man: Did you manage to register for Professor Lin’s statistics seminar this morning? Woman: By the time the portal stopped crashing, every single seat had already been taken!',
      options: [
        'Ia berhasil mendapatkan kursi terakhir di seminar',
        'Seminarnya dibatalkan oleh Profesor Lin',
        'Ia gagal mendaftar karena semua kursi sudah penuh saat portal pulih',
        'Ia tidak jadi mengambil mata kuliah statistika',
      ],
      answer: 'Ia gagal mendaftar karena semua kursi sudah penuh saat portal pulih',
      explanationId: '"every single seat had already been taken" berarti seluruh kuota kelas sudah habis saat situs kembali normal.',
    },
    {
      id: 'toefl-l-2',
      type: 'listening',
      skill: 'listening',
      prompt: '[Section 1 · Short Dialogue] Dengarkan audio lalu pilih tindakan yang kemungkinan besar dilakukan pria tersebut:',
      audioText: 'Woman: Your draft presentation looks sharp, though twenty-five slides might feel rushed for a ten-minute slot. Man: Good catch—I’ll trim the background section in half tonight.',
      options: [
        'Menambah 10 slide lagi malam ini',
        'Memangkas separuh bagian latar belakang presentasinya malam ini',
        'Meminta perpanjangan waktu presentasi menjadi 25 menit',
        'Membatalkan presentasi besok',
      ],
      answer: 'Memangkas separuh bagian latar belakang presentasinya malam ini',
      explanationId: '"trim the background section in half" = memangkas bagian latar belakang menjadi setengahnya.',
    },
    {
      id: 'toefl-l-3',
      type: 'listening',
      skill: 'listening',
      prompt: '[Section 1 · Mini-Lecture] Dengarkan cuplikan kuliah geografi lalu jawab:',
      audioText: 'Many students assume deserts are defined strictly by scorching heat. In fact, climatologists classify a desert primarily by annual precipitation—specifically, any region receiving fewer than 250 millimeters of rain or snow per year, which is why Antarctica is Earth’s largest desert.',
      options: [
        'Gurun ditentukan semata-mata oleh suhu panas di atas 40°C',
        'Gurun ditentukan terutama oleh curah hujan tahunan sangat rendah (<250 mm), sehingga Antarktika adalah gurun terbesar di Bumi',
        'Antarktika bukan gurun karena bersalju',
        'Semua gurun memiliki bukit pasir luas',
      ],
      answer: 'Gurun ditentukan terutama oleh curah hujan tahunan sangat rendah (<250 mm), sehingga Antarktika adalah gurun terbesar di Bumi',
      explanationId: 'Definisi klimatologis gurun berdasarkan curah hujan/salju (<250 mm/tahun), menjadikan Antarktika gurun terbesar.',
    },
    {
      id: 'toefl-l-4',
      type: 'listening',
      skill: 'listening',
      prompt: '[Section 1 · Campus Announcement] Dengarkan pengumuman perpustakaan lalu pilih detail yang tepat:',
      audioText: 'Attention students: starting next Monday, study rooms on the fourth floor must be reserved online at least two hours in advance. Walk-in use remains available only on the second floor.',
      options: [
        'Ruang belajar lantai 4 boleh dipakai langsung tanpa reservasi',
        'Ruang belajar lantai 4 harus dipesan daring minimal 2 jam sebelumnya; lantai 2 tetap melayani walk-in',
        'Seluruh perpustakaan ditutup mulai Senin depan',
        'Reservasi harus dilakukan 4 hari sebelumnya',
      ],
      answer: 'Ruang belajar lantai 4 harus dipesan daring minimal 2 jam sebelumnya; lantai 2 tetap melayani walk-in',
      explanationId: '"fourth floor must be reserved online at least two hours in advance. Walk-in use remains available only on the second floor."',
    },

    // Section 2: Structure & Written Expression (6 classic TOEFL questions)
    {
      id: 'toefl-s-1',
      type: 'mcq',
      skill: 'grammar',
      prompt: '[Section 2 · Structure] ____ in 1969, the ARPANET laid the conceptual groundwork for the modern Internet.',
      options: ['Establishing', 'Established', 'It was established', 'Having establish'],
      answer: 'Established',
      explanationId: 'Reduced passive adjective clause: "(Which was) Established in 1969, the ARPANET..." — subjek ARPANET dikenai aksi (pasif → V3).',
    },
    {
      id: 'toefl-s-2',
      type: 'mcq',
      skill: 'grammar',
      prompt: '[Section 2 · Structure] Not only ____ carbon dioxide, but coastal mangrove forests also shield shorelines from storm surges.',
      options: ['they absorb', 'absorb they', 'do they absorb', 'are absorbing'],
      answer: 'do they absorb',
      explanationId: 'Soal inversi favorit TOEFL! "Not only" di awal kalimat wajib diikuti Auxiliary + Subject + V1 ("do they absorb").',
    },
    {
      id: 'toefl-s-3',
      type: 'mcq',
      skill: 'grammar',
      prompt: '[Section 2 · Structure] The number of students enrolling in open-source data science tracks ____ risen steadily since 2022.',
      options: ['have', 'has', 'are', 'were'],
      answer: 'has',
      explanationId: 'Jebakan klasik TOEFL! "The number of + plural noun" dianggap TUNGGAL → "has". (Sebaliknya, "A number of + plural noun" dianggap jamak → "have").',
    },
    {
      id: 'toefl-s-4',
      type: 'mcq',
      skill: 'grammar',
      prompt: '[Section 2 · Structure] Neither the lead architect nor the structural engineers ____ able to replicate the anomaly in the lab.',
      options: ['was', 'were', 'has been', 'is'],
      answer: 'were',
      explanationId: 'Pada "Neither A nor B", kata kerja mengikuti subjek yang PALING DEKAT dengannya: "structural engineers" (jamak) → "were".',
    },
    {
      id: 'toefl-s-5',
      type: 'error-spot',
      skill: 'grammar',
      prompt: '[Section 2 · Written Expression] Temukan kalimat yang mengandung KESALAHAN grammar (gaya TOEFL Part B):',
      options: [
        'Each of the twelve regional offices submits a quarterly audit.',
        'The microscope, together with its calibration lenses, were stored inside the cabinet.',
        'Although the expedition encountered severe storms, its crew collected vital ice cores.',
        'Few languages possess as vast an open-access learning corpus as English.',
      ],
      answer: 'The microscope, together with its calibration lenses, were stored inside the cabinet.',
      explanationId: 'Frasa apositif "together with its calibration lenses" TIDAK mengubah subjek tunggal "The microscope" → seharusnya "was stored", bukan "were stored"!',
    },
    {
      id: 'toefl-s-6',
      type: 'error-spot',
      skill: 'grammar',
      prompt: '[Section 2 · Written Expression] Pilih kalimat yang BENAR secara struktur paralel & perbandingan TOEFL:',
      options: [
        'The climate of Bandung is significantly cooler than Jakarta.',
        'The climate of Bandung is significantly cooler than that of Jakarta.',
        'Bandung has a climate more cooler than Jakarta.',
        'The climate of Bandung is cooler than those of Jakarta.',
      ],
      answer: 'The climate of Bandung is significantly cooler than that of Jakarta.',
      explanationId: 'Perbandingan harus sejajar: "The climate" (tunggal) dibandingkan dengan "that of Jakarta" (= the climate of Jakarta), bukan dibandingkan langsung dengan kotanya.',
    },

    // Section 3: Academic Reading (5 questions)
    {
      id: 'toefl-r-1',
      type: 'mcq',
      skill: 'reading',
      prompt: '[Section 3 · Main Idea] Apa gagasan utama keseluruhan teks "Bioluminescence in Deep-Sea Ecosystems"?',
      options: [
        'Cara kerja bola lampu pijar di kapal selam',
        'Mekanisme, fungsi ekologis, dan manfaat medis modern dari bioluminesensi organisme laut dalam',
        'Mengapa fotosintesis terjadi di kedalaman 200 meter',
        'Daftar lengkap spesies ubur-ubur beracun di samudra Pasifik',
      ],
      answer: 'Mekanisme, fungsi ekologis, dan manfaat medis modern dari bioluminesensi organisme laut dalam',
      explanationId: 'Paragraf 1 (prevalensi), Paragraf 2 (efisiensi & fungsi ekologis), Paragraf 3 (aplikasi biologi molekuler & medis).',
    },
    {
      id: 'toefl-r-2',
      type: 'mcq',
      skill: 'reading',
      prompt: '[Section 3 · Detail] Mengapa cahaya biru-hijau menjadi warna paling optimal bagi komunikasi hewan laut dalam?',
      options: [
        'Karena menghasilkan panas paling besar',
        'Karena panjang gelombang biru merambat paling jauh menembus air laut dibanding merah atau kuning',
        'Karena predator tidak bisa melihat warna biru',
        'Karena sinar matahari hanya berwarna biru',
      ],
      answer: 'Karena panjang gelombang biru merambat paling jauh menembus air laut dibanding merah atau kuning',
      explanationId: 'Paragraf 2: "Blue light travels farther through seawater than red or yellow frequencies, making it the optimal medium for deep-sea signaling."',
    },
    {
      id: 'toefl-r-3',
      type: 'mcq',
      skill: 'reading',
      prompt: '[Section 3 · Detail] Bagaimana lanternfish memanfaatkan cahayanya untuk bertahan hidup?',
      options: [
        'Memancing mangsa dengan antena bercahaya',
        'Menerangi bagian bawah tubuhnya agar menyatu dengan cahaya redup dari atas sehingga siluetnya tersembunyi dari predator di bawah',
        'Menyilaukan kapal selam',
        'Menghangatkan air dingin di sekitarnya',
      ],
      answer: 'Menerangi bagian bawah tubuhnya agar menyatu dengan cahaya redup dari atas sehingga siluetnya tersembunyi dari predator di bawah',
      explanationId: '"lanternfish illuminate their undersides to match faint downwelling light and conceal their silhouettes from predators below" (counter-illumination).',
    },
    {
      id: 'toefl-r-4',
      type: 'mcq',
      skill: 'vocabulary',
      prompt: '[Section 3 · Vocabulary in Context] Kata "frigid" pada Paragraf 1 ("this vast, frigid realm") paling dekat maknanya dengan...',
      options: ['sangat panas', 'sangat dingin', 'sangat dangkal', 'sangat tercemar'],
      answer: 'sangat dingin',
      explanationId: '"Frigid" berarti sangat dingin / membeku (karakteristik laut dalam di bawah 200 m).',
    },
    {
      id: 'toefl-r-5',
      type: 'mcq',
      skill: 'vocabulary',
      prompt: '[Section 3 · Vocabulary in Context] Kata "indispensable" pada kalimat terakhir Paragraf 3 paling dekat artinya dengan...',
      options: ['tidak lagi berguna', 'sangat penting / tak tergantikan', 'terlalu mahal', 'berbahaya bagi jaringan hidup'],
      answer: 'sangat penting / tak tergantikan',
      explanationId: '"Indispensable instrument" = alat yang mutlak diperlukan / tak tergantikan.',
    },
  ],
};
