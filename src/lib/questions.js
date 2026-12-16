/**
 * TOEFL ITP Authentic Question Bank
 * 3 Official Sections — 45 Carefully Crafted Academic Questions
 * - Section 1: Listening Comprehension (15 questions: Part A, B, C)
 * - Section 2: Structure & Written Expression (15 questions: Part A, B)
 * - Section 3: Reading Comprehension (15 questions: 2 Academic Passages)
 */

export const TOEFL_DATA = {
  meta: {
    title: 'Simulasi TOEFL ITP® Institutional',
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
      directions: {
        headline: 'Section 1: Listening Comprehension',
        subtitle: 'Durasi: 15 Menit • 15 Soal (Part A, Part B, & Part C)',
        intro: 'Pada bagian ini, kemampuan Anda memahami percakapan dan perkuliahan akademik berbahasa Inggris akan diuji. Klik tombol Putar Audio pada setiap soal atau kelompok soal untuk mendengarkan rekaman.',
        parts: [
          {
            name: 'Part A — Short Dialogues (Soal 1–7)',
            desc: 'Anda akan mendengar percakapan singkat antara dua orang diikuti satu pertanyaan. Pilih jawaban yang paling tepat berdasarkan makna tersirat maupun tersurat.'
          },
          {
            name: 'Part B — Longer Conversation (Soal 8–11)',
            desc: 'Anda akan mendengar satu percakapan kampus yang lebih panjang, lalu menjawab beberapa pertanyaan terkait percakapan tersebut.'
          },
          {
            name: 'Part C — Academic Talk (Soal 12–15)',
            desc: 'Anda akan mendengar cuplikan kuliah akademik dari seorang profesor dan menjawab pertanyaan mengenai ide utama serta detail penting.'
          }
        ],
        tip: 'Pastikan volume perangkat Anda aktif. Anda dapat memutar audio hingga 2 kali per rekaman (atau membuka transkrip hanya saat tahap pembahasan).'
      },
      audioTracks: {
        'L-PA-1': {
          title: 'Short Dialogue 1',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Man', text: 'Did you manage to finish the chemistry lab report before the five o’clock deadline?' },
            { speaker: 'Woman', text: 'I barely scraped by—I hit submit with less than two minutes to spare.' },
            { speaker: 'Narrator', text: 'What does the woman mean?' }
          ]
        },
        'L-PA-2': {
          title: 'Short Dialogue 2',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Woman', text: 'I thought Dr. Alvarez was going to postpone Friday’s midterm until next week.' },
            { speaker: 'Man', text: 'If only! She just posted a reminder that the exam is still right on schedule.' },
            { speaker: 'Narrator', text: 'What does the man imply?' }
          ]
        },
        'L-PA-3': {
          title: 'Short Dialogue 3',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Man', text: 'The main reading room in the library is completely packed today. I can’t find a single seat.' },
            { speaker: 'Woman', text: 'Why don’t you head up to the third-floor archive lounge? Hardly anyone remembers it’s open to undergraduates.' },
            { speaker: 'Narrator', text: 'What does the woman suggest the man do?' }
          ]
        },
        'L-PA-4': {
          title: 'Short Dialogue 4',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Woman', text: 'Are you still planning to take the shuttle to the airport tomorrow morning?' },
            { speaker: 'Man', text: 'Actually, my roommate offered to drop me off since he’s heading downtown anyway.' },
            { speaker: 'Narrator', text: 'How will the man probably get to the airport?' }
          ]
        },
        'L-PA-5': {
          title: 'Short Dialogue 5',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Man', text: 'I can’t believe how much tuition has gone up since we started here.' },
            { speaker: 'Woman', text: 'Tell me about it. I had to pick up an extra shift at the campus bookstore just to balance my budget.' },
            { speaker: 'Narrator', text: 'What does the woman mean?' }
          ]
        },
        'L-PA-6': {
          title: 'Short Dialogue 6',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Woman', text: 'Do you think Mark will be upset that we changed the presentation slides without asking him?' },
            { speaker: 'Man', text: 'I wouldn’t count on him staying calm—he spent the entire weekend designing those charts.' },
            { speaker: 'Narrator', text: 'What does the man think Mark’s reaction will be?' }
          ]
        },
        'L-PA-7': {
          title: 'Short Dialogue 7',
          subtitle: 'Part A • Campus Conversation',
          maxPlays: 2,
          lines: [
            { speaker: 'Man', text: 'Excuse me, is this the line to pick up parking permits for the spring semester?' },
            { speaker: 'Woman', text: 'No, this counter only handles student ID replacements. Permits were moved online this year.' },
            { speaker: 'Narrator', text: 'What does the woman tell the man?' }
          ]
        },
        'L-PB-1': {
          title: 'Longer Conversation (Questions 8–11)',
          subtitle: 'Part B • Academic Advising Office',
          maxPlays: 2,
          lines: [
            { speaker: 'Narrator', text: 'Listen to a conversation between a student and her academic advisor.' },
            { speaker: 'Woman', text: 'Professor Lin, do you have a minute? I wanted to ask about the summer marine biology fellowship in Oregon.' },
            { speaker: 'Man', text: 'Of course, Maya. Come on in. Are you thinking of applying for the coastal ecology track?' },
            { speaker: 'Woman', text: 'Yes, I’m really interested in tidal zone restoration. The thing is, the brochure says applicants must have completed Marine Invertebrates, and I’m only enrolled in it this semester.' },
            { speaker: 'Man', text: 'That shouldn’t disqualify you. As long as you finish the course before the fellowship begins in June, the selection committee accepts a current enrollment verification along with a brief note from your instructor.' },
            { speaker: 'Woman', text: 'Oh, that’s a huge relief! I was also wondering about housing. Does the stipend cover lodging near the research station?' },
            { speaker: 'Man', text: 'Not directly through the stipend, no. Instead, the university reserves shared dormitory cabins right on the bay at no cost to fellows, so your stipend goes entirely toward meals and research supplies.' },
            { speaker: 'Woman', text: 'That sounds even better than I expected. When is the application deadline?' },
            { speaker: 'Man', text: 'March fifteenth—which is two weeks from Friday. Make sure you ask your lab instructor for that recommendation letter early, because faculty schedules fill up quickly around midterms.' }
          ]
        },
        'L-PC-1': {
          title: 'Academic Lecture (Questions 12–15)',
          subtitle: 'Part C • Environmental Architecture Lecture',
          maxPlays: 2,
          lines: [
            { speaker: 'Narrator', text: 'Listen to part of a lecture in an urban planning class.' },
            { speaker: 'Professor', text: 'Today we’re examining a phenomenon that affects almost every major metropolis: the Urban Heat Island effect. Simply put, dense cities consistently record air temperatures several degrees warmer than surrounding rural landscapes, especially after sunset.' },
            { speaker: 'Professor', text: 'Why does this happen? Two primary factors are at work. First, dark impervious surfaces—such as asphalt roadways and tar rooftops—absorb up to ninety percent of incoming solar radiation during the day and release that stored thermal energy slowly throughout the night. Second, cities contain far less vegetation than rural areas, which limits natural cooling through evapotranspiration, the process by which plants release water vapor into the air.' },
            { speaker: 'Professor', text: 'In response, urban planners have begun deploying two complementary mitigation strategies. The first is installing high-albedo, or reflective, roofs painted with specialized white coatings that bounce solar energy back into the atmosphere. Studies in Los Angeles and Athens show that cool roofs can lower rooftop surface temperatures by as much as thirty degrees Celsius.' },
            { speaker: 'Professor', text: 'The second approach involves urban forestry and green roofs—rooftops layered with soil and drought-resistant plants. Beyond cooling the air, green roofs absorb heavy rainwater, easing pressure on aging storm drains. However, because retrofitting older buildings with heavy soil layers can be costly, many municipalities combine cool reflective coatings on older structures with living vegetation on newer developments.' }
          ]
        }
      },
      questions: [
        {
          id: 'L1',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-1',
          prompt: 'What does the woman mean?',
          options: [
            'She missed the deadline by two minutes.',
            'She turned in the lab report just before time ran out.',
            'She forgot to save her chemistry data before submitting.',
            'She plans to complete the report after five o’clock.'
          ],
          correct: 1,
          explanation: 'Frasa idiom "barely scraped by" dan "with less than two minutes to spare" berarti ia berhasil mengumpulkan laporan tepat sebelum tenggat waktu berakhir (hanya tersisa kurang dari 2 menit).'
        },
        {
          id: 'L2',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-2',
          prompt: 'What does the man imply?',
          options: [
            'He wishes the midterm exam had been postponed.',
            'Dr. Alvarez forgot to post the exam schedule.',
            'The exam has already been moved to next week.',
            'He feels completely prepared for Friday’s midterm.'
          ],
          correct: 0,
          explanation: 'Ungkapan "If only!" menunjukkan harapan yang tidak terwujud (andai saja ditunda!). Fakta bahwa Dr. Alvarez tetap mengadakan ujian sesuai jadwal mengimplikasikan bahwa pria tersebut sebenarnya berharap ujiannya ditunda.'
        },
        {
          id: 'L3',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-3',
          prompt: 'What does the woman suggest the man do?',
          options: [
            'Wait until a seat opens in the main reading room.',
            'Ask the librarian for special permission to enter the archives.',
            'Study in a quieter area on the third floor.',
            'Return to the library later in the evening.'
          ],
          correct: 2,
          explanation: 'Pola saran "Why don’t you head up to the third-floor archive lounge?" disertai penjelasan bahwa hampir tidak ada yang ingat ruangan itu terbuka untuk mahasiswa S1 (undergraduates), artinya ia menyarankan belajar di tempat yang lebih sepi di lantai tiga.'
        },
        {
          id: 'L4',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-4',
          prompt: 'How will the man probably get to the airport?',
          options: [
            'By taking the campus airport shuttle.',
            'By riding with his roommate.',
            'By renting a car downtown.',
            'By taking a city bus in the morning.'
          ],
          correct: 1,
          explanation: 'Pria itu mengatakan "my roommate offered to drop me off" (teman sekamarnya menawarkan untuk mengantarnya), yang menggantikan rencana awalnya naik shuttle.'
        },
        {
          id: 'L5',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-5',
          prompt: 'What does the woman mean?',
          options: [
            'She wants the man to explain the new tuition policy.',
            'She strongly agrees that tuition has become very expensive.',
            'She recently quit her job at the campus bookstore.',
            'She thinks textbooks cost more than tuition.'
          ],
          correct: 1,
          explanation: 'Idiom "Tell me about it" dalam bahasa Inggris percakapan bukan berarti meminta penjelasan, melainkan ekspresi persetujuan kuat ("Aku tahu persis rasanya / Setuju sekali").'
        },
        {
          id: 'L6',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-6',
          prompt: 'What does the man think Mark’s reaction will be?',
          options: [
            'Mark will likely be annoyed about the changes.',
            'Mark will be relieved that they updated the charts.',
            'Mark will probably not notice the new slides.',
            'Mark will offer to redesign the presentation again.'
          ],
          correct: 0,
          explanation: '"I wouldn’t count on him staying calm" berarti jangan berharap Mark akan tetap tenang, karena ia menghabiskan akhir pekan membuat grafik tersebut—artinya Mark kemungkinan besar akan kesal (annoyed).'
        },
        {
          id: 'L7',
          part: 'Part A',
          partLabel: 'Short Dialogue',
          audioTrackId: 'L-PA-7',
          prompt: 'What does the woman tell the man?',
          options: [
            'He needs a new student ID before buying a permit.',
            'Parking permits are sold out for the spring semester.',
            'He is standing in the wrong line and must apply online.',
            'The parking office will open next week.'
          ],
          correct: 2,
          explanation: 'Wanita itu menjelaskan bahwa antrean tersebut hanya melayani penggantian kartu mahasiswa (ID replacements), sedangkan izin parkir (permits) sekarang diproses secara online.'
        },
        {
          id: 'L8',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'L-PB-1',
          prompt: 'Why does the student visit Professor Lin?',
          options: [
            'To drop her Marine Invertebrates course.',
            'To ask questions about a summer research fellowship.',
            'To complain about dormitory housing costs.',
            'To request an extension on her midterm exam.'
          ],
          correct: 1,
          explanation: 'Di awal percakapan, Maya berkata: "I wanted to ask about the summer marine biology fellowship in Oregon." Jadi tujuan utamanya menanyakan program fellowship musim panas.'
        },
        {
          id: 'L9',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'L-PB-1',
          prompt: 'What concerns the student about her eligibility?',
          options: [
            'She has not yet completed a required prerequisite course.',
            'Her grade point average is slightly below the minimum.',
            'She has never worked in a marine laboratory before.',
            'She will not be available to travel in June.'
          ],
          correct: 0,
          explanation: 'Maya khawatir karena brosur mensyaratkan mata kuliah Marine Invertebrates sudah selesai, sedangkan ia baru mengambilnya semester ini ("I’m only enrolled in it this semester").'
        },
        {
          id: 'L10',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'L-PB-1',
          prompt: 'How is housing arranged for fellowship participants?',
          options: [
            'Participants rent private apartments using their stipend.',
            'The university provides free shared cabins near the bay.',
            'Fellows stay with local faculty members in Oregon.',
            'Housing costs are deducted from the final stipend payment.'
          ],
          correct: 1,
          explanation: 'Profesor Lin menjelaskan bahwa universitas menyediakan kabin asrama bersama di dekat teluk tanpa biaya ("at no cost to fellows"), sehingga uang saku (stipend) dipakai untuk makan dan perlengkapan riset.'
        },
        {
          id: 'L11',
          part: 'Part B',
          partLabel: 'Longer Conversation',
          audioTrackId: 'L-PB-1',
          prompt: 'What does Professor Lin advise Maya to do soon?',
          options: [
            'Reserve a cabin at the research station immediately.',
            'Request a recommendation letter from her lab instructor early.',
            'Submit her application before midterm exams begin.',
            'Switch from coastal ecology to another research track.'
          ],
          correct: 1,
          explanation: 'Di akhir percakapan, Profesor Lin berpesan: "Make sure you ask your lab instructor for that recommendation letter early, because faculty schedules fill up quickly around midterms."'
        },
        {
          id: 'L12',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'L-PC-1',
          prompt: 'What is the main topic of the lecture?',
          options: [
            'The history of asphalt manufacturing in modern cities.',
            'Causes of and solutions to elevated temperatures in urban areas.',
            'Differences between Los Angeles and Athens climate policies.',
            'How storm drains are engineered to prevent urban flooding.'
          ],
          correct: 1,
          explanation: 'Kuliah ini membahas fenomena Urban Heat Island (penyebab kota lebih panas dari pedesaan) beserta dua strategi mitigasinya (cool roofs dan green roofs).'
        },
        {
          id: 'L13',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'L-PC-1',
          prompt: 'According to the professor, why do cities remain warmer after sunset?',
          options: [
            'Dark surfaces slowly release heat absorbed during the day.',
            'Urban trees trap warm air beneath their canopies at night.',
            'Reflective coatings prevent heat from escaping into space.',
            'Subterranean storm drains generate excess thermal energy.'
          ],
          correct: 0,
          explanation: 'Profesor menjelaskan bahwa permukaan gelap seperti aspal dan atap tar menyerap hingga 90% radiasi matahari di siang hari dan melepaskannya perlahan sepanjang malam.'
        },
        {
          id: 'L14',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'L-PC-1',
          prompt: 'What additional benefit of green roofs does the professor mention?',
          options: [
            'They reflect up to ninety percent of direct sunlight.',
            'They require less structural support than painted roofs.',
            'They absorb rainwater and reduce strain on storm drains.',
            'They eliminate the need for air conditioning in winter.'
          ],
          correct: 2,
          explanation: 'Selain mendinginkan udara, green roofs menyerap air hujan deras sehingga meringankan beban saluran drainase tua ("easing pressure on aging storm drains").'
        },
        {
          id: 'L15',
          part: 'Part C',
          partLabel: 'Academic Lecture',
          audioTrackId: 'L-PC-1',
          prompt: 'Why do many cities use reflective coatings on older buildings instead of green roofs?',
          options: [
            'Drought-resistant plants cannot grow on older rooftops.',
            'Adding heavy soil layers to older structures can be expensive.',
            'Reflective coatings absorb more rainwater than vegetation.',
            'Older buildings are legally exempt from cooling regulations.'
          ],
          correct: 1,
          explanation: 'Profesor menyebutkan bahwa memodifikasi (retrofitting) bangunan lama untuk menopang lapisan tanah yang berat bisa mahal ("can be costly"), sehingga kota memadukan cat reflektif pada gedung lama dan vegetasi pada gedung baru.'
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
        headline: 'Section 2: Structure & Written Expression',
        subtitle: 'Durasi: 15 Menit • 15 Soal (Part A & Part B)',
        intro: 'Bagian ini menguji ketepatan tata bahasa (grammar) dan ekspresi tulis dalam bahasa Inggris akademik standar.',
        parts: [
          {
            name: 'Part A — Structure / Sentence Completion (Soal 1–7)',
            desc: 'Pilih kata atau frasa yang paling tepat untuk melengkapi kalimat rumpang agar secara gramatikal benar dan lengkap.'
          },
          {
            name: 'Part B — Written Expression / Error Identification (Soal 8–15)',
            desc: 'Setiap kalimat memiliki empat bagian bergaris bawah berlabel (A), (B), (C), dan (D). Identifikasi SATU bagian yang salah secara gramatikal dan harus diperbaiki.'
          }
        ],
        tip: 'Periksa selalu kesesuaian Subject dan Verb utama terlebih dahulu, lalu cek paralelisme, bentuk kata (word form), serta klausa.'
      },
      questions: [
        {
          id: 'S1',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: '_______ in 1928, penicillin revolutionized modern medicine by providing the first effective treatment for bacterial infections.',
          options: [
            'Discovering',
            'Discovered',
            'It was discovered',
            'To discover'
          ],
          correct: 1,
          explanation: 'Kalimat ini menggunakan Reduced Adverbial/Participial Clause bentuk pasif ("Which was discovered in 1928" → "Discovered in 1928"). Subjek utamanya adalah "penicillin" yang ditemukan (pasif), bukan yang menemukan.'
        },
        {
          id: 'S2',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Not only _______ carbon dioxide from the atmosphere, but coastal mangroves also shield shorelines from tropical storm surges.',
          options: [
            'absorb',
            'they absorb',
            'do coastal mangroves absorb',
            'coastal mangroves absorb'
          ],
          correct: 2,
          explanation: 'Ketika ekspresi negatif seperti "Not only" diletakkan di awal kalimat, terjadi inversi (Auxiliary + Subject + Verb): "Not only do coastal mangroves absorb...".'
        },
        {
          id: 'S3',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The telescope’s primary mirror, _______ nearly six and a half meters across, consists of eighteen hexagonal gold-coated segments.',
          options: [
            'which measures',
            'it measures',
            'measures',
            'what measures'
          ],
          correct: 0,
          explanation: 'Klausa utama sudah memiliki subjek ("The telescope’s primary mirror") dan kata kerja utama ("consists"). Bagian di antara koma membutuhkan non-restrictive relative clause: "which measures".'
        },
        {
          id: 'S4',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Geologists study volcanic ash layers to determine _______ an ancient eruption occurred.',
          options: [
            'when did',
            'when',
            'that when',
            'it was when'
          ],
          correct: 1,
          explanation: 'Setelah kata kerja "determine", dibutuhkan Noun Clause dengan urutan normal (Conjunction + Subject + Verb), bukan urutan kalimat tanya: "when an ancient eruption occurred".'
        },
        {
          id: 'S5',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'The higher the altitude of a mountain region, _______ the atmospheric pressure becomes.',
          options: [
            'lower',
            'the lowest',
            'the lower',
            'it is lower'
          ],
          correct: 2,
          explanation: 'Struktur Double Comparative mengikuti pola baku: "The + comparative ..., the + comparative ...". Jadi pasangan "The higher..." adalah "the lower".'
        },
        {
          id: 'S6',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Despite _______ severe winter temperatures, several species of Arctic frogs survive by allowing part of their body water to freeze.',
          options: [
            'they endure',
            'enduring',
            'endured',
            'of enduring'
          ],
          correct: 1,
          explanation: '"Despite" adalah preposisi (tanpa "of") yang harus diikuti Noun Phrase atau Gerund (V-ing). Maka jawaban yang tepat adalah "enduring".'
        },
        {
          id: 'S7',
          part: 'Part A',
          partLabel: 'Sentence Completion',
          type: 'completion',
          prompt: 'Neither the curator nor the museum’s senior historians _______ able to verify the exact provenance of the bronze statue.',
          options: [
            'was',
            'is',
            'were',
            'has been'
          ],
          correct: 2,
          explanation: 'Pada pola "Neither A nor B", kata kerja menyesuaikan subjek yang paling dekat dengan verb. Di sini subjek terdekat adalah "the museum’s senior historians" (jamak), sehingga memerlukan kata kerja jamak "were".'
        },
        {
          id: 'S8',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The migration of monarch butterflies ' },
            { label: 'A', text: 'across North America' },
            { text: ' ' },
            { label: 'B', text: 'are considered' },
            { text: ' one of ' },
            { label: 'C', text: 'the most remarkable' },
            { text: ' navigational feats ' },
            { label: 'D', text: 'in the animal kingdom' },
            { text: '.' }
          ],
          options: [
            '(A) across North America',
            '(B) are considered',
            '(C) the most remarkable',
            '(D) in the animal kingdom'
          ],
          correct: 1,
          explanation: 'Subjek utama kalimat adalah "The migration" (tunggal), bukan "butterflies". Oleh karena itu, kata kerja "are considered" (B) salah dan seharusnya "is considered".'
        },
        {
          id: 'S9',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'To succeed in ' },
            { label: 'A', text: 'competitive' },
            { text: ' architectural design, a candidate must ' },
            { label: 'B', text: 'combine' },
            { text: ' technical precision, ' },
            { label: 'C', text: 'creative vision' },
            { text: ', and ' },
            { label: 'D', text: 'communicating effectively' },
            { text: '.' }
          ],
          options: [
            '(A) competitive',
            '(B) combine',
            '(C) creative vision',
            '(D) communicating effectively'
          ],
          correct: 3,
          explanation: 'Kesalahan Parallel Structure. Daftar objek terdiri dari Noun Phrase: "technical precision", "creative vision", maka item ketiga (D) seharusnya Noun Phrase juga: "effective communication", bukan gerund "communicating effectively".'
        },
        {
          id: 'S10',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { label: 'A', text: 'Because of' },
            { text: ' the ' },
            { label: 'B', text: 'rapidly expansion' },
            { text: ' of solar energy farms, electricity storage ' },
            { label: 'C', text: 'has become' },
            { text: ' a top priority for ' },
            { label: 'D', text: 'power grid engineers' },
            { text: '.' }
          ],
          options: [
            '(A) Because of',
            '(B) rapidly expansion',
            '(C) has become',
            '(D) power grid engineers'
          ],
          correct: 1,
          explanation: 'Kesalahan Word Form. Kata benda "expansion" harus dimodifikasi oleh Adjective ("rapid"), bukan Adverb ("rapidly"). Seharusnya "rapid expansion".'
        },
        {
          id: 'S11',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Although ' },
            { label: 'A', text: 'much' },
            { text: ' archaeological sites ' },
            { label: 'B', text: 'along the Nile' },
            { text: ' have been ' },
            { label: 'C', text: 'excavated' },
            { text: ', researchers believe many artifacts remain ' },
            { label: 'D', text: 'buried beneath' },
            { text: ' the desert sand.' }
          ],
          options: [
            '(A) much',
            '(B) along the Nile',
            '(C) excavated',
            '(D) buried beneath'
          ],
          correct: 0,
          explanation: 'Kata benda "archaeological sites" adalah plural countable noun (dapat dihitung). Quantifier "much" (A) hanya dipakai untuk uncountable nouns; seharusnya menggunakan "many".'
        },
        {
          id: 'S12',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Founded in 1636, Harvard University ' },
            { label: 'A', text: 'is' },
            { text: ' the ' },
            { label: 'B', text: 'most oldest' },
            { text: ' institution of ' },
            { label: 'C', text: 'higher learning' },
            { text: ' in ' },
            { label: 'D', text: 'the United States' },
            { text: '.' }
          ],
          options: [
            '(A) is',
            '(B) most oldest',
            '(C) higher learning',
            '(D) the United States'
          ],
          correct: 1,
          explanation: 'Kesalahan Double Superlative. Kata "oldest" sudah berbentuk superlative sehingga tidak boleh ditambahkan "most". Seharusnya cukup "the oldest".'
        },
        {
          id: 'S13',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'The symphony orchestra ' },
            { label: 'A', text: 'performed' },
            { text: ' so ' },
            { label: 'B', text: 'brilliant' },
            { text: ' during the finale ' },
            { label: 'C', text: 'that' },
            { text: ' the audience gave a ' },
            { label: 'D', text: 'five-minute' },
            { text: ' standing ovation.' }
          ],
          options: [
            '(A) performed',
            '(B) brilliant',
            '(C) that',
            '(D) five-minute'
          ],
          correct: 1,
          explanation: 'Kata kerja aksi "performed" harus diterangkan oleh Adverb of Manner ("brilliantly"), bukan Adjective ("brilliant"). Pola yang benar: "performed so brilliantly that...".'
        },
        {
          id: 'S14',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'In 1969, Apollo 11 ' },
            { label: 'A', text: 'has successfully landed' },
            { text: ' on the Moon, ' },
            { label: 'B', text: 'enabling' },
            { text: ' astronauts ' },
            { label: 'C', text: 'to collect' },
            { text: ' lunar rock samples ' },
            { label: 'D', text: 'for scientific analysis' },
            { text: '.' }
          ],
          options: [
            '(A) has successfully landed',
            '(B) enabling',
            '(C) to collect',
            '(D) for scientific analysis'
          ],
          correct: 0,
          explanation: 'Karena kalimat mencantumkan keterangan waktu lampau yang spesifik ("In 1969"), kata kerja harus menggunakan Simple Past Tense ("successfully landed"), bukan Present Perfect ("has successfully landed").'
        },
        {
          id: 'S15',
          part: 'Part B',
          partLabel: 'Error Identification',
          type: 'error',
          instruction: 'Pilih satu bagian bergaris bawah (A, B, C, atau D) yang SALAH secara gramatikal.',
          segments: [
            { text: 'Unlike ' },
            { label: 'A', text: 'another' },
            { text: ' planets in our solar system, Venus rotates ' },
            { label: 'B', text: 'in the opposite' },
            { text: ' direction, causing the Sun ' },
            { label: 'C', text: 'to rise' },
            { text: ' in the west and ' },
            { label: 'D', text: 'set' },
            { text: ' in the east.' }
          ],
          options: [
            '(A) another',
            '(B) in the opposite',
            '(C) to rise',
            '(D) set'
          ],
          correct: 0,
          explanation: 'Kata "another" hanya digunakan untuk kata benda tunggal (singular countable noun). Karena "planets" berbentuk jamak, (A) seharusnya "other".'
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
        headline: 'Section 3: Reading Comprehension',
        subtitle: 'Durasi: 25 Menit • 15 Soal (2 Teks Akademik)',
        intro: 'Anda akan membaca dua teks akademik dan menjawab 15 pertanyaan yang menguji pemahaman ide utama, informasi tersurat, kosakata dalam konteks, rujukan kata ganti, serta inferensi.',
        parts: [
          {
            name: 'Passage 1 — Marine Biology (Soal 1–8)',
            desc: 'The Architecture of Bioluminescence in Deep-Sea Ecosystems.'
          },
          {
            name: 'Passage 2 — Climate & History (Soal 9–15)',
            desc: 'The Little Ice Age and Agricultural Adaptation in Early Modern Europe.'
          }
        ],
        tip: 'Pada layar komputer, teks bacaan tampil berdampingan (split-screen) dengan soal agar Anda dapat memindai paragraf terkait tanpa kehilangan konteks.'
      },
      passages: {
        'P1': {
          id: 'P1',
          category: 'Marine Biology',
          title: 'The Architecture of Bioluminescence in Deep-Sea Ecosystems',
          paragraphs: [
            {
              num: 1,
              text: 'Beneath roughly 200 meters of ocean water lies the mesopelagic or "twilight" zone, a realm where sunlight fades to near invisibility and photosynthesis ceases altogether. Yet this seemingly barren expanse is far from dark. Marine biologists estimate that more than seventy-five percent of animals inhabiting the deep ocean produce their own light through bioluminescence—a biochemical reaction in which a light-emitting molecule called luciferin reacts with oxygen in the presence of an enzyme known as luciferase. Unlike incandescent bulbs, which waste most of their energy as heat, bioluminescent reactions convert nearly one hundred percent of their chemical energy directly into cold light.'
            },
            {
              num: 2,
              text: 'Because blue wavelengths penetrate seawater more efficiently than red or yellow light, the vast majority of deep-sea organisms emit light in the blue-green spectrum. Consequently, most deep-sea fish have evolved eyes tuned almost exclusively to blue light and are functionally blind to red wavelengths. A few specialized predators, most notably the loosejaw dragonfish, exploit this sensory limitation by producing faint red light from organs beneath their eyes. This private spotlight allows them to illuminate prey without alerting either their targets or rival predators.'
            },
            {
              num: 3,
              text: 'Bioluminescence serves a remarkably diverse array of survival functions beyond hunting. One of the most widespread defensive strategies is counterillumination, practiced by hatchetfish, lanternfish, and many squid. These creatures possess rows of light-producing organs called photophores along their bellies. By matching the exact intensity and hue of the dim sunlight filtering down from above, they erase their own dark silhouettes when viewed from below by upward-gazing predators. Other species, such as certain deep-sea shrimp, expel luminous clouds of mucus to startle pursuers, functioning much like an underwater smoke screen.'
            },
            {
              num: 4,
              text: 'Not all glowing marine animals synthesize light-producing compounds on their own. Several species, including the iconic anglerfish and the Hawaiian bobtail squid, rely on symbiotic relationships with bioluminescent bacteria housed in specialized cavities. The host supplies nutrients and shelter, while the microbes provide continuous illumination. Studying how these hosts regulate bacterial populations—and how enzymes like luciferase achieve such extraordinary energy efficiency—has inspired breakthroughs ranging from non-toxic medical imaging markers to low-energy biosensor technologies.'
            }
          ]
        },
        'P2': {
          id: 'P2',
          category: 'Environmental History',
          title: 'The Little Ice Age and Agricultural Adaptation in Early Modern Europe',
          paragraphs: [
            {
              num: 1,
              text: 'Between approximately 1300 and 1850, much of the Northern Hemisphere experienced a prolonged period of climatic cooling known as the Little Ice Age. Although it was not a true glacial epoch comparable to the Pleistocene ice ages, average temperatures in Europe dropped by roughly one to two degrees Celsius—enough to advance Alpine glaciers, freeze London’s River Thames during severe winters, and shorten growing seasons by several critical weeks. Climatologists attribute the cooling to a convergence of natural forces, including heightened volcanic activity that injected reflective sulfate aerosols into the stratosphere and periods of unusually low solar output.'
            },
            {
              num: 2,
              text: 'For agrarian societies that depended heavily on single-crop cereal harvests such as wheat and rye, even modest shifts in rainfall and frost timing proved devastating. Wet, cold summers delayed ripening and left grain vulnerable to fungal blight, triggering recurring subsistence crises across sixteenth- and seventeenth-century Europe. Historians once framed the Little Ice Age solely as a chronicle of famine and social unrest. More recent scholarship, however, emphasizes the striking divergence in how different regions weathered the same climatic stress.'
            },
            {
              num: 3,
              text: 'Nowhere was resilience more evident than in the Dutch Republic. Rather than relying exclusively on local grain cultivation, Dutch farmers diversified into dairy production, flax, and high-value horticultural crops while expanding maritime trade networks to import rye from the Baltic region. Equally decisive was the gradual adoption of New World crops—especially the potato—across northern and central Europe during the seventeenth and eighteenth centuries. Because potatoes thrived in cooler, damp soils and produced far more calories per acre than traditional cereals, they cushioned rural populations against harvest failures.'
            },
            {
              num: 4,
              text: 'These agricultural shifts reshaped not only diets but also land tenure and engineering. Communities invested in improved drainage canals, wind-powered pumps, and crop-rotation systems that replaced fallow fields with nitrogen-fixing clover and turnips. While the Little Ice Age undeniably inflicted severe hardship on vulnerable populations, it also acted as a catalyst for agronomic innovation and integrated commodity markets—laying foundations for Europe’s later agricultural revolution.'
            }
          ]
        }
      },
      questions: [
        {
          id: 'R1',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 1,
          prompt: 'What is the main purpose of the passage?',
          options: [
            'To explain why photosynthesis cannot occur below 200 meters.',
            'To describe the chemistry, ecological roles, and scientific value of deep-sea bioluminescence.',
            'To compare the hunting techniques of dragonfish and anglerfish.',
            'To argue that bioluminescent bacteria are replacing artificial lighting.'
          ],
          correct: 1,
          explanation: 'Teks membahas reaksi biokimia bioluminesensi (Par. 1), spektrum cahaya & strategi berburu (Par. 2), fungsi pertahanan (Par. 3), serta simbiosis dan manfaatnya bagi sains modern (Par. 4).'
        },
        {
          id: 'R2',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 1,
          prompt: 'According to paragraph 1, how does bioluminescence differ from incandescent light bulbs?',
          options: [
            'Bioluminescence requires sunlight to initiate its reaction.',
            'Bioluminescence converts almost all of its energy into light rather than heat.',
            'Incandescent bulbs produce cooler light in deep-sea pressure.',
            'Bioluminescence can only function in the absence of oxygen.'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menyatakan: "Unlike incandescent bulbs, which waste most of their energy as heat, bioluminescent reactions convert nearly one hundred percent of their chemical energy directly into cold light."'
        },
        {
          id: 'R3',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 2,
          prompt: 'Why is red bioluminescence advantageous for the loosejaw dragonfish?',
          options: [
            'Red light travels farther through seawater than blue light.',
            'Red light attracts symbiotic bacteria directly to its eyes.',
            'Most deep-sea creatures cannot detect red wavelengths.',
            'Red light camouflages the fish’s silhouette from below.'
          ],
          correct: 2,
          explanation: 'Paragraf 2 menyebutkan bahwa sebagian besar ikan laut dalam "are functionally blind to red wavelengths", sehingga lampu merah dragonfish berfungsi sebagai sorotan pribadi yang tidak disadari mangsa maupun predator pesaing.'
        },
        {
          id: 'R4',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 2,
          prompt: 'The word "exploit" in paragraph 2 is closest in meaning to',
          options: [
            'take advantage of',
            'completely repair',
            'gradually avoid',
            'carefully measure'
          ],
          correct: 0,
          explanation: 'Dalam konteks "exploit this sensory limitation", kata "exploit" berarti memanfaatkan secara strategis ("take advantage of").'
        },
        {
          id: 'R5',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 3,
          prompt: 'How does counterillumination protect species like the hatchetfish?',
          options: [
            'By blinding predators with a sudden cloud of glowing mucus.',
            'By disguising their dark outlines against faint light from above.',
            'By emitting high-frequency heat waves that repel squid.',
            'By mimicking the red spotlight of the loosejaw dragonfish.'
          ],
          correct: 1,
          explanation: 'Paragraf 3 menjelaskan bahwa dengan menyesuaikan intensitas dan rona cahaya matahari redup dari atas, photophores di perut mereka menghapus siluet gelap mereka ("erase their own dark silhouettes") saat dilihat dari bawah.'
        },
        {
          id: 'R6',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 3,
          prompt: 'The word "they" in paragraph 3 ("they erase their own dark silhouettes") refers to',
          options: [
            'upward-gazing predators',
            'photophores',
            'creatures that use counterillumination',
            'deep-sea shrimp'
          ],
          correct: 2,
          explanation: 'Kalimat sebelumnya berbunyi: "These creatures possess rows of light-producing organs called photophores along their bellies." Maka "they" merujuk pada makhluk-makhluk pengguna counterillumination tersebut (hatchetfish, lanternfish, dan cumi-cumi).'
        },
        {
          id: 'R7',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 4,
          prompt: 'Which of the following is NOT mentioned in paragraph 4 about symbiotic bioluminescent bacteria?',
          options: [
            'They live inside specialized cavities of certain marine hosts.',
            'They receive nutrients and shelter from the host animal.',
            'They are found in anglerfish and Hawaiian bobtail squid.',
            'They can survive independently only near shallow coral reefs.'
          ],
          correct: 3,
          explanation: 'Opsi A, B, dan C semuanya disebutkan secara eksplisit di Paragraf 4. Tidak ada pernyataan bahwa bakteri tersebut hanya bisa hidup mandiri di terumbu karang dangkal (D).'
        },
        {
          id: 'R8',
          part: 'Passage 1',
          partLabel: 'Bioluminescence',
          passageId: 'P1',
          refParagraph: 4,
          prompt: 'What can be inferred from paragraph 4 about research on bioluminescence?',
          options: [
            'It has practical applications beyond marine biology.',
            'It is limited because luciferase is too toxic for laboratories.',
            'It has failed to explain how hosts control bacterial growth.',
            'It primarily focuses on increasing ocean photosynthesis.'
          ],
          correct: 0,
          explanation: 'Paragraf 4 menyebutkan penelitian ini menginspirasi terobosan seperti penanda pencitraan medis non-toksik ("medical imaging markers") dan biosensor hemat energi—menunjukkan aplikasi praktis di luar biologi laut.'
        },
        {
          id: 'R9',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 1,
          prompt: 'According to paragraph 1, what was one cause of the Little Ice Age?',
          options: [
            'The melting of Pleistocene ice sheets in the Alps.',
            'Volcanic eruptions releasing reflective aerosols into the upper atmosphere.',
            'Over-cultivation of wheat and rye across northern Europe.',
            'A permanent shift in the course of the River Thames.'
          ],
          correct: 1,
          explanation: 'Paragraf 1 menjelaskan dua penyebab alami utama: aktivitas vulkanik yang menyemburkan aerosol sulfat reflektif ke stratosfer serta periode aktivitas matahari (solar output) yang rendah.'
        },
        {
          id: 'R10',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 1,
          prompt: 'Why does the author mention London’s River Thames in paragraph 1?',
          options: [
            'To show that Europe’s climate became colder than the Pleistocene epoch.',
            'To illustrate the concrete impact of a one-to-two-degree drop in temperature.',
            'To explain why British maritime trade stopped completely.',
            'To prove that volcanic ash fell directly onto English cities.'
          ],
          correct: 1,
          explanation: 'Sungai Thames yang membeku (bersama majunya gletser Alpen dan memendeknya musim tanam) dikutip sebagai contoh nyata dampak penurunan suhu rata-rata 1–2°C.'
        },
        {
          id: 'R11',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 2,
          prompt: 'The word "divergence" in paragraph 2 is closest in meaning to',
          options: [
            'difference',
            'agreement',
            'collapse',
            'repetition'
          ],
          correct: 0,
          explanation: '"Striking divergence in how different regions weathered the same climatic stress" berarti perbedaan yang mencolok ("difference") dalam cara tiap wilayah menghadapi tekanan iklim yang sama.'
        },
        {
          id: 'R12',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 2,
          prompt: 'According to paragraph 2, how has historical scholarship on the Little Ice Age changed?',
          options: [
            'Historians now deny that famines occurred during the sixteenth century.',
            'Scholars now highlight varied regional adaptations rather than focusing only on disaster.',
            'Recent studies conclude that fungal blight had no connection to wet summers.',
            'Modern historians believe the cooling period ended before 1600.'
          ],
          correct: 1,
          explanation: 'Dahulu sejarawan hanya melihatnya sebagai catatan kelaparan dan kerusuhan ("solely as a chronicle of famine and social unrest"), namun kajian terbaru menekankan perbedaan ketangguhan dan adaptasi antarwilayah.'
        },
        {
          id: 'R13',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 3,
          prompt: 'How did the Dutch Republic respond effectively to climatic stress?',
          options: [
            'By banning the import of Baltic rye to protect local farmers.',
            'By concentrating exclusively on growing cold-resistant wheat.',
            'By diversifying agricultural output and expanding grain trade networks.',
            'By relocating rural populations away from coastal lowlands.'
          ],
          correct: 2,
          explanation: 'Paragraf 3 menyatakan petani Belanda mendiversifikasi hasil ke produk susu, rami, dan hortikultura bernilai tinggi sekaligus memperluas perdagangan maritim untuk mengimpor gandum hitam (rye) dari Baltik.'
        },
        {
          id: 'R14',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 3,
          prompt: 'Why did the potato help stabilize rural European populations?',
          options: [
            'It grew well in cool, damp conditions and yielded high calories per acre.',
            'It required less labor to harvest than clover or turnips.',
            'It could be stored indefinitely without drying or drainage.',
            'It was immune to every form of plant disease.'
          ],
          correct: 0,
          explanation: 'Paragraf 3 menyebutkan: "Because potatoes thrived in cooler, damp soils and produced far more calories per acre than traditional cereals, they cushioned rural populations against harvest failures."'
        },
        {
          id: 'R15',
          part: 'Passage 2',
          partLabel: 'Little Ice Age',
          passageId: 'P2',
          refParagraph: 4,
          prompt: 'Which of the following best describes the author’s conclusion in paragraph 4?',
          options: [
            'Technological advances completely prevented suffering during the Little Ice Age.',
            'Agricultural adaptations spurred by the cooling period helped pave the way for future progress.',
            'Wind-powered pumps were ineffective without Baltic grain imports.',
            'Europe’s agricultural revolution caused the end of the Little Ice Age.'
          ],
          correct: 1,
          explanation: 'Kalimat penutup menegaskan bahwa meski menimbulkan kesulitan berat, Little Ice Age menjadi katalis inovasi agronomi dan pasar komoditas terpadu yang meletakkan dasar bagi revolusi pertanian Eropa berikutnya.'
        }
      ]
    }
  ]
};

