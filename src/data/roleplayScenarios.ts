import type { CefrLevelId } from '../types/curriculum';

export interface RoleplayOption {
  en: string;
  idHint: string;
  quality: 'best' | 'ok' | 'trap';
  feedbackId: string;
}

export interface RoleplayTurn {
  npcName: string;
  npcEn: string;
  npcId: string;
  options: RoleplayOption[];
}

export interface RoleplayScenario {
  id: string;
  level: CefrLevelId;
  title: string;
  settingId: string;
  partnerRole: string;
  turns: RoleplayTurn[];
}

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: 'rp-intro',
    level: 'Pre-A1',
    title: 'Kenalan Pertama di Workshop Internasional',
    settingId: 'Anda baru duduk di meja acara teknologi di Singapura. Peserta di sebelah Anda menyapa ramah.',
    partnerRole: 'Alex (Peserta dari Australia)',
    turns: [
      {
        npcName: 'Alex',
        npcEn: "Hi there! Is this seat taken? I'm Alex from Melbourne.",
        npcId: 'Hai! Apakah kursi ini sudah ada yang menempati? Saya Alex dari Melbourne.',
        options: [
          {
            en: "Not at all, please sit down! Nice to meet you, Alex. I'm from Indonesia.",
            idHint: 'Sama sekali tidak, silakan duduk! Senang bertemu Anda, Alex. Saya dari Indonesia.',
            quality: 'best',
            feedbackId: 'Sangat natural & ramah! "Not at all, please sit down" adalah respon favorit penutur asli.',
          },
          {
            en: 'No, you can sit here. Hello Alex.',
            idHint: 'Tidak, kamu boleh duduk di sini. Halo Alex.',
            quality: 'ok',
            feedbackId: 'Sudah benar & sopan. Akan lebih hangat jika ditambah "Nice to meet you!"',
          },
          {
            en: 'Yes, not taken. I from Indonesia.',
            idHint: '(Jebakan: lupa to be & jawaban "Yes" membingungkan untuk "Is it taken?")',
            quality: 'trap',
            feedbackId: 'Hati-hati! Jika kursi kosong, jawab "No / Not at all" (bukan Yes), dan wajib pakai "I am / I\'m from Indonesia".',
          },
        ],
      },
      {
        npcName: 'Alex',
        npcEn: 'Oh awesome, I love Indonesian food! By the way, what do you do for a living?',
        npcId: 'Wah keren, saya suka makanan Indonesia! Ngomong-ngomong, apa pekerjaan Anda?',
        options: [
          {
            en: "I work as a developer, and I'm still practicing my English—so please speak slowly!",
            idHint: 'Saya bekerja sebagai developer, dan masih melatih bahasa Inggris—jadi tolong bicara pelan ya!',
            quality: 'best',
            feedbackId: 'Luar biasa! Jujur + percaya diri + memakai frasa penyelamat agar lawan bicara menyesuaikan tempo.',
          },
          {
            en: "I'm a student in computer science.",
            idHint: 'Saya mahasiswa ilmu komputer.',
            quality: 'ok',
            feedbackId: 'Jelas, tepat secara grammar (memakai artikel "a" sebelum "student").',
          },
          {
            en: 'My job student. I very like coding.',
            idHint: '(Jebakan: lupa "is a" dan "very like")',
            quality: 'trap',
            feedbackId: 'Perbaikan: "I am a student" (pakai to be + artikel "a"), dan gunakan "I really like coding" (bukan "very like").',
          },
        ],
      },
      {
        npcName: 'Alex',
        npcEn: 'No worries at all! Your English is super clear. Could you spell your first name so I can save your contact?',
        npcId: 'Santai saja! Bahasa Inggris Anda jelas banget. Bisakah eja nama depan Anda supaya saya simpan kontaknya?',
        options: [
          {
            en: "Sure! Let me spell it slowly for you, and here's my LinkedIn too.",
            idHint: 'Tentu! Biar saya eja pelan untuk Anda, dan ini LinkedIn saya juga.',
            quality: 'best',
            feedbackId: 'Sangat luwes dan siap membangun jejaring internasional!',
          },
          {
            en: 'Yes, of course. Let me write it down for you.',
            idHint: 'Ya, tentu saja. Biar saya tuliskan untuk Anda.',
            quality: 'ok',
            feedbackId: 'Trik praktis yang sangat sopan dan alami.',
          },
          {
            en: 'Repeat again please.',
            idHint: '(Jebakan: terlalu singkat & "repeat again" redundan)',
            quality: 'trap',
            feedbackId: '"Repeat" sudah berarti mengulangi, jadi tidak perlu "again". Lebih sopan: "Sorry, could you repeat that, please?"',
          },
        ],
      },
    ],
  },
  {
    id: 'rp-cafe',
    level: 'A1',
    title: 'Memesan Kopi & Makanan di Kafe',
    settingId: 'Anda masuk ke kedai kopi modern di pagi hari untuk memesan minuman dan camilan.',
    partnerRole: 'Barista',
    turns: [
      {
        npcName: 'Barista',
        npcEn: 'Good morning! Welcome to Cedar Coffee. What can I get started for you today?',
        npcId: 'Selamat pagi! Selamat datang di Cedar Coffee. Mau pesan apa hari ini?',
        options: [
          {
            en: "Good morning! I'd like an iced latte with less sugar, please.",
            idHint: 'Selamat pagi! Saya pesan es latte dengan gula lebih sedikit, tolong.',
            quality: 'best',
            feedbackId: 'Sempurna! "I\'d like ... please" adalah standar emas memesan secara sopan.',
          },
          {
            en: 'Can I have one iced coffee, please?',
            idHint: 'Boleh saya pesan satu es kopi, tolong?',
            quality: 'ok',
            feedbackId: 'Alami dan sopan sekali.',
          },
          {
            en: 'I want coffee ice. Sugar little.',
            idHint: '(Jebakan: "I want" terdengar kasar & urutan kata terbalik)',
            quality: 'trap',
            feedbackId: 'Hindari "I want" ke staf kafe; gunakan "I\'d like" atau "Can I have", dan ingat urutan: "iced coffee" (bukan "coffee ice").',
          },
        ],
      },
      {
        npcName: 'Barista',
        npcEn: 'Sure thing! Would you like that for here or to go? And any pastries today?',
        npcId: 'Siap! Diminum di sini atau dibawa pulang? Ada kue/roti yang mau ditambah?',
        options: [
          {
            en: "For here, please. Does that almond croissant contain peanuts? I'm allergic.",
            idHint: 'Minum di sini ya. Apakah croissant almond itu mengandung kacang tanah? Saya alergi.',
            quality: 'best',
            feedbackId: 'Brilian! Anda menggabungkan "For here" dengan pertanyaan alergi yang jernih.',
          },
          {
            en: "To go, please. That's all for now.",
            idHint: 'Dibawa pulang ya. Itu saja dulu.',
            quality: 'ok',
            feedbackId: 'Ringkas, sopan, dan persis seperti penutur asli.',
          },
          {
            en: 'Eat here. I no want cake.',
            idHint: '(Jebakan: "no want" salah grammar)',
            quality: 'trap',
            feedbackId: 'Kalimat negatif Simple Present memakai "don\'t": "No cake, thank you" atau "I don\'t need any cake."',
          },
        ],
      },
      {
        npcName: 'Barista',
        npcEn: "No peanuts at all, just almonds! Your total is five dollars fifty. Card or cash?",
        npcId: 'Tidak ada kacang tanah sama sekali, hanya almond! Totalnya $5.50. Kartu atau tunai?',
        options: [
          {
            en: 'By card, please. Could I also get a receipt?',
            idHint: 'Pakai kartu ya. Boleh saya minta struknya juga?',
            quality: 'best',
            feedbackId: 'Tepat sekali! Ingat pelafalan "receipt" = /rɪˈsiːt/ (huruf p diam).',
          },
          {
            en: "I'll pay with cash. Here you go, thank you!",
            idHint: 'Saya bayar tunai. Ini uangnya, terima kasih!',
            quality: 'ok',
            feedbackId: '"Here you go" sangat alami saat menyerahkan uang/barang.',
          },
          {
            en: 'Use card. Give me paper.',
            idHint: '(Jebakan: terlalu memerintah & kata "receipt" tertukar)',
            quality: 'trap',
            feedbackId: 'Gunakan "Could I have a receipt, please?" agar tetap sopan dan tepat kosakatanya.',
          },
        ],
      },
    ],
  },
  {
    id: 'rp-hotel',
    level: 'Pre-A1',
    title: 'Check-in Hotel & Bertanya Fasilitas',
    settingId: 'Anda baru mendarat di luar negeri dan tiba di meja resepsionis hotel.',
    partnerRole: 'Resepsionis Hotel',
    turns: [
      {
        npcName: 'Staff',
        npcEn: 'Good evening! Welcome to Harbor View Hotel. How may I assist you?',
        npcId: 'Selamat malam! Selamat datang di Hotel Harbor View. Ada yang bisa saya bantu?',
        options: [
          {
            en: "Good evening. I have a reservation under my name—here's my passport.",
            idHint: 'Selamat malam. Saya punya reservasi atas nama saya—ini paspor saya.',
            quality: 'best',
            feedbackId: 'Sangat rapi, langsung pada inti, dan profesional!',
          },
          {
            en: "Hello, I booked a room online for three nights.",
            idHint: 'Halo, saya memesan kamar secara daring untuk tiga malam.',
            quality: 'ok',
            feedbackId: 'Bagus sekali! Memakai Simple Past "booked" dengan benar.',
          },
          {
            en: 'I want sleep here. Already booking.',
            idHint: '(Jebakan: terjemahan langsung bahasa Indonesia)',
            quality: 'trap',
            feedbackId: 'Gunakan "I have a reservation" atau "I already booked a room."',
          },
        ],
      },
      {
        npcName: 'Staff',
        npcEn: "Found it! You're in room four-zero-eight on the fourth floor. Here is your key card.",
        npcId: 'Ketemu! Anda di kamar 408 di lantai empat. Ini kartu kunci Anda.',
        options: [
          {
            en: "Thank you! Is breakfast included in the room rate, and what's the Wi-Fi password?",
            idHint: 'Terima kasih! Apakah sarapan termasuk harga kamar, dan apa kata sandi Wi-Fi-nya?',
            quality: 'best',
            feedbackId: 'Dua pertanyaan paling berguna di hotel dirangkai dengan grammar sempurna!',
          },
          {
            en: 'Thanks! What time is check-out tomorrow?',
            idHint: 'Terima kasih! Jam berapa check-out besok?',
            quality: 'ok',
            feedbackId: 'Singkat, jelas, dan 100% alami.',
          },
          {
            en: 'Room 408 in floor four? Free morning eat?',
            idHint: '(Jebakan: lantai pakai ON, dan "morning eat" = breakfast)',
            quality: 'trap',
            feedbackId: 'Lantai gedung pakai ON ("on the fourth floor"), dan makan pagi adalah "breakfast".',
          },
        ],
      },
    ],
  },
  {
    id: 'rp-directions',
    level: 'A1',
    title: 'Bertanya Arah Jalan ke Stasiun Kereta',
    settingId: 'Baterai HP Anda hampir habis dan Anda perlu menemukan stasiun kereta terdekat.',
    partnerRole: 'Warga Lokal',
    turns: [
      {
        npcName: 'Local',
        npcEn: 'Oh hi! You look like you need directions. Where are you trying to go?',
        npcId: 'Oh hai! Sepertinya Anda butuh petunjuk arah. Mau menuju ke mana?',
        options: [
          {
            en: 'Yes, thank you! Excuse me, how do I get to Central Station from here?',
            idHint: 'Ya, terima kasih! Permisi, bagaimana cara ke Stasiun Sentral dari sini?',
            quality: 'best',
            feedbackId: 'Frasa "How do I get to ...?" adalah cara paling baku dan alami menanyakan arah.',
          },
          {
            en: 'Could you tell me where the train station is?',
            idHint: 'Bisakah Anda memberi tahu di mana stasiun keretanya?',
            quality: 'ok',
            feedbackId: 'Sangat sopan! Perhatikan urutan tak langsung "...where the train station is" sudah tepat.',
          },
          {
            en: 'Where train station? Far or near?',
            idHint: '(Jebakan: kalimat terpotong tanpa to be)',
            quality: 'trap',
            feedbackId: 'Tambahkan "is": "Where is the train station? Is it far from here?"',
          },
        ],
      },
      {
        npcName: 'Local',
        npcEn: 'Go straight for two blocks, turn right at the traffic light, and it will be across from the city park.',
        npcId: 'Jalan lurus dua blok, belok kanan di lampu lalu lintas, nanti ada di seberang taman kota.',
        options: [
          {
            en: 'Got it—straight two blocks, then right at the traffic light. Is it far on foot?',
            idHint: 'Paham—lurus dua blok, lalu kanan di lampu lalu lintas. Apakah jauh jalan kaki?',
            quality: 'best',
            feedbackId: 'Teknik komunikasi hebat! Mengulang arahan memastikan Anda tidak tersesat.',
          },
          {
            en: 'Sorry, could you repeat that a little more slowly, please?',
            idHint: 'Maaf, bisakah Anda mengulanginya sedikit lebih pelan?',
            quality: 'ok',
            feedbackId: 'Respon yang sangat cerdas dan sopan bila belum sempat menangkap semua arahan.',
          },
          {
            en: 'Okay I go left right. Bye.',
            idHint: '(Jebakan: tidak memeriksa pemahaman)',
            quality: 'trap',
            feedbackId: 'Biasakan ucapkan terima kasih ("Thank you so much for your help!") sebelum berpisah.',
          },
        ],
      },
    ],
  },
  {
    id: 'rp-work',
    level: 'A2',
    title: 'Small Talk & Update Singkat di Rapat Online',
    settingId: 'Anda baru bergabung ke panggilan Zoom pertama dengan rekan tim dari luar negeri.',
    partnerRole: 'Sarah (Product Manager)',
    turns: [
      {
        npcName: 'Sarah',
        npcEn: 'Hey! Thanks for hopping on the call. Can you hear me clearly on your end?',
        npcId: 'Hai! Terima kasih sudah bergabung. Apakah suaraku terdengar jelas di tempatmu?',
        options: [
          {
            en: 'Yes, loud and clear, Sarah! Thanks for having me. How is your week going?',
            idHint: 'Ya, sangat jelas, Sarah! Terima kasih sudah mengundang. Bagaimana minggumu berjalan?',
            quality: 'best',
            feedbackId: '"Loud and clear!" adalah ekspresi penutur asli paling populer di rapat daring.',
          },
          {
            en: 'Yes, I can hear you clearly. Nice to meet you!',
            idHint: 'Ya, saya bisa mendengar Anda dengan jelas. Senang bertemu!',
            quality: 'ok',
            feedbackId: 'Bersih, sopan, dan profesional.',
          },
          {
            en: 'Yes, I am hear you. Ready meeting.',
            idHint: '(Jebakan: "I am hear" mencampur to be + Verb 1)',
            quality: 'trap',
            feedbackId: 'Jangan taruh "am" sebelum "hear"! Gunakan "I can hear you clearly."',
          },
        ],
      },
      {
        npcName: 'Sarah',
        npcEn: 'Going well, thanks! Quick question: will the landing page draft be ready for review by Thursday?',
        npcId: 'Berjalan lancar, terima kasih! Pertanyaan cepat: apakah draf landing page siap ditinjau hari Kamis?',
        options: [
          {
            en: "Yes, I'm working on the final section right now, and I'll send you the link on Wednesday evening.",
            idHint: 'Ya, saya sedang mengerjakan bagian terakhir sekarang, dan akan kirim tautannya Rabu malam.',
            quality: 'best',
            feedbackId: 'Menggabungkan Present Continuous + janji "I\'ll" + preposisi hari "on Wednesday" secara sempurna!',
          },
          {
            en: 'Let me double-check the schedule and get back to you by email today.',
            idHint: 'Biar saya cek ulang jadwalnya dan kabari Anda lewat email hari ini.',
            quality: 'ok',
            feedbackId: 'Sangat profesional! "get back to you" = mengabari balik.',
          },
          {
            en: 'I am agree. Finish in Thursday.',
            idHint: '(Jebakan: "I am agree" & "in Thursday")',
            quality: 'trap',
            feedbackId: 'Ingat dua aturan emas: "I agree" (tanpa am!) dan nama hari selalu pakai ON ("on Thursday").',
          },
        ],
      },
    ],
  },
];
