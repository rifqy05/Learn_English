import type { LearningUnit } from '../types/curriculum';

export const ADVANCED_UNITS: LearningUnit[] = [
  // ===================== B2: UNIT 4.1 =====================
  {
    id: 'b2-u1',
    code: 'B2 · 01',
    level: 'B2',
    titleEn: 'Perfect Continuous, Future Perfect & Career Fluency',
    titleId: 'Perfect Continuous, Future Perfect & Kelancaran Profesional',
    estimatedMinutes: 60,
    canDoGoals: [
      {
        id: 'b2-u1-c1',
        en: 'I can emphasize ongoing duration and effort using Present & Past Perfect Continuous.',
        idText: 'Saya bisa menekankan proses dan durasi yang terus berjalan memakai Present & Past Perfect Continuous.',
      },
      {
        id: 'b2-u1-c2',
        en: 'I can project completed milestones in the future using Future Continuous and Future Perfect.',
        idText: 'Saya bisa memproyeksikan target selesai di masa depan memakai Future Continuous & Future Perfect.',
      },
      {
        id: 'b2-u1-c3',
        en: 'I can talk confidently about project timelines and achievements in English job interviews.',
        idText: 'Saya bisa membahas linimasa proyek dan pencapaian dengan percaya diri dalam wawancara kerja.',
      },
    ],
    grammar: [
      {
        title: 'Present Perfect Simple vs. Present Perfect Continuous',
        formula: 'Hasil/Jumlah selesai: have/has + V3  |  Proses/Durasi berjalan: have/has + been + V-ing',
        explanationId:
          'Di level B2, perbedaan tipis antara "hasil" dan "proses" membuat bahasa Inggris Anda terdengar tajam. Bandingkan: "I have read 3 books" (fokus jumlah tuntas) vs. "I have been reading all afternoon" (fokus durasi/aktivitas yang membuat mata lelah atau masih berlanjut).',
        examples: [
          { en: 'I have been building web applications for four years, and I have shipped twelve products.', id: 'Saya telah membangun aplikasi web selama empat tahun (proses), dan telah meluncurkan dua belas produk (hasil).' },
          { en: 'By December, I will have completed all seven CEFR levels. (Future Perfect)', id: 'Menjelang Desember, saya akan sudah menuntaskan ketujuh level CEFR.' },
          { en: 'This time next week, we will be presenting our prototype in Singapore. (Future Continuous)', id: 'Pada jam seperti ini minggu depan, kami akan sedang mempresentasikan purwarupa di Singapura.' },
        ],
        indonesianTrap:
          'Jangan menggunakan Perfect Continuous untuk kata kerja stative (know, own, believe). SALAH: "I have been knowing him for five years." BENAR: "I have known him for five years."',
      },
    ],
    vocab: [
      { id: 'v-b21-1', word: 'milestone', ipa: '/ˈmaɪlstoʊn/', pos: 'noun', meaningId: 'tonggak pencapaian penting', exampleEn: 'Reaching B2 fluency is a major personal milestone.', exampleId: 'Mencapai kefasihan B2 adalah tonggak pencapaian pribadi besar.', level: 'B2', unitId: 'b2-u1', ngslBand: 'NAWL' },
      { id: 'v-b21-2', word: 'collaborate', ipa: '/kəˈlæbəreɪt/', pos: 'verb', meaningId: 'berkolaborasi / bekerja sama', exampleEn: 'I have been collaborating with engineers across three time zones.', exampleId: 'Saya telah berkolaborasi dengan para insinyur lintas tiga zona waktu.', level: 'B2', unitId: 'b2-u1', ngslBand: 'NAWL' },
      { id: 'v-b21-3', word: 'streamline', ipa: '/ˈstriːmlaɪn/', pos: 'verb', meaningId: 'merampingkan / mengefisienkan alur', exampleEn: 'Our automation tool streamlined the onboarding workflow.', exampleId: 'Alat otomatisasi kami mengefisienkan alur orientasi.', level: 'B2', unitId: 'b2-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-b21-4', word: 'proficiency', ipa: '/prəˈfɪʃənsi/', pos: 'noun', meaningId: 'kecakapan / tingkat kemahiran', exampleEn: 'Consistent output accelerates language proficiency.', exampleId: 'Produksi bahasa yang konsisten mempercepat kecakapan berbahasa.', level: 'B2', unitId: 'b2-u1', ngslBand: 'NAWL' },
      { id: 'v-b21-5', word: 'measurable', ipa: '/ˈmeʒərəbəl/', pos: 'adjective', meaningId: 'terukur', exampleEn: 'Set measurable weekly targets instead of vague goals.', exampleId: 'Tetapkan target mingguan yang terukur alih-alih tujuan samar.', level: 'B2', unitId: 'b2-u1', ngslBand: 'NAWL' },
      { id: 'v-b21-6', word: 'initiative', ipa: '/ɪˈnɪʃətɪv/', pos: 'noun', meaningId: 'inisiatif / prakarsa', exampleEn: 'She took the initiative to document the entire codebase.', exampleId: 'Dia mengambil inisiatif mendokumentasikan seluruh basis kode.', level: 'B2', unitId: 'b2-u1', ngslBand: 'NGSL 2' },
      { id: 'v-b21-7', word: 'scalability', ipa: '/ˌskeɪləˈbɪləti/', pos: 'noun', meaningId: 'kemampuan ditingkatkan skalanya', exampleEn: 'By Q4, we will have resolved our database scalability bottlenecks.', exampleId: 'Menjelang kuartal 4, kami akan sudah menuntaskan hambatan skalabilitas basis data.', level: 'B2', unitId: 'b2-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-b21-8', word: 'burnout', ipa: '/ˈbɜːrnaʊt/', pos: 'noun', meaningId: 'kelelahan mental ekstrem', exampleEn: 'Pacing your study sessions prevents burnout.', exampleId: 'Mengatur ritme sesi belajar mencegah kelelahan mental.', level: 'B2', unitId: 'b2-u1', ngslBand: 'Oxford 5000' },
    ],
    reading: {
      id: 'read-b2-u1',
      title: 'How Senior Remote Engineers Communicate Progress',
      genre: 'Artikel Karier Global (B2)',
      estimatedMinutes: 5,
      contextId: 'Amati bagaimana profesional internasional menggabungkan Perfect Continuous dan Future Perfect dalam wawancara dan pembaruan proyek.',
      sentences: [
        { en: 'In distributed global teams, clear asynchronous communication often matters as much as raw technical skill.', id: 'Dalam tim global yang tersebar, komunikasi asinkron yang jelas sering sama pentingnya dengan kemampuan teknis murni.' },
        { en: 'Consider how a candidate answers "Tell me about a recent project" during an English interview.', id: 'Perhatikan bagaimana seorang kandidat menjawab "Ceritakan proyek terbarumu" dalam wawancara berbahasa Inggris.' },
        { en: 'An intermediate speaker might list disconnected facts, whereas a B2 communicator frames duration, impact, and next milestones.', id: 'Penutur menengah mungkin mendaftar fakta terpisah, sedangkan komunikator B2 membingkai durasi, dampak, dan tonggak berikutnya.' },
        { en: 'For instance: "For the past eight months, I have been leading the migration of our payment service, and so far we have reduced checkout latency by forty percent."', id: 'Misalnya: "Selama delapan bulan terakhir, saya telah memimpin migrasi layanan pembayaran kami, dan sejauh ini kami telah menekan latensi checkout sebesar empat puluh persen."' },
        { en: 'Notice how Present Perfect Continuous highlights ongoing ownership, while Present Perfect Simple delivers a concrete, measurable result.', id: 'Perhatikan bagaimana Present Perfect Continuous menyorot kepemilikan yang terus berjalan, sementara Present Perfect Simple menyajikan hasil terukur.' },
        { en: 'When asked about future plans, strong candidates project deadlines precisely: "By the end of this quarter, we will have onboarded twelve regional partners."', id: 'Saat ditanya rencana ke depan, kandidat kuat memproyeksikan tenggat secara presisi: "Menjelang akhir kuartal ini, kami akan sudah mengintegrasikan dua belas mitra regional."' },
        { en: 'Mastering these subtle time shifts immediately signals executive reliability to international employers.', id: 'Menguasai pergeseran waktu yang halus ini seketika menandakan keandalan profesional di mata pemberi kerja internasional.' },
      ],
      glossary: {
        asynchronous: { ipa: '/eɪˈsɪŋkrənəs/', pos: 'adjective', id: 'tidak serentak / tidak harus daring bersamaan' },
        whereas: { ipa: '/werˈæz/', pos: 'conjunction', id: 'sedangkan / sebaliknya' },
        latency: { ipa: '/ˈleɪtənsi/', pos: 'noun', id: 'jeda waktu respons sistem' },
        signals: { ipa: '/ˈsɪɡnəlz/', pos: 'verb', id: 'menandakan / memberi sinyal' },
      },
      comprehension: [
        {
          id: 'q-r-b21-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Mengapa contoh jawaban wawancara memakai DUA tense berbeda dalam satu kalimat ("have been leading" + "have reduced")?',
          options: [
            'Karena pembicara lupa grammar',
            'Perfect Continuous menyorot tanggung jawab yang masih berlangsung, sedangkan Perfect Simple menyajikan hasil terukur',
            'Karena kejadian pertama sudah selesai 10 tahun lalu',
            'Keduanya tidak memiliki perbedaan makna',
          ],
          answer: 'Perfect Continuous menyorot tanggung jawab yang masih berlangsung, sedangkan Perfect Simple menyajikan hasil terukur',
          explanationId: 'Kalimat ke-5 menjelaskan langsung kontras antara "ongoing ownership" (have been leading) dan "concrete, measurable result" (have reduced).',
        },
        {
          id: 'q-r-b21-2',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Tense apa yang digunakan untuk menyatakan pencapaian yang AKAN SUDAH tuntas sebelum tenggat waktu di masa depan?',
          options: ['Past Continuous', 'Future Perfect (will have + V3)', 'Simple Present', 'Present Continuous'],
          answer: 'Future Perfect (will have + V3)',
          explanationId: '"By the end of this quarter, we will have onboarded twelve regional partners."',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-b21-1',
        promptId: 'Jawaban wawancara kerja: gabungkan durasi proses + hasil konkret',
        targetEn: 'For the past year, I have been building full-stack tools and have automated three manual workflows.',
        ipaHint: '/fɔːr ðə pæst jɪr aɪ hæv biːn ˈbɪldɪŋ fʊl stæk tuːlz ænd hæv ˈɔːtəmeɪtɪd θriː ˈmænjuəl ˈwɜːrkfloʊz/',
        pronunciationTipId: 'Jaga tempo stabil dan beri jeda singkat sebelum "and have automated".',
      },
      {
        id: 'sp-b21-2',
        promptId: 'Memproyeksikan target tuntas dengan Future Perfect',
        targetEn: 'By next June, I will have mastered the entire core vocabulary list.',
        ipaHint: '/baɪ nekst dʒuːn aɪ wɪl hæv ˈmæstərd ði ɪnˈtaɪər kɔːr voʊˈkæbjəleri lɪst/',
        pronunciationTipId: '"By + waktu masa depan" adalah sinyal kuat untuk Future Perfect (will have + V3).',
      },
    ],
    writing: {
      title: 'Ringkasan Progres & Target Karier / Belajar (Interview Pitch)',
      scenarioId: 'Tulis pitch wawancara 90+ kata menjawab "Tell me about your recent progress and your goals for the next year." Gunakan Present Perfect Continuous, Present Perfect Simple, dan Future Perfect (By ..., I will have ...).',
      targetWordsMin: 85,
      checklistId: [
        'Memakai Present Perfect Continuous (have been + V-ing) untuk proses yang berlangsung',
        'Memakai Present Perfect Simple (have + V3) untuk hasil terukur',
        'Memakai Future Perfect (By ..., will have + V3)',
        'Memakai kosakata profesional (milestone, collaborate, measurable, proficiency)',
      ],
      modelAnswerEn:
        "Over the past six months, I have been sharpening both my software engineering skills and my professional English. So far, I have built two production web apps and have completed weekly speaking drills to eliminate hesitation. While working on these projects, I realized that clear written updates are just as vital as clean code. Therefore, I have been writing short technical summaries every Friday. By the end of this year, I will have achieved solid B2 proficiency and will have collaborated with an international engineering team.",
      keyPhrases: ['Over the past ... I have been...', 'So far, I have...', 'By the end of ... I will have...', 'whereas...'],
    },
    quiz: [
      {
        id: 'qz-b21-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih bentuk paling tepat untuk tenggat masa depan: "By 2028, she ____ her master’s degree."',
        options: ['will finish', 'will have finished', 'has finished', 'is finishing'],
        answer: 'will have finished',
        explanationId: 'Frasa "By + titik masa depan" menandakan tuntas sebelum waktu itu → Future Perfect ("will have finished").',
      },
      {
        id: 'qz-b21-2',
        type: 'error-spot',
        skill: 'grammar',
        prompt: 'Pilih kalimat yang BENAR (hati-hati stative verb!):',
        options: [
          'I have been knowing my mentor since college.',
          'She has been owning this laptop for three years.',
          'We have been debugging this issue since nine o’clock.',
          'He has been understanding English grammar well.',
        ],
        answer: 'We have been debugging this issue since nine o’clock.',
        explanationId: '"Debug" adalah kata kerja aksi (bisa -ing), sedangkan "know", "own", dan "understand" adalah stative verbs.',
      },
      {
        id: 'qz-b21-3',
        type: 'fill',
        skill: 'grammar',
        prompt: 'Lengkapi Future Continuous: "Don’t call at 10 AM tomorrow — I will ____ presenting to the board."',
        answer: 'be',
        acceptedAnswers: ['be'],
        explanationId: 'Future Continuous = will + be + V-ing.',
      },
      {
        id: 'qz-b21-4',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih bentuk yang menyoroti HASIL terukur: "Look at my notebook — I ____ fifty new idioms this month!"',
        options: ['have been memorizing', 'have memorized', 'was memorizing', 'had been memorize'],
        answer: 'have memorized',
        explanationId: 'Ketika menyebut angka/jumlah tuntas ("fifty new idioms"), gunakan Present Perfect Simple ("have memorized").',
      },
    ],
  },

  // ===================== B2: UNIT 4.2 =====================
  {
    id: 'b2-u2',
    code: 'B2 · 02',
    level: 'B2',
    titleEn: '3rd & Mixed Conditionals, Wish & Modals of Deduction',
    titleId: 'Pengandaian Lampau (3rd/Mixed), Wish & Deduksi Logis (Must Have)',
    estimatedMinutes: 60,
    canDoGoals: [
      {
        id: 'b2-u2-c1',
        en: 'I can express past regrets and alternative outcomes using 3rd and Mixed Conditionals.',
        idText: 'Saya bisa mengungkapkan penyesalan masa lalu dan dampaknya kini memakai 3rd & Mixed Conditionals.',
      },
      {
        id: 'b2-u2-c2',
        en: 'I can make logical deductions about the past using must have, might have, and can’t have + V3.',
        idText: 'Saya bisa menarik kesimpulan logis tentang kejadian lampau memakai must have, might have, dan can\'t have.',
      },
    ],
    grammar: [
      {
        title: '3rd Conditional, Mixed Conditional & Wish / If Only',
        formula: '3rd: If + had + V3, would have + V3  |  Mixed: If + had + V3, would + V1 (efek sekarang!)',
        explanationId:
          '3rd Conditional mengandai-andai masa lalu yang sudah mustahil diubah. Mixed Conditional menghubungkan sebab di masa lalu dengan akibat di masa SEKARANG ("Andaikan dulu aku mulai belajar lebih awal, sekarang aku pasti sudah fasih").',
        examples: [
          { en: '3rd: If we had backed up the server, we wouldn’t have lost yesterday’s logs.', id: 'Andaikan kemarin kita mencadangkan server, kita tidak akan kehilangan log kemarin.' },
          { en: 'Mixed: If I had started listening practice five years ago, I would speak effortlessly today.', id: 'Andaikan dulu 5 tahun lalu aku mulai latihan listening, hari ini aku pasti bicara tanpa beban.' },
          { en: 'Wish (sekarang): I wish I spoke faster.  |  Wish (lampau): I wish I hadn’t skipped that class.', id: 'Andai sekarang aku bicara lebih cepat. / Menyesal dulu melewatkan kelas itu.' },
        ],
      },
      {
        title: 'Modals of Deduction (Menebak dengan Bukti Logis)',
        formula: 'Pasti terjadi: must have + V3  |  Mungkin: might/could have + V3  |  Mustahil: can\'t have + V3',
        explanationId:
          'Jangan memakai "mustn\'t have" untuk arti "mustahil terjadi"! Lawan kata deduksi dari "must have" adalah "can\'t have" / "couldn\'t have".',
        examples: [
          { en: 'The streets are soaking wet; it must have rained heavily overnight.', id: 'Jalanan basah kuyup; semalam pasti turun hujan lebat.' },
          { en: "He can't have written that C2 essay alone in ten minutes!", id: 'Mustahil dia menulis esai C2 itu sendirian dalam sepuluh menit!' },
        ],
      },
    ],
    vocab: [
      { id: 'v-b22-1', word: 'hindsight', ipa: '/ˈhaɪndsaɪt/', pos: 'noun', meaningId: 'kesadaran setelah kejadian berlalu', exampleEn: 'In hindsight, I should have practiced speaking much earlier.', exampleId: 'Kalau dipikir-pikir sekarang, seharusnya dulu saya berlatih bicara jauh lebih awal.', level: 'B2', unitId: 'b2-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-b22-2', word: 'regret', ipa: '/rɪˈɡret/', pos: 'verb / noun', meaningId: 'menyesali / penyesalan', exampleEn: 'I rarely regret investing time in reading.', exampleId: 'Saya jarang menyesal menginvestasikan waktu untuk membaca.', level: 'B2', unitId: 'b2-u2', ngslBand: 'NGSL 2' },
      { id: 'v-b22-3', word: 'consequence', ipa: '/ˈkɑːnsɪkwəns/', pos: 'noun', meaningId: 'konsekuensi / akibat', exampleEn: 'Small daily choices have lasting consequences.', exampleId: 'Pilihan harian kecil memiliki konsekuensi jangka panjang.', level: 'B2', unitId: 'b2-u2', ngslBand: 'NGSL 2' },
      { id: 'v-b22-4', word: 'oversight', ipa: '/ˈoʊvərsaɪt/', pos: 'noun', meaningId: 'kelalaian / hal yang terlewat', exampleEn: 'Missing that deadline was a costly oversight.', exampleId: 'Melewatkan tenggat itu adalah kelalaian yang mahal.', level: 'B2', unitId: 'b2-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-b22-5', word: 'plausible', ipa: '/ˈplɔːzəbəl/', pos: 'adjective', meaningId: 'masuk akal / mungkin benar', exampleEn: 'That sounds like the most plausible explanation.', exampleId: 'Itu terdengar seperti penjelasan yang paling masuk akal.', level: 'B2', unitId: 'b2-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-b22-6', word: 'deduce', ipa: '/dɪˈduːs/', pos: 'verb', meaningId: 'menyimpulkan secara logis', exampleEn: 'From her tone, we deduced she had already heard the news.', exampleId: 'Dari nada suaranya, kami menyimpulkan dia sudah mendengar beritanya.', level: 'B2', unitId: 'b2-u2', ngslBand: 'Oxford 5000' },
    ],
    reading: {
      id: 'read-b2-u2',
      title: 'Post-Mortem: The Missing Deployment Key',
      genre: 'Studi Kasus Investigasi (B2)',
      estimatedMinutes: 5,
      contextId: 'Simak bagaimana tim insinyur mengevaluasi insiden dengan Modals of Deduction dan 3rd/Mixed Conditionals secara profesional.',
      sentences: [
        { en: 'At 7:00 AM Monday, the analytics dashboard went completely blank, leaving the support team baffled.', id: 'Pada Senin pukul 07.00, dasbor analitik mendadak kosong total, membuat tim dukungan kebingungan.' },
        { en: 'At first, some engineers thought a hacker might have breached the server overnight.', id: 'Awalnya, beberapa insinyur mengira peretas mungkin telah membobol server semalaman.' },
        { en: 'However, security logs showed zero unauthorized logins, so an external attack couldn’t have caused the outage.', id: 'Namun, catatan keamanan menunjukkan nol akses tak sah, jadi serangan luar mustahil menjadi penyebab gangguan.' },
        { en: 'After checking the deployment timeline, Maya deduced that an expired API key must have triggered the crash at midnight.', id: 'Setelah memeriksa linimasa rilis, Maya menyimpulkan bahwa kunci API kedaluwarsa pasti memicu kegagalan tepat tengah malam.' },
        { en: 'In hindsight, if the team had enabled automated renewal alerts, the dashboard wouldn’t have gone offline at all.', id: 'Kalau ditinjau ulang, andaikan tim mengaktifkan peringatan pembaruan otomatis, dasbor tak akan pernah luring sama sekali.' },
        { en: 'Even better, if we had documented our rotation checklist last year, new hires would feel far more confident handling incidents today.', id: 'Lebih baik lagi, andaikan kita mendokumentasikan daftar cek rotasi tahun lalu, anggota baru hari ini pasti merasa jauh lebih percaya diri menangani insiden.' },
      ],
      glossary: {
        baffled: { ipa: '/ˈbæfəld/', pos: 'adjective', id: 'sangat bingung / tak habis pikir' },
        breached: { ipa: '/briːtʃt/', pos: 'verb', id: 'membobol sistem keamanan' },
        outage: { ipa: '/ˈaʊtɪdʒ/', pos: 'noun', id: 'gangguan / padamnya layanan' },
        triggered: { ipa: '/ˈtrɪɡərd/', pos: 'verb', id: 'memicu' },
      },
      comprehension: [
        {
          id: 'q-r-b22-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Mengapa Maya yakin penyebabnya BUKAN serangan peretas luar?',
          options: [
            'Karena servernya sedang mati listrik',
            'Karena catatan keamanan menunjukkan nol login tidak sah',
            'Karena kunci API sudah diperbarui otomatis',
            'Karena tim dukungan sudah memperbaikinya sebelum jam 7',
          ],
          answer: 'Karena catatan keamanan menunjukkan nol login tidak sah',
          explanationId: '"security logs showed zero unauthorized logins, so an external attack couldn’t have caused the outage."',
        },
        {
          id: 'q-r-b22-2',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Kalimat terakhir adalah contoh Mixed Conditional karena...',
          options: [
            'Sebabnya di masa lalu ("had documented last year") dan akibatnya di masa sekarang ("would feel ... today")',
            'Keduanya di masa depan',
            'Memakai Simple Present di kedua klausa',
            'Tidak memiliki klausa If',
          ],
          answer: 'Sebabnya di masa lalu ("had documented last year") dan akibatnya di masa sekarang ("would feel ... today")',
          explanationId: 'Mixed Conditional menggabungkan kondisi lampau (If + Past Perfect) dengan efek masa kini (would + V1 + today).',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-b22-1',
        promptId: 'Ungkapkan evaluasi lampau dengan 3rd Conditional',
        targetEn: 'If I had checked the audio earlier, the presentation would have gone smoothly.',
        ipaHint: '/ɪf aɪ hæd tʃekt ði ˈɔːdioʊ ˈɜːrliər ðə ˌprezənˈteɪʃən wʊd hæv ɡɔːn ˈsmuːðli/',
        pronunciationTipId: 'Dalam ucapan alami, "would have" sering menyatu cepat menjadi /ˈwʊdəv/.',
      },
      {
        id: 'sp-b22-2',
        promptId: 'Buat deduksi logis dengan must have & can\'t have',
        targetEn: "She must have practiced for months—she can't have reached C1 by accident.",
        ipaHint: '/ʃiː mʌst hæv ˈpræktɪst fɔːr mʌnθs ʃiː kænt hæv riːtʃt siː wʌn baɪ ˈæksɪdənt/',
        pronunciationTipId: 'Tekankan "must" dan "can\'t" untuk menunjukkan tingkat keyakinan logis.',
      },
    ],
    writing: {
      title: 'Refleksi Pelajaran dari Kesalahan Masa Lalu',
      scenarioId: 'Tulis refleksi 90+ kata mengenai satu kesalahan masa lalu yang memberi pelajaran berharga. Gunakan minimal 1 Third Conditional, 1 Mixed Conditional, 1 "I wish I had/hadn\'t...", dan 1 modal deduksi (must have / might have).',
      targetWordsMin: 85,
      checklistId: [
        'Memakai 3rd Conditional (If + had + V3, would have + V3)',
        'Memakai Mixed Conditional (sebab lampau → efek sekarang)',
        'Memakai "I wish + Past Perfect"',
        'Memakai "must have" atau "can\'t have" + V3 dengan benar',
      ],
      modelAnswerEn:
        "Looking back at my first year of learning English, I wish I hadn't relied solely on passive grammar textbooks. If I had listened to real podcasts from the start, I wouldn't have struggled so much during my first international call. In fact, if I had built a spaced repetition habit back then, my active vocabulary would be twice as large today. Looking at friends who progressed rapidly, they must have immersed themselves in daily reading and speaking rather than waiting for perfection.",
      keyPhrases: ['I wish I hadn\'t...', 'If I had..., I wouldn\'t have...', 'If I had..., ... would be ... today', 'must have + V3'],
    },
    quiz: [
      {
        id: 'qz-b22-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Lengkapi 3rd Conditional: "If they ____ earlier, they wouldn’t have missed the flight."',
        options: ['left', 'had left', 'would leave', 'have left'],
        answer: 'had left',
        explanationId: '3rd Conditional: If + had + V3 ("had left"), would(n\'t) have + V3.',
      },
      {
        id: 'qz-b22-2',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Deduksi "mustahil terjadi di masa lalu": "That story is full of holes; he ____ witnessed it himself."',
        options: ["mustn't have", "can't have", "doesn't have", 'should have'],
        answer: "can't have",
        explanationId: 'Lawan deduksi "must have" adalah "can\'t have / couldn\'t have" (BUKAN "mustn\'t have").',
      },
      {
        id: 'qz-b22-3',
        type: 'fill',
        skill: 'grammar',
        prompt: 'Ungkapkan penyesalan masa lalu: "I wish I ____ paid more attention to pronunciation."',
        answer: 'had',
        acceptedAnswers: ['had'],
        explanationId: 'Penyesalan atas masa lalu memakai "wish + Past Perfect (had + V3)".',
      },
      {
        id: 'qz-b22-4',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Mixed Conditional: "If I had accepted that scholarship in 2023, I ____ in Sydney right now."',
        options: ['would have lived', 'would be living', 'will live', 'lived'],
        answer: 'would be living',
        explanationId: 'Penanda "right now" menunjukkan akibat masa kini → "would be living" / "would live".',
      },
    ],
  },

  // ===================== B2: UNIT 4.3 =====================
  {
    id: 'b2-u3',
    code: 'B2 · 03',
    level: 'B2',
    titleEn: 'Academic Argumentation, Discourse Markers & Reading Strategy',
    titleId: 'Argumentasi Akademik, Penanda Wacana & Strategi Baca IELTS/TOEFL',
    estimatedMinutes: 60,
    canDoGoals: [
      {
        id: 'b2-u3-c1',
        en: 'I can connect complex ideas accurately using although, despite, whereas, consequently, and nevertheless.',
        idText: 'Saya bisa merangkai argumen tingkat tinggi memakai although, despite, whereas, consequently, dan nevertheless.',
      },
      {
        id: 'b2-u3-c2',
        en: 'I can apply skimming, scanning, and inference strategies to dense B2 academic passages.',
        idText: 'Saya bisa menerapkan skimming, scanning, dan inferensi pada bacaan akademik B2.',
      },
    ],
    grammar: [
      {
        title: 'Kontras & Sebab-Akibat Presisi: Although vs. Despite vs. However',
        formula: 'Although/Even though + Klausa (S+V)  |  Despite/In spite of + Kata Benda / V-ing',
        explanationId:
          'Salah satu penanda paling jelas antara penulis B1 dan B2/IELTS Band 7+ adalah akurasi tata bahasa di sekitar kata hubung! "Although" diikuti kalimat utuh (Subjek + Verb), sedangkan "Despite" diikuti frasa benda atau V-ing — dan JANGAN pernah menulis "despite of"!',
        examples: [
          { en: 'Although the article was dense, I understood its core argument.', id: 'Meskipun artikelnya padat, saya memahami argumen intinya.' },
          { en: 'Despite the dense vocabulary, I understood its core argument.', id: 'Terlepas dari kosakata yang padat, saya memahami argumen intinya.' },
          { en: 'The data looked promising; nevertheless, the researchers urged caution.', id: 'Datanya tampak menjanjikan; namun demikian, para peneliti mengimbau kehati-hatian.' },
        ],
        indonesianTrap:
          'Jangan pernah menulis "Although ... but ..." dalam satu kalimat! Pilih salah satu: "Although it rained, we went out" ATAU "It rained, but we went out." Dan ingat: "despite" TANPA "of" ("in spite of" baru pakai "of").',
      },
    ],
    vocab: [
      { id: 'v-b23-1', word: 'nevertheless', ipa: '/ˌnevərðəˈles/', pos: 'adverb', meaningId: 'meskipun demikian / namun tetap saja', exampleEn: 'Self-study requires discipline; nevertheless, it yields deep retention.', exampleId: 'Belajar mandiri menuntut disiplin; namun demikian, hasilnya memberi daya ingat kuat.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
      { id: 'v-b23-2', word: 'consequently', ipa: '/ˈkɑːnsɪkwentli/', pos: 'adverb', meaningId: 'akibatnya / sebagai konsekuensinya', exampleEn: 'He neglected listening; consequently, real meetings felt overwhelming.', exampleId: 'Dia mengabaikan listening; akibatnya, rapat nyata terasa kewalahan.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
      { id: 'v-b23-3', word: 'infer', ipa: '/ɪnˈfɜːr/', pos: 'verb', meaningId: 'menyimpulkan makna tersirat', exampleEn: 'Good readers infer unfamiliar meanings from context.', exampleId: 'Pembaca yang baik menyimpulkan makna kata asing dari konteks.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
      { id: 'v-b23-4', word: 'retention', ipa: '/rɪˈtenʃən/', pos: 'noun', meaningId: 'daya ingat / penyimpanan memori', exampleEn: 'Active recall dramatically improves long-term retention.', exampleId: 'Pengingatan aktif meningkatkan daya ingat jangka panjang secara drastis.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
      { id: 'v-b23-5', word: 'comprehensible', ipa: '/ˌkɑːmprɪˈhensəbəl/', pos: 'adjective', meaningId: 'dapat dipahami', exampleEn: 'Stephen Krashen emphasized the role of comprehensible input.', exampleId: 'Stephen Krashen menekankan peran masukan yang dapat dipahami.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
      { id: 'v-b23-6', word: 'acquisition', ipa: '/ˌækwɪˈzɪʃən/', pos: 'noun', meaningId: 'pemerolehan (bahasa)', exampleEn: 'Vocabulary acquisition accelerates when words appear in stories.', exampleId: 'Pemerolehan kosakata makin cepat saat kata muncul di dalam cerita.', level: 'B2', unitId: 'b2-u3', ngslBand: 'NAWL' },
    ],
    reading: {
      id: 'read-b2-u3',
      title: 'Why 2,800 Words Unlock 92% of Everyday English',
      genre: 'Teks Akademik Populer (B2 / IELTS Style)',
      estimatedMinutes: 6,
      contextId: 'Baca teks linguistik korpus ini memakai teknik skimming (cari gagasan utama tiap kalimat) dan perhatikan discourse markers.',
      sentences: [
        { en: 'Although English dictionaries list more than 170,000 words in current use, learners do not need to memorize even a tenth of them to communicate effectively.', id: 'Meskipun kamus bahasa Inggris memuat lebih dari 170.000 kata yang dipakai saat ini, pelajar tidak perlu menghafal sepersepuluhnya pun untuk berkomunikasi secara efektif.' },
        { en: 'Corpus linguistics reveals that natural language follows a steep frequency curve.', id: 'Linguistik korpus mengungkap bahwa bahasa alami mengikuti kurva frekuensi yang sangat curam.' },
        { en: 'Specifically, researchers behind the open-source New General Service List (NGSL) analyzed 273 million words from the Cambridge English Corpus.', id: 'Secara khusus, peneliti di balik New General Service List (NGSL) yang bersifat sumber terbuka menganalisis 273 juta kata dari Korpus Cambridge.' },
        { en: 'They discovered that mastering roughly 2,800 core words provides nearly ninety-two percent coverage of general written texts and everyday dialogue.', id: 'Mereka menemukan bahwa menguasai sekitar 2.800 kata inti memberikan cakupan hampir sembilan puluh dua persen dari teks tulis umum dan percakapan sehari-hari.' },
        { en: 'Despite this remarkable shortcut, raw vocabulary lists alone are insufficient for fluency.', id: 'Terlepas dari jalan pintas luar biasa ini, daftar kosakata mentah saja tidak cukup untuk kelancaran.' },
        { en: 'Language acquisition research shows that unassisted reading becomes comfortable only around ninety-five to ninety-eight percent coverage, whereas ninety-two percent still leaves one unfamiliar word in every twelve.', id: 'Riset pemerolehan bahasa menunjukkan membaca mandiri baru terasa nyaman di kisaran 95–98% cakupan, sedangkan 92% masih menyisakan satu kata asing di tiap dua belas kata.' },
        { en: 'Consequently, the optimal curriculum pairs high-frequency SRS drills with graded reading and authentic audio, bridging the gap from mechanical knowledge to automatic comprehension.', id: 'Akibatnya, kurikulum paling optimal memasangkan latihan SRS frekuensi tinggi dengan bacaan berjenjang dan audio autentik, menjembatani pengetahuan mekanis menuju pemahaman otomatis.' },
      ],
      glossary: {
        corpus: { ipa: '/ˈkɔːrpəs/', pos: 'noun', id: 'kumpulan besar teks nyata untuk riset bahasa' },
        steep: { ipa: '/stiːp/', pos: 'adjective', id: 'curam / tajam' },
        insufficient: { ipa: '/ˌɪnsəˈfɪʃənt/', pos: 'adjective', id: 'tidak memadai' },
        optimal: { ipa: '/ˈɑːptɪməl/', pos: 'adjective', id: 'paling ideal / optimal' },
      },
      comprehension: [
        {
          id: 'q-r-b23-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Apa kesimpulan utama yang bisa diinferensikan (disimpulkan) dari paragraf tersebut?',
          options: [
            'Menghafal 2.800 kata NGSL saja sudah 100% cukup tanpa perlu membaca cerita',
            'NGSL adalah fondasi efisiensi tinggi (92%), tetapi tetap harus dipadukan dengan bacaan berjenjang dan audio untuk mencapai kelancaran nyaman (95–98%)',
            'Pelajar wajib menghafal 170.000 kata kamus terlebih dahulu',
            'Linguistik korpus tidak relevan untuk pelajar mandiri',
          ],
          answer: 'NGSL adalah fondasi efisiensi tinggi (92%), tetapi tetap harus dipadukan dengan bacaan berjenjang dan audio untuk mencapai kelancaran nyaman (95–98%)',
          explanationId: 'Teks memuji efisiensi NGSL 92%, lalu menutup dengan "Consequently, the optimal curriculum pairs high-frequency SRS drills with graded reading and authentic audio".',
        },
        {
          id: 'q-r-b23-2',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Mengapa kalimat ke-5 memakai "Despite this remarkable shortcut" bukan "Although this remarkable shortcut"?',
          options: [
            'Karena "this remarkable shortcut" adalah frasa kata benda (tanpa kata kerja), sehingga wajib memakai Despite',
            'Karena Despite hanya boleh dipakai di paragraf awal',
            'Karena Although tidak boleh dipakai di tulisan akademik',
            'Karena shortcut adalah kata kerja',
          ],
          answer: 'Karena "this remarkable shortcut" adalah frasa kata benda (tanpa kata kerja), sehingga wajib memakai Despite',
          explanationId: 'Despite + Noun Phrase / V-ing; Although + Subject + Verb.',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-b23-1',
        promptId: 'Sampaikan argumen berimbang dengan Although / Nevertheless',
        targetEn: 'Although memorizing isolated words feels productive, reading in context yields much deeper retention.',
        ipaHint: '/ɔːlˈðoʊ ˈmeməraɪzɪŋ ˈaɪsəleɪtɪd wɜːrdz fiːlz prəˈdʌktɪv ˈriːdɪŋ ɪn ˈkɑːntekst jiːldz mʌtʃ ˈdiːpər rɪˈtenʃən/',
        pronunciationTipId: 'Turunkan nada sedikit di jeda koma setelah "productive", lalu tegaskan "much deeper retention".',
      },
    ],
    writing: {
      title: 'Esai Mini Opini (Struktur IELTS Task 2 — 120+ Kata)',
      scenarioId: 'Tulis esai singkat menjawab: "Is building your own self-study web app worth the effort compared to using ready-made courses?" Wajib memakai: Although, Despite, Whereas, dan Consequently/Nevertheless.',
      targetWordsMin: 110,
      checklistId: [
        'Ada pernyataan posisi jelas di kalimat pertama',
        'Memakai "Although + S + V" (tanpa "but" di klausa kedua)',
        'Memakai "Despite + Noun/V-ing" (tanpa "of")',
        'Memakai minimal 2 penanda wacana (whereas, consequently, nevertheless, however)',
      ],
      modelAnswerEn:
        "Although ready-made language platforms offer convenience, building a personalized self-study website can be extraordinarily effective when grounded in a proven syllabus. Despite the initial engineering effort, custom tools allow learners to combine CEFR-aligned reading, spaced repetition, and targeted pronunciation drills in one distraction-free environment. Whereas commercial apps often prioritize streaks and shallow quizzes over genuine comprehension, a self-built workspace can mirror authentic exams and real-world articles. Nevertheless, developers must avoid spending more time coding than studying. Consequently, the wisest approach is to build a clean foundation once and devote eighty percent of one's weekly schedule to active immersion.",
      keyPhrases: ['Although...', 'Despite...', 'Whereas...', 'Nevertheless...', 'Consequently...'],
    },
    quiz: [
      {
        id: 'qz-b23-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih penghubung yang tepat: "____ practicing for only 30 minutes a day, she passed the B2 exam."',
        options: ['Although', 'Despite', 'However', 'Whereas'],
        answer: 'Despite',
        explanationId: '"practicing..." adalah gerund (V-ing), sehingga pasangan tepatnya adalah "Despite" (atau "In spite of").',
      },
      {
        id: 'qz-b23-2',
        type: 'error-spot',
        skill: 'grammar',
        prompt: 'Manakah kalimat akademik yang BENAR?',
        options: [
          'Although the exam was tough, but he passed.',
          'Despite of the rain, the workshop continued.',
          'The passage was lengthy; nevertheless, its structure remained clear.',
          'Because the complex grammar, many students struggled.',
        ],
        answer: 'The passage was lengthy; nevertheless, its structure remained clear.',
        explanationId: 'Ingat: tidak ada "Although... but...", tidak ada "Despite of", dan sebelum frasa benda pakai "Because of".',
      },
      {
        id: 'qz-b23-3',
        type: 'fill',
        skill: 'vocabulary',
        prompt: 'Isi kata kerja akademik yang berarti "menyimpulkan makna tersirat": "Readers must ____ the author’s attitude from her word choice."',
        answer: 'infer',
        acceptedAnswers: ['infer'],
        explanationId: '"Infer" berarti menarik kesimpulan dari petunjuk tersirat.',
      },
    ],
  },

  // ===================== C1: UNIT 5.1 =====================
  {
    id: 'c1-u1',
    code: 'C1 · 01',
    level: 'C1',
    titleEn: 'Negative Inversion, Cleft Sentences & Persuasive Emphasis',
    titleId: 'Inversi Penekanan, Cleft Sentences & Retorika Persuasif',
    estimatedMinutes: 60,
    canDoGoals: [
      {
        id: 'c1-u1-c1',
        en: 'I can deploy negative adverbial inversion (Never have I..., Not only did...) for high-impact rhetoric.',
        idText: 'Saya bisa memakai inversi penekanan (Never have I..., Not only did...) untuk dampak retoris kuat.',
      },
      {
        id: 'c1-u1-c2',
        en: 'I can spotlight crucial ideas using It-clefts and Wh-clefts (What matters most is...).',
        idText: 'Saya bisa menyoroti gagasan inti memakai It-cleft dan Wh-cleft (What matters most is...).',
      },
    ],
    grammar: [
      {
        title: 'Negative Inversion (Penekanan Elegan Tingkat C1)',
        formula: '[Never / Rarely / Seldom / Not only / Little / Only after ...] + Auxiliary + Subject + Verb',
        explanationId:
          'Ketika kata keterangan negatif atau pembatas diletakkan di AWAL kalimat untuk penekanan dramatis/formal, urutan Subjek dan Kata Kerja Bantu dibalik seperti kalimat tanya! Struktur ini membuat pidato, presentasi, dan esai C1 terdengar sangat berwibawa.',
        examples: [
          { en: 'Not only did she master the vocabulary, but she also refined her intonation.', id: 'Ia tidak hanya menguasai kosakata, tetapi juga memoles intonasinya.' },
          { en: 'Rarely have I encountered a curriculum this practical.', id: 'Jarang sekali saya menemukan kurikulum sepraktis ini.' },
          { en: 'Only after practicing aloud for a month did my speaking anxiety fade.', id: 'Barulah setelah berlatih bersuara keras sebulan, kecemasan bicara saya memudar.' },
        ],
      },
      {
        title: 'Cleft Sentences (Lampu Sorot Kalimat)',
        formula: 'What + Subject + Verb + is/was + [Fokus]  |  It is/was + [Fokus] + that/who + ...',
        explanationId:
          'Cleft sentence membelah satu kalimat biasa agar pendengar otomatis tertuju pada satu elemen kunci.',
        examples: [
          { en: 'What separates fluent speakers from eternal beginners is daily output.', id: 'Yang membedakan penutur fasih dari pemula abadi adalah produksi bahasa harian.' },
          { en: 'It was consistent reading—not expensive courses—that transformed her English.', id: 'Membaca konsistenlah—bukan kursus mahal—yang mengubah bahasa Inggrisnya.' },
        ],
      },
    ],
    vocab: [
      { id: 'v-c11-1', word: 'articulate', ipa: '/ɑːrˈtɪkjəleɪt/', pos: 'verb / adj', meaningId: 'mengungkapkan dengan jernih & fasih', exampleEn: 'He can articulate complex trade-offs in plain English.', exampleId: 'Dia mampu mengungkapkan pertimbangan rumit dalam bahasa Inggris yang jernih.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-c11-2', word: 'compelling', ipa: '/kəmˈpelɪŋ/', pos: 'adjective', meaningId: 'sangat meyakinkan / memikat', exampleEn: 'She delivered a compelling argument for open educational resources.', exampleId: 'Dia menyampaikan argumen yang sangat meyakinkan tentang sumber belajar terbuka.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-c11-3', word: 'nuance', ipa: '/ˈnuːɑːns/', pos: 'noun', meaningId: 'nuansa / perbedaan makna halus', exampleEn: 'At C1, learners start appreciating subtle nuances in tone.', exampleId: 'Pada level C1, pelajar mulai menghargai nuansa halus dalam nada bicara.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-c11-4', word: 'underscore', ipa: '/ˌʌndərˈskɔːr/', pos: 'verb', meaningId: 'menggarisbawahi / menegaskan', exampleEn: 'The findings underscore the power of spaced retrieval.', exampleId: 'Temuan tersebut menggarisbawahi kekuatan pengingatan berjeda.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-c11-5', word: 'seldom', ipa: '/ˈseldəm/', pos: 'adverb', meaningId: 'jarang sekali (formal)', exampleEn: 'Seldom do quick hacks outperform sustained effort.', exampleId: 'Jarang sekali trik instan mengungguli usaha berkelanjutan.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
      { id: 'v-c11-6', word: 'paramount', ipa: '/ˈpærəmaʊnt/', pos: 'adjective', meaningId: 'paling utama / terpenting', exampleEn: 'Clarity of thought is paramount in executive writing.', exampleId: 'Kejernihan berpikir adalah hal paling utama dalam tulisan eksekutif.', level: 'C1', unitId: 'c1-u1', ngslBand: 'Oxford 5000' },
    ],
    reading: {
      id: 'read-c1-u1',
      title: 'Beyond Accuracy: The Architecture of Persuasion',
      genre: 'Editorial C1',
      estimatedMinutes: 5,
      contextId: 'Perhatikan bagaimana inversi dan cleft sentence menciptakan ritme persuasif tanpa terasa kaku.',
      sentences: [
        { en: 'Seldom do language learners realize that reaching advanced fluency is less about memorizing obscure words and more about controlling emphasis.', id: 'Jarang sekali pelajar bahasa menyadari bahwa mencapai kefasihan tingkat mahir bukan soal menghafal kata langka, melainkan mengendalikan penekanan.' },
        { en: 'What distinguishes a compelling keynote speaker is the deliberate rhythm with which they guide an audience’s attention.', id: 'Yang membedakan pembicara utama yang meyakinkan adalah ritme terencana dalam menuntun perhatian audiens.' },
        { en: 'Not only does strategic emphasis clarify a speaker’s thesis, but it also eliminates the monotony of repetitive subject-verb-object prose.', id: 'Penekanan strategis tidak hanya memperjelas tesis pembicara, tetapi juga menghilangkan kemonotonan prosa subjek-predikat-objek yang berulang.' },
        { en: 'It is precisely this syntactic flexibility that allows C1 writers to negotiate, persuade, and inspire across cultural boundaries.', id: 'Kelenturan sintaksis inilah tepatnya yang memungkinkan penulis C1 bernegosiasi, meyakinkan, dan menginspirasi lintas batas budaya.' },
        { en: 'Little do many candidates suspect that even two well-placed cleft sentences or one restrained inversion can elevate an essay from competent to authoritative.', id: 'Sedikit sekali kandidat yang menduga bahwa bahkan dua cleft sentence yang tepat atau satu inversi terkendali dapat mengangkat esai dari sekadar layak menjadi berwibawa.' },
      ],
      glossary: {
        obscure: { ipa: '/əbˈskjʊr/', pos: 'adjective', id: 'langka / tidak dikenal umum' },
        monotony: { ipa: '/məˈnɑːtəni/', pos: 'noun', id: 'kemonotonan / kebosanan' },
        syntactic: { ipa: '/sɪnˈtæktɪk/', pos: 'adjective', id: 'terkait struktur susunan kalimat' },
        restrained: { ipa: '/rɪˈstreɪnd/', pos: 'adjective', id: 'terkendali / tidak berlebihan' },
      },
      comprehension: [
        {
          id: 'q-r-c11-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Apa pesan utama penulis tentang cara mencapai tulisan/pidato C1 yang berwibawa?',
          options: [
            'Menggunakan sebanyak mungkin kata langka dari kamus',
            'Mengendalikan penekanan dan kelenturan sintaksis secara terkendali, bukan menghafal kata asing',
            'Menghindari struktur subjek-predikat sama sekali',
            'Memakai inversi di setiap kalimat',
          ],
          answer: 'Mengendalikan penekanan dan kelenturan sintaksis secara terkendali, bukan menghafal kata asing',
          explanationId: 'Penulis menekankan "controlling emphasis", "syntactic flexibility", dan pemakaian "restrained inversion".',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c11-1',
        promptId: 'Latih inversi "Not only ... but also ..." dengan intonasi tegas',
        targetEn: 'Not only did this method save time, but it also sharpened my critical reading.',
        ipaHint: '/nɑːt ˈoʊnli dɪd ðɪs ˈmeθəd seɪv taɪm bʌt ɪt ˈɔːlsoʊ ˈʃɑːrpənd maɪ ˈkrɪtɪkəl ˈriːdɪŋ/',
        pronunciationTipId: 'Beri penekanan ringan pada "Not only", jeda tipis di koma, lalu tegaskan "sharpened".',
      },
    ],
    writing: {
      title: 'Paragraf Persuasif Tingkat Eksekutif (C1)',
      scenarioId: 'Tulis paragraf persuasif 100+ kata tentang nilai pendidikan terbuka atau pembelajaran mandiri. Wajib sisipkan 1 Negative Inversion (Not only... / Rarely... / Only after...) dan 1 Cleft Sentence (What ... is ... / It is ... that ...).',
      targetWordsMin: 100,
      checklistId: [
        'Memakai 1 Negative Inversion dengan urutan Auxiliary + Subject yang akurat',
        'Memakai 1 Wh-cleft atau It-cleft',
        'Memakai diksi presisi C1 (underscore, compelling, paramount, nuance)',
      ],
      modelAnswerEn:
        "What transforms an ordinary self-learner into a genuinely articulate communicator is neither innate talent nor expensive tuition, but deliberate daily engagement. Not only do open frameworks like CEFR and NGSL demystify the path to fluency, but they also empower learners to measure progress objectively. Rarely have students anywhere in the world enjoyed such abundant, high-caliber audio and reading archives at zero cost. Ultimately, it is disciplined execution—rather than passive consumption—that underscores every lasting breakthrough.",
      keyPhrases: ['What transforms ... is ...', 'Not only do/did ... but ... also ...', 'Rarely have...', 'It is ... that ...'],
    },
    quiz: [
      {
        id: 'qz-c11-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih bentuk Negative Inversion yang BENAR: "Not only ____ the deadline, but he also exceeded expectations."',
        options: ['he met', 'did he meet', 'he did meet', 'met he'],
        answer: 'did he meet',
        explanationId: 'Inversi setelah "Not only": Auxiliary (did) + Subject (he) + V1 (meet).',
      },
      {
        id: 'qz-c11-2',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Lengkapi inversi "Only after": "Only after living abroad ____ how idiomatic everyday speech truly is."',
        options: ['she realized', 'did she realize', 'she did realize', 'realized she'],
        answer: 'did she realize',
        explanationId: 'Pada klausa utama setelah "Only after...", lakukan inversi: "did she realize".',
      },
      {
        id: 'qz-c11-3',
        type: 'scramble',
        skill: 'grammar',
        prompt: 'Susun Wh-cleft sentence yang tepat:',
        scrambleWords: ['What', 'matters', 'most', 'is', 'consistent', 'daily', 'practice.'],
        answer: 'What matters most is consistent daily practice.',
        explanationId: 'Pola Wh-cleft: What + verb + is + fokus utama.',
      },
    ],
  },

  // ===================== C1: UNIT 5.2 =====================
  {
    id: 'c1-u2',
    code: 'C1 · 02',
    level: 'C1',
    titleEn: 'Participle Clauses, Subjunctive & Formal Academic Register',
    titleId: 'Participle Clauses, Subjunctive & Register Akademik Formal',
    estimatedMinutes: 60,
    canDoGoals: [
      {
        id: 'c1-u2-c1',
        en: 'I can condense complex sentences cleanly using Present, Past, and Perfect Participle clauses.',
        idText: 'Saya bisa memadatkan kalimat panjang secara alami memakai Participle Clauses (Having..., Built...).',
      },
      {
        id: 'c1-u2-c2',
        en: 'I can apply the formal subjunctive (It is imperative that he submit...) and academic hedging.',
        idText: 'Saya bisa memakai struktur subjunctive formal dan teknik hedging akademik (tend to, arguably).',
      },
    ],
    grammar: [
      {
        title: 'Participle Clauses (Memadatkan Kalimat Akademik & Bisnis)',
        formula: 'Aktif serentak: V-ing... | Pasif: V3... | Selesai lebih dulu: Having + V3...',
        explanationId:
          'Participle clause memangkas kata sambung berulang sehingga tulisan C1 mengalir padat dan elegan. ATURAN EMAS: subjek di klausa utama WAJIB sama dengan pelaku participle — jika berbeda, terjadi "dangling participle" yang lucu/salah!',
        examples: [
          { en: 'Having analyzed 500 transcripts, the researchers identified three recurring patterns.', id: 'Setelah menganalisis 500 transkrip, para peneliti mengidentifikasi tiga pola berulang.' },
          { en: 'Designed around CEFR benchmarks, the platform tracks four core skills.', id: 'Dirancang mengelilingi tolok ukur CEFR, platform ini melacak empat keterampilan inti.' },
          { en: 'Subjunctive: The board recommended that the policy be reviewed annually. (pakai "be" / V1 murni!)', id: 'Dewan merekomendasikan agar kebijakan tersebut ditinjau setiap tahun.' },
        ],
        indonesianTrap:
          'Hati-hati dangling modifier! SALAH: "Walking down the street, the library appeared." (Seolah-olah perpustakaannya yang sedang jalan kaki!). BENAR: "Walking down the street, I saw the library."',
      },
    ],
    vocab: [
      { id: 'v-c12-1', word: 'imperative', ipa: '/ɪmˈperətɪv/', pos: 'adjective', meaningId: 'sangat mendesak / mutlak diperlukan', exampleEn: 'It is imperative that every learner hear natural pronunciation.', exampleId: 'Sangat mutlak setiap pelajar mendengar pelafalan alami.', level: 'C1', unitId: 'c1-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-c12-2', word: 'arguably', ipa: '/ˈɑːrɡjuəbli/', pos: 'adverb', meaningId: 'boleh dikatakan / dapat diperdebatkan kuat', exampleEn: 'Listening comprehension is arguably the hardest skill to automate.', exampleId: 'Pemahaman menyimak boleh dikatakan keterampilan tersulit untuk diotomatisasi.', level: 'C1', unitId: 'c1-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-c12-3', word: 'mitigate', ipa: '/ˈmɪtɪɡeɪt/', pos: 'verb', meaningId: 'mengurangi dampak risiko / memitigasi', exampleEn: 'Spaced review mitigates the natural forgetting curve.', exampleId: 'Ulasan berjeda memitigasi kurva lupa alami.', level: 'C1', unitId: 'c1-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-c12-4', word: 'tentative', ipa: '/ˈtentətɪv/', pos: 'adjective', meaningId: 'bersifat sementara / hati-hati', exampleEn: 'These findings offer tentative support for the hypothesis.', exampleId: 'Temuan ini menawarkan dukungan sementara bagi hipotesis tersebut.', level: 'C1', unitId: 'c1-u2', ngslBand: 'Oxford 5000' },
      { id: 'v-c12-5', word: 'corroborate', ipa: '/kəˈrɑːbəreɪt/', pos: 'verb', meaningId: 'menguatkan / membenarkan dengan bukti', exampleEn: 'Subsequent studies corroborated the initial results.', exampleId: 'Penelitian berikutnya menguatkan hasil awal tersebut.', level: 'C1', unitId: 'c1-u2', ngslBand: 'Oxford 5000' },
    ],
    reading: {
      id: 'read-c1-u2',
      title: 'The Art of Academic Hedging',
      genre: 'Teks Metodologi Ilmiah (C1)',
      estimatedMinutes: 5,
      contextId: 'Pelajari mengapa penulis akademik C1 menghindari klaim absolut ("proves 100%") dan memilih hedging serta participle clauses.',
      sentences: [
        { en: 'Having reviewed thousands of non-native academic manuscripts, journal editors frequently notice one telling habit: excessive certainty.', id: 'Setelah meninjau ribuan naskah akademik penutur non-asli, editor jurnal kerap menemukan satu kebiasaan khas: kepastian yang berlebihan.' },
        { en: 'Rather than asserting that a single intervention "proves" universal success, seasoned scholars employ hedging—measured language such as "appears to suggest," "tends to correlate," or "arguably mitigates."', id: 'Alih-alih menegaskan satu intervensi "membuktikan" keberhasilan universal, akademisi berpengalaman menerapkan hedging—bahasa terukur seperti "tampak mengindikasikan", "cenderung berkorelasi", atau "boleh dikatakan memitigasi".' },
        { en: 'Viewed superficially, hedging might seem hesitant; understood properly, however, it demonstrates intellectual precision.', id: 'Dipandang sekilas, hedging mungkin tampak ragu-ragu; namun bila dipahami tepat, ia menunjukkan ketelitian intelektual.' },
        { en: 'It is imperative that an author distinguish between corroborated evidence and tentative interpretation.', id: 'Sangatlah mutlak seorang penulis membedakan antara bukti yang terkonfirmasi dan interpretasi sementara.' },
        { en: 'Grounded in empirical humility, hedged prose invites constructive peer dialogue rather than triggering instant skepticism.', id: 'Berakar pada kerendahan hati empiris, prosa dengan hedging mengundang dialog sejawat yang membangun alih-alih memicu skeptisisme seketika.' },
      ],
      glossary: {
        manuscripts: { ipa: '/ˈmænjəskrɪpts/', pos: 'noun', id: 'naskah tulisan / makalah' },
        hedging: { ipa: '/ˈhedʒɪŋ/', pos: 'noun', id: 'bahasa hati-hati/terukur dalam tulisan akademik' },
        superficially: { ipa: '/ˌsuːpərˈfɪʃəli/', pos: 'adverb', id: 'secara dangkal / di permukaan saja' },
        empirical: { ipa: '/ɪmˈpɪrɪkəl/', pos: 'adjective', id: 'berdasarkan bukti pengamatan nyata' },
      },
      comprehension: [
        {
          id: 'q-r-c12-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Mengapa akademisi berpengalaman memakai hedging dalam makalah ilmiah?',
          options: [
            'Karena mereka tidak yakin dengan datanya sama sekali',
            'Untuk membedakan bukti kuat dari interpretasi sementara secara presisi dan mengundang diskusi objektif',
            'Agar tulisan menjadi lebih panjang',
            'Karena jurnal melarang pemakaian kata kerja aktif',
          ],
          answer: 'Untuk membedakan bukti kuat dari interpretasi sementara secara presisi dan mengundang diskusi objektif',
          explanationId: 'Teks menekankan hedging menunjukkan "intellectual precision" dan membedakan "corroborated evidence" dari "tentative interpretation".',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c12-1',
        promptId: 'Gunakan Perfect Participle & hedging dalam pemaparan analitis',
        targetEn: 'Having examined the data, we can tentatively conclude that daily audio exposure tends to accelerate comprehension.',
        ipaHint: '/ˈhævɪŋ ɪɡˈzæmɪnd ðə ˈdeɪtə wiː kæn ˈtentətɪvli kənˈkluːd ðæt ˈdeɪli ˈɔːdioʊ ɪkˈspoʊʒər tendz tuː ækˈseləreɪt ˌkɑːmprɪˈhenʃən/',
        pronunciationTipId: 'Perhatikan tekanan "ac-CE-lerate" dan "com-pre-HEN-sion".',
      },
    ],
    writing: {
      title: 'Abstrak Mini Analitis (C1 Academic Register)',
      scenarioId: 'Tulis abstrak analitis 100+ kata mengenai efektivitas pembelajaran daring mandiri. Gunakan minimal 1 Perfect Participle (Having + V3...), 1 Past Participle opener (Designed/Grounded...), 1 Subjunctive (It is imperative that + S + V1), dan bahasa hedging.',
      targetWordsMin: 95,
      checklistId: [
        'Memakai "Having + V3, Subject + ..." tanpa dangling modifier',
        'Memakai Subjunctive formal (that + S + V1 murni / be)',
        'Menghindari klaim absolut dengan hedging (tends to, arguably, appears to)',
      ],
      modelAnswerEn:
        "Having evaluated multiple self-directed English programs, educators increasingly recognize that structure is arguably more decisive than raw motivation. Grounded in CEFR progression and open lexical corpora, modular web platforms appear to mitigate the attrition commonly observed in unstructured study. However, it is imperative that a curriculum pair receptive reading with deliberate spoken output. While further longitudinal research is needed to corroborate these tentative observations, blended self-study tools tend to foster sustainable independence.",
      keyPhrases: ['Having evaluated...', 'Grounded in...', 'It is imperative that ... V1', 'arguably / appears to / tend to'],
    },
    quiz: [
      {
        id: 'qz-c12-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih bentuk Subjunctive formal yang benar: "It is essential that every applicant ____ the form before noon."',
        options: ['submits', 'submit', 'submitted', 'is submitting'],
        answer: 'submit',
        explanationId: 'Subjunctive formal selalu memakai Verb 1 murni (bare infinitive) tanpa -s untuk semua subjek: "that every applicant submit".',
      },
      {
        id: 'qz-c12-2',
        type: 'error-spot',
        skill: 'grammar',
        prompt: 'Kalimat mana yang BEBAS dari kesalahan dangling participle?',
        options: [
          'Running late for the train, my umbrella fell onto the platform.',
          'Having finished the exam, relief washed over the room.',
          'Having completed the audit, the engineer submitted her report.',
          'Built in 1920, visitors admire the grand hall.',
        ],
        answer: 'Having completed the audit, the engineer submitted her report.',
        explanationId: 'Pelaku "Having completed" adalah "the engineer" (cocok dengan subjek klausa utama).',
      },
    ],
  },

  // ===================== C1: UNIT 5.3 =====================
  {
    id: 'c1-u3',
    code: 'C1 · 03',
    level: 'C1',
    titleEn: 'Natural Collocations, Idioms & Executive Negotiation',
    titleId: 'Kolokasi Alami, Idiom & Negosiasi Eksekutif',
    estimatedMinutes: 55,
    canDoGoals: [
      {
        id: 'c1-u3-c1',
        en: 'I can replace literal Indonesian-to-English translations with native collocations.',
        idText: 'Saya bisa mengganti terjemahan literal Indonesia dengan kolokasi alami penutur asli.',
      },
      {
        id: 'c1-u3-c2',
        en: 'I can disagree diplomatically and negotiate trade-offs in high-stakes meetings.',
        idText: 'Saya bisa menyatakan ketidaksetujuan secara diplomatis dan menegosiasikan solusi dalam rapat penting.',
      },
    ],
    grammar: [
      {
        title: 'Kolokasi Penutur Asli (Kunci Menghilangkan "Bahasa Inggris Terjemahan")',
        formula: 'Hafalkan PASANGAN KATA (Verb + Noun / Adv + Adj), bukan kata tunggal!',
        explanationId:
          'Banyak pelajar B2 benar secara grammar tetapi tetap terdengar "kaku" karena menerjemahkan kolokasi Indonesia mentah-mentah (misal: "do a mistake", "heavy traffic" benar tapi "big rain" salah → "heavy rain"). Di C1, ketepatan kolokasi adalah pembeda utamanya.',
        examples: [
          { en: 'make a decision / take responsibility / draw a conclusion / pose a risk', id: 'mengambil keputusan / bertanggung jawab / menarik kesimpulan / menimbulkan risiko' },
          { en: 'bitterly disappointed / deeply concerned / staunchly opposed / fully aware', id: 'sangat kecewa / sangat prihatin / menentang keras / sepenuhnya sadar' },
          { en: 'Diplomatic pushback: "I see where you’re coming from; that said, we need to weigh the long-term cost."', id: 'Saya mengerti sudut pandang Anda; meski begitu, kita perlu menimbang biaya jangka panjangnya.' },
        ],
        table: {
          headers: ['Terjemahan Literal (Hindari)', 'Kolokasi Penutur Asli (C1)'],
          rows: [
            ['do a mistake / make research', 'make a mistake / conduct research'],
            ['strong rain / big traffic', 'heavy rain / heavy traffic'],
            ['open the light / close the laptop', 'turn on the light / shut down (or close) the laptop'],
            ['I don\'t agree with you (terlalu tajam)', 'I see your point, though I\'d lean toward...'],
          ],
        },
      },
    ],
    vocab: [
      { id: 'v-c13-1', word: 'trade-off', ipa: '/ˈtreɪd ɔːf/', pos: 'noun', meaningId: 'kompromi / timbal balik untung-rugi', exampleEn: 'Every architectural choice involves a trade-off between speed and flexibility.', exampleId: 'Setiap pilihan arsitektur melibatkan kompromi antara kecepatan dan fleksibilitas.', level: 'C1', unitId: 'c1-u3', ngslBand: 'Oxford 5000' },
      { id: 'v-c13-2', word: 'consensus', ipa: '/kənˈsensəs/', pos: 'noun', meaningId: 'kesepakatan bersama', exampleEn: 'After two hours, the panel reached a broad consensus.', exampleId: 'Setelah dua jam, panel mencapai kesepakatan bersama yang luas.', level: 'C1', unitId: 'c1-u3', ngslBand: 'Oxford 5000' },
      { id: 'v-c13-3', word: 'feasible', ipa: '/ˈfiːzəbəl/', pos: 'adjective', meaningId: 'layak / mungkin dijalankan secara praktis', exampleEn: 'Launching by Friday is ambitious, though still technically feasible.', exampleId: 'Meluncur Jumat nanti ambisius, walau secara teknis masih layak dilakukan.', level: 'C1', unitId: 'c1-u3', ngslBand: 'Oxford 5000' },
      { id: 'v-c13-4', word: 'draw the line', ipa: '/drɔː ðə laɪn/', pos: 'idiom', meaningId: 'menetapkan batas toleransi', exampleEn: 'We welcome scope updates, but we have to draw the line at unreviewed changes.', exampleId: 'Kami terbuka pada pembaruan ruang lingkup, tetapi harus memberi batas pada perubahan tanpa tinjauan.', level: 'C1', unitId: 'c1-u3', ngslBand: 'C1 Idiom' },
      { id: 'v-c13-5', word: 'ballpark figure', ipa: '/ˈbɔːlpɑːrk ˈfɪɡjər/', pos: 'idiom', meaningId: 'angka perkiraan kasar', exampleEn: 'Could you give us a ballpark figure for the hosting budget?', exampleId: 'Bisakah Anda memberi perkiraan kasar untuk anggaran hosting?', level: 'C1', unitId: 'c1-u3', ngslBand: 'C1 Idiom' },
    ],
    reading: {
      id: 'read-c1-u3',
      title: 'Negotiating Scope Without Burning Bridges',
      genre: 'Transkrip Rapat Eksekutif (C1)',
      estimatedMinutes: 4,
      contextId: 'Amati bagaimana dua pemimpin produk menolak usulan secara diplomatis sambil menjaga kolaborasi tetap positif.',
      sentences: [
        { speaker: 'Liam', en: 'Thanks for walking us through the roadmap. The client wants three extra modules included before the October launch.', id: 'Terima kasih telah memaparkan peta jalannya. Klien ingin tiga modul tambahan dimasukkan sebelum peluncuran Oktober.' },
        { speaker: 'Sari', en: 'I completely see where they’re coming from—those features would certainly add polish.', id: 'Saya sepenuhnya paham sudut pandang mereka—fitur-fitur itu tentu akan mempercantik produk.' },
        { speaker: 'Sari', en: 'That said, squeezing them into a four-week sprint poses a serious risk to stability.', id: 'Meski demikian, memaksakannya ke dalam sprint empat minggu menimbulkan risiko serius terhadap stabilitas.' },
        { speaker: 'Liam', en: 'Fair point. Would it be feasible to ship one core module now and phase the other two into November?', id: 'Poin yang adil. Apakah layak merilis satu modul inti sekarang dan menjadwalkan dua sisanya secara bertahap di November?' },
        { speaker: 'Sari', en: 'That strikes a much healthier balance. If we lock requirements by Wednesday, we can deliver without compromising quality.', id: 'Itu mencapai keseimbangan yang jauh lebih sehat. Jika kita mengunci kebutuhan sebelum Rabu, kita bisa merilis tanpa mengorbankan kualitas.' },
      ],
      glossary: {
        squeezing: { ipa: '/ˈskwiːzɪŋ/', pos: 'verb', id: 'memaksakan masuk dalam ruang/waktu sempit' },
        phase: { ipa: '/feɪz/', pos: 'verb', id: 'menjalankan secara bertahap' },
        compromising: { ipa: '/ˈkɑːmprəmaɪzɪŋ/', pos: 'verb', id: 'mengorbankan standar/kualitas' },
      },
      comprehension: [
        {
          id: 'q-r-c13-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Bagaimana Sari menolak penambahan 3 modul sekaligus tanpa terdengar kasar?',
          options: [
            'Dia langsung berkata "No, that is impossible."',
            'Dia mengakui sudut pandang klien dulu ("I see where they\'re coming from"), lalu memaparkan risiko ("That said, ... poses a serious risk")',
            'Dia menyalahkan Liam',
            'Dia langsung mengakhiri rapat',
          ],
          answer: 'Dia mengakui sudut pandang klien dulu ("I see where they\'re coming from"), lalu memaparkan risiko ("That said, ... poses a serious risk")',
          explanationId: 'Pola diplomasi C1: Validasi → "That said," → Risiko objektif → Usulan kompromi.',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c13-1',
        promptId: 'Sampaikan ketidaksetujuan diplomatis + solusi alternatif',
        targetEn: "I see where you're coming from; that said, phasing the release strikes a much healthier balance.",
        ipaHint: '/aɪ siː wer jʊr ˈkʌmɪŋ frʌm ðæt sed ˈfeɪzɪŋ ðə rɪˈliːs straɪks ə mʌtʃ ˈhelθiər ˈbæləns/',
        pronunciationTipId: 'Nada lembut dan hangat di awal membuat penolakan diterima secara profesional.',
      },
    ],
    writing: {
      title: 'Email Negosiasi Ruang Lingkup & Tenggat (C1)',
      scenarioId: 'Tulis email diplomatis (100+ kata) menanggapi permintaan klien yang meminta fitur tambahan mendadak. Validasi ide mereka, jelaskan trade-off/risiko dengan kolokasi alami (pose a risk, strike a balance, reach a consensus), dan usulkan jadwal bertahap.',
      targetWordsMin: 95,
      checklistId: [
        'Memakai frasa validasi diplomatis (I see where you\'re coming from / That said...)',
        'Memakai minimal 3 kolokasi alami C1 (pose a risk, strike a balance, feasible, trade-off)',
        'Bebas terjemahan literal kaku',
      ],
      modelAnswerEn:
        "Dear Clara,\n\nThank you for sharing the additional feature requests. I completely see where your team is coming from—integrating live analytics would certainly elevate the user experience. That said, incorporating all three modules before next Friday poses a significant risk to reliability and testing coverage. To strike a healthier balance, would it be feasible to prioritize the primary dashboard for this release and phase the remaining two enhancements into early next month? This trade-off lets us hit the launch milestone without compromising quality. I look forward to reaching a consensus during tomorrow's sync.\n\nWarm regards,\nRifqy",
      keyPhrases: ['I see where ... coming from', 'That said,', 'poses a ... risk', 'strike a balance', 'without compromising quality'],
    },
    quiz: [
      {
        id: 'qz-c13-1',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Pilih kolokasi kata kerja yang PALING ALAMI: "Before finalizing the curriculum, our team will ____ extensive research."',
        options: ['make', 'conduct', 'build', 'create'],
        answer: 'conduct',
        explanationId: 'Kolokasi baku dan alami adalah "conduct research" atau "carry out research" (bukan "make research").',
      },
      {
        id: 'qz-c13-2',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Lengkapi kolokasi alami: "This phased schedule ____ a sensible balance between speed and accuracy."',
        options: ['hits', 'strikes', 'beats', 'draws'],
        answer: 'strikes',
        explanationId: 'Idiom/kolokasi baku: "strike a balance" = mencapai keseimbangan yang pas.',
      },
    ],
  },

  // ===================== C2: UNIT 6.1 =====================
  {
    id: 'c2-u1',
    code: 'C2 · 01',
    level: 'C2',
    titleEn: 'Pragmatics, Understatement, Irony & Register Shifting',
    titleId: 'Pragmatik Budaya, Understatement, Ironi & Pergeseran Register',
    estimatedMinutes: 65,
    canDoGoals: [
      {
        id: 'c2-u1-c1',
        en: 'I can decode implied subtext, British understatement, and polite indirect criticism.',
        idText: 'Saya bisa membaca makna tersirat (subtext), British understatement, dan kritik halus tak langsung.',
      },
      {
        id: 'c2-u1-c2',
        en: 'I can shift fluidly across intimate, colloquial, neutral, formal, and literary registers.',
        idText: 'Saya bisa berpindah mulus antar register bahasa dari kasual hingga sastra dan diplomatis.',
      },
    ],
    grammar: [
      {
        title: 'Membaca Subtext & Pragmatik Tingkat Penutur Asli (C2)',
        formula: 'Apa yang diucapkan (Literal) ≠ Apa yang dimaksud (Pragmatic Subtext)',
        explanationId:
          'Pada level C2, tantangan utama bukan lagi arti kata di kamus, melainkan pragmatik: mengapa penutur Inggris berkata "That is a rather brave proposal" ketika maksud sebenarnya adalah "Ide itu sangat berisiko/gila!", atau "I hear what you say" yang kerap berarti "Saya tidak setuju dan tidak ingin berdebat lagi".',
        examples: [
          { en: '"With the greatest respect..." → Subtext: "I strongly disagree with your premise."', id: 'Penanda kritik keras yang dibungkus kesopanan maksimal.' },
          { en: '"It’s not entirely without merit." (Litotes / Understatement) → Subtext: "It’s actually fairly good, though flawed."', id: 'Gaya penyangkalan ganda khas C2 untuk pujian terukur.' },
          { en: 'Register Shift: "It broke" (casual) → "It malfunctioned" (formal) → "The apparatus suffered a catastrophic failure" (technical/report).', id: 'Mengendalikan bobot kata sesuai audiens tanpa salah tempat.' },
        ],
      },
    ],
    vocab: [
      { id: 'v-c21-1', word: 'understatement', ipa: '/ˌʌndərˈsteɪtmənt/', pos: 'noun', meaningId: 'pernyataan yang sengaja diperkecil maknanya', exampleEn: 'Calling a six-hour outage a "minor hiccup" is quite an understatement.', exampleId: 'Menyebut gangguan enam jam sebagai "kendala kecil" sungguh pernyataan yang terlalu meremehkan.', level: 'C2', unitId: 'c2-u1', ngslBand: 'C2 Mastery' },
      { id: 'v-c21-2', word: 'subtext', ipa: '/ˈsʌbtekst/', pos: 'noun', meaningId: 'makna tersirat di balik ucapan', exampleEn: 'True fluency involves catching the unspoken subtext in a room.', exampleId: 'Kefasihan sejati mencakup kemampuan menangkap makna tersirat dalam sebuah ruangan.', level: 'C2', unitId: 'c2-u1', ngslBand: 'C2 Mastery' },
      { id: 'v-c21-3', word: 'equivocal', ipa: '/ɪˈkwɪvəkəl/', pos: 'adjective', meaningId: 'ambigu / bermakna ganda / mengelak', exampleEn: 'The spokesperson offered an equivocal response to the budget question.', exampleId: 'Juru bicara itu memberikan jawaban mengelak atas pertanyaan anggaran.', level: 'C2', unitId: 'c2-u1', ngslBand: 'C2 Mastery' },
      { id: 'v-c21-4', word: 'tacit', ipa: '/ˈtæsɪt/', pos: 'adjective', meaningId: 'tersirat tanpa diucapkan secara eksplisit', exampleEn: 'There was a tacit understanding that no one would mention the delay.', exampleId: 'Ada kesepahaman tersirat bahwa tak seorang pun akan menyinggung keterlambatan itu.', level: 'C2', unitId: 'c2-u1', ngslBand: 'C2 Mastery' },
      { id: 'v-c21-5', word: 'acerbic', ipa: '/əˈsɜːrbɪk/', pos: 'adjective', meaningId: 'tajam & getir (gaya kritik/humor)', exampleEn: 'The columnist is famous for her acerbic wit.', exampleId: 'Kolumnis itu terkenal dengan humor kritisnya yang tajam.', level: 'C2', unitId: 'c2-u1', ngslBand: 'C2 Mastery' },
    ],
    reading: {
      id: 'read-c2-u1',
      title: 'Reading Between the Diplomatic Lines',
      genre: 'Esai Sosiolinguistik (C2)',
      estimatedMinutes: 6,
      contextId: 'Amati bagaimana budaya komunikasi tidak langsung menyandi kritik dan persetujuan dalam frasa halus.',
      sentences: [
        { en: 'Anyone who has worked closely with British or senior diplomatic teams quickly discovers that literal decoding can be perilously misleading.', id: 'Siapa pun yang pernah bekerja erat dengan tim Inggris atau diplomat senior segera menyadari bahwa penerjemahan literal bisa sangat menyesatkan.' },
        { en: 'When an executive murmurs, "That is certainly an original interpretation of the data," an uninitiated listener may beam with pride.', id: 'Ketika seorang eksekutif bergumam, "Itu sungguh penafsiran data yang orisinal," pendengar yang belum terbiasa bisa tersenyum bangga.' },
        { en: 'Yet in high-context boardrooms, the tacit subtext is unmistakable: the figures do not support the claim.', id: 'Namun di ruang rapat berbudaya konteks tinggi, makna tersiratnya tak terbantahkan: angka-angka tersebut tidak mendukung klaim itu.' },
        { en: 'This penchant for understatement is not dishonesty; rather, it operates as a social shock absorber that allows fierce disagreement without public humiliation.', id: 'Kecenderungan pada understatement ini bukanlah ketidakjujuran; melainkan berfungsi sebagai peredam kejut sosial yang memungkinkan perbedaan tajam tanpa mempermalukan di depan umum.' },
        { en: 'Equally vital at the C2 threshold is register control—knowing when razor-sharp brevity outperforms ornate prose, and when a playful idiom would undercut formal credibility.', id: 'Yang tak kalah penting di ambang C2 adalah kendali register—tahu kapan keringkasan tajam mengungguli prosa berbunga-bunga, dan kapan idiom santai justru merusak kredibilitas formal.' },
      ],
      glossary: {
        perilously: { ipa: '/ˈperələsli/', pos: 'adverb', id: 'dengan sangat berbahaya/berisiko' },
        uninitiated: { ipa: '/ˌʌnɪˈnɪʃieɪtɪd/', pos: 'adjective', id: 'belum berpengalaman / awam' },
        penchant: { ipa: '/ˈpentʃənt/', pos: 'noun', id: 'kecenderungan kuat / kegemaran' },
        ornate: { ipa: '/ɔːrˈneɪt/', pos: 'adjective', id: 'penuh hiasan / berbunga-bunga' },
      },
      comprehension: [
        {
          id: 'q-r-c21-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Menurut penulis, apa fungsi sosial utama dari British understatement di ruang rapat?',
          options: [
            'Menyembunyikan fakta agar orang lain tertipu',
            'Sebagai peredam kejut sosial agar ketidaksetujuan tajam tetap tersampaikan tanpa mempermalukan seseorang di depan umum',
            'Memamerkan kosakata langka',
            'Memperpanjang durasi rapat',
          ],
          answer: 'Sebagai peredam kejut sosial agar ketidaksetujuan tajam tetap tersampaikan tanpa mempermalukan seseorang di depan umum',
          explanationId: '"operates as a social shock absorber that allows fierce disagreement without public humiliation."',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c21-1',
        promptId: 'Latih pelafalan prosa C2 dengan intonasi terukur dan tenang',
        targetEn: 'Calling a three-month delay a minor scheduling adjustment is, to put it mildly, an understatement.',
        ipaHint: '/ˈkɔːlɪŋ ə θriː mʌnθ dɪˈleɪ ə ˈmaɪnər ˈskedʒuːlɪŋ əˈdʒʌstmənt ɪz tuː pʊt ɪt ˈmaɪldli æn ˌʌndərˈsteɪtmənt/',
        pronunciationTipId: 'Beri jeda kering (deadpan) tepat sebelum dan sesudah "to put it mildly" untuk efek retoris C2.',
      },
    ],
    writing: {
      title: 'Latihan Pergeseran Register (Satu Pesan, Dua Audiens)',
      scenarioId: 'Tulis dua paragraf pendek (total 110+ kata) menyampaikan pesan yang SAMA (proyek harus menunda rilis karena bug kritis): Paragraf 1 sangat santai ke teman dekat; Paragraf 2 sangat formal & diplomatis kepada dewan direksi memakai understatement/hedging.',
      targetWordsMin: 105,
      checklistId: [
        'Kontras register terlihat jelas (idiom/kontraksi vs. diksi diplomatis/formal)',
        'Memakai minimal 1 bentuk understatement atau litotes',
        'Kejelasan pesan tetap utuh di kedua versi',
      ],
      modelAnswerEn:
        "Casual version: Hey Sam, quick heads-up—we've hit a pretty nasty snag in the billing code, so there's no way we can push live tomorrow without blowing up users' invoices. We're pulling an all-nighter to patch it and aiming for Thursday instead.\n\nBoardroom version: Dear Board Members, during final pre-release verification, our engineering team identified a non-trivial anomaly in the billing module. Proceeding with tomorrow's scheduled rollout would represent an imprudent risk to client trust. Accordingly, we recommend a prudent forty-eight-hour deferral to ensure an impeccable launch on Thursday.",
      keyPhrases: ['non-trivial anomaly', 'imprudent risk', 'to put it mildly', 'tacit / understatement'],
    },
    quiz: [
      {
        id: 'qz-c21-1',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Dalam budaya rapat Inggris formal, seorang direktur berkata: "With the greatest respect, that forecast is somewhat optimistic." Apa makna pragmatisnya?',
        options: [
          'Ia sangat memuji keakuratan proyeksi Anda',
          'Ia tidak setuju kuat dan menilai proyeksi tersebut tidak realistis',
          'Ia ingin Anda menaikkan targetnya lebih tinggi lagi',
          'Ia belum sempat membaca dokumennya',
        ],
        answer: 'Ia tidak setuju kuat dan menilai proyeksi tersebut tidak realistis',
        explanationId: '"With the greatest respect" + "somewhat optimistic" adalah understatement diplomatis untuk ketidaksetujuan kuat.',
      },
      {
        id: 'qz-c21-2',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Kata sifat mana yang berarti "tersirat / dipahami bersama tanpa diucapkan secara terbuka"?',
        options: ['acerbic', 'tacit', 'ornate', 'equivocal'],
        answer: 'tacit',
        explanationId: '"Tacit" (misal: tacit agreement / tacit knowledge) berarti tersirat tanpa diucapkan eksplisit.',
      },
    ],
  },

  // ===================== C2: UNIT 6.2 =====================
  {
    id: 'c2-u2',
    code: 'C2 · 02',
    level: 'C2',
    titleEn: 'Critical Synthesis, Literary Conditionals & Rhetorical Precision',
    titleId: 'Sintesis Kritis, Kondisional Sastra & Presisi Retorika',
    estimatedMinutes: 65,
    canDoGoals: [
      {
        id: 'c2-u2-c1',
        en: 'I can use inverted conditionals without "if" (Were it not for..., Had we known..., Should you require...).',
        idText: 'Saya bisa memakai kondisional inversi tanpa "if" (Were it not for..., Had we known..., Should you...).',
      },
      {
        id: 'c2-u2-c2',
        en: 'I can critically synthesize competing arguments and identify hidden assumptions in C2 texts.',
        idText: 'Saya bisa menyintesis dua argumen yang berseberangan dan membedah asumsi tersembunyi dalam teks C2.',
      },
    ],
    grammar: [
      {
        title: 'Inverted Conditionals (Menghapus "If" untuk Gaya C2/CPE)',
        formula: 'Should + S + V1 ... | Were + S + to V1 ... | Had + S + V3 ...',
        explanationId:
          'Dalam korespondensi formal, hukum, akademik, dan sastra tingkat C2, kata "if" sering dihapus dan diganti dengan inversi Should / Were / Had di awal kalimat. Bentuk "Were it not for + Noun" (= Seandainya bukan karena...) adalah salah satu konstruksi paling elegan dalam bahasa Inggris.',
        examples: [
          { en: 'Should you require further clarification, do not hesitate to reach out.', id: 'Apabila Anda memerlukan klarifikasi lebih lanjut, jangan ragu menghubungi kami.' },
          { en: 'Were it not for open-access corpora, independent learners would face far steeper barriers.', id: 'Seandainya bukan karena korpus akses terbuka, pelajar mandiri akan menghadapi hambatan jauh lebih terjal.' },
          { en: 'Had the committee scrutinized the methodology earlier, the flaw would have surfaced immediately.', id: 'Seandainya komite menelaah metodologinya lebih awal, celah itu pasti langsung terlihat.' },
        ],
      },
    ],
    vocab: [
      { id: 'v-c22-1', word: 'scrutinize', ipa: '/ˈskruːtənaɪz/', pos: 'verb', meaningId: 'menelaah dengan sangat teliti & kritis', exampleEn: 'C2 readers scrutinize premises rather than accepting headlines at face value.', exampleId: 'Pembaca C2 menelaah premis dengan kritis alih-alih menelan tajuk berita mentah-mentah.', level: 'C2', unitId: 'c2-u2', ngslBand: 'C2 Mastery' },
      { id: 'v-c22-2', word: 'dichotomy', ipa: '/daɪˈkɑːtəmi/', pos: 'noun', meaningId: 'pembelahan tajam menjadi dua kutub berlawanan', exampleEn: 'The dichotomy between formal study and natural immersion is largely false.', exampleId: 'Dikotomi antara belajar formal dan imersi alami sebagian besar keliru.', level: 'C2', unitId: 'c2-u2', ngslBand: 'C2 Mastery' },
      { id: 'v-c22-3', word: 'conflate', ipa: '/kənˈfleɪt/', pos: 'verb', meaningId: 'mencampuradukkan dua konsep berbeda', exampleEn: 'Critics often conflate fluency with a native-like accent.', exampleId: 'Banyak orang kerap mencampuradukkan kefasihan dengan aksen seperti penutur asli.', level: 'C2', unitId: 'c2-u2', ngslBand: 'C2 Mastery' },
      { id: 'v-c22-4', word: 'be that as it may', ipa: '/biː ðæt æz ɪt meɪ/', pos: 'expression', meaningId: 'meskipun demikian / apa pun keadaannya', exampleEn: 'The timeline is tight; be that as it may, our standards remain non-negotiable.', exampleId: 'Linimasanya ketat; meski demikian, standar kami tetap tidak bisa ditawar.', level: 'C2', unitId: 'c2-u2', ngslBand: 'C2 Mastery' },
    ],
    reading: {
      id: 'read-c2-u2',
      title: 'The False Dichotomy of Fluency and Accent',
      genre: 'Esai Kritis (C2 / CPE Level)',
      estimatedMinutes: 6,
      contextId: 'Bedah argumen penulis tentang perbedaan kefasihan (intelligibility & precision) melawan mitos aksen penutur asli.',
      sentences: [
        { en: 'Public discourse surrounding English mastery frequently conflates two distinct phenomena: communicative precision and phonetic mimicry of a prestige accent.', id: 'Wacana publik seputar penguasaan bahasa Inggris sering mencampuradukkan dua fenomena berbeda: presisi komunikasi dan peniruan fonetik aksen prestise tertentu.' },
        { en: 'Were one to survey global diplomatic forums or leading scientific conferences, one would find that the vast majority of English spoken there is exchanged between non-native speakers.', id: 'Seandainya seseorang menyurvei forum diplomatik global atau konferensi ilmiah terkemuka, ia akan mendapati bahwa sebagian besar bahasa Inggris di sana berlangsung antar penutur non-asli.' },
        { en: 'What truly impedes comprehension is rarely an Indonesian, Japanese, or French cadence; rather, it is misplaced word stress, collapsed vowel distinctions, and vague syntactic organization.', id: 'Yang sungguh menghambat pemahaman jarang sekali berupa irama aksen Indonesia, Jepang, atau Prancis; melainkan tekanan suku kata yang keliru, hilangnya pembeda vokal, dan susunan kalimat yang kabur.' },
        { en: 'Had traditional classrooms prioritized intelligible rhythm and lexical collocation over anxious accent erasure, generations of learners would have spoken with far greater poise.', id: 'Seandainya ruang kelas tradisional memprioritaskan ritme yang jelas dan kolokasi kosakata dibanding penghapusan aksen yang penuh kecemasan, banyak generasi pelajar pasti berbicara dengan jauh lebih tenang dan berwibawa.' },
        { en: 'Be that as it may, refining one’s phonology remains worthwhile—not to disguise one’s identity, but to ensure effortless clarity for every listener.', id: 'Meski demikian, memoles fonologi tetap sangat bernilai—bukan untuk menyamarkan jati diri, melainkan memastikan kejernihan tanpa usaha bagi setiap pendengar.' },
      ],
      glossary: {
        mimicry: { ipa: '/ˈmɪmɪkri/', pos: 'noun', id: 'peniruan' },
        impedes: { ipa: '/ɪmˈpiːdz/', pos: 'verb', id: 'menghambat / merintangi' },
        cadence: { ipa: '/ˈkeɪdəns/', pos: 'noun', id: 'irama / alunan suara' },
        poise: { ipa: '/pɔɪz/', pos: 'noun', id: 'ketenangan berwibawa' },
      },
      comprehension: [
        {
          id: 'q-r-c22-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Menurut penulis, apa penyebab SEBENARNYA gangguan pemahaman dalam bahasa Inggris internasional?',
          options: [
            'Memiliki aksen asal negara sendiri (Indonesia/Jepang/Prancis)',
            'Tekanan suku kata yang salah, hilangnya pembeda bunyi vokal, dan struktur kalimat yang kabur',
            'Berbicara terlalu pelan',
            'Tidak tinggal di Inggris atau Amerika',
          ],
          answer: 'Tekanan suku kata yang salah, hilangnya pembeda bunyi vokal, dan struktur kalimat yang kabur',
          explanationId: 'Kalimat ke-3 menjelaskan secara eksplisit: "misplaced word stress, collapsed vowel distinctions, and vague syntactic organization."',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c22-1',
        promptId: 'Ucapkan kondisional inversi C2 secara alami dan mantap',
        targetEn: 'Were it not for disciplined listening, even vast grammar knowledge would fail in real conversation.',
        ipaHint: '/wɜːr ɪt nɑːt fɔːr ˈdɪsəplɪnd ˈlɪsənɪŋ ˈiːvən væst ˈɡræmər ˈnɑːlɪdʒ wʊd feɪl ɪn rɪəl ˌkɑːnvərˈseɪʃən/',
        pronunciationTipId: 'Sambungkan "Were it" → /wɜːrɪt/ tanpa berhenti patah.',
      },
    ],
    writing: {
      title: 'Sintesis Kritis C2 (130+ Kata)',
      scenarioId: 'Tulis esai sintesis 130+ kata mengenai mitos belajar bahasa (misalnya: bakat bawaan vs. sistem terstruktur, atau aksen vs. kejelasan). Wajib gunakan minimal 1 Inverted Conditional (Were it not for... / Had... / Should...) dan kosakata C2 (dichotomy, conflate, scrutinize).',
      targetWordsMin: 120,
      checklistId: [
        'Memakai Inverted Conditional tanpa "if"',
        'Menghindari dikotomi sempit dengan sintesis berimbang',
        'Memakai diksi presisi C2 secara alami (tidak dipaksakan)',
      ],
      modelAnswerEn:
        "Debates over language mastery often rest on a false dichotomy between structured syllabus study and organic immersion. Commentators frequently conflate memorizing isolated textbook charts with structured learning, dismissing curricula altogether. Yet had learners been thrown into native media from day one without foundational phonics or high-frequency vocabulary, most would have abandoned the journey out of sheer frustration. Conversely, were it not for authentic reading and spontaneous speech, textbook knowledge would remain inert. When we scrutinize the habits of successful polyglots, a clear synthesis emerges: structured frameworks provide the scaffolding, while daily immersion supplies the lifeblood.",
      keyPhrases: ['false dichotomy', 'conflate ... with ...', 'Had ...', 'Were it not for...', 'Be that as it may,'],
    },
    quiz: [
      {
        id: 'qz-c22-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih bentuk Inverted Conditional yang tepat: "____ for her timely intervention, the agreement would have collapsed."',
        options: ['Was it not', 'Were it not', 'If were it not', 'Had it not'],
        answer: 'Were it not',
        explanationId: 'Frasa baku: "Were it not for + Noun" (= If it were not for...) atau untuk masa lalu "Had it not been for + Noun".',
      },
      {
        id: 'qz-c22-2',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Kata kerja apa yang berarti "mencampuradukkan dua hal berbeda seolah-olah sama"?',
        options: ['scrutinize', 'conflate', 'corroborate', 'mitigate'],
        answer: 'conflate',
        explanationId: '"Conflate A with B" = mencampuradukkan konsep A dengan konsep B.',
      },
    ],
  },

  // ===================== C2: UNIT 6.3 =====================
  {
    id: 'c2-u3',
    code: 'C2 · 03',
    level: 'C2',
    titleEn: 'C2 Mastery Capstone: Autonomous Production & Lifelong Fluency',
    titleId: 'Puncak Penguasaan C2: Produksi Otonom & Kefasihan Seumur Hidup',
    estimatedMinutes: 70,
    canDoGoals: [
      {
        id: 'c2-u3-c1',
        en: 'I can produce nuanced, publication-ready essays and spontaneous speeches across unfamiliar domains.',
        idText: 'Saya bisa menghasilkan esai bernuansa siap terbit dan pidato spontan di berbagai bidang kompleks.',
      },
      {
        id: 'c2-u3-c2',
        en: 'I can sustain lifelong English fluency independently through real media, writing, and active reflection.',
        idText: 'Saya bisa mempertahankan dan terus mengasah kefasihan bahasa Inggris seumur hidup secara mandiri.',
      },
    ],
    grammar: [
      {
        title: 'Kohesi Wacana Panjang & Kendali Gaya (From Correctness to Craft)',
        formula: 'Referensi anaphoric presisi + variasi panjang kalimat + paralelisme retoris',
        explanationId:
          'Di puncak C2, tata bahasa bukan lagi aturan yang membatasi, melainkan alat pahat gaya. Penulis C2 memvariasikan kalimat panjang analitis diikuti kalimat pendek menohok untuk penekanan, menjaga paralelisme struktur yang bersih, dan merujuk balik gagasan secara anggun ("This shift...", "Such resilience...").',
        examples: [
          { en: 'Parallelism: Fluency is forged not by sporadic bursts of enthusiasm, but by quiet daily discipline, honest feedback, and fearless output.', id: 'Kefasihan ditempa bukan oleh ledakan semangat sesaat, melainkan oleh disiplin harian yang tenang, umpan balik jujur, dan keberanian memproduksi bahasa.' },
          { en: 'Pacing: After years of translating silently in one’s head, an unexpected morning arrives when English ceases to be a puzzle and becomes a lens. That moment changes everything.', id: 'Setelah bertahun-tahun menerjemahkan diam-diam di kepala, tiba suatu pagi tak terduga saat bahasa Inggris berhenti menjadi teka-teki dan berubah menjadi lensa. Momen itu mengubah segalanya.' },
        ],
      },
    ],
    vocab: [
      { id: 'v-c23-1', word: 'autonomous', ipa: '/ɔːˈtɑːnəməs/', pos: 'adjective', meaningId: 'mandiri / otonom sepenuhnya', exampleEn: 'The ultimate goal of any curriculum is to produce an autonomous thinker.', exampleId: 'Tujuan akhir setiap kurikulum adalah melahirkan pemikir yang mandiri sepenuhnya.', level: 'C2', unitId: 'c2-u3', ngslBand: 'C2 Mastery' },
      { id: 'v-c23-2', word: 'ubiquitous', ipa: '/juːˈbɪkwɪtəs/', pos: 'adjective', meaningId: 'hadir di mana-mana', exampleEn: 'English has become the ubiquitous lingua franca of engineering and science.', exampleId: 'Bahasa Inggris telah menjadi bahasa penghubung di mana-mana dalam teknik dan sains.', level: 'C2', unitId: 'c2-u3', ngslBand: 'C2 Mastery' },
      { id: 'v-c23-3', word: 'watershed', ipa: '/ˈwɔːtərʃed/', pos: 'noun', meaningId: 'titik balik bersejarah', exampleEn: 'Completing her first unassisted novel marked a watershed in her learning.', exampleId: 'Menuntaskan novel pertamanya tanpa kamus menandai titik balik dalam belajarnya.', level: 'C2', unitId: 'c2-u3', ngslBand: 'C2 Mastery' },
      { id: 'v-c23-4', word: 'eloquence', ipa: '/ˈeləkwəns/', pos: 'noun', meaningId: 'kefasihan berbicara/menulis yang memukau', exampleEn: 'True eloquence lies in saying the exact thing needed—no more, no less.', exampleId: 'Kefasihan sejati terletak pada mengatakan tepat apa yang diperlukan—tidak lebih, tidak kurang.', level: 'C2', unitId: 'c2-u3', ngslBand: 'C2 Mastery' },
    ],
    reading: {
      id: 'read-c2-u3',
      title: 'When a Second Language Becomes a Second Home',
      genre: 'Esai Reflektif Penutup (C2)',
      estimatedMinutes: 5,
      contextId: 'Bacaan penutup kurikulum VerbaPath — amati paralelisme, ritme kalimat, dan perpaduan presisi serta kehangatan.',
      sentences: [
        { en: 'Every serious language learner eventually reaches a quiet watershed where English stops feeling like an exam subject and begins functioning as a living tool.', id: 'Setiap pelajar bahasa yang sungguh-sungguh pada akhirnya mencapai titik balik tenang ketika bahasa Inggris berhenti terasa seperti mata pelajaran ujian dan mulai berfungsi sebagai alat hidup.' },
        { en: 'At that stage, you no longer ask, "What tense should I pick?"—instead, you ask, "Which phrasing carries the exact shade of meaning my listener needs?"', id: 'Pada tahap itu, Anda tidak lagi bertanya, "Tense apa yang harus saya pilih?"—melainkan, "Susunan kata mana yang membawa nuansa makna persis seperti yang dibutuhkan pendengar?"' },
        { en: 'Reaching C2 is neither a magical gift nor an overnight sprint; it is the cumulative dividend of thousands of small encounters with authentic voices, thoughtful texts, and brave mistakes.', id: 'Mencapai C2 bukanlah bakat ajaib maupun lari cepat semalam; ia adalah hasil akumulatif dari ribuan perjumpaan kecil dengan suara autentik, teks bernas, dan kesalahan yang berani.' },
        { en: 'From here onward, your curriculum is the world itself: research papers, long-form journalism, international collaborations, and the ideas you choose to write into existence.', id: 'Mulai dari sini ke depan, kurikulum Anda adalah dunia itu sendiri: makalah riset, jurnalisme mendalam, kolaborasi internasional, dan gagasan yang Anda pilih untuk dituliskan menjadi nyata.' },
      ],
      glossary: {
        cumulative: { ipa: '/ˈkjuːmjəleɪtɪv/', pos: 'adjective', id: 'akumulatif / terkumpul bertahap' },
        dividend: { ipa: '/ˈdɪvɪdend/', pos: 'noun', id: 'hasil/imbalan investasi jangka panjang' },
        onward: { ipa: '/ˈɑːnwərd/', pos: 'adverb', id: 'ke depan / seterusnya' },
      },
      comprehension: [
        {
          id: 'q-r-c23-1',
          type: 'mcq',
          skill: 'reading',
          prompt: 'Apa pergeseran pola pikir yang menandai seorang pembelajar telah mencapai ambang C2 menurut teks?',
          options: [
            'Berhenti membaca buku sepenuhnya',
            'Bergeser dari sekadar memilih aturan tense menuju memilih nuansa makna yang paling tepat bagi pendengar',
            'Menghafal seluruh kamus Inggris',
            'Tidak pernah lagi membuat kesalahan',
          ],
          answer: 'Bergeser dari sekadar memilih aturan tense menuju memilih nuansa makna yang paling tepat bagi pendengar',
          explanationId: 'Kalimat ke-2 menyatakan pergeseran dari "What tense should I pick?" ke "Which phrasing carries the exact shade of meaning my listener needs?"',
        },
      ],
    },
    speaking: [
      {
        id: 'sp-c23-1',
        promptId: 'Ucapkan pernyataan penutup dengan paralelisme & jeda retoris',
        targetEn: 'True eloquence lies not in sounding complicated, but in making complex truths unmistakably clear.',
        ipaHint: '/truː ˈeləkwəns laɪz nɑːt ɪn ˈsaʊndɪŋ ˈkɑːmplɪkeɪtɪd bʌt ɪn ˈmeɪkɪŋ ˈkɑːmpleks truːθs ˌʌnmɪˈsteɪkəbli klɪr/',
        pronunciationTipId: 'Kontraskan "complicated" (sedikit turun) dan "unmistakably clear" (mantap & jernih).',
      },
    ],
    writing: {
      title: 'Esai Capstone C2: Peta Kefasihan & Kontribusi Global Saya',
      scenarioId: 'Tulis esai capstone 150+ kata tentang bagaimana penguasaan bahasa Inggris akan mengubah cara Anda belajar, berkarya, dan berkolaborasi secara global. Terapkan seluruh perangkat C1–C2: variasi panjang kalimat, paralelisme, kolokasi alami, dan satu inversi atau cleft sentence.',
      targetWordsMin: 140,
      checklistId: [
        'Minimal 140 kata dengan variasi kalimat panjang dan pendek',
        'Memakai paralelisme retoris yang bersih',
        'Bebas jebakan terjemahan Indonesia (dicek otomatis di panel analisis)',
        'Siap mengikuti Ujian Sertifikasi C2 di Pusat Ujian!',
      ],
      modelAnswerEn:
        "Mastering English has never been merely about collecting a certificate; rather, it is about expanding the horizon of what one can build, question, and contribute. Not only does genuine fluency grant direct access to primary research and global engineering standards, but it also enables Indonesian builders to share original innovations on an equal footing with peers worldwide. Through disciplined daily reading, active spaced recall, and fearless spoken output, a second language gradually transforms from an obstacle into a lens. Were it not for structured self-study, such autonomy might feel out of reach. Today, however, the blueprint is clear—and the rest belongs to daily craft.",
      keyPhrases: ['Not only does...', 'on an equal footing', 'Were it not for...', 'rather, it is about...'],
    },
    quiz: [
      {
        id: 'qz-c23-1',
        type: 'mcq',
        skill: 'grammar',
        prompt: 'Pilih kalimat dengan struktur paralelisme C2 yang PALING SEMPURNA:',
        options: [
          'Fluency requires reading daily, to listen actively, and you must speak bravely.',
          'Fluency requires daily reading, active listening, and fearless speaking.',
          'Fluency requires that you read, active listening, and to speak.',
          'Fluency requires read daily, listen actively, and speaking.',
        ],
        answer: 'Fluency requires daily reading, active listening, and fearless speaking.',
        explanationId: 'Ketiga elemen sejajar dalam pola [Adjective + Gerund]: daily reading, active listening, fearless speaking.',
      },
      {
        id: 'qz-c23-2',
        type: 'mcq',
        skill: 'vocabulary',
        prompt: 'Apa arti idiom/kata "watershed" dalam "a watershed moment in her learning"?',
        options: [
          'Bencana banjir',
          'Titik balik krusial yang mengubah arah perkembangan secara permanen',
          'Periode kebosanan sementara',
          'Latihan pengulangan awal',
        ],
        answer: 'Titik balik krusial yang mengubah arah perkembangan secara permanen',
        explanationId: '"Watershed" secara kiasan berarti titik balik besar yang memisahkan fase lama dan fase baru.',
      },
    ],
  },
];
