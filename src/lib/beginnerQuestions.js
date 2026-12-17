/**
 * TOEFL ITP Beginner Practice Question Bank (Level A2–B1)
 * 3 Official Sections — 30 Accessible, Foundational Academic Questions
 * - Section 1: Listening Comprehension (10 questions • 10 min • Unlimited Audio Replay + Optional Transcript)
 * - Section 2: Structure & Written Expression (10 questions • 10 min)
 * - Section 3: Reading Comprehension (10 questions • 15 min • 2 Short Passages)
 */

export const BEGINNER_TOEFL_DATA = {
  id: 'beginner',
  label: 'Practice Pemula',
  badge: 'Pemula (A2–B1)',
  meta: {
    title: 'Practice Pemula TOEFL ITP®',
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
        headline: 'Section 1: Listening Comprehension (Pemula)',
        subtitle: 'Durasi: 10 Menit • 10 Soal • Audio Dapat Diulang Tanpa Batas',
        intro: 'Bagian latihan pemula ini menggunakan percakapan kampus sehari-hari dengan kosakata dasar yang lebih jelas. Anda dapat memutar ulang audio berkali-kali sepuasnya, mengatur kecepatan suara, atau membuka transkrip jika membutuhkan bantuan.',
        parts: [
          {
            name: 'Part A — Short Dialogues (Soal 1–5)',
            desc: 'Percakapan singkat dua orang tentang aktivitas sehari-hari di kampus dengan kalimat yang jelas dan langsung.'
          },
          {
            name: 'Part B — Longer Conversation (Soal 6–8)',
            desc: 'Satu percakapan santai antara dua mahasiswa yang merencanakan kunjungan akhir pekan ke museum.'
          },
          {
            name: 'Part C — Short Talk (Soal 9–10)',
            desc: 'Pengumuman singkat pemandu kampus tentang fasilitas dan jadwal pusat olahraga mahasiswa.'
          }
        ],
        tip: 'Di Mode Practice Pemula, audio dapat diputar ulang tanpa batas (∞). Coba dengarkan 1–2 kali terlebih dahulu sebelum membuka tombol "Lihat Transkrip".'
      },
      audioTracks: {
        'B-PA-1': {
          title: 'Short Dialogue 1 (Pemula)',
          subtitle: 'Part A • Campus Library',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'Excuse me, what time does the campus library close tonight?' },
            { speaker: 'Woman', text: 'It usually closes at eight, but during exam week it stays open until ten.' },
            { speaker: 'Narrator', text: 'What time does the library close during exam week?' }
          ]
        },
        'B-PA-2': {
          title: 'Short Dialogue 2 (Pemula)',
          subtitle: 'Part A • Bookstore',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Woman', text: 'Did you buy the new English textbook yet?' },
            { speaker: 'Man', text: 'Not yet. I borrowed a copy from my older sister to save money.' },
            { speaker: 'Narrator', text: 'How did the man get his textbook?' }
          ]
        },
        'B-PA-3': {
          title: 'Short Dialogue 3 (Pemula)',
          subtitle: 'Part A • Weather & Plans',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'Look at those dark clouds outside. Do you think it is going to rain?' },
            { speaker: 'Woman', text: 'Yes, definitely. You should take an umbrella before walking to class.' },
            { speaker: 'Narrator', text: 'What does the woman advise the man to do?' }
          ]
        },
        'B-PA-4': {
          title: 'Short Dialogue 4 (Pemula)',
          subtitle: 'Part A • Study Group',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Woman', text: 'Are we still meeting at three o’clock to study for the math quiz?' },
            { speaker: 'Man', text: 'Could we meet at four instead? My biology lab finishes a little late today.' },
            { speaker: 'Narrator', text: 'Why does the man want to meet at four o’clock?' }
          ]
        },
        'B-PA-5': {
          title: 'Short Dialogue 5 (Pemula)',
          subtitle: 'Part A • Campus Cafe',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Man', text: 'This iced tea is really refreshing! Where did you buy it?' },
            { speaker: 'Woman', text: 'At the small cafe next to the science building. Students get a twenty percent discount there.' },
            { speaker: 'Narrator', text: 'What is special about the cafe next to the science building?' }
          ]
        },
        'B-PB-1': {
          title: 'Longer Conversation (Questions 6–8)',
          subtitle: 'Part B • Weekend Museum Trip',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a conversation between two students talking about their weekend plans.' },
            { speaker: 'Woman', text: 'Hi Daniel, do you have any plans for Saturday morning?' },
            { speaker: 'Man', text: 'Not really, Sara. I just finished my history essay, so I finally have some free time.' },
            { speaker: 'Woman', text: 'Great! A few of us are going to the City Science Museum. There is a new space exhibition with real astronaut suits and a planetarium show.' },
            { speaker: 'Man', text: 'That sounds awesome! How much are the tickets?' },
            { speaker: 'Woman', text: 'Normally twelve dollars, but if we show our student ID cards at the entrance, admission is completely free on Saturdays.' },
            { speaker: 'Man', text: 'Free with a student ID? Count me in! How are we getting there?' },
            { speaker: 'Woman', text: 'We are taking the number ten bus from the main campus gate at nine thirty. It takes about twenty minutes to reach the museum.' },
            { speaker: 'Man', text: 'Perfect. I will bring my student ID and meet you at the main gate before nine thirty.' }
          ]
        },
        'B-PC-1': {
          title: 'Short Campus Talk (Questions 9–10)',
          subtitle: 'Part C • Campus Orientation',
          unlimitedReplay: true,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a short announcement from a campus tour guide.' },
            { speaker: 'Professor', text: 'Welcome everyone to the Student Recreation Center. This building is open every day from six in the morning until nine at night for all registered students.' },
            { speaker: 'Professor', text: 'On the first floor, you will find our indoor swimming pool and basketball courts. Upstairs on the second floor, we have treadmills, bicycles, and a quiet yoga studio.' },
            { speaker: 'Professor', text: 'You do not need to pay any extra fee to use the gym—just scan your student card at the front desk. Please remember to bring clean athletic shoes and a small towel whenever you work out.' }
          ]
        }
      },
      questions: [
        {
          id: 'BL1',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'B-PA-1',
          prompt: 'What time does the library close during exam week?',
          options: [
            'At six o’clock',
            'At eight o’clock',
            'At nine o’clock',
            'At ten o’clock'
          ],
          correct: 3,
          explanation: 'Wanita itu mengatakan biasanya perpustakaan tutup pukul 8, tetapi selama minggu ujian (during exam week) tetap buka sampai pukul 10 ("stays open until ten").'
        },
        {
          id: 'BL2',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'B-PA-2',
          prompt: 'How did the man get his textbook?',
          options: [
            'He bought a new copy at the bookstore.',
            'He borrowed it from his older sister.',
            'He downloaded it from the library website.',
            'He received it free from his teacher.'
          ],
          correct: 1,
          explanation: 'Pria itu menjawab: "I borrowed a copy from my older sister to save money" (ia meminjam buku dari kakak perempuannya untuk menghemat uang).'
        },
        {
          id: 'BL3',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'B-PA-3',
          prompt: 'What does the woman advise the man to do?',
          options: [
            'Stay home and skip class.',
            'Bring an umbrella with him.',
            'Wait until the rain stops.',
            'Take a taxi to campus.'
          ],
          correct: 1,
          explanation: 'Wanita itu menyarankan: "You should take an umbrella before walking to class" (kamu sebaiknya membawa payung sebelum berjalan ke kelas).'
        },
        {
          id: 'BL4',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'B-PA-4',
          prompt: 'Why does the man want to meet at four o’clock?',
          options: [
            'He has a biology lab that ends late.',
            'He needs to finish his math quiz first.',
            'He wants to eat lunch before studying.',
            'The library does not open until four.'
          ],
          correct: 0,
          explanation: 'Pria itu meminta pindah ke pukul 4 karena praktikum biologinya selesai agak terlambat hari ini ("My biology lab finishes a little late today").'
        },
        {
          id: 'BL5',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'B-PA-5',
          prompt: 'What is special about the cafe next to the science building?',
          options: [
            'It is open twenty-four hours a day.',
            'It gives students a twenty percent discount.',
            'It only sells hot coffee and pastries.',
            'It offers free iced tea on Fridays.'
          ],
          correct: 1,
          explanation: 'Wanita itu menjelaskan: "Students get a twenty percent discount there" (mahasiswa mendapatkan diskon 20% di kafe tersebut).'
        },
        {
          id: 'BL6',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'B-PB-1',
          prompt: 'What is the new exhibition at the City Science Museum about?',
          options: [
            'Ancient world history',
            'Ocean animals and coral reefs',
            'Space exploration and astronauts',
            'Modern paintings and sculptures'
          ],
          correct: 2,
          explanation: 'Sara mengatakan ada pameran antariksa baru ("a new space exhibition") lengkap dengan baju astronot asli dan pertunjukan planetarium.'
        },
        {
          id: 'BL7',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'B-PB-1',
          prompt: 'How much will Daniel pay for his museum ticket on Saturday?',
          options: [
            'Nothing, because it is free with a student ID.',
            'Six dollars with a student discount.',
            'Twelve dollars at the front gate.',
            'Twenty dollars including the bus fare.'
          ],
          correct: 0,
          explanation: 'Sara menjelaskan jika menunjukkan kartu mahasiswa (student ID) di pintu masuk, tiket masuk hari Sabtu gratis sepenuhnya ("completely free on Saturdays").'
        },
        {
          id: 'BL8',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'B-PB-1',
          prompt: 'How will the students travel to the museum?',
          options: [
            'By walking from the dormitory',
            'By riding their bicycles',
            'By taking the number ten bus',
            'By sharing a car with friends'
          ],
          correct: 2,
          explanation: 'Sara berkata: "We are taking the number ten bus from the main campus gate at nine thirty."'
        },
        {
          id: 'BL9',
          part: 'Part C',
          partLabel: 'Short Campus Talk',
          audioTrackId: 'B-PC-1',
          prompt: 'Where is the indoor swimming pool located?',
          options: [
            'In the basement',
            'On the first floor',
            'On the second floor',
            'Behind the front desk'
          ],
          correct: 1,
          explanation: 'Pemandu menyebutkan: "On the first floor, you will find our indoor swimming pool and basketball courts."'
        },
        {
          id: 'BL10',
          part: 'Part C',
          partLabel: 'Short Campus Talk',
          audioTrackId: 'B-PC-1',
          prompt: 'What should students bring when they exercise at the center?',
          options: [
            'Extra money for the entrance fee',
            'Their own yoga mat and water bottle',
            'Clean athletic shoes and a small towel',
            'A medical note from a doctor'
          ],
          correct: 2,
          explanation: 'Di akhir pengumuman, pemandu berpesan: "Please remember to bring clean athletic shoes and a small towel whenever you work out."'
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
        headline: 'Section 2: Structure & Written Expression (Pemula)',
        subtitle: 'Durasi: 10 Menit • 10 Soal (Tata Bahasa Dasar)',
        intro: 'Bagian ini melatih fondasi tata bahasa Inggris yang paling sering keluar di TOEFL ITP: tenses dasar, subject-verb agreement, preposisi, perbandingan, dan bentuk kata.',
        parts: [
          {
            name: 'Part A — Sentence Completion (Soal 1–5)',
            desc: 'Pilih kata atau frasa yang paling tepat untuk melengkapi kalimat rumpang.'
          },
          {
            name: 'Part B — Error Identification (Soal 6–10)',
            desc: 'Klik satu bagian bergaris bawah (A, B, C, atau D) yang salah secara gramatikal.'
          }
        ],
        tip: 'Perhatikan petunjuk waktu (yesterday, every day, now) serta apakah subjek kalimatnya tunggal (he/she/it) atau jamak (they/we).'
      },
      questions: [
        {
          id: 'BS1',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Every morning, the bus _______ at the campus gate at seven thirty.',
          options: [
            'arrive',
            'arrives',
            'arriving',
            'arrived'
          ],
          correct: 1,
          explanation: 'Frasa "Every morning" menandakan kebiasaan rutin (Simple Present Tense). Karena subjek "the bus" tunggal (singular), kata kerja ditambah -s menjadi "arrives".'
        },
        {
          id: 'BS2',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Last night, Maria _______ her presentation slides before going to sleep.',
          options: [
            'finish',
            'finishes',
            'finished',
            'finishing'
          ],
          correct: 2,
          explanation: 'Keterangan waktu lampau "Last night" membutuhkan Simple Past Tense (Verb 2), yaitu "finished".'
        },
        {
          id: 'BS3',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Mount Everest is much _______ than any other mountain in the world.',
          options: [
            'high',
            'higher',
            'highest',
            'more high'
          ],
          correct: 1,
          explanation: 'Kata "than" menunjukkan perbandingan antara dua hal (Comparative). Untuk kata sifat satu suku kata "high", bentuk komparatifnya adalah "higher" (bukan "more high").'
        },
        {
          id: 'BS4',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Students must _______ their homework before Friday afternoon.',
          options: [
            'submit',
            'submits',
            'submitted',
            'submitting'
          ],
          correct: 0,
          explanation: 'Setelah modal verb seperti "must", "can", "should", atau "will", kata kerja harus selalu dalam bentuk dasar (bare infinitive / Verb 1), yaitu "submit".'
        },
        {
          id: 'BS5',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The new science museum was opened _______ May 15, 2024.',
          options: [
            'in',
            'at',
            'on',
            'to'
          ],
          correct: 2,
          explanation: 'Untuk tanggal lengkap atau hari tertentu (May 15, 2024), preposisi waktu yang tepat adalah "on". ("in" untuk bulan/tahun saja; "at" untuk jam).'
        },
        {
          id: 'BS6',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'My brother ' },
            { label: 'A', text: 'want' },
            { text: ' to study ' },
            { label: 'B', text: 'computer science' },
            { text: ' at a ' },
            { label: 'C', text: 'famous university' },
            { text: ' ' },
            { label: 'D', text: 'next year' },
            { text: '.' }
          ],
          options: [
            '(A) want',
            '(B) computer science',
            '(C) famous university',
            '(D) next year'
          ],
          correct: 0,
          explanation: 'Subjek "My brother" adalah orang ketiga tunggal (he), sehingga pada Simple Present Tense kata kerja (A) "want" harus ditambah -s menjadi "wants".'
        },
        {
          id: 'BS7',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'She brought ' },
            { label: 'A', text: 'a umbrella' },
            { text: ' because the weather ' },
            { label: 'B', text: 'forecast' },
            { text: ' predicted ' },
            { label: 'C', text: 'heavy rain' },
            { text: ' ' },
            { label: 'D', text: 'this afternoon' },
            { text: '.' }
          ],
          options: [
            '(A) a umbrella',
            '(B) forecast',
            '(C) heavy rain',
            '(D) this afternoon'
          ],
          correct: 0,
          explanation: 'Kata "umbrella" diawali bunyi vokal (/ʌ/), sehingga artikel yang benar adalah "an umbrella", bukan "a umbrella".'
        },
        {
          id: 'BS8',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Drinking ' },
            { label: 'A', text: 'enough' },
            { text: ' water every day is ' },
            { label: 'B', text: 'more better' },
            { text: ' for your ' },
            { label: 'C', text: 'health' },
            { text: ' than drinking ' },
            { label: 'D', text: 'sweet soda' },
            { text: '.' }
          ],
          options: [
            '(A) enough',
            '(B) more better',
            '(C) health',
            '(D) sweet soda'
          ],
          correct: 1,
          explanation: 'Kesalahan Double Comparative. Kata "better" sudah merupakan bentuk perbandingan dari "good", sehingga tidak boleh diawali kata "more". Seharusnya cukup "better".'
        },
        {
          id: 'BS9',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'There ' },
            { label: 'A', text: 'is' },
            { text: ' ' },
            { label: 'B', text: 'twenty students' },
            { text: ' waiting ' },
            { label: 'C', text: 'in the classroom' },
            { text: ' for ' },
            { label: 'D', text: 'the English teacher' },
            { text: '.' }
          ],
          options: [
            '(A) is',
            '(B) twenty students',
            '(C) in the classroom',
            '(D) the English teacher'
          ],
          correct: 0,
          explanation: 'Karena subjek setelah "There" adalah "twenty students" (jamak / plural), kata kerja (A) seharusnya "are" ("There are twenty students..."), bukan "is".'
        },
        {
          id: 'BS10',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The recipe ' },
            { label: 'A', text: 'does not need' },
            { text: ' ' },
            { label: 'B', text: 'many sugar' },
            { text: ', so the cake ' },
            { label: 'C', text: 'tastes' },
            { text: ' light and ' },
            { label: 'D', text: 'fresh' },
            { text: '.' }
          ],
          options: [
            '(A) does not need',
            '(B) many sugar',
            '(C) tastes',
            '(D) fresh'
          ],
          correct: 1,
          explanation: 'Kata "sugar" adalah kata benda yang tidak dapat dihitung (uncountable noun). Oleh karena itu gunakan "much sugar", bukan "many sugar".'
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
        headline: 'Section 3: Reading Comprehension (Pemula)',
        subtitle: 'Durasi: 15 Menit • 10 Soal (2 Teks Singkat)',
        intro: 'Anda akan membaca dua teks pendek berbahasa Inggris dengan topik menarik dan kosakata yang lebih mudah diikuti. Setiap pertanyaan sudah menyorot paragraf rujukannya.',
        parts: [
          {
            name: 'Passage 1 — Everyday Science (Soal 1–5)',
            desc: 'Why Natural Honey Never Spoils.'
          },
          {
            name: 'Passage 2 — Urban Life (Soal 6–10)',
            desc: 'Community Gardens in Modern Cities.'
          }
        ],
        tip: 'Gunakan sorotan kuning di sebelah kiri untuk langsung melihat paragraf terkait, lalu cocokkan kata kunci soal dengan isi bacaan.'
      },
      passages: {
        'BP1': {
          id: 'BP1',
          category: 'Everyday Science',
          title: 'Why Natural Honey Never Spoils',
          paragraphs: [
            {
              num: 1,
              text: 'Most foods stay fresh for only a few days or weeks, even inside a refrigerator. Natural honey, however, is a remarkable exception. Archaeologists exploring ancient Egyptian tombs have discovered sealed jars of honey that are over three thousand years old—and the honey inside was still safe to eat.'
            },
            {
              num: 2,
              text: 'The secret behind honey’s long shelf life lies in its unique chemistry. First, honey contains very little water. Bacteria and mold need moisture to grow, so they cannot survive in such a dry, thick liquid. Second, natural honey is slightly acidic, which creates an unfriendly environment for most harmful microbes.'
            },
            {
              num: 3,
              text: 'Bees themselves also play a vital role. When worker bees collect flower nectar, they fan their wings inside the hive to evaporate extra water and add a special enzyme that helps protect the honey. As long as honey is kept in a tightly closed jar away from extra moisture, it can last almost forever.'
            }
          ]
        },
        'BP2': {
          id: 'BP2',
          category: 'Urban Life',
          title: 'Community Gardens in Modern Cities',
          paragraphs: [
            {
              num: 1,
              text: 'In many busy cities around the world, small empty lots are being transformed into vibrant community gardens. Instead of concrete and parked cars, these neighborhood spaces are filled with rows of tomatoes, herbs, lettuce, and bright flowers cared for by local residents.'
            },
            {
              num: 2,
              text: 'Community gardens offer several practical benefits. Families can grow fresh, affordable vegetables close to home, which encourages healthier eating habits. In addition, green plants cool down hot city streets during summer and provide food and shelter for urban bees and butterflies.'
            },
            {
              num: 3,
              text: 'Perhaps the greatest benefit is social connection. Neighbors of different ages and backgrounds work side by side, share gardening tips, and exchange extra harvests. For many city dwellers who live in small apartments, these shared gardens create a welcoming sense of belonging and community.'
            }
          ]
        }
      },
      questions: [
        {
          id: 'BR1',
          part: 'Passage 1',
          partLabel: 'Natural Honey',
          passageId: 'BP1',
          refParagraph: 1,
          prompt: 'What did archaeologists find in ancient Egyptian tombs?',
          options: [
            'Old wooden refrigerators',
            'Sealed jars of honey that were still edible',
            'Dried flowers used to make tea',
            'Recipes for baking sweet bread'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menyatakan arkeolog menemukan guci madu tertutup berusia lebih dari 3.000 tahun dan madu di dalamnya masih aman dimakan ("still safe to eat").'
        },
        {
          id: 'BR2',
          part: 'Passage 1',
          partLabel: 'Natural Honey',
          passageId: 'BP1',
          refParagraph: 2,
          prompt: 'Why can bacteria NOT easily grow in natural honey?',
          options: [
            'Because honey is always stored in the freezer.',
            'Because honey contains very little water and is slightly acidic.',
            'Because honey has no natural sugar inside it.',
            'Because jars block out all sunlight.'
          ],
          correct: 1,
          explanation: 'Paragraf 2 menjelaskan dua alasan utama: madu memiliki sangat sedikit air ("very little water") dan bersifat sedikit asam ("slightly acidic"), sehingga bakteri tidak dapat bertahan hidup.'
        },
        {
          id: 'BR3',
          part: 'Passage 1',
          partLabel: 'Natural Honey',
          passageId: 'BP1',
          refParagraph: 2,
          prompt: 'The word "moisture" in paragraph 2 is closest in meaning to',
          options: [
            'water',
            'heat',
            'sugar',
            'air'
          ],
          correct: 0,
          explanation: 'Kalimat sebelumnya berbunyi "honey contains very little water", lalu dilanjutkan "Bacteria and mold need moisture to grow". Jadi "moisture" berarti kadar air / kelembapan ("water").'
        },
        {
          id: 'BR4',
          part: 'Passage 1',
          partLabel: 'Natural Honey',
          passageId: 'BP1',
          refParagraph: 3,
          prompt: 'Why do worker bees fan their wings inside the hive?',
          options: [
            'To keep predators away from the honey',
            'To dry out extra water from the nectar',
            'To cool down the queen bee in summer',
            'To collect pollen from nearby flowers'
          ],
          correct: 1,
          explanation: 'Paragraf 3 menyebutkan lebah pekerja mengibaskan sayapnya untuk menguapkan kelebihan air ("to evaporate extra water") dari nektar bunga.'
        },
        {
          id: 'BR5',
          part: 'Passage 1',
          partLabel: 'Natural Honey',
          passageId: 'BP1',
          refParagraph: 3,
          prompt: 'How should honey be stored so that it lasts a very long time?',
          options: [
            'In an open bowl on the kitchen table',
            'Mixed with warm water inside a bottle',
            'In a tightly closed jar away from moisture',
            'Inside a dark plastic bag in the garden'
          ],
          correct: 2,
          explanation: 'Kalimat terakhir Paragraf 3 menyatakan madu bisa bertahan sangat lama selama disimpan dalam toples yang tertutup rapat dan jauh dari kelembapan ekstra ("kept in a tightly closed jar away from extra moisture").'
        },
        {
          id: 'BR6',
          part: 'Passage 2',
          partLabel: 'Community Gardens',
          passageId: 'BP2',
          refParagraph: 1,
          prompt: 'What is the main topic of the passage?',
          options: [
            'How to build larger apartment buildings in cities',
            'The benefits of neighborhood community gardens',
            'Why tomatoes grow faster than lettuce',
            'Problems caused by urban traffic jams'
          ],
          correct: 1,
          explanation: 'Seluruh teks membahas tentang kebun komunitas (community gardens) di kota modern beserta manfaat kesehatan, lingkungan, dan sosialnya.'
        },
        {
          id: 'BR7',
          part: 'Passage 2',
          partLabel: 'Community Gardens',
          passageId: 'BP2',
          refParagraph: 1,
          prompt: 'Who takes care of the plants in community gardens?',
          options: [
            'Local residents in the neighborhood',
            'Professional farmers from rural villages',
            'City bus drivers and park guards',
            'Only elementary school teachers'
          ],
          correct: 0,
          explanation: 'Paragraf 1 menjelaskan ruang tersebut ditanami sayur dan bunga yang dirawat oleh warga setempat ("cared for by local residents").'
        },
        {
          id: 'BR8',
          part: 'Passage 2',
          partLabel: 'Community Gardens',
          passageId: 'BP2',
          refParagraph: 2,
          prompt: 'According to paragraph 2, how do community gardens help urban wildlife?',
          options: [
            'They give food and shelter to bees and butterflies.',
            'They attract large wild animals into apartments.',
            'They keep all insects completely out of the city.',
            'They replace city rivers with small ponds.'
          ],
          correct: 0,
          explanation: 'Paragraf 2 menyebutkan tanaman hijau memberikan makanan dan tempat berlindung bagi lebah dan kupu-kupu perkotaan ("provide food and shelter for urban bees and butterflies").'
        },
        {
          id: 'BR9',
          part: 'Passage 2',
          partLabel: 'Community Gardens',
          passageId: 'BP2',
          refParagraph: 2,
          prompt: 'The word "affordable" in paragraph 2 is closest in meaning to',
          options: [
            'very expensive',
            'reasonably priced',
            'hard to find',
            'difficult to cook'
          ],
          correct: 1,
          explanation: 'Kata "affordable" berarti terjangkau harganya ("reasonably priced").'
        },
        {
          id: 'BR10',
          part: 'Passage 2',
          partLabel: 'Community Gardens',
          passageId: 'BP2',
          refParagraph: 3,
          prompt: 'What does the author say is perhaps the greatest benefit of community gardens?',
          options: [
            'Lowering the cost of renting an apartment',
            'Building friendships and social connection among neighbors',
            'Winning international flower competitions',
            'Selling vegetables to large supermarkets'
          ],
          correct: 1,
          explanation: 'Paragraf 3 dibuka dengan kalimat "Perhaps the greatest benefit is social connection", di mana tetangga dari berbagai usia bekerja bersama dan membangun rasa kebersamaan.'
        }
      ]
    }
  ]
};
