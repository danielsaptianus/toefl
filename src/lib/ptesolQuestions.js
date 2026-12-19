/**
 * PTESOL (Proficiency Test of English to Speakers of Other Languages — UPI) Question Bank
 * 3 Official Sections — 45 Campus & Academic Questions (easily extensible)
 * - Section 1: Listening Comprehension (15 questions • 15 min • Max 1x audio play, no transcript toggle)
 * - Section 2: Structure & Written Expression (15 questions • 15 min • Part A & Part B)
 * - Section 3: Reading Comprehension (15 questions • 25 min • 2 Academic Passages)
 */

export const PTESOL_DATA = {
  id: 'ptesol',
  label: 'PTESOL UPI',
  badge: 'PTESOL UPI (Audio 1x)',
  meta: {
    title: 'Simulasi PTESOL® UPI (Balai Bahasa)',
    totalQuestions: 45,
    totalDurationMinutes: 55,
    scoreRange: '310 – 677'
  },

  sections: [
    {
      id: 'listening',
      number: 1,
      title: 'Listening Comprehension',
      shortTitle: 'Listening',
      durationSeconds: 15 * 60,
      badge: 'Section 1',
      scaledRange: '31 – 68',
      maxPlays: 1,
      unlimitedReplay: false,
      allowTranscriptToggle: false,
      directions: {
        headline: 'Section 1: Listening Comprehension (PTESOL UPI)',
        subtitle: 'Durasi: 15 Menit • 15 Soal • Audio Maksimal 1x Putar (Tanpa Transkrip)',
        intro: 'Bagian ini mensimulasikan ujian Listening PTESOL UPI yang sesungguhnya. Setiap rekaman percakapan kampus dan kuliah akademik hanya dapat diputar SATU KALI (1x) tanpa bantuan transkrip selama ujian berlangsung.',
        parts: [
          {
            name: 'Part A — Short Dialogues (Soal 1–7)',
            desc: 'Tujuh percakapan singkat di lingkungan kampus (bimbingan skripsi, pendaftaran tes, seminar, perpustakaan) diikuti satu pertanyaan pemahaman makna.'
          },
          {
            name: 'Part B — Longer Conversation (Soal 8–11)',
            desc: 'Percakapan panjang antara mahasiswa tingkat akhir dan koordinator Pusat Bahasa terkait syarat kelulusan PTESOL dan jadwal lokakarya.'
          },
          {
            name: 'Part C — Academic Lecture (Soal 12–15)',
            desc: 'Cuplikan kuliah Psikologi Pendidikan mengenai teknik belajar berbasis spaced repetition dan retrieval practice di perguruan tinggi.'
          }
        ],
        tip: 'Fokus penuh sebelum menekan tombol Putar! Sesuai standar tes PTESOL asli, setiap rekaman hanya dapat diputar 1 kali dan transkrip baru dapat ditinjau pada halaman Pembahasan setelah tes selesai.'
      },
      audioTracks: {
        'P-PA-1': {
          title: 'Short Dialogue 1 (PTESOL)',
          subtitle: 'Part A • Language Center Registration',
          maxPlays: 1,
          lines: [
            { speaker: 'Man', text: 'Have you registered for next Thursday’s PTESOL session at the Language Center?' },
            { speaker: 'Woman', text: 'I tried signing up this morning, but all the morning seats were already taken, so I had to pick the afternoon slot.' },
            { speaker: 'Narrator', text: 'What does the woman mean?' }
          ]
        },
        'P-PA-2': {
          title: 'Short Dialogue 2 (PTESOL)',
          subtitle: 'Part A • Thesis Advising',
          maxPlays: 1,
          lines: [
            { speaker: 'Woman', text: 'Professor Hadi asked me to revise the literature review before our Friday consultation.' },
            { speaker: 'Man', text: 'Well, at least you don’t have to redo your survey data—that part took you weeks!' },
            { speaker: 'Narrator', text: 'What does the man imply?' }
          ]
        },
        'P-PA-3': {
          title: 'Short Dialogue 3 (PTESOL)',
          subtitle: 'Part A • Seminar Room Change',
          maxPlays: 1,
          lines: [
            { speaker: 'Man', text: 'Wait, why is the auditorium locked? Isn’t the curriculum design seminar supposed to start in ten minutes?' },
            { speaker: 'Woman', text: 'The faculty office sent an announcement an hour ago—because of projector repairs, it was relocated to room three-oh-four.' },
            { speaker: 'Narrator', text: 'Why is the seminar being held in a different room?' }
          ]
        },
        'P-PA-4': {
          title: 'Short Dialogue 4 (PTESOL)',
          subtitle: 'Part A • Campus Library Database',
          maxPlays: 1,
          lines: [
            { speaker: 'Woman', text: 'I keep getting a paywall whenever I try to download articles from this international education journal at home.' },
            { speaker: 'Man', text: 'You need to log in through the university library proxy first; otherwise the site won’t recognize your campus subscription.' },
            { speaker: 'Narrator', text: 'What does the man suggest the woman do?' }
          ]
        },
        'P-PA-5': {
          title: 'Short Dialogue 5 (PTESOL)',
          subtitle: 'Part A • Microteaching Practice',
          maxPlays: 1,
          lines: [
            { speaker: 'Man', text: 'How did your microteaching demonstration go this morning? You looked pretty nervous beforehand.' },
            { speaker: 'Woman', text: 'Once I got past the first two minutes, everything clicked—even the supervising lecturer complimented my classroom interaction.' },
            { speaker: 'Narrator', text: 'How does the woman feel about her demonstration?' }
          ]
        },
        'P-PA-6': {
          title: 'Short Dialogue 6 (PTESOL)',
          subtitle: 'Part A • Scholarship Interview',
          maxPlays: 1,
          lines: [
            { speaker: 'Woman', text: 'Do you know whether the exchange scholarship committee requires a printed transcript or just a digital copy?' },
            { speaker: 'Man', text: 'For the initial screening, a scanned PDF is fine, though shortlisted applicants must bring the stamped original to the interview.' },
            { speaker: 'Narrator', text: 'When must applicants submit the stamped original transcript?' }
          ]
        },
        'P-PA-7': {
          title: 'Short Dialogue 7 (PTESOL)',
          subtitle: 'Part A • Research Proposal Deadline',
          maxPlays: 1,
          lines: [
            { speaker: 'Man', text: 'Are you coming to the student union concert tonight after class?' },
            { speaker: 'Woman', text: 'I’d love to, really, but my research grant proposal is due at noon tomorrow and I haven’t finished the budget table yet.' },
            { speaker: 'Narrator', text: 'What will the woman probably do tonight?' }
          ]
        },
        'P-PB-1': {
          title: 'Longer Conversation (Questions 8–11)',
          subtitle: 'Part B • Language Center Consultation',
          maxPlays: 1,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a conversation between a final-year student and a Language Center coordinator.' },
            { speaker: 'Man', text: 'Good afternoon, Ma’am. I’m preparing for my thesis defense next month, and I wanted to check the validity of my PTESOL score.' },
            { speaker: 'Woman', text: 'Sure, let me help you with that. When did you take your last official test here?' },
            { speaker: 'Man', text: 'Back in October two years ago. I scored five hundred ten, which meets my department’s graduation threshold, so I’m hoping I don’t need to retake it.' },
            { speaker: 'Woman', text: 'Let’s see—official PTESOL certificates remain valid for two years from the test date. Since your defense is next month, your old certificate will expire just a week before graduation registration closes.' },
            { speaker: 'Man', text: 'Oh no, I didn’t realize it was that close! Is there still an open test schedule before the end of this month?' },
            { speaker: 'Woman', text: 'Yes, we opened an extra testing batch on the twenty-fourth. Even better, if you’d like a quick refresher on Structure and Reading, we run a free two-day preparation clinic next Tuesday and Wednesday.' },
            { speaker: 'Man', text: 'That would be really helpful. How long does it take to receive the official certificate after the test?' },
            { speaker: 'Woman', text: 'Your digital score verification appears in the academic portal within three working days, and you can pick up the printed certificate at our front desk five days after the test.' }
          ]
        },
        'P-PC-1': {
          title: 'Academic Lecture (Questions 12–15)',
          subtitle: 'Part C • Educational Psychology Lecture',
          maxPlays: 1,
          lines: [
            { speaker: 'Narrator', text: 'Listen to part of a lecture in an educational psychology course.' },
            { speaker: 'Professor', text: 'Many university students prepare for final exams through massed practice—more commonly known as cramming—by rereading chapters and highlighting notes for several hours the night before a test. While rereading feels productive because the material starts looking familiar, cognitive research consistently shows that familiarity is a poor indicator of long-term retention.' },
            { speaker: 'Professor', text: 'Two evidence-based strategies produce dramatically stronger academic outcomes: spaced repetition and retrieval practice. Spaced repetition distributes study sessions across days or weeks rather than concentrating them into a single marathon session. Each time a learner returns to a topic just as memory begins to fade, the brain must work harder to reconstruct the concept, strengthening neural pathways.' },
            { speaker: 'Professor', text: 'Retrieval practice, often called the testing effect, involves actively pulling information out of memory—for instance, answering practice questions, summarizing a lecture from memory without looking at notes, or teaching a concept to a peer. Crucially, even when students struggle or make initial mistakes during self-testing, receiving immediate corrective feedback leads to deeper comprehension than passive review.' },
            { speaker: 'Professor', text: 'In fact, controlled classroom experiments at several universities found that students who spent half their study time taking low-stakes practice quizzes outperformed peers who spent the entire time rereading textbooks by nearly twenty-five percent on delayed exams given one month later.' }
          ]
        }
      },
      questions: [
        {
          id: 'PL1',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-1',
          prompt: 'What does the woman mean?',
          options: [
            'She failed to register for the PTESOL session.',
            'She signed up for the afternoon session because the morning one was full.',
            'She prefers taking morning exams at the Language Center.',
            'She will wait until next month to register.'
          ],
          correct: 1,
          explanation: 'Wanita itu menjelaskan seluruh kursi sesi pagi sudah penuh ("all the morning seats were already taken"), sehingga ia memilih jadwal siang ("the afternoon slot").'
        },
        {
          id: 'PL2',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-2',
          prompt: 'What does the man imply?',
          options: [
            'Revising the literature review is less burdensome than redoing the survey.',
            'Professor Hadi wants the woman to repeat her entire survey.',
            'The woman has plenty of time before her consultation.',
            'The literature review is more difficult than collecting data.'
          ],
          correct: 0,
          explanation: 'Ungkapan "at least you don’t have to redo your survey data—that part took you weeks!" mengimplikasikan bahwa revisi kajian pustaka masih jauh lebih ringan daripada mengulang survei yang memakan waktu berminggu-minggu.'
        },
        {
          id: 'PL3',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-3',
          prompt: 'Why is the seminar being held in a different room?',
          options: [
            'Too many participants registered for the auditorium.',
            'The faculty office forgot to unlock the doors.',
            'The projector in the auditorium is being repaired.',
            'The seminar was postponed until next week.'
          ],
          correct: 2,
          explanation: 'Wanita itu menyebutkan pemindahan ke ruang 304 disebabkan oleh perbaikan proyektor ("because of projector repairs").'
        },
        {
          id: 'PL4',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-4',
          prompt: 'What does the man suggest the woman do?',
          options: [
            'Purchase an individual subscription to the journal.',
            'Download the articles only while sitting inside the library.',
            'Access the journal through the university library proxy.',
            'Ask her lecturer to email her the PDF files.'
          ],
          correct: 2,
          explanation: 'Pria itu menyarankan untuk masuk melalui proxy perpustakaan universitas terlebih dahulu ("log in through the university library proxy first") agar langganan kampus dikenali dari rumah.'
        },
        {
          id: 'PL5',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-5',
          prompt: 'How does the woman feel about her demonstration?',
          options: [
            'She is disappointed with her classroom interaction.',
            'She is pleased that it went smoothly after a nervous start.',
            'She wishes she had practiced longer before class.',
            'She is worried about her supervising lecturer’s feedback.'
          ],
          correct: 1,
          explanation: 'Frasa "Once I got past the first two minutes, everything clicked" disertai pujian dari dosen pembimbing menunjukkan ia merasa lega dan puas karena presentasinya berjalan lancar setelah awalnya gugup.'
        },
        {
          id: 'PL6',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-6',
          prompt: 'When must applicants submit the stamped original transcript?',
          options: [
            'Before filling out the online application form.',
            'Together with the initial digital PDF upload.',
            'When they are invited to the interview stage.',
            'After they arrive at the host university.'
          ],
          correct: 2,
          explanation: 'Pria itu menjelaskan seleksi awal cukup menggunakan hasil pindai PDF, sedangkan transkrip asli berstempel dibawa saat wawancara oleh pelamar yang lolos seleksi awal ("shortlisted applicants must bring the stamped original to the interview").'
        },
        {
          id: 'PL7',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'P-PA-7',
          prompt: 'What will the woman probably do tonight?',
          options: [
            'Attend the student union concert with the man.',
            'Stay home to finish her research grant proposal.',
            'Ask for an extension on her budget table.',
            'Meet her classmates after the concert ends.'
          ],
          correct: 1,
          explanation: 'Meski ingin ikut ("I’d love to, really, but..."), proposal hibah risetnya jatuh tempo besok siang dan tabel anggarannya belum selesai, sehingga ia kemungkinan besar akan menyelesaikan proposalnya malam ini.'
        },
        {
          id: 'PL8',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'P-PB-1',
          prompt: 'Why does the student need to retake the PTESOL test?',
          options: [
            'His previous score was below his department’s minimum requirement.',
            'He lost his printed certificate from two years ago.',
            'His current certificate will expire right before graduation registration closes.',
            'His department recently raised the required passing score.'
          ],
          correct: 2,
          explanation: 'Skor 510 sebenarnya sudah memenuhi syarat, namun masa berlaku sertifikat PTESOL adalah 2 tahun sehingga akan kedaluwarsa seminggu sebelum penutupan pendaftaran wisuda.'
        },
        {
          id: 'PL9',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'P-PB-1',
          prompt: 'What additional support does the coordinator offer the student?',
          options: [
            'A free two-day preparation clinic on Structure and Reading.',
            'A temporary extension on his expired certificate.',
            'Private one-on-one tutoring with a senior examiner.',
            'A fifty percent discount on the extra testing batch.'
          ],
          correct: 0,
          explanation: 'Koordinator menawarkan klinik persiapan gratis selama dua hari pada hari Selasa dan Rabu minggu depan ("a free two-day preparation clinic") untuk mengulas Structure dan Reading.'
        },
        {
          id: 'PL10',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'P-PB-1',
          prompt: 'How quickly does the digital score verification appear in the academic portal?',
          options: [
            'Immediately after the test finishes',
            'Within three working days',
            'Within five working days',
            'Exactly two weeks after the test'
          ],
          correct: 1,
          explanation: 'Koordinator menjelaskan verifikasi skor digital muncul di portal akademik dalam tiga hari kerja ("within three working days"), sedangkan sertifikat cetak diambil 5 hari setelah tes.'
        },
        {
          id: 'PL11',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'P-PB-1',
          prompt: 'Where can the student collect his printed certificate?',
          options: [
            'At his faculty administrative office',
            'At the university library service desk',
            'At the Language Center front desk',
            'By postal delivery to his home address'
          ],
          correct: 2,
          explanation: 'Koordinator menyatakan: "you can pick up the printed certificate at our front desk five days after the test."'
        },
        {
          id: 'PL12',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'P-PC-1',
          prompt: 'Why does the professor criticize rereading and highlighting before an exam?',
          options: [
            'They take far more time than taking practice quizzes.',
            'They create a sense of familiarity without guaranteeing long-term memory.',
            'They prevent students from understanding difficult vocabulary.',
            'They only work for mathematics and engineering courses.'
          ],
          correct: 1,
          explanation: 'Profesor menyatakan membaca ulang memberi kesan produktif karena materi terasa familier, padahal penelitian kognitif membuktikan keakraban sesaat bukan indikator retensi jangka panjang ("familiarity is a poor indicator of long-term retention").'
        },
        {
          id: 'PL13',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'P-PC-1',
          prompt: 'How does spaced repetition strengthen learning?',
          options: [
            'By forcing the brain to reconstruct information just as it starts to fade.',
            'By allowing students to memorize entire chapters in one marathon session.',
            'By eliminating the need for corrective feedback during study.',
            'By reducing the total number of topics covered before an exam.'
          ],
          correct: 0,
          explanation: 'Saat pembelajar meninjau kembali materi tepat ketika ingatan mulai memudar, otak bekerja lebih keras merekonstruksi konsep tersebut sehingga memperkuat jalur saraf ("strengthening neural pathways").'
        },
        {
          id: 'PL14',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'P-PC-1',
          prompt: 'Which activity is mentioned as an example of retrieval practice?',
          options: [
            'Highlighting key definitions with different colored pens',
            'Summarizing a lecture from memory without checking notes',
            'Listening to recorded lectures while sleeping',
            'Copying textbook paragraphs word for word'
          ],
          correct: 1,
          explanation: 'Contoh retrieval practice yang disebutkan profesor adalah menjawab soal latihan, meringkas kuliah dari ingatan tanpa melihat catatan ("summarizing a lecture from memory without looking at notes"), atau mengajarkan konsep ke teman.'
        },
        {
          id: 'PL15',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'P-PC-1',
          prompt: 'What did the university classroom experiments reveal after one month?',
          options: [
            'Students who reread textbooks scored higher on delayed exams.',
            'Low-stakes practice quizzes had no effect on long-term scores.',
            'Students using practice quizzes outperformed rereaders by nearly twenty-five percent.',
            'Making initial mistakes on quizzes lowered final exam confidence.'
          ],
          correct: 2,
          explanation: 'Di akhir kuliah, profesor menyebutkan mahasiswa yang menghabiskan separuh waktu belajarnya dengan kuis latihan mengungguli kelompok pembaca ulang hingga hampir 25% pada ujian tunda satu bulan kemudian.'
        }
      ]
    },

    {
      id: 'structure',
      number: 2,
      title: 'Structure & Written Expression',
      shortTitle: 'Structure',
      durationSeconds: 15 * 60,
      badge: 'Section 2',
      scaledRange: '31 – 68',
      directions: {
        headline: 'Section 2: Structure & Written Expression (PTESOL UPI)',
        subtitle: 'Durasi: 15 Menit • 15 Soal (Part A & Part B)',
        intro: 'Bagian ini menguji penguasaan tata bahasa Inggris akademik tingkat universitas, meliputi konstruksi kalimat kompleks (Part A) serta analisis kesalahan gramatikal dalam konteks akademik (Part B).',
        parts: [
          {
            name: 'Part A — Structure / Sentence Completion (Soal 1–7)',
            desc: 'Pilih kata atau frasa yang paling tepat untuk melengkapi bagian rumpang agar membentuk kalimat akademik yang baku.'
          },
          {
            name: 'Part B — Written Expression / Error Identification (Soal 8–15)',
            desc: 'Klik salah satu segmen bergaris bawah (A, B, C, atau D) yang mengandung kesalahan tata bahasa.'
          }
        ],
        tip: 'Perhatikan pola subjunctive, inversi klausa bersyarat/negatif, kesesuaian subjek-kata kerja di balik frasa preposisi, serta bentuk kata yang paralel.'
      },
      questions: [
        {
          id: 'PS1',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The academic senate recommended that every incoming graduate student _______ an orientation seminar on research ethics.',
          options: [
            'attends',
            'attend',
            'attended',
            'attending'
          ],
          correct: 1,
          explanation: 'Kata kerja "recommended that..." memicu pola Subjunctive Mood yang selalu menggunakan bentuk dasar kata kerja (bare infinitive) tanpa -s, yakni "attend".'
        },
        {
          id: 'PS2',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Seldom _______ such rapid shifts in classroom pedagogy as those triggered by digital learning platforms.',
          options: [
            'educators have witnessed',
            'have educators witnessed',
            'witnessed educators',
            'educators witnessing'
          ],
          correct: 1,
          explanation: 'Adverbia negatif/restriktif "Seldom" di awal kalimat mewajibkan inversi (Auxiliary + Subject + Main Verb): "Seldom have educators witnessed...".'
        },
        {
          id: 'PS3',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: '_______ the research team secured additional funding earlier, the coastal biodiversity survey could have covered twice as many sites.',
          options: [
            'If',
            'Were',
            'Had',
            'Should'
          ],
          correct: 2,
          explanation: 'Ini adalah Conditional Type 3 bentuk inversi (tanpa "if"): "If the research team had secured..." → "Had the research team secured..., ... could have covered...".'
        },
        {
          id: 'PS4',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The sociologist _______ longitudinal study on bilingual classrooms won the national research award will deliver the keynote lecture.',
          options: [
            'who',
            'whom',
            'whose',
            'which'
          ],
          correct: 2,
          explanation: 'Dibutuhkan possessive relative pronoun untuk menunjukkan kepemilikan ("longitudinal study" milik "the sociologist"), sehingga jawaban yang tepat adalah "whose".'
        },
        {
          id: 'PS5',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Effective curriculum evaluation depends on _______ clear learning objectives and reliable assessment instruments.',
          options: [
            'either',
            'both',
            'neither',
            'not only'
          ],
          correct: 1,
          explanation: 'Pasangan correlative conjunction yang baku untuk kata hubung "and" adalah "both ... and ..." ("both clear learning objectives and reliable assessment instruments").'
        },
        {
          id: 'PS6',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: '_______ in volcanic highlands of West Java, tea plantations benefit from cool air and mineral-rich soil.',
          options: [
            'Cultivating',
            'Cultivated',
            'To cultivate',
            'They are cultivated'
          ],
          correct: 1,
          explanation: 'Reduced participial clause bermakna pasif: "tea plantations" dibudidayakan ("Which are cultivated in..."), sehingga bentuk yang benar adalah Past Participle "Cultivated".'
        },
        {
          id: 'PS7',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Linguists have long debated _______ early exposure to two languages accelerates executive control in young children.',
          options: [
            'whether',
            'what',
            'that if',
            'because'
          ],
          correct: 0,
          explanation: 'Setelah kata kerja "debated", klausa nominal yang menyatakan ketidakpastian ("apakah") diawali konjungsi "whether".'
        },
        {
          id: 'PS8',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The collection of rare Sundanese manuscripts ' },
            { label: 'A', text: 'stored in' },
            { text: ' the university archive ' },
            { label: 'B', text: 'have attracted' },
            { text: ' ' },
            { label: 'C', text: 'visiting scholars' },
            { text: ' from ' },
            { label: 'D', text: 'across Southeast Asia' },
            { text: '.' }
          ],
          options: [
            '(A) stored in',
            '(B) have attracted',
            '(C) visiting scholars',
            '(D) across Southeast Asia'
          ],
          correct: 1,
          explanation: 'Subjek utama kalimat adalah "The collection" (tunggal), bukan "manuscripts". Maka kata kerja (B) seharusnya berbentuk tunggal "has attracted".'
        },
        {
          id: 'PS9',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { label: 'A', text: 'Despite' },
            { text: ' the heavy rainfall ' },
            { label: 'B', text: 'delayed' },
            { text: ' the outdoor ceremony, ' },
            { label: 'C', text: 'nearly all' },
            { text: ' invited guests ' },
            { label: 'D', text: 'remained seated' },
            { text: ' under the canopy.' }
          ],
          options: [
            '(A) Despite',
            '(B) delayed',
            '(C) nearly all',
            '(D) remained seated'
          ],
          correct: 0,
          explanation: '"Despite" adalah preposisi yang hanya diikuti Noun Phrase/Gerund, bukan klausa lengkap ("the heavy rainfall delayed..."). Seharusnya menggunakan konjungsi "Although" atau "Even though".'
        },
        {
          id: 'PS10',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'A large ' },
            { label: 'A', text: 'amount of' },
            { text: ' undergraduate students ' },
            { label: 'B', text: 'participate in' },
            { text: ' community literacy programs ' },
            { label: 'C', text: 'during' },
            { text: ' their ' },
            { label: 'D', text: 'semester break' },
            { text: '.' }
          ],
          options: [
            '(A) amount of',
            '(B) participate in',
            '(C) during',
            '(D) semester break'
          ],
          correct: 0,
          explanation: '"Undergraduate students" adalah plural countable noun (dapat dihitung). Frasa "amount of" hanya digunakan untuk uncountable noun; seharusnya menggunakan "number of" ("A large number of...").'
        },
        {
          id: 'PS11',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Peer mentoring programs help ' },
            { label: 'A', text: 'first-year' },
            { text: ' students adjust to ' },
            { label: 'B', text: 'academic writing' },
            { text: ', manage their schedules, and ' },
            { label: 'C', text: 'developing' },
            { text: ' stronger ' },
            { label: 'D', text: 'study habits' },
            { text: '.' }
          ],
          options: [
            '(A) first-year',
            '(B) academic writing',
            '(C) developing',
            '(D) study habits'
          ],
          correct: 2,
          explanation: 'Kesalahan Parallel Structure. Deretan kata kerja setelah "help ... students" berbentuk bare infinitive: "adjust", "manage", maka (C) seharusnya "develop", bukan "developing".'
        },
        {
          id: 'PS12',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'International students ' },
            { label: 'A', text: 'who study' },
            { text: ' in Bandung quickly ' },
            { label: 'B', text: 'become used to' },
            { text: ' ' },
            { label: 'C', text: 'commute' },
            { text: ' through ' },
            { label: 'D', text: 'cool mountain breezes' },
            { text: '.' }
          ],
          options: [
            '(A) who study',
            '(B) become used to',
            '(C) commute',
            '(D) cool mountain breezes'
          ],
          correct: 2,
          explanation: 'Pola "be/become/get used to" diikuti oleh Preposisi "to" + Gerund (V-ing) atau Noun. Maka (C) "commute" salah dan seharusnya "commuting".'
        },
        {
          id: 'PS13',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The newly published handbook ' },
            { label: 'A', text: 'consists with' },
            { text: ' six chapters ' },
            { label: 'B', text: 'covering' },
            { text: ' qualitative methods, classroom observation, and ' },
            { label: 'C', text: 'ethical' },
            { text: ' ' },
            { label: 'D', text: 'data reporting' },
            { text: '.' }
          ],
          options: [
            '(A) consists with',
            '(B) covering',
            '(C) ethical',
            '(D) data reporting'
          ],
          correct: 0,
          explanation: 'Kesalahan Preposisi (Collocation). Kata kerja "consist" selalu berpasangan dengan preposisi "of" ("consists of"), bukan "with".'
        },
        {
          id: 'PS14',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Before ' },
            { label: 'A', text: 'submitting' },
            { text: ' the final manuscript, each ' },
            { label: 'B', text: 'contributor' },
            { text: ' must verify the ' },
            { label: 'C', text: 'accurate' },
            { text: ' of every citation ' },
            { label: 'D', text: 'in the reference list' },
            { text: '.' }
          ],
          options: [
            '(A) submitting',
            '(B) contributor',
            '(C) accurate',
            '(D) in the reference list'
          ],
          correct: 2,
          explanation: 'Kesalahan Word Form. Setelah artikel "the" dan sebelum "of", dibutuhkan kata benda (Noun), yakni "accuracy", bukan kata sifat "accurate".'
        },
        {
          id: 'PS15',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Neither the workshop facilitator ' },
            { label: 'A', text: 'or' },
            { text: ' the laboratory coordinator ' },
            { label: 'B', text: 'was notified' },
            { text: ' about the ' },
            { label: 'C', text: 'sudden change' },
            { text: ' in ' },
            { label: 'D', text: 'the exam schedule' },
            { text: '.' }
          ],
          options: [
            '(A) or',
            '(B) was notified',
            '(C) sudden change',
            '(D) the exam schedule'
          ],
          correct: 0,
          explanation: 'Pasangan correlative conjunction untuk "Neither" selalu "nor" ("Neither ... nor ..."), bukan "or".'
        }
      ]
    },

    {
      id: 'reading',
      number: 3,
      title: 'Reading Comprehension',
      shortTitle: 'Reading',
      durationSeconds: 25 * 60,
      badge: 'Section 3',
      scaledRange: '31 – 67',
      directions: {
        headline: 'Section 3: Reading Comprehension (PTESOL UPI)',
        subtitle: 'Durasi: 25 Menit • 15 Soal (2 Teks Akademik)',
        intro: 'Bagian ini menyajikan dua wacana akademik lintas disiplin (Linguistik Pendidikan dan Geologi/Geografi Jawa Barat) dengan format pertanyaan standar PTESOL: ide utama, informasi tersurat, pengecualian, kosakata dalam konteks, rujukan, serta inferensi.',
        parts: [
          {
            name: 'Passage 1 — Applied Linguistics & Education (Soal 1–8)',
            desc: 'Multilingualism and Cognitive Flexibility in Higher Education.'
          },
          {
            name: 'Passage 2 — Earth Science & Regional Geography (Soal 9–15)',
            desc: 'Geothermal Architecture and Volcanic Landscapes of West Java.'
          }
        ],
        tip: 'Manfaatkan tata letak split-screen dan fitur ukuran teks (A-/A/A+) untuk memindai informasi kunci secara cepat dan akurat.'
      },
      passages: {
        'PP1': {
          id: 'PP1',
          category: 'Applied Linguistics',
          title: 'Multilingualism and Cognitive Flexibility in Higher Education',
          paragraphs: [
            {
              num: 1,
              text: 'For much of the twentieth century, many educational theorists viewed growing up with multiple languages as a potential academic obstacle, fearing that juggling distinct vocabularies might confuse young learners. Over the past three decades, however, psycholinguistic and neuroimaging studies have overturned that assumption. Far from causing confusion, routinely navigating two or more linguistic systems trains the brain’s executive control network—the suite of mental processes responsible for selective attention, task switching, and filtering out irrelevant information.'
            },
            {
              num: 2,
              text: 'In multilingual societies such as Indonesia, university students frequently move among a regional mother tongue, a national lingua franca, and an international academic language like English within a single day. Because all active languages remain simultaneously accessible in the mind, speakers must continually suppress one grammatical framework while selecting another. Researchers liken this mental juggling to regular cardiovascular exercise: it strengthens attentional control and enhances the ability to adapt when rules or problem-solving contexts unexpectedly shift.'
            },
            {
              num: 3,
              text: 'Within higher education, these cognitive habits translate into measurable pedagogical advantages. Multilingual learners often demonstrate heightened metalinguistic awareness—an explicit understanding of how language structures convey nuance, argument, and cultural perspective. Rather than memorizing isolated grammar formulas, they tend to recognize underlying discourse patterns when reading dense academic journals or drafting research proposals in an additional language.'
            },
            {
              num: 4,
              text: 'Nevertheless, scholars caution that multilingual competence does not automatically guarantee academic writing fluency. Institutional support remains essential: universities that adopt translanguaging pedagogy—allowing students to brainstorm complex concepts using their full linguistic repertoire before refining final drafts in formal English—consistently report lower writing anxiety and richer analytical depth than programs that enforce strict single-language barriers.'
            }
          ]
        },
        'PP2': {
          id: 'PP2',
          category: 'Earth Science',
          title: 'Geothermal Architecture and Volcanic Landscapes of West Java',
          paragraphs: [
            {
              num: 1,
              text: 'Stretching across the highland interior of West Java is one of the densest volcanic arcs on Earth, shaped by the continuous subduction of the Indo-Australian tectonic plate beneath the Eurasian plate. Peaks such as Tangkuban Parahu, Papandayan, and Guntur are not merely dramatic landforms; they are surface expressions of deep magmatic chambers that heat subterranean water reservoirs to temperatures exceeding two hundred fifty degrees Celsius.'
            },
            {
              num: 2,
              text: 'This geological setting has endowed West Java with two distinct natural assets: extraordinarily fertile agricultural soils and vast geothermal energy potential. Periodic eruptions over millennia deposited mineral-rich volcanic ash across surrounding basins, enabling intensive cultivation of highland tea, vegetables, and coffee. Beneath those same slopes, trapped steam and superheated brine circulate through fractured rock layers, creating natural pressure vessels capable of driving electricity-generating turbines around the clock.'
            },
            {
              num: 3,
              text: 'Unlike solar or wind power, which fluctuate with weather conditions and daylight hours, geothermal plants such as Kamojang and Wayang Windu deliver steady baseload electricity with minimal carbon emissions. Modern binary-cycle and flash-steam stations inject cooled condensed water back into deep aquifers, a closed-loop practice that sustains reservoir pressure and prevents land subsidence over decades of operation.'
            },
            {
              num: 4,
              text: 'Yet harnessing volcanic terrain demands careful environmental and geological stewardship. Developing wells in mountainous catchments requires strict watershed protection to avoid disturbing local spring networks that supply nearby towns and farms. Geologists and civil engineers therefore pair continuous seismic monitoring with community-based land planning so that clean energy expansion complements—rather than competes with—ecological stability in the highlands.'
            }
          ]
        }
      },
      questions: [
        {
          id: 'PR1',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 1,
          prompt: 'What is the main idea of the passage?',
          options: [
            'Multilingualism slows down vocabulary acquisition among university students.',
            'Managing multiple languages builds cognitive and academic strengths, especially with supportive pedagogy.',
            'Neuroimaging studies have failed to confirm any link between language and attention.',
            'Single-language university policies produce the highest writing fluency.'
          ],
          correct: 1,
          explanation: 'Teks membahas bagaimana kemampuan multibahasa melatih kontrol eksekutif (Par. 1–2), meningkatkan kesadaran metalinguistik di perguruan tinggi (Par. 3), serta semakin optimal dengan dukungan pedagogi translanguaging (Par. 4).'
        },
        {
          id: 'PR2',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 1,
          prompt: 'According to paragraph 1, how did twentieth-century theorists initially view multilingualism?',
          options: [
            'As a proven booster of selective attention',
            'As a possible hindrance that might confuse learners',
            'As a skill beneficial only for graduate researchers',
            'As unrelated to brain development'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menyatakan banyak ahli teori pendidikan abad ke-20 memandang tumbuh dengan banyak bahasa sebagai hambatan akademik potensial ("a potential academic obstacle") karena takut membingungkan pembelajar muda.'
        },
        {
          id: 'PR3',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 2,
          prompt: 'Why do researchers compare managing multiple languages to cardiovascular exercise?',
          options: [
            'Both require intense physical movement throughout the day.',
            'Both regularly challenge and strengthen a core system through repeated effort.',
            'Both are practiced primarily by university athletes.',
            'Both reduce the need for formal classroom instruction.'
          ],
          correct: 1,
          explanation: 'Seperti latihan kardiovaskular yang melatih fisik secara rutin, proses terus-menerus memilih dan menekan sistem bahasa lain melatih dan memperkuat kontrol atensi serta kemampuan adaptasi mental.'
        },
        {
          id: 'PR4',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 2,
          prompt: 'The word "suppress" in paragraph 2 is closest in meaning to',
          options: [
            'hold back',
            'translate quickly',
            'permanently erase',
            'publicly display'
          ],
          correct: 0,
          explanation: 'Dalam konteks "suppress one grammatical framework while selecting another", "suppress" berarti menahan sementara ("hold back") agar kerangka bahasa yang tidak dipilih tidak ikut keluar.'
        },
        {
          id: 'PR5',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 3,
          prompt: 'What does "metalinguistic awareness" allow multilingual university students to do?',
          options: [
            'Avoid reading dense international academic journals',
            'Recognize how language structures express argument and nuance',
            'Memorize dictionary lists faster than grammar rules',
            'Eliminate cultural differences in research proposals'
          ],
          correct: 1,
          explanation: 'Paragraf 3 mendefinisikan metalinguistic awareness sebagai pemahaman eksplisit tentang bagaimana struktur bahasa menyampaikan nuansa, argumen, dan perspektif budaya.'
        },
        {
          id: 'PR6',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 3,
          prompt: 'The word "they" in paragraph 3 ("they tend to recognize underlying discourse patterns") refers to',
          options: [
            'isolated grammar formulas',
            'academic journals',
            'multilingual learners',
            'cognitive habits'
          ],
          correct: 2,
          explanation: 'Kalimat sebelumnya berbunyi: "Multilingual learners often demonstrate heightened metalinguistic awareness...", sehingga pronomina "they" merujuk pada "multilingual learners".'
        },
        {
          id: 'PR7',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 4,
          prompt: 'How does translanguaging pedagogy help university students?',
          options: [
            'By forbidding the use of regional or national languages in class',
            'By letting students explore ideas across their languages before polishing formal English drafts',
            'By replacing formal academic writing with spoken presentations',
            'By removing all grammar standards from thesis evaluation'
          ],
          correct: 1,
          explanation: 'Paragraf 4 menjelaskan translanguaging pedagogy memungkinkan mahasiswa menggali konsep kompleks memakai seluruh repertoar bahasa mereka sebelum menyempurnakan draf akhir dalam bahasa Inggris formal, sehingga menurunkan kecemasan menulis.'
        },
        {
          id: 'PR8',
          part: 'Passage 1',
          partLabel: 'Multilingualism',
          passageId: 'PP1',
          refParagraph: 4,
          prompt: 'What can be inferred from paragraph 4?',
          options: [
            'Multilingual students never experience anxiety when writing essays.',
            'Institutional teaching approaches influence how effectively students turn multilingualism into writing skill.',
            'Strict single-language classrooms always achieve deeper analytical writing.',
            'Academic English fluency requires abandoning one’s mother tongue.'
          ],
          correct: 1,
          explanation: 'Paragraf 4 menegaskan kompetensi multibahasa tidak otomatis menjamin kefasihan menulis akademik; dukungan institusional dan metode pengajaran sangat memengaruhi hasilnya.'
        },
        {
          id: 'PR9',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 1,
          prompt: 'What geological process created the volcanic arc of West Java?',
          options: [
            'The erosion of coastal plains by heavy monsoon rains',
            'The subduction of the Indo-Australian plate beneath the Eurasian plate',
            'The rapid cooling of ancient inland lakes',
            'The artificial drilling of deep water reservoirs'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menjelaskan busur vulkanik Jawa Barat dibentuk oleh penunjaman (subduction) terus-menerus lempeng Indo-Australia di bawah lempeng Eurasia.'
        },
        {
          id: 'PR10',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 2,
          prompt: 'Which two natural advantages of West Java’s volcanic setting are highlighted in paragraph 2?',
          options: [
            'Abundant coal reserves and navigable highland rivers',
            'Fertile agricultural soils and substantial geothermal energy potential',
            'Cool desert climates and large wind corridors',
            'Coastal shipping ports and natural gas fields'
          ],
          correct: 1,
          explanation: 'Paragraf 2 menyebutkan secara eksplisit dua aset alam utama: tanah pertanian yang sangat subur ("extraordinarily fertile agricultural soils") dan potensi energi panas bumi yang besar ("vast geothermal energy potential").'
        },
        {
          id: 'PR11',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 3,
          prompt: 'According to paragraph 3, what advantage does geothermal power have over solar and wind energy?',
          options: [
            'It requires no underground drilling or pipelines.',
            'It generates continuous baseload electricity regardless of weather or daylight.',
            'It can be installed directly on residential rooftops.',
            'It produces significantly warmer air in mountainous towns.'
          ],
          correct: 1,
          explanation: 'Berbeda dari tenaga surya dan angin yang berubah-ubah mengikuti cuaca dan siang/malam, pembangkit panas bumi memasok listrik beban dasar yang stabil ("steady baseload electricity") sepanjang waktu.'
        },
        {
          id: 'PR12',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 3,
          prompt: 'Why do modern geothermal stations reinject cooled condensed water back underground?',
          options: [
            'To dilute volcanic ash on nearby farms',
            'To maintain reservoir pressure and prevent land subsidence',
            'To lower the surface temperature of mountain peaks',
            'To increase the salt concentration of local drinking springs'
          ],
          correct: 1,
          explanation: 'Paragraf 3 menyatakan praktik siklus tertutup tersebut menjaga tekanan reservoir dan mencegah penurunan muka tanah ("sustains reservoir pressure and prevents land subsidence").'
        },
        {
          id: 'PR13',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 3,
          prompt: 'The word "sustains" in paragraph 3 is closest in meaning to',
          options: [
            'maintains',
            'reduces',
            'replaces',
            'blocks'
          ],
          correct: 0,
          explanation: '"Sustains reservoir pressure" berarti mempertahankan atau menjaga tekanan reservoir ("maintains").'
        },
        {
          id: 'PR14',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 4,
          prompt: 'Which of the following is NOT mentioned in paragraph 4 as part of responsible geothermal development?',
          options: [
            'Strict protection of mountain watersheds',
            'Continuous seismic monitoring by geologists',
            'Community-based land planning',
            'Relocating all highland agricultural farms to coastal cities'
          ],
          correct: 3,
          explanation: 'Opsi A, B, dan C disebutkan langsung di Paragraf 4. Relokasi seluruh lahan pertanian dataran tinggi ke kota pesisir (D) tidak pernah disebutkan.'
        },
        {
          id: 'PR15',
          part: 'Passage 2',
          partLabel: 'West Java Geothermal',
          passageId: 'PP2',
          refParagraph: 4,
          prompt: 'What is the author’s overall tone regarding geothermal development in West Java?',
          options: [
            'Strongly opposed due to unavoidable ecological damage',
            'Balanced and supportive, emphasizing careful environmental management',
            'Skeptical that volcanic heat can generate usable electricity',
            'Indifferent toward local communities in the highlands'
          ],
          correct: 1,
          explanation: 'Penulis mengapresiasi keunggulan energi panas bumi yang bersih dan stabil (Par. 2–3), sekaligus menekankan pentingnya pengelolaan daerah tangkapan air, pemantauan seismik, dan perencanaan berbasis masyarakat (Par. 4) — nada yang seimbang dan konstruktif.'
        }
      ]
    }
  ]
};
