export type PatternCategory =
  | 'Keinginan & Kebutuhan'
  | 'Bertanya & Informasi'
  | 'Rutinitas & Kebiasaan'
  | 'Sopan Santun & Transaksi'
  | 'Perasaan & Pendapat'
  | 'Rencana & Pengalaman';

export interface PatternSlotOption {
  en: string;
  readHint: string;
  id: string;
}

export interface SentencePattern {
  id: string;
  category: PatternCategory;
  formulaEn: string;
  formulaId: string;
  prefixEn: string;
  suffixEn?: string;
  prefixId: string;
  suffixId?: string;
  tipId: string;
  slots: PatternSlotOption[];
}

export const SENTENCE_PATTERN_CATEGORIES: PatternCategory[] = [
  'Keinginan & Kebutuhan',
  'Bertanya & Informasi',
  'Rutinitas & Kebiasaan',
  'Sopan Santun & Transaksi',
  'Perasaan & Pendapat',
  'Rencana & Pengalaman',
];

export const SENTENCE_PATTERNS: SentencePattern[] = [
  // 1. Keinginan & Kebutuhan (5)
  {
    id: 'pat-1',
    category: 'Keinginan & Kebutuhan',
    formulaEn: 'I want to + [Kata Kerja V1]',
    formulaId: 'Saya ingin + [melakukan sesuatu]',
    prefixEn: 'I want to ',
    prefixId: 'Saya ingin ',
    tipId: 'Selalu pakai kata kerja bentuk pertama (tanpa -ing/-s) setelah "want to". Dalam obrolan cepat sering terdengar "wanna".',
    slots: [
      { en: 'learn English fast.', readHint: 'ai wont tu lern ing-glisy fast', id: 'belajar bahasa Inggris dengan cepat.' },
      { en: 'drink a glass of cold water.', readHint: 'ai wont tu dringk e glas ov kould wo-ter', id: 'minum segelas air dingin.' },
      { en: 'order fried rice for lunch.', readHint: 'ai wont tu or-der fraid rais for lanc', id: 'memesan nasi goreng untuk makan siang.' },
      { en: 'rest at home tonight.', readHint: 'ai wont tu rest et houm tu-nait', id: 'beristirahat di rumah malam ini.' },
    ],
  },
  {
    id: 'pat-2',
    category: 'Keinginan & Kebutuhan',
    formulaEn: 'I need + [Benda / to + Aksi]',
    formulaId: 'Saya butuh / perlu + [...]',
    prefixEn: 'I need ',
    prefixId: 'Saya butuh ',
    tipId: 'Pakai "need" untuk kebutuhan mendesak atau penting (lebih kuat dari "want").',
    slots: [
      { en: 'some warm water, please.', readHint: 'ai niid sam worm wo-ter, pliz', id: 'sedikit air hangat, tolong.' },
      { en: 'a five-minute break.', readHint: 'ai niid e faiv mi-nit breik', id: 'istirahat lima menit.' },
      { en: 'to check my email now.', readHint: 'ai niid tu cek mai i-meil nau', id: 'mengecek email saya sekarang.' },
      { en: 'more practice in listening.', readHint: 'ai niid mor prek-tis in li-se-ning', id: 'lebih banyak latihan mendengar.' },
    ],
  },
  {
    id: 'pat-3',
    category: 'Keinginan & Kebutuhan',
    formulaEn: "I'd like + [Benda / to + Aksi]",
    formulaId: 'Saya mau / berkenan + [...] (lebih sopan)',
    prefixEn: "I'd like ",
    prefixId: 'Saya ingin (sopan) ',
    tipId: '"I\'d like" (I would like) jauh lebih sopan daripada "I want" saat memesan di kafe, restoran, atau hotel.',
    slots: [
      { en: 'a cup of black coffee.', readHint: 'aid laik e kap ov blek ko-fi', id: 'secangkir kopi hitam.' },
      { en: 'a window seat, please.', readHint: 'aid laik e win-dou siit, pliz', id: 'kursi dekat jendela, tolong.' },
      { en: 'to pay with cash.', readHint: 'aid laik tu pei widh kesy', id: 'membayar secara tunai.' },
      { en: 'to book a quiet room.', readHint: 'aid laik tu buk e kwai-et rum', id: 'memesan kamar yang tenang.' },
    ],
  },
  {
    id: 'pat-4',
    category: 'Keinginan & Kebutuhan',
    formulaEn: "I don't have + [Benda]",
    formulaId: 'Saya tidak punya + [...]',
    prefixEn: "I don't have ",
    prefixId: 'Saya tidak punya ',
    tipId: 'Untuk menyangkal "have", pakai "don\'t have" (bukan "I haven\'t" dalam percakapan harian umum).',
    slots: [
      { en: 'enough cash right now.', readHint: 'ai dount hev i-naf kesy rait nau', id: 'uang tunai yang cukup sekarang.' },
      { en: 'a pen in my bag.', readHint: 'ai dount hev e pen in mai beg', id: 'pulpen di dalam tas saya.' },
      { en: 'any classes on Sunday.', readHint: 'ai dount hev e-ni kla-siz on San-dei', id: 'kelas apa pun pada hari Minggu.' },
      { en: 'time to watch TV today.', readHint: 'ai dount hev taim tu woc ti-vi tu-dei', id: 'waktu untuk menonton TV hari ini.' },
    ],
  },
  {
    id: 'pat-5',
    category: 'Keinginan & Kebutuhan',
    formulaEn: "I'm looking for + [Tempat / Barang]",
    formulaId: 'Saya sedang mencari + [...]',
    prefixEn: "I'm looking for ",
    prefixId: 'Saya sedang mencari ',
    tipId: 'Pola super berguna saat tersesat atau berada di toko/bandara.',
    slots: [
      { en: 'the nearest train station.', readHint: 'aim lu-king for dhe ni-rest trein stei-syen', id: 'stasiun kereta terdekat.' },
      { en: 'a cheap notebook.', readHint: 'aim lu-king for e ciip nout-buk', id: 'buku catatan yang murah.' },
      { en: 'the hotel front desk.', readHint: 'aim lu-king for dhe hou-tel frant desk', id: 'meja resepsionis hotel.' },
      { en: 'a clean restroom, please.', readHint: 'aim lu-king for e kliin rest-rum, pliz', id: 'toilet yang bersih, tolong.' },
    ],
  },

  // 2. Bertanya & Informasi (5)
  {
    id: 'pat-6',
    category: 'Bertanya & Informasi',
    formulaEn: 'Where is + [Tempat / Benda]?',
    formulaId: 'Di mana letak + [...]?',
    prefixEn: 'Excuse me, where is ',
    prefixId: 'Permisi, di mana ',
    tipId: 'Awali dengan "Excuse me" supaya terdengar ramah saat bertanya ke orang asing.',
    slots: [
      { en: 'the city library?', readHint: 'iks-kyuz mi, wer iz dhe si-ti lai-bre-ri?', id: 'perpustakaan kota?' },
      { en: 'Gate Five?', readHint: 'iks-kyuz mi, wer iz geit faiv?', id: 'Gerbang Lima?' },
      { en: 'the bus stop?', readHint: 'iks-kyuz mi, wer iz dhe bas stop?', id: 'halte busnya?' },
      { en: 'my room key?', readHint: 'iks-kyuz mi, wer iz mai rum kii?', id: 'kunci kamar saya?' },
    ],
  },
  {
    id: 'pat-7',
    category: 'Bertanya & Informasi',
    formulaEn: 'How much is + [Benda Tunggal]?',
    formulaId: 'Berapa harga + [...]?',
    prefixEn: 'How much is ',
    prefixId: 'Berapa harga ',
    tipId: 'Jika barangnya lebih dari satu (jamak), ubah "is" menjadi "are" ("How much are these shoes?").',
    slots: [
      { en: 'a bottle of cold water?', readHint: 'hau mac iz e bo-tel ov kould wo-ter?', id: 'sebotol air dingin?' },
      { en: 'this green T-shirt?', readHint: 'hau mac iz dhis griin ti-syert?', id: 'kaus hijau ini?' },
      { en: 'a one-way train ticket?', readHint: 'hau mac iz e wan-wei trein ti-ket?', id: 'tiket kereta sekali jalan?' },
      { en: 'the chicken soup?', readHint: 'hau mac iz dhe ci-ken suup?', id: 'sup ayamnya?' },
    ],
  },
  {
    id: 'pat-8',
    category: 'Bertanya & Informasi',
    formulaEn: 'What time does + [Acara] + [V1]?',
    formulaId: 'Jam berapa + [...]?',
    prefixEn: 'What time does ',
    prefixId: 'Jam berapa ',
    tipId: 'Kata kerja di belakang tidak pakai -s lagi karena sudah ada "does".',
    slots: [
      { en: 'the morning class start?', readHint: 'wot taim daz dhe mor-ning klas start?', id: 'kelas pagi mulai?' },
      { en: 'the train leave today?', readHint: 'wot taim daz dhe trein liiv tu-dei?', id: 'kereta berangkat hari ini?' },
      { en: 'the market close tonight?', readHint: 'wot taim daz dhe mar-ket klouz tu-nait?', id: 'pasar tutup malam ini?' },
      { en: 'our meeting begin?', readHint: 'wot taim daz au-er mi-ting bi-gin?', id: 'rapat kita dimulai?' },
    ],
  },
  {
    id: 'pat-9',
    category: 'Bertanya & Informasi',
    formulaEn: 'How do you say + [Kata] + in English?',
    formulaId: 'Bagaimana mengatakan + [...] + dalam bahasa Inggris?',
    prefixEn: 'How do you say ',
    prefixId: 'Bagaimana cara bilang ',
    tipId: 'Kalimat penyelamat saat kamu tahu kata Indonesianya tapi lupa bahasa Inggrisnya!',
    slots: [
      { en: '"terima kasih" in English?', readHint: 'hau du yu sei ... in ing-glisy?', id: '"terima kasih" dalam bahasa Inggris?' },
      { en: '"meja belajar" in English?', readHint: 'hau du yu sei ... in ing-glisy?', id: '"meja belajar" dalam bahasa Inggris?' },
      { en: '"pedas" in English?', readHint: 'hau du yu sei ... in ing-glisy?', id: '"pedas" dalam bahasa Inggris?' },
      { en: '"kembalian" in English?', readHint: 'hau du yu sei ... in ing-glisy?', id: '"kembalian" dalam bahasa Inggris?' },
    ],
  },
  {
    id: 'pat-10',
    category: 'Bertanya & Informasi',
    formulaEn: 'Do you have + [Benda / Waktu]?',
    formulaId: 'Apakah Anda punya + [...]?',
    prefixEn: 'Do you have ',
    prefixId: 'Apakah Anda punya ',
    tipId: 'Pertanyaan dasar paling sering dipakai di toko, kantor, maupun percakapan dengan teman.',
    slots: [
      { en: 'free time this Saturday?', readHint: 'du yu hev frii taim dhis Sa-ter-dei?', id: 'waktu luang Sabtu ini?' },
      { en: 'a smaller size, please?', readHint: 'du yu hev e smo-ler saiz, pliz?', id: 'ukuran yang lebih kecil?' },
      { en: 'any brothers or sisters?', readHint: 'du yu hev e-ni bra-dherz or sis-terz?', id: 'saudara laki-laki atau perempuan?' },
      { en: 'a spare pen I can borrow?', readHint: 'du yu hev e sper pen ai ken bo-rou?', id: 'pulpen cadangan yang bisa kupinjam?' },
    ],
  },

  // 3. Rutinitas & Kebiasaan (5)
  {
    id: 'pat-11',
    category: 'Rutinitas & Kebiasaan',
    formulaEn: 'I usually + [Aktivitas] + [Waktu]',
    formulaId: 'Saya biasanya + [...]',
    prefixEn: 'I usually ',
    prefixId: 'Saya biasanya ',
    tipId: 'Pakai "usually" tepat sebelum kata kerja biasa untuk menceritakan kebiasaan rutinmu.',
    slots: [
      { en: 'wake up at five AM.', readHint: 'ai yu-zwa-li weik ap et faiv ei-em', id: 'bangun tidur jam lima pagi.' },
      { en: 'drink tea before breakfast.', readHint: 'ai yu-zwa-li dringk tii bi-for brek-fast', id: 'minum teh sebelum sarapan.' },
      { en: 'study English for twenty minutes.', readHint: 'ai yu-zwa-li sta-di ing-glisy for twen-ti mi-nits', id: 'belajar bahasa Inggris selama dua puluh menit.' },
      { en: 'go to bed before ten.', readHint: 'ai yu-zwa-li gou tu bed bi-for ten', id: 'tidur sebelum jam sepuluh malam.' },
    ],
  },
  {
    id: 'pat-12',
    category: 'Rutinitas & Kebiasaan',
    formulaEn: 'Every morning, I + [V1]',
    formulaId: 'Setiap pagi, saya + [...]',
    prefixEn: 'Every morning, I ',
    prefixId: 'Setiap pagi, saya ',
    tipId: '"Every" selalu diikuti kata benda tunggal ("every morning", BUKAN "every mornings").',
    slots: [
      { en: 'open the bedroom window.', readHint: 'ev-ri mor-ning, ai ou-pen dhe bed-rum win-dou', id: 'membuka jendela kamar tidur.' },
      { en: 'eat two eggs and toast.', readHint: 'ev-ri mor-ning, ai iit tuu egz end toust', id: 'makan dua telur dan roti panggang.' },
      { en: 'walk around the green park.', readHint: 'ev-ri mor-ning, ai wok e-raund dhe griin park', id: 'berjalan mengelilingi taman hijau.' },
      { en: 'review five flashcards.', readHint: 'ev-ri mor-ning, ai ri-vyu faiv flesy-kardz', id: 'mengulang lima kartu kosakata.' },
    ],
  },
  {
    id: 'pat-13',
    category: 'Rutinitas & Kebiasaan',
    formulaEn: 'Right now, I am + [V-ing]',
    formulaId: 'Saat ini, saya sedang + [...]',
    prefixEn: 'Right now, I am ',
    prefixId: 'Saat ini, saya sedang ',
    tipId: 'Gunakan Present Continuous (am + V-ing) khusus untuk aksi yang benar-benar terjadi detik ini.',
    slots: [
      { en: 'practicing my pronunciation.', readHint: 'rait nau, ai em prek-ti-sing mai pro-nan-si-ei-syen', id: 'berlatih pelafalan saya.' },
      { en: 'sitting at my study desk.', readHint: 'rait nau, ai em si-ting et mai sta-di desk', id: 'duduk di meja belajar saya.' },
      { en: 'waiting for the bus.', readHint: 'rait nau, ai em wei-ting for dhe bas', id: 'menunggu bus.' },
      { en: 'cooking dinner with my mom.', readHint: 'rait nau, ai em ku-king di-ner widh mai mam', id: 'memasak makan malam bersama ibu.' },
    ],
  },
  {
    id: 'pat-14',
    category: 'Rutinitas & Kebiasaan',
    formulaEn: 'On weekends, we + [V1]',
    formulaId: 'Pada akhir pekan, kami + [...]',
    prefixEn: 'On weekends, we ',
    prefixId: 'Pada akhir pekan, kami ',
    tipId: 'Nama hari & akhir pekan memakai kata depan "on" ("on weekends", "on Sunday").',
    slots: [
      { en: 'visit our grandparents.', readHint: 'on wiik-endz, wii vi-zit au-er gren-pe-rents', id: 'mengunjungi kakek-nenek kami.' },
      { en: 'clean the whole house together.', readHint: 'on wiik-endz, wii kliin dhe houl haus tu-ge-dher', id: 'membersihkan seluruh rumah bersama.' },
      { en: 'eat dinner at a small cafe.', readHint: 'on wiik-endz, wii iit di-ner et e smol ka-fei', id: 'makan malam di kafe kecil.' },
      { en: 'ride bicycles near the river.', readHint: 'on wiik-endz, wii raid bai-si-kelz nir dhe ri-ver', id: 'bersepeda di dekat sungai.' },
    ],
  },
  {
    id: 'pat-15',
    category: 'Rutinitas & Kebiasaan',
    formulaEn: "My friend doesn't + [V1]",
    formulaId: 'Teman saya tidak + [...]',
    prefixEn: "My friend doesn't ",
    prefixId: 'Teman saya tidak ',
    tipId: 'Setelah "doesn\'t", jangan pernah tambah -s pada kata kerjanya!',
    slots: [
      { en: 'drink coffee after 4 PM.', readHint: 'mai frend da-zent dringk ko-fi af-ter for pi-em', id: 'minum kopi setelah jam 4 sore.' },
      { en: 'eat very spicy food.', readHint: 'mai frend da-zent iit ve-ri spai-si fuud', id: 'makan makanan yang sangat pedas.' },
      { en: 'live far from the station.', readHint: 'mai frend da-zent liv far from dhe stei-syen', id: 'tinggal jauh dari stasiun.' },
      { en: 'work on public holidays.', readHint: 'mai frend da-zent werk on pab-lik ho-li-deiz', id: 'bekerja pada hari libur umum.' },
    ],
  },

  // 4. Sopan Santun & Transaksi (5)
  {
    id: 'pat-16',
    category: 'Sopan Santun & Transaksi',
    formulaEn: 'Could you + [Aksi], please?',
    formulaId: 'Bisakah Anda + [...], tolong?',
    prefixEn: 'Could you ',
    prefixId: 'Bisakah Anda ',
    tipId: '"Could you..., please?" terdengar jauh lebih sopan daripada langsung menyuruh.',
    slots: [
      { en: 'speak a bit more slowly, please?', readHint: 'kud yu spiik e bit mor slou-li, pliz?', id: 'berbicara sedikit lebih pelan, tolong?' },
      { en: 'repeat that number, please?', readHint: 'kud yu ri-pit dhet nam-ber, pliz?', id: 'mengulangi nomor itu, tolong?' },
      { en: 'spell your last name, please?', readHint: 'kud yu spel yor last neim, pliz?', id: 'mengeja nama belakang Anda, tolong?' },
      { en: 'write the address down, please?', readHint: 'kud yu rait dhi e-dres daun, pliz?', id: 'menuliskan alamatnya, tolong?' },
    ],
  },
  {
    id: 'pat-17',
    category: 'Sopan Santun & Transaksi',
    formulaEn: 'Can I have + [Barang], please?',
    formulaId: 'Boleh saya minta + [...], tolong?',
    prefixEn: 'Can I have ',
    prefixId: 'Boleh saya minta ',
    tipId: 'Ini cara nomor 1 penutur asli memesan makanan/minuman atau meminta sesuatu.',
    slots: [
      { en: 'the menu, please?', readHint: 'ken ai hev dhe men-yu, pliz?', id: 'menunya, tolong?' },
      { en: 'the bill, please?', readHint: 'ken ai hev dhe bil, pliz?', id: 'struk tagihannya, tolong?' },
      { en: 'one iced tea with less sugar?', readHint: 'ken ai hev wan aist tii widh les syu-ger?', id: 'satu es teh dengan sedikit gula?' },
      { en: 'two extra napkins, please?', readHint: 'ken ai hev tuu eks-tra nep-kinz, pliz?', id: 'dua tisu makan tambahan, tolong?' },
    ],
  },
  {
    id: 'pat-18',
    category: 'Sopan Santun & Transaksi',
    formulaEn: 'Thank you for + [Benda / V-ing]',
    formulaId: 'Terima kasih atas + [...]',
    prefixEn: 'Thank you so much for ',
    prefixId: 'Terima kasih banyak atas ',
    tipId: 'Jika ingin menaruh kata kerja setelah "for", wajib tambahkan akhiran "-ing" ("for helping").',
    slots: [
      { en: 'your kind help today!', readHint: 'thengk yu sou mac for yor kaind help tu-dei!', id: 'bantuan ramah Anda hari ini!' },
      { en: 'waiting patiently for me.', readHint: 'thengk yu sou mac for wei-ting pei-syent-li for mi', id: 'kesabaran Anda menunggu saya.' },
      { en: 'explaining it clearly.', readHint: 'thengk yu sou mac for ik-splei-ning it klir-li', id: 'penjelasan Anda yang jelas.' },
      { en: 'the warm welcome.', readHint: 'thengk yu sou mac for dhe worm wel-kam', id: 'sambutan hangatnya.' },
    ],
  },
  {
    id: 'pat-19',
    category: 'Sopan Santun & Transaksi',
    formulaEn: "Sorry, I didn't + [V1]",
    formulaId: 'Maaf, saya tidak (sempat) + [...]',
    prefixEn: "Sorry, I didn't ",
    prefixId: 'Maaf, saya tidak ',
    tipId: '"Didn\'t" dipakai untuk kejadian yang baru saja berlalu, diikuti V1 dasar.',
    slots: [
      { en: 'catch that last word.', readHint: 'so-ri, ai di-dent kec dhet last werd', id: 'menangkap kata terakhir tadi.' },
      { en: 'hear your name clearly.', readHint: 'so-ri, ai di-dent hir yor neim klir-li', id: 'mendengar namamu dengan jelas.' },
      { en: 'bring an umbrella today.', readHint: 'so-ri, ai di-dent bring en am-bre-la tu-dei', id: 'membawa payung hari ini.' },
      { en: 'see the red traffic sign.', readHint: 'so-ri, ai di-dent sii dhe red tre-fik sain', id: 'melihat rambu lalu lintas merah.' },
    ],
  },
  {
    id: 'pat-20',
    category: 'Sopan Santun & Transaksi',
    formulaEn: 'May I + [Izin Sopan]?',
    formulaId: 'Bolehkah saya + [...]?',
    prefixEn: 'May I ',
    prefixId: 'Bolehkah saya ',
    tipId: '"May I...?" adalah bentuk izin paling sopan di kelas, kantor, maupun tempat umum.',
    slots: [
      { en: 'ask you a quick question?', readHint: 'mei ai ask yu e kwik kwes-cen?', id: 'bertanya satu hal singkat?' },
      { en: 'sit in this empty chair?', readHint: 'mei ai sit in dhis emp-ti cer?', id: 'duduk di kursi kosong ini?' },
      { en: 'try on this blue jacket?', readHint: 'mei ai trai on dhis bluu je-ket?', id: 'mencoba jaket biru ini?' },
      { en: 'open the window a little?', readHint: 'mei ai ou-pen dhe win-dou e li-tel?', id: 'membuka jendela sedikit?' },
    ],
  },

  // 5. Perasaan & Pendapat (5)
  {
    id: 'pat-21',
    category: 'Perasaan & Pendapat',
    formulaEn: 'I think + [Pendapat Singkat]',
    formulaId: 'Menurut saya + [...]',
    prefixEn: 'I think ',
    prefixId: 'Menurut saya ',
    tipId: 'Jangan pakai "I am think"! "Think" kata kerja aksi pikiran, langsung tulis "I think...".',
    slots: [
      { en: 'this short lesson is very clear.', readHint: 'ai thingk dhis syort le-sen iz ve-ri klir', id: 'pelajaran singkat ini sangat jelas.' },
      { en: 'the weather will rain soon.', readHint: 'ai thingk dhe we-dher wil rein suun', id: 'cuacanya akan segera hujan.' },
      { en: 'speaking aloud helps memory.', readHint: 'ai thingk spi-king e-laud helps me-mo-ri', id: 'berbicara lantang membantu ingatan.' },
      { en: 'that cafe has good tea.', readHint: 'ai thingk dhet ka-fei hez gud tii', id: 'kafe itu punya teh yang enak.' },
    ],
  },
  {
    id: 'pat-22',
    category: 'Perasaan & Pendapat',
    formulaEn: 'I feel + [Kata Sifat Perasaan]',
    formulaId: 'Saya merasa + [...]',
    prefixEn: 'Today I feel ',
    prefixId: 'Hari ini saya merasa ',
    tipId: 'Langsung ikuti kata sifat setelah "feel" (happy, tired, hungry, ready).',
    slots: [
      { en: 'ready to try the next stage!', readHint: 'tu-dei ai fiil re-di tu trai dhe nekst steij!', id: 'siap mencoba tahap berikutnya!' },
      { en: 'happy because I finished Unit 1.', readHint: 'tu-dei ai fiil he-pi bi-koz ai fi-nisyt Yu-nit Wan', id: 'senang karena menyelesaikan Unit 1.' },
      { en: 'a little tired, so I need rest.', readHint: 'tu-dei ai fiil e li-tel tai-erd, sou ai niid rest', id: 'sedikit lelah, jadi saya butuh istirahat.' },
      { en: 'much calmer when reading slowly.', readHint: 'tu-dei ai fiil mac kal-mer wen ri-ding slou-li', id: 'jauh lebih tenang saat membaca pelan.' },
    ],
  },
  {
    id: 'pat-23',
    category: 'Perasaan & Pendapat',
    formulaEn: "It's + [Kata Sifat] + to + [Aksi]",
    formulaId: 'Hal itu [sifat] untuk + [...]',
    prefixEn: "It's ",
    prefixId: 'Ini ',
    tipId: 'Jangan lupa kata "It\'s" (It is) di awal! Di Indonesia kita sering langsung bilang "Important to..." tanpa "It\'s".',
    slots: [
      { en: 'easy to understand with audio.', readHint: 'its i-zi tu an-der-stend widh o-di-ou', id: 'mudah dipahami dengan bantuan audio.' },
      { en: 'important to practice every day.', readHint: 'its im-por-tent tu prek-tis ev-ri dei', id: 'penting untuk berlatih setiap hari.' },
      { en: 'nice to meet friendly people.', readHint: 'its nais tu miit frend-li pi-pel', id: 'menyenangkan bertemu orang ramah.' },
      { en: 'too hot to walk outside at noon.', readHint: 'its tuu hot tu wok aut-said et nuun', id: 'terlalu panas berjalan di luar saat siang.' },
    ],
  },
  {
    id: 'pat-24',
    category: 'Perasaan & Pendapat',
    formulaEn: 'I love / really like + [Benda / V-ing]',
    formulaId: 'Saya sangat suka + [...]',
    prefixEn: 'I really like ',
    prefixId: 'Saya sangat suka ',
    tipId: 'Jika memakai kegiatan setelah "like/love", bisa pakai "-ing" (cooking, reading, listening).',
    slots: [
      { en: 'learning English step by step.', readHint: 'ai ri-li laik ler-ning ing-glisy step bai step', id: 'belajar bahasa Inggris selangkah demi selangkah.' },
      { en: 'listening to slow morning music.', readHint: 'ai ri-li laik li-se-ning tu slou mor-ning myu-zik', id: 'mendengarkan musik pagi yang tenang.' },
      { en: 'Indonesian street food.', readHint: 'ai ri-li laik In-do-ni-zyen striit fuud', id: 'makanan kaki lima Indonesia.' },
      { en: 'playing word games before bed.', readHint: 'ai ri-li laik plei-ing werd geimz bi-for bed', id: 'bermain game kata sebelum tidur.' },
    ],
  },
  {
    id: 'pat-25',
    category: 'Perasaan & Pendapat',
    formulaEn: 'Wait, I agree / I disagree because...',
    formulaId: 'Saya setuju / kurang setuju karena...',
    prefixEn: 'I agree with you because ',
    prefixId: 'Saya setuju denganmu karena ',
    tipId: 'Ingat jebakan klasik: ucapkan "I agree", JANGAN "I am agree"!',
    slots: [
      { en: 'short daily practice works best.', readHint: 'ai e-grii widh yu bi-koz syort dei-li prek-tis werks best', id: 'latihan singkat setiap hari paling manjur.' },
      { en: 'listening comes before speaking.', readHint: 'ai e-grii widh yu bi-koz li-se-ning kamz bi-for spi-king', id: 'mendengarkan hadir sebelum berbicara.' },
      { en: 'this quiet room helps focus.', readHint: 'ai e-grii widh yu bi-koz dhis kwai-et rum helps fou-kas', id: 'ruangan tenang ini membantu fokus.' },
      { en: 'fresh vegetables keep us healthy.', readHint: 'ai e-grii widh yu bi-koz fresy vej-te-belz kiip as hel-thi', id: 'sayuran segar menjaga kita tetap sehat.' },
    ],
  },

  // 6. Rencana & Pengalaman (5)
  {
    id: 'pat-26',
    category: 'Rencana & Pengalaman',
    formulaEn: "I'm going to + [V1] + [Waktu Nanti]",
    formulaId: 'Saya berencana akan + [...]',
    prefixEn: "I'm going to ",
    prefixId: 'Saya akan ',
    tipId: '"Going to" dipakai untuk rencana yang sudah kamu niatkan untuk nanti/besok.',
    slots: [
      { en: 'practice twenty words tonight.', readHint: 'aim gou-ing tu prek-tis twen-ti werdz tu-nait', id: 'berlatih dua puluh kata malam ini.' },
      { en: 'visit my parents on Sunday.', readHint: 'aim gou-ing tu vi-zit mai pe-rents on San-dei', id: 'mengunjungi orang tua saya hari Minggu.' },
      { en: 'buy fresh fruit at the market.', readHint: 'aim gou-ing tu bai fresy fruut et dhe mar-ket', id: 'membeli buah segar di pasar.' },
      { en: 'try the Boss Exam tomorrow!', readHint: 'aim gou-ing tu trai dhe Bos Ig-zem tu-mo-rou!', id: 'mencoba Ujian Boss besok!' },
    ],
  },
  {
    id: 'pat-27',
    category: 'Rencana & Pengalaman',
    formulaEn: 'Yesterday, I + [V2 Lampau]',
    formulaId: 'Kemarin, saya sudah + [...]',
    prefixEn: 'Yesterday, I ',
    prefixId: 'Kemarin, saya ',
    tipId: 'Saat bercerita tentang kemarin, kata kerja berubah ke bentuk lampau (V2): went, ate, studied, bought.',
    slots: [
      { en: 'studied English for thirty minutes.', readHint: 'yes-ter-dei, ai sta-did ing-glisy for ther-ti mi-nits', id: 'belajar bahasa Inggris selama tiga puluh menit.' },
      { en: 'went to the park with friends.', readHint: 'yes-ter-dei, ai went tu dhe park widh frendz', id: 'pergi ke taman bersama teman-teman.' },
      { en: 'ate warm chicken soup.', readHint: 'yes-ter-dei, ai eit worm ci-ken suup', id: 'makan sup ayam hangat.' },
      { en: 'bought a new white notebook.', readHint: 'yes-ter-dei, ai bot e nyu wait nout-buk', id: 'membeli buku catatan putih baru.' },
    ],
  },
  {
    id: 'pat-28',
    category: 'Rencana & Pengalaman',
    formulaEn: 'Can we + [Aksi Bersama]?',
    formulaId: 'Bisakah kita + [...]?',
    prefixEn: 'Can we ',
    prefixId: 'Bisakah kita ',
    tipId: 'Cara hangat mengajak teman atau rekan belajar melakukan sesuatu bersama.',
    slots: [
      { en: 'practice English together today?', readHint: 'ken wii prek-tis ing-glisy tu-ge-dher tu-dei?', id: 'berlatih bahasa Inggris bersama hari ini?' },
      { en: 'take a short five-minute break?', readHint: 'ken wii teik e syort faiv mi-nit breik?', id: 'istirahat sebentar lima menit?' },
      { en: 'meet at the coffee shop at four?', readHint: 'ken wii miit et dhe ko-fi syop et for?', id: 'bertemu di kedai kopi jam empat?' },
      { en: 'start from the very beginning?', readHint: 'ken wii start from dhe ve-ri bi-gi-ning?', id: 'mulai dari paling awal?' },
    ],
  },
  {
    id: 'pat-29',
    category: 'Rencana & Pengalaman',
    formulaEn: "Let's + [Aksi Bersama]",
    formulaId: 'Ayo kita + [...]',
    prefixEn: "Let's ",
    prefixId: 'Ayo kita ',
    tipId: '"Let\'s" (Let us) selalu diikuti V1 tanpa "to" ("Let\'s go!", bukan "Let\'s to go!").',
    slots: [
      { en: 'review these ten words together.', readHint: 'lets ri-vyu dhiiz ten werdz tu-ge-dher', id: 'mengulang sepuluh kata ini bersama.' },
      { en: 'walk to the bus stop now.', readHint: 'lets wok tu dhe bas stop nau', id: 'berjalan kaki ke halte bus sekarang.' },
      { en: 'play one quick game round!', readHint: 'lets plei wan kwik geim raund!', id: 'main satu ronde game cepat!' },
      { en: 'speak only English for five minutes.', readHint: 'lets spiik oun-li ing-glisy for faiv mi-nits', id: 'berbicara bahasa Inggris saja selama lima menit.' },
    ],
  },
  {
    id: 'pat-30',
    category: 'Rencana & Pengalaman',
    formulaEn: 'Please don’t + [Larangan Halus]',
    formulaId: 'Tolong jangan + [...]',
    prefixEn: "Please don't ",
    prefixId: 'Tolong jangan ',
    tipId: 'Tambahkan "Please" di awal agar larangan atau peringatan terdengar sopan.',
    slots: [
      { en: 'forget to save your progress.', readHint: 'pliz dount for-get tu seiv yor pro-gres', id: 'lupa menyimpan progresmu.' },
      { en: 'worry about small mistakes!', readHint: 'pliz dount wa-ri e-baut smol mis-teiks!', id: 'khawatir soal kesalahan kecil!' },
      { en: 'speak too fast, I am learning.', readHint: 'pliz dount spiik tuu fast, ai em ler-ning', id: 'bicara terlalu cepat, saya sedang belajar.' },
      { en: 'skip your daily 15 minutes.', readHint: 'pliz dount skip yor dei-li fif-tiin mi-nits', id: 'lewatkan latihan 15 menit harianmu.' },
    ],
  },
];
