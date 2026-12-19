/**
 * Practice PTESOL (UPI) Question Bank — Mode Latihan Persiapan PTESOL
 * 3 Official Sections — 30 Accessible Campus & Academic Questions (easily extensible)
 * - Section 1: Listening Comprehension (10 questions • 10 min • Unlimited Audio Replay + Optional Transcript)
 * - Section 2: Structure & Written Expression (10 questions • 10 min • Core PTESOL Grammar)
 * - Section 3: Reading Comprehension (10 questions • 15 min • 2 Short Campus/Regional Passages)
 */

export const PTESOL_PRACTICE_DATA = {
  id: 'ptesol_practice',
  label: 'Practice PTESOL',
  badge: 'Practice PTESOL (Audio ∞)',
  meta: {
    title: 'Practice PTESOL® UPI (Mode Latihan)',
    totalQuestions: 30,
    totalDurationMinutes: 35,
    scoreRange: '310 – 677'
  },

  sections: [
    {
      id: 'listening',
      number: 1,
      title: 'Listening Comprehension',
      shortTitle: 'Listening',
      durationSeconds: 10 * 60,
      badge: 'Section 1',
      scaledRange: '31 – 68',
      unlimitedReplay: true,
      allowTranscriptToggle: true,
      directions: {
        headline: 'Section 1: Listening Comprehension (Practice PTESOL)',
        subtitle: 'Durasi: 10 Menit • 10 Soal • Audio Dapat Diulang Tanpa Batas (∞)',
        intro: 'Mode latihan persiapan PTESOL UPI ini dirancang agar Anda terbiasa dengan pola soal percakapan kampus dan instruksi akademik. Audio dapat diputar ulang tanpa batas (∞) dan dilengkapi tombol opsional "Lihat Transkrip" jika membutuhkan bantuan.',
        parts: [
          {
            name: 'Part A — Short Dialogues (Soal 1–5)',
            desc: 'Lima percakapan kampus sehari-hari dengan tempo dan kosakata yang lebih ramah untuk latihan persiapan PTESOL.'
          },
          {
            name: 'Part B — Longer Conversation (Soal 6–8)',
            desc: 'Percakapan dua mahasiswa yang mempersiapkan latihan PTESOL pertama mereka di ruang belajar kampus.'
          },
          {
            name: 'Part C — Short Orientation Talk (Soal 9–10)',
            desc: 'Pengarahan singkat instruktur Balai Bahasa tentang strategi menghadapi ujian PTESOL.'
          }
        ],
        tip: 'Berbeda dari simulasi asli PTESOL (audio 1x), di Mode Practice PTESOL Anda bebas memutar ulang audio berkali-kali dan mengatur kecepatan (0.85x / 1.0x / 1.15x) untuk melatih telinga.'
      },
      audioTracks: {
        'PP-PA-1': {
          title: 'Short Dialogue 1 (Practice PTESOL)',
          subtitle: 'Part A • Language Lab Hours',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'Is the multimedia language lab open on Saturday mornings?' },
            { speaker: 'Woman', text: 'Yes, it opens at nine and closes at one in the afternoon for self-study practice.' },
            { speaker: 'Narrator', text: 'When is the language lab open on Saturday?' }
          ]
        },
        'PP-PA-2': {
          title: 'Short Dialogue 2 (Practice PTESOL)',
          subtitle: 'Part A • Printing Thesis Draft',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Woman', text: 'The copy shop across from the main gate is already closed. Where can I print my assignment?' },
            { speaker: 'Man', text: 'There is a self-service printer on the second floor of the student center that stays open until nine.' },
            { speaker: 'Narrator', text: 'What does the man suggest the woman do?' }
          ]
        },
        'PP-PA-3': {
          title: 'Short Dialogue 3 (Practice PTESOL)',
          subtitle: 'Part A • Campus Shuttle Bus',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'Did we just miss the green campus shuttle to the sports hall?' },
            { speaker: 'Woman', text: 'Don’t worry—another shuttle arrives every fifteen minutes during class hours.' },
            { speaker: 'Narrator', text: 'What does the woman mean?' }
          ]
        },
        'PP-PA-4': {
          title: 'Short Dialogue 4 (Practice PTESOL)',
          subtitle: 'Part A • Borrowing Notes',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Woman', text: 'Thanks for lending me your grammar summary notes! I’ll return them right after tomorrow’s quiz.' },
            { speaker: 'Man', text: 'Take your time—I already made a digital scan on my tablet, so you can keep them until Friday.' },
            { speaker: 'Narrator', text: 'Why does the man say the woman can keep the notes until Friday?' }
          ]
        },
        'PP-PA-5': {
          title: 'Short Dialogue 5 (Practice PTESOL)',
          subtitle: 'Part A • English Club Workshop',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'Do we have to pay a registration fee to join this weekend’s English speaking club?' },
            { speaker: 'Woman', text: 'Not at all. It is completely free for all active students—you just need to fill out the online attendance form.' },
            { speaker: 'Narrator', text: 'What must students do to join the English speaking club?' }
          ]
        },
        'PP-PB-1': {
          title: 'Longer Conversation (Questions 6–8)',
          subtitle: 'Part B • Preparing for PTESOL',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a conversation between two students talking about their PTESOL preparation.' },
            { speaker: 'Woman', text: 'Hey Raka, you’ve been practicing English every afternoon this week. Are you taking the PTESOL soon?' },
            { speaker: 'Man', text: 'Yes, Nabila. I booked my official test for next month so I can meet the graduation requirement early.' },
            { speaker: 'Woman', text: 'Smart move! Which section do you find the most challenging so far?' },
            { speaker: 'Man', text: 'Definitely the Listening section. In the real test, the audio only plays once, so if I lose focus for a second, I miss the key detail.' },
            { speaker: 'Woman', text: 'I had the exact same problem last semester! What really helped me was practicing with short campus dialogues first and listening at slower speed before switching to normal speed.' },
            { speaker: 'Man', text: 'That makes a lot of sense. What about Reading? Did you finish all the questions on time?' },
            { speaker: 'Woman', text: 'Yes, because I stopped trying to translate every single word. Reading the first sentence of each paragraph first helps you locate answers much faster.' },
            { speaker: 'Man', text: 'Thanks for the tip! Let’s try a practice set together at the library tomorrow afternoon.' }
          ]
        },
        'PP-PC-1': {
          title: 'Short Orientation Talk (Questions 9–10)',
          subtitle: 'Part C • Language Center Briefing',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a brief orientation talk by a Language Center instructor.' },
            { speaker: 'Professor', text: 'Welcome to our PTESOL preparation session. Remember that the test evaluates three core skills: Listening, Structure and Written Expression, and Reading Comprehension.' },
            { speaker: 'Professor', text: 'One very important rule to keep in mind is that there is no penalty for wrong answers. If you are unsure about a difficult question, mark it for review and make your best educated guess before time runs out rather than leaving it blank.' },
            { speaker: 'Professor', text: 'Finally, arrive at the testing room at least twenty minutes early with your student ID card so you can check your seat and audio headset calmly before the timer begins.' }
          ]
        }
      },
      questions: [
        {
          id: 'PPL1',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'PP-PA-1',
          prompt: 'When is the language lab open on Saturday?',
          options: [
            'From eight in the morning until noon',
            'From nine in the morning until one in the afternoon',
            'From one in the afternoon until five',
            'It is closed on Saturdays.'
          ],
          correct: 1,
          explanation: 'Wanita itu menjelaskan laboratorium bahasa buka pukul 9 pagi hingga pukul 1 siang ("opens at nine and closes at one in the afternoon").'
        },
        {
          id: 'PPL2',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'PP-PA-2',
          prompt: 'What does the man suggest the woman do?',
          options: [
            'Wait until the copy shop opens tomorrow morning.',
            'Ask her professor to accept a digital copy.',
            'Use the self-service printer in the student center.',
            'Borrow a printer from a friend in the dormitory.'
          ],
          correct: 2,
          explanation: 'Pria itu memberi tahu bahwa ada printer swalayan di lantai dua student center yang buka sampai pukul 9 malam.'
        },
        {
          id: 'PPL3',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'PP-PA-3',
          prompt: 'What does the woman mean?',
          options: [
            'They will have to walk to the sports hall.',
            'Another campus shuttle will come soon.',
            'The green shuttle does not stop at the sports hall.',
            'Shuttle service has ended for the day.'
          ],
          correct: 1,
          explanation: 'Wanita itu menenangkan pria tersebut karena shuttle berikutnya tiba setiap 15 menit selama jam kuliah ("arrives every fifteen minutes").'
        },
        {
          id: 'PPL4',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'PP-PA-4',
          prompt: 'Why does the man say the woman can keep the notes until Friday?',
          options: [
            'He does not need to take tomorrow’s quiz.',
            'He already has a scanned digital copy on his tablet.',
            'He bought a brand-new grammar textbook.',
            'He plans to study with another classmate.'
          ],
          correct: 1,
          explanation: 'Pria itu mengatakan ia sudah memindai catatan tersebut secara digital di tabletnya ("already made a digital scan on my tablet").'
        },
        {
          id: 'PPL5',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'PP-PA-5',
          prompt: 'What must students do to join the English speaking club?',
          options: [
            'Pay a small registration fee at the front desk',
            'Pass an entrance interview first',
            'Fill out an online attendance form',
            'Bring a recommendation letter from a lecturer'
          ],
          correct: 2,
          explanation: 'Klub tersebut gratis untuk semua mahasiswa aktif; peserta cukup mengisi formulir kehadiran daring ("fill out the online attendance form").'
        },
        {
          id: 'PPL6',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'PP-PB-1',
          prompt: 'Why did Raka book his official PTESOL test for next month?',
          options: [
            'To fulfill his graduation requirement early',
            'To apply for a part-time job at the library',
            'Because Nabila asked him to take it together',
            'Because his old score expired last week'
          ],
          correct: 0,
          explanation: 'Raka mengatakan ia memesan tes bulan depan agar dapat memenuhi syarat kelulusan lebih awal ("meet the graduation requirement early").'
        },
        {
          id: 'PPL7',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'PP-PB-1',
          prompt: 'Why does Raka find the Listening section challenging?',
          options: [
            'The speakers talk too softly.',
            'The audio is played only once in the real test.',
            'He does not know how to use the headset.',
            'There are too many grammar questions in it.'
          ],
          correct: 1,
          explanation: 'Raka menjelaskan pada tes asli audio hanya diputar sekali ("the audio only plays once"), sehingga jika kehilangan fokus sebentar ia bisa melewatkan detail penting.'
        },
        {
          id: 'PPL8',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'PP-PB-1',
          prompt: 'What Reading strategy helped Nabila finish on time?',
          options: [
            'Translating every word into Indonesian carefully',
            'Reading the questions only after memorizing the passage',
            'Reading the first sentence of each paragraph first to locate answers',
            'Skipping the longest passage until the end'
          ],
          correct: 2,
          explanation: 'Nabila berhenti menerjemahkan kata demi kata dan memilih membaca kalimat pertama tiap paragraf terlebih dahulu agar lebih cepat menemukan jawaban.'
        },
        {
          id: 'PPL9',
          part: 'Part C',
          partLabel: 'Orientation Talk',
          audioTrackId: 'PP-PC-1',
          prompt: 'What should test takers do if they are unsure about a difficult question?',
          options: [
            'Leave the answer blank to avoid losing points.',
            'Mark it for review and make an educated guess before time ends.',
            'Ask the instructor to explain the question.',
            'Skip the entire section immediately.'
          ],
          correct: 1,
          explanation: 'Instruktur menjelaskan tidak ada pengurangan nilai untuk jawaban salah ("no penalty for wrong answers"), sehingga lebih baik menandai soal dan menebak secara terarah daripada membiarkannya kosong.'
        },
        {
          id: 'PPL10',
          part: 'Part C',
          partLabel: 'Orientation Talk',
          audioTrackId: 'PP-PC-1',
          prompt: 'Why should students arrive at least twenty minutes early?',
          options: [
            'To receive free printed study books',
            'To check their seat and audio headset calmly',
            'To complete an extra writing warm-up',
            'To register for a new student ID card'
          ],
          correct: 1,
          explanation: 'Tiba 20 menit lebih awal dengan kartu mahasiswa memungkinkan peserta memeriksa kursi dan headset audio dengan tenang sebelum timer dimulai.'
        }
      ]
    },

    {
      id: 'structure',
      number: 2,
      title: 'Structure & Written Expression',
      shortTitle: 'Structure',
      durationSeconds: 10 * 60,
      badge: 'Section 2',
      scaledRange: '31 – 68',
      directions: {
        headline: 'Section 2: Structure & Written Expression (Practice PTESOL)',
        subtitle: 'Durasi: 10 Menit • 10 Soal (Pola Grammar Inti PTESOL)',
        intro: 'Bagian latihan ini berfokus pada pola tata bahasa yang paling sering muncul di PTESOL: Present Perfect, Passive Voice, Gerund/Infinitive, Correlative Conjunction, dan Uncountable Nouns.',
        parts: [
          {
            name: 'Part A — Sentence Completion (Soal 1–5)',
            desc: 'Pilih kata atau frasa yang paling tepat untuk melengkapi kalimat akademik singkat.'
          },
          {
            name: 'Part B — Error Identification (Soal 6–10)',
            desc: 'Klik satu segmen bergaris bawah (A, B, C, atau D) yang mengandung kesalahan tata bahasa.'
          }
        ],
        tip: 'Gunakan soal latihan ini untuk mengenali jebakan khas PTESOL seperti "because vs because of", "information (tanpa -s)", dan pasangan "between ... and".'
      },
      questions: [
        {
          id: 'PPS1',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Dina _______ English literature at the university since 2024.',
          options: [
            'studies',
            'studied',
            'has studied',
            'is studying'
          ],
          correct: 2,
          explanation: 'Penanda waktu "since 2024" menunjukkan kegiatan yang dimulai di masa lampau dan masih berlangsung hingga sekarang, sehingga membutuhkan Present Perfect Tense ("has studied").'
        },
        {
          id: 'PPS2',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The historic Villa Isola building in Bandung _______ in 1933 by architect Wolff Schoemaker.',
          options: [
            'designed',
            'was designed',
            'is designing',
            'has designed'
          ],
          correct: 1,
          explanation: 'Subjek "The historic Villa Isola building" menerima aksi (pasif) pada waktu lampau spesifik ("in 1933"), sehingga menggunakan Simple Past Passive: "was designed".'
        },
        {
          id: 'PPS3',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The workshop was _______ informative that almost every student stayed for the Q&A session.',
          options: [
            'so',
            'such',
            'very',
            'too'
          ],
          correct: 0,
          explanation: 'Pola sebab-akibat yang diikuti langsung oleh Adjective ("informative") tanpa Noun adalah "so + adjective + that ...". ("such" dipakai jika ada Noun Phrase, misal "such an informative workshop that...").'
        },
        {
          id: 'PPS4',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Many freshmen are very interested _______ joining the campus photography community.',
          options: [
            'on',
            'at',
            'in',
            'with'
          ],
          correct: 2,
          explanation: 'Kolokasi baku untuk kata sifat "interested" selalu diikuti preposisi "in" ("interested in + V-ing/Noun").'
        },
        {
          id: 'PPS5',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Before digital portals existed, students _______ register for courses by filling out paper forms.',
          options: [
            'used to',
            'are used to',
            'using to',
            'use to'
          ],
          correct: 0,
          explanation: 'Untuk kebiasaan di masa lampau yang kini sudah tidak dilakukan lagi, digunakan pola "used to + Verb 1" ("used to register").'
        },
        {
          id: 'PPS6',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The Language Center website ' },
            { label: 'A', text: 'provides' },
            { text: ' ' },
            { label: 'B', text: 'helpful informations' },
            { text: ' about ' },
            { label: 'C', text: 'test schedules' },
            { text: ' and ' },
            { label: 'D', text: 'registration fees' },
            { text: '.' }
          ],
          options: [
            '(A) provides',
            '(B) helpful informations',
            '(C) test schedules',
            '(D) registration fees'
          ],
          correct: 1,
          explanation: 'Kata "information" adalah uncountable noun (tidak dapat dihitung) sehingga tidak pernah memiliki bentuk jamak "-s". Seharusnya "helpful information".'
        },
        {
          id: 'PPS7',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Most students ' },
            { label: 'A', text: 'in our seminar' },
            { text: ' really ' },
            { label: 'B', text: 'enjoy' },
            { text: ' ' },
            { label: 'C', text: 'to discuss' },
            { text: ' ' },
            { label: 'D', text: 'educational technology' },
            { text: ' topics together.' }
          ],
          options: [
            '(A) in our seminar',
            '(B) enjoy',
            '(C) to discuss',
            '(D) educational technology'
          ],
          correct: 2,
          explanation: 'Kata kerja "enjoy" selalu diikuti oleh Gerund (V-ing), bukan To-Infinitive. Maka (C) seharusnya "discussing".'
        },
        {
          id: 'PPS8',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The morning lecture ' },
            { label: 'A', text: 'was moved' },
            { text: ' online ' },
            { label: 'B', text: 'because of' },
            { text: ' the lecturer ' },
            { label: 'C', text: 'had to attend' },
            { text: ' a conference ' },
            { label: 'D', text: 'in Jakarta' },
            { text: '.' }
          ],
          options: [
            '(A) was moved',
            '(B) because of',
            '(C) had to attend',
            '(D) in Jakarta'
          ],
          correct: 1,
          explanation: '"Because of" hanya boleh diikuti Noun Phrase. Karena bagian setelahnya adalah klausa lengkap ("the lecturer had to attend..."), (B) harus menggunakan konjungsi "because".'
        },
        {
          id: 'PPS9',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Students can choose ' },
            { label: 'A', text: 'between' },
            { text: ' taking the morning batch ' },
            { label: 'B', text: 'or' },
            { text: ' joining the afternoon session ' },
            { label: 'C', text: 'at the' },
            { text: ' ' },
            { label: 'D', text: 'Language Center' },
            { text: '.' }
          ],
          options: [
            '(A) between',
            '(B) or',
            '(C) at the',
            '(D) Language Center'
          ],
          correct: 1,
          explanation: 'Pasangan kata hubung yang baku untuk "between" adalah "and" ("between A and B"), bukan "or".'
        },
        {
          id: 'PPS10',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Taking public ' },
            { label: 'A', text: 'transportation' },
            { text: ' is often the ' },
            { label: 'B', text: 'most cheapest' },
            { text: ' way ' },
            { label: 'C', text: 'to travel' },
            { text: ' ' },
            { label: 'D', text: 'across the city' },
            { text: '.' }
          ],
          options: [
            '(A) transportation',
            '(B) most cheapest',
            '(C) to travel',
            '(D) across the city'
          ],
          correct: 1,
          explanation: 'Kesalahan Double Superlative. "cheapest" sudah berbentuk superlative sehingga tidak boleh didahului "most". Seharusnya cukup "the cheapest".'
        }
      ]
    },

    {
      id: 'reading',
      number: 3,
      title: 'Reading Comprehension',
      shortTitle: 'Reading',
      durationSeconds: 15 * 60,
      badge: 'Section 3',
      scaledRange: '31 – 67',
      directions: {
        headline: 'Section 3: Reading Comprehension (Practice PTESOL)',
        subtitle: 'Durasi: 15 Menit • 10 Soal (2 Teks Kampus & Budaya)',
        intro: 'Latihan membaca cepat dan akurat melalui dua teks pendek bernuansa kehidupan kampus modern dan warisan arsitektur Bandung. Setiap soal menyorot paragraf terkait di sebelah kiri.',
        parts: [
          {
            name: 'Passage 1 — Campus Technology (Soal 1–5)',
            desc: 'How Digital Libraries Support Modern University Students.'
          },
          {
            name: 'Passage 2 — Heritage & Architecture (Soal 6–10)',
            desc: 'Bandung’s Historic Architecture and Campus Heritage.'
          }
        ],
        tip: 'Latih teknik skimming (membaca kalimat pertama tiap paragraf) dan scanning (mencari kata kunci angka, nama, atau istilah) sebelum memilih jawaban.'
      },
      passages: {
        'PPP1': {
          id: 'PPP1',
          category: 'Campus Technology',
          title: 'How Digital Libraries Support Modern University Students',
          paragraphs: [
            {
              num: 1,
              text: 'In the past, writing a university research paper meant spending hours searching through rows of printed shelves and waiting days for popular books to be returned. Today, university digital libraries allow students to access thousands of e-books, academic journals, and thesis repositories at any hour using only a laptop or smartphone.'
            },
            {
              num: 2,
              text: 'Beyond convenience, digital libraries offer powerful search tools that save valuable research time. Instead of flipping through hundreds of pages manually, students can filter articles by publication year, author, or specific keywords within seconds. Many platforms also generate automatic citation formats, helping writers organize their references more accurately.'
            },
            {
              num: 3,
              text: 'Despite these digital advantages, physical campus libraries have not lost their importance. Many universities now combine online collections with collaborative study rooms, quiet reading zones, and librarian consultation desks. Together, digital access and welcoming physical spaces create a balanced learning hub for modern students.'
            }
          ]
        },
        'PPP2': {
          id: 'PPP2',
          category: 'Campus Heritage',
          title: 'Bandung’s Historic Architecture and Campus Heritage',
          paragraphs: [
            {
              num: 1,
              text: 'Nestled in a cool highland basin surrounded by mountains, Bandung is famous across Indonesia for its rich collection of early twentieth-century architecture. During the 1920s and 1930s, architects blended European Art Deco lines with local tropical design features such as wide eaves, tall windows, and natural cross-ventilation.'
            },
            {
              num: 2,
              text: 'One of the city’s most celebrated landmarks is Villa Isola, located on the northern hills overlooking the Bandung valley. Completed in 1933, its graceful curved terraces and white facade were designed to harmonize with the surrounding garden landscape. Today, the historic building serves as the iconic rectorate and symbol of Universitas Pendidikan Indonesia.'
            },
            {
              num: 3,
              text: 'Preserving such heritage structures requires thoughtful care. Restoration teams must repair aging concrete and wooden frames while keeping the original silhouette intact. By opening historic campus grounds to students, researchers, and visitors, Bandung ensures that its architectural legacy continues to inspire new generations.'
            }
          ]
        }
      },
      questions: [
        {
          id: 'PPR1',
          part: 'Passage 1',
          partLabel: 'Digital Libraries',
          passageId: 'PPP1',
          refParagraph: 1,
          prompt: 'What is the main topic of the passage?',
          options: [
            'Why printed books should be completely removed from campuses',
            'How digital libraries assist modern university students alongside physical spaces',
            'The history of smartphone manufacturing for students',
            'How to repair broken computers in campus study rooms'
          ],
          correct: 1,
          explanation: 'Teks membahas bagaimana perpustakaan digital membantu mahasiswa masa kini melalui akses 24 jam dan alat pencarian cepat, sekaligus melengkapi ruang perpustakaan fisik kampus.'
        },
        {
          id: 'PPR2',
          part: 'Passage 1',
          partLabel: 'Digital Libraries',
          passageId: 'PPP1',
          refParagraph: 1,
          prompt: 'According to paragraph 1, what can students access anytime through digital libraries?',
          options: [
            'Free cafeteria vouchers and bus tickets',
            'E-books, academic journals, and thesis repositories',
            'Private exam answer keys from lecturers',
            'Printed shelves delivered directly to their homes'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menyebutkan perpustakaan digital memungkinkan akses ke ribuan e-book, jurnal akademik, dan repositori skripsi/tesis kapan saja ("e-books, academic journals, and thesis repositories").'
        },
        {
          id: 'PPR3',
          part: 'Passage 1',
          partLabel: 'Digital Libraries',
          passageId: 'PPP1',
          refParagraph: 2,
          prompt: 'How do digital library platforms help students organize their references?',
          options: [
            'By writing the entire research paper automatically',
            'By generating automatic citation formats',
            'By hiring librarians to edit every paragraph',
            'By limiting searches to a single publication year'
          ],
          correct: 1,
          explanation: 'Paragraf 2 menyatakan banyak platform menyediakan format sitasi otomatis ("generate automatic citation formats") yang membantu penulis menata daftar pustaka secara lebih akurat.'
        },
        {
          id: 'PPR4',
          part: 'Passage 1',
          partLabel: 'Digital Libraries',
          passageId: 'PPP1',
          refParagraph: 2,
          prompt: 'The word "manually" in paragraph 2 is closest in meaning to',
          options: [
            'by hand',
            'by computer',
            'very loudly',
            'once a year'
          ],
          correct: 0,
          explanation: '"Flipping through hundreds of pages manually" berarti membolak-balik halaman secara manual dengan tangan ("by hand").'
        },
        {
          id: 'PPR5',
          part: 'Passage 1',
          partLabel: 'Digital Libraries',
          passageId: 'PPP1',
          refParagraph: 3,
          prompt: 'What does paragraph 3 say about physical campus libraries today?',
          options: [
            'They are mostly empty because students prefer studying alone at home.',
            'They remain important as spaces for collaboration, quiet reading, and consultation.',
            'They have banned laptops and smartphones inside reading zones.',
            'They no longer employ trained librarians.'
          ],
          correct: 1,
          explanation: 'Paragraf 3 menegaskan perpustakaan fisik tidak kehilangan peran pentingnya; kampus memadukan koleksi digital dengan ruang belajar kolaboratif, area baca tenang, dan meja konsultasi pustakawan.'
        },
        {
          id: 'PPR6',
          part: 'Passage 2',
          partLabel: 'Bandung Heritage',
          passageId: 'PPP2',
          refParagraph: 1,
          prompt: 'How did 1920s and 1930s architects adapt European Art Deco style to Bandung’s climate?',
          options: [
            'By building underground tunnels beneath every street',
            'By adding tropical features like wide eaves, tall windows, and natural cross-ventilation',
            'By replacing all stone walls with bamboo panels',
            'By painting every roof dark black to trap sunlight'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menjelaskan para arsitek memadukan garis Art Deco Eropa dengan fitur desain tropis seperti tritisan lebar, jendela tinggi, dan ventilasi silang alami.'
        },
        {
          id: 'PPR7',
          part: 'Passage 2',
          partLabel: 'Bandung Heritage',
          passageId: 'PPP2',
          refParagraph: 2,
          prompt: 'What is the current role of Villa Isola mentioned in paragraph 2?',
          options: [
            'A private hotel for mountain hikers',
            'The iconic rectorate and symbol of Universitas Pendidikan Indonesia',
            'A public train station in central Bandung',
            'A modern shopping center near the valley'
          ],
          correct: 1,
          explanation: 'Paragraf 2 menyebutkan saat ini Villa Isola berfungsi sebagai gedung rektorat dan simbol ikonik Universitas Pendidikan Indonesia.'
        },
        {
          id: 'PPR8',
          part: 'Passage 2',
          partLabel: 'Bandung Heritage',
          passageId: 'PPP2',
          refParagraph: 2,
          prompt: 'The word "harmonize" in paragraph 2 is closest in meaning to',
          options: [
            'blend well',
            'compete strongly',
            'move away',
            'stand completely separate'
          ],
          correct: 0,
          explanation: '"Designed to harmonize with the surrounding garden landscape" berarti dirancang agar menyatu serasi ("blend well") dengan lanskap taman di sekitarnya.'
        },
        {
          id: 'PPR9',
          part: 'Passage 2',
          partLabel: 'Bandung Heritage',
          passageId: 'PPP2',
          refParagraph: 3,
          prompt: 'What must restoration teams keep in mind when repairing historic buildings?',
          options: [
            'Adding extra floors to increase office space',
            'Keeping the building’s original silhouette intact',
            'Closing the campus grounds to all visitors permanently',
            'Replacing historic gardens with parking lots'
          ],
          correct: 1,
          explanation: 'Paragraf 3 menyatakan tim restorasi memperbaiki beton dan rangka kayu yang menua sambil menjaga siluet aslinya tetap utuh ("keeping the original silhouette intact").'
        },
        {
          id: 'PPR10',
          part: 'Passage 2',
          partLabel: 'Bandung Heritage',
          passageId: 'PPP2',
          refParagraph: 3,
          prompt: 'Why does Bandung keep historic campus grounds open to students, researchers, and visitors?',
          options: [
            'To sell vintage wooden frames from old buildings',
            'So that its architectural legacy continues to inspire new generations',
            'Because restoration teams need extra volunteers every weekend',
            'To replace formal history classes at the university'
          ],
          correct: 1,
          explanation: 'Kalimat penutup Paragraf 3 menjelaskan dibukanya kawasan kampus bersejarah memastikan warisan arsitektur tersebut terus menginspirasi generasi baru ("continues to inspire new generations").'
        }
      ]
    }
  ]
};
