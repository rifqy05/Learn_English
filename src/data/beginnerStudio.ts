import type { ActiveRoute } from '../components/SidebarNav';

export interface AlphabetEntry {
  letter: string;
  ipa: string;
  indoSound: string;
  exampleWord: string;
  exampleId: string;
  trap?: boolean;
  trapNote?: string;
}

export interface SurvivalPhrase {
  id: string;
  category:
    | 'Salam & Kenalan'
    | 'Penyelamat Saat Tidak Paham'
    | 'Kafe & Restoran'
    | 'Belanja & Harga'
    | 'Arah & Transportasi'
    | 'Hotel & Bandara'
    | 'Kerja & Kelas Online';
  en: string;
  readHint: string;
  idText: string;
  noteId?: string;
}

export interface DayPlanStep {
  day: number;
  week: 1 | 2 | 3 | 4;
  title: string;
  focus: string;
  durationMinutes: number;
  tasks: string[];
  actionLabel: string;
  targetRoute: ActiveRoute;
  targetUnitId?: string;
  targetZeroTab?: 'plan30' | 'alphabet' | 'numbers' | 'phrases' | 'patterns' | 'svo';
}

export const ALPHABET_BOARD: AlphabetEntry[] = [
  { letter: 'A', ipa: '/eɪ/', indoSound: 'ei', exampleWord: 'Apple', exampleId: 'apel', trap: true, trapNote: 'Dibaca "ei", BUKAN "a"! Sering tertukar dengan E (/iː/) dan I (/aɪ/).' },
  { letter: 'B', ipa: '/biː/', indoSound: 'bi', exampleWord: 'Book', exampleId: 'buku' },
  { letter: 'C', ipa: '/siː/', indoSound: 'si', exampleWord: 'Coffee', exampleId: 'kopi' },
  { letter: 'D', ipa: '/diː/', indoSound: 'di', exampleWord: 'Desk', exampleId: 'meja belajar' },
  { letter: 'E', ipa: '/iː/', indoSound: 'ii', exampleWord: 'Email', exampleId: 'surel', trap: true, trapNote: 'Huruf E dibaca "ii" (seperti I Indonesia)! Jangan tertukar dengan huruf I (/aɪ/).' },
  { letter: 'F', ipa: '/ef/', indoSound: 'ef', exampleWord: 'Friend', exampleId: 'teman' },
  { letter: 'G', ipa: '/dʒiː/', indoSound: 'ji', exampleWord: 'Good', exampleId: 'baik', trap: true, trapNote: 'JEBAKAN #1: G dibaca "ji", sedangkan J dibaca "jei"!' },
  { letter: 'H', ipa: '/eɪtʃ/', indoSound: 'eic', exampleWord: 'Hello', exampleId: 'halo', trap: true, trapNote: 'Dibaca "eic" (tanpa bunyi h di awal), BUKAN "ha" atau "heic".' },
  { letter: 'I', ipa: '/aɪ/', indoSound: 'ai', exampleWord: 'Indonesia', exampleId: 'Indonesia', trap: true, trapNote: 'Huruf I dibaca "ai"! (Contoh: "I am" = "ai em").' },
  { letter: 'J', ipa: '/dʒeɪ/', indoSound: 'jei', exampleWord: 'Job', exampleId: 'pekerjaan', trap: true, trapNote: 'Dibaca "jei" (meluncur ke i), bukan "ji" (itu huruf G).' },
  { letter: 'K', ipa: '/keɪ/', indoSound: 'kei', exampleWord: 'Key', exampleId: 'kunci' },
  { letter: 'L', ipa: '/el/', indoSound: 'el', exampleWord: 'Learn', exampleId: 'belajar' },
  { letter: 'M', ipa: '/em/', indoSound: 'em', exampleWord: 'Morning', exampleId: 'pagi' },
  { letter: 'N', ipa: '/en/', indoSound: 'en', exampleWord: 'Name', exampleId: 'nama' },
  { letter: 'O', ipa: '/oʊ/', indoSound: 'ou', exampleWord: 'Open', exampleId: 'buka' },
  { letter: 'P', ipa: '/piː/', indoSound: 'pi', exampleWord: 'Please', exampleId: 'tolong' },
  { letter: 'Q', ipa: '/kjuː/', indoSound: 'kyu', exampleWord: 'Question', exampleId: 'pertanyaan' },
  { letter: 'R', ipa: '/ɑːr/', indoSound: 'ar', exampleWord: 'Ready', exampleId: 'siap', trap: true, trapNote: 'Lidah melengkung ke belakang tanpa bergetar seperti "r" Indonesia.' },
  { letter: 'S', ipa: '/es/', indoSound: 'es', exampleWord: 'Speak', exampleId: 'berbicara' },
  { letter: 'T', ipa: '/tiː/', indoSound: 'ti', exampleWord: 'Thank you', exampleId: 'terima kasih' },
  { letter: 'U', ipa: '/juː/', indoSound: 'yu', exampleWord: 'Umbrella', exampleId: 'payung' },
  { letter: 'V', ipa: '/viː/', indoSound: 'vi (bergetar)', exampleWord: 'Very', exampleId: 'sangat', trap: true, trapNote: 'Gigi atas sentuh bibir bawah & getarkan pita suara — beda dari F dan P!' },
  { letter: 'W', ipa: '/ˈdʌbəljuː/', indoSound: 'dabel-yu', exampleWord: 'Water', exampleId: 'air', trap: true, trapNote: 'Artinya harfiah "double U" (dua huruf U), BUKAN "we".' },
  { letter: 'X', ipa: '/eks/', indoSound: 'eks', exampleWord: 'Exam', exampleId: 'ujian' },
  { letter: 'Y', ipa: '/waɪ/', indoSound: 'wai', exampleWord: 'Yes', exampleId: 'ya' },
  { letter: 'Z', ipa: '/ziː/ · /zed/', indoSound: 'zi (US) / zed (UK)', exampleWord: 'Zero', exampleId: 'nol' },
];

export const CLOCK_PRESETS = [
  { hour: 7, minute: 0, digital: '7:00', naturalEn: "It's seven o'clock.", idText: 'Pukul tujuh tepat.' },
  { hour: 7, minute: 15, digital: '7:15', naturalEn: "It's a quarter past seven. (atau: seven fifteen)", idText: 'Pukul tujuh lewat seperempat (15 menit).' },
  { hour: 7, minute: 30, digital: '7:30', naturalEn: "It's half past seven. (atau: seven thirty)", idText: 'Pukul setengah delapan (tujuh lewat tiga puluh).' },
  { hour: 7, minute: 45, digital: '7:45', naturalEn: "It's a quarter to eight. (atau: seven forty-five)", idText: 'Pukul delapan kurang seperempat.' },
  { hour: 9, minute: 10, digital: '9:10', naturalEn: "It's ten past nine. (atau: nine ten)", idText: 'Pukul sembilan lewat sepuluh menit.' },
  { hour: 10, minute: 50, digital: '10:50', naturalEn: "It's ten to eleven. (atau: ten fifty)", idText: 'Pukul sebelas kurang sepuluh menit.' },
  { hour: 12, minute: 0, digital: '12:00 PM', naturalEn: "It's twelve noon / midday.", idText: 'Pukul dua belas siang tepat.' },
  { hour: 8, minute: 25, digital: '8:25', naturalEn: "It's twenty-five past eight. (atau: eight twenty-five)", idText: 'Pukul delapan lewat dua puluh lima.' },
];

export const NUMBER_GROUPS = [
  {
    title: 'Angka Dasar 0–12',
    items: [
      { num: '0', text: 'zero / oh' },
      { num: '1', text: 'one' },
      { num: '2', text: 'two' },
      { num: '3', text: 'three' },
      { num: '4', text: 'four' },
      { num: '5', text: 'five' },
      { num: '6', text: 'six' },
      { num: '7', text: 'seven' },
      { num: '8', text: 'eight' },
      { num: '9', text: 'nine' },
      { num: '10', text: 'ten' },
      { num: '11', text: 'eleven' },
      { num: '12', text: 'twelve' },
    ],
  },
  {
    title: 'Belasan (-TEEN) vs Puluhan (-TY)',
    items: [
      { num: '13', text: 'thirteen' },
      { num: '30', text: 'thirty' },
      { num: '14', text: 'fourteen' },
      { num: '40', text: 'forty' },
      { num: '15', text: 'fifteen' },
      { num: '50', text: 'fifty' },
      { num: '16', text: 'sixteen' },
      { num: '60', text: 'sixty' },
      { num: '17', text: 'seventeen' },
      { num: '70', text: 'seventy' },
      { num: '18', text: 'eighteen' },
      { num: '80', text: 'eighty' },
      { num: '19', text: 'nineteen' },
      { num: '90', text: 'ninety' },
    ],
  },
  {
    title: 'Ratusan, Ribuan, Harga & Tahun',
    items: [
      { num: '100', text: 'one hundred' },
      { num: '250', text: 'two hundred and fifty' },
      { num: '1,000', text: 'one thousand' },
      { num: '50,000', text: 'fifty thousand' },
      { num: '1,000,000', text: 'one million' },
      { num: '$4.50', text: 'four dollars fifty' },
      { num: '$12.99', text: 'twelve ninety-nine' },
      { num: '1998', text: 'nineteen ninety-eight' },
      { num: '2026', text: 'twenty twenty-six' },
    ],
  },
];

export const SURVIVAL_PHRASES: SurvivalPhrase[] = [
  // 1. Salam & Kenalan (15)
  { id: 'sp-1', category: 'Salam & Kenalan', en: 'Good morning! How are you today?', readHint: 'gud mor-ning! hau ar yu tu-dei?', idText: 'Selamat pagi! Apa kabar hari ini?' },
  { id: 'sp-2', category: 'Salam & Kenalan', en: "I'm doing great, thank you. How about you?", readHint: 'aim du-ing greit, thengk yu. hau e-baut yu?', idText: 'Saya baik sekali, terima kasih. Bagaimana dengan Anda?' },
  { id: 'sp-3', category: 'Salam & Kenalan', en: 'Hello, my name is Rifqy. Nice to meet you!', readHint: 'he-lou, mai neim iz Rifqy. nais tu mit yu!', idText: 'Halo, nama saya Rifqy. Senang bertemu dengan Anda!' },
  { id: 'sp-4', category: 'Salam & Kenalan', en: "Nice to meet you too! What's your name?", readHint: 'nais tu mit yu tu! wats yor neim?', idText: 'Senang bertemu dengan Anda juga! Siapa nama Anda?' },
  { id: 'sp-5', category: 'Salam & Kenalan', en: "I'm from Indonesia.", readHint: 'aim from in-do-ni-zya.', idText: 'Saya berasal dari Indonesia.' },
  { id: 'sp-6', category: 'Salam & Kenalan', en: 'Where are you from?', readHint: 'wer ar yu from?', idText: 'Anda berasal dari mana?' },
  { id: 'sp-7', category: 'Salam & Kenalan', en: 'What do you do for a living?', readHint: 'wat du yu du for e li-ving?', idText: 'Apa pekerjaan Anda sehari-hari?', noteId: 'Cara sopan & natural menanyakan pekerjaan.' },
  { id: 'sp-8', category: 'Salam & Kenalan', en: "I'm a student / I work in technology.", readHint: 'aim e styu-dent / ai werk in tek-no-lo-ji.', idText: 'Saya seorang mahasiswa / Saya bekerja di bidang teknologi.' },
  { id: 'sp-9', category: 'Salam & Kenalan', en: 'Long time no see! How have you been?', readHint: 'long taim nou si! hau hev yu bin?', idText: 'Lama tak jumpa! Bagaimana kabarmu selama ini?' },
  { id: 'sp-10', category: 'Salam & Kenalan', en: 'Have a wonderful day!', readHint: 'hev e wan-der-ful dei!', idText: 'Semoga harimu menyenangkan!' },
  { id: 'sp-11', category: 'Salam & Kenalan', en: 'See you tomorrow!', readHint: 'si yu tu-mo-rou!', idText: 'Sampai jumpa besok!' },
  { id: 'sp-12', category: 'Salam & Kenalan', en: 'Take care on your way home.', readHint: 'teik ker on yor wei houm.', idText: 'Hati-hati di jalan pulang.' },
  { id: 'sp-13', category: 'Salam & Kenalan', en: 'Thank you so much for your help!', readHint: 'thengk yu sou mac for yor help!', idText: 'Terima kasih banyak atas bantuan Anda!' },
  { id: 'sp-14', category: 'Salam & Kenalan', en: "You're very welcome. Anytime!", readHint: 'yor ve-ri wel-kam. e-ni-taim!', idText: 'Sama-sama. Kapan saja!' },
  { id: 'sp-15', category: 'Salam & Kenalan', en: 'Excuse me, may I ask you something?', readHint: 'iks-kyuz mi, mei ai ask yu sam-thing?', idText: 'Permisi, boleh saya bertanya sesuatu?' },

  // 2. Penyelamat Saat Tidak Paham (15) — PALING PENTING UNTUK PEMULA!
  { id: 'sp-16', category: 'Penyelamat Saat Tidak Paham', en: "I'm still learning English, so please speak slowly.", readHint: 'aim stil ler-ning ing-glisy, sou pliz spik slou-li.', idText: 'Saya masih belajar bahasa Inggris, jadi tolong bicara pelan-pelan.', noteId: 'Kalimat wajib nomor 1 — langsung membuat lawan bicara lebih sabar!' },
  { id: 'sp-17', category: 'Penyelamat Saat Tidak Paham', en: 'Sorry, could you repeat that, please?', readHint: 'so-ri, kud yu ri-pit dhet, pliz?', idText: 'Maaf, bisakah Anda mengulanginya?' },
  { id: 'sp-18', category: 'Penyelamat Saat Tidak Paham', en: "Sorry, I didn't catch that last word.", readHint: 'so-ri, ai di-dent kec dhet last werd.', idText: 'Maaf, saya kurang menangkap kata terakhir tadi.' },
  { id: 'sp-19', category: 'Penyelamat Saat Tidak Paham', en: 'What does this word mean?', readHint: 'wat daz dhis werd min?', idText: 'Apa arti kata ini?' },
  { id: 'sp-20', category: 'Penyelamat Saat Tidak Paham', en: 'How do you pronounce this word?', readHint: 'hau du yu pro-nauns dhis werd?', idText: 'Bagaimana cara mengucapkan kata ini?' },
  { id: 'sp-21', category: 'Penyelamat Saat Tidak Paham', en: 'Could you spell that for me, please?', readHint: 'kud yu spel dhet for mi, pliz?', idText: 'Bisakah Anda mengejakannya untuk saya?' },
  { id: 'sp-22', category: 'Penyelamat Saat Tidak Paham', en: 'Could you write it down, please?', readHint: 'kud yu rait it daun, pliz?', idText: 'Bisakah Anda menuliskannya?' },
  { id: 'sp-23', category: 'Penyelamat Saat Tidak Paham', en: 'How do you say "terima kasih" in English?', readHint: 'hau du yu sei ... in ing-glisy?', idText: 'Bagaimana cara mengatakan "..." dalam bahasa Inggris?' },
  { id: 'sp-24', category: 'Penyelamat Saat Tidak Paham', en: 'Give me a second to think, please.', readHint: 'giv mi e se-ken tu thingk, pliz.', idText: 'Beri saya waktu sebentar untuk berpikir ya.' },
  { id: 'sp-25', category: 'Penyelamat Saat Tidak Paham', en: 'Do you mean ...?', readHint: 'du yu min ...?', idText: 'Apakah maksud Anda ...?' },
  { id: 'sp-26', category: 'Penyelamat Saat Tidak Paham', en: 'Oh, I understand now! Thank you.', readHint: 'ou, ai an-der-stend nau! thengk yu.', idText: 'Oh, saya mengerti sekarang! Terima kasih.' },
  { id: 'sp-27', category: 'Penyelamat Saat Tidak Paham', en: "I'm not sure, let me check.", readHint: 'aim not syur, let mi cek.', idText: 'Saya kurang yakin, biar saya cek dulu.' },
  { id: 'sp-28', category: 'Penyelamat Saat Tidak Paham', en: 'Could you give me an example?', readHint: 'kud yu giv mi en ig-zem-pel?', idText: 'Bisakah Anda memberi saya satu contoh?' },
  { id: 'sp-29', category: 'Penyelamat Saat Tidak Paham', en: 'Did I say that correctly?', readHint: 'did ai sei dhet ko-rekt-li?', idText: 'Apakah pengucapan saya tadi sudah benar?' },
  { id: 'sp-30', category: 'Penyelamat Saat Tidak Paham', en: 'No worries! Take your time.', readHint: 'nou wa-riz! teik yor taim.', idText: 'Tidak apa-apa! Santai saja.' },

  // 3. Kafe & Restoran (15)
  { id: 'sp-31', category: 'Kafe & Restoran', en: 'A table for two, please.', readHint: 'e tei-bel for tu, pliz.', idText: 'Meja untuk dua orang, tolong.' },
  { id: 'sp-32', category: 'Kafe & Restoran', en: 'Could I see the menu, please?', readHint: 'kud ai si dhe men-yu, pliz?', idText: 'Boleh saya lihat menunya?' },
  { id: 'sp-33', category: 'Kafe & Restoran', en: "I'd like an iced latte with less sugar, please.", readHint: 'aid laik en aist la-tei widh les syu-ger, pliz.', idText: 'Saya pesan es latte dengan sedikit gula, tolong.' },
  { id: 'sp-34', category: 'Kafe & Restoran', en: 'Can I have this for here / to go?', readHint: 'ken ai hev dhis for hir / tu gou?', idText: 'Boleh makan di sini / dibungkus pulang?' },
  { id: 'sp-35', category: 'Kafe & Restoran', en: 'What do you recommend here?', readHint: 'wat du yu re-ko-mend hir?', idText: 'Menu apa yang Anda rekomendasikan di sini?' },
  { id: 'sp-36', category: 'Kafe & Restoran', en: 'Is this dish halal / vegetarian?', readHint: 'iz dhis disy ha-lal / ve-je-te-ri-en?', idText: 'Apakah hidangan ini halal / vegetarian?' },
  { id: 'sp-37', category: 'Kafe & Restoran', en: 'Does this contain pork or peanuts?', readHint: 'daz dhis kon-tein pork or pi-nats?', idText: 'Apakah ini mengandung daging babi atau kacang?' },
  { id: 'sp-38', category: 'Kafe & Restoran', en: 'Not too spicy, please.', readHint: 'not tu spai-si, pliz.', idText: 'Jangan terlalu pedas ya.' },
  { id: 'sp-39', category: 'Kafe & Restoran', en: 'Could I get a glass of warm water?', readHint: 'kud ai get e glas ov worm wo-ter?', idText: 'Boleh saya minta segelas air hangat?' },
  { id: 'sp-40', category: 'Kafe & Restoran', en: 'Everything tastes delicious!', readHint: 'ev-ri-thing teists di-li-syes!', idText: 'Semuanya terasa lezat sekali!' },
  { id: 'sp-41', category: 'Kafe & Restoran', en: 'Excuse me, could we have the bill, please?', readHint: 'iks-kyuz mi, kud wi hev dhe bil, pliz?', idText: 'Permisi, boleh kami minta tagihannya?' },
  { id: 'sp-42', category: 'Kafe & Restoran', en: 'Can we split the bill?', readHint: 'ken wi split dhe bil?', idText: 'Bisakah kami membayar terpisah?' },
  { id: 'sp-43', category: 'Kafe & Restoran', en: 'Do you accept credit cards or QR payment?', readHint: 'du yu ek-sept kre-dit kardz?', idText: 'Apakah menerima kartu kredit atau pembayaran QR?' },
  { id: 'sp-44', category: 'Kafe & Restoran', en: 'Where is the restroom, please?', readHint: 'wer iz dhe rest-rum, pliz?', idText: 'Di mana letak toiletnya?' },
  { id: 'sp-45', category: 'Kafe & Restoran', en: "That's all for now, thank you.", readHint: 'dhets ol for nau, thengk yu.', idText: 'Itu saja dulu, terima kasih.' },

  // 4. Belanja & Harga (14)
  { id: 'sp-46', category: 'Belanja & Harga', en: "I'm just looking around, thank you.", readHint: 'aim jast lu-king e-raund, thengk yu.', idText: 'Saya hanya lihat-lihat dulu, terima kasih.' },
  { id: 'sp-47', category: 'Belanja & Harga', en: 'How much is this?', readHint: 'hau mac iz dhis?', idText: 'Berapa harga barang ini?' },
  { id: 'sp-48', category: 'Belanja & Harga', en: 'How much are these shoes?', readHint: 'hau mac ar dhiz syuz?', idText: 'Berapa harga sepatu ini?' },
  { id: 'sp-49', category: 'Belanja & Harga', en: 'Do you have this in a larger / smaller size?', readHint: 'du yu hev dhis in e lar-jer / smo-ler saiz?', idText: 'Apakah ada ukuran yang lebih besar / kecil?' },
  { id: 'sp-50', category: 'Belanja & Harga', en: 'Can I try this on?', readHint: 'ken ai trai dhis on?', idText: 'Boleh saya coba pakai ini?' },
  { id: 'sp-51', category: 'Belanja & Harga', en: 'Where is the fitting room?', readHint: 'wer iz dhe fi-ting rum?', idText: 'Di mana ruang pas / ruang ganti?' },
  { id: 'sp-52', category: 'Belanja & Harga', en: 'Do you have it in another color?', readHint: 'du yu hev it in e-na-dher ka-ler?', idText: 'Apakah ada warna lainnya?' },
  { id: 'sp-53', category: 'Belanja & Harga', en: 'Is there any discount on this item?', readHint: 'iz dher e-ni dis-kaunt on dhis ai-tem?', idText: 'Apakah ada diskon untuk barang ini?' },
  { id: 'sp-54', category: 'Belanja & Harga', en: "That's a bit too expensive for me.", readHint: 'dhets e bit tu iks-pen-siv for mi.', idText: 'Itu agak terlalu mahal untuk saya.' },
  { id: 'sp-55', category: 'Belanja & Harga', en: "I'll take this one, please.", readHint: 'ail teik dhis wan, pliz.', idText: 'Saya ambil yang ini ya.' },
  { id: 'sp-56', category: 'Belanja & Harga', en: 'Could I have a receipt, please?', readHint: 'kud ai hev e ri-sit, pliz?', idText: 'Boleh saya minta struk belanjanya?', noteId: 'Huruf "p" pada "receipt" tidak dibaca (/rɪˈsiːt/)!' },
  { id: 'sp-57', category: 'Belanja & Harga', en: "I don't need a plastic bag, thanks.", readHint: 'ai dount nid e plas-tik beg, thengks.', idText: 'Saya tidak butuh kantong plastik, terima kasih.' },
  { id: 'sp-58', category: 'Belanja & Harga', en: 'Can I exchange or return this?', readHint: 'ken ai iks-ceinj or ri-tern dhis?', idText: 'Bisakah saya menukar atau mengembalikan barang ini?' },
  { id: 'sp-59', category: 'Belanja & Harga', en: 'What time do you close tonight?', readHint: 'wat taim du yu klouz tu-nait?', idText: 'Jam berapa toko tutup malam ini?' },

  // 5. Arah & Transportasi (14)
  { id: 'sp-60', category: 'Arah & Transportasi', en: 'Excuse me, how do I get to the train station?', readHint: 'iks-kyuz mi, hau du ai get tu dhe trein stei-syen?', idText: 'Permisi, bagaimana cara menuju stasiun kereta?' },
  { id: 'sp-61', category: 'Arah & Transportasi', en: 'Is it far from here on foot?', readHint: 'iz it far from hir on fut?', idText: 'Apakah jauh dari sini kalau jalan kaki?' },
  { id: 'sp-62', category: 'Arah & Transportasi', en: 'Go straight, then turn left at the traffic light.', readHint: 'gou streit, dhen tern left et dhe tre-fik lait.', idText: 'Jalan lurus, lalu belok kiri di lampu lalu lintas.' },
  { id: 'sp-63', category: 'Arah & Transportasi', en: 'Turn right at the corner.', readHint: 'tern rait et dhe kor-ner.', idText: 'Belok kanan di pojokan.' },
  { id: 'sp-64', category: 'Arah & Transportasi', en: "It's right across from the bank.", readHint: 'its rait e-kros from dhe bengk.', idText: 'Lokasinya persis di seberang bank.' },
  { id: 'sp-65', category: 'Arah & Transportasi', en: 'Which bus goes to the city center?', readHint: 'wic bas gouz tu dhe si-ti sen-ter?', idText: 'Bus nomor berapa yang menuju pusat kota?' },
  { id: 'sp-66', category: 'Arah & Transportasi', en: 'One round-trip ticket to Central Station, please.', readHint: 'wan raund-trip ti-ket tu sen-tral stei-syen, pliz.', idText: 'Satu tiket pulang-pergi ke Stasiun Sentral, tolong.' },
  { id: 'sp-67', category: 'Arah & Transportasi', en: 'Which platform does the train leave from?', readHint: 'wic plet-form daz dhe trein liv from?', idText: 'Kereta berangkat dari peron berapa?' },
  { id: 'sp-68', category: 'Arah & Transportasi', en: 'How long does the ride take?', readHint: 'hau long daz dhe raid teik?', idText: 'Berapa lama perjalanannya?' },
  { id: 'sp-69', category: 'Arah & Transportasi', en: 'Could you drop me off near the main entrance?', readHint: 'kud yu drop mi of nir dhe mein en-trens?', idText: 'Bisa turunkan saya dekat pintu masuk utama?' },
  { id: 'sp-70', category: 'Arah & Transportasi', en: 'Is this seat taken?', readHint: 'iz dhis sit tei-ken?', idText: 'Apakah kursi ini sudah ada yang menempati?' },
  { id: 'sp-71', category: 'Arah & Transportasi', en: "I'm lost. Could you show me on this map?", readHint: 'aim lost. kud yu syou mi on dhis mep?', idText: 'Saya tersesat. Bisakah Anda tunjukkan di peta ini?' },
  { id: 'sp-72', category: 'Arah & Transportasi', en: 'Stop here, please. Thank you, driver!', readHint: 'stop hir, pliz. thengk yu, drai-ver!', idText: 'Berhenti di sini ya. Terima kasih, Pak Sopir!' },
  { id: 'sp-73', category: 'Arah & Transportasi', en: 'What time is the last train?', readHint: 'wat taim iz dhe last trein?', idText: 'Jam berapa kereta terakhir berangkat?' },

  // 6. Hotel & Bandara (13)
  { id: 'sp-74', category: 'Hotel & Bandara', en: 'I have a reservation under my name.', readHint: 'ai hev e re-zer-vei-syen an-der mai neim.', idText: 'Saya punya pemesanan atas nama saya.' },
  { id: 'sp-75', category: 'Hotel & Bandara', en: "Here is my passport and booking confirmation.", readHint: 'hir iz mai pas-port end bu-king kon-fer-mei-syen.', idText: 'Ini paspor dan bukti pemesanan saya.' },
  { id: 'sp-76', category: 'Hotel & Bandara', en: 'What is the Wi-Fi password?', readHint: 'wat iz dhe wai-fai pas-werd?', idText: 'Apa kata sandi Wi-Fi-nya?' },
  { id: 'sp-77', category: 'Hotel & Bandara', en: 'Is breakfast included in the room rate?', readHint: 'iz brek-fest in-klu-did in dhe rum reit?', idText: 'Apakah sarapan sudah termasuk harga kamar?' },
  { id: 'sp-78', category: 'Hotel & Bandara', en: 'What time is check-out tomorrow?', readHint: 'wat taim iz cek-aut tu-mo-rou?', idText: 'Jam berapa batas check-out besok?' },
  { id: 'sp-79', category: 'Hotel & Bandara', en: 'Could I leave my luggage here for a few hours?', readHint: 'kud ai liv mai la-gij hir for e fyu au-erz?', idText: 'Boleh saya titipkan koper di sini beberapa jam?' },
  { id: 'sp-80', category: 'Hotel & Bandara', en: 'Where is the check-in counter for this airline?', readHint: 'wer iz dhe cek-in kaun-ter for dhis er-lain?', idText: 'Di mana loket check-in untuk maskapai ini?' },
  { id: 'sp-81', category: 'Hotel & Bandara', en: 'I would like a window seat, please.', readHint: 'ai wud laik e win-dou sit, pliz.', idText: 'Saya ingin kursi dekat jendela, tolong.' },
  { id: 'sp-82', category: 'Hotel & Bandara', en: 'Where is boarding gate twelve?', readHint: 'wer iz bor-ding geit twelv?', idText: 'Di mana gerbang keberangkatan 12?' },
  { id: 'sp-83', category: 'Hotel & Bandara', en: 'Is my flight on time or delayed?', readHint: 'iz mai flait on taim or di-leid?', idText: 'Apakah penerbangan saya tepat waktu atau tertunda?' },
  { id: 'sp-84', category: 'Hotel & Bandara', en: "I'm here for tourism / a business conference.", readHint: 'aim hir for tu-ri-zem / e biz-nis kon-fe-rens.', idText: 'Saya datang untuk wisata / konferensi bisnis.' },
  { id: 'sp-85', category: 'Hotel & Bandara', en: "I'll be staying for five days.", readHint: 'ail bi stei-ing for faiv deiz.', idText: 'Saya akan tinggal selama lima hari.' },
  { id: 'sp-86', category: 'Hotel & Bandara', en: 'Could I have an extra towel, please?', readHint: 'kud ai hev en eks-tra tau-el, pliz?', idText: 'Boleh saya minta handuk tambahan?' },

  // 7. Kerja & Kelas Online (14)
  { id: 'sp-87', category: 'Kerja & Kelas Online', en: 'Can you hear me clearly?', readHint: 'ken yu hir mi klir-li?', idText: 'Apakah suara saya terdengar jelas?' },
  { id: 'sp-88', category: 'Kerja & Kelas Online', en: 'Can you see my screen?', readHint: 'ken yu si mai skrin?', idText: 'Apakah layar saya terlihat?' },
  { id: 'sp-89', category: 'Kerja & Kelas Online', en: 'Sorry, your audio cut out for a second.', readHint: 'so-ri, yor o-di-ou kat aut for e se-ken.', idText: 'Maaf, suara Anda sempat terputus sebentar.' },
  { id: 'sp-90', category: 'Kerja & Kelas Online', en: 'You are on mute!', readHint: 'yu ar on myut!', idText: 'Mikrofon Anda masih dibisukan (mute)!' },
  { id: 'sp-91', category: 'Kerja & Kelas Online', en: 'Let me share my screen now.', readHint: 'let mi syer mai skrin nau.', idText: 'Izinkan saya membagikan layar sekarang.' },
  { id: 'sp-92', category: 'Kerja & Kelas Online', en: "That makes total sense. I agree!", readHint: 'dhet meiks tou-tel sens. ai e-gri!', idText: 'Sangat masuk akal. Saya setuju!', noteId: 'Ingat: "I agree", BUKAN "I am agree"!' },
  { id: 'sp-93', category: 'Kerja & Kelas Online', en: 'Could we reschedule our meeting to Thursday?', readHint: 'kud wi ri-ske-jul au-er mi-ting tu therz-dei?', idText: 'Bisakah kita menjadwalkan ulang rapat ke hari Kamis?' },
  { id: 'sp-94', category: 'Kerja & Kelas Online', en: "I'll send you the file right after this call.", readHint: 'ail send yu dhe fail rait af-ter dhis kol.', idText: 'Saya akan mengirim berkasnya segera setelah panggilan ini.' },
  { id: 'sp-95', category: 'Kerja & Kelas Online', en: "I'm working on it right now.", readHint: 'aim wer-king on it rait nau.', idText: 'Saya sedang mengerjakannya sekarang.' },
  { id: 'sp-96', category: 'Kerja & Kelas Online', en: 'Let me double-check and get back to you.', readHint: 'let mi da-bel cek end get bek tu yu.', idText: 'Biar saya cek ulang dulu dan segera kabari Anda.' },
  { id: 'sp-97', category: 'Kerja & Kelas Online', en: 'Do you have any questions so far?', readHint: 'du yu hev e-ni kwes-cens sou far?', idText: 'Apakah ada pertanyaan sejauh ini?' },
  { id: 'sp-98', category: 'Kerja & Kelas Online', en: 'Thanks everyone for joining today!', readHint: 'thengks ev-ri-wan for joi-ning tu-dei!', idText: 'Terima kasih semuanya sudah bergabung hari ini!' },
  { id: 'sp-99', category: 'Kerja & Kelas Online', en: 'Please let me know if you need anything else.', readHint: 'pliz let mi nou if yu nid e-ni-thing els.', idText: 'Kabari saya ya jika ada hal lain yang dibutuhkan.' },
  { id: 'sp-100', category: 'Kerja & Kelas Online', en: 'Step by step, I am getting better every day!', readHint: 'step bai step, ai em ge-ting be-ter ev-ri dei!', idText: 'Selangkah demi selangkah, saya makin mahir setiap hari!' },
];

export const THIRTY_DAY_PLAN: DayPlanStep[] = [
  // MINGGU 1: Fondasi Nol Mutlak (Bunyi, Alfabet, Angka, Frasa Hari 1)
  { day: 1, week: 1, title: 'Kenalan dengan 26 Huruf A–Z & 8 Huruf Jebakan', focus: 'Alfabet & Ejaan', durationMinutes: 20, tasks: ['Klik & tirukan 26 huruf di Papan A–Z', 'Hafalkan 8 huruf jebakan (A, E, I, G, J, H, R, W)', 'Coba 5 soal Kuis Ejaan Nama'], actionLabel: 'Buka Papan A–Z', targetRoute: 'zero-start', targetZeroTab: 'alphabet' },
  { day: 2, week: 1, title: '15 Frasa Penyelamat Saat Tidak Paham', focus: 'Survival Hari Pertama', durationMinutes: 20, tasks: ['Dengarkan & ucapkan keras 15 Frasa Penyelamat ("Could you repeat slowly?")', 'Simpan 5 frasa paling penting ke SRS', 'Ulas 6 kartu awal di Kartu Memori SRS'], actionLabel: 'Buka 100 Frasa Survival', targetRoute: 'zero-start', targetZeroTab: 'phrases' },
  { day: 3, week: 1, title: 'Angka 0–100, Harga & Jam Visual', focus: 'Angka & Waktu', durationMinutes: 20, tasks: ['Bedakan bunyi -TEEN (13–19) vs -TY (30–90)', 'Mainkan Jam Analog Visual (quarter past / half past)', 'Lulus 5 soal Tebak Jam dari Audio'], actionLabel: 'Buka Angka & Jam', targetRoute: 'zero-start', targetZeroTab: 'numbers' },
  { day: 4, week: 1, title: 'Unit PRE-A1 · 01: Fonik & Bunyi Kunci', focus: 'Bacaan + Audio', durationMinutes: 25, tasks: ['Baca panduan fonik & centang Can-Do PRE-A1 · 01', 'Dengarkan dialog "At the Hotel Front Desk"', 'Latih 4 kalimat shadowing di Lab Bicara'], actionLabel: 'Buka PRE-A1 · 01', targetRoute: 'unit', targetUnitId: 'pre-a1-u1' },
  { day: 5, week: 1, title: 'Pelatih Telinga: Minimal Pairs (ship vs sheep)', focus: 'Ketajaman Telinga', durationMinutes: 15, tasks: ['Selesaikan 10 ronde Minimal Pairs di Gym Kefasihan', 'Ulas semua kartu jatuh tempo di SRS', 'Cek posisi lidah /θ/ dan /ð/ di Peta IPA'], actionLabel: 'Buka Minimal Pairs', targetRoute: 'fluency' },
  { day: 6, week: 1, title: 'Roleplay Pertama: Kenalan & Check-in Hotel', focus: 'Ngobrol 2 Arah', durationMinutes: 20, tasks: ['Selesaikan Roleplay #1 (Kenalan Internasional)', 'Selesaikan Roleplay #3 (Check-in Hotel)', 'Tulis kartu perkenalan singkat di PRE-A1 · 01'], actionLabel: 'Mulai Roleplay', targetRoute: 'roleplay' },
  { day: 7, week: 1, title: 'Ulasan Minggu 1 & Kuis PRE-A1 · 01', focus: 'Konsolidasi', durationMinutes: 20, tasks: ['Kerjakan Kuis Unit PRE-A1 · 01 (target ≥80%)', 'Ulas semua kartu SRS jatuh tempo', 'Istirahat sejenak — rayakan minggu pertama!'], actionLabel: 'Kerjakan Kuis', targetRoute: 'unit', targetUnitId: 'pre-a1-u1' },

  // MINGGU 2: Menyusun Kalimat Pertama (To Be, Artikel, SVO)
  { day: 8, week: 2, title: 'Lego Kalimat SVO & Urutan Kata Sifat', focus: 'Struktur Kalimat', durationMinutes: 20, tasks: ['Rakit 5 kalimat sendiri di Lego Kalimat SVO', 'Pahami beda "mobil merah" → "a red car"', 'Putar audio & tirukan setiap kalimat rakitan Anda'], actionLabel: 'Buka Lego Kalimat', targetRoute: 'zero-start', targetZeroTab: 'svo' },
  { day: 9, week: 2, title: 'Unit PRE-A1 · 02: Kata Ganti & To Be (am/is/are)', focus: 'Grammar Inti', durationMinutes: 25, tasks: ['Pelajari tabel am/is/are & his/her', 'Masukkan 10 kosakata unit ke dek SRS', 'Baca dialog "First Day at Bootcamp"'], actionLabel: 'Buka PRE-A1 · 02', targetRoute: 'unit', targetUnitId: 'pre-a1-u2' },
  { day: 10, week: 2, title: 'Bicara, Menulis & Kuis PRE-A1 · 02', focus: 'Produksi Aktif', durationMinutes: 25, tasks: ['Latih Mode Dikte di PRE-A1 · 02', 'Tulis profil diri + 1 teman di Lab Menulis', 'Lulus Kuis PRE-A1 · 02 ≥80%'], actionLabel: 'Lanjutkan PRE-A1 · 02', targetRoute: 'unit', targetUnitId: 'pre-a1-u2' },
  { day: 11, week: 2, title: 'Unit PRE-A1 · 03: Artikel a/an/the & There is/are', focus: 'Benda Sekitar', durationMinutes: 25, tasks: ['Pahami kunci "a university" vs "an hour"', 'Baca & simak "My Study Corner at Home"', 'Tambahkan 10 kosakata benda kamar ke SRS'], actionLabel: 'Buka PRE-A1 · 03', targetRoute: 'unit', targetUnitId: 'pre-a1-u3' },
  { day: 12, week: 2, title: 'Menulis Deskripsi Kamar & Kuis PRE-A1 · 03', focus: 'Menulis + Kuis', durationMinutes: 25, tasks: ['Deskripsikan meja/kamar Anda di Lab Menulis', 'Kerjakan Kuis PRE-A1 · 03 ≥80%', 'Ulas seluruh dek SRS jatuh tempo'], actionLabel: 'Lanjutkan PRE-A1 · 03', targetRoute: 'unit', targetUnitId: 'pre-a1-u3' },
  { day: 13, week: 2, title: 'Muat 15 Kata Pertama dari NGSL Band 1', focus: 'Kosakata 92%', durationMinutes: 20, tasks: ['Buka Korpus NGSL & muat 15 kata Band 1 ke SRS', 'Klik 5 kata untuk melihat arti Indonesia otomatis', 'Latih Minimal Pairs 5 menit'], actionLabel: 'Buka Korpus NGSL', targetRoute: 'ngsl' },
  { day: 14, week: 2, title: 'Ujian Sertifikasi Level Pre-A1!', focus: 'Milestone 1', durationMinutes: 20, tasks: ['Ikuti Ujian Sertifikasi Pre-A1 (target ≥75%)', 'Pelajari pembahasan soal yang masih salah', 'Siap naik ke Level A1!'], actionLabel: 'Ikuti Ujian Pre-A1', targetRoute: 'exams' },

  // MINGGU 3: Kehidupan Sehari-hari (Level A1 — Setara Irodori Starter)
  { day: 15, week: 3, title: 'Unit A1 · 01: Rutinitas Harian (Simple Present)', focus: 'Rutinitas', durationMinutes: 25, tasks: ['Kuasai aturan -s/-es & do/does', 'Baca cerita "A Weekday in Maya’s Life"', 'Masukkan 10 kosakata rutinitas ke SRS'], actionLabel: 'Buka A1 · 01', targetRoute: 'unit', targetUnitId: 'a1-u1' },
  { day: 16, week: 3, title: 'Shadowing, Dikte & Menulis Rutinitas (A1 · 01)', focus: 'Output A1', durationMinutes: 25, tasks: ['Latih shadowing & dikte di A1 · 01', 'Tulis jadwal harian Anda di Lab Menulis', 'Lulus Kuis A1 · 01 ≥80%'], actionLabel: 'Lanjutkan A1 · 01', targetRoute: 'unit', targetUnitId: 'a1-u1' },
  { day: 17, week: 3, title: 'Unit A1 · 02: Makanan & Memesan di Kafe', focus: 'Kafe & Belanja', durationMinutes: 25, tasks: ['Pahami Countable vs Uncountable + some/any', 'Baca dialog "Lunch at Green Leaf Café"', 'Pelajari 15 frasa Kafe & Restoran'], actionLabel: 'Buka A1 · 02', targetRoute: 'unit', targetUnitId: 'a1-u2' },
  { day: 18, week: 3, title: 'Roleplay Kafe & Kuis A1 · 02', focus: 'Simulasi Nyata', durationMinutes: 20, tasks: ['Selesaikan Roleplay #2 (Memesan di Kafe)', 'Kerjakan Kuis A1 · 02 ≥80%', 'Ulas kartu SRS hari ini'], actionLabel: 'Buka Roleplay Kafe', targetRoute: 'roleplay' },
  { day: 19, week: 3, title: 'Unit A1 · 03: Present Continuous & in/on/at', focus: 'Sedang Terjadi', durationMinutes: 25, tasks: ['Hafalkan Segitiga Emas IN → ON → AT', 'Baca dialog "Finding the City Library"', 'Tambahkan 10 kosakata arah jalan ke SRS'], actionLabel: 'Buka A1 · 03', targetRoute: 'unit', targetUnitId: 'a1-u3' },
  { day: 20, week: 3, title: 'Roleplay Arah Jalan & Kuis A1 · 03', focus: 'Navigasi Kota', durationMinutes: 25, tasks: ['Selesaikan Roleplay #4 (Tanya Arah ke Stasiun)', 'Tulis pesan lokasi Anda di Lab Menulis A1 · 03', 'Lulus Kuis A1 · 03 ≥80%'], actionLabel: 'Buka Roleplay Arah', targetRoute: 'roleplay' },
  { day: 21, week: 3, title: 'Ulasan Minggu 3 + Imersi Audio Asli Pertama', focus: 'Imersi VOA/ELLLO', durationMinutes: 25, tasks: ['Dengarkan 1 episode VOA Let’s Learn English (link di Lab Referensi)', 'Catat 2 kalimat baru di Tambang Kalimat', 'Ulas seluruh dek SRS'], actionLabel: 'Buka Sumber Irodori', targetRoute: 'references' },

  // MINGGU 4: Lompatan Percaya Diri & Ujian Sertifikasi A1
  { day: 22, week: 4, title: 'Mulai Teknik Bicara 4-3-2 Pertama Anda!', focus: 'Anti-Gagap', durationMinutes: 15, tasks: ['Pilih topik "Ideal Morning Routine" di Gym Kefasihan', 'Bicara 3 ronde menyusut (90s → 60s → 45s)', 'Jangan berhenti saat lupa kata — cari padanan sederhana!'], actionLabel: 'Buka Teknik 4-3-2', targetRoute: 'fluency' },
  { day: 23, week: 4, title: 'Kenalan dengan 20 Irregular Verbs A1', focus: 'Kata Kerja Dasar', durationMinutes: 20, tasks: ['Dengar 20 Irregular Verbs A1 di Lab Referensi', 'Coba 10 ronde Refleks Cepat Irregular Verbs', 'Ulas kartu SRS'], actionLabel: 'Buka Irregular Verbs', targetRoute: 'fluency' },
  { day: 24, week: 4, title: 'Roleplay Kerja & Kelas Online', focus: 'Karier Dasar', durationMinutes: 20, tasks: ['Pelajari 14 frasa Kerja & Kelas Online di 100 Frasa Survival', 'Selesaikan Roleplay #5 (Small Talk Kerja)', 'Ulas dek SRS'], actionLabel: 'Buka Roleplay Kerja', targetRoute: 'roleplay' },
  { day: 25, week: 4, title: 'Cek Ukuran Kosakata & Muat Batch NGSL #2', focus: 'Ekspansi NGSL', durationMinutes: 20, tasks: ['Ikuti Cek Cepat Kosakata (2 menit) di Korpus NGSL', 'Muat 15 kata baru dari NGSL Band 1 ke SRS', 'Coba tempel 1 paragraf berita di Text Profiler'], actionLabel: 'Buka Korpus NGSL', targetRoute: 'ngsl' },
  { day: 26, week: 4, title: 'Pengantar Masa Lalu: Intip Unit A2 · 01', focus: 'Jembatan ke A2', durationMinutes: 25, tasks: ['Pelajari Simple Past (V2) & bunyi -ed (/t/, /d/, /ɪd/)', 'Baca cerita "A Rainy Sunday in Bandung"', 'Tambahkan kosakata A2 · 01 ke SRS'], actionLabel: 'Buka A2 · 01', targetRoute: 'unit', targetUnitId: 'a2-u1' },
  { day: 27, week: 4, title: 'Bedah Total 16 Tenses (Peta Besar)', focus: 'Peta Waktu', durationMinutes: 20, tasks: ['Buka Matriks 16 Tenses di Lab Referensi', 'Bandingkan hanya 4 tense inti dulu: Present, Continuous, Past, Future', 'Putar contoh audio tiap tense'], actionLabel: 'Buka Matriks Tenses', targetRoute: 'references' },
  { day: 28, week: 4, title: 'Ulasan Total Seluruh Kartu SRS & Minimal Pairs', focus: 'Pemantapan', durationMinutes: 20, tasks: ['Nolkan seluruh antrean jatuh tempo SRS', 'Raih akurasi ≥80% pada 12 ronde Minimal Pairs', 'Cek 44 bunyi IPA khusus filter Jebakan ID'], actionLabel: 'Buka Kartu SRS', targetRoute: 'srs' },
  { day: 29, week: 4, title: 'Latihan Menulis Bebas & Cek Jebakan Indonesia', focus: 'Evaluasi Tulisan', durationMinutes: 20, tasks: ['Tulis cerita akhir pekan 60 kata di A2 · 01', 'Pastikan 0 peringatan di Detektor Jebakan Indonesia', 'Dengarkan & bandingkan dengan contoh jawaban'], actionLabel: 'Buka Lab Menulis', targetRoute: 'unit', targetUnitId: 'a2-u1' },
  { day: 30, week: 4, title: 'HARI KELULUSAN: Ujian Sertifikasi Level A1!', focus: 'Sertifikasi A1', durationMinutes: 25, tasks: ['Ikuti Ujian Sertifikasi Level A1 (target lulus ≥75%)', 'Ikuti ulang Tes Penempatan CEFR untuk melihat lonjakan skor', 'Matikan Mode Pemula & lanjutkan perjalanan A2 → C2!'], actionLabel: 'Ikuti Ujian A1', targetRoute: 'exams' },
];
