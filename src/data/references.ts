export interface IpaSound {
  symbol: string;
  category: 'Short Vowels' | 'Long Vowels' | 'Diphthongs' | 'Consonants';
  example: string;
  ipaWord: string;
  tipId: string;
  trap?: boolean;
}

export interface TenseEntry {
  name: string;
  family: 'Present' | 'Past' | 'Future' | 'Past Future';
  cefr: string;
  formula: string;
  useId: string;
  exampleEn: string;
  exampleId: string;
}

export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  meaningId: string;
  cefr: 'A1' | 'A2' | 'B1' | 'B2';
}

export interface IrodoriEquivalentSource {
  role: string;
  irodoriFeature: string;
  englishEquivalent: string;
  url: string;
  levels: string;
  cost: string;
  whyBestId: string;
}

export const IPA_SOUNDS: IpaSound[] = [
  // Short Vowels (7)
  { symbol: 'ɪ', category: 'Short Vowels', example: 'ship', ipaWord: '/ʃɪp/', tipId: 'Pendek dan santai (antara "i" dan "e"). Beda dengan "sheep"!', trap: true },
  { symbol: 'e', category: 'Short Vowels', example: 'bed', ipaWord: '/bed/', tipId: 'Seperti "e" pada kata Indonesia "bebek".' },
  { symbol: 'æ', category: 'Short Vowels', example: 'cat', ipaWord: '/kæt/', tipId: 'Buka mulut lebar seperti mau bilang "a", tapi ucapkan "e" — bedakan "bad" vs "bed"!', trap: true },
  { symbol: 'ʌ', category: 'Short Vowels', example: 'cup', ipaWord: '/kʌp/', tipId: 'Bunyi "a" pendek di tengah mulut (sun, love, money).' },
  { symbol: 'ʊ', category: 'Short Vowels', example: 'book', ipaWord: '/bʊk/', tipId: 'Bunyi "u" pendek dan bibir santai (good, put, foot).' },
  { symbol: 'ɒ', category: 'Short Vowels', example: 'hot', ipaWord: '/hɒt/', tipId: 'UK bulat pendek /ɒ/, US lebih terbuka /ɑː/ (hot, stop).' },
  { symbol: 'ə', category: 'Short Vowels', example: 'about', ipaWord: '/əˈbaʊt/', tipId: 'SCHWA: bunyi paling sering di bahasa Inggris! Seperti "e" lemah pada "teman".', trap: true },

  // Long Vowels (5)
  { symbol: 'iː', category: 'Long Vowels', example: 'sheep', ipaWord: '/ʃiːp/', tipId: 'Tarik sudut bibir tersenyum, panjangkan "ii" (leave, seat, tree).', trap: true },
  { symbol: 'uː', category: 'Long Vowels', example: 'food', ipaWord: '/fuːd/', tipId: 'Bibir membulat maju, panjangkan "uu" (blue, school, true).' },
  { symbol: 'ɑː', category: 'Long Vowels', example: 'car', ipaWord: '/kɑːr/', tipId: 'Buka rahang lebar, bunyi "aa" dalam (father, park, start).' },
  { symbol: 'ɔː', category: 'Long Vowels', example: 'thought', ipaWord: '/θɔːt/', tipId: 'Bibir bulat sedang, bunyi "oo" panjang (law, call, door).' },
  { symbol: 'ɜː', category: 'Long Vowels', example: 'work', ipaWord: '/wɜːrk/', tipId: 'Seperti "e" pada "bebek" tapi panjang & lidah agak ditarik (bird, learn, word).', trap: true },

  // Diphthongs (8)
  { symbol: 'eɪ', category: 'Diphthongs', example: 'name', ipaWord: '/neɪm/', tipId: 'Meluncur dari "e" ke "i" (day, say, great — jangan dibaca "nem" datar!).', trap: true },
  { symbol: 'aɪ', category: 'Diphthongs', example: 'time', ipaWord: '/taɪm/', tipId: 'Seperti "ai" pada "pandai" (my, right, write).' },
  { symbol: 'ɔɪ', category: 'Diphthongs', example: 'voice', ipaWord: '/vɔɪs/', tipId: 'Seperti "oi" pada "koboi" (boy, choice, enjoy).' },
  { symbol: 'aʊ', category: 'Diphthongs', example: 'house', ipaWord: '/haʊs/', tipId: 'Seperti "au" pada "pulau" (now, sound, about).' },
  { symbol: 'oʊ', category: 'Diphthongs', example: 'go', ipaWord: '/ɡoʊ/', tipId: 'Meluncur dari "o" ke "u" (know, phone, home — jangan "go" datar!).', trap: true },
  { symbol: 'ɪə', category: 'Diphthongs', example: 'near', ipaWord: '/nɪər/', tipId: 'Meluncur dari "i" ke "e" lemah (here, clear, idea).' },
  { symbol: 'eə', category: 'Diphthongs', example: 'care', ipaWord: '/keər/', tipId: 'Meluncur dari "e" ke "e" lemah (where, share, air).' },
  { symbol: 'ʊə', category: 'Diphthongs', example: 'tour', ipaWord: '/tʊər/', tipId: 'Meluncur dari "u" ke "e" lemah (pure, sure).' },

  // Consonants (24)
  { symbol: 'p', category: 'Consonants', example: 'pen', ipaWord: '/pen/', tipId: 'Di awal kata berhembus udara (aspirated): pʰen!' },
  { symbol: 'b', category: 'Consonants', example: 'book', ipaWord: '/bʊk/', tipId: 'Sama posisi dengan /p/, tapi pita suara bergetar.' },
  { symbol: 't', category: 'Consonants', example: 'time', ipaWord: '/taɪm/', tipId: 'Di awal kata berhembus (tʰaime); ujung lidah menyentuh gusi atas.' },
  { symbol: 'd', category: 'Consonants', example: 'day', ipaWord: '/deɪ/', tipId: 'Pasangan bersuara dari /t/. Pastikan jelas di akhir kata ("good", "played").' },
  { symbol: 'k', category: 'Consonants', example: 'key', ipaWord: '/kiː/', tipId: 'Di awal kata berhembus udara (kʰiː).' },
  { symbol: 'ɡ', category: 'Consonants', example: 'go', ipaWord: '/ɡoʊ/', tipId: 'Pasangan bersuara dari /k/.' },
  { symbol: 'f', category: 'Consonants', example: 'fresh', ipaWord: '/freʃ/', tipId: 'Gigi atas sentuh bibir bawah, tiup udara tanpa getaran (bukan /p/!).', trap: true },
  { symbol: 'v', category: 'Consonants', example: 'very', ipaWord: '/ˈveri/', tipId: 'Gigi atas sentuh bibir bawah + GETARKAN tenggorokan! Beda dengan /f/ dan /p/.', trap: true },
  { symbol: 'θ', category: 'Consonants', example: 'think', ipaWord: '/θɪŋk/', tipId: 'WAJIB LATIH: ujung lidah di antara gigi atas & bawah, tiup lembut (three, thank, both).', trap: true },
  { symbol: 'ð', category: 'Consonants', example: 'this', ipaWord: '/ðɪs/', tipId: 'WAJIB LATIH: sama dengan /θ/ tapi getarkan pita suara (the, that, mother, weather).', trap: true },
  { symbol: 's', category: 'Consonants', example: 'speak', ipaWord: '/spiːk/', tipId: 'Desis lembut tak bersuara (see, works, books).' },
  { symbol: 'z', category: 'Consonants', example: 'zero', ipaWord: '/ˈzɪroʊ/', tipId: 'Desis bergetar! Sangat sering muncul di akhiran jamak & "is" (/ɪz/).', trap: true },
  { symbol: 'ʃ', category: 'Consonants', example: 'she', ipaWord: '/ʃiː/', tipId: 'Seperti menyuruh diam "ssshh!" (ship, English, nation).' },
  { symbol: 'ʒ', category: 'Consonants', example: 'usually', ipaWord: '/ˈjuːʒuəli/', tipId: 'Pasangan bergetar dari /ʃ/ (vision, measure, decision).', trap: true },
  { symbol: 'tʃ', category: 'Consonants', example: 'check', ipaWord: '/tʃek/', tipId: 'Seperti "c" Indonesia yang lebih berhembus (chair, watch, future).' },
  { symbol: 'dʒ', category: 'Consonants', example: 'job', ipaWord: '/dʒɑːb/', tipId: 'Seperti "j" Indonesia (page, language, bridge).' },
  { symbol: 'h', category: 'Consonants', example: 'house', ipaWord: '/haʊs/', tipId: 'Hembusan halus (ingat: diam di "hour", "honest").' },
  { symbol: 'm', category: 'Consonants', example: 'menu', ipaWord: '/ˈmenjuː/', tipId: 'Kedua bibir tertutup, bunyi lewat hidung.' },
  { symbol: 'n', category: 'Consonants', example: 'name', ipaWord: '/neɪm/', tipId: 'Ujung lidah di gusi atas, bunyi lewat hidung.' },
  { symbol: 'ŋ', category: 'Consonants', example: 'reading', ipaWord: '/ˈriːdɪŋ/', tipId: 'Seperti "ng" Indonesia (sing, think, long — jangan tambah bunyi "g" keras di akhir!).' },
  { symbol: 'l', category: 'Consonants', example: 'listen', ipaWord: '/ˈlɪsən/', tipId: 'Perhatikan "dark L" di akhir kata (feel, call, school).' },
  { symbol: 'r', category: 'Consonants', example: 'ready', ipaWord: '/ˈredi/', tipId: 'Lidah melengkung ke belakang TANPA menyentuh langit-langit (tidak bergetar seperti "r" Indonesia!).', trap: true },
  { symbol: 'w', category: 'Consonants', example: 'word', ipaWord: '/wɜːrd/', tipId: 'Bibir membulat kecil seperti mau meniup (water, week, quiet).' },
  { symbol: 'j', category: 'Consonants', example: 'yes', ipaWord: '/jes/', tipId: 'Simbol /j/ di IPA adalah bunyi "y" Indonesia! (you, university /juː/).', trap: true },
];

export const TENSES_MATRIX: TenseEntry[] = [
  // Present
  { name: 'Simple Present', family: 'Present', cefr: 'A1', formula: 'S + V1 (-s/-es)', useId: 'Kebiasaan harian, fakta umum, jadwal tetap.', exampleEn: 'She reviews twenty flashcards every night.', exampleId: 'Dia mengulang dua puluh kartu kosakata setiap malam.' },
  { name: 'Present Continuous', family: 'Present', cefr: 'A1', formula: 'S + am/is/are + V-ing', useId: 'Sedang terjadi detik ini atau proyek sementara.', exampleEn: 'I am reading an English dialogue right now.', exampleId: 'Saya sedang membaca dialog bahasa Inggris sekarang.' },
  { name: 'Present Perfect', family: 'Present', cefr: 'A2', formula: 'S + have/has + V3', useId: 'Pengalaman hidup (tanpa waktu selesai), hasil terasa kini, durasi since/for.', exampleEn: 'I have already finished six units.', exampleId: 'Saya sudah menyelesaikan enam unit.' },
  { name: 'Present Perfect Continuous', family: 'Present', cefr: 'B2', formula: 'S + have/has + been + V-ing', useId: 'Menekankan proses & durasi yang masih berlangsung hingga kini.', exampleEn: 'I have been practicing shadowing for three months.', exampleId: 'Saya telah terus berlatih shadowing selama tiga bulan.' },

  // Past
  { name: 'Simple Past', family: 'Past', cefr: 'A2', formula: 'S + V2 (did + V1)', useId: 'Kejadian tuntas di waktu lampau spesifik (yesterday, in 2023).', exampleEn: 'We took the morning train to Bandung yesterday.', exampleId: 'Kami naik kereta pagi ke Bandung kemarin.' },
  { name: 'Past Continuous', family: 'Past', cefr: 'B1', formula: 'S + was/were + V-ing', useId: 'Aktivitas sedang berlangsung di masa lalu saat aksi lain memotong.', exampleEn: 'I was cooking dinner when the lights went out.', exampleId: 'Saya sedang memasak makan malam ketika lampu padam.' },
  { name: 'Past Perfect', family: 'Past', cefr: 'B1', formula: 'S + had + V3', useId: 'Aksi yang SUDAH selesai lebih dulu sebelum kejadian lampau kedua.', exampleEn: 'By the time we arrived, the train had departed.', exampleId: 'Saat kami tiba, kereta sudah lebih dulu berangkat.' },
  { name: 'Past Perfect Continuous', family: 'Past', cefr: 'B2', formula: 'S + had + been + V-ing', useId: 'Durasi proses yang berlangsung sebelum suatu titik di masa lalu.', exampleEn: 'She had been studying for two years before she moved abroad.', exampleId: 'Dia telah belajar selama dua tahun sebelum pindah ke luar negeri.' },

  // Future
  { name: 'Simple Future', family: 'Future', cefr: 'A2', formula: 'S + will / be going to + V1', useId: 'Keputusan spontan/janji (will) atau rencana matang/bukti (going to).', exampleEn: 'I am going to take the B1 exam next month.', exampleId: 'Saya berencana mengikuti ujian B1 bulan depan.' },
  { name: 'Future Continuous', family: 'Future', cefr: 'B2', formula: 'S + will be + V-ing', useId: 'Aksi yang akan sedang berlangsung di waktu tertentu masa depan.', exampleEn: 'This time tomorrow, we will be presenting our prototype.', exampleId: 'Jam segini besok, kami akan sedang mempresentasikan purwarupa.' },
  { name: 'Future Perfect', family: 'Future', cefr: 'B2', formula: 'S + will have + V3', useId: 'Target yang akan SUDAH selesai sebelum tenggat masa depan (By...).', exampleEn: 'By December, I will have mastered the entire NGSL list.', exampleId: 'Menjelang Desember, saya akan sudah menguasai seluruh daftar NGSL.' },
  { name: 'Future Perfect Continuous', family: 'Future', cefr: 'C1', formula: 'S + will have been + V-ing', useId: 'Menekankan total durasi proses saat mencapai titik masa depan.', exampleEn: 'Next June, I will have been coding for five full years.', exampleId: 'Juni depan, saya akan telah mengoding selama lima tahun penuh.' },

  // Past Future
  { name: 'Simple Past Future', family: 'Past Future', cefr: 'B1', formula: 'S + would + V1', useId: 'Reported speech masa lalu & pengandaian Tipe 2 (If I were you...).', exampleEn: 'He told me he would send the notes the next day.', exampleId: 'Dia memberi tahu akan mengirim catatan keesokan harinya.' },
  { name: 'Past Future Continuous', family: 'Past Future', cefr: 'B2', formula: 'S + would be + V-ing', useId: 'Aksi yang akan sedang terjadi dalam pengandaian/laporan lampau.', exampleEn: 'If I had taken that role, I would be working in Tokyo now.', exampleId: 'Andaikan saya ambil posisi itu, saya sekarang sedang bekerja di Tokyo.' },
  { name: 'Past Future Perfect', family: 'Past Future', cefr: 'B2', formula: 'S + would have + V3', useId: '3rd Conditional — hasil masa lalu yang batal terjadi.', exampleEn: 'If we had backed up the file, we wouldn’t have lost it.', exampleId: 'Andaikan kita mencadangkan berkasnya, kita tidak akan kehilangannya.' },
  { name: 'Past Future Perfect Continuous', family: 'Past Future', cefr: 'C1', formula: 'S + would have been + V-ing', useId: 'Durasi imajinatif yang seharusnya sedang berlangsung di masa lalu.', exampleEn: 'Had the flight not been canceled, we would have been flying over Bali.', exampleId: 'Seandainya penerbangan tidak dibatalkan, kami seharusnya sudah terbang di atas Bali.' },
];

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { v1: 'be', v2: 'was / were', v3: 'been', meaningId: 'menjadi / berada', cefr: 'A1' },
  { v1: 'have', v2: 'had', v3: 'had', meaningId: 'memiliki', cefr: 'A1' },
  { v1: 'do', v2: 'did', v3: 'done', meaningId: 'melakukan', cefr: 'A1' },
  { v1: 'go', v2: 'went', v3: 'gone', meaningId: 'pergi', cefr: 'A1' },
  { v1: 'say', v2: 'said', v3: 'said', meaningId: 'mengatakan', cefr: 'A1' },
  { v1: 'get', v2: 'got', v3: 'gotten / got', meaningId: 'mendapatkan', cefr: 'A1' },
  { v1: 'make', v2: 'made', v3: 'made', meaningId: 'membuat', cefr: 'A1' },
  { v1: 'know', v2: 'knew', v3: 'known', meaningId: 'mengetahui', cefr: 'A1' },
  { v1: 'think', v2: 'thought', v3: 'thought', meaningId: 'berpikir', cefr: 'A1' },
  { v1: 'take', v2: 'took', v3: 'taken', meaningId: 'mengambil', cefr: 'A1' },
  { v1: 'see', v2: 'saw', v3: 'seen', meaningId: 'melihat', cefr: 'A1' },
  { v1: 'come', v2: 'came', v3: 'come', meaningId: 'datang', cefr: 'A1' },
  { v1: 'give', v2: 'gave', v3: 'given', meaningId: 'memberi', cefr: 'A1' },
  { v1: 'find', v2: 'found', v3: 'found', meaningId: 'menemukan', cefr: 'A1' },
  { v1: 'tell', v2: 'told', v3: 'told', meaningId: 'memberi tahu', cefr: 'A1' },
  { v1: 'eat', v2: 'ate', v3: 'eaten', meaningId: 'makan', cefr: 'A1' },
  { v1: 'drink', v2: 'drank', v3: 'drunk', meaningId: 'minum', cefr: 'A1' },
  { v1: 'read', v2: 'read (/red/)', v3: 'read (/red/)', meaningId: 'membaca', cefr: 'A1' },
  { v1: 'write', v2: 'wrote', v3: 'written', meaningId: 'menulis', cefr: 'A1' },
  { v1: 'speak', v2: 'spoke', v3: 'spoken', meaningId: 'berbicara', cefr: 'A1' },
  { v1: 'buy', v2: 'bought', v3: 'bought', meaningId: 'membeli', cefr: 'A1' },
  { v1: 'meet', v2: 'met', v3: 'met', meaningId: 'bertemu', cefr: 'A1' },
  { v1: 'leave', v2: 'left', v3: 'left', meaningId: 'meninggalkan / berangkat', cefr: 'A2' },
  { v1: 'feel', v2: 'felt', v3: 'felt', meaningId: 'merasa', cefr: 'A2' },
  { v1: 'bring', v2: 'brought', v3: 'brought', meaningId: 'membawa', cefr: 'A2' },
  { v1: 'begin', v2: 'began', v3: 'begun', meaningId: 'memulai', cefr: 'A2' },
  { v1: 'keep', v2: 'kept', v3: 'kept', meaningId: 'menyimpan / menjaga', cefr: 'A2' },
  { v1: 'hold', v2: 'held', v3: 'held', meaningId: 'memegang / mengadakan', cefr: 'A2' },
  { v1: 'stand', v2: 'stood', v3: 'stood', meaningId: 'berdiri', cefr: 'A2' },
  { v1: 'hear', v2: 'heard', v3: 'heard', meaningId: 'mendengar', cefr: 'A2' },
  { v1: 'run', v2: 'ran', v3: 'run', meaningId: 'berlari / menjalankan', cefr: 'A2' },
  { v1: 'pay', v2: 'paid', v3: 'paid', meaningId: 'membayar', cefr: 'A2' },
  { v1: 'sit', v2: 'sat', v3: 'sat', meaningId: 'duduk', cefr: 'A2' },
  { v1: 'lose', v2: 'lost', v3: 'lost', meaningId: 'kehilangan / kalah', cefr: 'A2' },
  { v1: 'send', v2: 'sent', v3: 'sent', meaningId: 'mengirim', cefr: 'A2' },
  { v1: 'build', v2: 'built', v3: 'built', meaningId: 'membangun', cefr: 'A2' },
  { v1: 'understand', v2: 'understood', v3: 'understood', meaningId: 'memahami', cefr: 'A2' },
  { v1: 'choose', v2: 'chose', v3: 'chosen', meaningId: 'memilih', cefr: 'A2' },
  { v1: 'forget', v2: 'forgot', v3: 'forgotten', meaningId: 'lupa', cefr: 'A2' },
  { v1: 'spend', v2: 'spent', v3: 'spent', meaningId: 'menghabiskan (waktu/uang)', cefr: 'A2' },
  { v1: 'grow', v2: 'grew', v3: 'grown', meaningId: 'tumbuh / berkembang', cefr: 'A2' },
  { v1: 'win', v2: 'won', v3: 'won', meaningId: 'menang', cefr: 'A2' },
  { v1: 'teach', v2: 'taught', v3: 'taught', meaningId: 'mengajar', cefr: 'A2' },
  { v1: 'catch', v2: 'caught', v3: 'caught', meaningId: 'menangkap', cefr: 'A2' },
  { v1: 'draw', v2: 'drew', v3: 'drawn', meaningId: 'menggambar / menarik kesimpulan', cefr: 'B1' },
  { v1: 'break', v2: 'broke', v3: 'broken', meaningId: 'mematahkan / merusak', cefr: 'B1' },
  { v1: 'fall', v2: 'fell', v3: 'fallen', meaningId: 'jatuh', cefr: 'B1' },
  { v1: 'fly', v2: 'flew', v3: 'flown', meaningId: 'terbang', cefr: 'B1' },
  { v1: 'drive', v2: 'drove', v3: 'driven', meaningId: 'mengemudi', cefr: 'B1' },
  { v1: 'wear', v2: 'wore', v3: 'worn', meaningId: 'mengenakan (pakaian)', cefr: 'B1' },
  { v1: 'throw', v2: 'threw', v3: 'thrown', meaningId: 'melempar', cefr: 'B1' },
  { v1: 'lead', v2: 'led', v3: 'led', meaningId: 'memimpin', cefr: 'B1' },
  { v1: 'deal', v2: 'dealt', v3: 'dealt', meaningId: 'menangani / berurusan', cefr: 'B1' },
  { v1: 'rise', v2: 'rose', v3: 'risen', meaningId: 'naik / terbit', cefr: 'B1' },
  { v1: 'overcome', v2: 'overcame', v3: 'overcome', meaningId: 'mengatasi', cefr: 'B1' },
  { v1: 'strike', v2: 'struck', v3: 'struck', meaningId: 'memukul / mencapai (strike a balance)', cefr: 'B2' },
  { v1: 'undergo', v2: 'underwent', v3: 'undergone', meaningId: 'menjalani (proses/uji)', cefr: 'B2' },
  { v1: 'seek', v2: 'sought', v3: 'sought', meaningId: 'mencari secara sungguh-sungguh', cefr: 'B2' },
  { v1: 'arise', v2: 'arose', v3: 'arisen', meaningId: 'timbul / muncul (masalah)', cefr: 'B2' },
  { v1: 'withstand', v2: 'withstood', v3: 'withstood', meaningId: 'bertahan menghadapi tekanan', cefr: 'B2' },
];

export const IRODORI_EQUIVALENT_SOURCES: IrodoriEquivalentSource[] = [
  {
    role: 'Tulang Punggung Kurikulum Can-Do (Kembaran Irodori)',
    irodoriFeature: 'Unit Can-Do berjenjang (Starter → Elementary) + 4 skill terpisah rapi',
    englishEquivalent: 'British Council — LearnEnglish',
    url: 'https://learnenglish.britishcouncil.org/',
    levels: 'A1 → C1 / C2',
    cost: '100% Gratis (arsip mandiri)',
    whyBestId:
      'Padanan struktural paling persis dengan Irodori milik Japan Foundation. Setiap level terbagi rapi menjadi Reading, Listening, Writing, Speaking, Grammar, dan Vocabulary berbasis skenario kehidupan nyata.',
  },
  {
    role: 'Daftar Kosakata Inti Open-Source (92% Cakupan Teks!)',
    irodoriFeature: 'Daftar kosakata per bab + pelacakan frekuensi',
    englishEquivalent: 'NGSL (New General Service List) + NAWL',
    url: 'https://www.newgeneralservicelist.com/',
    levels: 'Pre-A1 → B2 (Akademik NAWL → C1)',
    cost: '100% Open Source (CC BY-SA)',
    whyBestId:
      'Hasil riset 273 juta kata Cambridge Corpus: 2.800 kata NGSL mencakup ±92% teks umum & percakapan Inggris. Boleh dipakai bebas untuk membangun database flashcard/SRS di website sendiri!',
  },
  {
    role: 'Silabus & Pemetaan Grammar Resmi CEFR',
    irodoriFeature: 'Peta tata bahasa & daftar cek kompetensi JF Standard',
    englishEquivalent: 'Cambridge English Profile (EVP & EGP)',
    url: 'https://www.englishprofile.org/',
    levels: 'A1 → C2',
    cost: 'Gratis diakses',
    whyBestId:
      'Proyek riset resmi Cambridge University Press yang memetakan kata dan struktur grammar apa yang benar-benar harus dikuasai di setiap level A1 sampai C2.',
  },
  {
    role: 'Audio Dialog Pelan & Skenario Hidup (Aksen AS)',
    irodoriFeature: 'Audio MP3 dialog perlahan & transkrip lengkap',
    englishEquivalent: 'VOA Learning English (Let’s Learn English + RSS)',
    url: 'https://learningenglish.voanews.com/',
    levels: 'Pre-A1 → B2',
    cost: '100% Gratis (Public Domain AS)',
    whyBestId:
      'Menyediakan program "Let\'s Learn English" dari nol dengan kecepatan bicara terkendali, transkrip, latihan pelafalan, dan RSS feed audio publik yang ramah developer.',
  },
  {
    role: 'Audio Jurnalistik & Kursus Menengah-Mahir (Aksen UK)',
    irodoriFeature: 'Dialog autentik & konteks budaya penutur asli',
    englishEquivalent: 'BBC Learning English (6 Minute English & Courses)',
    url: 'https://www.bbc.co.uk/learningenglish/',
    levels: 'A2 → C1',
    cost: '100% Gratis',
    whyBestId:
      'Standar emas untuk melatih telinga pada bahasa Inggris nyata: seri 6 Minute English, The English We Speak (idiom), dan jalur kursus Lower-Intermediate sampai Towards Advanced.',
  },
  {
    role: 'Perpustakaan 3.000+ Audio Percakapan + Kuis',
    irodoriFeature: 'Latihan menyimak dengan berbagai penutur nyata',
    englishEquivalent: 'ELLLO.org (English Listening Lesson Library)',
    url: 'https://www.elllo.org/',
    levels: 'A1 → C1 (Level 1–7)',
    cost: '100% Gratis',
    whyBestId:
      'Ribuan rekaman percakapan singkat dari penutur berbagai negara (AS, UK, Australia, Asia, Eropa) lengkap dengan transkrip, kosakata kunci, dan kuis interaktif.',
  },
  {
    role: 'Bank Soal Grammar, Reading & Ujian CEFR',
    irodoriFeature: 'Latihan drill & evaluasi per bab',
    englishEquivalent: 'Test-English.com & USA Learns',
    url: 'https://test-english.com/',
    levels: 'A1 → B2',
    cost: '100% Gratis',
    whyBestId:
      'Test-English menyusun latihan grammar, listening, reading, dan Use of English persis mengikuti struktur ujian Cambridge dari A1 hingga B2 dengan penjelasan jelas.',
  },
  {
    role: 'API Kamus & Korpus untuk Website Buatan Sendiri',
    irodoriFeature: 'Data terstruktur agar bisa diintegrasikan ke kode web',
    englishEquivalent: 'Free Dictionary API + Datamuse API + Tatoeba',
    url: 'https://dictionaryapi.dev/',
    levels: 'Semua Level (Developer Stack)',
    cost: 'Gratis tanpa API Key',
    whyBestId:
      'Sudah langsung terhubung di VerbaPath! Free Dictionary API memberi definisi, IPA, & audio asli secara langsung; Datamuse memberi sinonim/kolokasi; Tatoeba menyediakan jutaan kalimat contoh terbuka (CC-BY).',
  },
];
