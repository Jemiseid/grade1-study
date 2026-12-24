(function () {
  'use strict';

  window.GRADE3_APP.registerBook({
    id: 'english',
    order: 7,
    category: 'core',
    isBilingual: true,
    title: 'እንግሊዝኛ (English)',
    englishTitle: 'English for Ethiopia — Student\'s Book — Grade 3',
    subtitle: 'የእንግሊዝኛ መጽሐፍ (በሁለት ቋንቋ — እንግሊዝኛ + አማርኛ)',
    sourcePdf: 'Text books/ENGLISH 3 UPDATED.pdf',
    examPdf: 'Test,exam and worksheet/English ፈተና.pdf',
    icon: '🔤',
    color: '#1d4ed8',
    totalPages: 140,
    chapters: [
      // =========================================================================
      // Unit 1: MY SCHOOL (ትምህርት ቤቴ — Book pp. 1–20)
      // =========================================================================
      {
        id: 'english-u1',
        number: 1,
        title: 'Unit 1: MY SCHOOL (ትምህርት ቤቴ)',
        englishTitle: 'Unit 1: MY SCHOOL',
        pageRange: 'ገጽ 1–20',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 1–7) — "My School", urban vs. rural schools',
          'Section Two: Speaking (ገጽ 8–10) — Naming school objects & locations',
          'Section Three: Reading (ገጽ 11–14) — "School" (gate, library, café, laboratory)',
          'Section Four: Vocabulary (ገጽ 14–15) — Pronunciation & classroom/lab tools',
          'Section Five: Grammar (ገጽ 16–19) — May / Can / Could, Capital & Small letters, Full Stop & Question Mark',
          'Section Six: Writing (ገጽ 19–20) — Spelling & sentence construction'
        ],
        part1: {
          objectives: [
            'Name classroom objects, school facilities, and laboratory tools in English with their uses (የክፍል ዕቃዎችን፣ የትምህርት ቤት መገልገያ ተቋማትንና የቤተ-ሙከራ ዕቃዎችን በእንግሊዝኛ መሰየምና ጥቅማቸውን መግለጽ)።',
            'Ask and answer questions about school objects and locations ("What is this?", "Where is...?", "What is ... used for?") (ስለ ትምህርት ቤት ዕቃዎችና ቦታዎች መጠየቅና መመለስ)።',
            'Use May, Can, and Could correctly to ask for and give permission (ፈቃድ ለመጠየቅና ለመስጠት May፣ Can እና Couldን በትክክል መጠቀም)።',
            'Apply English Capital Letters, Small Letters, Full Stop (.), and Question Mark (?) accurately (የእንግሊዝኛ ትልቅና ትንሽ ፊደላትን፣ ነጥብና የጥያቄ ምልክትን በትክክል መጠቀም)።'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — pp. 1–7) — Classroom/school objects, "My School" listening story, Rural vs. Urban schools',
            'Section Two: Speaking (መናገር — pp. 8–10) — Reading aloud object names, School map locations, Uses of classroom objects',
            'Section Three: Reading (ንባብ — pp. 11–14) — Reading passage "School", School facilities & 12 classroom/laboratory tools',
            'Section Four: Vocabulary (ቃላት — pp. 14–15) — Pronunciation, Spelling pictured objects & Contextual words (wide, loving, charging, teaches, located, chalk kit)',
            'Section Five: Grammar (ሰዋስው — pp. 16–19) — Asking/Offering Permission (May, Can, Could), Capital & Small Letters, Full Stop (.) & Question Mark (?)',
            'Section Six: Writing (ጽሕፈት — pp. 19–20) — Spelling classroom objects & 4-word sentence construction'
          ],
          keyTerms: [
            { term: 'School Community (የትምህርት ቤት ማኅበረሰብ)', definition: 'Students, teachers, and other administrative staff who make up a school (ተማሪዎች፣ መምህራን እና ሌሎች የአስተዳደር ሠራተኞች)።' },
            { term: 'Laboratory (ቤተ-ሙከራ)', definition: 'A school room that has chemicals and is used for making science experiments (ኬሚካሎች ያሉበትና የሳይንስ ሙከራዎች የሚሠሩበት ክፍል)።' },
            { term: 'Library (ቤተ-መጻሕፍት)', definition: 'A place in a school that has books for students to read and study (ተማሪዎች መጽሐፍትን የሚያነቡበትና የሚያጠኑበት ክፍል)።' },
            { term: 'Hall (አዳራሽ)', definition: 'A big room at school used for meetings (በትምህርት ቤት ውስጥ ለስብሰባ የሚያገለግል ትልቅ አዳራሽ)።' },
            { term: 'Café (ካፌ / ሻይ ቤት)', definition: 'A place at school where people drink tea, milk, or eat snacks (በትምህርት ቤት ውስጥ ሻይ፣ ወተት ወይም ምግብ የሚወሰድበት ቦታ)።' },
            { term: 'Rest-room / Toilet (መጸዳጃ ቤት)', definition: 'A room at school for washing hands and using the toilet (የትምህርት ቤት መጸዳጃ ቤት — ለወንድና ለሴት የተለየ)።' },
            { term: 'Main Gate (ዋና መግቢያ በር)', definition: 'The main entrance door of a school compound (የትምህርት ቤቱ ዋና መግቢያ በር)።' },
            { term: 'Flask (ፍላስክ / የኬሚካል ብርሌ)', definition: 'A laboratory glass container used to put and store chemicals for a long time (ኬሚካሎችን ለረጅም ጊዜ ለማስቀመጥ የሚያገለግል የቤተ-ሙከራ ዕቃ)።' },
            { term: 'Funnel (ማንቆርቆሪያ / ፈነል)', definition: 'A cone-shaped tool used to pour liquid/oil into a small container (ዘይት ወይም ፈሳሽ ወደ ትንሽ ዕቃ ለማፍሰስ የሚያገለግል መሣሪያ)።' },
            { term: 'Protractor (ፕሮትራክተር)', definition: 'An instrument used for measuring angles (ማዕዘኖችን / angles ለመለካት የሚያገለግል መሣሪያ)።' },
            { term: 'Set Squares (ሴት ስኩዌር / ባለሦስት ማዕዘን ማስመሪያ)', definition: 'Triangular rulers used to draw straight lines and triangles (መስመሮችንና ሦስት ማዕዘኖችን ለመሳል የሚያገለግል ማስመሪያ)።' },
            { term: 'Clip / Scotch Tape (ክሊፕ / ስኮች ቴፕ)', definition: 'Clip holds hand-outs/papers together (ወረቀቶችን አንድ ላይ ለመያዝ); Scotch tape sticks pictures on the wall (ስዕሎችን ግድግዳ ላይ ለመለጠፍ)።' }
          ],
          examHighlights: [
            'School Facilities & Uses (በፈተና በተደጋጋሚ የሚጠየቁ)፦ Laboratories → making experiments / have chemicals; Libraries → reading books; Halls → meetings; Cafés → drinking tea/milk.',
            'Lab & Classroom Tools (በዑማ አካዳሚ ወርክሽት የወጡ!)፦ Funnel (pour oil into a small container), Flask (put/store chemicals for a long time), Set squares (draw lines/triangles), Protractor (measuring angles), Clip (hold hand-outs together), Scotch tape (stick pictures on the wall), Compass (drawing circles).',
            'Permission Grammar (ፈቃድ መጠየቅ)፦ May I...? → Yes, you may / No, you may not (works with ALL singular & plural subjects). Could is MORE formal and polite than Can!',
            'Capital Letters (ትላልቅ ፊደላት)፦ Start of a sentence, Proper nouns (Abay, Ethiopia, India, Japan, Dechassa, Bontu, Sahara, New York), Titles (Doctor Mustefe), Pronoun "I", Months, Holidays, Days!',
            'Punctuation (ሥርዓተ ነጥብ)፦ Full stop (.) at the end of statements; Question mark (?) at the end of ALL questions (Will you...?, Can I...?, Who are...?).'
          ]
        },
        part2: {
          sections: [
            {
              heading: 'Section One: Listening — Classroom Objects & "My School" (ማዳመጥ — ገጽ 1–7)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Classroom & School Objects (የክፍልና የትምህርት ቤት ዕቃዎች — pp. 1–2)',
                  items: [
                    { en: 'Sports Kit', am: 'የስፖርት ዕቃዎች ስብስብ (ኳስ፣ ጫማ፣ መለያ፣ ወዘተ)' },
                    { en: 'White board', am: 'ነጭ ሰሌዳ (በማርከር የሚጻፍበት)' },
                    { en: 'Ventilator', am: 'ቬንትሌተር / አየር ማናፈሻ (ማቀዝቀዣ ፋን)' },
                    { en: 'Duster', am: 'ዳስተር / የሰሌዳ ማጥፊያ' },
                    { en: 'Arm chair', am: 'የእጅ መደገፊያና መጻፊያ ያለው የክፍል ወንበር' },
                    { en: 'Football / Playground / Flag / Table / Chair', am: 'እግር ኳስ / መጫወቻ ሜዳ / ሰንደቅ ዓላማ / ጠረጴዛ / ወንበር' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Listening Story "My School" Key Vocabulary (የማዳመጥ ታሪክ ቁልፍ ቃላት — pp. 3–5)',
                  items: [
                    { en: 'Kits = container or bag', am: 'ኪት / ቦርሳ — ዕቃዎችን (ለምሳሌ ጠመኔ — chalk kits) የሚይዝ ዕቃ/ቦርሳ' },
                    { en: 'Urban area (town / city school)', am: 'የከተማ ትምህርት ቤት — ትልቅ ባለ ፎቅ ሕንፃ፣ መጫወቻ ሜዳና የተሟላ መገልገያ ያለው' },
                    { en: 'Rural area (countryside school)', am: 'የገጠር ትምህርት ቤት — በገጠር አካባቢ የሚገኝ አነስተኛ ትምህርት ቤት' },
                    { en: 'Double story building', am: 'ባለ ሁለት ፎቅ ሕንፃ' }
                  ]
                },
                {
                  type: 'callout',
                  variant: 'info',
                  title: 'Describing Your School Model (ስለ ትምህርት ቤትህ መናገሪያ ናሙና — p. 6)',
                  text: 'I am a grade 3 student. The name of my school is ___. It is located in ___. The name of the director is ___. I go to school at 2:00 local time with my classmates and come back at 9:00 local time. Back from school, I study the notes in my exercise book. (እኔ የ3ኛ ክፍል ተማሪ ነኝ፤ የትምህርት ቤቴ ስም ___ ነው፤ የሚገኘው ___ ነው፤ ከክፍል ጓደኞቼ ጋር ወደ ት/ቤት እሄዳለሁ፤ ስመለስ ደብተሬን አጠናለሁ።)'
                }
              ]
            },
            {
              heading: 'Section Two: Speaking — Objects, Locations & Uses (መናገር — ገጽ 8–10)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Speaking Dialogues & School Locations (ምልልሶችና የት/ቤት ክፍሎች አቀማመጥ — pp. 8–9)',
                  items: [
                    { en: 'Garden / Plugs / Desk / Table / White board', am: 'የአትክልት ስፍራ / የኤሌክትሪክ ሶኬት-መሰኪያ / ዴስክ (መጻፊያ ወንበር) / ጠረጴዛ / ነጭ ሰሌዳ' },
                    { en: 'Q: What is this? — A: This is a desk / table / garden / white board.', am: 'ጥያቄ፡ ይህ ምንድን ነው? — መልስ፡ ይህ ዴስክ / ጠረጴዛ / የአትክልት ስፍራ / ነጭ ሰሌዳ ነው።' },
                    { en: 'Where is the library? — It is between Classroom 2 and Classroom 3.', am: 'ቤተ-መጻሕፍቱ የት ነው? — በክፍል 2 እና በክፍል 3 መካከል ነው (ገጽ 9 ካርታ)።' },
                    { en: 'Where is the staffroom? — It is next to Classroom 1 (opposite Classroom 2).', am: 'የመምህራን ማረፊያ ክፍል የት ነው? — ከክፍል 1 አጠገብ (ከክፍል 2 ፊት ለፊት) ነው።' },
                    { en: 'Where is the director\'s office? — It is next to the Main Entrance.', am: 'የርዕሰ-መምህሩ ቢሮ የት ነው? — ከዋናው መግቢያ በር አጠገብ ነው።' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Asking Uses of Classroom Objects ("What is a ... used for?" — p. 10)',
                  items: [
                    { en: 'What is a chair used for? → A chair is used for sitting on.', am: 'ወንበር ለምን ያገለግላል? → ወንበር ለመቀመጥ ያገለግላል።' },
                    { en: 'What is a table used for? → A table is used for writing and putting books on.', am: 'ጠረጴዛ ለምን ያገለግላል? → ጠረጴዛ ለመጻፍና መጽሐፍትን ለማስቀመጥ ያገለግላል።' },
                    { en: 'What is a window used for? → A window is used for letting fresh air and light into the room.', am: 'መስኮት ለምን ያገለግላል? → መስኮት ንጹሕ አየርና ብርሃን ወደ ክፍል እንዲገባ ያገለግላል።' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Three: Reading — "School" & Laboratory/Classroom Tools (ንባብ — ገጽ 11–14)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: "School" (ምንባብ፡ «ትምህርት ቤት» — p. 12)',
                  text: 'English: At school we learn. Students, teachers, and other administrative staff make up the school\'s community. It is a place of getting education. At school, we find laboratories, libraries, halls, cafés, and rest-rooms. Laboratories have chemicals. Libraries have books. Halls are used for meeting. We drink tea at cafés. A school can have many gates. But one of these gates is a main gate.<br><br><b>የአማርኛ ትርጉም፡</b> በትምህርት ቤት እንማራለን። ተማሪዎች፣ መምህራን እና ሌሎች የአስተዳደር ሠራተኞች የትምህርት ቤቱን ማኅበረሰብ ይመሠርታሉ። ትምህርት ቤት ትምህርት የምናገኝበት ቦታ ነው። በትምህርት ቤት ውስጥ ቤተ-ሙከራዎች (laboratories)፣ ቤተ-መጻሕፍት (libraries)፣ አዳራሾች (halls)፣ ካፌዎች (cafés) እና መጸዳጃ ቤቶች (rest-rooms) ይገኛሉ። ቤተ-ሙከራዎች ኬሚካሎች አሏቸው። ቤተ-መጻሕፍት መጽሐፍት አሏቸው። አዳራሾች ለስብሰባ ያገለግላሉ። በካፌዎች ሻይ እንጠጣለን። አንድ ትምህርት ቤት ብዙ በሮች ሊኖሩት ይችላል፤ ነገር ግን አንዱ ዋና መግቢያ በር (main gate) ነው።'
                },
                {
                  type: 'table',
                  title: 'School Facilities and Their Uses (የትምህርት ቤት መገልገያ ተቋማትና ጥቅማቸው — Activity 5, p. 13)',
                  headers: ['Facility (እንግሊዝኛ)', 'አማርኛ ትርጉም', 'Used for (ጥቅሙ)'],
                  rows: [
                    ['Laboratories', 'ቤተ-ሙከራዎች', 'for making experiments (የሳይንስ ሙከራ ለመሥራት / ኬሚካሎች ያሉበት)'],
                    ['Library', 'ቤተ-መጻሕፍት', 'for reading books (መጽሐፍትን ለማንበብ)'],
                    ['Café', 'ካፌ / ሻይ ቤት', 'for drinking tea / milk (ሻይ ወይም ወተት ለመጠጣት)'],
                    ['Halls', 'አዳራሾች', 'for meetings (ለስብሰባ)'],
                    ['Rest-rooms', 'መጸዳጃ ቤቶች', 'for toilet / washing (ለመጸዳጃ አገልግሎት — 2 ዓይነት፡ የወንድና የሴት)'],
                    ['Main Gate', 'ዋና መግቢያ በር', 'for entering and leaving the school (ወደ ት/ቤት ለመግባትና ለመውጣት)']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: '12 Classroom & Laboratory Tools (12 የክፍልና የቤተ-ሙከራ ዕቃዎች — Activity 7–8, pp. 13–14 — በፈተና ወሳኝ!)',
                  items: [
                    { en: 'a) Blackboard', am: 'ጥቁር ሰሌዳ — መምህር በጠመኔ የሚጽፍበት' },
                    { en: 'b) Protractor', am: 'ፕሮትራክተር — ማዕዘኖችን (angles) ለመለካት የሚያገለግል መሣሪያ' },
                    { en: 'c) Scotch tape', am: 'ስኮች ቴፕ / ማጣበቂያ — ስዕሎችን ግድግዳ ላይ ለመለጠፍ' },
                    { en: 'd) Test tube', am: 'ቴስት ቲዩብ (የሙከራ ቱቦ) — በቤተ-ሙከራ ውስጥ ኬሚካል ለመሞከሪያ' },
                    { en: 'e) Desk', am: 'ዴስክ / መጻፊያ ወንበር — ደብተር የምናስቀምጥበትና የምንጽፍበት' },
                    { en: 'f) Set squares', am: 'ሴት ስኩዌር — ቀጥታ መስመሮችንና ሦስት ማዕዘኖችን ለመሳል' },
                    { en: 'g) Clip', am: 'ክሊፕ (የወረቀት መያዣ) — ወረቀቶችን (hand-outs) አንድ ላይ ለመያዝ' },
                    { en: 'h) Flask', am: 'ፍላስክ — ኬሚካሎችን አስቀምጦ ለረጅም ጊዜ ለማቆየት (store chemicals for long time)' },
                    { en: 'i) Teacher', am: 'መምህር — ተማሪዎችን የሚያስተምር' },
                    { en: 'j) Compass', am: 'ኮምፓስ — ክብ (circle) ለመሳል የሚያገለግል መሣሪያ' },
                    { en: 'k) Schoolbag', am: 'የትምህርት ቤት ቦርሳ — መጽሐፍትንና ደብተሮችን ለመያዝ' },
                    { en: 'l) Funnel', am: 'ፈነል / ማንቆርቆሪያ — ዘይት ወይም ፈሳሽ ወደ ትንሽ ዕቃ ለማፍሰስ (pour oil into a small container)' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Four: Vocabulary — Contextual Words (ቃላት — ገጽ 14–15)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Unit 1 Vocabulary Box (Activity 3, p. 15)',
                  items: [
                    { en: 'loving', am: 'አፍቃሪ / ተወዳጅ — I have a very loving mother. (በጣም አፍቃሪ እናት አለችኝ።)' },
                    { en: 'teaches', am: 'ያስተምራል / ታስተምራለች — English teacher teaches very well. (የእንግሊዝኛ መምህር በጣም ጥሩ ያስተምራል።)' },
                    { en: 'wide', am: 'ሰፊ — Our classroom is very wide. (ክፍላችን በጣም ሰፊ ነው።)' },
                    { en: 'charging', am: 'ቻርጅ እያደረገ (ኃይል እየሞላ) — My phone is not charging today. (ስልኬ ዛሬ ቻርጅ እያደረገ አይደለም።)' },
                    { en: 'located', am: 'የሚገኝ — My house is located near my school. (ቤቴ ከትምህርት ቤቴ አቅራቢያ ይገኛል።)' },
                    { en: 'chalk kit', am: 'የጠመኔ ሳጥን / ዕቃ — All teachers have chalk kit with them. (ሁሉም መምህራን የጠመኔ ዕቃ ይይዛሉ።)' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Five: Grammar — Permission, Capital Letters & Punctuation (ሰዋስው — ገጽ 16–19)',
              blocks: [
                {
                  type: 'definition',
                  term: '1. Asking for & Offering Permission: May / Can / Could (ፈቃድ መጠየቅና መስጠት — pp. 16–17)',
                  text: '<b>May:</b> Used to ask for and give permission with ALL singular and plural subjects (ለነጠላም ሆነ ለብዙ ቁጥር ባለቤቶች ፈቃድ ለመጠየቅና ለመስጠት ያገለግላል)። Refusal = <b>may not</b> (ፈቃድ ሲከለከል may not እንጠቀማለን)።<br>• May I go out of the class? → Yes, you may. / No, you may not. (ከክፍል ልውጣ? → አዎ ትችላለህ / አይ አትችልም።)<br><b>Can &amp; Could:</b> Also used to ask for permission (ፈቃድ ለመጠየቅ ያገለግላሉ)። <b>Could</b> is MORE formal and polite than <b>Can</b> (Could ከCan ይበልጥ መደበኛና ትሕትና የተሞላበት ነው)።<br>• Can I ask a question, please? (እባክህ ጥያቄ ልጠይቅ?)<br>• Could I ask a question, please? (ይበልጥ በትሕትና፡ እባክዎን ጥያቄ ልጠይቅ?)'
                },
                {
                  type: 'list',
                  title: '2. The Use of Capital Letters (ትላልቅ ፊደላትን መቼ እንጠቀማለን? — p. 18)',
                  ordered: true,
                  items: [
                    'To start a sentence (ዓረፍተ ነገር ሲጀመር) — e.g., <b>R</b>iver Abay originates from Ethiopia.',
                    'To start each first word of a proper noun (የተጸውዖ ስሞች መጀመሪያ፡ የሰው፣ የሀገር፣ የወንዝ፣ የበረሃ ስም) — e.g., Ethiopia, India, Japan, Dechassa, Demitu, Nejo, Bontu, Mohammed, New York, Sahara, Kejela, Jet.',
                    'To start a title (የማዕረግ ስሞች) — e.g., <b>D</b>octor <b>M</b>ustefe.',
                    'To write the pronoun "I" (የ«እኔ» ተውላጠ-ስም «I» ሁልጊዜ በትልቁ ይጻፋል) — e.g., Yesterday <b>I</b> went...',
                    'To start names of locations, events, periods, family relationships, months, holidays, and days (የቦታዎች፣ የበዓላት፣ የወራትና የቀናት ስሞች) — e.g., Monday, September, New Year.'
                  ]
                },
                {
                  type: 'definition',
                  term: '3. Full Stop (.) and Question Mark (?) (ነጥብ እና የጥያቄ ምልክት — p. 19)',
                  text: 'We use a <b>full stop / period (.)</b> at the end of most statements (በመደበኛ ዓረፍተ ነገሮች መጨረሻ ነጥብ <b>.</b> እናደርጋለን) — e.g., <i>I respect all my classmates.</i><br>We use a <b>question mark (?)</b> at the end of ALL questions (በሁሉም የጥያቄ ዓረፍተ ነገሮች መጨረሻ የጥያቄ ምልክት <b>?</b> እናደርጋለን) — e.g., <i>What is your name?</i>'
                }
              ]
            },
            {
              heading: 'Section Six: Writing — Spelling & 4-Word Sentences (ጽሕፈት — ገጽ 19–20)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Spelling Completion & 4-Word Sentences (የፊደል ማሟላትና ባለ 4 ቃል ዓረፍተ ነገሮች — p. 20)',
                  items: [
                    { en: '1. d_re_to_ → director  |  2. c_as_room → classroom', am: '1. ርዕሰ-መምህር (director) | 2. የመማሪያ ክፍል (classroom)' },
                    { en: '3. de_k → desk  |  4. p_ri_d → period', am: '3. ዴስክ (desk) | 4. ክፍለ-ጊዜ / ነጥብ (period)' },
                    { en: 'I have a ruler. / I use a compass.', am: 'ማስመሪያ አለኝ። / ኮምፓስ እጠቀማለሁ። (እያንዳንዱ 4 ቃላት)' },
                    { en: 'This is a whiteboard. / I carry lunch bag.', am: 'ይህ ነጭ ሰሌዳ ነው። / የምሳ ቦርሳ እይዛለሁ።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            { question: 'Sec 3 Act 6 (Sentence Reordering): 1) Milk/drink/at/café/we/a/  |  2) Experiment/used/are/laboratories/for/making  |  3) Rest rooms/two/are/there/types/of/', answer: '1) We drink milk at a café. (በካፌ ውስጥ ወተት እንጠጣለን።) | 2) Laboratories are used for making experiments. (ቤተ-ሙከራዎች ሙከራ ለመሥራት ያገለግላሉ።) | 3) There are two types of rest rooms. (ሁለት ዓይነት መጸዳጃ ቤቶች አሉ።)' },
            { question: 'Sec 3 Act 7 (Tool Gap-Fill): 1) I ___ my pictures on the wall. 2) Use ___ to pour the oil into the small container. 3) Put the chemicals in the ___ and store it for long time. 4) I held all hand-outs together using ___. 5) Use ___ and draw the lines. 6) An instrument for measuring angles is called ___. 7) Put your exercise book on your ___ and stand up! 8) In our school we have excellent ___ and student relationship.', answer: '1) stick (using scotch tape) | 2) funnel (ማንቆርቆሪያ) | 3) flask (ፍላስክ) | 4) clip (ክሊፕ) | 5) set squares (ሴት ስኩዌር) | 6) protractor (ፕሮትራክተር) | 7) desk (ዴስክ) | 8) teacher (መምህር)' },
            { question: 'Sec 4 Act 3 (Vocabulary Gap-Fill): 1) I have a very ___ mother. 2) English teacher ___ very well. 3) Our classroom is very ___. 4) My phone is not ___ today. 5) My house is ___ near my school. 6) All teachers have ___ with them.', answer: '1) loving | 2) teaches | 3) wide | 4) charging | 5) located | 6) chalk kit' },
            { question: 'Sec 5 Act 4 (Capitalization, p. 18): Correct capitalization in all 10 sentences (river Abay..., india..., japan..., dechassa..., bontu..., mohammed..., doctor mustefe..., new york..., sahara..., kejela/jet...).', answer: '1) River Abay originates from Ethiopia. | 2) India is the biggest democratic country in the world. | 3) I love to visit Japan. | 4) Dechassa and Demitu have moved to Nejo. | 5) Do you know where Bontu lives? | 6) Mohammed wants to be a doctor. | 7) Yesterday I went to see Doctor Mustefe. | 8) My brother and his family live in New York. | 9) Sahara is the largest desert. | 10) Kejela has a pet named Jet.' },
            { question: 'Sec 5 Act 5 (Punctuation, p. 19): Put (.) or (?) at the end of: 1) We ate a nice breakfast  2) Will you go to school tomorrow  3) Tell your father to buy you a textbook  4) Can I use your pen  5) Who are some of the famous athletes in Ethiopia', answer: '1) . (መደበኛ ዓረፍተ ነገር) | 2) ? (ጥያቄ) | 3) . (ትዕዛዝ/መደበኛ) | 4) ? (የፈቃድ ጥያቄ) | 5) ? (ጥያቄ)' }
          ]
        },
        part3: {
          title: 'Unit 1 Full Practice Exam — MY SCHOOL (33 Questions)',
          instructions: 'Answer all sections in English. Parents can click "🌐 የአማርኛ ትርጉም አሳይ" on any question to see the Amharic translation, then click "ፈተናውን አርም እና ውጤት አሳይ".',
          trueFalse: [
            {
              id: 'eng-u1-tf1',
              statement: '1. Students, teachers, and administrative staff make up the school\'s community.',
              amTranslation: 'ተማሪዎች፣ መምህራን እና የአስተዳደር ሠራተኞች የትምህርት ቤቱን ማኅበረሰብ ይመሠርታሉ።',
              answer: true,
              explanation: 'በምንባቡ «School» (ገጽ 12) ላይ በቀጥታ እንደተገለጸው የትምህርት ቤት ማኅበረሰብ ተማሪዎችን፣ መምህራንንና የአስተዳደር ሠራተኞችን ያካትታል።'
            },
            {
              id: 'eng-u1-tf2',
              statement: '2. Laboratories are used for drinking tea and coffee.',
              amTranslation: 'ቤተ-ሙከራዎች (Laboratories) ሻይና ቡና ለመጠጣት ያገለግላሉ።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! ቤተ-ሙከራዎች (Laboratories) ኬሚካሎች ያሉባቸውና የሳይንስ ሙከራ የሚሠራባቸው ናቸው፤ ሻይ የምንጠጣው በካፌ (café) ነው።'
            },
            {
              id: 'eng-u1-tf3',
              statement: '3. "Could" is more formal and polite than "Can" when asking for permission.',
              amTranslation: 'ፈቃድ ስንጠይቅ «Could» ከ«Can» ይበልጥ መደበኛ እና ትሕትና የተሞላበት ነው።',
              answer: true,
              explanation: 'በገጽ 17 ሰዋስው ሳጥን መሠረት «Could is more formal and polite than can» ስለሚል True ነው።'
            },
            {
              id: 'eng-u1-tf4',
              statement: '4. We use a full stop (.) at the end of all questions in English.',
              amTranslation: 'በእንግሊዝኛ በሁሉም የጥያቄ ዓረፍተ ነገሮች መጨረሻ ነጥብ (.) እንጠቀማለን።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! በጥያቄዎች መጨረሻ የምንጠቀመው የጥያቄ ምልክት (?) እንጂ ነጥብ (.) አይደለም።'
            },
            {
              id: 'eng-u1-tf5',
              statement: '5. "May / may not" can be used with both singular and plural subjects.',
              amTranslation: '«May / may not» ለነጠላም ሆነ ለብዙ ቁጥር ባለቤቶች ያገለግላሉ።',
              answer: true,
              explanation: 'በገጽ 16 ሰዋስው ሕግ መሠረት may/may not ከሁሉም ነጠላና ብዙ ቁጥር ባለቤቶች ጋር ይሠራል።'
            },
            {
              id: 'eng-u1-tf6',
              statement: '6. A protractor is used for measuring angles.',
              amTranslation: 'ፕሮትራክተር (protractor) ማዕዘኖችን ለመለካት ያገለግላል።',
              answer: true,
              explanation: 'Protractor ማዕዘን መለኪያ መሣሪያ ነው (ገጽ 14)። (ለልጅ፡ ፕሮትራክተር = ማዕዘን መለኪያ ነው።)'
            },
            {
              id: 'eng-u1-tf7',
              statement: '7. We use a question mark (?) at the end of statements and a full stop (.) at the end of questions.',
              amTranslation: 'በዓረፍተ ነገሮች መጨረሻ የጥያቄ ምልክት (?)፣ በጥያቄዎች መጨረሻ ደግሞ ነጥብ (.) እንጠቀማለን።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! በዓረፍተ ነገሮች መጨረሻ ነጥብ (.)፣ በጥያቄዎች መጨረሻ ደግሞ የጥያቄ ምልክት (?) እንጠቀማለን። (ለልጅ፡ ጥያቄ ምልክት ለጥያቄ፣ ነጥብ ለዓረፍተ ነገር።)'
            }
          ],
          matching: {
            instruction: 'Match each school facility or tool in Column "A" with its correct use in Column "B".',
            amTranslation: 'በአምድ «A» ያሉትን የትምህርት ቤት ተቋማትና መሣሪያዎች በአምድ «B» ካለው ጥቅማቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u1-m1', text: '6. Library', correctMatch: 'C' },
              { id: 'eng-u1-m2', text: '7. Hall', correctMatch: 'E' },
              { id: 'eng-u1-m3', text: '8. Funnel', correctMatch: 'A' },
              { id: 'eng-u1-m4', text: '9. Flask', correctMatch: 'D' },
              { id: 'eng-u1-m5', text: '10. Protractor', correctMatch: 'B' },
              { id: 'eng-u1-m6', text: '11. Café', correctMatch: 'F' },
              { id: 'eng-u1-m7', text: '12. Main Gate', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'used to pour oil or liquid into a small container' },
              { letter: 'B', text: 'an instrument used for measuring angles' },
              { letter: 'C', text: 'a place at school that has books for reading' },
              { letter: 'D', text: 'used to put and store chemicals for a long time' },
              { letter: 'E', text: 'used for holding meetings' },
              { letter: 'F', text: 'used for drinking tea or milk' },
              { letter: 'G', text: 'used for entering and leaving the school' }
            ],
            explanation: 'Library = መጽሐፍት ማንበቢያ (C)፣ Hall = መሰብሰቢያ (E)፣ Funnel = ዘይት/ፈሳሽ ማንቆርቆሪያ (A)፣ Flask = ኬሚካል ማስቀመጫ (D)፣ Protractor = ማዕዘን መለኪያ (B)፣ Café = ሻይ/ወተት መጠጫ (F)፣ Main Gate = መግቢያ/መውጫ (G)።'
          },
          multipleChoice: [
            {
              id: 'eng-u1-mc1',
              question: '11. When do we use capital letters in English?',
              amTranslation: 'በእንግሊዝኛ ትላልቅ ፊደላትን (Capital Letters) መቼ እንጠቀማለን?',
              options: [
                { letter: 'A', text: 'to start a sentence' },
                { letter: 'B', text: 'to write the pronoun "I"' },
                { letter: 'C', text: 'to start a proper noun (like Ethiopia or Abay)' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'ሦስቱም (ዓረፍተ ነገር ሲጀመር፣ ተውላጠ-ስም «I» እና የተጸውዖ ስሞች) በትልቁ ስለሚጻፉ መልሱ «D. All» ነው።'
            },
            {
              id: 'eng-u1-mc2',
              question: '12. ________ I go out of the class, teacher? — Yes, you may.',
              amTranslation: 'መምህር፣ ከክፍል ________ ልውጣ? — አዎ ትችላለህ።',
              options: [
                { letter: 'A', text: 'May' },
                { letter: 'B', text: 'Is' },
                { letter: 'C', text: 'Are' },
                { letter: 'D', text: 'Does' }
              ],
              answer: 'A',
              explanation: 'መልሱ «Yes, you may» ስለሆነ የፈቃድ ጥያቄው በ«May» መጀመር አለበት (May I...?)።'
            },
            {
              id: 'eng-u1-mc3',
              question: '13. Which sentence is correctly punctuated with a question mark?',
              amTranslation: 'የጥያቄ ምልክት (?) በትክክል የተደረገበት ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'We ate a nice breakfast?' },
                { letter: 'B', text: 'Will you go to school tomorrow?' },
                { letter: 'C', text: 'I respect all my classmates?' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'B',
              explanation: '«Will you go to school tomorrow?» የጥያቄ ዓረፍተ ነገር ስለሆነ የጥያቄ ምልክት (?) የሚገባው ለ«B» ብቻ ነው።'
            },
            {
              id: 'eng-u1-mc4',
              question: '14. Which tool is used to hold all hand-outs and papers together?',
              amTranslation: 'ወረቀቶችን (hand-outs) አንድ ላይ ለመያዝ የሚያገለግለው መሣሪያ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Funnel' },
                { letter: 'B', text: 'Clip' },
                { letter: 'C', text: 'Ventilator' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'በገጽ 14 (Activity 7 #4) መሠረት «I held all hand-outs together using clip» ስለሚል መልሱ «B. Clip» ነው።'
            },
            {
              id: 'eng-u1-mc5',
              question: '15. Which sentence has the CORRECT capitalization?',
              amTranslation: 'ትላልቅ ፊደላትን (Capitalization) በትክክል የተጠቀመው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'river abay originates from ethiopia.' },
                { letter: 'B', text: 'River Abay originates from Ethiopia.' },
                { letter: 'C', text: 'River abay originates from ethiopia.' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'ዓረፍተ ነገር መጀመሪያ (River) እና የተጸውዖ ስሞች (Abay, Ethiopia) በትልቁ መጻፍ አለባቸው።'
            },
            {
              id: 'eng-u1-mc6',
              question: '16. What is a "set square" used for?',
              amTranslation: '«Set square» (ባለሦስት ማዕዘን ማስመሪያ) ለምን ያገለግላል?',
              options: [
                { letter: 'A', text: 'to draw straight lines and triangles' },
                { letter: 'B', text: 'to pour oil into a bottle' },
                { letter: 'C', text: 'to erase the blackboard' },
                { letter: 'D', text: 'to drink tea' }
              ],
              answer: 'A',
              explanation: 'በገጽ 14 እና በዑማ አካዳሚ ወርክሽት መሠረት Set square ቀጥታ መስመሮችንና ሦስት ማዕዘኖችን ለመሳል ያገለግላል።'
            },
            {
              id: 'eng-u1-mc7',
              question: '17. My house is ________ near my school.',
              amTranslation: 'ቤቴ ከትምህርት ቤቴ አቅራቢያ ________ (ይገኛል)።',
              options: [
                { letter: 'A', text: 'charging' },
                { letter: 'B', text: 'located' },
                { letter: 'C', text: 'chalk kit' },
                { letter: 'D', text: 'loving' }
              ],
              answer: 'B',
              explanation: '«Located» ማለት «የሚገኝ» ማለት ስለሆነ «My house is located near my school» ትክክል ነው።'
            },
            {
              id: 'eng-u1-mc8',
              question: '18. Which of the following is a classroom or school object?',
              amTranslation: 'ከሚከተሉት ውስጥ የክፍል ወይም የትምህርት ቤት ዕቃ የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'white board' },
                { letter: 'B', text: 'duster' },
                { letter: 'C', text: 'arm chair' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'ነጭ ሰሌዳ፣ ዳስተር እና ወንበር ሦስቱም የክፍል ዕቃዎች ስለሆኑ መልሱ «D. All» ነው።'
            },
            {
              id: 'eng-u1-mc9',
              question: '19. Which tool is used to pour oil or liquid into a small container?',
              amTranslation: 'ዘይት ወይም ፈሳሽ ወደ ትንሽ ዕቃ ለማፍሰስ የሚያገለግለው መሣሪያ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Funnel' },
                { letter: 'B', text: 'Flask' },
                { letter: 'C', text: 'Protractor' },
                { letter: 'D', text: 'Clip' }
              ],
              answer: 'A',
              explanation: 'Funnel (ማንቆርቆሪያ) ዘይት/ፈሳሽ ወደ ትንሽ ዕቃ ለማፍሰስ ያገለግላል (ገጽ 14)። (ለልጅ፡ ፈነል = ዘይት ማፍሰሻ መሣሪያ።)'
            },
            {
              id: 'eng-u1-mc10',
              question: '20. A student asks: "___ I borrow your eraser?" Teacher: "Yes, you may." Which word fits?',
              amTranslation: 'ተማሪ፡ «___ እርሳስህን ላበድር?» መምህር፡ «አዎ፣ ትችላለህ።» የሚስማማው ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'May' },
                { letter: 'B', text: 'Is' },
                { letter: 'C', text: 'Are' },
                { letter: 'D', text: 'Does' }
              ],
              answer: 'A',
              explanation: 'መልሱ «Yes, you may» ስለሆነ የፈቃድ ጥያቄው በ«May» መጀመር አለበት (May I...?)። (ለልጅ፡ ፈቃድ ስንጠይቅ May እንጠቀማለን።)'
            },
            {
              id: 'eng-u1-mc11',
              question: '21. Which sentence has correct capitalization?',
              amTranslation: 'ትላልቅ ፊደላትን (Capitalization) በትክክል የተጠቀመው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'my friend lives in addis ababa.' },
                { letter: 'B', text: 'My friend lives in Addis Ababa.' },
                { letter: 'C', text: 'My Friend Lives In Addis Ababa.' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'ዓረፍተ ነገር መጀመሪያ (My) እና የተጸውዖ ስም (Addis Ababa) በትልቁ መጻፍ አለባቸው። (ለልጅ፡ የሰው/ቦታ ስም በትልቁ ፊደል ይጻፋል።)'
            },
            {
              id: 'eng-u1-mc12',
              question: '22. Which tool is used to stick pictures on the wall?',
              amTranslation: 'ስዕሎችን ግድግዳ ላይ ለመለጠፍ የሚያገለግለው መሣሪያ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Funnel' },
                { letter: 'B', text: 'Scotch tape' },
                { letter: 'C', text: 'Protractor' },
                { letter: 'D', text: 'Clip' }
              ],
              answer: 'B',
              explanation: 'Scotch tape (ስኮች ቴፕ) ስዕሎችን ግድግዳ ላይ ለመለጠፍ ያገለግላል (ገጽ 14)። (ለልጅ፡ ቴፕ = ማጣበቂያ ነው።)'
            },
            {
              id: 'eng-u1-mc13',
              question: '23. Which tool is used to draw circles?',
              amTranslation: 'ክብ (circle) ለመሳል የሚያገለግለው መሣሪያ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Protractor' },
                { letter: 'B', text: 'Compass' },
                { letter: 'C', text: 'Funnel' },
                { letter: 'D', text: 'Clip' }
              ],
              answer: 'B',
              explanation: 'Compass (ኮምፓስ) ክብ ለመሳል ያገለግላል (ገጽ 14)። (ለልጅ፡ compass = ክብ መሳያ።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u1-sa1',
              prompt: '19. (Spelling) Complete the missing letters: d _ r e _ t o _  and  c _ a s _ r o o m',
              amTranslation: 'የጎደሉትን ፊደላት በመሙላት ሁለቱን ቃላት በትክክል ጻፉ (ርዕሰ-መምህር እና የመማሪያ ክፍል)።',
              type: 'fillBlank',
              acceptableAnswers: ['director', 'classroom'],
              modelAnswer: 'director, classroom',
              explanation: 'በገጽ 20 (Section Six Activity 2) መሠረት ትክክለኛው አጻጻፍ «director» እና «classroom» ነው።'
            },
            {
              id: 'eng-u1-sa2',
              prompt: '20. Write the use of a "chair" in one complete sentence (What is a chair used for?).',
              amTranslation: 'ወንበር ለምን እንደሚያገለግል በአንድ ሙሉ የእንግሊዝኛ ዓረፍተ ነገር ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['sitting', 'seating'],
              modelAnswer: 'A chair is used for sitting on.',
              explanation: 'በገጽ 10 ምሳሌ መሠረት «A chair is used for sitting on.» (ወንበር ለመቀመጥ ያገለግላል) ብለን እንመልሳለን።'
            },
            {
              id: 'eng-u1-sa3',
              prompt: '21. Reorder the words to make a correct sentence:  Milk / drink / at / café / we / a',
              amTranslation: 'የተዘበራረቁትን ቃላት በቅደም ተከተል አስተካክለው ትክክለኛ ዓረፍተ ነገር ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['We drink milk at a café', 'We drink milk at a cafe'],
              modelAnswer: 'We drink milk at a café.',
              explanation: 'ባለቤት (We) + ግስ (drink) + ተሳቢ (milk) + ቦታ (at a café) → We drink milk at a café.'
            },
            {
              id: 'eng-u1-sa4',
              prompt: '22. Ask polite permission to use Hanna\'s pencil using "Could".',
              amTranslation: 'የሃናን እርሳስ ለመጠቀም «Could»ን ተጠቅመው በትሕትና ፈቃድ ይጠይቁ።',
              type: 'shortAnswer',
              acceptableAnswers: ['Could I use Hanna'],
              modelAnswer: 'Could I use Hanna\'s pencil, please?',
              explanation: 'ፈቃድ በትሕትና ለመጠየቅ «Could I + verb ...?» ስለምንጠቀም «Could I use Hanna\'s pencil, please?» ትክክል ነው።'
            },
            {
              id: 'eng-u1-sa5',
              prompt: '23. Fill in the blank: A funnel is used to pour ________ into a small container.',
              amTranslation: 'የጎደለውን ቃል በመሙላት ፈነል ለምን እንደሚያገለግል ጻፉ።',
              type: 'fillBlank',
              acceptableAnswers: ['oil', 'liquid'],
              modelAnswer: 'oil / liquid',
              explanation: 'Funnel (ማንቆርቆሪያ) ዘይት ወይም ፈሳሽ ወደ ትንሽ ዕቃ ለማፍሰስ ያገለግላል። (ለልጅ፡ ፈነል = ዘይት/ፈሳሽ ማፍሰሻ።)'
            },
            {
              id: 'eng-u1-sa6',
              prompt: '24. Write a sentence asking permission to open the window using "May".',
              amTranslation: 'መስኮቱን ለመክፈት «May»ን ተጠቅመው ፈቃድ ይጠይቁ (ዓረፍተ ነገር ጻፉ)።',
              type: 'shortAnswer',
              acceptableAnswers: ['May I open the window', 'May I open the window?'],
              modelAnswer: 'May I open the window, please?',
              explanation: 'ፈቃድ ለመጠየቅ «May I + verb ...?» ስለምንጠቀም «May I open the window, please?» ትክክል ነው። (ለልጅ፡ May I...? = ፈቃድ መጠየቅ።)'
            }
          ]
        }
      },

      // =========================================================================
      // Unit 2: MONTHS OF THE YEAR (የዓመቱ ወራት — Book pp. 21–33)
      // =========================================================================
      {
        id: 'english-u2',
        number: 2,
        title: 'Unit 2: MONTHS OF THE YEAR (የዓመቱ ወራት)',
        englishTitle: 'Unit 2: MONTHS OF THE YEAR',
        pageRange: 'ገጽ 21–33',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 21–22) — September & Ethiopian New Year',
          'Section Two: Speaking (ገጽ 22–24) — Days of the week (today, yesterday, tomorrow)',
          'Section Three: Reading (ገጽ 25–29) — "MONTHS OF THE YEAR" (Ethiopian 13-month calendar, Pagumen, Leap Year)',
          'Section Four: Vocabulary (ገጽ 30–31) — Months, seasons & days of the week',
          'Section Five: Grammar (ገጽ 32) — Time Conjunctions (before, after, then)',
          'Section Six: Writing (ገጽ 33) — Sentences about September & New Year'
        ],
        part1: {
          objectives: [
            'Name all 7 days of the week and all 13 months of the Ethiopian calendar (and 12 months in the Gregorian song) in order (7ቱን የሳምንቱን ቀናት እና 13ቱን የኢትዮጵያ ወራት በቅደም ተከተል መጥራት)።',
            'Ask and answer questions using today, yesterday, tomorrow, previous month, and next month (ዛሬ፣ ትናንት፣ ነገ፣ ያለፈው ወርና የሚቀጥለው ወር እያሉ መጠየቅና መመለስ)።',
            'Understand the Ethiopian seasons, dry/shower/rainy months, and Pagumen / Leap Year (የኢትዮጵያን ወቅቶች፣ ደረቅ/በልግ/ክረምት ወራትንና ጳጉሜን መረዳት)።',
            'Use Time Conjunctions (before, after, then) correctly in sentences (የጊዜ አያያዥ ቃላትን — before, after, then — በትክክል መጠቀም)።'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — pp. 21–22) — September & Ethiopian New Year Holiday (መስከረምና እንቁጣጣሽ)',
            'Section Two: Speaking (መናገር — pp. 22–24) — Parents buying clothes/shoes in September; Days of the week',
            'Section Three: Reading (ንባብ — pp. 25–29) — Passage "MONTHS OF THE YEAR", Song "The Months of the Year", Calendar order',
            'Section Four: Vocabulary (ቃላት — pp. 30–31) — shower rain, heavy, flood, dry, harvesting, rivers, seasons',
            'Section Five: Grammar (ሰዋስው — p. 32) — Time Conjunctions: before (በፊት), after (በኋላ), then (ከዚያም)',
            'Section Six: Writing (ጽሕፈት — p. 33) — Writing 5 sentences about September & New Year shopping'
          ],
          keyTerms: [
            { term: 'Ethiopian Calendar (የኢትዮጵያ ቀን መቁጠሪያ)', definition: 'Has 13 months: 12 months of 30 days each + Pagumen (13 ወራት አሉት፤ 12ቱ እያንዳንዳቸው 30 ቀን ሲኖራቸው 13ኛው ጳጉሜ ነው)።' },
            { term: 'Pagumen (ጳጉሜ)', definition: 'The last (13th) month of the Ethiopian year; has 5 days every year and 6 days every four years / Leap Year (የዓመቱ መጨረሻ ወር፤ በየዓመቱ 5 ቀን፣ በ4 ዓመት አንዴ 6 ቀን አለው)።' },
            { term: 'Leap Year (ዘመነ ዮሐንስ / የ4 ዓመት ዑደት)', definition: 'A year occurring every four years when Pagumen has 6 days (or February has 29 days in the Gregorian calendar) (በየ4 ዓመቱ ጳጉሜ 6 ቀን ወይም ፌብሩዋሪ 29 ቀን የሚሆንበት ዓመት)።' },
            { term: 'Shower rain (ካፊያ / አነስተኛ ዝናብ)', definition: 'Little rain that falls in February, March, and April (በየካቲት፣ መጋቢትና ሚያዝያ የሚጥል አነስተኛ ዝናብ)።' },
            { term: 'Heavy (ከባድ / ኃይለኛ)', definition: 'Difficult to lift; strong (like heavy rain) (ለማንሳት ከባድ ወይም ኃይለኛ ዝናብ)።' },
            { term: 'Flood (ጎርፍ)', definition: 'Water formed after heavy rain that takes away everything on its way (ከከባድ ዝናብ በኋላ የሚፈጠር ጎርፍ)።' },
            { term: 'Dry (ደረቅ)', definition: 'Without water or rain (ውኃ ወይም ዝናብ የሌለበት)።' },
            { term: 'Harvesting (መሰብሰብ / አጨዳ)', definition: 'Gathering ripe crops from the farm (የደረሰ ሰብልን መሰብሰብ/ማጨድ)።' },
            { term: 'Time Conjunctions (የጊዜ አያያዥ ቃላት)', definition: 'Words like before (በፊት), after (በኋላ), and then (ከዚያ) that show when an action takes place (ድርጊት የሚፈጸምበትን ጊዜ የሚያሳዩ ቃላት)።' }
          ],
          examHighlights: [
            '7 Days of the Week (7ቱ የሳምንቱ ቀናት)፦ Monday (ሰኞ) → Tuesday (ማክሰኞ) → Wednesday (ረቡዕ) → Thursday (ሐሙስ) → Friday (ዓርብ) → Saturday (ቅዳሜ) → Sunday (እሑድ)። 1 week = 7 days; 1 month = 30 days (4 weeks)።',
            '13 Ethiopian Months (13ቱ ወራት)፦ First month = September (መስከረም); Last month = Pagumen (ጳጉሜ — 5 days, 6 days every 4 years)።',
            'Ethiopian Seasons in the Passage (ገጽ 25)፦ Dry & Harvesting = October, November, December, January; Shower rains (wheat & barley) = February, March, April; Sunny/little rain = May; Rainy & floods (most crops grow) = June, July, August.',
            'Gregorian Month Song (ገጽ 27)፦ 30 days = September, April, June, November; 31 days = all the rest; February = 28 days (29 in a leap year).',
            'Grammar Rule (በፈተና የሚጠየቅ!)፦ October comes BEFORE November (ኦክቶበር ከኖቬምበር በፊት ይመጣል)። January comes AFTER December (ጃንዋሪ ከዲሴምበር በኋላ ይመጣል)።'
          ]
        },
        part2: {
          sections: [
            {
              heading: 'Section One & Two: Listening & Speaking — September & Days of the Week (ማዳመጥና መናገር — ገጽ 21–24)',
              blocks: [
                {
                  type: 'callout',
                  variant: 'info',
                  title: 'September & Ethiopian New Year (መስከረምና የኢትዮጵያ አዲስ ዓመት — pp. 21–22)',
                  text: 'Ethiopian New Year begins on the first day of September (Meskerem 1). During September, yellow flowers (Adey Abeba) bloom, Ethiopians celebrate by exchanging flowers, and parents buy new shoes and clothes for their children.<br><b>በአማርኛ፡</b> የኢትዮጵያ አዲስ ዓመት መስከረም 1 ይጀምራል፤ አደይ አበባ ያብባል፤ ኢትዮጵያውያን አበባ በመለዋወጥ ያከብራሉ፤ ወላጆችም ለልጆቻቸው አዲስ ጫማና ልብስ ይገዛሉ።'
                },
                {
                  type: 'bilingualList',
                  title: 'Days of the Week & Key Expressions (የሳምንቱ ቀናት እና መሠረታዊ አገላለጾች — pp. 23–24)',
                  items: [
                    { en: 'Monday / Tuesday / Wednesday / Thursday', am: 'ሰኞ / ማክሰኞ / ረቡዕ / ሐሙስ' },
                    { en: 'Friday / Saturday / Sunday', am: 'ዓርብ / ቅዳሜ / እሑድ' },
                    { en: 'What is the day today? → Today is Monday.', am: 'ዛሬ ምን ቀን ነው? → ዛሬ ሰኞ ነው።' },
                    { en: 'What was the day yesterday? → Yesterday was Sunday.', am: 'ትናንት ምን ቀን ነበር? → ትናንት እሑድ ነበር።' },
                    { en: 'What will be the day tomorrow? → Tomorrow will be Tuesday.', am: 'ነገ ምን ቀን ይሆናል? → ነገ ማክሰኞ ይሆናል።' },
                    { en: 'How many days are there in a week? → There are 7 days.', am: 'በአንድ ሳምንት ስንት ቀናት አሉ? → 7 ቀናት አሉ።' },
                    { en: 'How many weeks are there in a month? → There are 4 weeks.', am: 'በአንድ ወር ስንት ሳምንታት አሉ? → 4 ሳምንታት አሉ።' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Three: Reading — "MONTHS OF THE YEAR" & Song (ንባብ — ገጽ 25–29)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: "MONTHS OF THE YEAR" (ምንባብ፡ «የዓመቱ ወራት» — p. 25)',
                  text: 'English: In Ethiopian calendar there are 13 months. There is sunshine in all of the months. Each month has 30 days except Pagumen. Pagumen has five days every year and six days every four years. The first month of the Ethiopian New Year is September. The last month of the year is Pagumen. October, November, December and January are dry months. Crops are harvested during these months. In February, March, and April there are shower rains in most of the regions. During this time crops like wheat and barley are grown. They are harvested in the last days of April. May is usually sunny. There will be only little rains. June, July, and August are rainy months. Almost all crops grow during this season. There may be heavy rains followed by floods.<br><br><b>የአማርኛ ትርጉም፡</b> በኢትዮጵያ ቀን መቁጠሪያ 13 ወራት አሉ፤ በሁሉም ወራት የፀሐይ ብርሃን አለ። ከጳጉሜ በስተቀር እያንዳንዱ ወር 30 ቀን አለው። ጳጉሜ በየዓመቱ 5 ቀን፣ በየአራት ዓመቱ ደግሞ 6 ቀን አለው። የመጀመሪያው ወር መስከረም (September)፣ የመጨረሻው ወር ደግሞ ጳጉሜ (Pagumen) ነው። ጥቅምት (October)፣ ኅዳር (November)፣ ታኅሣሥ (December) እና ጥር (January) ደረቅ ወራት ሲሆኑ ሰብሎች ይሰበሰባሉ። የካቲት (February)፣ መጋቢት (March) እና ሚያዝያ (April) አነስተኛ ዝናብ (shower rains) ያለባቸው ሲሆን ስንዴና ገብስ ተዘርተው በሚያዝያ መጨረሻ ይታጨዳሉ። ግንቦት (May) ብዙውን ጊዜ ፀሐያማ ሲሆን ትንሽ ዝናብ ብቻ ይኖራል። ሰኔ (June)፣ ሐምሌ (July) እና ነሐሴ (August) የዝናብ (ክረምት) ወራት ሲሆኑ አብዛኛው ሰብል ያድጋል፤ ከባድ ዝናብና ጎርፍም ሊኖር ይችላል።'
                },
                {
                  type: 'table',
                  title: '13 Months of the Ethiopian Calendar & Weather/Crops (13ቱ ወራትና ወቅቶቻቸው)',
                  headers: ['#', 'English Month', 'አማርኛ ወር', 'Season / Weather (ወቅትና ሁኔታ)'],
                  rows: [
                    ['1', 'September', 'መስከረም', 'New Year, blooming flowers (አዲስ ዓመትና አበባ)'],
                    ['2–5', 'October, November, December, January', 'ጥቅምት፣ ኅዳር፣ ታኅሣሥ፣ ጥር', 'Dry & sunny months; harvesting crops (ደረቅና የአጨዳ ወራት)'],
                    ['6–8', 'February, March, April', 'የካቲት፣ መጋቢት፣ ሚያዝያ', 'Shower rains; wheat & barley grown (ካፊያ ዝናብ፤ ስንዴና ገብስ)'],
                    ['9', 'May', 'ግንቦት', 'Usually sunny; little rains (ፀሐያማ፤ ትንሽ ዝናብ)'],
                    ['10–12', 'June, July, August', 'ሰኔ፣ ሐምሌ፣ ነሐሴ', 'Rainy months; almost all crops grow; heavy rains & floods (ክረምት)'],
                    ['13', 'Pagumen', 'ጳጉሜ', 'Last month: 5 days (6 days every 4 years / Leap Year)']
                  ]
                },
                {
                  type: 'story',
                  title: 'Song: "The Months of the Year" (የግሪጎሪያን ወራት ቀናት መዝሙር — p. 27)',
                  text: 'Thirty days have September, April, June and November. All the rest have thirty-one, excepting February alone, which has 28 days every year and 29 each leap year.<br><b>የአማርኛ ትርጉም፡</b> መስከረም (September)፣ ሚያዝያ (April)፣ ሰኔ (June) እና ኅዳር (November) 30 ቀናት አሏቸው፤ ከየካቲት (February) በስተቀር ቀሪዎቹ ሁሉ 31 ቀናት አሏቸው፤ ፌብሩዋሪ በየዓመቱ 28 ቀን፣ በሊፕ ዓመት (በ4 ዓመት አንዴ) 29 ቀን አለው።'
                }
              ]
            },
            {
              heading: 'Section Four: Vocabulary — Weather & Farming Words (ቃላት — ገጽ 30–31)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Matching Vocabulary & Sentence Words (Activity 2 & 3, pp. 30–31)',
                  items: [
                    { en: 'shower rain = little rain', am: 'ካፊያ / አነስተኛ ዝናብ' },
                    { en: 'heavy = difficult to lift / strong', am: 'ከባድ / ኃይለኛ (heavy rain = ከባድ ዝናብ)' },
                    { en: 'flood = water formed after rain', am: 'ጎርፍ (ከዝናብ በኋላ የሚፈጠር ውኃ)' },
                    { en: 'dry = without water or rain', am: 'ደረቅ (ውኃ ወይም ዝናብ የሌለበት)' },
                    { en: 'harvesting = gathering crops', am: 'አጨዳ / ሰብል መሰብሰብ' },
                    { en: 'rivers / seasons', am: 'ወንዞች / ወቅቶች' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Five & Six: Grammar (Time Conjunctions) & Writing (ሰዋስውና ጽሕፈት — ገጽ 32–33)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Time Conjunctions: before, after, then (የጊዜ አያያዥ ቃላት — p. 32)',
                  text: 'Time conjunctions show the time during which an action takes place (ድርጊት የሚፈጸምበትን ጊዜ ያሳያሉ)፦<br>• <b>before (በፊት):</b> September comes <b>before</b> October. (ሴፕቴምበር ከኦክቶበር በፊት ይመጣል።)<br>• <b>after (በኋላ):</b> January comes <b>after</b> December. (ጃንዋሪ ከዲሴምበር በኋላ ይመጣል።)<br>• <b>then (ከዚያም):</b> We eat breakfast, <b>then</b> we go to school. (ቁርስ እንበላለን፣ ከዚያም ወደ ት/ቤት እንሄዳለን።)'
                },
                {
                  type: 'bilingualList',
                  title: 'Section Six: Writing Examples (የጽሕፈት ምሳሌዎች — p. 33)',
                  items: [
                    { en: 'Every September, my parents buy a pair of shoes for me.', am: 'በየመስከረሙ ወላጆቼ አንድ ጥንድ ጫማ ይገዙልኛል።' },
                    { en: 'Every September, my parents buy a new uniform and exercise books for me.', am: 'በየመስከረሙ ወላጆቼ አዲስ ዩኒፎርምና ደብተሮች ይገዙልኛል።' },
                    { en: 'I like to buy a pair of jeans trousers for the New Year\'s Holiday.', am: 'ለአዲስ ዓመት በዓል ጂንስ ሱሪ መግዛት እወዳለሁ።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            { question: 'Sec 2 Act 3 (Days Before/After, p. 23): 1) ___, Monday  2) Tuesday, ___  3) Thursday, ___  4) Saturday, ___', answer: '1) Sunday, Monday (እሑድ) | 2) Tuesday, Wednesday (ረቡዕ) | 3) Thursday, Friday (ዓርብ) | 4) Saturday, Sunday (እሑድ)' },
            { question: 'Sec 3 Act 2 & 3 (Reading Comprehension, p. 26): 1) We get shower rains in ___, ___ and ___. 2) All months have 30 days (True/False). 3) All crops are grown in May (True/False). 4) First & last months of Ethiopian year? 5) Which months are dry?', answer: '1) February, March and April | 2) False (Pagumen has 5 or 6 days) | 3) False (most crops grow in June, July, August) | 4) First = September; Last = Pagumen | 5) Dry months = October, November, December, January.' },
            { question: 'Sec 3 Act 9 (Days Logic, p. 29): 1) Today is Monday → tomorrow? 2) Today is Wednesday → yesterday? 3) Today is Friday → day after tomorrow? 4) Yesterday was Tuesday → today? 5) Yesterday was Saturday → day before yesterday?', answer: '1) Tuesday (ማክሰኞ) | 2) Tuesday (ማክሰኞ) | 3) Sunday (እሑድ) | 4) Wednesday (ረቡዕ) | 5) Friday (ዓርብ — ትናንት ቅዳሜ ከነበረ ከትናንት በስቲያ ዓርብ ነው)' },
            { question: 'Sec 4 Act 3 (Vocabulary Gap-Fill, p. 31): 1) Ethiopia has many ___. 2) After the rain was over, there was a lot of ___. 3) The farmers are ___ their crops. 4) Yesterday, we had ___ rain. 5) The ___ takes away everything it gets on its way.', answer: '1) rivers (ወይም seasons) | 2) flood | 3) harvesting | 4) heavy | 5) flood' },
            { question: 'Sec 5 Act 1 & 2 (Time Conjunctions, p. 32): Act 1: 3 comes before ___; 8 before ___; 5 after ___; 9 after ___; Monday before ___; Friday after ___; Sunday after ___. Act 2 (before/after): 1) ___ you go out for class, have your things in your bag. 2) ___ a fifteen minute break, we went back. 3) ___ March, we will have April. 4) ___ you go to class, eat your breakfast.', answer: 'Act 1: 4, 9, 4, 8, Tuesday, Thursday, Saturday. | Act 2: 1) Before | 2) After | 3) After | 4) Before' }
          ]
        },
        part3: {
          title: 'Unit 2 Full Practice Exam — MONTHS OF THE YEAR (33 Questions)',
          instructions: 'Answer all sections in English. Click "🌐 የአማርኛ ትርጉም አሳይ" on any question for Amharic help, then click "ፈተናውን አርም እና ውጤት አሳይ".',
          trueFalse: [
            {
              id: 'eng-u2-tf1',
              statement: '1. In the Ethiopian calendar, there are 13 months.',
              amTranslation: 'በኢትዮጵያ ቀን መቁጠሪያ ውስጥ 13 ወራት አሉ።',
              answer: true,
              explanation: 'በምንባቡ (ገጽ 25) መሠረት በኢትዮጵያ ቀን መቁጠሪያ 12 ባለ 30 ቀን ወራትና ጳጉሜ በድምሩ 13 ወራት አሉ።'
            },
            {
              id: 'eng-u2-tf2',
              statement: '2. Every single month in the Ethiopian calendar has 30 days.',
              amTranslation: 'በኢትዮጵያ ቀን መቁጠሪያ ውስጥ ያለ እያንዳንዱ ወር 30 ቀን አለው።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! ጳጉሜ (Pagumen) 5 ቀን (በየ4 ዓመቱ 6 ቀን) እንጂ 30 ቀን የለውም።'
            },
            {
              id: 'eng-u2-tf3',
              statement: '3. October, November, December, and January are dry months in Ethiopia.',
              amTranslation: 'ጥቅምት (October)፣ ኅዳር (November)፣ ታኅሣሥ (December) እና ጥር (January) በኢትዮጵያ ደረቅ ወራት ናቸው።',
              answer: true,
              explanation: 'በገጽ 25 ምንባብ መሠረት እነዚህ አራት ወራት ደረቅና ሰብል የሚሰበሰብባቸው ናቸው።'
            },
            {
              id: 'eng-u2-tf4',
              statement: '4. All crops in Ethiopia are grown in May.',
              amTranslation: 'በኢትዮጵያ ሁሉም ሰብሎች የሚያድጉት በግንቦት (May) ወር ነው።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! አብዛኛዎቹ ሰብሎች የሚያድጉት በክረምት ወራት (June, July, August) ነው።'
            },
            {
              id: 'eng-u2-tf5',
              statement: '5. In the Gregorian calendar song, February has 29 days in a leap year.',
              amTranslation: 'በወራት መዝሙሩ መሠረት ፌብሩዋሪ በሊፕ ዓመት (በ4 ዓመት አንዴ) 29 ቀን አለው።',
              answer: true,
              explanation: 'በገጽ 27 መዝሙር ላይ «Excepting February alone, which has 28 days every year and 29 each leap year» ስለሚል True ነው።'
            },
            {
              id: 'eng-u2-tf6',
              statement: '6. Pagumen has 6 days every year and 5 days every four years.',
              amTranslation: 'ጳጉሜ በየዓመቱ 6 ቀን፣ በየአራት ዓመቱ 5 ቀን አለው።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! ጳጉሜ በየዓመቱ 5 ቀን፣ በየአራት ዓመቱ (Leap Year) 6 ቀን አለው። (ለልጅ፡ ጳጉሜ አብዛኛውን ጊዜ 5 ቀን ነው።)'
            },
            {
              id: 'eng-u2-tf7',
              statement: '7. "Before" means an action happens earlier than another action.',
              amTranslation: '«Before» ማለት አንድ ድርጊት ከሌላው በፊት ይፈጸማል ማለት ነው።',
              answer: true,
              explanation: 'በገጽ 32 መሠረት before (በፊት) ድርጊት በፊት እንደሚፈጸም ያሳያል (ለልጅ፡ before = በፊት)።'
            }
          ],
          matching: {
            instruction: 'Match each vocabulary word in Column "A" with its meaning in Column "B".',
            amTranslation: 'በአምድ «A» ያሉትን ቃላት በአምድ «B» ካለው ትርጉማቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u2-m1', text: '6. shower rain', correctMatch: 'E' },
              { id: 'eng-u2-m2', text: '7. heavy', correctMatch: 'C' },
              { id: 'eng-u2-m3', text: '8. flood', correctMatch: 'B' },
              { id: 'eng-u2-m4', text: '9. dry', correctMatch: 'D' },
              { id: 'eng-u2-m5', text: '10. harvesting', correctMatch: 'A' },
              { id: 'eng-u2-m6', text: '11. Pagumen', correctMatch: 'F' },
              { id: 'eng-u2-m7', text: '12. Leap Year', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'gathering crops' },
              { letter: 'B', text: 'water formed after rain' },
              { letter: 'C', text: 'difficult to lift' },
              { letter: 'D', text: 'without water or rain' },
              { letter: 'E', text: 'little rain' },
              { letter: 'F', text: 'the 13th month of the Ethiopian year' },
              { letter: 'G', text: 'a year with 6 days in Pagumen' }
            ],
            explanation: 'በገጽ 30 (Section Four Activity 2) መሠረት shower rain=E, heavy=C, flood=B, dry=D, harvesting=A, Pagumen=F, Leap Year=G።'
          },
          multipleChoice: [
            {
              id: 'eng-u2-mc1',
              question: '11. October comes before ________.',
              amTranslation: 'ኦክቶበር (ጥቅምት) ከ________ በፊት ይመጣል።',
              options: [
                { letter: 'A', text: 'September' },
                { letter: 'B', text: 'November' },
                { letter: 'C', text: 'December' },
                { letter: 'D', text: 'October' }
              ],
              answer: 'B',
              explanation: 'በወራት ቅደም ተከተል ኦክቶበር ቀጥሎ የሚመጣው ኖቬምበር ስለሆነ October comes before November (B)።'
            },
            {
              id: 'eng-u2-mc2',
              question: '12. ________ you go to class, you should eat your breakfast.',
              amTranslation: 'ወደ ክፍል ከመሄድህ ________ (በፊት)፣ ቁርስህን መብላት አለብህ።',
              options: [
                { letter: 'A', text: 'Before' },
                { letter: 'B', text: 'After' },
                { letter: 'C', text: 'Yesterday' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'A',
              explanation: 'ቁርስ የሚበላው ወደ ክፍል ከመሄድ በፊት ስለሆነ «A. Before» ትክክል ነው (ገጽ 32)።'
            },
            {
              id: 'eng-u2-mc3',
              question: '13. Today is Friday. What will the day be after tomorrow?',
              amTranslation: 'ዛሬ ዓርብ ከሆነ፣ ከነገ ወዲያ ምን ቀን ይሆናል?',
              options: [
                { letter: 'A', text: 'Saturday' },
                { letter: 'B', text: 'Sunday' },
                { letter: 'C', text: 'Thursday' },
                { letter: 'D', text: 'Monday' }
              ],
              answer: 'B',
              explanation: 'ዛሬ ዓርብ ከሆነ ነገ ቅዳሜ (Saturday)፣ ከነገ ወዲያ ደግሞ እሑድ (Sunday) ይሆናል።'
            },
            {
              id: 'eng-u2-mc4',
              question: '14. Which month is the LAST month of the Ethiopian calendar?',
              amTranslation: 'የኢትዮጵያ ቀን መቁጠሪያ የመጨረሻው ወር የቱ ነው?',
              options: [
                { letter: 'A', text: 'August' },
                { letter: 'B', text: 'September' },
                { letter: 'C', text: 'Pagumen' },
                { letter: 'D', text: 'December' }
              ],
              answer: 'C',
              explanation: 'የመጀመሪያው ወር መስከረም (September) ሲሆን የመጨረሻው (13ኛው) ወር ጳጉሜ (Pagumen) ነው።'
            },
            {
              id: 'eng-u2-mc5',
              question: '15. Which months are the rainy months in Ethiopia according to the passage?',
              amTranslation: 'በምንባቡ መሠረት በኢትዮጵያ የዝናብ (ክረምት) ወራት የትኞቹ ናቸው?',
              options: [
                { letter: 'A', text: 'June' },
                { letter: 'B', text: 'July' },
                { letter: 'C', text: 'August' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'ሰኔ (June)፣ ሐምሌ (July) እና ነሐሴ (August) ሦስቱም የዝናብ ወራት ስለሆኑ መልሱ «D. All» ነው።'
            },
            {
              id: 'eng-u2-mc6',
              question: '16. ________ March, we will have April.',
              amTranslation: 'ከመጋቢት (March) ________ (በኋላ) ሚያዝያ (April) ይመጣል።',
              options: [
                { letter: 'A', text: 'Before' },
                { letter: 'B', text: 'After' },
                { letter: 'C', text: 'Tomorrow' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'ሚያዝያ የሚመጣው ከመጋቢት በኋላ ስለሆነ «B. After» ትክክል ነው።'
            },
            {
              id: 'eng-u2-mc7',
              question: '17. Yesterday was Tuesday. What is the day today?',
              amTranslation: 'ትናንት ማክሰኞ ከነበረ፣ ዛሬ ምን ቀን ነው?',
              options: [
                { letter: 'A', text: 'Monday' },
                { letter: 'B', text: 'Wednesday' },
                { letter: 'C', text: 'Thursday' },
                { letter: 'D', text: 'Friday' }
              ],
              answer: 'B',
              explanation: 'ትናንት ማክሰኞ (Tuesday) ከነበረ ዛሬ ረቡዕ (Wednesday) ነው።'
            },
            {
              id: 'eng-u2-mc8',
              question: '18. Which of the following is a Time Conjunction?',
              amTranslation: 'ከሚከተሉት ውስጥ የጊዜ አያያዥ ቃል (Time Conjunction) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'before' },
                { letter: 'B', text: 'after' },
                { letter: 'C', text: 'then' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 32 ሰዋስው ሳጥን መሠረት before, after እና then ሦስቱም Time Conjunctions ናቸው (D. All)።'
            },
            {
              id: 'eng-u2-mc9',
              question: '19. Which month comes immediately after September in the Ethiopian calendar?',
              amTranslation: 'በኢትዮጵያ ቀን መቁጠሪያ ከሴፕቴምበር በቀጥታ የሚቀጥለው ወር የቱ ነው?',
              options: [
                { letter: 'A', text: 'October' },
                { letter: 'B', text: 'August' },
                { letter: 'C', text: 'Pagumen' },
                { letter: 'D', text: 'July' }
              ],
              answer: 'A',
              explanation: 'የኢትዮጵያ ወራት በቅደም ተከተል ሴፕቴምበር (September) ከዚያ ኦክቶበር (October) ይመጣል (ገጽ 25)። (ለልጅ፡ ወራት በቅደም ተከተል ይመጣሉ።)'
            },
            {
              id: 'eng-u2-mc10',
              question: '20. Complete the sentence: We eat breakfast, ________ we go to school.',
              amTranslation: 'ዓረፍተ ነገሩን ሙሉ፡ ቁርስ እንበላለን፣ ________ ወደ ት/ቤት እንሄዳለን።',
              options: [
                { letter: 'A', text: 'before' },
                { letter: 'B', text: 'then' },
                { letter: 'C', text: 'after' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'B',
              explanation: '«then» (ከዚያም) ድርጊት በቅደም ተከተል እንደሚፈጸም ያሳያል (ገጽ 32)። (ለልጅ፡ then = ከዚያም።)'
            },
            {
              id: 'eng-u2-mc11',
              question: '21. Which of these is a dry month in Ethiopia?',
              amTranslation: 'ከሚከተሉት ውስጥ በኢትዮጵያ ደረቅ ወር የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'October' },
                { letter: 'B', text: 'June' },
                { letter: 'C', text: 'July' },
                { letter: 'D', text: 'August' }
              ],
              answer: 'A',
              explanation: 'በገጽ 25 መሠረት ኦክቶበር፣ ኖቬምበር፣ ዲሴምበር እና ጃንዋሪ ደረቅ ወራት ናቸው። (ለልጅ፡ ደረቅ = ዝናብ የሌለበት።)'
            },
            {
              id: 'eng-u2-mc12',
              question: '22. How many months does the Ethiopian calendar have?',
              amTranslation: 'የኢትዮጵያ ቀን መቁጠሪያ ስንት ወራት አሉት?',
              options: [
                { letter: 'A', text: '12' },
                { letter: 'B', text: '13' },
                { letter: 'C', text: '10' },
                { letter: 'D', text: '14' }
              ],
              answer: 'B',
              explanation: 'የኢትዮጵያ ቀን መቁጠሪያ 13 ወራት አሉት (12 ወራት እያንዳንዳቸው 30 ቀን + ጳጉሜ)። (ለልጅ፡ 12 + 1 = 13 ወራት።)'
            },
            {
              id: 'eng-u2-mc13',
              question: '23. Which month starts the Ethiopian New Year?',
              amTranslation: 'የኢትዮጵያን አዲስ ዓመት የሚጀምረው ወር የቱ ነው?',
              options: [
                { letter: 'A', text: 'January' },
                { letter: 'B', text: 'September' },
                { letter: 'C', text: 'June' },
                { letter: 'D', text: 'December' }
              ],
              answer: 'B',
              explanation: 'የኢትዮጵያ አዲስ ዓመት በመስከረም (September) ይጀምራል (ገጽ 21)። (ለልጅ፡ መስከረም = September።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u2-sa1',
              prompt: '19. How many days does Pagumen have every year, and how many days every four years?',
              amTranslation: 'ጳጉሜ በየዓመቱ ስንት ቀን፣ በየአራት ዓመቱስ ስንት ቀን አለው?',
              type: 'shortAnswer',
              acceptableAnswers: ['5', '6', 'five', 'six'],
              modelAnswer: '5 days every year and 6 days every four years (Leap Year).',
              explanation: 'በምንባቡ (ገጽ 25) መሠረት ጳጉሜ በየዓመቱ 5 ቀን፣ በየአራት ዓመቱ ደግሞ 6 ቀን አለው።'
            },
            {
              id: 'eng-u2-sa2',
              prompt: '20. Fill in the missing days of the week: Monday, ________, Wednesday, ________, Friday, ________, Sunday.',
              amTranslation: 'የጎደሉትን የሳምንቱን ቀናት በእንግሊዝኛ ሙሉ (ማክሰኞ፣ ሐሙስ፣ ቅዳሜ)።',
              type: 'fillBlank',
              acceptableAnswers: ['Tuesday', 'Thursday', 'Saturday'],
              modelAnswer: 'Tuesday, Thursday, Saturday',
              explanation: '7ቱ የሳምንቱ ቀናት፡ Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday።'
            },
            {
              id: 'eng-u2-sa3',
              prompt: '21. Complete: The farmers are ________ their crops. (harvesting / flood)',
              amTranslation: 'ገበሬዎቹ ሰብላቸውን ________ (እያጨዱ/እየሰበሰቡ) ናቸው። ትክክለኛውን ቃል ሙሉ።',
              type: 'fillBlank',
              acceptableAnswers: ['harvesting'],
              modelAnswer: 'harvesting',
              explanation: '«Harvesting» ማለት ሰብል መሰብሰብ/ማጨድ ማለት ነው።'
            },
            {
              id: 'eng-u2-sa4',
              prompt: '22. Name the three months that get shower rains in Ethiopia (when wheat and barley are grown).',
              amTranslation: 'በኢትዮጵያ አነስተኛ ዝናብ (shower rains) የሚገኝባቸውን 3 ወራት በእንግሊዝኛ ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['February', 'March', 'April'],
              modelAnswer: 'February, March, and April',
              explanation: 'በገጽ 25 ምንባብ መሠረት የካቲት (February)፣ መጋቢት (March) እና ሚያዝያ (April) አነስተኛ ዝናብ የሚገኝባቸው ወራት ናቸው።'
            },
            {
              id: 'eng-u2-sa5',
              prompt: '23. Write the Ethiopian month that comes before May.',
              amTranslation: 'ከሜይ (May) በፊት የሚመጣውን የኢትዮጵያ ወር በእንግሊዝኛ ጻፉ (short answer)።',
              type: 'shortAnswer',
              acceptableAnswers: ['April'],
              modelAnswer: 'April',
              explanation: 'የኢትዮጵያ ወራት በቅደም ተከተል ኤፕሪል (April) ከዚያ ሜይ (May) ይመጣል (ገጽ 25)። (ለልጅ፡ በቅደም ተከተል ይመጣሉ።)'
            },
            {
              id: 'eng-u2-sa6',
              prompt: '24. Fill in the blank: January comes ________ December.',
              amTranslation: 'የጎደለውን ቃል በመሙላት ጻፉ፡ ጃንዋሪ ከዲሴምበር ________ ይመጣል።',
              type: 'fillBlank',
              acceptableAnswers: ['after'],
              modelAnswer: 'after',
              explanation: '«After» (በኋላ) ድርጊት ከሌላው በኋላ እንደሚፈጸም ያሳያል (ገጽ 32)። (ለልጅ፡ after = በኋላ።)'
            }
          ]
        }
      },

      // =========================================================================
      // Unit 3: TRAFFIC SIGNS (የትራፊክ ምልክቶች — Book pp. 34–50)
      // =========================================================================
      {
        id: 'english-u3',
        number: 3,
        title: 'Unit 3: TRAFFIC SIGNS (የትራፊክ ምልክቶች)',
        englishTitle: 'Unit 3: TRAFFIC SIGNS',
        pageRange: 'ገጽ 34–50',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 34–39) — Road users & traffic light colors',
          'Section Two: Speaking (ገጽ 39–40) — Traffic light color meanings',
          'Section Three: Reading (ገጽ 41–45) — "Traffic Lights"',
          'Section Four: Vocabulary (ገጽ 45) — Synonyms & opposites',
          'Section Five: Grammar (ገጽ 46–49) — have/has & have not, Articles (a, an, the, zero)',
          'Section Six: Writing (ገጽ 49–50) — Sentences with unit words & have/has'
        ],
        part1: {
          objectives: [
            'Identify traffic light colours (red, yellow, green, flashing yellow, flashing red) and road signs with their meanings (የትራፊክ መብራት ቀለማትንና የመንገድ ምልክቶችን ትርጉም መለየት)።',
            'Understand key road-safety vocabulary: pedestrian, motorist, cyclist, mechanic, traffic police, traffic, intersection (የመንገድ ደህንነት ቃላትን በእንግሊዝኛና በአማርኛ መረዳት)።',
            'Use have / has / do not have / does not have correctly with singular and plural subjects (have/has/do not have/does not haveን በትክክል መጠቀም)።',
            'Use English Articles (a, an, the, and zero article) accurately (የእንግሊዝኛ መጠቆሚያ ቃላትን — a, an, the እና zero article — በትክክል መጠቀም)።'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — pp. 34–39) — Urban vs. rural areas, Traffic lights (5 signals), Road users, Road signs',
            'Section Two: Speaking (መናገር — pp. 39–40) — Traffic light colour meanings & 6 colour names dialogue',
            'Section Three: Reading (ንባብ — pp. 41–45) — Passage "Traffic Lights" (1868 Britain), Glossary (smart, complex, triggers, platform)',
            'Section Four: Vocabulary (ቃላት — p. 45) — Contextual meanings & Opposite meanings (Antonyms)',
            'Section Five: Grammar (ሰዋስው — pp. 46–49) — have / has / do not have / does not have & Articles (a, an, the, zero)',
            'Section Six: Writing (ጽሕፈት — pp. 49–50) — Sentences using unit words & have/has'
          ],
          keyTerms: [
            { term: 'Pedestrian (እግረኛ)', definition: 'A person who walks or goes on foot (በእግር የሚጓዝ/የሚራመድ ሰው)።' },
            { term: 'Motorist / Driver (አሽከርካሪ)', definition: 'A person who drives a car or motor vehicle (መኪና የሚያሽከረክር ሰው)።' },
            { term: 'Traffic Police (የትራፊክ ፖሊስ)', definition: 'A police officer who monitors and controls traffic on the road (የመንገድ ትራፊክን የሚቆጣጠር ፖሊስ)።' },
            { term: 'Traffic (ትራፊክ / የተሽከርካሪዎች እንቅስቃሴ)', definition: 'The flow of cars such as trucks, lorries, and automobiles on the road (በመንገድ ላይ ያለ የመኪኖችና ተሽከርካሪዎች እንቅስቃሴ)።' },
            { term: 'Cyclist / Mechanic (ብስክሌተኛ / ሜካኒክ)', definition: 'Cyclist = a person who rides a bicycle (ብስክሌት የሚነዳ); Mechanic = a person who repairs cars (መኪና የሚጠግን ባለሙያ)።' },
            { term: 'Intersection (መገናኛ መንገድ)', definition: 'A place of crossing or convergence of roads (መንገዶች የሚገናኙበት/የሚቋረጡበት ቦታ)።' },
            { term: 'Smart (ዘመናዊ / የተሻሻለ)', definition: 'Modern, improved, good (ዘመናዊ፣ የተሻሻለ፣ ጥሩ — በዑማ አካዳሚ ፈተና የወጣ ቃል!)።' },
            { term: 'Complex (ውስብስብ / ከባድ)', definition: 'Difficult, hard, not easy (ከባድ፣ ውስብስብ፣ ቀላል ያልሆነ)።' },
            { term: 'Triggers (ያስነሳል / ይጀምራል)', definition: 'Initiates, helps to start, causes (የሚያስጀምር ወይም ምክንያት የሚሆን)።' },
            { term: 'Platform (መድረክ / ሥርዓት)', definition: 'Means, system, venue (ዘዴ፣ ሥርዓት ወይም መድረክ)።' }
          ],
          examHighlights: [
            'Traffic Light Meanings (በፈተና በተደጋጋሚ የሚወጡ!)፦ Red = complete stop (ሙሉ በሙሉ ቁም); Yellow = warning / ready to stop (ለመቆም ተዘጋጅ); Green = go / pass (ሂድ / እለፍ); Flashing yellow = slow down and prepare to stop; Flashing red = stop / warning dangerous intersections.',
            'History Fact (p. 42)፦ The first traffic light was made by a scientist and first used in 1868 in Britain (በ1868 በብሪታንያ)። Before traffic lights, policemen used a whistle (ፊሽካ)።',
            'Grammar 1 — have / has (በዑማ አካዳሚ ፈተና በብዛት የወጣ!)፦ Singular (He, She, It, Mesfin, Martha) → has / does not have! Plural + I / You / We / They (The students, They, I) → have / do not have!',
            'Grammar 2 — Articles (በዑማ አካዳሚ ፈተና የወጣ!)፦ Definite article = "The"; Indefinite articles = "a" (before consonant sounds: a dog, a university, a train) and "an" (before vowel sounds a, e, i, o, u: an engineer, an author, an umbrella, an ox, an apple tree, an oxygen pump); Zero article (x) before names of people, towns, cities, lakes, planets, general ideas (love), plurals & uncountable nouns!'
          ]
        },
        part2: {
          sections: [
            {
              heading: 'Section One & Two: Listening & Speaking — Traffic Lights, Road Users & Signs (ማዳመጥና መናገር — ገጽ 34–40)',
              blocks: [
                {
                  type: 'table',
                  title: '5 Traffic Light Signals and Their Meanings (5ቱ የትራፊክ መብራት ምልክቶች — Activity 3, p. 36)',
                  headers: ['Traffic Light Colour (እንግሊዝኛ)', 'Meaning (እንግሊዝኛ)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['Red', 'Complete stop', 'ቀይ — ሙሉ በሙሉ መቆም'],
                    ['Yellow', 'Warning / ready to stop', 'ቢጫ — ማስጠንቀቂያ / ለመቆም መዘጋጀት'],
                    ['Green', 'Go / Pass', 'አረንጓዴ — መሄድ / ማለፍ'],
                    ['Flashing yellow', 'Slow down and prepare to stop', 'ብልጭ ድርግም የሚል ቢጫ — ፍጥነት ቀንሰህ ለመቆም ተዘጋጅ'],
                    ['Flashing red', 'Stop / warning dangerous intersections', 'ብልጭ ድርግም የሚል ቀይ — ቁም / አደገኛ መገናኛ መንገድ ማስጠንቀቂያ']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Road Users, Colour Names & Road Signs (የመንገድ ተጠቃሚዎች፣ ቀለማትና ምልክቶች — pp. 36–40)',
                  items: [
                    { en: 'a pedestrian / a cyclist / a driver / a mechanic', am: 'እግረኛ / ብስክሌተኛ / አሽከርካሪ / ሜካኒክ (መኪና ጠጋኝ)' },
                    { en: 'Red / Blue / Yellow / Green / Orange / Purple', am: 'ቀይ / ሰማያዊ / ቢጫ / አረንጓዴ / ብርቱካናማ / ወይንጠጅ' },
                    { en: 'Narrow road sign → Approaching road will become narrower.', am: 'የጠባብ መንገድ ምልክት → ከፊት ያለው መንገድ እየጠበበ ይሄዳል።' },
                    { en: 'Right-turn arrow sign → Sharp right turn ahead.', am: 'የቀኝ ታጠፍ ምልክት → ከፊት ወደ ቀኝ መታጠፊያ አለ።' },
                    { en: 'Train sign → Railway / level crossing ahead.', am: 'የባቡር ምልክት → ከፊት የባቡር ሐዲድ መሻገሪያ አለ።' },
                    { en: 'Pedestrian crossing sign → Zebra / pedestrian crossing ahead.', am: 'የእግረኛ ምልክት → ከፊት የእግረኞች መሻገሪያ አለ።' },
                    { en: 'Crossed-out 80 sign → End of 80 km/h speed limit.', am: 'የተሰረዘ 80 → የሰዓት 80 ኪ.ሜ የፍጥነት ገደብ ማብቂያ።' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Three: Reading — "Traffic Lights" & Glossary (ንባብ — ገጽ 41–44)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: "Traffic Lights" (ምንባብ፡ «የትራፊክ መብራቶች» — p. 42)',
                  text: 'English: Traffic lights are signs that help drivers to drive safely. They also help people to cross roads safely. People who go on foot are called pedestrians. People who drive cars are called motorists. The flow of cars such as trucks, lorries, and automobiles can be called traffic. Before the coming of traffic lights, policemen were controlling traffic. That is why we have traffic policemen. In many places policemen still monitor traffic. The policemen were using whistle to control traffic. But the use of whistle could not stop accident. Many years after, a scientist made the first traffic light in 1868 in Britain. That traffic light was also first used in Britain. Using traffic light made the flow of cars easier than before. Now we have excellent traffic lights in small and big cities in many countries.<br><br><b>የአማርኛ ትርጉም፡</b> የትራፊክ መብራቶች አሽከርካሪዎች በደህንነት እንዲያሽከረክሩና ሰዎች መንገድ በሰላም እንዲሻገሩ የሚረዱ ምልክቶች ናቸው። በእግር የሚጓዙ ሰዎች እግረኞች (pedestrians)፣ መኪና የሚያሽከረክሩ ደግሞ ሞተሪስቶች (motorists) ይባላሉ። የከባድ መኪኖች (trucks, lorries) እና አውቶሞቢሎች እንቅስቃሴ ትራፊክ (traffic) ይባላል። የትራፊክ መብራቶች ከመምጣታቸው በፊት የትራፊክ ፖሊሶች በፊሽካ (whistle) ትራፊክን ይቆጣጠሩ ነበር፤ ነገር ግን ፊሽካ አደጋን ሊያስቆም አልቻለም። ከብዙ ዓመታት በኋላ አንድ ሳይንቲስት በ1868 በብሪታንያ የመጀመሪያውን የትራፊክ መብራት ሠራና እዚያው ጥቅም ላይ ዋለ። ይህም የተሽከርካሪዎችን ፍሰት ከበፊቱ ይበልጥ ቀላል (easier) አደረገው።'
                },
                {
                  type: 'bilingualList',
                  title: 'Reading Glossary (የምንባቡ ቁልፍ ቃላት — p. 43)',
                  items: [
                    { en: 'smart = modern, improved, good', am: 'ስማርት — ዘመናዊ፣ የተሻሻለ፣ ጥሩ' },
                    { en: 'complex = difficult, hard, not easy', am: 'ውስብስብ — ከባድ፣ ቀላል ያልሆነ' },
                    { en: 'triggers = initiates, help to start, cause', am: 'ያስነሳል — እንዲጀምር ያደርጋል / ምክንያት ይሆናል' },
                    { en: 'platform = means, system, venue', am: 'መድረክ — ዘዴ፣ ሥርዓት፣ ቦታ' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Four: Vocabulary — Contextual Meanings & Antonyms (ቃላት — ገጽ 45)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Contextual Meanings (ተመሳሳይ ፍቺ — Activity 1, p. 45)',
                  items: [
                    { en: 'cross = move from one side of the road to another side', am: 'መሻገር — ከአንዱ የመንገድ ዳር ወደ ሌላው ማለፍ' },
                    { en: 'pedestrians = people who walk', am: 'እግረኞች — በእግር የሚጓዙ ሰዎች' },
                    { en: 'easier = not difficult', am: 'ቀላል — ከባድ ያልሆነ' },
                    { en: 'accident = crash', am: 'አደጋ — ግጭት' },
                    { en: 'trucks = kind of cars', am: 'የጭነት መኪኖች — የመኪና ዓይነት' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Opposite Meanings / Antonyms (ተቃራኒ ቃላት — Activity 2, p. 45)',
                  items: [
                    { en: 'boring ↔ interesting', am: 'አሰልቺ ↔ አስደሳች (Sentence E)' },
                    { en: 'before ↔ after', am: 'በፊት ↔ በኋላ (Sentence A)' },
                    { en: 'classic ↔ modern', am: 'ጥንታዊ/ባህላዊ ↔ ዘመናዊ (Sentence D)' },
                    { en: 'rapid ↔ slow', am: 'ፈጣን ↔ ቀርፋፋ/ዝግተኛ (Sentence C)' },
                    { en: 'frequently ↔ rarely', am: 'በተደጋጋሚ ↔ አልፎ አልፎ (Sentence B)' }
                  ]
                }
              ]
            },
            {
              heading: 'Section Five & Six: Grammar (have/has & Articles) & Writing (ሰዋስውና ጽሕፈት — ገጽ 46–50)',
              blocks: [
                {
                  type: 'table',
                  title: 'Grammar 1: have / has / do not have / does not have (ያለንና የሌለንን መግለጽ — p. 46)',
                  headers: ['Subject (ባለቤት)', 'Positive (አለኝ/አለው)', 'Negative (የለኝም/የለውም)', 'Example & አማርኛ'],
                  rows: [
                    ['I, You, We, They, Plural nouns (The students, My sisters)', 'have', 'do not have', 'I have a book. / They do not have books. (መጽሐፍ አለኝ / መጽሐፍት የሏቸውም።)'],
                    ['He, She, It, Singular nouns (Mesfin, Martha, Hagos, Bontu)', 'has', 'does not have', 'She has a laptop. / Hagos does not have a jacket. (ላፕቶፕ አላት / ሃጎስ ጃኬት የለውም።)']
                  ]
                },
                {
                  type: 'table',
                  title: 'Grammar 2: Articles — a, an, the, zero (x) (መጠቆሚያ ቃላት — p. 48)',
                  headers: ['Article', 'Type (ዓይነት)', 'When to Use (መቼ እንጠቀማለን?)', 'Examples (ምሳሌዎች)'],
                  rows: [
                    ['the', 'Definite Article (ወሳኝ)', 'When talking about a specific/known thing (ስለሚታወቅ የተወሰነ ነገር)', 'the restaurant we had our lunch yesterday'],
                    ['a', 'Indefinite Article (ያልተወሰነ)', 'Before singular countable nouns starting with a CONSONANT sound (በተነባቢ ድምፅ ለሚጀምሩ)', 'a dog, a pilot, a teacher, a university (sounds like /y/), a train, a bag'],
                    ['an', 'Indefinite Article (ያልተወሰነ)', 'Before singular countable nouns starting with a VOWEL sound a,e,i,o,u (በአናባቢ ድምፅ ለሚጀምሩ)', 'an umbrella, an ox, an engineer, an author, an apple tree, an oxygen pump'],
                    ['x (zero)', 'Zero Article (ያለ አርቲክል)', 'Before names of people, towns, cities, lakes, planets, general ideas, plurals & uncountable nouns (ከሰው/ከተማ ስም፣ አጠቃላይ ሐሳብና የማይቆጠሩ ስሞች በፊት)', 'love (x love is good), Kombolcha, Ethiopia']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Section Six: Writing Sample Sentences (የጽሕፈት ምሳሌዎች — pp. 49–50)',
                  items: [
                    { en: 'We must obey traffic rules. / Traffic police control cars.', am: 'የትራፊክ ሕጎችን ማክበር አለብን። / የትራፊክ ፖሊሶች መኪኖችን ይቆጣጠራሉ።' },
                    { en: 'Green light means you can pass. / Red signal means stop.', am: 'አረንጓዴ መብራት ማለፍ ትችላለህ ማለት ነው። / ቀይ ምልክት ቁም ማለት ነው።' },
                    { en: 'My mother has a cosmetics kit. / The students have uniforms.', am: 'እናቴ የመዋቢያ ዕቃ አላት። / ተማሪዎቹ ዩኒፎርም አላቸው።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            { question: 'Sec 1 Act 8 (Listening True/False, p. 38): 1) Treat a yellow light as the beginning of a red light. 2) Pedestrians must not respect traffic signals. 3) Cyclists must obey traffic signals. 4) Traffic lights can have ten colors. 5) A driver must know all traffic signals. 6) Flashing lights show dangerous intersections ahead. 7) A flashing yellow light tells you to slow down and prepare to stop.', answer: '1) True | 2) False (pedestrians MUST respect signals) | 3) True | 4) False (3 major colors: red, yellow, green) | 5) True | 6) True | 7) True' },
            { question: 'Sec 3 Act 4 & 5 (Reading Comprehension, pp. 43–44): Table — People who walk on foot / drive cars / control traffic? Q1–4: What is the passage about? Who monitored traffic before traffic lights? What advantage did traffic light bring? Where was the first traffic light used?', answer: 'Table: pedestrians (እግረኞች), motorists (አሽከርካሪዎች), traffic policemen (የትራፊክ ፖሊሶች). | Q1) Traffic lights | Q2) Policemen (traffic policemen) | Q3) Made the flow of cars easier | Q4) In Britain (in 1868)' },
            { question: 'Sec 5 Act 4 (Articles a, an, the, x — p. 49): 1) My father is ___ engineer. 2) Do you believe that ___ love is good? 3) I want to meet you at ___ restaurant we had our lunch yesterday. 4) Chaltu is ___ nice sister. 5) I love reading ___ history book.', answer: '1) an (vowel sound) | 2) x / no article (general abstract idea) | 3) the (specific restaurant) | 4) a (consonant sound) | 5) a (consonant sound)' },
            { question: 'Sec 5 Act 5 (a or an — p. 49): 1) ___ pair of jeans  2) ___ train  3) ___ apple tree  4) ___ oxygen pump  5) ___ bag', answer: '1) a | 2) a | 3) an | 4) an | 5) a' }
          ]
        },
        part3: {
          title: 'Unit 3 Full Practice Exam — TRAFFIC SIGNS (34 Questions)',
          instructions: 'Answer all sections in English (Umma Academy style). Click "🌐 የአማርኛ ትርጉም አሳይ" on any question for Amharic help, then click "ፈተናውን አርም እና ውጤት አሳይ".',
          trueFalse: [
            {
              id: 'eng-u3-tf1',
              statement: '1. People who walk or go on foot are called pedestrians.',
              amTranslation: 'በእግር የሚጓዙ ወይም የሚራመዱ ሰዎች «pedestrians» (እግረኞች) ይባላሉ።',
              answer: true,
              explanation: 'በምንባቡ (ገጽ 42) መሠረት በእግር የሚጓዙ ሰዎች pedestrians ስለሚባሉ True ነው።'
            },
            {
              id: 'eng-u3-tf2',
              statement: '2. Pedestrians and cyclists do not need to obey traffic signals.',
              amTranslation: 'እግረኞችና ብስክሌተኞች የትራፊክ ምልክቶችን ማክበር አያስፈልጋቸውም።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! አሽከርካሪዎች፣ እግረኞችና ብስክሌተኞች ሁሉም የትራፊክ ምልክቶችን ማክበር አለባቸው።'
            },
            {
              id: 'eng-u3-tf3',
              statement: '3. The first traffic light was made in 1868 in Britain.',
              amTranslation: 'የመጀመሪያው የትራፊክ መብራት የተሠራው በ1868 በብሪታንያ ነው።',
              answer: true,
              explanation: 'በገጽ 42 ምንባብ ላይ «a scientist made the first traffic light in 1868 in Britain» ስለሚል True ነው።'
            },
            {
              id: 'eng-u3-tf4',
              statement: '4. We use "has" with plural subjects like "They" and "The students".',
              amTranslation: '«They» እና «The students» ለሚሉ የብዙ ቁጥር ባለቤቶች «has» እንጠቀማለን።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! ለብዙ ቁጥር ባለቤቶች (እና ለI/You) የምንጠቀመው «have» እንጂ «has» አይደለም።'
            },
            {
              id: 'eng-u3-tf5',
              statement: '5. A flashing yellow light tells drivers to slow down and prepare to stop.',
              amTranslation: 'ብልጭ ድርግም የሚል ቢጫ መብራት አሽከርካሪዎች ፍጥነት እንዲቀንሱና ለመቆም እንዲዘጋጁ ይነግራቸዋል።',
              answer: true,
              explanation: 'በገጽ 36 እና 38 መሠረት flashing yellow ማለት ፍጥነት ቀንሰህ ለመቆም ተዘጋጅ ማለት ነው።'
            },
            {
              id: 'eng-u3-tf6',
              statement: '6. A red traffic light tells drivers to stop.',
              amTranslation: 'ቀይ የትራፊክ መብራት አሽከርካሪዎች እንዲቆሙ ይነግራቸዋል።',
              answer: true,
              explanation: 'በገጽ 36 መሠረት Red light = Stop (ቆም) ነው። (ለልጅ፡ ቀይ = ቆም።)'
            },
            {
              id: 'eng-u3-tf7',
              statement: '7. A green traffic light tells drivers they can go.',
              amTranslation: 'አረንጓዴ የትራፊክ መብራት አሽከርካሪዎች እንዲሄዱ ይነግራቸዋል።',
              answer: true,
              explanation: 'በገጽ 36 መሠረት Green light = Go (ሂድ) ነው። (ለልጅ፡ አረንጓዴ = ሂድ።)'
            }
          ],
          matching: {
            instruction: 'Match each traffic light colour or road word in Column "A" with its correct description in Column "B".',
            amTranslation: 'በአምድ «A» ያሉትን የትራፊክ ቀለማትና ቃላት በአምድ «B» ካለው ትርጉማቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u3-m1', text: '6. Red', correctMatch: 'B' },
              { id: 'eng-u3-m2', text: '7. Yellow', correctMatch: 'C' },
              { id: 'eng-u3-m3', text: '8. Green', correctMatch: 'A' },
              { id: 'eng-u3-m4', text: '9. Motorist', correctMatch: 'E' },
              { id: 'eng-u3-m5', text: '10. Intersection', correctMatch: 'D' },
              { id: 'eng-u3-m6', text: '11. Pedestrian', correctMatch: 'F' },
              { id: 'eng-u3-m7', text: '12. Traffic Police', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'go and pass for the car' },
              { letter: 'B', text: 'completely stop for the car' },
              { letter: 'C', text: 'ready to stop for the car' },
              { letter: 'D', text: 'place of crossing or convergence of roads' },
              { letter: 'E', text: 'a person who drives a car' },
              { letter: 'F', text: 'a person who walks on foot' },
              { letter: 'G', text: 'a police officer who controls traffic' }
            ],
            explanation: 'Red = ሙሉ በሙሉ ቁም (B)፣ Yellow = ለመቆም ተዘጋጅ (C)፣ Green = ሂድ/እለፍ (A)፣ Motorist = አሽከርካሪ (E)፣ Intersection = መገናኛ መንገድ (D)፣ Pedestrian = እግረኛ (F)፣ Traffic Police = የትራፊክ ፖሊስ (G)።'
          },
          multipleChoice: [
            {
              id: 'eng-u3-mc1',
              question: '11. He ________ a laptop.',
              amTranslation: 'እሱ ላፕቶፕ ________ (አለው)።',
              options: [
                { letter: 'A', text: 'have' },
                { letter: 'B', text: 'has' },
                { letter: 'C', text: 'is' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'B',
              explanation: '«He» ነጠላ ባለቤት (singular subject) ስለሆነ «B. has» እንጠቀማለን።'
            },
            {
              id: 'eng-u3-mc2',
              question: '12. They ________ have books.',
              amTranslation: 'እነሱ መጽሐፍት ________ (የሏቸውም)።',
              options: [
                { letter: 'A', text: 'does not' },
                { letter: 'B', text: 'do not' },
                { letter: 'C', text: 'has' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: '«They» ብዙ ቁጥር ስለሆነ አሉታዊ ዓረፍተ ነገር ለመሥራት «B. do not» (They do not have books) እንጠቀማለን።'
            },
            {
              id: 'eng-u3-mc3',
              question: '13. ________ is a definite article.',
              amTranslation: '________ ወሳኝ መጠቆሚያ ቃል (definite article) ነው።',
              options: [
                { letter: 'A', text: 'The' },
                { letter: 'B', text: 'An' },
                { letter: 'C', text: 'A' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'A',
              explanation: 'በገጽ 48 ሰዋስው ሕግ መሠረት «The» definite article ሲሆን «a/an» indefinite articles ናቸው።'
            },
            {
              id: 'eng-u3-mc4',
              question: '14. My father is ________ engineer, and my sister is ________ author.',
              amTranslation: 'አባቴ ________ መሐንዲስ ነው፤ እህቴ ደግሞ ________ ደራሲ ናት።',
              options: [
                { letter: 'A', text: 'a / a' },
                { letter: 'B', text: 'an / an' },
                { letter: 'C', text: 'the / a' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: '«engineer» እና «author» ሁለቱም በአናባቢ ድምፅ (vowel sound) ስለሚጀምሩ ሁለቱም «an» ይወስዳሉ (B)።'
            },
            {
              id: 'eng-u3-mc5',
              question: '15. His phone is <u>modern</u>. What is the similar meaning of the underlined word "modern"?',
              amTranslation: 'ስልኩ ዘመናዊ (modern) ነው። የተሰመረበት «modern» ተመሳሳይ ፍቺ የቱ ነው?',
              options: [
                { letter: 'A', text: 'good' },
                { letter: 'B', text: 'smart' },
                { letter: 'C', text: 'improved' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 43 Glossary (እና በዑማ አካዳሚ ፈተና!) ላይ smart = modern, improved, good ስለሚል መልሱ «D. All» ነው።'
            },
            {
              id: 'eng-u3-mc6',
              question: '16. The students ________ pens, and I ________ a book.',
              amTranslation: 'ተማሪዎቹ እስክሪብቶዎች ________ (አሏቸው)፤ እኔም መጽሐፍ ________ (አለኝ)።',
              options: [
                { letter: 'A', text: 'has / has' },
                { letter: 'B', text: 'have / have' },
                { letter: 'C', text: 'does not have / has' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'B',
              explanation: '«The students» (ብዙ ቁጥር) እና «I» ሁለቱም «have» ስለሚወስዱ መልሱ «B. have / have» ነው።'
            },
            {
              id: 'eng-u3-mc7',
              question: '17. What is the OPPOSITE meaning (antonym) of "rapid"?',
              amTranslation: 'የ«rapid» (ፈጣን) ተቃራኒ ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'interesting' },
                { letter: 'B', text: 'modern' },
                { letter: 'C', text: 'slow' },
                { letter: 'D', text: 'rarely' }
              ],
              answer: 'C',
              explanation: 'በገጽ 45 (Activity 2) መሠረት የ«rapid» (ፈጣን) ተቃራኒ «C. slow» (ቀርፋፋ/ዝግተኛ) ነው።'
            },
            {
              id: 'eng-u3-mc8',
              question: '18. Which word takes the indefinite article "a" (NOT "an")?',
              amTranslation: 'ከሚከተሉት ውስጥ «an» ሳይሆን «a» የሚወስደው ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'university' },
                { letter: 'B', text: 'umbrella' },
                { letter: 'C', text: 'apple tree' },
                { letter: 'D', text: 'oxygen pump' }
              ],
              answer: 'A',
              explanation: '«university» በ/y/ ተነባቢ ድምፅ ስለሚጀምር «a university» (ገጽ 48) እንላለን፤ ሌሎቹ ሦስቱ «an» ይወስዳሉ።'
            },
            {
              id: 'eng-u3-mc9',
              question: '19. Do you believe that ________ love is good?',
              amTranslation: '________ ፍቅር ጥሩ እንደሆነ ታምናለህ?',
              options: [
                { letter: 'A', text: 'a' },
                { letter: 'B', text: 'an' },
                { letter: 'C', text: 'x (no article / zero article)' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'C',
              explanation: '«love» አጠቃላይ ሐሳብና የማይቆጠር ስም (uncountable/general idea) ስለሆነ ምንም አርቲክል አይወስድም (C)።'
            },
            {
              id: 'eng-u3-mc10',
              question: '20. What should a driver do at a flashing red light?',
              amTranslation: 'አሽከርካሪ በብልጭ ድርግም ቀይ መብራት ላይ ምን ማድረግ አለበት?',
              options: [
                { letter: 'A', text: 'Stop, then go when safe' },
                { letter: 'B', text: 'Speed up' },
                { letter: 'C', text: 'Ignore the light' },
                { letter: 'D', text: 'Turn off the engine' }
              ],
              answer: 'A',
              explanation: 'Flashing red ማለት ቆም ከዚያ ደህንነቱ ሲረጋገጥ ሂድ ማለት ነው (ገጽ 36)። (ለልጅ፡ ብልጭ ቀይ = ቆም ከዚያ ሂድ።)'
            },
            {
              id: 'eng-u3-mc11',
              question: '21. Which of these is an uncountable noun?',
              amTranslation: 'ከሚከተሉት ውስጥ የማይቆጠር ስም (uncountable noun) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'water' },
                { letter: 'B', text: 'cars' },
                { letter: 'C', text: 'books' },
                { letter: 'D', text: 'apples' }
              ],
              answer: 'A',
              explanation: 'Water (ውኃ) የማይቆጠር ስም ነው (uncountable) (ገጽ 46)። (ለልጅ፡ ውኃ አንድ ሁለት አንልም።)'
            },
            {
              id: 'eng-u3-mc12',
              question: '22. At an intersection, who should move first when the traffic light is green for them?',
              amTranslation: 'በመስቀለኛ መንገድ የትራፊክ መብራቱ ለእነርሱ አረንጓዴ ሲሆን መጀመሪያ የሚሄደው ማን ነው?',
              options: [
                { letter: 'A', text: 'The driver / pedestrian with green light' },
                { letter: 'B', text: 'The one who honks loudest' },
                { letter: 'C', text: 'The one who is in a hurry' },
                { letter: 'D', text: 'No one' }
              ],
              answer: 'A',
              explanation: 'የትራፊክ መብራቱ ለእነርሱ አረንጓዴ ሲሆን ደህንነቱ በተረጋገጠ ጊዜ ይሄዳሉ (ገጽ 36)። (ለልጅ፡ አረንጓዴ ሲሆን ሂድ።)'
            },
            {
              id: 'eng-u3-mc13',
              question: '23. Who is a person that rides a bicycle?',
              amTranslation: 'ብስክሌት የሚነዳ ሰው ማን ተብሎ ይጠራል?',
              options: [
                { letter: 'A', text: 'Motorist' },
                { letter: 'B', text: 'Cyclist' },
                { letter: 'C', text: 'Mechanic' },
                { letter: 'D', text: 'Pedestrian' }
              ],
              answer: 'B',
              explanation: 'Cyclist (ብስክሌተኛ) ብስክሌት የሚነዳ ሰው ነው (ገጽ 34)። (ለልጅ፡ cyclist = ብስክሌተኛ።)'
            },
            {
              id: 'eng-u3-mc14',
              question: '24. Which word is a synonym for "modern"?',
              amTranslation: '«modern» (ዘመናዊ) ተመሳሳይ ቃል የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'complex' },
                { letter: 'B', text: 'smart' },
                { letter: 'C', text: 'traffic' },
                { letter: 'D', text: 'heavy' }
              ],
              answer: 'B',
              explanation: 'smart (ዘመናዊ) ከmodern ጋር ተመሳሳይ ፍቺ ያለው ቃል ነው (ገጽ 45)። (ለልጅ፡ smart = ዘመናዊ።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u3-sa1',
              prompt: '20. People who walk or go on foot are known as ________.',
              amTranslation: 'በእግር የሚጓዙ ሰዎች ________ ይባላሉ (በእንግሊዝኛ ጻፉ)።',
              type: 'fillBlank',
              acceptableAnswers: ['pedestrians', 'pedestrian'],
              modelAnswer: 'pedestrians',
              explanation: 'በምንባቡና በዑማ አካዳሚ ፈተና መሠረት በእግር የሚጓዙ ሰዎች «pedestrians» ይባላሉ።'
            },
            {
              id: 'eng-u3-sa2',
              prompt: '21. Write the three major traffic light colours.',
              amTranslation: 'ሦስቱን ዋና የትራፊክ መብራት ቀለማት በእንግሊዝኛ ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['red', 'yellow', 'green'],
              modelAnswer: 'Red, Yellow, and Green',
              explanation: 'ሦስቱ ዋና የትራፊክ መብራት ቀለማት Red (ቀይ)፣ Yellow (ቢጫ) እና Green (አረንጓዴ) ናቸው።'
            },
            {
              id: 'eng-u3-sa3',
              prompt: '22. What were traffic policemen using to control traffic before traffic lights were invented?',
              amTranslation: 'የትራፊክ መብራቶች ከመፈልሰፋቸው በፊት የትራፊክ ፖሊሶች ትራፊክን ለመቆጣጠር ምን ይጠቀሙ ነበር?',
              type: 'fillBlank',
              acceptableAnswers: ['whistle', 'a whistle'],
              modelAnswer: 'a whistle (ፊሽካ)',
              explanation: 'በገጽ 42 ምንባብ ላይ «The policemen were using whistle to control traffic» ተብሏል።'
            },
            {
              id: 'eng-u3-sa4',
              prompt: '23. Fill in the correct negative form: Hagos ________ a jacket. (do not have / does not have)',
              amTranslation: 'ትክክለኛውን አሉታዊ ቅርጽ ሙሉ፦ ሃጎስ ጃኬት ________ (የለውም)።',
              type: 'fillBlank',
              acceptableAnswers: ['does not have'],
              modelAnswer: 'does not have',
              explanation: '«Hagos» ነጠላ ስም (singular subject) ስለሆነ «does not have» ይወስዳል (ገጽ 46)።'
            },
            {
              id: 'eng-u3-sa5',
              prompt: '24. Fill in the blank: The traffic light turned ________ and the cars stopped.',
              amTranslation: 'የጎደለውን ቃል በመሙላት ጻፉ፡ የትራፊክ መብራቱ ________ ሆነና መኪናዎቹ ቆሙ።',
              type: 'fillBlank',
              acceptableAnswers: ['red'],
              modelAnswer: 'red',
              explanation: 'ቀይ መብራት (red light) ሲሆን መኪናዎች ይቆማሉ (ገጽ 36)። (ለልጅ፡ ቀይ = ቆም።)'
            },
            {
              id: 'eng-u3-sa6',
              prompt: '25. Write one safety rule for pedestrians (people who walk).',
              amTranslation: 'በእግር ለሚጓዙ ሰዎች (pedestrians) አንድ የደህንነት ሕግ በእንግሊዝኛ ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['use zebra crossing', 'look left and right', 'obey traffic lights'],
              modelAnswer: 'Use the zebra crossing and look both ways.',
              explanation: 'በገጽ 42 መሠረት pedestrians የትራፊክ ሕግን መከተልና ደህንነታቸውን መጠበቅ አለባቸው። (ለልጅ፡ የእግረኛ መተላለፊያን ተጠቀም።)'
            }
          ]
        }
      },
      {
        id: 'english-u4',
        number: 4,
        title: 'Unit 4: RIVERS (ወንዞች)',
        englishTitle: 'Unit 4: RIVERS',
        pageRange: 'ገጽ 51–65',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 51–53) — Abay River & Grand Ethiopian Renaissance Dam',
          'Section Two: Speaking (ገጽ 54) — Uses of rivers dialogue',
          'Section Three: Reading (ገጽ 55–57) — "The Awash River" & Ethiopian rivers table',
          'Section Four: Vocabulary (ገጽ 57–59) — River vocabulary & meanings',
          'Section Five: Grammar (ገጽ 59–65) — Present Continuous Tense, Quantifiers, Countable & Uncountable Nouns',
          'Section Six: Writing (ገጽ 65) — Uses of Water'
        ],
        part1: {
          objectives: [
            'Listen to a text about the Abay (Blue Nile) River and the Grand Ethiopian Renaissance Dam (GERD) and identify key facts. (ስለ ዓባይ ወንዝና ታላቁ የኢትዮጵያ ህዳሴ ግድብ አዳምጦ ዋና ዋና እውነታዎችን መለየት።)',
            'Locate major Ethiopian rivers on a map and talk about the uses of rivers in dialogues. (ዋና ዋና የኢትዮጵያ ወንዞችን በካርታ ላይ መለየትና ስለ ወንዞች ጥቅም በንግግር መግለጽ።)',
            'Read "The Awash River" passage and identify its origin, path, uses, Koka Dam, and destination. («የአዋሽ ወንዝ» ምንባብን አንብቦ መነሻውን፣ መፍሰሻውን፣ ጥቅሙን፣ የቆቃ ግድብንና መድረሻውን መለየት።)',
            'Use Present Continuous Tense (am/is/are + V-ing) to describe actions happening now. (አሁን እየተከናወኑ ያሉ ድርጊቶችን በPresent Continuous Tense መግለጽ።)',
            'Distinguish Countable and Uncountable Nouns, use Quantifiers (many, much, few, little, some, any, a lot of), and measure uncountable nouns with units (litre, kilogram, glass, sack, ream). (የሚቆጠሩና የማይቆጠሩ ስሞችን፣ የመጠን ቃላትን እና የመለኪያ አሃዶችን በትክክል መጠቀም።)',
            'Write five complete sentences about the uses of water. (ስለ ውኃ ጥቅሞች አምስት የተሟሉ ዓረፍተ ነገሮችን መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 51–53) — Abay River (Blue Nile), White Nile, Grand Ethiopian Renaissance Dam (GERD) & Map of Ethiopian Rivers',
            'Section Two: Speaking (መናገር — ገጽ 54) — Dialogue about Uses of Rivers and Ethiopian Rivers',
            'Section Three: Reading (ማንበብ — ገጽ 55–57) — "The Awash River" & Ethiopian Rivers Table',
            'Section Four: Vocabulary (ቃላት — ገጽ 57–59) — River Vocabulary, Synonyms & Gap-fill',
            'Section Five: Grammar (ሰዋስው — ገጽ 59–65) — Present Continuous Tense (am/is/are + V-ing), Quantifiers & Countable/Uncountable Nouns',
            'Section Six: Writing (መጻፍ — ገጽ 65) — The Uses of Water'
          ],
          keyTerms: [
            { term: 'Originates / Begins (ይነሳል / ይጀምራል)', definition: 'Starts flowing from a place — አንድ ወንዝ የሚመነጭበት ወይም የሚጀምርበት ቦታ (ምሳሌ፡ The Awash River originates in West Shewa Zone)።' },
            { term: 'Tributaries (ገባር ወንዞች)', definition: 'Small rivers that join together to make a big river — አንድ ትልቅ ወንዝን ለመፍጠር የሚገናኙ ትናንሽ ወንዞች።' },
            { term: 'Stream (ጅረት / ትንሽ ወንዝ)', definition: 'A small, narrow river flowing near a village — በመንደር አጠገብ የሚፈስ ትንሽ ወንዝ/ጅረት።' },
            { term: 'Merges (ይቀላቀላል / ይገናኛል)', definition: 'Joins or combines together — ሁለት ወንዞች አንድ ላይ ሲገናኙ (ለምሳሌ Blue Nile እና White Nile በሱዳን ይገናኛሉ)።' },
            { term: 'Construct / Build (መገንባት)', definition: 'To make or build something large like a dam — እንደ ግድብ ያለ ትልቅ ነገር መሥራት/መገንባት።' },
            { term: 'Generate / Produce (ማመንጨት)', definition: 'To make or produce electric power — የኤሌክትሪክ ኃይል ማመንጨት።' },
            { term: 'Sinks (ይሰምጣል / ወደ መሬት ይገባል)', definition: 'Goes deep into the soil or sand — ወደ አፈር ወይም አሸዋ ውስጥ ዘልቆ መግባት (የአዋሽ ወንዝ በዳናኪል አሸዋ ውስጥ ይሰምጣል)።' },
            { term: 'Present Continuous Tense (የአሁን ቀጣይ ጊዜ)', definition: 'am / is / are + Verb + ing — አሁን (በንግግር ወቅት) እየተከናወነ ያለ ድርጊትን የሚያሳይ የግስ ጊዜ።' },
            { term: 'Quantifiers (የመጠን አመልካች ቃላት)', definition: 'Words that show the quantity or amount of nouns — የስሞችን ብዛት ወይም መጠን የሚያሳዩ ቃላት (many, much, few, little, some, any, a lot of)።' },
            { term: 'Countable vs. Uncountable Nouns (የሚቆጠሩና የማይቆጠሩ ስሞች)', definition: 'Countable nouns can be counted (chair, book, pen); Uncountable nouns cannot be counted directly (water, milk, sugar, oil, teff, meat, sand, gas, paper) and use measurements like litre or kilogram.' }
          ],
          examHighlights: [
            'The Abay River (Blue Nile — ዓባይ) is the biggest river in Ethiopia (and part of the Nile, the longest river in the world). Ethiopia contributes about 85% of its water (NOT only 15%!). Blue Nile and White Nile meet in Khartoum, Sudan, and end in the Mediterranean Sea.',
            'The Awash River (የአዋሽ ወንዝ): Originates in West Shewa Zone (Oromia Region) → flows through East Shewa Zone → goes to Afar Region → ends in the Danakil Depression where it sinks into the sands.',
            'Koka Dam (የቆቃ ግድብ): Constructed on the Awash River during Emperor Haile Selassie’s regime; generates about 400 megawatts of electric power. Awash is also used for irrigation (banana, orange, sugar cane) and drinking.',
            'Present Continuous Rule: I am + V-ing | He / She / It / Singular noun + is + V-ing | We / You / They / Plural noun + are + V-ing.',
            'Quantifiers Rule (ለፈተና ወሳኝ!): few & many → Countable plural nouns (few students, many books); little & much → Uncountable nouns (little milk, much milk); some → positive sentences & polite requests ("Can you lend me some money?"); any → negative sentences & questions ("There is not any milk"); a lot of → both countable & uncountable.',
            'Uncountable Measurements (ገጽ 64–65): a litre of water, a glass of milk, a litre of oil, 100 kilograms of teff, a kilo of meat, a sack of sand, 10 cubic meters of gas, a ream of paper.'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Listening & Speaking — Ethiopian Rivers & Abay (ገጽ 51–54)',
              blocks: [
                {
                  type: 'callout',
                  variant: 'info',
                  title: 'The Abay River (Blue Nile) & Grand Ethiopian Renaissance Dam (የዓባይ ወንዝና ታላቁ የህዳሴ ግድብ)',
                  text: 'በገጽ 51–53 ካርታ እና የማዳመጥ ጥያቄዎች መሠረት፦ ዓባይ (Abay / Blue Nile) በኢትዮጵያ ትልቁ ወንዝ ሲሆን ከኢትዮጵያ ተራሮች (ጣና ሐይቅ/ሰከላ) ይነሳል (ከኢሉአባቦራ አይደለም!)። ወደ ሱዳንና ግብፅ ይፈሳል፤ በሱዳን (ካርቱም) ከነጭ ዓባይ (White Nile) ጋር ይቀላቀላል (merges) እና ሜዲትራኒያን ባሕር ይገባል። ኢትዮጵያ ለዓባይ ወንዝ ውኃ መጠን 85% ገደማ ታበረክታለች (15% ብቻ የሚለው ሀሰት ነው!)። ታላቁ የኢትዮጵያ ህዳሴ ግድብ (Grand Ethiopian Renaissance Dam — GERD) በኢትዮጵያ እየተገነባ ያለ ታላቅ የኃይል ማመንጫ ግድብ ነው።'
                },
                {
                  type: 'bilingualList',
                  title: 'Major Ethiopian Rivers on the Map (በገጽ 53 ካርታ የተዘረዘሩ ዋና ዋና የኢትዮጵያ ወንዞች)',
                  items: [
                    { en: '1. Abay (Blue Nile)', am: 'ዓባይ — በኢትዮጵያ ትልቁ ወንዝ፤ ወደ ሱዳንና ግብፅ ይፈሳል።' },
                    { en: '2. Baro', am: 'ባሮ — በምዕራብ ኢትዮጵያ (ጋምቤላ) የሚገኝ ወንዝ፤ ወደ ደቡብ ሱዳን ይፈሳል።' },
                    { en: '3. Genale', am: 'ገናሌ — በደቡብ ምሥራቅ ኢትዮጵያ የሚገኝ ወንዝ።' },
                    { en: '4. Tekeze', am: 'ተከዜ — በሰሜን ኢትዮጵያ የሚገኝ ወንዝ፤ ለኤሌክትሪክ ኃይልና ለመስኖ ያገለግላል።' },
                    { en: '5. Wabe Shebele', am: 'ዋቤ ሸበሌ — ወደ ሶማሊያ የሚፈስ ረጅም ወንዝ።' },
                    { en: '6. Awash', am: 'አዋሽ — ከምዕራብ ሸዋ ተነስቶ በአፋር ዳናኪል አሸዋ ውስጥ የሚሰምጥ ወንዝ።' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Pre-Listening Vocabulary (በገጽ 51 የተሰጡ ቁልፍ ቃላት)',
                  items: [
                    { en: 'streams', am: 'ጅረቶች / ትናንሽ ወንዞች' },
                    { en: 'huge', am: 'ግዙፍ / በጣም ትልቅ' },
                    { en: 'tributaries', am: 'ገባር ወንዞች (ወደ ትልቅ ወንዝ የሚገቡ ትናንሽ ወንዞች)' },
                    { en: 'contributes', am: 'ያበረክታል / አስተዋጽኦ ያደርጋል' },
                    { en: 'merges', am: 'ይቀላቀላል / ይገናኛል' },
                    { en: 'generate', am: 'ያመነጫል (ኃይል)' },
                    { en: 'volume', am: 'መጠን / የውኃ ይዘት' },
                    { en: 'mountains', am: 'ተራሮች' },
                    { en: 'develop', am: 'ማልማት / ማሳደግ' }
                  ]
                }
              ]
            },
            {
              heading: '2. Section Three: Reading — "The Awash River" (ገጽ 55–57)',
              blocks: [
                {
                  type: 'story',
                  title: 'The Awash River (የአዋሽ ወንዝ — ገጽ 56)',
                  text: 'English Text: "The Awash River originates from the central highlands of West Shewa Zone in Oromia Region. It flows through East Shewa Zone. It then goes to the Afar Region. Finally, it flows down to the Danakil [Depression]. It sinks in the sands in this area. This river is used for irrigation. It is used to grow banana, orange, sugar cane, etc. It is also used for drinking. The Koka [Dam] is constructed from this river. This dam was constructed during the Haile Silassie regime. It generates about 400 megawatt electric power."\n\nየአማርኛ ትርጉም፦ የአዋሽ ወንዝ በኦሮሚያ ክልል ከሚገኘው የምዕራብ ሸዋ ዞን መካከለኛ ደጋማ ቦታዎች ይመነጫል። በምሥራቅ ሸዋ ዞን በኩል ያልፋል። ከዚያም ወደ አፋር ክልል ይሄዳል። በመጨረሻም ወደ ዳናኪል (ደንከል) ዝቅተኛ ቦታ ፈስሶ በዚያ አካባቢ ባለው አሸዋ ውስጥ ይሰምጣል። ይህ ወንዝ ለመስኖ (irrigation) ያገለግላል። ሙዝ (banana)፣ ብርቱካን (orange)፣ ሸንኮራ አገዳ (sugar cane) እና የመሳሰሉትን ለማብቀል ይጠቅማል። ለመጠጥም (drinking) ያገለግላል። የቆቃ ግድብ (Koka Dam) በዚህ ወንዝ ላይ ተገንብቷል። ይህ ግድብ የተገነባው በቀዳማዊ ኃይለ ሥላሴ ዘመነ መንግሥት ነው። ወደ 400 ሜጋዋት የሚጠጋ የኤሌክትሪክ ኃይል ያመነጫል።'
                },
                {
                  type: 'table',
                  title: 'Summary Table of The Awash River (የአዋሽ ወንዝ ማጠቃለያ ሰንጠረዥ — ገጽ 55)',
                  headers: ['Feature (ባሕርይ)', 'English Answer', 'የአማርኛ ማብራሪያ'],
                  rows: [
                    ['Name of river', 'The Awash River', 'የአዋሽ ወንዝ'],
                    ['Originates in', 'Central highlands of West Shewa Zone (Oromia Region)', 'በኦሮሚያ ክልል የምዕራብ ሸዋ ዞን መካከለኛ ደጋማ ቦታዎች'],
                    ['Flows through', 'East Shewa Zone → Afar Region', 'በምሥራቅ ሸዋ ዞን → አፋር ክልል'],
                    ['Uses are', 'Irrigation (banana, orange, sugar cane), drinking, hydroelectric power (Koka Dam — 400 MW)', 'ለመስኖ (ሙዝ፣ ብርቱካን፣ ሸንኮራ አገዳ)፣ ለመጠጥ እና ለኤሌክትሪክ ኃይል (የቆቃ ግድብ — 400 ሜጋዋት)'],
                    ['Ends in', 'Danakil (sinks in the sands)', 'ዳናኪል (በአሸዋ ውስጥ ይሰምጣል)']
                  ]
                }
              ]
            },
            {
              heading: '3. Section Four: Vocabulary — River Synonyms & Context (ገጽ 57–59)',
              blocks: [
                {
                  type: 'table',
                  title: 'Activity 1: Word-Meaning Matching (የገጽ 57 የቃላት ማዛመድ)',
                  headers: ['Column A (Word)', 'Correct Meaning (Column B)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. begins', 'E. starts', 'ይጀምራል / ይነሳል'],
                    ['2. build', 'F. construct', 'መገንባት / መሥራት'],
                    ['3. produce', 'A. generate', 'ማመንጨት / ማምረት'],
                    ['4. sinks', 'B. goes deep into the soil', 'ወደ አፈር/አሸዋ ውስጥ ይሰምጣል'],
                    ['5. arid / desert (implied D)', 'D. dry', 'ደረቅ'],
                    ['6. central', 'C. middle', 'መካከለኛ'],
                    ['7. ends', 'G. stops flowing', 'ያበቃል / መፍሰሱን ያቆማል']
                  ]
                },
                {
                  type: 'list',
                  title: 'Activity 2 & 3 Completed Sentences (የገጽ 58 ባዶ ቦታ መሙላት መልሶች)',
                  ordered: true,
                  items: [
                    'Activity 2.1: The Abay River originates in the mountains. (የዓባይ ወንዝ ከተራሮች ይመነጫል።)',
                    'Activity 2.2: Rivers are used to generate electricity. (ወንዞች ኤሌክትሪክ ለማመንጨት ያገለግላሉ።)',
                    'Activity 2.3: A small stream flows by the side of our village. (አንድ ትንሽ ጅረት በመንደራችን ጎን ይፈሳል።)',
                    'Activity 2.4: Ethiopia is constructing a new dam. (ኢትዮጵያ አዲስ ግድብ እየገነባች ነው።)',
                    'Activity 2.5: A dam produces hydroelectric power. (ግድብ የውኃ ኤሌክትሪክ ኃይል ያመርታል።)',
                    'Activity 3.1: There is a small stream in our village. We get drinking water from it.',
                    'Activity 3.2: Tributaries are small rivers that join to make a big river.',
                    'Activity 3.3: Hydroelectric power generates electricity.',
                    'Activity 3.4: Abay is a huge river. It is also the longest river in the world.'
                  ]
                }
              ]
            },
            {
              heading: '4. Section Five: Grammar — Present Continuous Tense (ገጽ 59–62)',
              blocks: [
                {
                  type: 'formula',
                  title: 'Present Continuous Tense Formula (የአሁን ቀጣይ ጊዜ ቀመር)',
                  formula: 'Subject + be verb (am / is / are) + Verb + -ing'
                },
                {
                  type: 'definition',
                  term: 'When do we use Present Continuous Tense? (መቼ እንጠቀማለን?)',
                  text: 'The Present Continuous Tense shows that an action is taking place NOW or at the time of speaking. (ድርጊቱ አሁን በንግግር ወቅት እየተከናወነ መሆኑን ያሳያል።) Example: "The students are learning English." (ተማሪዎቹ እንግሊዝኛ እየተማሩ ነው።)'
                },
                {
                  type: 'table',
                  title: 'Subject + Be Verb + V-ing Chart (ገጽ 59)',
                  headers: ['Subject (ባለቤት)', 'Be Verb (ረዳት ግስ)', 'Verb + -ing Example', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['I', 'am', 'I am reading a newspaper.', 'እኔ ጋዜጣ እያነበብኩ ነው።'],
                    ['He / She / It / Singular noun (Martha, My mother)', 'is', 'He/She is reading a newspaper.', 'እሱ/እሷ ጋዜጣ እያነበበ/ች ነው።'],
                    ['We / You / They / Plural noun (The students, My brothers)', 'are', 'We/They are reading a newspaper.', 'እኛ/እነሱ ጋዜጣ እያነበብን/እያነበቡ ነው።']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Action Sentences from Page 60 & 62 (የገጽ 60 እና 62 ምሳሌ ዓረፍተ ነገሮች)',
                  items: [
                    { en: 'The students are playing football.', am: 'ተማሪዎቹ እግር ኳስ እየተጫወቱ ነው። (plural → are)' },
                    { en: 'My mother is cooking food.', am: 'እናቴ ምግብ እያበሰለች ነው። (singular → is)' },
                    { en: 'My brothers are reading newspapers.', am: 'ወንድሞቼ ጋዜጣ እያነበቡ ነው። (plural → are)' },
                    { en: 'The gardener is planting seedlings.', am: 'አትክልተኛው ችግኝ እየተከለ ነው። (singular → is)' },
                    { en: 'My sister is doing her homework now.', am: 'እህቴ አሁን የቤት ሥራዋን እየሠራች ነው። (singular → is)' },
                    { en: 'Martha is teaching English.', am: 'ማርታ እንግሊዝኛ እያስተማረች ነው። (singular → is)' },
                    { en: 'Fatuma is combing her hair. / Wakjira is reading a book.', am: 'ፋጡማ ፀጉሯን እያበጠረች ነው። / ዋቅጅራ መጽሐፍ እያነበበ ነው።' },
                    { en: 'Tadesse is washing his hands. / Haimanot is cleaning the house.', am: 'ታደሰ እጁን እየታጠበ ነው። / ሃይማኖት ቤት እያጸዳች ነው።' },
                    { en: 'Aster is cooking food. / Chaltu is playing tennis.', am: 'አስቴር ምግብ እያበሰለች ነው። / ጫልቱ ቴኒስ እየተጫወተች ነው።' },
                    { en: 'Hagos is riding a bicycle. / Gadissa is planting seedlings.', am: 'ሐጎስ ብስክሌት እየነዳ ነው። / ጋዲሳ ችግኝ እየተከለ ነው።' }
                  ]
                }
              ]
            },
            {
              heading: '5. Section Five (Cont.): Quantifiers, Countable & Uncountable Nouns (ገጽ 63–65)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Countable vs. Uncountable Nouns (የሚቆጠሩና የማይቆጠሩ ስሞች — ገጽ 64)',
                  text: 'Countable nouns are nouns that can be counted (በቁጥር የሚቆጠሩ ስሞች) — e.g., man, table, chair, duster, book, pen, exercise book, student, computer. Uncountable nouns are nouns that cannot be counted directly (በቀጥታ በቁጥር የማይቆጠሩ ስሞች) — e.g., sugar, water, milk, oil, teff, meat, sand, gas, paper, bread, money. To measure uncountable nouns, we use measurements like kilogram or litre.'
                },
                {
                  type: 'table',
                  title: 'Uncountable Nouns & Their Measurements (የማይቆጠሩ ስሞችና መለኪያዎቻቸው — ገጽ 64–65)',
                  headers: ['Uncountable Noun (የማይቆጠር ስም)', 'Measurement Phrase (መለኪያ)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['water (ውኃ)', 'a litre of water', 'አንድ ሊትር ውኃ'],
                    ['milk (ወተት)', 'a glass of milk', 'አንድ ብርጭቆ ወተት'],
                    ['oil (ዘይት)', 'a litre of oil / ten litres of oil', 'አንድ ሊትር ዘይት / አሥር ሊትር ዘይት'],
                    ['sugar (ስኳር)', 'three kilograms of sugar', 'ሦስት ኪሎ ግራም ስኳር'],
                    ['teff (ጤፍ)', '100 kilograms of teff', '100 ኪሎ ግራም ጤፍ'],
                    ['meat (ሥጋ)', 'a kilo of meat', 'አንድ ኪሎ ሥጋ'],
                    ['sand (አሸዋ)', 'a sack of sand', 'አንድ ጆንያ/ከረጢት አሸዋ'],
                    ['gas (ጋዝ)', '10 cubic meters of gas', '10 ኪዩቢክ ሜትር ጋዝ'],
                    ['paper (ወረቀት)', 'a ream of paper', 'አንድ ሪም ወረቀት']
                  ]
                },
                {
                  type: 'table',
                  title: 'Quantifiers Rules Table (የመጠን አመልካች ቃላት ሕግ — ገጽ 63–65)',
                  headers: ['Quantifier', 'Used With (ከምን ጋር ይገባል?)', 'Example & Amharic Translation'],
                  rows: [
                    ['many (ብዙ)', 'Countable plural nouns (የሚቆጠሩ ብዙ ስሞች)', 'many books / There are many people in the market. (ብዙ መጻሕፍት / ብዙ ሰዎች)'],
                    ['few (ጥቂት)', 'Countable plural nouns (የሚቆጠሩ ብዙ ስሞች)', 'few students / The students in class are very few. (ጥቂት ተማሪዎች)'],
                    ['much (ብዙ)', 'Uncountable nouns — mainly negative/questions (የማይቆጠሩ)', 'There is not much milk. (ብዙ ወተት የለም።)'],
                    ['little (ጥቂት)', 'Uncountable nouns (የማይቆጠሩ ስሞች)', 'There is little milk in the bottle. (በጠርሙሱ ውስጥ ጥቂት ወተት አለ።)'],
                    ['some (አንዳንድ / ጥቂት)', 'Positive sentences & polite requests (አዎንታዊ ዓ.ነገርና ትህትና ጥያቄ)', 'There is some sugar in the glass. / Can you lend me some money?'],
                    ['any (ምንም)', 'Negative sentences & questions (አሉታዊ ዓ.ነገርና ጥያቄ)', 'There is not any milk in the bottle. (በጠርሙሱ ውስጥ ምንም ወተት የለም።)'],
                    ['a lot of (ብዙ)', 'Both countable & uncountable (ለሁለቱም)', 'There are a lot of books in the library. / The woman has a lot of money.']
                  ]
                }
              ]
            },
            {
              heading: '6. Section Six: Writing — The Uses of Water (ገጽ 65)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Five Sentences on the Uses of Water (ስለ ውኃ ጥቅሞች 5 ዓረፍተ ነገሮች — ገጽ 65)',
                  items: [
                    { en: '1. Water is used for cleaning our houses.', am: 'ውኃ ቤታችንን ለማጽዳት ያገለግላል።' },
                    { en: '2. Water is used for washing our bodies.', am: 'ውኃ ሰውነታችንን ለመታጠብ ያገለግላል።' },
                    { en: '3. Water is used for drinking.', am: 'ውኃ ለመጠጥ ያገለግላል።' },
                    { en: '4. Water is used for washing clothes.', am: 'ውኃ ልብስ ለማጠብ ያገለግላል።' },
                    { en: '5. Water is used for growing crops.', am: 'ውኃ ሰብሎችን ለማብቀል ያገለግላል።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 3 (Page 56): Where does the Awash River originate, where does it end, when was Koka Dam constructed, and how much electricity does it generate?',
              answer: 'Originates: Central highlands of West Shewa Zone (Oromia Region). Ends: Danakil (sinks in the sands). Koka Dam: Constructed during the Haile Selassie regime; generates about 400 megawatts of electric power. Uses: Irrigation (banana, orange, sugar cane), drinking, and electricity.'
            },
            {
              question: '2. Listening Activity 4 (Page 52): True or False — (a) Ethiopia is not constructing a dam now. (b) Ethiopia contributes only 15% of the volume of the Abay River. (c) The Abay River originates in Illuababora.',
              answer: '(a) False (Ethiopia IS constructing the Grand Ethiopian Renaissance Dam). (b) False (Ethiopia contributes about 85% of the Abay River, not 15%). (c) False (Abay originates in the highlands of Gojjam/Lake Tana, not Illuababora).'
            },
            {
              question: '3. Grammar Activity 1 (Page 60): Complete with am/is/are — (1) The students ___ playing football. (2) My mother ___ cooking food. (3) My brothers ___ reading newspapers. (4) The gardener ___ planting seedlings. (5) My sister ___ doing her homework now. (6) Martha ___ teaching English.',
              answer: '(1) are  (2) is  (3) are  (4) is  (5) is  (6) is'
            },
            {
              question: '4. Grammar Activity 6 (Page 64): Fill in with (few, many, some, a lot of, little) — (1) There are ___ students in class. (2) There is ___ milk in the bottle. (3) The woman has ___ money. (4) There are ___ books in the library. (5) ___ people are talking about the war.',
              answer: '(1) few (or many)  (2) little  (3) some / a lot of  (4) a lot of / many  (5) Many / Some'
            },
            {
              question: '5. Grammar Activity 8 (Page 65): Fill in with (a lot of, many, some, much, few, any) — (1) There is ___ bread in the basket. (2) Can you lend me ___ money, please? (3) There is not ___ milk in the bottle. (4) There are ___ people in the market. (5) The students in class are very ___.',
              answer: '(1) a lot of / some  (2) some  (3) any (or much)  (4) many (or a lot of)  (5) few'
            }
          ]
        },
        part3: {
                     title: 'Unit 4 Practice Exam — RIVERS (33 Questions)',
          instructions: 'Read each question carefully. Click «ትርጉም» to see the Amharic translation when studying with a parent.',
          passages: [
            {
              id: 'eng-u4-p1',
              title: 'Reading Passage: The Awash River (ምንባብ — ለጥያቄ 1–4)',
              text: 'The Awash River originates from the central highlands of West Shewa Zone in Oromia Region. It flows through East Shewa Zone and goes to the Afar Region. Finally, it flows down to the Danakil and sinks in the sands. This river is used for irrigation to grow banana, orange, and sugar cane. It is also used for drinking. The Koka Dam was constructed on this river during the Haile Selassie regime and generates about 400 megawatts of electric power.',
              amTranslation: 'የአዋሽ ወንዝ በኦሮሚያ ክልል ከምዕራብ ሸዋ ዞን መካከለኛ ደጋማ ቦታዎች ይመነጫል። በምሥራቅ ሸዋ አልፎ ወደ አፋር ክልል ይሄዳል። በመጨረሻም ወደ ዳናኪል ፈስሶ በአሸዋ ውስጥ ይሰምጣል። ለመስኖ (ሙዝ፣ ብርቱካን፣ ሸንኮራ አገዳ) እና ለመጠጥ ያገለግላል። የቆቃ ግድብ በቀዳማዊ ኃይለ ሥላሴ ዘመን ተገንብቶ 400 ሜጋዋት ኤሌክትሪክ ያመነጫል።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u4-tf1',
              statement: '1. According to the passage, the Awash River originates in West Shewa Zone in Oromia Region.',
              amTranslation: 'በምንባቡ መሠረት የአዋሽ ወንዝ በኦሮሚያ ክልል ከምዕራብ ሸዋ ዞን ይመነጫል።',
              answer: true,
              explanation: 'ምንባቡ «The Awash River originates from the central highlands of West Shewa Zone in Oromia Region» ስለሚል እውነት (True) ነው።'
            },
            {
              id: 'eng-u4-tf2',
              statement: '2. The Awash River flows into the Mediterranean Sea.',
              amTranslation: 'የአዋሽ ወንዝ ወደ ሜዲትራኒያን ባሕር ይገባል።',
              answer: false,
              explanation: 'ወደ ሜዲትራኒያን ባሕር የሚገባው ዓባይ (Nile) ነው፤ አዋሽ በዳናኪል አሸዋ ውስጥ ይሰምጣል (sinks in the sands)። ስለዚህ ሀሰት (False) ነው።'
            },
            {
              id: 'eng-u4-tf3',
              statement: '3. Ethiopia contributes only 15% of the volume of the Abay River.',
              amTranslation: 'ኢትዮጵያ ለዓባይ ወንዝ ውኃ መጠን 15% ብቻ ታበረክታለች።',
              answer: false,
              explanation: 'ኢትዮጵያ ለዓባይ ወንዝ ውኃ መጠን 85% ገደማ ታበረክታለች እንጂ 15% ብቻ አይደለም (ገጽ 52)። ስለዚህ ሀሰት (False) ነው።'
            },
            {
              id: 'eng-u4-tf4',
              statement: '4. "Sugar" and "water" are uncountable nouns.',
              amTranslation: '«Sugar» (ስኳር) እና «water» (ውኃ) የማይቆጠሩ ስሞች ናቸው።',
              answer: true,
              explanation: 'ስኳርና ውኃ በቀጥታ በቁጥር ስለማይቆጠሩ (በኪሎግራምና በሊትር ስለሚለኩ) uncountable nouns ናቸው (ገጽ 64)። እውነት (True)።'
            },
            {
              id: 'eng-u4-tf5',
              statement: '5. The Present Continuous Tense shows an action happening at the time of speaking.',
              amTranslation: 'Present Continuous Tense ድርጊቱ በንግግር ወቅት (አሁን) እየተከናወነ መሆኑን ያሳያል።',
              answer: true,
              explanation: 'በገጽ 59 ሕግ መሠረት Present Continuous Tense (am/is/are + V-ing) አሁን እየተከናወነ ያለ ድርጊትን ያሳያል። እውነት (True)።'
            },
            {
              id: 'eng-u4-tf6',
              statement: '6. The Awash River is used for irrigation and drinking.',
              amTranslation: 'የአዋሽ ወንዝ ለመስኖና ለመጠጥ ያገለግላል።',
              answer: true,
              explanation: 'በምንባቡ መሠረት አዋሽ ለመስኖ (ሙዝ፣ ብርቱካን፣ ሸንኮራ አገዳ) እና ለመጠጥ ያገለግላል (ገጽ 51)። (ለልጅ፡ ወንዞች ለመስኖና ለመጠጥ ያገለግላሉ።)'
            },
            {
              id: 'eng-u4-tf7',
              statement: '7. The Blue Nile and the White Nile meet in Egypt.',
              amTranslation: 'ጥቁር ዓባይ እና ነጭ ዓባይ በግብጽ ይገናኛሉ።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! ሁለቱ ወንዞች በሱዳን (ካርቱም) ይገናኛሉ እንጂ በግብጽ አይደለም (ገጽ 51–52)። (ለልጅ፡ በሱዳን ይገናኛሉ።)'
            }
          ],
          matching: {
            instruction: 'Match the words or uncountable nouns in Column A with their correct meanings or measurements in Column B.',
            amTranslation: 'በአምድ «A» ያሉትን ቃላትና የማይቆጠሩ ስሞች በአምድ «B» ካሉት ትርጉማቸው ወይም መለኪያቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u4-m1', text: '6. construct', correctMatch: 'C' },
              { id: 'eng-u4-m2', text: '7. generate', correctMatch: 'A' },
              { id: 'eng-u4-m3', text: '8. tributaries', correctMatch: 'E' },
              { id: 'eng-u4-m4', text: '9. paper (measurement)', correctMatch: 'B' },
              { id: 'eng-u4-m5', text: '10. sand (measurement)', correctMatch: 'D' },
              { id: 'eng-u4-m6', text: '11. stream', correctMatch: 'F' },
              { id: 'eng-u4-m7', text: '12. merges', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'produce (electric power)' },
              { letter: 'B', text: 'a ream of paper' },
              { letter: 'C', text: 'build' },
              { letter: 'D', text: 'a sack of sand' },
              { letter: 'E', text: 'small rivers that join to make a big river' },
              { letter: 'F', text: 'a small, narrow river' },
              { letter: 'G', text: 'joins or combines together' }
            ],
            explanation: '6→C (construct=build)፣ 7→A (generate=produce)፣ 8→E (tributaries=ገባር ወንዞች)፣ 9→B (a ream of paper)፣ 10→D (a sack of sand)፣ 11→F (stream=ጅረት)፣ 12→G (merges=ይቀላቀላል) (ገጽ 57–65)።'
          },
          multipleChoice: [
            {
              id: 'eng-u4-mc1',
              question: '11. How many megawatts of electric power does the Koka Dam generate?',
              amTranslation: 'የቆቃ ግድብ ስንት ሜጋዋት የኤሌክትሪክ ኃይል ያመነጫል?',
              options: [
                { letter: 'A', text: '100 megawatts' },
                { letter: 'B', text: '400 megawatts' },
                { letter: 'C', text: '4,000 megawatts' },
                { letter: 'D', text: '15 megawatts' }
              ],
              answer: 'B',
              explanation: 'በገጽ 56 ምንባብ መሠረት የቆቃ ግድብ ወደ 400 ሜጋዋት (about 400 megawatt) የኤሌክትሪክ ኃይል ያመነጫል።'
            },
            {
              id: 'eng-u4-mc2',
              question: '12. Which crop is grown using irrigation from the Awash River?',
              amTranslation: 'ከአዋሽ ወንዝ በመስኖ የሚመረተው ሰብል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Banana' },
                { letter: 'B', text: 'Orange' },
                { letter: 'C', text: 'Sugar cane' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 56 ምንባብ ላይ ሙዝ (banana)፣ ብርቱካን (orange) እና ሸንኮራ አገዳ (sugar cane) ሦስቱም ተጠቅሰዋል። ስለዚህ «D. All» (ሁሉም) ነው።'
            },
            {
              id: 'eng-u4-mc3',
              question: '13. The students ______ football right now.',
              amTranslation: 'ተማሪዎቹ ልክ አሁን እግር ኳስ ______።',
              options: [
                { letter: 'A', text: 'is playing' },
                { letter: 'B', text: 'am playing' },
                { letter: 'C', text: 'are playing' },
                { letter: 'D', text: 'playing' }
              ],
              answer: 'C',
              explanation: '«The students» ብዙ ቁጥር (plural) ስለሆነ «are + V-ing» (are playing) ይወስዳል (ገጽ 60)።'
            },
            {
              id: 'eng-u4-mc4',
              question: '14. My mother ______ food in the kitchen now.',
              amTranslation: 'እናቴ አሁን በኩሽና ውስጥ ምግብ ______።',
              options: [
                { letter: 'A', text: 'are cooking' },
                { letter: 'B', text: 'is cooking' },
                { letter: 'C', text: 'am cooking' },
                { letter: 'D', text: 'cook' }
              ],
              answer: 'B',
              explanation: '«My mother» ነጠላ ስም (she) ስለሆነ «is cooking» ትክክለኛው መልስ ነው (ገጽ 60)።'
            },
            {
              id: 'eng-u4-mc5',
              question: '15. There is ______ milk in the bottle. (choose the correct quantifier for uncountable noun)',
              amTranslation: 'በጠርሙሱ ውስጥ ______ ወተት አለ። (ለማይቆጠር ስም ትክክለኛውን የመጠን ቃል ምረጥ)',
              options: [
                { letter: 'A', text: 'few' },
                { letter: 'B', text: 'many' },
                { letter: 'C', text: 'little' },
                { letter: 'D', text: 'a few' }
              ],
              answer: 'C',
              explanation: '«milk» የማይቆጠር ስም (uncountable noun) ስለሆነ «little» ይወስዳል፤ few እና many ለሚቆጠሩ ብዙ ስሞች ብቻ ናቸው (ገጽ 63)።'
            },
            {
              id: 'eng-u4-mc6',
              question: '16. There is not ______ milk in the bottle.',
              amTranslation: 'በጠርሙሱ ውስጥ ______ ወተት የለም።',
              options: [
                { letter: 'A', text: 'many' },
                { letter: 'B', text: 'few' },
                { letter: 'C', text: 'any' },
                { letter: 'D', text: 'a' }
              ],
              answer: 'C',
              explanation: 'ዓረፍተ ነገሩ አሉታዊ (negative: is not) እና milk የማይቆጠር ስለሆነ «any» ይገባል (ገጽ 65 Activity 8)።'
            },
            {
              id: 'eng-u4-mc7',
              question: '17. Which one of the following is a <u>countable</u> noun?',
              amTranslation: 'ከሚከተሉት ውስጥ <u>የሚቆጠር</u> ስም (countable noun) የቱ ነው?',
              options: [
                { letter: 'A', text: 'Water' },
                { letter: 'B', text: 'Oil' },
                { letter: 'C', text: 'Chair' },
                { letter: 'D', text: 'Teff' }
              ],
              answer: 'C',
              explanation: 'Chair (ወንበር) በቁጥር የሚቆጠር (1 chair, 2 chairs) ሲሆን water, oil, teff የማይቆጠሩ (uncountable) ናቸው (ገጽ 64)።'
            },
            {
              id: 'eng-u4-mc8',
              question: '18. Which one is a use of water?',
              amTranslation: 'ከሚከተሉት ውስጥ የውኃ ጥቅም የቱ ነው?',
              options: [
                { letter: 'A', text: 'For drinking' },
                { letter: 'B', text: 'For washing our bodies and clothes' },
                { letter: 'C', text: 'For growing crops and cleaning houses' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 65 Section Six ላይ የተዘረዘሩት 5ቱም የውኃ ጥቅሞች እዚህ ተካትተዋል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u4-mc9',
              question: '19. The Koka Dam on the Awash River generates about how many megawatts of electric power?',
              amTranslation: 'የቆቃ ግድብ ስንት ሜጋዋት ኤሌክትሪክ ያመነጫል?',
              options: [
                { letter: 'A', text: '400' },
                { letter: 'B', text: '100' },
                { letter: 'C', text: '85' },
                { letter: 'D', text: '15' }
              ],
              answer: 'A',
              explanation: 'በምንባቡ መሠረት የቆቃ ግድብ በቀዳማዊ ኃይለ ሥላሴ ዘመን ተገንብቶ ስለ 400 ሜጋዋት ኤሌክትሪክ ያመነጫል (ገጽ 51)። (ለልጅ፡ ግድብ = ኤሌክትሪክ ማመንጫ።)'
            },
            {
              id: 'eng-u4-mc10',
              question: '20. Which of these is an uncountable noun?',
              amTranslation: 'ከሚከተሉት ውስጥ የማይቆጠር ስም (uncountable noun) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'water' },
                { letter: 'B', text: 'chairs' },
                { letter: 'C', text: 'books' },
                { letter: 'D', text: 'apples' }
              ],
              answer: 'A',
              explanation: 'Water (ውኃ) የማይቆጠር ስም ነው (uncountable) (ገጽ 64)። (ለልጅ፡ ውኃ አንድ ሁለት አንልም።)'
            },
            {
              id: 'eng-u4-mc11',
              question: '21. Which sentence uses the Present Continuous Tense correctly?',
              amTranslation: 'Present Continuous Tenseን በትክክል የተጠቀመው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'I am reading a book now.' },
                { letter: 'B', text: 'I read a book now.' },
                { letter: 'C', text: 'I reading a book now.' },
                { letter: 'D', text: 'I reads a book now.' }
              ],
              answer: 'A',
              explanation: 'Present Continuous = am/is/are + verb-ing (ገጽ 59)። (ለልጅ፡ አሁን እየሆነ ያለ ድርጊት am/is/are + -ing።)'
            },
            {
              id: 'eng-u4-mc12',
              question: '22. Which river is mentioned as originating in West Shewa Zone?',
              amTranslation: 'በምዕራፉ መሠረት በምዕራብ ሸዋ ዞን እንደሚመነጭ የተጠቀሰው ወንዝ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Abay River' },
                { letter: 'B', text: 'Awash River' },
                { letter: 'C', text: 'Blue Nile' },
                { letter: 'D', text: 'White Nile' }
              ],
              answer: 'B',
              explanation: 'Awash River በምዕራብ ሸዋ ዞን ይመነጫል (ገጽ 55)። (ለልጅ፡ Awash = አዋሽ ወንዝ።)'
            },
            {
              id: 'eng-u4-mc13',
              question: '23. Which pair shows a correct quantifier with an uncountable noun?',
              amTranslation: 'ከማይቆጠሩ ስሞች ጋር ትክክለኛ መለኪያ ያሳየው ጥንድ የቱ ነው?',
              options: [
                { letter: 'A', text: 'a sack of sand' },
                { letter: 'B', text: 'a ream of paper' },
                { letter: 'C', text: 'a glass of water' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'sand (የአሸዋ ሳቅ)፣ paper (የወረቀት ሪም) እና water (የውኃ ብርጭቆ) ሦስቱም ትክክል ናቸው (ገጽ 64)። (ለልጅ፡ ሦስቱም ትክክል ናቸው።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u4-sa1',
              prompt: '19. Complete the Present Continuous form: I ______ (read) a newspaper now.',
              amTranslation: 'በPresent Continuous ሙላ፦ እኔ አሁን ጋዜጣ ______ (read)።',
              type: 'fillBlank',
              acceptableAnswers: ['am reading'],
              modelAnswer: 'am reading',
              explanation: 'ከ«I» ጋር «am» እና «verb + ing» ስለሚገባ «am reading» ይሆናል (ገጽ 59)።'
            },
            {
              id: 'eng-u4-sa2',
              prompt: '20. Fill in the blank: The students in class are very ______ (few / little).',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ በክፍል ውስጥ ያሉት ተማሪዎች በጣም ______ ናቸው (few / little)።',
              type: 'fillBlank',
              acceptableAnswers: ['few'],
              modelAnswer: 'few',
              explanation: '«students» የሚቆጠር ብዙ ስም (countable plural) ስለሆነ «few» ይወስዳል (ገጽ 65)።'
            },
            {
              id: 'eng-u4-sa3',
              prompt: '21. Fill in the blank: Can you lend me ______ money, please? (some / many)',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ እባክህ ______ ገንዘብ ልታበድረኝ ትችላለህ? (some / many)',
              type: 'fillBlank',
              acceptableAnswers: ['some'],
              modelAnswer: 'some',
              explanation: '«money» የማይቆጠር ስም ሲሆን በትህትና ጥያቄ (polite request) «some» እንጠቀማለን (ገጽ 65)።'
            },
            {
              id: 'eng-u4-sa4',
              prompt: '22. Name the two rivers that meet in Sudan to form the Nile River.',
              amTranslation: 'በሱዳን ተገናኝተው የዓባይን (Nile) ወንዝ የሚፈጥሩትን ሁለት ወንዞች ስም ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['Blue Nile and White Nile', 'Abay and White Nile', 'The Blue Nile and the White Nile'],
              modelAnswer: 'The Blue Nile (Abay) and the White Nile',
              explanation: 'በገጽ 51–52 መሠረት Blue Nile (ጥቁር ዓባይ/ዓባይ) እና White Nile (ነጭ ዓባይ) በሱዳን (ካርቱም) ይገናኛሉ።'
            },
            {
              id: 'eng-u4-sa5',
              prompt: '23. Fill in the blank: The Awash River sinks in the ______.',
              amTranslation: 'የጎደለውን ቃል በመሙላት ጻፉ፡ የአዋሽ ወንዝ በ______ ውስጥ ይሰምጣል።',
              type: 'fillBlank',
              acceptableAnswers: ['sands', 'sand'],
              modelAnswer: 'sands',
              explanation: 'በምንባቡ መሠረት አዋሽ ወደ ዳናኪል ፈስሶ በአሸዋ (sands) ውስጥ ይሰምጣል (ገጽ 51)። (ለልጅ፡ ወንዙ በአሸዋ ይጠፋል።)'
            },
            {
              id: 'eng-u4-sa6',
              prompt: '24. Write one use of rivers (or water).',
              amTranslation: 'የወንዞች (ወይም የውኃ) አንድ ጥቅም በእንግሊዝኛ ጻፉ።',
              type: 'shortAnswer',
              acceptableAnswers: ['for drinking', 'for irrigation', 'for washing'],
              modelAnswer: 'For drinking and irrigation.',
              explanation: 'ወንዞች ለመጠጥ፣ ለመስኖ፣ ለማጠብ እና ለሌሎች ጥቅሞች ያገለግላሉ (ገጽ 51, 65)። (ለልጅ፡ ውኃ ለመጠጥና ለመስኖ ይረዳል።)'
            }
          ]
        }
      },
      {
        id: 'english-u5',
        number: 5,
        title: 'Unit 5: CASH CROPS (የገቢ ሰብሎች)',
        englishTitle: 'Unit 5: CASH CROPS',
        pageRange: 'ገጽ 66–81',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 66–68) — Coffee plant origin & likes/dislikes',
          'Section Two: Speaking (ገጽ 69–74) — Likes, dislikes, preferences & Ethiopian Coffee Ceremony',
          'Section Three: Reading (ገጽ 75–78) — "Cash Crops" vs. subsistence crops',
          'Section Four: Vocabulary (ገጽ 78) — Contextual meanings',
          'Section Five: Grammar (ገጽ 79–80) — Plural Formation (regular & irregular nouns)',
          'Section Six: Writing (ገጽ 81) — Writing correct sentences'
        ],
        part1: {
          objectives: [
            'Listen to a story about the origin of the coffee plant and distinguish facts about Ethiopia, Yemen, Brazil, Latin America, and USA. (ስለ ቡና ተክል መገኛ አዳምጦ ስለ ኢትዮጵያ፣ የመን፣ ብራዚል፣ ላቲን አሜሪካና አሜሪካ ዋና እውነታዎችን መለየት።)',
            'Express likes, dislikes, and preferences using "like", "don\'t like", and "prefer ... to ...". (የሚወዱትን፣ የማይወዱትንና ምርጫን በ"like", "don\'t like", "prefer...to" መግለጽ።)',
            'Describe the Ethiopian Coffee Ceremony (Abol, Tona, Baraka) and the parts of a Jebena (clay coffee pot). (የኢትዮጵያን የቡና ሥነ-ሥርዓት — አቦል፣ ቶና፣ በረካ — እና የጀበናን ክፍሎች መግለጽ።)',
            'Read the "Cash Crops" passage and differentiate Cash (Market/Profit) Crops from Subsistence Crops. («Cash Crops» ምንባብን አንብቦ የገቢ ሰብሎችንና የምግብ/መተዳደሪያ ሰብሎችን መለየት።)',
            'Form Regular and Irregular Plurals correctly (girl→girls, potato→potatoes, man→men, woman→women, tooth→teeth, ox→oxen, sheep→sheep). (መደበኛ እና ኢ-መደበኛ የብዙ ቁጥር ስሞችን በትክክል መመሥረት።)',
            'Write correct sentences using unit vocabulary and singular/plural nouns with matching verbs. (የምዕራፉን ቃላትና ነጠላ/ብዙ ስሞችን ከትክክለኛ ግስ ጋር በመጠቀም ዓረፍተ ነገር መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 66–68) — Origin of Coffee & Yes/No Questions about Likes',
            'Section Two: Speaking (መናገር — ገጽ 69–74) — Likes/Dislikes/Preferences, Phone Invitation, Ethiopian Coffee Ceremony & Jebena',
            'Section Three: Reading (ማንበብ — ገጽ 75–78) — "Cash Crops" (Cash/Market Crops vs. Subsistence Crops)',
            'Section Four: Vocabulary (ቃላት — ገጽ 78) — Contextual Meanings from the Reading Passage',
            'Section Five: Grammar (ሰዋስው — ገጽ 79–80) — Plural Formation (Regular & Irregular Nouns)',
            'Section Six: Writing (መጻፍ — ገጽ 81) — Writing Correct Sentences with Singular/Plural Subject-Verb Agreement'
          ],
          keyTerms: [
            { term: 'Cash Crops / Market Crops / Profit Crops (የገቢ / የገበያ ሰብሎች)', definition: 'Crops that farmers grow for selling and making profit — ገበሬዎች ለሽያጭና ለትርፍ የሚያመርቷቸው ሰብሎች (coffee, pulses, cotton, flowers, corn, oilseeds)።' },
            { term: 'Subsistence Crops (የምግብ / የቤተሰብ መተዳደሪያ ሰብሎች)', definition: 'Crops that farmers produce to feed their own family — ገበሬዎች ለራሳቸው ቤተሰብ ምግብነት የሚያመርቷቸው ሰብሎች።' },
            { term: 'Origin (መገኛ / መነሻ)', definition: 'The place where something first came from — አንድ ነገር መጀመሪያ የተገኘበት ቦታ (Ethiopia is the origin of coffee)።' },
            { term: 'Profit (ትርፍ / ገቢ)', definition: 'Income or money gained from selling — ከሽያጭ የሚገኝ ገቢ/ትርፍ።' },
            { term: 'Decrease (መቀነስ / መውረድ)', definition: 'To decline or go down — መቀነስ (When there are more cash crops, prices decrease)።' },
            { term: 'Prefer ... to ... (ከ... ይልቅ ... እመርጣለሁ)', definition: 'To like one thing more than another — አንዱን ከሌላው አስበልጦ መውደድ (ምሳሌ፡ I prefer coffee to tea)።' },
            { term: 'Abol, Tona, Baraka (አቦል፣ ቶና፣ በረካ)', definition: 'The three rounds of serving coffee in the traditional Ethiopian Coffee Ceremony — በኢትዮጵያ ባህላዊ የቡና ሥነ-ሥርዓት ሦስቱ የቡና ዙሮች።' },
            { term: 'Jebena (ጀበና)', definition: 'Traditional Ethiopian clay coffee pot with a spherical base, a neck, a pouring spout, a handle, and a straw lid — የሸክላ ቡና ማፍያ።' },
            { term: 'Plural Formation (የብዙ ቁጥር አመሠራረት)', definition: 'Changing singular (one) nouns to plural (more than one): Regular (+s / +es) vs. Irregular (man→men, woman→women, tooth→teeth, ox→oxen, sheep→sheep).' }
          ],
          examHighlights: [
            'Coffee Facts (ገጽ 67–68): Ethiopia = the origin of coffee; Yemen = where coffee was drunk in earliest times; Brazil = leading producer and exporter of coffee; Latin America = leading coffee-producing continent; Developing countries = produce more coffee beans; USA = one of the coffee-dependent countries; Coffee = popular drink and major export commodity.',
            'Likes & Preferences (ገጽ 70): "I like coffee." / "I don\'t like milk." / "I prefer coffee to tea." (ሁልጊዜ prefer + A + TO + B — "than" አይገባም!)።',
            'Ethiopian Coffee Ceremony (ገጽ 73–74): Steps = Roasting (መቁላት) → Grinding in wooden mortar & pestle (መውቀጥ) → Boiling in clay coffee pot / Jebena (ማፍላት) → Settling (ማስከን) → Pouring & Serving (መቅዳት)። 3 Rounds: 1st = Abol (አቦል), 2nd = Tona (ቶና), 3rd = Baraka (በረካ)። Served with Kolo (ቆሎ — roasted corn) and burning incense (ዕጣን)።',
            'Cash Crops vs. Subsistence Crops (ገጽ 76–77): Cash crops = grown for profit/selling (coffee, pulses, cotton, flowers, corn, oilseeds). Subsistence crops = grown to feed the farmer\'s own family. Rich countries buy cash crops from poor countries (NOT the reverse!). More cash crops → price decreases; Less cash crops → price increases!',
            'Irregular Plurals (ለፈተና ወሳኝ — ገጽ 79–80!): man→men | woman→women | tooth→teeth | ox→oxen | sheep→sheep (አይቀየርም!) | potato→potatoes | girl→girls | bird→birds | donkey→donkeys | cow→cows | lion→lions.'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One: Listening — The Story of Coffee (ገጽ 66–68)',
              blocks: [
                {
                  type: 'table',
                  title: 'Activity 3: Coffee Story Facts Matching (ገጽ 67)',
                  headers: ['Column A', 'Matched Fact (Column B)', 'የአማርኛ ማብራሪያ'],
                  rows: [
                    ['1. Ethiopia', 'F. The origin of coffee', 'ኢትዮጵያ — የቡና መገኛ ሀገር'],
                    ['2. Yemen', 'E. Coffee drunk in earliest times', 'የመን — ቡና በጥንት ጊዜ የተጠጣባት ሀገር'],
                    ['3. Developing countries', 'A. More production of coffee beans', 'በማደግ ላይ ያሉ ሀገራት — ብዙ የቡና ፍሬ ያመርታሉ'],
                    ['4. Brazil', 'B. Country that is a leading producer and exporter of coffee', 'ብራዚል — ቀዳሚ ቡና አምራችና ላኪ ሀገር'],
                    ['5. USA', 'D. One of the coffee dependent countries', 'አሜሪካ — በቡና ላይ ጥገኛ/ተጠቃሚ ከሆኑ ሀገራት አንዷ'],
                    ['6. Coffee', 'C. Popular drink and one of the major export commodities', 'ቡና — ተወዳጅ መጠጥና ዋነኛ የወጪ ንግድ ምርት'],
                    ['7. Latin America', 'G. The leading coffee producing continent', 'ላቲን አሜሪካ — ቀዳሚ ቡና አምራች አህጉር']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Activity 4: Vocabulary Meanings (ገጽ 67)',
                  items: [
                    { en: '1. Leading = d. the most outstanding', am: 'ቀዳሚ / ከሁሉ የላቀ' },
                    { en: '2. Beans = e. seed / plants', am: 'ፍሬ / ዘር (የቡና ፍሬ)' },
                    { en: '3. Dependent = a. relying heavily on', am: 'ጥገኛ / በሌላ ላይ የተመሠረተ' },
                    { en: '4. Originated = b. was found (first started)', am: 'ተገኘ / መነጨ' },
                    { en: '5. Earth = c. globe', am: 'ምድር / ዓለም' }
                  ]
                },
                {
                  type: 'list',
                  title: 'Activity 6: Listening True/False Answers (ገጽ 68)',
                  ordered: true,
                  items: [
                    'Coffee is both a popular drink and a major export commodity. → TRUE (እውነት)',
                    'Brazil exports two types of commodities. → FALSE (ሀሰት — ብራዚል ቀዳሚ ቡና ላኪ ሀገር ተብላለች እንጂ ሁለት ምርት ብቻ አትልክም)',
                    'Only the USA is a coffee dependent country. → FALSE (ሀሰት — «One of the coffee dependent countries» እንጂ USA ብቻ አይደለችም)',
                    'Developed countries produce more coffee than developing ones. → FALSE (ሀሰት — በማደግ ላይ ያሉ ሀገራት / developing countries ብዙ ቡና ያመርታሉ)',
                    'Coffee was first cultivated in Yemen. → FALSE (ሀሰት — የቡና መገኛ ኢትዮጵያ ናት፤ የመን በጥንት ጊዜ ቡና የተጠጣባት ናት)'
                  ]
                }
              ]
            },
            {
              heading: '2. Section Two: Speaking — Likes/Dislikes, Ethiopian Coffee Ceremony & Jebena (ገጽ 69–74)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Expressing Likes, Dislikes & Preferences (መውደድን፣ አለመውደድንና ምርጫን መግለጽ — ገጽ 66, 70)',
                  items: [
                    { en: 'Do you like tea? — Yes, I do. / No, I don\'t.', am: 'ሻይ ትወዳለህ? — አዎ፣ እወዳለሁ። / አይ፣ አልወድም።' },
                    { en: 'I like coffee.', am: 'እኔ ቡና እወዳለሁ።' },
                    { en: 'I don\'t like milk. / I don\'t like telling lies.', am: 'እኔ ወተት አልወድም። / ውሸት መናገር አልወድም።' },
                    { en: 'I prefer coffee to tea.', am: 'እኔ ከሻይ ይልቅ ቡና እመርጣለሁ። (ማስታወሻ፡ prefer ... TO ... እንጂ than አይደለም!)' },
                    { en: 'Polite Invitation & Refusal (ገጽ 72): "Do you like to join me?" → "I am afraid, I can\'t!" → "Oh, sorry! It does not matter! We can make it another time."', am: 'ትህትና ያለው ግብዣና ምላሽ፦ «አብረሽኝ ልትሄጂ ትፈልጊያለሽ?» → «ይቅርታ አልችልም!» → «ችግር የለም! ሌላ ጊዜ እናደርገዋለን።»' }
                  ]
                },
                {
                  type: 'story',
                  title: 'Ethiopian Coffee Ceremony (የኢትዮጵያ የቡና ሥነ-ሥርዓት — ገጽ 73–74)',
                  text: 'English Summary: The coffee ceremony has two main phases: the boiling phase and the serving phase.\n1. Roasting (መቁላት): First, coffee beans are roasted over an open oven in a pan.\n2. Grinding (መውቀጥ): Next, the roasted beans are ground traditionally in a wooden mortar and pestle (ሙቀጫና ዘነዘና).\n3. Boiling (ማፍላት): The coffee powder is put into a clay coffee pot (Jebena) with boiled water and left to boil for a few minutes.\n4. Settling (ማስከን): The pot is removed from the oven and kept for a couple of minutes to settle.\n5. Pouring & Serving (መቅዳትና ማቅረብ): The coffee is poured into cups and served. Coffee is boiled THREE times:\n   • First round = "Abol" (አቦል)\n   • Second round = "Tona" (ቶና)\n   • Third round = "Baraka" (በረካ)\nRoasted corn ("Kolo" / ቆሎ) is usually served with the coffee, and traditional incense (ዕጣን) is burned.'
                },
                {
                  type: 'definition',
                  term: 'Description of a "Jebena" (የጀበና መግለጫ — ገጽ 74)',
                  text: 'The clay coffee pot (Jebena in Amharic) is made of pottery (ሸክላ). Its parts are: (1) Spherical base (ክብ መሠረት/ሆድ), (2) Neck (አንገት), (3) Pouring spout (መቅጃ አፍ/ከንፈር), (4) Handle (እጀታ — connects the neck with the base / a structure with which we hold something), and (5) Straw lid (የሣር ክዳን — lid means cover).'
                }
              ]
            },
            {
              heading: '3. Section Three & Four: Reading "Cash Crops" & Vocabulary (ገጽ 75–78)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: Cash Crops (የገቢ ሰብሎች — ገጽ 76)',
                  text: 'English Text: "Farmers grow crops for two purposes. The crops they grow for profit or selling are called cash crops or market crops. But the crops they produce to feed their own family are called subsistence crops. Examples of common cash crops in Ethiopia are coffee, pulses, cotton, flowers, corn, and oilseeds. Cash crops are usually bought by people who do not have their own farm. Different countries have different needs for cash crops. Rich countries buy cash crops from poor countries. The prices of cash crops differ from time to time. When there are more cash crops, price decrease[s]."\n\nየአማርኛ ትርጉም፦ ገበሬዎች ሰብሎችን ለሁለት ዓላማዎች ያመርታሉ። ለትርፍ ወይም ለሽያጭ የሚያመርቷቸው ሰብሎች የገቢ ሰብሎች (cash crops) ወይም የገበያ ሰብሎች (market crops) ይባላሉ። የራሳቸውን ቤተሰብ ለመመገብ የሚያመርቷቸው ሰብሎች ግን የመተዳደሪያ/የምግብ ሰብሎች (subsistence crops) ይባላሉ። በኢትዮጵያ የተለመዱ የገቢ ሰብሎች ምሳሌዎች፦ ቡና (coffee)፣ ጥራጥሬዎች (pulses)፣ ጥጥ (cotton)፣ አበቦች (flowers)፣ በቆሎ (corn) እና የቅባት እህሎች (oilseeds) ናቸው። የገቢ ሰብሎች አብዛኛውን ጊዜ የራሳቸው እርሻ በሌላቸው ሰዎች ይገዛሉ። ሀብታም ሀገራት ከድሃ ሀገራት የገቢ ሰብሎችን ይገዛሉ። የገቢ ሰብሎች ዋጋ ከጊዜ ወደ ጊዜ ይለያያል። ብዙ የገቢ ሰብሎች ሲኖሩ (ምርት ሲበዛ) ዋጋቸው ይቀንሳል (ምርት ሲቀንስ ደግሞ ዋጋቸው ይጨምራል)።'
                },
                {
                  type: 'table',
                  title: 'Comparison: Cash Crops vs. Subsistence Crops (ገጽ 75–77)',
                  headers: ['Type (ዓይነት)', 'Purpose (ዓላማ)', 'Examples (ምሳሌዎች)'],
                  rows: [
                    ['Cash Crops (major / market / profit crops)', 'Grown for selling and profit (ለሽያጭና ለትርፍ)', 'Coffee (ቡና), pulses (ጥራጥሬ), cotton (ጥጥ), flowers (አበባ), corn (በቆሎ), oilseeds (የቅባት እህሎች)'],
                    ['Subsistence Crops (minor crops)', 'Produced to feed the farmer\'s own family (ለራስ ቤተሰብ ምግብነት)', 'Food crops eaten at home by the farmer\'s family']
                  ]
                },
                {
                  type: 'table',
                  title: 'Section Four Vocabulary: Contextual Meanings (የገጽ 78 የቃላት ፍቺ)',
                  headers: ['Word from Passage', 'Correct Meaning', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. profit', 'b. income', 'ትርፍ / ገቢ'],
                    ['2. usually', 'a. often', 'አብዛኛውን ጊዜ / ብዙ ጊዜ'],
                    ['3. subsistence', 'd. for eating purpose', 'ለምግብነት / ለመተዳደሪያ'],
                    ['4. needs', 'g. demand', 'ፍላጎት'],
                    ['5. rich', 'h. wealthy', 'ሀብታም / ባለጸጋ'],
                    ['6. decrease', 'c. decline', 'መቀነስ / መውረድ']
                  ]
                }
              ]
            },
            {
              heading: '4. Section Five & Six: Grammar — Plural Formation & Writing (ገጽ 79–81)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Singular vs. Plural Nouns (ነጠላ እና ብዙ ቁጥር ስሞች — ገጽ 79–80)',
                  text: 'A singular noun names ONE person, animal, place, or thing (ነጠላ ስም = አንድ ነገር). A plural noun names MORE THAN ONE (ብዙ ስም = ከአንድ በላይ). Regular plurals add "-s" or "-es" (girl → girls, potato → potatoes). Irregular plurals change their spelling or stay the same (man → men, woman → women, tooth → teeth, ox → oxen, sheep → sheep).'
                },
                {
                  type: 'table',
                  title: 'Complete Singular–Plural Table from Unit 5 (ገጽ 79–81 ሁሉም ቃላት)',
                  headers: ['Singular (ነጠላ)', 'Plural (ብዙ)', 'Type (ዓይነት)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['girl', 'girls', 'Regular (+s)', 'ልጃገረድ → ልጃገረዶች'],
                    ['bird', 'birds', 'Regular (+s)', 'ወፍ → ወፎች'],
                    ['donkey', 'donkeys', 'Regular (+s)', 'አህያ → አህዮች'],
                    ['cow', 'cows', 'Regular (+s)', 'ላም → ላሞች'],
                    ['lion', 'lions', 'Regular (+s)', 'አንበሳ → አንበሶች'],
                    ['cash crop', 'cash crops', 'Regular (+s)', 'የገቢ ሰብል → የገቢ ሰብሎች'],
                    ['potato', 'potatoes', 'Regular (+es after -o)', 'ድንች → ድንቾች'],
                    ['man', 'men', 'Irregular (vowel change)', 'ወንድ/ሰው → ወንዶች/ሰዎች'],
                    ['woman', 'women', 'Irregular (vowel change)', 'ሴት → ሴቶች'],
                    ['tooth', 'teeth', 'Irregular (oo → ee)', 'ጥርስ → ጥርሶች'],
                    ['ox', 'oxen', 'Irregular (+en)', 'በሬ → በሬዎች'],
                    ['sheep', 'sheep', 'Irregular (unchanged!)', 'በግ → በጎች (አይቀየርም!)']
                  ]
                },
                {
                  type: 'list',
                  title: 'Section Six: Sample Correct Sentences (ገጽ 81 — Subject-Verb Agreement)',
                  ordered: true,
                  items: [
                    'Profit: Farmers sell cash crops to make a profit. (ገበሬዎች ትርፍ ለማግኘት የገቢ ሰብሎችን ይሸጣሉ።)',
                    'Sell: Poor countries sell coffee to rich countries. (ድሃ ሀገራት ቡና ለሀብታም ሀገራት ይሸጣሉ።)',
                    'Coffee: Coffee is the most famous cash crop in Ethiopia. (ቡና በኢትዮጵያ በጣም ታዋቂ የገቢ ሰብል ነው።)',
                    'Ceremony: The Ethiopian coffee ceremony has three rounds. (የኢትዮጵያ የቡና ሥነ-ሥርዓት ሦስት ዙሮች አሉት።)',
                    'Singular vs. Plural Verbs: A lion is strong. / Lions are strong. | My tooth hurts. / My teeth are white. | Coffee is a cash crop. / Coffee and cotton are cash crops.'
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 4 (Page 77): True or False — (1) A cash crop is a profit crop. (2) Prices for cash crops change from time to time. (3) Poor countries buy cash crops from rich countries. (4) Prices increase as the production of cash crops decreases. (5) People who do not have their own farm buy cash crops. (6) Subsistence crops are usually produced for the producer\'s family. (7) Cotton and pulses are examples of cash crops. (8) Cash crops are grown for sale.',
              answer: '(1) True  (2) True  (3) False (Rich countries buy cash crops from poor countries)  (4) True  (5) True  (6) True  (7) True  (8) True'
            },
            {
              question: '2. Reading Activity 5 (Page 78): (1) What are cash crops? (2) What do we get when we sell cash crops? (3) What is the difference between subsistence crops and market crops?',
              answer: '(1) Cash crops are crops grown for selling and profit. (2) We get profit / income (money). (3) Subsistence crops are produced to feed the farmer\'s own family, whereas market (cash) crops are produced for selling and profit.'
            },
            {
              question: '3. Grammar Activity 3 (Page 80): Change these plural nouns into singular: teeth, sheep, oxen, birds, donkeys, cows.',
              answer: 'teeth → tooth | sheep → sheep | oxen → ox | birds → bird | donkeys → donkey | cows → cow'
            },
            {
              question: '4. Speaking Activity 7 (Page 74): Name the three rounds of serving traditional coffee in Amharic.',
              answer: 'First round: Abol (አቦል) | Second round: Tona (ቶና) | Third round: Baraka (በረካ)'
            },
            {
              question: '5. Grammar Activity 1 (Page 79): Give the singular form of: Potatoes, Men, Girls, Women.',
              answer: 'Potatoes → Potato | Men → Man | Girls → Girl | Women → Woman'
            }
          ]
        },
        part3: {
                     title: 'Unit 5 Practice Exam — CASH CROPS (33 Questions)',
          instructions: 'Answer all questions carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u5-p1',
              title: 'Reading Passage: Cash Crops (ምንባብ — ለጥያቄ 1–4)',
              text: 'Farmers grow crops for two purposes. The crops they grow for profit or selling are called cash crops or market crops. The crops they produce to feed their own family are called subsistence crops. Common cash crops in Ethiopia include coffee, pulses, cotton, flowers, corn, and oilseeds. Rich countries buy cash crops from poor countries. When there are more cash crops, the price decreases.',
              amTranslation: 'ገበሬዎች ሰብሎችን ለሁለት ዓላማ ያመርታሉ። ለትርፍ ወይም ለሽያጭ የሚያመርቷቸው የገቢ/የገበያ ሰብሎች (cash crops) ይባላሉ። ቤተሰባቸውን ለመመገብ የሚያመርቷቸው ደግሞ የምግብ ሰብሎች (subsistence crops) ይባላሉ። በኢትዮጵያ የተለመዱ የገቢ ሰብሎች ቡና፣ ጥራጥሬ፣ ጥጥ፣ አበባ፣ በቆሎ እና የቅባት እህሎች ናቸው። ሀብታም ሀገራት ከድሃ ሀገራት ይገዛሉ። ምርቱ ሲበዛ ዋጋው ይቀንሳል።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u5-tf1',
              statement: '1. According to the passage, a cash crop is also called a market crop or profit crop.',
              amTranslation: 'በምንባቡ መሠረት የገቢ ሰብል (cash crop) የገበያ ሰብል ወይም የትርፍ ሰብል ይባላል።',
              answer: true,
              explanation: 'በገጽ 76–77 መሠረት cash crops ለሽያጭና ለትርፍ ስለሚመረቱ market crops / profit crops ይባላሉ። እውነት (True)።'
            },
            {
              id: 'eng-u5-tf2',
              statement: '2. Poor countries buy cash crops from rich countries.',
              amTranslation: 'ድሃ ሀገራት ከሀብታም ሀገራት የገቢ ሰብሎችን ይገዛሉ።',
              answer: false,
              explanation: 'በምንባቡ መሠረት ሀብታም ሀገራት ከድሃ ሀገራት ይገዛሉ (Rich countries buy cash crops from poor countries) እንጂ በተቃራኒው አይደለም። ሀሰት (False)።'
            },
            {
              id: 'eng-u5-tf3',
              statement: '3. Ethiopia is the origin of coffee.',
              amTranslation: 'ኢትዮጵያ የቡና መገኛ ሀገር ናት።',
              answer: true,
              explanation: 'በገጽ 67 የማዳመጥ ትምህርት መሠረት ኢትዮጵያ የቡና መገኛ (the origin of coffee) ናት። እውነት (True)።'
            },
            {
              id: 'eng-u5-tf4',
              statement: '4. The plural form of "sheep" is "sheeps".',
              amTranslation: 'የ«sheep» (በግ) ብዙ ቁጥር «sheeps» ነው።',
              answer: false,
              explanation: '«sheep» በነጠላም በብዙም ሳይቀየር «sheep» ይባላል (one sheep, many sheep) እንጂ «sheeps» አይባልም (ገጽ 80)። ሀሰት (False)።'
            },
            {
              id: 'eng-u5-tf5',
              statement: '5. In the Ethiopian coffee ceremony, the third round of coffee is called "Baraka".',
              amTranslation: 'በኢትዮጵያ የቡና ሥነ-ሥርዓት ሦስተኛው ዙር ቡና «በረካ» (Baraka) ይባላል።',
              answer: true,
              explanation: 'ሦስቱ ዙሮች በቅደም ተከተል Abol (1ኛ)፣ Tona (2ኛ)፣ Baraka (3ኛ) ናቸው (ገጽ 73)። እውነት (True)።'
            },
            {
              id: 'eng-u5-tf6',
              statement: '6. Coffee is one of the cash crops.',
              amTranslation: 'ቡና ከገቢ ሰብሎች (cash crops) አንዱ ነው።',
              answer: true,
              explanation: 'በገጽ 76 መሠረት coffee (ቡና) ከcash crops አንዱ ነው። (ለልጅ፡ ለገንዘብ የሚመረት ሰብል = cash crop።)'
            },
            {
              id: 'eng-u5-tf7',
              statement: '7. Subsistence crops are grown mainly to sell for profit.',
              amTranslation: 'የቤተሰብ ምግብ ሰብሎች (subsistence crops) ዋናው ዓላማቸው ለሽያጭ የትርፍ ማግኘት ነው።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! Subsistence crops ለቤተሰብ ምግብነት የሚመረቱ ናቸው፤ ለሽያጭ የሚመረቱ ደግሞ cash crops ናቸው (ገጽ 76)። (ለልጅ፡ subsistence = ለቤተሰብ ምግብ።)'
            }
          ],
          matching: {
            instruction: 'Match each word in Column A with its correct contextual meaning in Column B (Page 78).',
            amTranslation: 'በአምድ «A» ያሉትን ቃላት በአምድ «B» ካሉት ፍቻቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u5-m1', text: '6. profit', correctMatch: 'D' },
              { id: 'eng-u5-m2', text: '7. usually', correctMatch: 'A' },
              { id: 'eng-u5-m3', text: '8. subsistence', correctMatch: 'E' },
              { id: 'eng-u5-m4', text: '9. rich', correctMatch: 'B' },
              { id: 'eng-u5-m5', text: '10. decrease', correctMatch: 'C' },
              { id: 'eng-u5-m6', text: '11. coffee ceremony', correctMatch: 'F' },
              { id: 'eng-u5-m7', text: '12. Jebena', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'often' },
              { letter: 'B', text: 'wealthy' },
              { letter: 'C', text: 'decline' },
              { letter: 'D', text: 'income' },
              { letter: 'E', text: 'for eating purpose' },
              { letter: 'F', text: 'a traditional way of serving coffee' },
              { letter: 'G', text: 'a clay pot used for preparing coffee' }
            ],
            explanation: '6→D (profit=income)፣ 7→A (usually=often)፣ 8→E (subsistence=for eating purpose)፣ 9→B (rich=wealthy)፣ 10→C (decrease=decline)፣ 11→F (coffee ceremony=traditional coffee serving)፣ 12→G (Jebena=clay coffee pot) (ገጽ 78)።'
          },
          multipleChoice: [
            {
              id: 'eng-u5-mc1',
              question: '11. Which of the following is an example of a cash crop in Ethiopia?',
              amTranslation: 'ከሚከተሉት ውስጥ በኢትዮጵያ የገቢ ሰብል (cash crop) ምሳሌ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Coffee and cotton' },
                { letter: 'B', text: 'Pulses and oilseeds' },
                { letter: 'C', text: 'Flowers and corn' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 76 ላይ ቡና፣ ጥራጥሬ፣ ጥጥ፣ አበባ፣ በቆሎና የቅባት እህሎች ሁሉም የገቢ ሰብሎች ተብለው ተዘርዝረዋል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u5-mc2',
              question: '12. What happens to the price of cash crops when there are more cash crops?',
              amTranslation: 'ብዙ የገቢ ሰብሎች ሲኖሩ (ምርቱ ሲበዛ) የገቢ ሰብሎች ዋጋ ምን ይሆናል?',
              options: [
                { letter: 'A', text: 'The price increases' },
                { letter: 'B', text: 'The price decreases' },
                { letter: 'C', text: 'The price never changes' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'በገጽ 76 መጨረሻ ላይ «When there are more cash crops, price decreases» (ምርት ሲበዛ ዋጋ ይቀንሳል) ይላል።'
            },
            {
              id: 'eng-u5-mc3',
              question: '13. Which country is the leading producer and exporter of coffee in the world?',
              amTranslation: 'በዓለም ላይ ቀዳሚ ቡና አምራችና ላኪ ሀገር የትኛዋ ናት?',
              options: [
                { letter: 'A', text: 'Yemen' },
                { letter: 'B', text: 'USA' },
                { letter: 'C', text: 'Brazil' },
                { letter: 'D', text: 'Egypt' }
              ],
              answer: 'C',
              explanation: 'በገጽ 67 Activity 3 መሠረት ብራዚል (Brazil) ቀዳሚ ቡና አምራችና ላኪ ሀገር ናት።'
            },
            {
              id: 'eng-u5-mc4',
              question: '14. I prefer coffee ______ tea.',
              amTranslation: 'እኔ ከሻይ ይልቅ ቡና እመርጣለሁ።',
              options: [
                { letter: 'A', text: 'than' },
                { letter: 'B', text: 'to' },
                { letter: 'C', text: 'from' },
                { letter: 'D', text: 'for' }
              ],
              answer: 'B',
              explanation: 'በገጽ 70 ሕግ መሠረት «prefer» ሁልጊዜ ከ«to» ጋር ይገባል (I prefer coffee to tea)።'
            },
            {
              id: 'eng-u5-mc5',
              question: '15. What is the correct plural form of "ox"?',
              amTranslation: 'የ«ox» (በሬ) ትክክለኛ ብዙ ቁጥር የቱ ነው?',
              options: [
                { letter: 'A', text: 'oxs' },
                { letter: 'B', text: 'oxes' },
                { letter: 'C', text: 'oxen' },
                { letter: 'D', text: 'oxies' }
              ],
              answer: 'C',
              explanation: '«ox» ኢ-መደበኛ ስም (irregular noun) ስለሆነ ብዙ ቁጥሩ «oxen» ነው (ገጽ 80)።'
            },
            {
              id: 'eng-u5-mc6',
              question: '16. What is the correct singular form of "teeth"?',
              amTranslation: 'የ«teeth» (ጥርሶች) ትክክለኛ ነጠላ ቁጥር የቱ ነው?',
              options: [
                { letter: 'A', text: 'tooth' },
                { letter: 'B', text: 'teet' },
                { letter: 'C', text: 'toothes' },
                { letter: 'D', text: 'toot' }
              ],
              answer: 'A',
              explanation: 'tooth (ነጠላ) → teeth (ብዙ) ኢ-መደበኛ የብዙ ቁጥር ለውጥ ነው (ገጽ 80–81)።'
            },
            {
              id: 'eng-u5-mc7',
              question: '17. What is the first round of traditional Ethiopian coffee called?',
              amTranslation: 'በኢትዮጵያ ባህላዊ የቡና ሥነ-ሥርዓት የመጀመሪያው ዙር ምን ይባላል?',
              options: [
                { letter: 'A', text: 'Tona' },
                { letter: 'B', text: 'Baraka' },
                { letter: 'C', text: 'Abol' },
                { letter: 'D', text: 'Kolo' }
              ],
              answer: 'C',
              explanation: 'የመጀመሪያው ዙር Abol (አቦል)፣ ሁለተኛው Tona (ቶና)፣ ሦስተኛው Baraka (በረካ) ናቸው (ገጽ 73)።'
            },
            {
              id: 'eng-u5-mc8',
              question: '18. Which part of a Jebena connects the neck with the spherical base and helps us hold it?',
              amTranslation: 'የጀበናን አንገት ከክብ መሠረቱ ጋር የሚያገናኘውና ለመያዝ የሚረዳን ክፍል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Lid' },
                { letter: 'B', text: 'Spout' },
                { letter: 'C', text: 'Handle' },
                { letter: 'D', text: 'Mortar' }
              ],
              answer: 'C',
              explanation: 'በገጽ 74 Glossary መሠረት «Handle» (እጀታ) አንገቱን ከመሠረቱ የሚያገናኝና ጀበናውን ለመያዝ የሚያገለግል ክፍል ነው።'
            },
            {
              id: 'eng-u5-mc9',
              question: '19. Which crop is grown mainly to feed the farmer\'s own family?',
              amTranslation: 'የገበሬውን የራሱን ቤተሰብ ለመመገብ ዋናው ዓላማ የሆነው ሰብል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Cash crops' },
                { letter: 'B', text: 'Subsistence crops' },
                { letter: 'C', text: 'Cash crops and subsistence crops' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'Subsistence crops ለቤተሰብ ምግብነት የሚመረቱ ናቸው (ገጽ 76)። (ለልጅ፡ subsistence = ለቤተሰብ ምግብ።)'
            },
            {
              id: 'eng-u5-mc10',
              question: '20. What is the first round of the Ethiopian coffee ceremony called?',
              amTranslation: 'የኢትዮጵያ የቡና ሥነ-ሥርዓት የመጀመሪያው ዙር ምን ይባላል?',
              options: [
                { letter: 'A', text: 'Abol' },
                { letter: 'B', text: 'Tona' },
                { letter: 'C', text: 'Baraka' },
                { letter: 'D', text: 'Kolo' }
              ],
              answer: 'A',
              explanation: 'ሦስቱ ዙሮች በቅደም ተከተል Abol (1ኛ)፣ Tona (2ኛ)፣ Baraka (3ኛ) ናቸው (ገጽ 73)። (ለልጅ፡ የመጀመሪያው ዙር = Abol።)'
            },
            {
              id: 'eng-u5-mc11',
              question: '21. What is the plural (many) form of the word "child"?',
              amTranslation: 'የ«child» ብዙ ቁጥር (plural) ምንድን ነው?',
              options: [
                { letter: 'A', text: 'childs' },
                { letter: 'B', text: 'children' },
                { letter: 'C', text: 'childes' },
                { letter: 'D', text: 'child' }
              ],
              answer: 'B',
              explanation: 'child → children (ኢ-መደበኛ ብዙ ቁጥር) (ገጽ 79)። (ለልጅ፡ child ብዙ ሲሆን children እንላለን።)'
            },
            {
              id: 'eng-u5-mc12',
              question: '22. What is the first round of the Ethiopian coffee ceremony called?',
              amTranslation: 'የኢትዮጵያ የቡና ሥነ-ሥርዓት የመጀመሪያው ዙር ምን ይባላል?',
              options: [
                { letter: 'A', text: 'Abol' },
                { letter: 'B', text: 'Tona' },
                { letter: 'C', text: 'Baraka' },
                { letter: 'D', text: 'Jebena' }
              ],
              answer: 'A',
              explanation: 'የመጀመሪያው ዙር Abol፣ ሁለተኛው Tona፣ ሦስተኛው Baraka ይባላል (ገጽ 73)። (ለልጅ፡ Abol = 1ኛ ዙር።)'
            },
            {
              id: 'eng-u5-mc13',
              question: '23. What happens to the price when there are more cash crops?',
              amTranslation: 'የገቢ ሰብሎች (cash crops) ምርት ሲበዛ ዋጋው ምን ይሆናል?',
              options: [
                { letter: 'A', text: 'The price increases.' },
                { letter: 'B', text: 'The price decreases.' },
                { letter: 'C', text: 'The price stays the same.' },
                { letter: 'D', text: 'The price disappears.' }
              ],
              answer: 'B',
              explanation: 'በምንባቡ መሠረት ምርቱ ሲበዛ ዋጋው ይቀንሳል (price decreases) (ገጽ 76)። (ለልጅ፡ ብዙ ምርት = ዝቅተኛ ዋጋ።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u5-sa1',
              prompt: '19. Write the plural form of "woman" and "potato".',
              amTranslation: 'የ«woman» እና የ«potato» ብዙ ቁጥር ጻፍ።',
              type: 'fillBlank',
              acceptableAnswers: ['women, potatoes', 'women and potatoes', 'women potatoes'],
              modelAnswer: 'women, potatoes',
              explanation: 'woman → women (ኢ-መደበኛ)፤ potato → potatoes (-o ስለሚጨርስ -es ይጨምራል — ገጽ 79)።'
            },
            {
              id: 'eng-u5-sa2',
              prompt: '20. Crops produced by farmers to feed their own family are called ______ crops.',
              amTranslation: 'ገበሬዎች የራሳቸውን ቤተሰብ ለመመገብ የሚያመርቷቸው ሰብሎች ______ ሰብሎች ይባላሉ።',
              type: 'fillBlank',
              acceptableAnswers: ['subsistence', 'minor'],
              modelAnswer: 'subsistence',
              explanation: 'ለቤተሰብ ምግብነት የሚመረቱ ሰብሎች «subsistence crops» ይባላሉ (ገጽ 76)።'
            },
            {
              id: 'eng-u5-sa3',
              prompt: '21. What is roasted corn served with Ethiopian coffee called in Amharic?',
              amTranslation: 'በኢትዮጵያ የቡና ሥነ-ሥርዓት ጊዜ ከቡና ጋር የሚቀርብ የተቆላ እህል በአማርኛ ምን ይባላል?',
              type: 'fillBlank',
              acceptableAnswers: ['Kolo', 'kolo', 'ቆሎ'],
              modelAnswer: 'Kolo (ቆሎ)',
              explanation: 'በገጽ 73 ምንባብ መሠረት ከቡና ጋር የሚቀርብ የተቆላ እህል «Kolo» (ቆሎ) ይባላል።'
            },
            {
              id: 'eng-u5-sa4',
              prompt: '22. Write the singular form of "men" and "donkeys".',
              amTranslation: 'የ«men» እና የ«donkeys» ነጠላ ቁጥር ጻፍ።',
              type: 'fillBlank',
              acceptableAnswers: ['man, donkey', 'man and donkey', 'man donkey'],
              modelAnswer: 'man, donkey',
              explanation: 'men → man (ኢ-መደበኛ)፤ donkeys → donkey (መደበኛ — ገጽ 79–80)።'
            },
            {
              id: 'eng-u5-sa5',
              prompt: '23. Fill in the blank: Cash crops are grown to ______ (sell / eat).',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ Cash crops የሚመረቱት ለ______ (ሽያጭ / ምግብ) ነው።',
              type: 'fillBlank',
              acceptableAnswers: ['sell'],
              modelAnswer: 'sell',
              explanation: 'Cash crops ለገንዘብ (profit) ለማግኘት የሚመረቱ ናቸው (ገጽ 76)። (ለልጅ፡ cash = ገንዘብ።)'
            },
            {
              id: 'eng-u5-sa6',
              prompt: '24. Write the Amharic word for the third round of coffee.',
              amTranslation: 'የቡና ሥነ-ሥርዓት ሦስተኛው ዙር በአማርኛ ምን ይባላል?',
              type: 'shortAnswer',
              acceptableAnswers: ['Baraka', 'በረካ'],
              modelAnswer: 'Baraka (በረካ)',
              explanation: 'ሦስተኛው ዙር Baraka (በረካ) ይባላል (ገጽ 73)። (ለልጅ፡ Baraka = በረካ።)'
            }
          ]
        }
      },
      {
        id: 'english-u6',
        number: 6,
        title: 'Unit 6: CUTTING TREES (ዛፎችን መቁረጥ)',
        englishTitle: 'Unit 6: CUTTING TREES',
        pageRange: 'ገጽ 82–89',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 82–83) — Reasons for & effects of cutting trees',
          'Section Two: Speaking (ገጽ 84) — Introducing someone & Saying "Bye"',
          'Section Three: Reading (ገጽ 85–86) — "Cutting Trees"',
          'Section Four: Vocabulary (ገጽ 87–88) — Meanings & gap-fill',
          'Section Five: Grammar (ገጽ 88) — Comparison and Contrast',
          'Section Six: Writing (ገጽ 89) — Uses of water & Uses of forests'
        ],
        part1: {
          objectives: [
            'Identify the reasons why people cut trees and the bad effects of cutting down trees. (ሰዎች ዛፎችን የሚቆርጡባቸውን ምክንያቶችና ዛፍ መቁረጥ የሚያስከትላቸውን መጥፎ ውጤቶች መለየት።)',
            'Introduce a friend to another person and say "Bye" politely in dialogues. (ጓደኛን ለሌላ ሰው ማስተዋወቅና በትህትና መሰናበት።)',
            'Read the passage "Cutting Trees" and explain how deforestation causes climate change, soil erosion, drought, famine, migration, and loss of tourism. («Cutting Trees» ምንባብን አንብቦ የደን መጨፍጨፍ ውጤቶችን መግለጽ።)',
            'Use unit vocabulary (migrate, attractive, famine, desert, survival, washes, results, climate, tourists) correctly in sentences. (የምዕራፉን ቃላት በዓረፍተ ነገር ውስጥ በትክክል መጠቀም።)',
            'Compare and contrast the reasons for cutting trees vs. the disadvantages of cutting trees using comparative sentences (drier, hotter, more land). (የዛፍ መቁረጥ ምክንያቶችንና ጉዳቶችን በማነጻጸር መግለጽ።)',
            'Write sentences and a short paragraph about the uses of water and the uses of forests. (ስለ ውኃ ጥቅሞችና ስለ ደኖች ጥቅሞች ዓረፍተ ነገሮችንና አጭር አንቀጽ መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 82–83) — Why People Cut Trees & Effects of Cutting Trees',
            'Section Two: Speaking (መናገር — ገጽ 84) — Introducing Someone ("Let me introduce you to...") & Saying "Bye"',
            'Section Three: Reading (ማንበብ — ገጽ 85–86) — "Cutting Trees" (Deforestation Effects & Green Campaign)',
            'Section Four: Vocabulary (ቃላት — ገጽ 87–88) — Word Meanings & Gap-Fill Exercises',
            'Section Five: Grammar (ሰዋስው — ገጽ 88) — Comparison and Contrast (Reasons vs. Disadvantages; drier, hotter, more land)',
            'Section Six: Writing (መጻፍ — ገጽ 89) — Uses of Water & Uses of Forests'
          ],
          keyTerms: [
            { term: 'Bad (መጥፎ)', definition: 'Not good — ጥሩ ያልሆነ (Cutting trees has many bad effects)።' },
            { term: 'Results (ውጤቶች)', definition: 'Effects or outcomes — አንድ ድርጊት የሚያስከትለው ውጤት።' },
            { term: 'Migrate (መሰደድ / መፍለስ)', definition: 'Move to another place to live — ለመኖር ወደ ሌላ ቦታ መጓዝ/መሰደድ።' },
            { term: 'Attractive (ማራኪ / ቆንጆ)', definition: 'Good looking — ለዓይን የሚማርክ/ቆንጆ።' },
            { term: 'Famine (ረሃብ)', definition: 'Shortage of food — ከፍተኛ የምግብ እጥረት/ረሃብ።' },
            { term: 'Barren (ምድረ በዳ / ምርት የማይሰጥ)', definition: 'Land that cannot grow crops — ሰብል ማብቀል የማይችል ደረቅ መሬት።' },
            { term: 'Shelter (መጠለያ)', definition: 'A safe place to live (forests are shelter/homes for wild animals) — መጠለያ/መኖሪያ።' },
            { term: 'Soil Erosion (የአፈር መሸርሸር)', definition: 'When rain washes away the topsoil because trees are cut — ዛፎች ሲቆረጡ ዝናብ አፈሩን ጠርጎ መውሰዱ።' },
            { term: 'Green Campaign (አረንጓዴ ዘመቻ)', definition: 'A tree-planting campaign to protect the environment and replace cut trees — አካባቢን ለመጠበቅ ችግኞችን የመትከል ዘመቻ።' }
          ],
          examHighlights: [
            'Reasons why people cut trees (ገጽ 88): (1) for getting firewood (ለማገዶ), (2) for getting land (ለእርሻ/መኖሪያ መሬት), (3) for making chairs and desks / furniture (ለወንበርና ጠረጴዛ መሥሪያ)።',
            'Bad Effects / Disadvantages of Cutting Trees (ገጽ 86 & 88): (1) Change of climate (የአየር ንብረት ለውጥ), (2) Soil is washed away / soil erosion (የአፈር መሸርሸር), (3) Area becomes dry and hot (ደረቅና ሞቃት መሆን), (4) No rain → shortage of water (የዝናብና የውኃ እጥረት), (5) Land becomes barren (መሬቱ ሰብል አያበቅልም), (6) No shelter for wild animals (ለዱር እንስሳት መጠለያ አለመኖር), (7) Hunger / famine (ረሃብ), (8) People migrate to other places (የሰዎች መሰደድ), (9) Area is not attractive → tourists will not come (ቱሪስቶች አይመጡም)።',
            'Speaking — Introducing Someone (ገጽ 84): "Let me introduce you to my friend. This is Wakjira." → "Hi, Wakjira, nice to meet you." → "Nice to meet you, too."',
            'Speaking — Saying Bye (ገጽ 84): "See you some other time." / "Hope to see you too. Bye." / "Bye. See you tomorrow."',
            'Uses of Forests (ገጽ 89 — 6 points!): (1) to protect soil erosion, (2) to have good rainfall, (3) to get firewood, (4) to prepare medicines, (5) to make furniture like chairs and tables, (6) homes for wild animals.'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Listening & Speaking — Introducing Someone & Saying Bye (ገጽ 82–84)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Key Listening Words (ገጽ 82)',
                  items: [
                    { en: 'cut', am: 'መቁረጥ (ዛፍን መቁረጥ)' },
                    { en: 'effect', am: 'ውጤት / ተፅዕኖ' },
                    { en: 'burn', am: 'ማቃጠል (ደንን ማቃጠል)' },
                    { en: 'shelter', am: 'መጠለያ / መኖሪያ (ለዱር እንስሳት)' }
                  ]
                },
                {
                  type: 'story',
                  title: 'Model Dialogues: Introducing Someone & Saying "Bye" (ገጽ 84)',
                  text: 'Dialogue 1 (Introducing a Friend — ጓደኛን ማስተዋወቅ):\n• Cherinet: Hi, Mohamed. Let me introduce you to my friend. This is Wakjira. (ሰላም መሐመድ። ከጓደኛዬ ጋር ላስተዋውቅህ። ይህ ዋቅጅራ ነው።)\n• Mohamed: Hi, Wakjira, nice to meet you. (ሰላም ዋቅጅራ፣ በመተዋወቃችን ደስ ብሎኛል።)\n• Wakjira: Nice to meet you, too. (እኔም በመተዋወቃችን ደስ ብሎኛል።)\n• Mohamed: See you some other time. (ሌላ ጊዜ እንገናኝ።)\n• Wakjira: Hope to see you too. Bye. (እኔም እንደምንገናኝ ተስፋ አደርጋለሁ። ቻው።)\n\nDialogue 2 (Saying "Bye" — መሰናበት):\n• Shibiru: Hey, guys. It\'s time. Let\'s go to class. (ሰዎች ሰዓቱ ደርሷል፤ ወደ ክፍል እንግባ።)\n• Amensisa: Ok. Let\'s go. (እሺ፣ እንሂድ።)\n• Teklay: Bye. See you tomorrow. (ቻው፤ ነገ እንገናኝ።)\n• Shibiru: Bye. (ቻው።)'
                }
              ]
            },
            {
              heading: '2. Section Three: Reading — "Cutting Trees" (ገጽ 85–86)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: Cutting Trees (ዛፎችን መቁረጥ — ገጽ 86)',
                  text: 'English Text: "Cutting trees has many bad effects. Cutting trees results in change of climate. The soil will be washed away. The area will be dry. It then becomes hot. There will not be rain. So, there will be shortage of water. The land becomes barren. It does not grow crops. Also, wild animals cannot live in this area. So there will be hunger. People will also migrate to other places. Finally, the area will not be attractive. So tourists will not come to that area."\n\nየአማርኛ ትርጉም፦ ዛፎችን መቁረጥ ብዙ መጥፎ ውጤቶች አሉት። ዛፎችን መቁረጥ የአየር ንብረት ለውጥ ያስከትላል። አፈሩ ይታጠባል (ይሸረሸራል)። አካባቢው ደረቅ ይሆናል። ከዚያም ሞቃት ይሆናል። ዝናብ አይኖርም። ስለዚህ የውኃ እጥረት ይከሰታል። መሬቱ ምድረ በዳ (ባዶ) ይሆናል። ሰብሎችን አያበቅልም። እንዲሁም የዱር እንስሳት በዚህ አካባቢ መኖር አይችሉም። ስለዚህ ረሃብ ይከሰታል። ሰዎችም ወደ ሌሎች ቦታዎች ይሰደዳሉ። በመጨረሻም አካባቢው ማራኪ አይሆንም። ስለዚህ ቱሪስቶች ወደዚያ አካባቢ አይመጡም።'
                },
                {
                  type: 'list',
                  title: 'Chain of 9 Bad Effects of Cutting Trees (ከምንባቡ የወጡ 9 መጥፎ ውጤቶች)',
                  ordered: true,
                  items: [
                    'Change of climate (የአየር ንብረት ለውጥ)',
                    'The soil is washed away / soil erosion (የአፈር መሸርሸር)',
                    'The area becomes dry and hot (አካባቢው ደረቅና ሞቃት መሆን)',
                    'No rain → shortage of water (ዝናብ መጥፋት → የውኃ እጥረት)',
                    'The land becomes barren and does not grow crops (መሬቱ ምርት የማይሰጥ መሆን)',
                    'Wild animals cannot live in the area (የዱር እንስሳት መኖሪያ ማጣት)',
                    'Hunger / famine occurs (ረሃብ መከሰት)',
                    'People migrate to other places (ሰዎች ወደ ሌላ ቦታ መሰደድ)',
                    'The area is not attractive → tourists will not come (አካባቢው ውበቱን አጥቶ ቱሪስቶች አለመምጣት)'
                  ]
                }
              ]
            },
            {
              heading: '3. Section Four: Vocabulary — Meanings & Completed Gap-Fills (ገጽ 87–88)',
              blocks: [
                {
                  type: 'table',
                  title: 'Activity 1: Word-Meaning Matching (ገጽ 87)',
                  headers: ['Word', 'Meaning', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. bad', 'b. not good', 'መጥፎ / ጥሩ ያልሆነ'],
                    ['2. results', 'd. effects', 'ውጤቶች'],
                    ['3. migrate', 'c. move to another place to live', 'መሰደድ / ወደ ሌላ ቦታ መፍለስ'],
                    ['4. attractive', 'a. good looking', 'ማራኪ / ቆንጆ'],
                    ['5. famine', 'e. shortage of food', 'ረሃብ (የምግብ እጥረት)']
                  ]
                },
                {
                  type: 'list',
                  title: 'Activity 2 & Activity 3 Completed Sentences (ገጽ 87–88 መልሶች)',
                  ordered: true,
                  items: [
                    'Act 2.1: Hellen is an attractive girl. (ሄለን ማራኪ ልጅ ናት።)',
                    'Act 2.2: Lowlands are hot places. (ቆላማ ቦታዎች ሞቃት ቦታዎች ናቸው።)',
                    'Act 2.3: In a desert there is not any kind of life. (በበረሃ ውስጥ ምንም ዓይነት ሕይወት የለም።)',
                    'Act 2.4: We cannot grow crops in dry months. (በደረቅ ወራት ሰብል ማብቀል አንችልም።)',
                    'Act 2.5: The rain washes the soil away. (ዝናብ አፈሩን ጠርጎ ይወስዳል።)',
                    'Act 2.6: Shortage of rain results in dry areas. (የዝናብ እጥረት ደረቅ አካባቢዎችን ያስከትላል።)',
                    'Act 2.7: The survival of man depends on the safety of our planet — Earth. (የሰው ልጅ ህልውና በምድራችን ደህንነት ላይ የተመሠረተ ነው።)',
                    'Act 3.1: The climate in highland areas is cold. (በደጋማ ቦታዎች የአየር ንብረቱ ቀዝቃዛ ነው።)',
                    'Act 3.2: Tourists come to Ethiopia to visit historical places. (ቱሪስቶች ታሪካዊ ቦታዎችን ለመጎብኘት ወደ ኢትዮጵያ ይመጣሉ።)',
                    'Act 3.3: Today, the weather is very hot. (ዛሬ የአየር ሁኔታው በጣም ሞቃት ነው።)',
                    'Act 3.4: In our village, the high land is covered with trees. (በመንደራችን ከፍተኛው መሬት በዛፎች የተሸፈነ ነው።)',
                    'Act 3.5: I don\'t know this place. (ይህን ቦታ አላውቀውም።)'
                  ]
                }
              ]
            },
            {
              heading: '4. Section Five & Six: Grammar (Comparison & Contrast) & Writing (ገጽ 88–89)',
              blocks: [
                {
                  type: 'table',
                  title: 'Comparison & Contrast: Reasons vs. Disadvantages of Cutting Trees (ገጽ 88)',
                  headers: ['Reasons for Cutting Trees (ዛፍ የሚቆረጥባቸው ምክንያቶች)', 'Disadvantages of Cutting Trees (የዛፍ መቁረጥ ጉዳቶች)'],
                  rows: [
                    ['For getting firewood (ለማገዶ እንጨት)', 'Change of climate (የአየር ንብረት ለውጥ)'],
                    ['For getting land (ለእርሻ/መኖሪያ መሬት)', 'Soil erosion (የአፈር መሸርሸር)'],
                    ['For making chairs and desks (ወንበርና ጠረጴዛ ለመሥራት)', 'No shelter for wild animals (ለዱር እንስሳት መጠለያ ማጣት)'],
                    ['—', 'The area will be dry and hot (አካባቢው ደረቅና ሞቃት ይሆናል)']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Comparative Result Sentences (ገጽ 88 — more / drier / hotter)',
                  items: [
                    { en: 'Cutting trees results in more land.', am: 'ዛፎችን መቁረጥ ተጨማሪ/ብዙ መሬት ያስገኛል።' },
                    { en: 'Cutting trees results in drier places.', am: 'ዛፎችን መቁረጥ ይበልጥ ደረቅ ቦታዎችን ያስከትላል። (dry → drier)' },
                    { en: 'Cutting trees results in hotter places.', am: 'ዛፎችን መቁረጥ ይበልጥ ሞቃት ቦታዎችን ያስከትላል። (hot → hotter)' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Section Six Writing: Uses of Water & Uses of Forests (ገጽ 89)',
                  items: [
                    { en: 'Uses of Water: (a) for drinking, (b) for washing clothes, (c) for cooking food, (d) for growing crops, (e) for swimming, (f) for transportation.', am: 'የውኃ ጥቅሞች፦ ለመጠጥ፣ ልብስ ለማጠብ፣ ምግብ ለማብሰል፣ ሰብል ለማብቀል፣ ለዋና እና ለመጓጓዣ።' },
                    { en: 'Uses of Forests (1): Forests protect soil erosion.', am: 'ደኖች የአፈር መሸርሸርን ይከላከላሉ።' },
                    { en: 'Uses of Forests (2): Forests help us to have good rainfall.', am: 'ደኖች ጥሩ ዝናብ እንድናገኝ ይረዳሉ።' },
                    { en: 'Uses of Forests (3): Forests give us firewood.', am: 'ደኖች የማገዶ እንጨት ይሰጡናል።' },
                    { en: 'Uses of Forests (4): Forests are used to prepare medicines.', am: 'ደኖች መድኃኒቶችን ለማዘጋጀት ያገለግላሉ።' },
                    { en: 'Uses of Forests (5): Forests are used to make furniture like chairs and tables.', am: 'ደኖች እንደ ወንበርና ጠረጴዛ ያሉ የቤት ዕቃዎችን ለመሥራት ያገለግላሉ።' },
                    { en: 'Uses of Forests (6): Forests are homes for wild animals.', am: 'ደኖች ለዱር እንስሳት መኖሪያ (ቤት) ናቸው።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 3 (Page 85–86): Write four effects of cutting trees from the reading passage.',
              answer: '(1) Change of climate, (2) Soil is washed away (soil erosion), (3) Shortage of rain and water / dry and hot area, (4) Barren land, hunger/famine, migration, and loss of wild animals and tourists.'
            },
            {
              question: '2. Grammar Activity 1 (Page 88): List the three reasons why people cut trees and four disadvantages of cutting trees.',
              answer: 'Reasons: (1) getting firewood, (2) getting land, (3) making chairs and desks. Disadvantages: (1) change of climate, (2) soil erosion, (3) no shelter for wild animals, (4) the area becomes dry and hot.'
            },
            {
              question: '3. Writing Activity 1 (Page 89): Write five sentences on the uses of water.',
              answer: '1. Water is used for drinking. 2. Water is used for washing clothes. 3. Water is used for cooking food. 4. Water is used for growing crops. 5. Water is used for swimming and transportation.'
            },
            {
              question: '4. Writing Activity 2 (Page 89): Write a short paragraph on the uses of forests.',
              answer: 'Forests are very useful to us. They protect soil erosion and help us to have good rainfall. We get firewood from forests, and we use them to prepare medicines and make furniture like chairs and tables. Forests are also homes for wild animals.'
            }
          ]
        },
        part3: {
                     title: 'Unit 6 Practice Exam — CUTTING TREES (33 Questions)',
          instructions: 'Answer all questions carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u6-p1',
              title: 'Reading Passage: Cutting Trees (ምንባብ — ለጥያቄ 1–4)',
              text: 'Cutting trees has many bad effects. Cutting trees results in change of climate. The soil will be washed away. The area will be dry and hot. There will not be rain, so there will be a shortage of water. The land becomes barren and does not grow crops. Wild animals cannot live there, hunger occurs, people migrate to other places, and tourists will not come.',
              amTranslation: 'ዛፎችን መቁረጥ ብዙ መጥፎ ውጤቶች አሉት። የአየር ንብረት ለውጥ ያስከትላል፤ አፈሩ ይታጠባል፤ አካባቢው ደረቅና ሞቃት ይሆናል። ዝናብ ጠፍቶ የውኃ እጥረት ይከሰታል። መሬቱ ባዶ (barren) ሆኖ ሰብል አያበቅልም፤ የዱር እንስሳት አይኖሩም፤ ረሃብ ይከሰታል፤ ሰዎች ይሰደዳሉ፤ ቱሪስቶችም አይመጡም።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u6-tf1',
              statement: '1. Cutting trees results in change of climate and soil erosion.',
              amTranslation: 'ዛፎችን መቁረጥ የአየር ንብረት ለውጥና የአፈር መሸርሸር ያስከትላል።',
              answer: true,
              explanation: 'በገጽ 86 ምንባብ መሠረት ዛፍ መቁረጥ የአየር ንብረት ለውጥና የአፈር መታጠብ/መሸርሸር ያስከትላል። እውነት (True)።'
            },
            {
              id: 'eng-u6-tf2',
              statement: '2. When trees are cut down, more tourists will come to visit the area.',
              amTranslation: 'ዛፎች ሲቆረጡ የበለጠ ብዙ ቱሪስቶች አካባቢውን ለመጎብኘት ይመጣሉ።',
              answer: false,
              explanation: 'ዛፎች ሲቆረጡ አካባቢው ማራኪ ስለማይሆን ቱሪስቶች አይመጡም (tourists will not come — ገጽ 86)። ሀሰት (False)።'
            },
            {
              id: 'eng-u6-tf3',
              statement: '3. Forests are homes (shelter) for wild animals.',
              amTranslation: 'ደኖች ለዱር እንስሳት መኖሪያ (መጠለያ) ናቸው።',
              answer: true,
              explanation: 'በገጽ 89 «The Uses of Forests» ላይ «they are homes for wild animals» ይላል። እውነት (True)።'
            },
            {
              id: 'eng-u6-tf4',
              statement: '4. We can easily grow many crops in dry months on barren land.',
              amTranslation: 'በደረቅ ወራትና ምርት በማይሰጥ መሬት ላይ ብዙ ሰብሎችን በቀላሉ ማብቀል እንችላለን።',
              answer: false,
              explanation: 'በገጽ 86–87 ላይ «The land becomes barren. It does not grow crops» እና «We cannot grow crops in dry months» ይላል። ሀሰት (False)።'
            },
            {
              id: 'eng-u6-tf5',
              statement: '5. The phrase "Nice to meet you" is used when we are introduced to a new person.',
              amTranslation: '«Nice to meet you» የሚለው አገላለጽ ከአዲስ ሰው ጋር ስንተዋወቅ እንጠቀምበታለን።',
              answer: true,
              explanation: 'በገጽ 84 ንግግር ላይ መሐመድ ከዋቅጅራ ጋር ሲተዋወቅ «Hi, Wakjira, nice to meet you» ብሏል። እውነት (True)።'
            },
            {
              id: 'eng-u6-tf6',
              statement: '6. Cutting trees causes dry areas and famine.',
              amTranslation: 'ዛፎችን መቁረጥ ደረቅ አካባቢዎችንና ረሃብን ያስከትላል።',
              answer: true,
              explanation: 'በገጽ 87 መሠረት ዛፎችን መቁረጥ ደረቅ አካባቢዎችንና ረሃብን ያስከትላል (True)። (ለልጅ፡ ዛፍ ከቁረጥን ዝናብ ይጠፋል።)'
            },
            {
              id: 'eng-u6-tf7',
              statement: '7. Tourists come to Ethiopia to visit historical places.',
              amTranslation: 'ቱሪስቶች ታሪካዊ ቦታዎችን ለመጎብኘት ወደ ኢትዮጵያ ይመጣሉ።',
              answer: true,
              explanation: 'በገጽ 88 Activity 3.2 መሠረት Tourists come to Ethiopia to visit historical places (True)። (ለልጅ፡ ቱሪስት = ጎብኝ)።'
            }
          ],
          matching: {
            instruction: 'Match each word in Column A with its correct meaning in Column B (Page 87).',
            amTranslation: 'በአምድ «A» ያሉትን ቃላት በአምድ «B» ካሉት ትርጉማቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u6-m1', text: '6. bad', correctMatch: 'B' },
              { id: 'eng-u6-m2', text: '7. results', correctMatch: 'D' },
              { id: 'eng-u6-m3', text: '8. migrate', correctMatch: 'C' },
              { id: 'eng-u6-m4', text: '9. attractive', correctMatch: 'A' },
              { id: 'eng-u6-m5', text: '10. famine', correctMatch: 'E' },
              { id: 'eng-u6-m6', text: '11. tourist', correctMatch: 'F' },
              { id: 'eng-u6-m7', text: '12. historical', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'good looking' },
              { letter: 'B', text: 'not good' },
              { letter: 'C', text: 'move to another place to live' },
              { letter: 'D', text: 'effects' },
              { letter: 'E', text: 'shortage of food' },
              { letter: 'F', text: 'a person who visits places for pleasure' },
              { letter: 'G', text: 'related to past events' }
            ],
            explanation: '6→B (bad=not good)፣ 7→D (results=effects)፣ 8→C (migrate=move to another place)፣ 9→A (attractive=good looking)፣ 10→E (famine=shortage of food)፣ 11→F (tourist=visitor)፣ 12→G (historical=past events) (ገጽ 87)።'
          },
          multipleChoice: [
            {
              id: 'eng-u6-mc1',
              question: '11. Why do people cut trees according to Unit 6 (Page 88)?',
              amTranslation: 'በምዕራፍ 6 (ገጽ 88) መሠረት ሰዎች ዛፎችን ለምን ይቆርጣሉ?',
              options: [
                { letter: 'A', text: 'For getting firewood' },
                { letter: 'B', text: 'For getting land' },
                { letter: 'C', text: 'For making chairs and desks' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 88 «The reasons of cutting trees» ሥር ሦስቱም ምክንያቶች ተዘርዝረዋል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u6-mc2',
              question: '12. Which one is a <u>disadvantage</u> of cutting trees?',
              amTranslation: 'ከሚከተሉት ውስጥ የዛፍ መቁረጥ <u>ጉዳት</u> የቱ ነው?',
              options: [
                { letter: 'A', text: 'Soil erosion' },
                { letter: 'B', text: 'Change of climate' },
                { letter: 'C', text: 'No shelter for wild animals' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'የአፈር መሸርሸር፣ የአየር ንብረት ለውጥ እና ለዱር እንስሳት መጠለያ ማጣት ሁሉም የዛፍ መቁረጥ ጉዳቶች ናቸው (ገጽ 88)።'
            },
            {
              id: 'eng-u6-mc3',
              question: '13. Which one is a use of forests?',
              amTranslation: 'ከሚከተሉት ውስጥ የደኖች ጥቅም የቱ ነው?',
              options: [
                { letter: 'A', text: 'To protect soil erosion and have good rainfall' },
                { letter: 'B', text: 'To prepare medicines' },
                { letter: 'C', text: 'To make furniture like chairs and tables' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 89 ላይ የተዘረዘሩት ሁሉም የደኖች ጥቅሞች ናቸው። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u6-mc4',
              question: '14. The rain ______ the soil away when there are no trees.',
              amTranslation: 'ዛፎች በማይኖሩበት ጊዜ ዝናብ አፈሩን ______።',
              options: [
                { letter: 'A', text: 'washes' },
                { letter: 'B', text: 'plants' },
                { letter: 'C', text: 'grows' },
                { letter: 'D', text: 'builds' }
              ],
              answer: 'A',
              explanation: 'በገጽ 87 Activity 2.5 መሠረት «The rain washes the soil away» ትክክለኛው ዓረፍተ ነገር ነው።'
            },
            {
              id: 'eng-u6-mc5',
              question: '15. Cutting trees results in ______ places (comparative of "dry").',
              amTranslation: 'ዛፎችን መቁረጥ ይበልጥ ______ ቦታዎችን ያስከትላል። (የ«dry» ማነጻጸሪያ)',
              options: [
                { letter: 'A', text: 'dryerest' },
                { letter: 'B', text: 'drier' },
                { letter: 'C', text: 'more dry' },
                { letter: 'D', text: 'dryest' }
              ],
              answer: 'B',
              explanation: '«dry» በconsonant + y ስለሚጨርስ y ወደ i ተቀይሮ -er ይጨምራል → «drier» (ገጽ 88)።'
            },
            {
              id: 'eng-u6-mc6',
              question: '16. The climate in highland areas is ______.',
              amTranslation: 'በደጋማ ቦታዎች የአየር ንብረቱ ______ ነው።',
              options: [
                { letter: 'A', text: 'cold' },
                { letter: 'B', text: 'desert' },
                { letter: 'C', text: 'barren' },
                { letter: 'D', text: 'famine' }
              ],
              answer: 'A',
              explanation: 'በገጽ 88 Activity 3.1 ላይ «The climate in highland areas is cold» ይላል።'
            },
            {
              id: 'eng-u6-mc7',
              question: '17. Cherinet: "Let me introduce you to my friend. This is Wakjira." Mohamed: "Hi, Wakjira, ______."',
              amTranslation: 'ቸርነት ጓደኛውን ዋቅጅራን ለመሐመድ ሲያስተዋውቅ መሐመድ ምን ይላል?',
              options: [
                { letter: 'A', text: 'nice to meet you' },
                { letter: 'B', text: 'I am fine' },
                { letter: 'C', text: 'how old are you' },
                { letter: 'D', text: 'good night' }
              ],
              answer: 'A',
              explanation: 'ከአዲስ ሰው ጋር ስንተዋወቅ «Nice to meet you» እንላለን (ገጽ 84)።'
            },
            {
              id: 'eng-u6-mc8',
              question: '18. Which one is <u>NOT</u> listed as a use of water on page 89?',
              amTranslation: 'በገጽ 89 ላይ ከውኃ ጥቅሞች መካከል <u>ያልተዘረዘረው</u> የቱ ነው?',
              options: [
                { letter: 'A', text: 'For drinking and cooking food' },
                { letter: 'B', text: 'For swimming and transportation' },
                { letter: 'C', text: 'For making wooden desks' },
                { letter: 'D', text: 'For washing clothes and growing crops' }
              ],
              answer: 'C',
              explanation: 'የእንጨት ጠረጴዛ መሥራት (making wooden desks) የደን/ዛፍ ጥቅም እንጂ የውኃ ጥቅም አይደለም።'
            },
            {
              id: 'eng-u6-mc9',
              question: '19. What do we say when we meet a new person?',
              amTranslation: 'ከአዲስ ሰው ጋር ስንተዋወቅ ምን እንላለን?',
              options: [
                { letter: 'A', text: 'Nice to meet you.' },
                { letter: 'B', text: 'Goodbye.' },
                { letter: 'C', text: 'See you tomorrow.' },
                { letter: 'D', text: 'Excuse me.' }
              ],
              answer: 'A',
              explanation: 'በገጽ 84 ላይ «Hi, Wakjira, nice to meet you» ይላል (A)። (ለልጅ፡ አዲስ ሰው ስንገናኝ nice to meet you እንላለን።)'
            },
            {
              id: 'eng-u6-mc10',
              question: '20. Which of these is a result of cutting trees?',
              amTranslation: 'ከሚከተሉት ውስጥ የዛፎችን መቁረጥ ውጤት የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'More rain' },
                { letter: 'B', text: 'Dry areas and famine' },
                { letter: 'C', text: 'Cleaner air' },
                { letter: 'D', text: 'More shade' }
              ],
              answer: 'B',
              explanation: 'በገጽ 87 መሠረት ዛፎችን መቁረጥ ደረቅ አካባቢዎችንና ረሃብን ያስከትላል (B)። (ለልጅ፡ ዛፍ ከቁረጥን ዝናብ ይጠፋል።)'
            },
            {
              id: 'eng-u6-mc11',
              question: '21. Complete the comparative: Cutting trees makes places ______ (hot).',
              amTranslation: 'ማነጻጸሪያውን ሙሉ፦ ዛፎችን መቁረጥ ቦታዎችን ______ ያደርጋል (hot)።',
              options: [
                { letter: 'A', text: 'hotter' },
                { letter: 'B', text: 'hottest' },
                { letter: 'C', text: 'more hot' },
                { letter: 'D', text: 'hot' }
              ],
              answer: 'A',
              explanation: '«hot» አጭር ቅጽል ስለሆነ t ደግሞ «hotter» ይሆናል (ገጽ 88)። (ለልጅ፡ hot → hotter።)'
            },
            {
              id: 'eng-u6-mc12',
              question: '22. What is the comparative form of "attractive"?',
              amTranslation: 'የ«attractive» ማነጻጸሪያ (comparative) ቅጽ ምንድን ነው?',
              options: [
                { letter: 'A', text: 'attractiver' },
                { letter: 'B', text: 'more attractive' },
                { letter: 'C', text: 'most attractive' },
                { letter: 'D', text: 'attractivest' }
              ],
              answer: 'B',
              explanation: '«attractive» ረጅም ቅጽል ስለሆነ «more attractive» ይሆናል (ገጽ 88)። (ለልጅ፡ more + ቅጽል = ይበልጥ።)'
            },
            {
              id: 'eng-u6-mc13',
              question: '23. What is the comparative form of "good"?',
              amTranslation: 'የ«good» ማነጻጸሪያ (comparative) ቅጽ ምንድን ነው?',
              options: [
                { letter: 'A', text: 'gooder' },
                { letter: 'B', text: 'better' },
                { letter: 'C', text: 'best' },
                { letter: 'D', text: 'more good' }
              ],
              answer: 'B',
              explanation: '«good» ኢ-መደበኛ ቅጽል ስለሆነ ማነጻጸሪያው «better» ነው (ገጽ 88)። (ለልጅ፡ good → better።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u6-sa1',
              prompt: '19. Fill in the blank: ______ come to Ethiopia to visit historical places. (Tourists / Desert)',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ ______ ታሪካዊ ቦታዎችን ለመጎብኘት ወደ ኢትዮጵያ ይመጣሉ።',
              type: 'fillBlank',
              acceptableAnswers: ['Tourists', 'tourists'],
              modelAnswer: 'Tourists',
              explanation: 'በገጽ 88 Activity 3.2 ላይ «Tourists come to Ethiopia to visit historical places» ይላል።'
            },
            {
              id: 'eng-u6-sa2',
              prompt: '20. Fill in the blank: Cutting trees results in ______ places. (comparative of "hot")',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ ዛፎችን መቁረጥ ይበልጥ ______ ቦታዎችን ያስከትላል። (የ«hot» ማነጻጸሪያ)',
              type: 'fillBlank',
              acceptableAnswers: ['hotter'],
              modelAnswer: 'hotter',
              explanation: '«hot» አጭር ቅጽል ስለሆነ t ደግሞ «hotter» ይሆናል (ገጽ 88)።'
            },
            {
              id: 'eng-u6-sa3',
              prompt: '21. Fill in the blank: Shortage of rain ______ in dry areas. (results / washes)',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ የዝናብ እጥረት ደረቅ አካባቢዎችን ______።',
              type: 'fillBlank',
              acceptableAnswers: ['results'],
              modelAnswer: 'results',
              explanation: '«Shortage of rain results in dry areas» (የዝናብ እጥረት ደረቅ አካባቢዎችን ያስከትላል — ገጽ 87)።'
            },
            {
              id: 'eng-u6-sa4',
              prompt: '22. Write one response to "See you tomorrow. Bye."',
              amTranslation: '«See you tomorrow. Bye.» ለሚል ስንብት አንድ ትክክለኛ ምላሽ ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['Bye', 'Bye.', 'Bye, see you tomorrow', 'See you tomorrow'],
              modelAnswer: 'Bye. / See you tomorrow.',
              explanation: 'በገጽ 84 Dialogue 2 ላይ «Bye. See you tomorrow.» ለሚለው ምላሹ «Bye.» ነው።'
            },
            {
              id: 'eng-u6-sa5',
              prompt: '23. Fill in the blank: Tourists come to Ethiopia to visit ______ places.',
              amTranslation: 'የጎደለውን ቃል በመሙላት ጻፉ፡ ቱሪስቶች ወደ ኢትዮጵያ ለመጎብኘት ______ ቦታዎች ይመጣሉ።',
              type: 'fillBlank',
              acceptableAnswers: ['historical'],
              modelAnswer: 'historical',
              explanation: 'በገጽ 88 Activity 3.2 መሠረት Tourists come to Ethiopia to visit historical places (historical)። (ለልጅ፡ historical = ታሪካዊ።)'
            },
            {
              id: 'eng-u6-sa6',
              prompt: '24. Write one greeting for meeting a new person.',
              amTranslation: 'ከአዲስ ሰው ጋር ስንተዋወቅ አንድ እንኳን ደህና መጣህ/መጣሽ አገላለጽ ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['Hi', 'Hello', 'Nice to meet you'],
              modelAnswer: 'Hi. Nice to meet you.',
              explanation: 'በገጽ 84 ላይ «Hi, Wakjira, nice to meet you» ይላል (ለልጅ፡ Hi = ሰላም)።'
            }
          ]
        }
      },
      {
        id: 'english-u7',
        number: 7,
        title: 'Unit 7: THE NATIONAL FLAG (ብሔራዊ ሰንደቅ ዓላማ)',
        englishTitle: 'Unit 7: THE NATIONAL FLAG',
        pageRange: 'ገጽ 90–103',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 90–93) — Ethiopian National Flag colors & emblem',
          'Section Two: Speaking (ገጽ 94–95) — Purpose of a National Flag',
          'Section Three: Reading (ገጽ 96–98) — History of the Ethiopian National Flag',
          'Section Four: Vocabulary (ገጽ 99) — Contextual meanings',
          'Section Five: Grammar (ገጽ 99–102) — Simple Present Tense, Telling Time & Daily Routine',
          'Section Six: Writing (ገጽ 103) — Flag colors & weekly routine sentences'
        ],
        part1: {
          objectives: [
            'Describe the three colors (green, yellow, red) and central emblem (blue disk with yellow pentagram star and rays) of the Ethiopian National Flag and their meanings. (የኢትዮጵያ ብሔራዊ ሰንደቅ ዓላማን ሦስት ቀለማትና መካከለኛ አርማ ከነትርጉማቸው መግለጽ።)',
            'Explain the purposes of a national flag and ask/answer "Where are you from?" (የብሔራዊ ሰንደቅ ዓላማ ዓላማዎችን መግለጽና «ከየት ነህ?» ብሎ መጠየቅና መመለስ።)',
            'Read the history of the Ethiopian National Flag (1897, 1987, 1991, 1996) and trace its changes. (የኢትዮጵያን ብሔራዊ ሰንደቅ ዓላማ ታሪክ ከ1897 እስከ 1996 አንብቦ መረዳት።)',
            'Use Simple Present Tense (affirmative +, negative -, question ?) for habits, general truths, telling time, and daily routines. (Simple Present Tenseን ለልማዶች፣ ለአጠቃላይ እውነቶች፣ ሰዓት ለመናገርና ለዕለታዊ ተግባራት መጠቀም።)',
            'Read "Alfred\'s Daily Routine", answer comprehension questions, and match opposite words (antonyms). (የአልፍሬድን የዕለት ተዕለት ተግባር አንብቦ ጥያቄዎችንና ተቃራኒ ቃላትን መሥራት።)',
            'Write five sentences about the flag colors and seven sentences about weekly routines. (ስለ ሰንደቅ ዓላማ ቀለማትና ስለ ሳምንታዊ ተግባራት ዓረፍተ ነገር መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 90–93) — Eastern African Flags, "Where are you from?", Ethiopian Flag Colors & Emblem',
            'Section Two: Speaking (መናገር — ገጽ 94–95) — Dialogue on Flag Colors & Purposes of a National Flag',
            'Section Three: Reading (ማንበብ — ገጽ 96–98) — History of the Ethiopian National Flag (1897–1996)',
            'Section Four: Vocabulary (ቃላት — ገጽ 99) — Contextual Meanings from the Flag History Passage',
            'Section Five: Grammar (ሰዋስው — ገጽ 99–102) — Simple Present Tense (+, -, ?), General Truths, Telling Time & "Alfred\'s Daily Routine"',
            'Section Six: Writing (መጻፍ — ገጽ 103) — Sentences about Flag Meanings & Weekly Routine Table'
          ],
          keyTerms: [
            { term: 'Tri-colour (ባለ ሦስት ቀለም)', definition: 'Having three colors — ሦስት ቀለማት ያለው (Green, Yellow, Red from top to bottom)።' },
            { term: 'Emblem / Pentagram (አርማ / ባለ አምስት ጫፍ ኮከብ)', definition: 'The central blue disk with a yellow five-pointed star (pentagram) and rays on the Ethiopian flag — በሰንደቅ ዓላማው መካከል ያለው ሰማያዊ ክብና ቢጫ ባለ አምስት ጫፍ ኮከብ።' },
            { term: 'Patriotism (የሀገር ፍቅር)', definition: 'Love of one\'s country and willingness to sacrifice for it — ለሀገር ያለ ጥልቅ ፍቅርና ታማኝነት።' },
            { term: 'Established (ተመሠረተ / ተቋቋመ)', definition: 'Introduced or set up officially — በይፋ ተጀመረ/ተመሠረተ (1897)።' },
            { term: 'Bore (የያዘ / የተሸከመ)', definition: 'Carried (past tense of bear) — ይዞ የነበረ (Emperor Menilek II\'s flag bore the first letter of his name)።' },
            { term: 'Overthrew (ገለበጠ / አስወገደ)', definition: 'Removed a government from power — አስወገደ/ከሥልጣን አወረደ (1991)።' },
            { term: 'Adopted (ጸደቀ / ተቀባይነት አገኘ)', definition: 'Officially issued/accepted — በይፋ ጸደቀ/ወጣ (February 6, 1996)።' },
            { term: 'Simple Present Tense (የአሁን ቀላል ጊዜ)', definition: 'Used for habits, unchanging situations, general truths, and fixed arrangements (Subject + V / V-s/es) — ለልማድ፣ ለአጠቃላይ እውነትና ለቋሚ ፕሮግራም የሚያገለግል የግስ ጊዜ።' }
          ],
          examHighlights: [
            'Ethiopian National Flag Colors from TOP to BOTTOM (ገጽ 92–94): (1) GREEN (አረንጓዴ) = development, labor, and fertility (ልማት፣ ሥራ እና ለምነት) | (2) YELLOW (ቢጫ) = hope, justice, and equality (ተስፋ፣ ፍትሕ እና እኩልነት) | (3) RED (ቀይ) = patriotism, sacrifice for freedom and equality (የሀገር ፍቅር፣ ለነፃነትና ለእኩልነት የተከፈለ መሥዋዕትነት)።',
            'Central Emblem (ገጽ 92–93): Blue disk (ሰማያዊ ክብ) = peace and security (ሰላምና ደህንነት); Yellow pentagram star (ቢጫ ባለ 5 ጫፍ ኮከብ) = unity of all nations, nationalities, and peoples of Ethiopia (የኢትዮጵያ ብሔር ብሔረሰቦችና ሕዝቦች አንድነት); Rays from the star = bright future/prosperity.',
            'Flag History Timeline (ገጽ 97 — ለፈተና በጣም ወሳኝ!): Oct 6, 1897 = Emperor Menilek II established the first official flag (with first Amharic letter of his name on yellow stripe) | 1987 = Marxist PDRE government added a red star at the top | 1991 = EPRDF overthrew Marxist regime & flew simple green-yellow-red tricolor | Feb 6, 1996 = FDRE constitution added the central blue disk with yellow rayed star.',
            'Simple Present Tense Rule (ገጽ 99 & 102): I / We / You / They + base verb (eat, don\'t eat, Do...eat?) | He / She / It / Singular noun + verb + s/es (eats, doesn\'t eat, Does...eat?)።',
            'General Truths (ገጽ 100): "The sun sets in the west." | "The boxer lifts weights." | "Senegalese speak French." | "Water boils at 100 degrees centigrade."',
            'Telling Time (ገጽ 100–101): "What time is it now?" / "What is the time now?" → "It is 12 o\'clock." | half past seven = 7:30 | a quarter to eight = 7:45 | a quarter past five = 5:15.'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Ethiopian National Flag Colors, Emblem & Purposes (ገጽ 90–95)',
              blocks: [
                {
                  type: 'table',
                  title: 'Colors & Emblem of the Ethiopian National Flag (ገጽ 92–94)',
                  headers: ['Part of Flag (ክፍል)', 'Meaning in English', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['Green (አረንጓዴ — Top)', 'Symbolizes development, labor, and fertility', 'ልማትን፣ ሥራን እና ለምነትን ያመለክታል'],
                    ['Yellow (ቢጫ — Middle)', 'Symbolizes hope, justice, and equality', 'ተስፋን፣ ፍትሕን እና እኩልነትን ያመለክታል'],
                    ['Red (ቀይ — Bottom)', 'Symbolizes patriotism, sacrifice for freedom and equality', 'የሀገር ፍቅርን፣ ለነፃነትና ለእኩልነት የተከፈለ መሥዋዕትነትን ያመለክታል'],
                    ['Blue Disk (ሰማያዊ ክብ)', 'Represents peace and security', 'ሰላምንና ደህንነትን ይወክላል'],
                    ['Yellow Pentagram Star (ቢጫ ኮከብ)', 'Shows the unity of nations, nationalities and peoples of Ethiopia', 'የኢትዮጵያ ብሔሮች፣ ብሔረሰቦችና ሕዝቦች አንድነትን ያሳያል'],
                    ['Tri-colour (ባለ ሦስት ቀለም)', 'The three colors of the Ethiopian flag', 'የኢትዮጵያ ሰንደቅ ዓላማ ሦስት ቀለማት']
                  ]
                },
                {
                  type: 'list',
                  title: 'Purposes of a National Flag (የብሔራዊ ሰንደቅ ዓላማ 6 ዓላማዎች — ገጽ 95)',
                  ordered: true,
                  items: [
                    'It is one of the common official national symbols. (ከዋና ዋና ይፋዊ ብሔራዊ ምልክቶች አንዱ ነው።)',
                    'It represents and symbolizes a given nation/country. (አንድን ሀገር/ሕዝብ ይወክላል።)',
                    'It is flown by the government of that nation and by its people. (በሀገሪቱ መንግሥትና ሕዝብ ይውለበለባል።)',
                    'It is the most liked / cherished symbol. (በጣም የተወደደና የተከበረ ምልክት ነው።)',
                    'It is the nation\'s emblem for freedom. (የሀገሪቱ የነፃነት አርማ ነው።)',
                    'It shows patriotism, love of country, and sense of nationhood. (የሀገር ፍቅርንና ብሔራዊ ስሜትን ያሳያል።)'
                  ]
                },
                {
                  type: 'list',
                  title: 'Activity 6 Completed Sentences (ገጽ 93 ባዶ ቦታ መሙላት)',
                  ordered: true,
                  items: [
                    'The emblem is designed to show the unity of all people of Ethiopia.',
                    'The national flag of Ethiopia is of tri-colour.',
                    'The blue color in the emblem represents peace and security.',
                    'For national stable development the unity of all people of Ethiopia is important.',
                    'High population growth can be equated with poverty.'
                  ]
                }
              ]
            },
            {
              heading: '2. Section Three & Four: History of the Ethiopian National Flag & Vocabulary (ገጽ 96–99)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: History of the Ethiopian National Flag (ገጽ 97)',
                  text: 'English Text: "The first official flag of Ethiopia was established by Emperor Menilek II on October 6, 1897. The flag bore on the yellow stripe the first letter of the name of the emperor in Amharic script. The Marxist Government of the Peoples\' Democratic Republic of Ethiopia added a Marxist symbol, which is a red star at the top, in 1987. The EPRDF government which overthrew the Marxist regime in 1991 flew a simple green-yellow-red tricolor flag. Finally, the new constitution for the Federal Democratic Republic of Ethiopia, adopted on February 6, 1996, added a central blue disk with a symbol of a yellow coloured star."\n\nየአማርኛ ትርጉም፦ የኢትዮጵያ የመጀመሪያው ይፋዊ ሰንደቅ ዓላማ በአፄ ምኒልክ ዳግማዊ ጥቅምት 6 ቀን 1897 (እ.ኤ.አ.) ተመሠረተ። ሰንደቅ ዓላማው በቢጫው ቀለም ላይ የንጉሡን ስም የመጀመሪያ የአማርኛ ፊደል («ም») ይዞ ነበር። የኢትዮጵያ ሕዝባዊ ዴሞክራሲያዊ ሪፐብሊክ (ኢሕዴሪ) ማርክሲስት መንግሥት በ1987 (እ.ኤ.አ.) ከላይ ቀይ ኮከብ ጨመረበት። በ1991 (እ.ኤ.አ.) ማርክሲስቱን መንግሥት ያስወገደው የኢሕአዴግ (EPRDF) መንግሥት ቀላል አረንጓዴ-ቢጫ-ቀይ ባለ ሦስት ቀለም ሰንደቅ ዓላማ አውለበለበ። በመጨረሻም የካቲት 6 ቀን 1996 (እ.ኤ.አ.) በጸደቀው የኢፌዴሪ አዋጅ/ሕገ-መንግሥት በመካከሉ ሰማያዊ ክብና ቢጫ ኮከብ ተጨመረበት።'
                },
                {
                  type: 'table',
                  title: 'Timeline Table of the Ethiopian National Flag (ገጽ 97)',
                  headers: ['Time (ዘመን)', 'Kind of Flag Introduced (የተዋወቀው ሰንደቅ ዓላማ)', 'Action Done By (ማን አደረገው?)'],
                  rows: [
                    ['October 6, 1897', 'First official flag — bore first Amharic letter of Emperor\'s name on yellow stripe', 'Emperor Menilek II (አፄ ምኒልክ ዳግማዊ)'],
                    ['In 1987', 'Added a Marxist symbol (a red star at the top)', 'Marxist Government of PDRE (የኢሕዴሪ መንግሥት)'],
                    ['In 1991', 'Flew a simple green-yellow-red tricolor flag', 'EPRDF Government (ኢሕአዴግ)'],
                    ['February 6, 1996', 'Added a central blue disk with a yellow outlined and rayed star', 'Federal Democratic Republic of Ethiopia (FDRE)']
                  ]
                },
                {
                  type: 'table',
                  title: 'Section Four Vocabulary: Contextual Meanings (ገጽ 99)',
                  headers: ['Word', 'Meaning', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. established', 'g. introduced', 'ተመሠረተ / ተዋወቀ'],
                    ['2. bore', 'd. carried', 'ይዞ ነበር / ተሸከመ'],
                    ['3. symbols', 'b. marks', 'ምልክቶች'],
                    ['4. central', 'a. in the middle', 'መካከለኛ'],
                    ['5. overthrew', 'f. removed', 'አስወገደ / ገለበጠ'],
                    ['6. adopted', 'c. issued', 'ጸደቀ / ወጣ']
                  ]
                }
              ]
            },
            {
              heading: '3. Section Five: Grammar — Simple Present Tense & Telling Time (ገጽ 99–102)',
              blocks: [
                {
                  type: 'formula',
                  title: 'Simple Present Tense Forms (የቀላል አሁን ጊዜ ቀመር — ገጽ 102)',
                  formula: '(+) Subject + Verb (+ s/es for He/She/It) + Object  |  (-) Subject + don\'t / doesn\'t + Base Verb  |  (?) Do / Does + Subject + Base Verb?'
                },
                {
                  type: 'definition',
                  term: 'Uses of Simple Present Tense (የSimple Present Tense 4 ጥቅሞች — ገጽ 102)',
                  text: 'The simple present tense is used to describe: (1) Habits / daily routines (ልማዶች), (2) Unchanging situations (የማይቀየሩ ሁኔታዎች), (3) General truths / scientific facts (አጠቃላይ እውነቶች), and (4) Fixed arrangements / schedules (ቋሚ ፕሮግራሞች)።'
                },
                {
                  type: 'table',
                  title: 'Subject–Verb Agreement & General Truths (ገጽ 99–100)',
                  headers: ['Subject', 'Correct Verb Form', 'Example Sentence (General Truth / Habit)'],
                  rows: [
                    ['I / We / You / They / Plural', 'base verb (eat, speak, lift)', 'I eat banana. / Senegalese speak French.'],
                    ['He / She / It / Singular', 'verb + s / es (eats, sets, boils, lifts)', 'She eats orange. / The sun sets in the west.'],
                    ['The boxer (singular)', 'lifts', 'The boxer lifts weights. (ቦክሰኛው ክብደት ያነሳል።)'],
                    ['Water (uncountable/singular)', 'boils', 'Water boils at 100 degrees centigrade. (ውኃ በ100 ዲግሪ ሴንቲግሬድ ይፈላል።)']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Telling Time Expressions (ሰዓት መናገር — ገጽ 100–101)',
                  items: [
                    { en: 'What is the time now? / What time is it now?', am: 'አሁን ስንት ሰዓት ነው?' },
                    { en: 'It is 12 o\'clock. (12:00)', am: '12 ሰዓት ነው። (ትክክለኛ ሙሉ ሰዓት = o\'clock)' },
                    { en: 'half past seven (7:30) / half past eight (8:30)', am: '7 ሰዓት ተኩል (30 ደቂቃ ካለፈ = half past)' },
                    { en: 'a quarter to eight (7:45)', am: '8 ሰዓት ሩብ ጉዳይ (15 ደቂቃ ሲቀር = a quarter to)' },
                    { en: 'a quarter past five (5:15)', am: '5 ሰዓት ከሩብ (15 ደቂቃ ካለፈ = a quarter past)' }
                  ]
                }
              ]
            },
            {
              heading: '4. Alfred\'s Daily Routine & Section Six Writing (ገጽ 101–103)',
              blocks: [
                {
                  type: 'story',
                  title: 'Alfred\'s Daily Routine (የአልፍሬድ ዕለታዊ ተግባር — ገጽ 101)',
                  text: 'English Summary: Alfred is an 11-year-old American boy living in Los Angeles, California, in a modern house (NOT a flat) with his parents, older brother David, and younger sister Emma. He wakes up at half past seven (7:30), showers, brushes his teeth, gets dressed, eats breakfast at home, and at a quarter to eight (7:45) leaves home and catches the bus to school (does NOT walk). Classes begin at half past eight (8:30). He has lunch at the school canteen at half past twelve (12:30). At a quarter past five (5:15) he goes home, does his homework at home, and helps his mother set the table. The family eats dinner together at half past seven (7:30). He helps clean up, watches TV, and at 10 o\'clock brushes his teeth, puts on Spider-Man pajamas, and goes to bed.'
                },
                {
                  type: 'table',
                  title: 'Alfred\'s Routine: Antonym Matching (የገጽ 101 ተቃራኒ ቃላት ማዛመድ)',
                  headers: ['Word', 'Opposite / Antonym (ተቃራኒ)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. modern', 'd/e. old-fashioned', 'ዘመናዊ ↔ ኋላ ቀር / አሮጌ ፋሽን'],
                    ['2. older', 'g. younger', 'ታላቅ ↔ ታናሽ'],
                    ['3. starts', 'h. finishes', 'ይጀምራል ↔ ይጨርሳል'],
                    ['4. leaves', 'a. enters', 'ይወጣል ↔ ይገባል'],
                    ['5. begin', 'c. end', 'መጀመር ↔ ማብቃት'],
                    ['6. together', 'b. alone', 'አብሮ ↔ ብቻ'],
                    ['7. helpful', 'i. unhelpful', 'አጋዥ ↔ የማያግዝ'],
                    ['8. happy', 'f. unhappy', 'ደስተኛ ↔ ደስተኛ ያልሆነ']
                  ]
                },
                {
                  type: 'list',
                  title: 'Section Six: Sample Flag & Weekly Routine Sentences (ገጽ 103)',
                  ordered: true,
                  items: [
                    'Symbol: The national flag is an official symbol of Ethiopia.',
                    'Tri-colour: Ethiopia has a green, yellow, and red tri-colour flag.',
                    'Unity: The yellow star shows the unity of all Ethiopian peoples.',
                    'Development: The green colour represents development, labor, and fertility.',
                    'Emblem: The blue disk with the yellow star is the national emblem.',
                    'Weekly Routine (Simple Present): I go to school on Monday. / I play football on Saturday. / I go to church/mosque on Sunday/Friday.'
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 3 (Page 98): True or False — (1) A red star at the top was introduced by the Marxist government. (2) Emperor Menilek II\'s flag bore the first letter of his name on the yellow stripe. (3) The central blue disk with a yellow star was introduced by the Federal Republic of Ethiopia. (4) The February 6, 1996 constitution was the constitution of the Peoples\' Republic of Ethiopia.',
              answer: '(1) True  (2) True  (3) True  (4) False (It was the constitution of the Federal Democratic Republic of Ethiopia, NOT the Peoples\' Republic).'
            },
            {
              question: '2. Listening Activity 7 (Page 93): True or False — (1) A blue colour makes the pentagram of the emblem. (2) Green shows diversity of Ethiopia. (3) The star represents unity of all people. (4) The 1897 and 2021 national flags are the same. (5) Sacrifice indicates patriotism.',
              answer: '(1) False (The pentagram/star is YELLOW on a blue disk)  (2) False (Green shows development, labor, and fertility)  (3) True  (4) False (They are different — 1897 had Menilek\'s letter, today\'s has the blue disk & yellow star)  (5) True'
            },
            {
              question: '3. Alfred\'s Daily Routine A (Page 101): True or False — (1) Alfred is an American boy. (2) He lives in a modern flat. (3) He is 11 years old. (4) He has two brothers. (5) He wakes up at 8 o\'clock. (6) He walks to school. (7) Classes begin at half past eight. (8) Family has dinner at half past seven.',
              answer: '(1) True  (2) False (modern house, not flat)  (3) True  (4) False (one brother David and one sister Emma)  (5) False (half past seven = 7:30)  (6) False (he catches the bus)  (7) True  (8) True'
            },
            {
              question: '4. Alfred\'s Daily Routine C (Page 102): (1) Where does Alfred live? (2) What\'s his sister\'s name? (3) What time does he leave home? (4) Where does he have lunch? (5) When does he return home?',
              answer: '(1) Los Angeles, California (USA). (2) Emma. (3) At a quarter to eight (7:45). (4) At the school canteen. (5) At a quarter past five (5:15).'
            }
          ]
        },
        part3: {
                     title: 'Unit 7 Practice Exam — THE NATIONAL FLAG (33 Questions)',
          instructions: 'Read each question carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u7-p1',
              title: 'Reading Passage: History of the Ethiopian National Flag (ምንባብ — ለጥያቄ 1–4)',
              text: 'The first official flag of Ethiopia was established by Emperor Menilek II on October 6, 1897. It bore the first letter of the emperor\'s name in Amharic on the yellow stripe. In 1987, the Marxist government added a red star at the top. In 1991, the EPRDF government flew a simple green-yellow-red tricolor flag. Finally, on February 6, 1996, the Federal Democratic Republic of Ethiopia added a central blue disk with a yellow star.',
              amTranslation: 'የመጀመሪያው ይፋዊ የኢትዮጵያ ሰንደቅ ዓላማ በአፄ ምኒልክ ዳግማዊ ጥቅምት 6 ቀን 1897 ተመሠረተ። በ1987 ማርክሲስቱ መንግሥት ቀይ ኮከብ ጨመረ። በ1991 ኢሕአዴግ ቀላል ባለ 3 ቀለም አውለበለበ። በመጨረሻም የካቲት 6 ቀን 1996 ኢፌዴሪ መካከለኛ ሰማያዊ ክብና ቢጫ ኮከብ ጨመረበት።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u7-tf1',
              statement: '1. Emperor Menilek II established the first official Ethiopian flag on October 6, 1897.',
              amTranslation: 'አፄ ምኒልክ ዳግማዊ የመጀመሪያውን ይፋዊ የኢትዮጵያ ሰንደቅ ዓላማ ጥቅምት 6 ቀን 1897 መሠረቱ።',
              answer: true,
              explanation: 'በገጽ 97 ምንባብ የመጀመሪያ ዓረፍተ ነገር መሠረት እውነት (True) ነው።'
            },
            {
              id: 'eng-u7-tf2',
              statement: '2. On the Ethiopian flag, the three colors from top to bottom are red, yellow, and green.',
              amTranslation: 'በኢትዮጵያ ሰንደቅ ዓላማ ላይ ሦስቱ ቀለማት ከላይ ወደ ታች ቀይ፣ ቢጫ እና አረንጓዴ ናቸው።',
              answer: false,
              explanation: 'ከላይ ወደ ታች ትክክለኛው ቅደም ተከተል አረንጓዴ (green)፣ ቢጫ (yellow) እና ቀይ (red) ነው (ገጽ 94)። ሀሰት (False)።'
            },
            {
              id: 'eng-u7-tf3',
              statement: '3. The blue color in the emblem represents peace and security.',
              amTranslation: 'በአርማው ውስጥ ያለው ሰማያዊ ቀለም ሰላምንና ደህንነትን ይወክላል።',
              answer: true,
              explanation: 'በገጽ 93 Activity 6.3 ላይ «The blue color in the emblem represents peace and security» ይላል። እውነት (True)።'
            },
            {
              id: 'eng-u7-tf4',
              statement: '4. "A quarter to eight" means 8:15.',
              amTranslation: '«A quarter to eight» ማለት 8:15 (ስምንት ሰዓት ከሩብ) ማለት ነው።',
              answer: false,
              explanation: '«a quarter to eight» ማለት 8 ሰዓት ሩብ ጉዳይ (7:45) ነው፤ 8:15 «a quarter past eight» ነው። ሀሰት (False)።'
            },
            {
              id: 'eng-u7-tf5',
              statement: '5. The Simple Present Tense is used to describe habits and general truths.',
              amTranslation: 'Simple Present Tense ልማዶችንና አጠቃላይ እውነቶችን ለመግለጽ ያገለግላል።',
              answer: true,
              explanation: 'በገጽ 102 ሕግ መሠረት Simple Present Tense ለልማዶች፣ ለቋሚ ሁኔታዎችና ለአጠቃላይ እውነቶች ያገለግላል። እውነት (True)።'
            },
            {
              id: 'eng-u7-tf6',
              statement: '6. The Ethiopian flag has green, yellow, and red colours.',
              amTranslation: 'የኢትዮጵያ ሰንደቅ ዓላማ አረንጓዴ፣ ቢጫና ቀይ ቀለማት አሉት።',
              answer: true,
              explanation: 'በገጽ 92–94 መሠረት ሰንደቅ ዓላማው አረንጓዴ፣ ቢጫና ቀይ ቀለማት አሉት (True)። (ለልጅ፡ ሦስት ቀለማት አሉት።)'
            },
            {
              id: 'eng-u7-tf7',
              statement: '7. Simple Present Tense is used for actions happening right now.',
              amTranslation: 'Simple Present Tense አሁን እየሆኑ ያሉ ድርጊቶችን ለመግለጽ ያገለግላል።',
              answer: false,
              explanation: 'ሐሰት (False) ነው! አሁን እየሆኑ ያሉ ድርጊቶች Present Continuous Tense (am/is/are + V-ing) ይጠቀማሉ (ገጽ 59)። (ለልጅ፡ አሁን እየሆነ = Present Continuous።)'
            }
          ],
          matching: {
            instruction: 'Match each part of the Ethiopian flag in Column A with its meaning in Column B (Pages 92–94).',
            amTranslation: 'በአምድ «A» ያሉትን የሰንደቅ ዓላማ ክፍሎች በአምድ «B» ካሉት ትርጉማቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u7-m1', text: '6. Green colour', correctMatch: 'D' },
              { id: 'eng-u7-m2', text: '7. Yellow colour', correctMatch: 'A' },
              { id: 'eng-u7-m3', text: '8. Red colour', correctMatch: 'E' },
              { id: 'eng-u7-m4', text: '9. Yellow star (pentagram)', correctMatch: 'B' },
              { id: 'eng-u7-m5', text: '10. Blue disk', correctMatch: 'C' },
              { id: 'eng-u7-m6', text: '11. Emblem', correctMatch: 'F' },
              { id: 'eng-u7-m7', text: '12. Patriotism', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'Hope, justice, and equality' },
              { letter: 'B', text: 'Unity of all nations, nationalities, and peoples of Ethiopia' },
              { letter: 'C', text: 'Peace and security' },
              { letter: 'D', text: 'Development, labor, and fertility' },
              { letter: 'E', text: 'Patriotism and sacrifice for freedom and equality' },
              { letter: 'F', text: 'a symbol or mark of a country' },
              { letter: 'G', text: 'love for one\'s country' }
            ],
            explanation: '6→D (አረንጓዴ=ልማት/ሥራ/ለምነት)፣ 7→A (ቢጫ=ተስፋ/ፍትሕ/እኩልነት)፣ 8→E (ቀይ=የሀገር ፍቅር/መሥዋዕትነት)፣ 9→B (ኮከብ=አንድነት)፣ 10→C (ሰማያዊ=ሰላምና ደህንነት)፣ 11→F (Emblem=ምልክት)፣ 12→G (Patriotism=የሀገር ፍቅር)።'
          },
          multipleChoice: [
            {
              id: 'eng-u7-mc1',
              question: '11. When was the central blue disk with the yellow star added to the Ethiopian flag?',
              amTranslation: 'መካከለኛው ሰማያዊ ክብና ቢጫ ኮከብ በኢትዮጵያ ሰንደቅ ዓላማ ላይ የተጨመረው መቼ ነው?',
              options: [
                { letter: 'A', text: 'October 6, 1897' },
                { letter: 'B', text: '1987' },
                { letter: 'C', text: '1991' },
                { letter: 'D', text: 'February 6, 1996' }
              ],
              answer: 'D',
              explanation: 'በገጽ 97 መሠረት ሰማያዊ ክብና ቢጫ ኮከብ የተጨመረው February 6, 1996 ነው።'
            },
            {
              id: 'eng-u7-mc2',
              question: '12. Water ______ at 100 degrees centigrade. (General truth)',
              amTranslation: 'ውኃ በ100 ዲግሪ ሴንቲግሬድ ______። (አጠቃላይ እውነት)',
              options: [
                { letter: 'A', text: 'boil' },
                { letter: 'B', text: 'boils' },
                { letter: 'C', text: 'boiling' },
                { letter: 'D', text: 'are boiling' }
              ],
              answer: 'B',
              explanation: '«Water» የማይቆጠር/ነጠላ ስም (It) ስለሆነ በSimple Present Tense «-s» ይወስዳል → «boils» (ገጽ 100)።'
            },
            {
              id: 'eng-u7-mc3',
              question: '13. The sun ______ in the west.',
              amTranslation: 'ፀሐይ በምዕራብ ______።',
              options: [
                { letter: 'A', text: 'set' },
                { letter: 'B', text: 'setting' },
                { letter: 'C', text: 'sets' },
                { letter: 'D', text: 'are set' }
              ],
              answer: 'C',
              explanation: '«The sun» ነጠላ ስም (It) እና አጠቃላይ እውነት ስለሆነ «sets» ይወስዳል (ገጽ 100)።'
            },
            {
              id: 'eng-u7-mc4',
              question: '14. She ______ an orange every morning.',
              amTranslation: 'እሷ በየጠዋቱ ብርቱካን ______።',
              options: [
                { letter: 'A', text: 'eat' },
                { letter: 'B', text: 'eats' },
                { letter: 'C', text: 'eating' },
                { letter: 'D', text: 'eaten' }
              ],
              answer: 'B',
              explanation: 'ከ«She» ጋር በSimple Present Tense ግሱ «-s» ይጨምራል → «eats» (ገጽ 99)።'
            },
            {
              id: 'eng-u7-mc5',
              question: '15. ______ he live in Los Angeles?',
              amTranslation: 'እሱ በሎስ አንጀለስ ይኖራል?',
              options: [
                { letter: 'A', text: 'Do' },
                { letter: 'B', text: 'Are' },
                { letter: 'C', text: 'Does' },
                { letter: 'D', text: 'Is' }
              ],
              answer: 'C',
              explanation: 'በSimple Present Tense ጥያቄ ከ«he / she / it» በፊት «Does» ይገባል (ገጽ 102)።'
            },
            {
              id: 'eng-u7-mc6',
              question: '16. What is the opposite (antonym) of "together"? (Page 101)',
              amTranslation: 'የ«together» (አብሮ) ተቃራኒ ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'alone' },
                { letter: 'B', text: 'enters' },
                { letter: 'C', text: 'younger' },
                { letter: 'D', text: 'finishes' }
              ],
              answer: 'A',
              explanation: '«together» (አብሮ) ተቃራኒው «alone» (ብቻ) ነው (ገጽ 101 Part B)።'
            },
            {
              id: 'eng-u7-mc7',
              question: '17. What does the word "overthrew" mean in the flag history passage (Page 99)?',
              amTranslation: 'በምንባቡ ውስጥ «overthrew» የሚለው ቃል ፍቺ ምንድን ነው?',
              options: [
                { letter: 'A', text: 'in the middle' },
                { letter: 'B', text: 'carried' },
                { letter: 'C', text: 'removed' },
                { letter: 'D', text: 'marks' }
              ],
              answer: 'C',
              explanation: 'በገጽ 99 Vocabulary Activity 1 መሠረት overthrew = removed (አስወገደ/ገለበጠ)።'
            },
            {
              id: 'eng-u7-mc8',
              question: '18. Which one is a purpose of a national flag (Page 95)?',
              amTranslation: 'ከሚከተሉት ውስጥ የብሔራዊ ሰንደቅ ዓላማ ዓላማ የቱ ነው?',
              options: [
                { letter: 'A', text: 'It represents and symbolizes a country' },
                { letter: 'B', text: 'It is the nation\'s emblem for freedom' },
                { letter: 'C', text: 'It shows patriotism and love of country' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'ሦስቱም በገጽ 95 «Purpose of a National Flag» ሥር ተዘርዝረዋል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u7-mc9',
              question: '19. Which colour on the Ethiopian flag represents hope and fertility?',
              amTranslation: 'በኢትዮጵያ ሰንደቅ ዓላማ ተስፋና ለምን ማለት የሚወክለው ቀለም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Green' },
                { letter: 'B', text: 'Yellow' },
                { letter: 'C', text: 'Red' },
                { letter: 'D', text: 'Blue' }
              ],
              answer: 'A',
              explanation: 'በገጽ 92–94 መሠረት አረንጓዴ (Green) ተስፋና ለምን ይወክላል (A)። (ለልጅ፡ አረንጓዴ = ተስፋ/ለም።)'
            },
            {
              id: 'eng-u7-mc10',
              question: '20. Which tense is used for daily routines (habits)?',
              amTranslation: 'የዕለት ተዕለት ልማዶችን (habits) ለመግለጽ የሚያገለግለው tense የቱ ነው?',
              options: [
                { letter: 'A', text: 'Simple Present' },
                { letter: 'B', text: 'Present Continuous' },
                { letter: 'C', text: 'Past Tense' },
                { letter: 'D', text: 'Future Tense' }
              ],
              answer: 'A',
              explanation: 'በገጽ 102 መሠረት Simple Present Tense ለልማዶችና ለአጠቃላይ እውነቶች ያገለግላል (A)። (ለልጅ፡ ልማድ = Simple Present።)'
            },
            {
              id: 'eng-u7-mc11',
              question: '21. Change to negative: He plays football. → He ______ play football.',
              amTranslation: 'ወደ አሉታዊ ቀይር፦ He ______ play football.',
              options: [
                { letter: 'A', text: "doesn't" },
                { letter: 'B', text: "don't" },
                { letter: 'C', text: 'is not' },
                { letter: 'D', text: 'are not' }
              ],
              answer: 'A',
              explanation: 'ለ«He» አሉታዊው «doesn\'t + base verb» (doesn\'t play) ነው (ገጽ 102)። (ለልጅ፡ He → doesn\'t።)'
            },
            {
              id: 'eng-u7-mc12',
              question: '22. Which sentence is in the Simple Present Tense?',
              amTranslation: 'ከሚከተሉት ውስጥ በSimple Present Tense የተጻፈው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'I go to school every day.' },
                { letter: 'B', text: 'I am going to school now.' },
                { letter: 'C', text: 'I went to school yesterday.' },
                { letter: 'D', text: 'I will go to school tomorrow.' }
              ],
              answer: 'A',
              explanation: 'Simple Present Tense ለልማድና ለዘወትር ድርጊት ያገለግላል (I go to school every day) (ገጽ 102)። (ለልጅ፡ every day = Simple Present።)'
            },
            {
              id: 'eng-u7-mc13',
              question: '23. The clock shows 3:15. How do we say this time?',
              amTranslation: 'ሰዓቱ 3:15 ነው። ይህንን ጊዜ እንዴት እንላለን?',
              options: [
                { letter: 'A', text: 'three o\'clock' },
                { letter: 'B', text: 'quarter past three' },
                { letter: 'C', text: 'half past three' },
                { letter: 'D', text: 'quarter to three' }
              ],
              answer: 'B',
              explanation: '3:15 ሲሆን «quarter past three» እንላለን (ገጽ 101)። (ለልጅ፡ 15 ደቂቃ = quarter past።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u7-sa1',
              prompt: '19. Change to Simple Present negative: She eats orange. → She ______ eat orange.',
              amTranslation: 'ወደ አሉታዊ (negative) ቀይር፦ She ______ eat orange.',
              type: 'fillBlank',
              acceptableAnswers: ["doesn't", 'does not'],
              modelAnswer: "doesn't (does not)",
              explanation: 'ለ«She» አሉታዊው «doesn\'t + base verb» (doesn\'t eat) ነው (ገጽ 102)።'
            },
            {
              id: 'eng-u7-sa2',
              prompt: '20. Write "7:30" in English time words (as in Alfred\'s Daily Routine).',
              amTranslation: '«7:30»ን በእንግሊዝኛ የሰዓት አነጋገር ጻፍ።',
              type: 'fillBlank',
              acceptableAnswers: ['half past seven', 'Half past seven'],
              modelAnswer: 'half past seven',
              explanation: '30 ደቂቃ ሲያልፍ «half past» እንላለን፤ 7:30 = half past seven (ገጽ 101)።'
            },
            {
              id: 'eng-u7-sa3',
              prompt: '21. Fill in the blank: The boxer ______ (lift) weights.',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ ቦክሰኛው ክብደት ______ (lift)።',
              type: 'fillBlank',
              acceptableAnswers: ['lifts'],
              modelAnswer: 'lifts',
              explanation: '«The boxer» ነጠላ ባለቤት ስለሆነ በSimple Present Tense «lifts» ይወስዳል (ገጽ 100)።'
            },
            {
              id: 'eng-u7-sa4',
              prompt: '22. Write the opposite (antonym) of "leaves" and "helpful" from Page 101.',
              amTranslation: 'ከገጽ 101 የ«leaves» እና «helpful» ተቃራኒ ቃላትን ጻፍ።',
              type: 'fillBlank',
              acceptableAnswers: ['enters, unhelpful', 'enters and unhelpful', 'enters unhelpful'],
              modelAnswer: 'enters, unhelpful',
              explanation: 'leaves (ይወጣል) ↔ enters (ይገባል)፤ helpful (አጋዥ) ↔ unhelpful (የማያግዝ) (ገጽ 101)።'
            },
            {
              id: 'eng-u7-sa5',
              prompt: '23. Fill in the blank: She ______ (go) to school every day.',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ እሷ በየቀኑ ወደ ት/ቤት ______ (go)።',
              type: 'fillBlank',
              acceptableAnswers: ['goes'],
              modelAnswer: 'goes',
              explanation: '«She» ነጠላ ባለቤት ስለሆነ በSimple Present Tense «goes» ይወስዳል (ገጽ 100)። (ለልጅ፡ She → goes።)'
            },
            {
              id: 'eng-u7-sa6',
              prompt: '24. Write the English words for 7:30 (time).',
              amTranslation: '7:30ን በእንግሊዝኛ የሰዓት ቃላት ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['half past seven', 'Half past seven'],
              modelAnswer: 'half past seven',
              explanation: '30 ደቂቃ ሲያልፍ «half past» እንላለን፤ 7:30 = half past seven (ገጽ 101)። (ለልጅ፡ half past seven = 7:30።)'
            }
          ]
        }
      },
      {
        id: 'english-u8',
        number: 8,
        title: 'Unit 8: CLEAN SURROUNDING (ንጹሕ አካባቢ)',
        englishTitle: 'Unit 8: CLEAN SURROUNDING',
        pageRange: 'ገጽ 104–111',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 104–105) — Cleaning the environment',
          'Section Two: Speaking (ገጽ 105–107) — "Wh" Questions',
          'Section Three: Reading (ገጽ 107–109) — "The Running Race"',
          'Section Four: Vocabulary (ገጽ 109–110) — Story vocabulary & word unscrambling',
          'Section Five: Grammar (ገጽ 111) — Sentence word order',
          'Section Six: Writing (ገጽ 111) — Keeping your environment clean'
        ],
        part1: {
          objectives: [
            'Explain the importance and health benefits of keeping our house, school, and surrounding clean. (ቤታችንን፣ ትምህርት ቤታችንንና አካባቢያችንን ንጹሕ የማድረግ ጥቅምና የጤና ፋይዳን መግለጽ።)',
            'Ask and answer "Wh" questions about domestic and local animals. (ስለ አካባቢ እንስሳት በ"Wh" ጥያቄዎች መጠየቅና መመለስ።)',
            'Read the fairy story "The Running Race" (Rabbit vs. Tortoise) and state its moral lesson. («The Running Race» — ጥንቸልና ኤሊ — ታሪክን አንብቦ መልእክቱን መናገር።)',
            'Use story vocabulary (race, referee, reach, rest, relaxed, woke up, trophy, arrived, receiving, deep) and unscramble scrambled English words. (የታሪኩን ቃላት መጠቀምና የተበታተኑ ፊደላትን አስተካክሎ ቃላት መመሥረት።)',
            'Reorder jumbled words to write grammatically correct English sentences. (የተበታተኑ ቃላትን በትክክለኛ ቅደም ተከተል አስቀምጦ የተሟላ ዓረፍተ ነገር መጻፍ።)',
            'Write sentences explaining how to keep our environment clean. (አካባቢያችንን እንዴት ንጹሕ እንደምናደርግ ዓረፍተ ነገሮችን መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 104–105) — Clean vs. Unclean Environment',
            'Section Two: Speaking (መናገር — ገጽ 105–107) — "Wh" Questions about Animals & Health Benefits of Cleanliness',
            'Section Three: Reading (ማንበብ — ገጽ 107–109) — "The Running Race" (Rabbit, Tortoise & Fox)',
            'Section Four: Vocabulary (ቃላት — ገጽ 109–110) — Story Vocabulary, Gap-Fill & Word Unscrambling (10 Words)',
            'Section Five: Grammar (ሰዋስው — ገጽ 111) — Reordering Words into Complete Sentences (7 Sentences)',
            'Section Six: Writing (መጻፍ — ገጽ 111) — Ways to Keep Your Environment Clean'
          ],
          keyTerms: [
            { term: 'Surrounding / Environment (አካባቢ)', definition: 'The area and places around where we live and learn — የምንኖርበትና የምንማርበት ዙሪያ/አካባቢ።' },
            { term: 'Race (ውድድር / ሩጫ)', definition: 'A competition to see who runs fastest — ማን ፈጣን እንደሆነ የሚታይበት የሩጫ ውድድር።' },
            { term: 'Referee (ዳኛ)', definition: 'A person/judge who controls a game or race — ጨዋታን ወይም ውድድርን የሚዳኝ (በታሪኩ ውስጥ ቀበሮ / fox ዳኛ ነበር)።' },
            { term: 'Trophy (ዋንጫ / ሽልማት)', definition: 'A cup or prize given to the winner of a competition — ለአሸናፊ የሚሰጥ ዋንጫ/ሽልማት።' },
            { term: 'Arrived (ደረሰ)', definition: 'Reached a destination — የሚፈለገው ቦታ መድረስ።' },
            { term: 'Relaxed (ተዝናና / ዕረፍት ወሰደ)', definition: 'Rested and became calm — ተዝናና/አረፈ።' },
            { term: 'Deep sleep (ጥልቅ እንቅልፍ)', definition: 'Sleeping very heavily without waking up easily — ሳይነቁ በከባድ እንቅልፍ መተኛት።' },
            { term: 'Dirt bin / Basket (የቆሻሻ መጣያ ቅርጫት)', definition: 'A container where we put rubbish/dirt to keep the area clean — ቆሻሻ የምንጥልበት ቅርጫት/መጣያ።' }
          ],
          examHighlights: [
            'Clean Environment Facts (ገጽ 104): Cleaning our environment IS very useful (prevents diseases like common cold, keeps places attractive, and attracts tourists). Dirty places are NOT attractive!',
            '"The Running Race" Facts (ገጽ 108 — ለፈተና ወሳኝ!): Competitors = Rabbit (ጥንቸል — fast) & Tortoise (ኤሊ — slow but steady); Referee = Fox (ቀበሮ); Why did the rabbit lose? She became overconfident, rested, and fell into a deep sleep; Winner = Tortoise (received the trophy from the fox); Moral = "Slow and steady wins the race" / Never be overconfident or underestimate others!',
            'All 10 Scrambled Words (ገጽ 110 — በፈተና ብዙ ጊዜ ይወጣሉ!): 1. enucl → uncle | 2. udsetr → duster | 3. robad → board | 4. ytdri → dirty | 5. ereng → green | 6. edks → desk | 7. eabtl → table | 8. owinwd → window | 9. npe → pen | 10. okbo → book.',
            'Word Order Rule (ገጽ 111): English sentence order is Subject + Verb + Object/Complement (e.g., "Our English teacher is coming.", "Tourists like clean areas.").',
            '5 Ways to Keep Environment Clean (ገጽ 111): (1) Pick up dirt, (2) Use a dirt bin (basket), (3) Plant trees, (4) Plant flowers, (5) Grow grass.'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Listening (Clean Environment) & Speaking ("Wh" Questions) (ገጽ 104–107)',
              blocks: [
                {
                  type: 'list',
                  title: 'Activity 2: Clean Environment True/False Answers (ገጽ 104)',
                  ordered: true,
                  items: [
                    'Cleaning our environment is not useful. → FALSE (ሀሰት — አካባቢያችንን ማጽዳት ለጤናና ለውበት በጣም ጠቃሚ ነው።)',
                    'Common cold is caused by unclean environment. → TRUE (እውነት — ንጹሕ ያልሆነ አካባቢ ለጉንፋንና ለሌሎች በሽታዎች ይዳርጋል።)',
                    'Dirty places are attractive. → FALSE (ሀሰት — ቆሻሻ ቦታዎች ማራኪ አይደሉም።)',
                    'Tourists do not like clean places. → FALSE (ሀሰት — ቱሪስቶች ንጹሕ ቦታዎችን ይወዳሉ።)'
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Speaking Dialogue: "Wh" Questions & Animals (ገጽ 105)',
                  items: [
                    { en: 'Senait: What animals are there in your area?', am: 'ሰናይት፡ በአካባቢህ ምን ዓይነት እንስሳት አሉ?' },
                    { en: 'Betru: There are cows, sheep, goats, and horses. How about in your area?', am: 'በትሩ፡ ላሞች፣ በጎች፣ ፍየሎች እና ፈረሶች አሉ። በአንቺ አካባቢስ?' },
                    { en: 'Senait: At home, we have only a dog and a cat.', am: 'ሰናይት፡ እቤታችን ውሻና ድመት ብቻ አለን።' },
                    { en: 'Common "Wh" Question Words: What (ምን), Where (የት), Who (ማን), When (መቼ), Why (ለምን), How (እንዴት), Which (የቱ)', am: 'ዋና ዋና የ"Wh" ጥያቄ ቃላት (መረጃ ለመጠየቅ ያገለግላሉ)' }
                  ]
                }
              ]
            },
            {
              heading: '2. Section Three: Reading — "The Running Race" (ገጽ 107–109)',
              blocks: [
                {
                  type: 'story',
                  title: 'The Running Race (የሩጫ ውድድር — ገጽ 108)',
                  text: 'English Text: "Once upon a time a rabbit and tortoise held a running race. The referee was a fox. The running began. The rabbit started running far ahead of the tortoise. But the tortoise was far behind her. However, thinking that it cannot reach her, the rabbit wanted to take rest for some time. She gets very much relaxed. Unfortunately, the rabbit soon fell in deep sleep. The tortoise arrived. It then left the rabbit behind and ran fast and arrived at the finishing line. Later, the rabbit woke up. But she could not see the tortoise around. Finally, it saw the tortoise receiving the trophy from the fox. The rabbit became angry but could not do anything."\n\nየአማርኛ ትርጉም፦ ከዕለታት አንድ ቀን ጥንቸልና ኤሊ የሩጫ ውድድር አደረጉ። ዳኛው ቀበሮ ነበር። ሩጫው ተጀመረ። ጥንቸሏ ከኤሊው በጣም ቀድማ መሮጥ ጀመረች፤ ኤሊው ከኋላዋ በጣም ርቆ ነበር። ሆኖም «ኤሊው ሊደርስብኝ አይችልም» ብላ በማሰብ ጥንቸሏ ለትንሽ ጊዜ ማረፍ ፈለገች። በጣም ተዝናናች፤ በሚያሳዝን ሁኔታ ወዲያውኑ በጥልቅ እንቅልፍ ተኛች። ኤሊው ደረሰ፤ ጥንቸሏን ጥሎ በፍጥነት በመሮጥ የመጨረሻው መስመር ላይ ደረሰ። በኋላ ጥንቸሏ ስትነቃ ኤሊውን አላየችውም። በመጨረሻም ኤሊው ከቀበሮው ዋንጫውን ሲቀበል አየች። ጥንቸሏ ተናደደች ግን ምንም ማድረግ አልቻለችም።'
                },
                {
                  type: 'list',
                  title: 'Comprehension Answers (የገጽ 107 Activity 2 መልሶች)',
                  ordered: true,
                  items: [
                    'Which animal can run faster? → The rabbit (ጥንቸል) can run faster.',
                    'Why did the rabbit sleep? → Because she thought the tortoise could not reach her, so she rested, relaxed, and fell into a deep sleep.',
                    'Who won the race? → The tortoise (ኤሊው) won the race and received the trophy from the fox.',
                    'What happened to the rabbit? → She lost the race and became angry, but could not do anything.',
                    'What do you learn from this story? → Slow and steady wins the race; never be lazy, boastful, or underestimate others (በትዕግሥትና ያለማቋረጥ መሥራት ያሸንፋል፤ ሌላውን መናቅና መዘናጋት ጉዳት አለው)።'
                  ]
                }
              ]
            },
            {
              heading: '3. Section Four: Vocabulary — Gap-Fill & Word Unscrambling (ገጽ 109–110)',
              blocks: [
                {
                  type: 'list',
                  title: 'Activity 3: Completed Vocabulary Sentences (ገጽ 110)',
                  ordered: true,
                  items: [
                    'The running race was so delightful. (የሩጫ ውድድሩ በጣም አስደሳች ነበር።)',
                    'The woman can reach the top of the mountain. (ሴትዮዋ የተራራው ጫፍ ላይ መድረስ ትችላለች።)',
                    'By going out for one hour, we have relaxed ourselves. (ለአንድ ሰዓት ወጥተን ራሳችንን አዝናንተናል።)',
                    'Today, my mother woke up early in the morning to prepare breakfast. (ዛሬ እናቴ ቁርስ ለማዘጋጀት በጠዋት ተነሳች።)',
                    'After a twenty-minute walk, we arrived at our school. (ከ20 ደቂቃ የእግር ጉዞ በኋላ ትምህርት ቤታችን ደረስን።)',
                    'Tullu has received many trophies for winning the ten-thousand-meter running race. (ቱሉ የ10,000 ሜትር ሩጫ በማሸነፍ ብዙ ዋንጫዎችን ተቀብሏል።)',
                    'When I knocked at the door, my sister could not open the door for me. She was in deep sleep. (በጥልቅ እንቅልፍ ውስጥ ነበረች።)'
                  ]
                },
                {
                  type: 'table',
                  title: 'Activity 4: Reordering Letters — Word Unscrambling (ገጽ 110 — ሁሉም 10 ቃላት)',
                  headers: ['#', 'Scrambled Letters (የተበታተኑ ፊደላት)', 'Correct Word (ትክክለኛው ቃል)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1', 'enucl', 'uncle', 'አጎት'],
                    ['2', 'udsetr', 'duster', 'ዳስተር (የሰሌዳ ማጥፊያ)'],
                    ['3', 'robad', 'board', 'ሰሌዳ'],
                    ['4', 'ytdri', 'dirty', 'ቆሻሻ'],
                    ['5', 'ereng', 'green', 'አረንጓዴ'],
                    ['6', 'edks', 'desk', 'ዴስክ / ጠረጴዛ'],
                    ['7', 'eabtl', 'table', 'ጠረጴዛ'],
                    ['8', 'owinwd', 'window', 'መስኮት'],
                    ['9', 'npe', 'pen', 'እስክሪብቶ'],
                    ['10', 'okbo', 'book', 'መጽሐፍ']
                  ]
                }
              ]
            },
            {
              heading: '4. Section Five & Six: Grammar (Sentence Word Order) & Writing (ገጽ 111)',
              blocks: [
                {
                  type: 'table',
                  title: 'Section Five Activity 1: Reordering Words into Correct Sentences (ገጽ 111 — ሁሉም 7 ዓረፍተ ነገሮች)',
                  headers: ['Jumbled Words (የተበታተኑ ቃላት)', 'Correct Sentence (ትክክለኛው ዓረፍተ ነገር)', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. coming / teacher / our / English / is', 'Our English teacher is coming.', 'የእንግሊዝኛ መምህራችን እየመጣ ነው።'],
                    ['2. is / riding / a / bicycle / Merima', 'Merima is riding a bicycle.', 'መሪማ ብስክሌት እየነዳች ነው።'],
                    ['3. Dawit / guitar / playing / the / is', 'Dawit is playing the guitar.', 'ዳዊት ጊታር እየተጫወተ ነው።'],
                    ['4. students / homework / the / doing / their / are', 'The students are doing their homework.', 'ተማሪዎቹ የቤት ሥራቸውን እየሠሩ ነው።'],
                    ['5. going / to / the / school / girls / and / boys / are', 'The boys and girls are going to school.', 'ወንዶቹና ሴቶቹ ወደ ትምህርት ቤት እየሄዱ ነው።'],
                    ['6. your / keep / clean / always / environment', 'Always keep your environment clean.', 'ሁልጊዜ አካባቢህን ንጹሕ አድርግ።'],
                    ['7. like / clean / tourists / areas', 'Tourists like clean areas.', 'ቱሪስቶች ንጹሕ ቦታዎችን ይወዳሉ።']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Section Six Writing: How We Keep Our Environment Clean (ገጽ 111)',
                  items: [
                    { en: '1. I pick up dirt around my home and school.', am: 'በቤቴና በትምህርት ቤቴ ዙሪያ ያለውን ቆሻሻ አነሳለሁ።' },
                    { en: '2. I use a dirt bin (basket) for throwing rubbish.', am: 'ቆሻሻ ለመጣል የቆሻሻ መጣያ ቅርጫት እጠቀማለሁ።' },
                    { en: '3. I plant trees to make the air clean.', am: 'አየሩን ንጹሕ ለማድረግ ዛፎችን እተክላለሁ።' },
                    { en: '4. I plant flowers to keep our surrounding attractive.', am: 'አካባቢያችንን ማራኪ ለማድረግ አበቦችን እተክላለሁ።' },
                    { en: '5. I grow grass in our compound.', am: 'በግቢያችን ውስጥ ሣር አበቅላለሁ።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 2 (Page 107–108): Who was the referee of "The Running Race", why did the rabbit lose, and who received the trophy?',
              answer: 'Referee: The fox. Why the rabbit lost: She rested, relaxed, and fell into a deep sleep thinking the tortoise could not reach her. Trophy winner: The tortoise.'
            },
            {
              question: '2. Vocabulary Activity 4 (Page 110): Unscramble: (a) udsetr, (b) ytdri, (c) owinwd, (d) ereng, (e) okbo.',
              answer: '(a) duster  (b) dirty  (c) window  (d) green  (e) book'
            },
            {
              question: '3. Grammar Activity 1 (Page 111): Reorder: (a) like/clean/tourists/areas/  (b) your/keep/clean/always/environment/  (c) is/riding/a/bicycle/Merima/',
              answer: '(a) Tourists like clean areas.  (b) Always keep your environment clean.  (c) Merima is riding a bicycle.'
            },
            {
              question: '4. Writing Activity 1 (Page 111): Write three sentences on how you clean your environment.',
              answer: '1. I pick up dirt and put it in a dirt bin. 2. I plant trees and flowers. 3. I grow grass in my compound.'
            }
          ]
        },
        part3: {
                     title: 'Unit 8 Practice Exam — CLEAN SURROUNDING (33 Questions)',
          instructions: 'Read each question carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u8-p1',
              title: 'Reading Passage: The Running Race (ምንባብ — ለጥያቄ 1–4)',
              text: 'Once upon a time a rabbit and a tortoise held a running race. The referee was a fox. The rabbit ran far ahead of the tortoise. Thinking the tortoise could not reach her, she rested and fell into a deep sleep. The tortoise arrived, left the rabbit behind, and reached the finishing line first. When the rabbit woke up, she saw the tortoise receiving the trophy from the fox.',
              amTranslation: 'አንድ ጊዜ ጥንቸልና ኤሊ የሩጫ ውድድር አደረጉ። ዳኛው ቀበሮ ነበር። ጥንቸሏ ቀድማ «አይደርስብኝም» ብላ አረፈችና በጥልቅ እንቅልፍ ተኛች። ኤሊው ጥሏት ሮጠና ቀድሞ ገባ። ጥንቸሏ ስትነቃ ኤሊው ከቀበሮው ዋንጫውን ሲቀበል አየች።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u8-tf1',
              statement: '1. In "The Running Race", the referee was a lion.',
              amTranslation: 'በ«The Running Race» ታሪክ ውስጥ ዳኛው አንበሳ ነበር።',
              answer: false,
              explanation: 'በገጽ 108 ታሪክ መሠረት ዳኛው ቀበሮ (a fox) ነበር እንጂ አንበሳ አይደለም። ሀሰት (False)።'
            },
            {
              id: 'eng-u8-tf2',
              statement: '2. The tortoise won the running race and received the trophy.',
              amTranslation: 'ኤሊው የሩጫ ውድድሩን አሸንፎ ዋንጫውን ተቀበለ።',
              answer: true,
              explanation: 'ጥንቸሏ ስለተኛች ኤሊው መጨረሻ መስመር ቀድሞ ደርሶ ከቀበሮው ዋንጫውን ተቀበለ (ገጽ 108)። እውነት (True)።'
            },
            {
              id: 'eng-u8-tf3',
              statement: '3. Common cold can be caused by an unclean environment.',
              amTranslation: 'ጉንፋን (common cold) በንጹሕ ባልሆነ አካባቢ ምክንያት ሊከሰት ይችላል።',
              answer: true,
              explanation: 'በገጽ 104 Activity 2.2 ላይ «Common cold is caused by unclean environment» — እውነት (True) ነው።'
            },
            {
              id: 'eng-u8-tf4',
              statement: '4. Dirty places are attractive to tourists.',
              amTranslation: 'ቆሻሻ ቦታዎች ለቱሪስቶች ማራኪ ናቸው።',
              answer: false,
              explanation: 'ቆሻሻ ቦታዎች ማራኪ አይደሉም፤ ቱሪስቶች ንጹሕ ቦታዎችን (clean areas) ይወዳሉ (ገጽ 104 & 111)። ሀሰት (False)።'
            },
            {
              id: 'eng-u8-tf5',
              statement: '5. Unscrambling the letters "owinwd" gives the word "window".',
              amTranslation: '«owinwd» የሚሉትን ፊደላት ስናስተካክል «window» (መስኮት) የሚለውን ቃል እናገኛለን።',
              answer: true,
              explanation: 'o-w-i-n-w-d ሲስተካከል «window» ይሆናል (ገጽ 110 Activity 4.8)። እውነት (True)።'
            },
            {
              id: 'eng-u8-tf6',
              statement: '6. Unscrambling the letters "robad" gives the word "board".',
              amTranslation: '«robad» የሚሉትን ፊደላት ስናስተካክል «board» (ሰሌዳ) የሚለውን ቃል እናገኛለን።',
              answer: true,
              explanation: 'robad → board (ሰሌዳ) (ገጽ 110)። እውነት (True)። (ለልጅ፡ ፊደላቱን አስተካክለን ቃል እናገኛለን።)'
            },
            {
              id: 'eng-u8-tf7',
              statement: '7. "Tourists like clean areas" is a correct English sentence.',
              amTranslation: '«Tourists like clean areas» ትክክለኛ የእንግሊዝኛ ዓረፍተ ነገር ነው።',
              answer: true,
              explanation: 'Subject (Tourists) + Verb (like) + Object (clean areas) — ገጽ 111 Activity 1.7። እውነት (True)። (ለልጅ፡ ቱሪስቶች ንጹሕ ቦታ ይወዳሉ።)'
            }
          ],
          matching: {
            instruction: 'Match each scrambled word in Column A with the correct English word in Column B (Page 110).',
            amTranslation: 'በአምድ «A» ያሉትን የተበታተኑ ፊደላት በአምድ «B» ካለው ትክክለኛ ቃል ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u8-m1', text: '6. udsetr', correctMatch: 'D' },
              { id: 'eng-u8-m2', text: '7. ytdri', correctMatch: 'A' },
              { id: 'eng-u8-m3', text: '8. ereng', correctMatch: 'E' },
              { id: 'eng-u8-m4', text: '9. eabtl', correctMatch: 'B' },
              { id: 'eng-u8-m5', text: '10. enucl', correctMatch: 'C' },
              { id: 'eng-u8-m6', text: '11. tac', correctMatch: 'F' },
              { id: 'eng-u8-m7', text: '12. god', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'dirty' },
              { letter: 'B', text: 'table' },
              { letter: 'C', text: 'uncle' },
              { letter: 'D', text: 'duster' },
              { letter: 'E', text: 'green' },
              { letter: 'F', text: 'cat' },
              { letter: 'G', text: 'dog' }
            ],
            explanation: '6→D (duster)፣ 7→A (dirty)፣ 8→E (green)፣ 9→B (table)፣ 10→C (uncle)፣ 11→F (cat)፣ 12→G (dog) (ገጽ 110)።'
          },
          multipleChoice: [
            {
              id: 'eng-u8-mc1',
              question: '11. Why did the rabbit lose the running race?',
              amTranslation: 'ጥንቸሏ በሩጫ ውድድሩ ለምን ተሸነፈች?',
              options: [
                { letter: 'A', text: 'She broke her leg' },
                { letter: 'B', text: 'She rested and fell into a deep sleep' },
                { letter: 'C', text: 'The fox stopped her' },
                { letter: 'D', text: 'She ran slowly' }
              ],
              answer: 'B',
              explanation: 'ጥንቸሏ «ኤሊው አይደርስብኝም» ብላ ስታርፍ በጥልቅ እንቅልፍ ስለተኛች ተሸነፈች (ገጽ 108)።'
            },
            {
              id: 'eng-u8-mc2',
              question: '12. Which sentence has the <u>correct</u> word order?',
              amTranslation: '<u>ትክክለኛ</u> የቃላት ቅደም ተከተል ያለው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'Coming teacher our English is.' },
                { letter: 'B', text: 'Our English teacher is coming.' },
                { letter: 'C', text: 'Is coming our teacher English.' },
                { letter: 'D', text: 'English our is teacher coming.' }
              ],
              answer: 'B',
              explanation: 'በገጽ 111 Activity 1.1 መሠረት Subject + Verb ቅደም ተከተል፡ «Our English teacher is coming.» ነው።'
            },
            {
              id: 'eng-u8-mc3',
              question: '13. Which sentence is correctly reordered from "students / homework / the / doing / their / are"?',
              amTranslation: 'ከተበታተኑት ቃላት በትክክል የተደራጀው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'The students are doing their homework.' },
                { letter: 'B', text: 'Doing their homework are the students.' },
                { letter: 'C', text: 'The homework are doing their students.' },
                { letter: 'D', text: 'Are the students doing homework their.' }
              ],
              answer: 'A',
              explanation: '«The students» (ባለቤት) + «are doing» (ግስ) + «their homework» (ተሳቢ) — ገጽ 111 Activity 1.4።'
            },
            {
              id: 'eng-u8-mc4',
              question: '14. Tullu has ______ many trophies for winning the 10,000-meter race.',
              amTranslation: 'ቱሉ የ10,000 ሜትር ሩጫ በማሸነፍ ብዙ ዋንጫዎችን ______።',
              options: [
                { letter: 'A', text: 'woke up' },
                { letter: 'B', text: 'received' },
                { letter: 'C', text: 'deep' },
                { letter: 'D', text: 'relaxed' }
              ],
              answer: 'B',
              explanation: 'በገጽ 110 Activity 3.6 ላይ «Tullu has received many trophies...» ይላል።'
            },
            {
              id: 'eng-u8-mc5',
              question: '15. After a twenty-minute walk, we ______ at our school.',
              amTranslation: 'ከ20 ደቂቃ የእግር ጉዞ በኋላ ትምህርት ቤታችን ______።',
              options: [
                { letter: 'A', text: 'arrived' },
                { letter: 'B', text: 'race' },
                { letter: 'C', text: 'trophy' },
                { letter: 'D', text: 'referee' }
              ],
              answer: 'A',
              explanation: 'በገጽ 110 Activity 3.5 ላይ «we arrived at our school» (ደረስን) ይላል።'
            },
            {
              id: 'eng-u8-mc6',
              question: '16. ______ animals are there in your area? (Choose the right "Wh" word)',
              amTranslation: 'በአካባቢህ ______ ዓይነት እንስሳት አሉ? (ትክክለኛውን "Wh" ቃል ምረጥ)',
              options: [
                { letter: 'A', text: 'Who' },
                { letter: 'B', text: 'When' },
                { letter: 'C', text: 'What' },
                { letter: 'D', text: 'Why' }
              ],
              answer: 'C',
              explanation: 'በገጽ 105 ንግግር ላይ ሰናይት «What animals are there in your area?» ብላ ጠይቃለች።'
            },
            {
              id: 'eng-u8-mc7',
              question: '17. How can we keep our environment clean (Page 111)?',
              amTranslation: 'አካባቢያችንን እንዴት ንጹሕ ማድረግ እንችላለን?',
              options: [
                { letter: 'A', text: 'Pick up dirt and use a dirt bin' },
                { letter: 'B', text: 'Plant trees and flowers' },
                { letter: 'C', text: 'Grow grass' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 111 Section Six ላይ ሁሉም ዘዴዎች ተዘርዝረዋል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u8-mc8',
              question: '18. What is the unscrambled word for "robad"?',
              amTranslation: '«robad» የተበታተነው ፊደል ሲስተካከል ምን ቃል ይሆናል?',
              options: [
                { letter: 'A', text: 'bread' },
                { letter: 'B', text: 'board' },
                { letter: 'C', text: 'broad' },
                { letter: 'D', text: 'bird' }
              ],
              answer: 'B',
              explanation: 'በገጽ 110 የክፍል ዕቃዎች ዝርዝር (duster, board, desk, table, window, pen, book) ውስጥ «robad» → «board» (ሰሌዳ) ነው።'
            },
            {
              id: 'eng-u8-mc9',
              question: '19. Unscramble the letters "udsetr".',
              amTranslation: '«udsetr» የሚሉትን ፊደላት አስተካክል።',
              options: [
                { letter: 'A', text: 'duster' },
                { letter: 'B', text: 'desk' },
                { letter: 'C', text: 'board' },
                { letter: 'D', text: 'table' }
              ],
              answer: 'A',
              explanation: 'udsetr → duster (ዳስተር) (ገጽ 110)። (ለልጅ፡ ዳስተር = ሰሌዳ ማጥፊያ።)'
            },
            {
              id: 'eng-u8-mc10',
              question: '20. Which word means a flat surface for writing in class?',
              amTranslation: 'በክፍል ውስጥ ለመጻፍ የሚያገለግል ጠፍጣፋ ዕቃ የቱ ነው?',
              options: [
                { letter: 'A', text: 'board' },
                { letter: 'B', text: 'book' },
                { letter: 'C', text: 'pen' },
                { letter: 'D', text: 'desk' }
              ],
              answer: 'A',
              explanation: 'Board (ሰሌዳ) ለመጻፍ የሚያገለግል ጠፍጣፋ ዕቃ ነው (ገጽ 110)። (ለልጅ፡ board = ሰሌዳ።)'
            },
            {
              id: 'eng-u8-mc11',
              question: '21. Reorder the words: is / riding / a / bicycle / Merima',
              amTranslation: 'ቃላቱን በትክክለኛ ቅደም ተከተል አስቀምጥ፦ is / riding / a / bicycle / Merima',
              options: [
                { letter: 'A', text: 'Merima is riding a bicycle.' },
                { letter: 'B', text: 'Is Merima riding a bicycle.' },
                { letter: 'C', text: 'Riding a bicycle is Merima.' },
                { letter: 'D', text: 'A bicycle is Merima riding.' }
              ],
              answer: 'A',
              explanation: 'Subject (Merima) + Verb (is riding) + Object (a bicycle) — ገጽ 111 Activity 1.2። (ለልጅ፡ Merima is riding a bicycle።)'
            },
            {
              id: 'eng-u8-mc12',
              question: '22. What is the opposite of "dirty"?',
              amTranslation: 'ከ«dirty» (ቆሻሻ) ተቃራኒ የሆነው ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'clean' },
                { letter: 'B', text: 'green' },
                { letter: 'C', text: 'table' },
                { letter: 'D', text: 'uncle' }
              ],
              answer: 'A',
              explanation: 'dirty (ቆሻሻ) ተቃራኒው clean (ንጹሕ) ነው (ገጽ 110)። (ለልጅ፡ dirty ↔ clean።)'
            },
            {
              id: 'eng-u8-mc13',
              question: '23. Which question word asks about a place?',
              amTranslation: 'ስለ ቦታ የሚጠይቀው የጥያቄ ቃል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Who' },
                { letter: 'B', text: 'What' },
                { letter: 'C', text: 'Where' },
                { letter: 'D', text: 'When' }
              ],
              answer: 'C',
              explanation: 'Where (የት) ስለ ቦታ የሚጠይቅ የጥያቄ ቃል ነው (ገጽ 105)። (ለልጅ፡ Where = የት።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u8-sa1',
              prompt: '19. Reorder the words to make a sentence: is / riding / a / bicycle / Merima',
              amTranslation: 'ቃላቱን በትክክለኛ ቅደም ተከተል አስቀምጥ፦ is / riding / a / bicycle / Merima',
              type: 'shortAnswer',
              acceptableAnswers: ['Merima is riding a bicycle.', 'Merima is riding a bicycle'],
              modelAnswer: 'Merima is riding a bicycle.',
              explanation: 'Subject (Merima) + Verb (is riding) + Object (a bicycle) — ገጽ 111 Activity 1.2።'
            },
            {
              id: 'eng-u8-sa2',
              prompt: '20. Reorder the words to make a sentence: like / clean / tourists / areas',
              amTranslation: 'ቃላቱን በትክክለኛ ቅደም ተከተል አስቀምጥ፦ like / clean / tourists / areas',
              type: 'shortAnswer',
              acceptableAnswers: ['Tourists like clean areas.', 'Tourists like clean areas'],
              modelAnswer: 'Tourists like clean areas.',
              explanation: 'Subject (Tourists) + Verb (like) + Object (clean areas) — ገጽ 111 Activity 1.7።'
            },
            {
              id: 'eng-u8-sa3',
              prompt: '21. Unscramble these two classroom words: (a) edks   (b) okbo',
              amTranslation: 'እነዚህን ሁለት የክፍል ዕቃ ቃላት አስተካክል፦ (a) edks   (b) okbo',
              type: 'fillBlank',
              acceptableAnswers: ['desk, book', 'desk and book', 'desk book'],
              modelAnswer: 'desk, book',
              explanation: 'edks → desk (ዴስክ)፤ okbo → book (መጽሐፍ) — ገጽ 110።'
            },
            {
              id: 'eng-u8-sa4',
              prompt: '22. Fill in the blank from Page 110: My sister could not open the door. She was in ______ sleep.',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ እህቴ በሩን ልትከፍት አልቻለችም። በ______ እንቅልፍ ውስጥ ነበረች።',
              type: 'fillBlank',
              acceptableAnswers: ['deep'],
              modelAnswer: 'deep',
              explanation: '«deep sleep» (ጥልቅ እንቅልፍ — ገጽ 110 Activity 3.7)።'
            },
            {
              id: 'eng-u8-sa5',
              prompt: '23. Unscramble the word "eabtl".',
              amTranslation: '«eabtl» የሚሉትን ፊደላት አስተካክል።',
              type: 'fillBlank',
              acceptableAnswers: ['table'],
              modelAnswer: 'table',
              explanation: 'eabtl → table (ጠረጴዛ) (ገጽ 110)። (ለልጅ፡ table = ጠረጴዛ።)'
            },
            {
              id: 'eng-u8-sa6',
              prompt: '24. Write one sentence about keeping the environment clean.',
              amTranslation: 'አካባቢን ንጹሕ ስለመጠበቅ አንድ ዓረፍተ ነገር በእንግሊዝኛ ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['We should keep our surroundings clean.', 'Keep the environment clean.'],
              modelAnswer: 'We should keep our surroundings clean.',
              explanation: 'በገጽ 111 Activity 1.7 መሠረት Tourists like clean areas; አካባቢን ንጹሕ መጠበቅ አለብን (ለልጅ፡ ንጹሕ አካባቢ = clean area)።'
            }
          ]
        }
      },
      {
        id: 'english-u9',
        number: 9,
        title: 'Unit 9: RESPECTING EACH OTHER (እርስ በርስ መከባበር)',
        englishTitle: 'Unit 9: RESPECTING EACH OTHER',
        pageRange: 'ገጽ 112–126',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 112–117) — Types of respect & self-respect',
          'Section Two: Speaking (ገጽ 118–120) — Respecting parents & teachers',
          'Section Three: Reading (ገጽ 120–122) — "Respecting Others"',
          'Section Four: Vocabulary (ገጽ 123) — Dictionary Use & meanings',
          'Section Five: Grammar (ገጽ 124–126) — Simple Future Tense (will / going to / shall)',
          'Section Six: Writing (ገጽ 126) — Self-respect & mutual respect'
        ],
        part1: {
          objectives: [
            'Define respect, self-respect, and mutual respect, and explain the Ethiopian saying "Respect people, so you will be respected!" (መከባበርን፣ ራስን ማክበርንና የኢትዮጵያን ምሳሌያዊ አነጋገር መግለጽ።)',
            'Identify polite words and expressions used to respect teachers, parents, and classmates. (መምህራንን፣ ወላጆችንና ጓደኞችን ለማክበር የሚያገለግሉ ትህትና ቃላትን መለየት።)',
            'Read "Respecting Others" (5 paragraphs) and identify key ways to show respect: listening, respecting religious/cultural views, and respecting authority figures. («Respecting Others» ምንባብን አንብቦ የመከባበር መንገዶችን መለየት።)',
            'Explain the four benefits of Dictionary Use (spelling, word meaning, alphabetical order, word classes) and understand Synonyms. (የመዝገበ-ቃላት አጠቃቀም 4 ጥቅሞችንና ተመሳሳይ ቃላትን (synonyms) መረዳት።)',
            'Form and use Simple Future Tense (will, shall, is/are going to + base verb) and convert between Simple Present and Simple Future. (Simple Future Tenseን በትክክል መመሥረትና ከSimple Present ጋር መቀያየር።)',
            'Write sentences and a short paragraph about self-respect, mutual respect, and a person you respect. (ስለ ራስን ማክበርና ሌሎችን ማክበር ዓረፍተ ነገርና አንቀጽ መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 112–117) — Classroom Respect Poster, Ethiopian Saying, Types of Respect & Self-Respect',
            'Section Two: Speaking (መናገር — ገጽ 118–120) — Talking about Respecting Parents & Teachers (Polite Words Dialogue)',
            'Section Three: Reading (ማንበብ — ገጽ 120–122) — "Respecting Others" (5 Paragraphs)',
            'Section Four: Vocabulary (ቃላት — ገጽ 123) — Contextual Meanings, Synonyms & Dictionary Use',
            'Section Five: Grammar (ሰዋስው — ገጽ 124–126) — Simple Future Tense (will / shall / is going to / are going to) vs. Simple Present',
            'Section Six: Writing (መጻፍ — ገጽ 126) — Sentences on Self-Respect & Mutual Respect'
          ],
          keyTerms: [
            { term: 'Respect (ክብር / ማክበር)', definition: 'A broad term meaning giving due regard, honour, high esteem, positive feeling, and thoughtful care for others\' opinions and feelings — ለሌሎች ተገቢ ክብር፣ ዋጋና አሳቢነት መስጠት።' },
            { term: 'Self-respect (ራስን ማክበር)', definition: 'Honouring and valuing oneself properly (without loving oneself too much / being selfish) — ራስን በአግባቡ ማክበር።' },
            { term: 'Disgrace (ውርደት / ነውር)', definition: 'Shame or dishonour (Not to respect one\'s parents is a real disgrace) — ነውር/ውርደት።' },
            { term: 'Furthermore (በተጨማሪም)', definition: 'In addition to — ከዚህም በተጨማሪ።' },
            { term: 'Fellow (ባልደረባ / ወገን)', definition: 'Belongs to the same group — የአንድ ወገን/ቡድን አባል (fellow human beings)።' },
            { term: 'Express (መግለጽ)', definition: 'Speak out freely — ሐሳብን በነፃነት መናገር/መግለጽ።' },
            { term: 'Mature (የበሰለ / ልባዊ)', definition: 'Deep, sincere — የበሰለና እውነተኛ (respecting others\' religion is mature respect)።' },
            { term: 'Authority (ሥልጣን / ኃላፊነት)', definition: 'Important position of leadership (boss, police officer, religious leader, teacher) — የኃላፊነት/የአመራር ቦታ።' },
            { term: 'Synonym (ተመሳሳይ ቃል)', definition: 'A word that has nearly the same meaning as another word (e.g., fast = quick, speedy, rapid) — ከሌላ ቃል ጋር ተመሳሳይ ፍቺ ያለው ቃል።' },
            { term: 'Simple Future Tense (የወደፊት ቀላል ጊዜ)', definition: 'Shows an action that will happen in the future: Subject + will / shall / is going to / are going to + base verb — ወደፊት የሚፈጸም ድርጊትን የሚያሳይ የግስ ጊዜ።' }
          ],
          examHighlights: [
            'Ethiopian Saying (ገጽ 115): "Respect people, so you will be respected!" (ሰዎችን አክብር፣ አንተም ትከበራለህ!)',
            'Listening Facts on Respect (ገጽ 115–117): Respect is a BROAD term, a good manner, a sign of ethical behavior, a positive feeling, and high esteem/regard. Types of respect (p. 117): Senior citizens, women/wives, national flag, country & sovereignty, marriage/fidelity. Both self-respect AND respecting others are equally important; loving ourselves TOO MUCH is False (bad/selfish)!',
            'Polite Expressions (ገጽ 119–120): "could you please", "Kindly sir", "Thank you", "It is very nice of you", "My pleasure Sir", "May I also...?", "humble".',
            'Reading Passage "Respecting Others" Paragraph Locations (ገጽ 120–121): Para 1 = List of people to be respected (parents, relatives, teachers, friends, fellow workers, authority figures) | Para 2 = Listening to people is one of the best ways of showing respect (even when we disagree!) | Para 3 = Respecting religious, political & cultural views = mature respect | Para 4 = Respect for people in authority (boss, police officer, religious leader, teacher) | Para 5 = Conclusion (vital for human survival).',
            'Dictionary Use 4 Benefits (ገጽ 123 — ለፈተና ወሳኝ!): (1) Spelling, (2) Word meaning, (3) Alphabetical order, (4) Word classes.',
            'Simple Future Tense Formula (ገጽ 124–126): Subject + will + BASE VERB (no -s, no -ed, no -ing! e.g., "My father will plough the land", "Sara will cook breakfast", "Paul will play the piano"). Also: is going to (singular), are going to (plural), shall (I/We).'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Listening (Respect & Self-Respect) & Polite Dialogue (ገጽ 112–120)',
              blocks: [
                {
                  type: 'callout',
                  variant: 'info',
                  title: 'Ethiopian Saying & Classroom Respect (ገጽ 112–115)',
                  text: '"Respect people, so you will be respected!" (ሰዎችን አክብር፣ አንተም ትከበራለህ!) — Respect means feeling and showing other people that we care about them, and being thoughtful of their opinions, thoughts, and feelings.'
                },
                {
                  type: 'list',
                  title: 'Activity 6 Completed Sentences (ገጽ 116)',
                  ordered: true,
                  items: [
                    'All my classmates have a high regard for their teacher. (ሁሉም የክፍል ጓደኞቼ ለመምህራቸው ከፍተኛ አክብሮት አላቸው።)',
                    'Treat others like yourself if you want to be treated well. (በጥሩ መያዝ ከፈለግህ ሌሎችን እንደ ራስህ አድርገህ ያዝ።)',
                    'Not to respect one\'s parents is a real disgrace. (ወላጆችን አለማክበር እውነተኛ ነውር/ውርደት ነው።)',
                    'It is a sign of self-respect to honour oneself. (ራስን ማክበር የself-respect ምልክት ነው።)',
                    'Both respecting others and self-respect are very important. (ሌሎችን ማክበርም ሆነ ራስን ማክበር ሁለቱም በጣም አስፈላጊ ናቸው።)',
                    'Many words have broad meaning. (ብዙ ቃላት ሰፊ ትርጉም አላቸው።)',
                    'It is good to have a positive attitude to your friend. (ለጓደኛህ አዎንታዊ አመለካከት መያዝ ጥሩ ነው።)'
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Five Types of Respect (ገጽ 117) & Polite Expressions from Bekele\'s Dialogue (ገጽ 119–120)',
                  items: [
                    { en: 'A. Respect for senior citizens / B. Respect for women & wives', am: 'ለአረጋውያን (ታላላቆች) ክብር መስጠት / ለሴቶችና ለሚስቶች ክብር መስጠት' },
                    { en: 'C. Respect for the national flag / D. Respect for a country and its sovereignty / E. Respect for marriage or fidelity', am: 'ለብሔራዊ ሰንደቅ ዓላማ / ለሀገርና ሉዓላዊነቷ / ለጋብቻና ታማኝነት ክብር መስጠት' },
                    { en: 'Polite Words (Page 119): "could you please", "Kindly sir", "Thank you", "It is very nice of you", "My pleasure Sir", "May I also...?"', am: 'የትህትናና የአክብሮት ቃላት (በበቀለና በመምህሩ ንግግር ውስጥ የወጡ)' }
                  ]
                }
              ]
            },
            {
              heading: '2. Section Three & Four: Reading "Respecting Others", Vocabulary & Dictionary Use (ገጽ 120–123)',
              blocks: [
                {
                  type: 'story',
                  title: 'Reading Passage: Respecting Others — 5 Paragraphs Summary (ገጽ 121)',
                  text: '• Paragraph 1 (List of people to be respected): Everyone must respect fellow human beings. Appropriate respect must be shown to parents, relatives, teachers, friends, fellow workers, and authority figures.\n• Paragraph 2 (Listening to people is good): One of the best ways of showing respect to others is listening. We must allow a person to express their views even if we disagree with them.\n• Paragraph 3 (Religious & cultural views): Religious, political, and cultural beliefs of others should be given great consideration. Respecting other people\'s religions is a sign of mature respect.\n• Paragraph 4 (People in authority): Everyone must respect those in authority: boss (አለቃ), police officer (ፖሊስ), religious leader (የሃይማኖት መሪ), and teacher (መምህር).\n• Paragraph 5 (Conclusion): Respect is a major aspect of human socialization, a precious value that must be preserved, and vital for human survival.\n\nየአማርኛ ማጠቃለያ፦ (1) ሁሉንም ሰው በተለይም ወላጆችን፣ ዘመዶችን፣ መምህራንን፣ ጓደኞችን፣ የሥራ ባልደረቦችንና ባለሥልጣናትን ማክበር አለብን። (2) ሐሳባቸውን ባንስማማበትም እንኳ ሌሎችን ማዳመጥ ታላቅ የአክብሮት መግለጫ ነው። (3) የሌሎችን ሃይማኖትና ባህል ማክበር የበሰለ (mature) አክብሮት ምልክት ነው። (4) በኃላፊነት ላይ ያሉትን (አለቃ፣ ፖሊስ፣ የሃይማኖት መሪ፣ መምህር) ማክበር ይገባል። (5) መከባበር ለሰው ልጅ ሰላማዊ ህልውና ወሳኝ እሴት ነው።'
                },
                {
                  type: 'table',
                  title: 'Section Four Vocabulary: Contextual Meanings (ገጽ 123)',
                  headers: ['Word', 'Meaning', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. respect', 'g. give due regard, honour', 'ተገቢ ክብር መስጠት'],
                    ['2. furthermore', 'f. in addition to', 'በተጨማሪም'],
                    ['3. fellow', 'd. belongs to the same group', 'ባልደረባ / የአንድ ወገን'],
                    ['4. express', 'c. speak out freely', 'በነፃነት መግለጽ'],
                    ['5. mature', 'b. deep, sincere', 'የበሰለ / ልባዊ'],
                    ['6. authority', 'e. important position', 'ሥልጣን / የኃላፊነት ቦታ'],
                    ['7. major', 'a. main / important', 'ዋና / አስፈላጊ']
                  ]
                },
                {
                  type: 'definition',
                  term: 'Dictionary Use & Synonyms (የመዝገበ-ቃላት አጠቃቀምና ተመሳሳይ ቃላት — ገጽ 123)',
                  text: 'Using a dictionary helps you master FOUR important language skills: (1) Spelling (የቃላት አጻጻፍ), (2) Word meaning (የቃላት ትርጉም), (3) Alphabetical order (የፊደል ቅደም ተከተል), and (4) Word classes (የቃላት ክፍሎች — noun, verb, adjective). A Synonym is a word with nearly the same meaning as another word: e.g., fast = quick, speedy, rapid; respect = honour, regard, esteem.'
                }
              ]
            },
            {
              heading: '3. Section Five & Six: Grammar — Simple Future Tense & Writing (ገጽ 124–126)',
              blocks: [
                {
                  type: 'formula',
                  title: 'Simple Future Tense Formula (የወደፊት ቀላል ጊዜ ቀመር — ገጽ 124–125)',
                  formula: 'Subject + will / shall / (am/is/are going to) + Base Verb (V1)'
                },
                {
                  type: 'table',
                  title: 'Grammar Worksheet (Page 124): Simple Future vs. Simple Present (ሁሉም 10 ዓረፍተ ነገሮች)',
                  headers: ['#', 'Simple Future Tense (Act. 1 — will + V1)', 'Simple Present Tense (Act. 2 — V / V+s)'],
                  rows: [
                    ['1', 'My father will plough the land.', 'My father ploughs the land.'],
                    ['2', 'He will mow the grass.', 'He mows the grass.'],
                    ['3', 'I will watch television in the evening.', 'I watch television in the evening.'],
                    ['4', 'I will pack my bags.', 'I pack my bags.'],
                    ['5', 'Grandma will bake the best cookies.', 'Grandma bakes the best cookies.'],
                    ['6', 'He will paint the house.', 'He paints the house.'],
                    ['7', 'Emma will hike up the mountain.', 'Emma hikes up the mountain.'],
                    ['8', 'I will wave to my sister.', 'I wave to my sister.'],
                    ['9', 'Sara will cook breakfast every morning.', 'Sara cooks breakfast every morning.'],
                    ['10', 'Paul will play the piano at the concert.', 'Paul plays the piano at the concert.']
                  ]
                },
                {
                  type: 'list',
                  title: 'Future Forms & Page 126 Activity 4 Sample Sentences',
                  ordered: true,
                  items: [
                    'Singular subjects use "will" or "is going to": Urgessa is going to buy stamps. / The woman will sell biscuits.',
                    'Plural subjects use "will", "are going to", "are to", or (with I/We) "shall": We shall keep coins. / The boys are going to collect stamps.',
                    'Page 126 Sentences: Meseret will visit the beauty salon. | All students will attend class. | My father will turn 55. | Derartu will take part in the Olympics. | Mohammed will go to the Mosque.'
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Listening Activity 7 (Page 117): True or False — (1) If you do not respect yourself, others will not respect you. (2) Showing respect is a symbol of ethical behaviour. (3) Respect for oneself is more important than respecting others. (4) Loving ourselves too much is good. (5) All people should be naturally respected as human beings.',
              answer: '(1) True  (2) True  (3) False (Both respecting others and self-respect are equally important)  (4) False (Loving ourselves too much is selfish/not good)  (5) True'
            },
            {
              question: '2. Reading Activity 2 (Page 120): Match each topic with its paragraph number in "Respecting Others": (a) List of people to be respected, (b) Listening to people is good, (c) Religious/political views, (d) Respect for people in authority, (e) Conclusion.',
              answer: '(a) Paragraph 1  (b) Paragraph 2  (c) Paragraph 3  (d) Paragraph 4  (e) Paragraph 5'
            },
            {
              question: '3. Reading Activity 3 (Page 122): True or False — (1) We should not listen to ideas of people we do not like. (2) Everyone must respect those who are in authority. (3) We must respect our friends. (4) Students must respect their teachers. (5) We have to respect other people\'s religion. (6) Respect is a good thing. (7) Respecting others creates good communication.',
              answer: '(1) False (We must listen even if we disagree!)  (2) True  (3) True  (4) True  (5) True  (6) True  (7) True'
            },
            {
              question: '4. Grammar Activity 1 & 2 (Page 124–125): Change "Grandma (bake) the best cookies" and "Paul (play) the piano" into (a) Simple Future and (b) Simple Present.',
              answer: '(a) Future: Grandma will bake the best cookies. / Paul will play the piano.  (b) Present: Grandma bakes the best cookies. / Paul plays the piano.'
            }
          ]
        },
        part3: {
                     title: 'Unit 9 Practice Exam — RESPECTING EACH OTHER (33 Questions)',
          instructions: 'Read each question carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u9-p1',
              title: 'Reading Passage: Respecting Others (ምንባብ — ለጥያቄ 1–4)',
              text: 'Everyone must respect fellow human beings, including parents, relatives, teachers, friends, and authority figures. One of the best ways of showing respect is listening to another person\'s point of view, even if we disagree with them. Respecting other people\'s religions is a sign of mature respect. We must also respect people in authority such as a boss, police officer, religious leader, or teacher.',
              amTranslation: 'ሁሉም ሰው ሌሎች ሰዎችን (ወላጆችን፣ ዘመዶችን፣ መምህራንን፣ ጓደኞችንና ባለሥልጣናትን) ማክበር አለበት። ሐሳባቸውን ባንስማማበትም እንኳ ማዳመጥ ታላቅ የአክብሮት መግለጫ ነው። የሌሎችን ሃይማኖት ማክበር የበሰለ አክብሮት ምልክት ነው። አለቃን፣ ፖሊስን፣ የሃይማኖት መሪንና መምህርን ማክበር ይገባል።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u9-tf1',
              statement: '1. Listening to another person\'s point of view even if we disagree is a great way of showing respect.',
              amTranslation: 'ሐሳባቸውን ባንስማማበትም እንኳ የሌሎችን አመለካከት ማዳመጥ ታላቅ የአክብሮት መግለጫ ነው።',
              answer: true,
              explanation: 'በገጽ 121 አንቀጽ 2 ላይ «we must allow a person to express his views even if we disagree with them» ይላል። እውነት (True)።'
            },
            {
              id: 'eng-u9-tf2',
              statement: '2. We should NOT listen to the ideas of people we do not like.',
              amTranslation: 'የማንወዳቸውን ሰዎች ሐሳብ ማዳመጥ የለብንም።',
              answer: false,
              explanation: 'የማንስማማባቸውንም ሆነ የሌሎችን ሰዎች ሐሳብ በአክብሮት ማዳመጥ አለብን (ገጽ 122 Activity 3.1)። ሀሰት (False)።'
            },
            {
              id: 'eng-u9-tf3',
              statement: '3. Not respecting one\'s parents is a real disgrace.',
              amTranslation: 'ወላጆችን አለማክበር እውነተኛ ነውር/ውርደት (disgrace) ነው።',
              answer: true,
              explanation: 'በገጽ 116 Activity 6.3 ላይ «Not to respect one\'s parents is a real disgrace» ይላል። እውነት (True)።'
            },
            {
              id: 'eng-u9-tf4',
              statement: '4. A synonym is a word that has the opposite meaning of another word.',
              amTranslation: 'ተመሳሳይ ቃል (synonym) ማለት ከሌላ ቃል ጋር ተቃራኒ ፍቺ ያለው ቃል ነው።',
              answer: false,
              explanation: 'Synonym ማለት ተመሳሳይ ፍቺ ያለው ቃል (nearly the same meaning — ገጽ 123) እንጂ ተቃራኒ አይደለም። ሀሰት (False)።'
            },
            {
              id: 'eng-u9-tf5',
              statement: '5. "He will paints the house" is a correct Simple Future Tense sentence.',
              amTranslation: '«He will paints the house» ትክክለኛ የSimple Future Tense ዓረፍተ ነገር ነው።',
              answer: false,
              explanation: 'ከ«will» በኋላ ሁልጊዜ ዋናው ግስ (base verb — ያለ -s) ይገባል፤ ትክክለኛው «He will paint the house» ነው (ገጽ 124)። ሀሰት (False)።'
            },
            {
              id: 'eng-u9-tf6',
              statement: '6. Simple Future Tense uses "will + base verb".',
              amTranslation: 'Simple Future Tense «will + ዋና ግስ» ይጠቀማል።',
              answer: true,
              explanation: 'በገጽ 124 መሠረት Simple Future Tense = will + base verb (ለልጅ፡ will + ግስ ማለት ወደፊት የሚሆን ድርጊት ነው)።'
            },
            {
              id: 'eng-u9-tf7',
              statement: '7. Saying "Thank you" is a polite way to show respect.',
              amTranslation: '«አመሰግናለሁ» ማለት አክብሮትን የሚያሳይ ትሕትና ያለው አገላለጽ ነው።',
              answer: true,
              explanation: 'በገጽ 115 መሠረት ለሰዎች አክብሮት ማሳየት መልካም ሥነ-ምግባር ነው፤ «Thank you» ከእነዚህ አንዱ ነው (ለልጅ፡ አመሰግናለሁ = አክብሮት)።'
            }
          ],
          matching: {
            instruction: 'Match each word in Column A with its correct meaning in Column B (Page 123).',
            amTranslation: 'በአምድ «A» ያሉትን ቃላት በአምድ «B» ካሉት ፍቻቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u9-m1', text: '6. respect', correctMatch: 'D' },
              { id: 'eng-u9-m2', text: '7. furthermore', correctMatch: 'A' },
              { id: 'eng-u9-m3', text: '8. express', correctMatch: 'E' },
              { id: 'eng-u9-m4', text: '9. mature', correctMatch: 'B' },
              { id: 'eng-u9-m5', text: '10. major', correctMatch: 'C' },
              { id: 'eng-u9-m6', text: '11. self-respect', correctMatch: 'F' },
              { id: 'eng-u9-m7', text: '12. authority', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'in addition to' },
              { letter: 'B', text: 'deep, sincere' },
              { letter: 'C', text: 'main / important' },
              { letter: 'D', text: 'give due regard, honour' },
              { letter: 'E', text: 'speak out freely' },
              { letter: 'F', text: 'honouring and valuing oneself' },
              { letter: 'G', text: 'important position of leadership' }
            ],
            explanation: '6→D (respect=honour)፣ 7→A (furthermore=in addition to)፣ 8→E (express=speak out freely)፣ 9→B (mature=deep, sincere)፣ 10→C (major=main/important)፣ 11→F (self-respect=valuing oneself)፣ 12→G (authority=leadership) (ገጽ 123)።'
          },
          multipleChoice: [
            {
              id: 'eng-u9-mc1',
              question: '11. Which one of the following is an example of a person in <u>authority</u> (Page 121)?',
              amTranslation: 'ከሚከተሉት ውስጥ በኃላፊነት/ሥልጣን (authority) ላይ ያለ ሰው ምሳሌ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Boss and police officer' },
                { letter: 'B', text: 'Religious leader' },
                { letter: 'C', text: 'Teacher' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 121 አንቀጽ 4 ላይ boss, police officer, religious leader, teacher ሁሉም የባለሥልጣን/ኃላፊ ምሳሌዎች ተብለው ተጠቅሰዋል።'
            },
            {
              id: 'eng-u9-mc2',
              question: '12. Using a dictionary helps you master which of the following skills (Page 123)?',
              amTranslation: 'መዝገበ-ቃላት መጠቀም የትኛውን ክህሎት እንድታዳብር ይረዳሃል?',
              options: [
                { letter: 'A', text: 'Spelling and word meaning' },
                { letter: 'B', text: 'Alphabetical order' },
                { letter: 'C', text: 'Word classes' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 123 «Dictionary Use» ሳጥን ውስጥ አራቱም (Spelling, Word meaning, Alphabetical order, Word classes) ተዘርዝረዋል።'
            },
            {
              id: 'eng-u9-mc3',
              question: '13. Which word is a synonym for "fast" (Page 123)?',
              amTranslation: 'ለ«fast» (ፈጣን) ተመሳሳይ ቃል (synonym) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'quick' },
                { letter: 'B', text: 'speedy' },
                { letter: 'C', text: 'rapid' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 123 ምሳሌ ላይ «synonyms to the word "fast" can be "quick, speedy, rapid"» ይላል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u9-mc4',
              question: '14. Tomorrow, my father ______ the land. (Simple Future Tense)',
              amTranslation: 'ነገ አባቴ መሬቱን ______። (Simple Future Tense)',
              options: [
                { letter: 'A', text: 'ploughs' },
                { letter: 'B', text: 'will plough' },
                { letter: 'C', text: 'will ploughs' },
                { letter: 'D', text: 'are going to plough' }
              ],
              answer: 'B',
              explanation: 'Simple Future Tense = will + base verb → «will plough» (ገጽ 124 Activity 1.1)።'
            },
            {
              id: 'eng-u9-mc5',
              question: '15. The boys ______ collect stamps next week.',
              amTranslation: 'ልጆቹ በሚቀጥለው ሳምንት ቴምብሮችን ______።',
              options: [
                { letter: 'A', text: 'is going to' },
                { letter: 'B', text: 'are going to' },
                { letter: 'C', text: 'am going to' },
                { letter: 'D', text: 'will to' }
              ],
              answer: 'B',
              explanation: '«The boys» ብዙ ቁጥር (plural) ስለሆነ «are going to» ይወስዳል (ገጽ 125 Table 2)።'
            },
            {
              id: 'eng-u9-mc6',
              question: '16. Complete the Ethiopian saying: "Respect people, so you ______!"',
              amTranslation: 'የኢትዮጵያን ምሳሌያዊ አነጋገር ሙላ፦ «ሰዎችን አክብር፣ አንተም ______!»',
              options: [
                { letter: 'A', text: 'will be rich' },
                { letter: 'B', text: 'will be respected' },
                { letter: 'C', text: 'will be strong' },
                { letter: 'D', text: 'None' }
              ],
              answer: 'B',
              explanation: 'በገጽ 115 ላይ «Respect people, so you will be respected!» ይላል።'
            },
            {
              id: 'eng-u9-mc7',
              question: '17. Which phrase from Bekele\'s dialogue shows politeness and respect?',
              amTranslation: 'ከበቀለ ንግግር ውስጥ ትህትናና አክብሮትን የሚያሳየው አገላለጽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Kindly sir' },
                { letter: 'B', text: 'My pleasure Sir' },
                { letter: 'C', text: 'May I also close the door?' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 119 ንግግር ውስጥ ሦስቱም የትህትና አገላለጾች ተጠቅሰዋል።'
            },
            {
              id: 'eng-u9-mc8',
              question: '18. Showing respect is a ______ (Page 115 Activity 4).',
              amTranslation: 'አክብሮት ማሳየት ______ ነው።',
              options: [
                { letter: 'A', text: 'good manner' },
                { letter: 'B', text: 'rudeness' },
                { letter: 'C', text: 'unethical behaviour' },
                { letter: 'D', text: 'disgrace' }
              ],
              answer: 'A',
              explanation: 'በገጽ 115 Activity 4.2 መሠረት «Showing respect is a good manner» (መልካም ሥነ-ምግባር) ነው።'
            },
            {
              id: 'eng-u9-mc9',
              question: '19. Which sentence is in the Simple Future Tense?',
              amTranslation: 'ከሚከተሉት ውስጥ በSimple Future Tense የተጻፈው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'She will visit her grandmother tomorrow.' },
                { letter: 'B', text: 'She visits her grandmother.' },
                { letter: 'C', text: 'She is visiting her grandmother.' },
                { letter: 'D', text: 'She visited her grandmother.' }
              ],
              answer: 'A',
              explanation: 'Simple Future = will + base verb (ገጽ 124)። «will visit» ወደፊት የሚሆን ድርጊት ነው (ለልጅ፡ will = ወደፊት)።'
            },
            {
              id: 'eng-u9-mc10',
              question: '20. What does "high regard" mean?',
              amTranslation: '«high regard» ምን ማለት ነው?',
              options: [
                { letter: 'A', text: 'great respect' },
                { letter: 'B', text: 'a tall building' },
                { letter: 'C', text: 'a loud voice' },
                { letter: 'D', text: 'bad behaviour' }
              ],
              answer: 'A',
              explanation: 'በገጽ 116 መሠረት «high regard» ማለት ከፍተኛ አክብሮት (great respect) ማለት ነው (ለልጅ፡ regard = አክብሮት)።'
            },
            {
              id: 'eng-u9-mc11',
              question: '21. Which action shows respect to a teacher?',
              amTranslation: 'ከሚከተሉት ውስጥ ለመምህር አክብሮት የሚያሳየው ተግባር የቱ ነው?',
              options: [
                { letter: 'A', text: 'Listen carefully and follow instructions.' },
                { letter: 'B', text: 'Talk loudly while the teacher speaks.' },
                { letter: 'C', text: 'Ignore the teacher.' },
                { letter: 'D', text: 'Laugh at the teacher.' }
              ],
              answer: 'A',
              explanation: 'አክብሮት ማሳየት ማለት በትኩረት ማዳመጥና መመሪያውን መከተል ነው (ገጽ 115)። (ለልጅ፡ ማዳመጥ = አክብሮት)።'
            },
            {
              id: 'eng-u9-mc12',
              question: '22. Which sentence shows self-respect?',
              amTranslation: 'ከሚከተሉት ውስጥ ራስን ማክበርን የሚያሳየው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'I take care of myself and my things.' },
                { letter: 'B', text: 'I laugh at my classmates.' },
                { letter: 'C', text: 'I ignore my teacher.' },
                { letter: 'D', text: 'I throw rubbish in the class.' }
              ],
              answer: 'A',
              explanation: 'ራስን ማክበር ማለት ራስንና ዕቃዎችን በአግባቡ መንከባከብ ነው (ገጽ 113)። (ለልጅ፡ self-respect = ራስን ማክበር።)'
            },
            {
              id: 'eng-u9-mc13',
              question: '23. Which tense is used for an action that will happen in the future?',
              amTranslation: 'ወደፊት የሚፈጸም ድርጊትን ለመግለጽ የሚያገለግለው የግስ ጊዜ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Simple Present Tense' },
                { letter: 'B', text: 'Simple Past Tense' },
                { letter: 'C', text: 'Simple Future Tense' },
                { letter: 'D', text: 'Present Continuous Tense' }
              ],
              answer: 'C',
              explanation: 'Simple Future Tense (Subject + will/shall/going to + base verb) ወደፊት የሚፈጸም ድርጊትን ያሳያል (ገጽ 124)። (ለልጅ፡ will = ወደፊት።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u9-sa1',
              prompt: '19. Change to Simple Future Tense: Grandma (bake) the best cookies. → Grandma ______ the best cookies.',
              amTranslation: 'ወደ Simple Future Tense ቀይር፦ Grandma ______ the best cookies.',
              type: 'fillBlank',
              acceptableAnswers: ['will bake', 'is going to bake'],
              modelAnswer: 'will bake',
              explanation: 'በSimple Future Tense «will + base verb» → «will bake» (ገጽ 124 Activity 1.5)።'
            },
            {
              id: 'eng-u9-sa2',
              prompt: '20. Change to Simple Present Tense: Paul will play the piano. → Paul ______ the piano.',
              amTranslation: 'ወደ Simple Present Tense ቀይር፦ Paul ______ the piano.',
              type: 'fillBlank',
              acceptableAnswers: ['plays'],
              modelAnswer: 'plays',
              explanation: '«Paul» ነጠላ (He) ስለሆነ በSimple Present Tense «plays» ይሆናል (ገጽ 124–125)።'
            },
            {
              id: 'eng-u9-sa3',
              prompt: '21. Fill in the blank (Page 116): All my classmates have a high ______ for their teacher. (regard / disgrace)',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ ሁሉም የክፍል ጓደኞቼ ለመምህራቸው ከፍተኛ ______ አላቸው።',
              type: 'fillBlank',
              acceptableAnswers: ['regard'],
              modelAnswer: 'regard',
              explanation: '«high regard» ማለት ከፍተኛ አክብሮት ማለት ነው (ገጽ 116 Activity 6.1)።'
            },
            {
              id: 'eng-u9-sa4',
              prompt: '22. Change to Simple Future Tense: Emma (hike) up the mountain. → Emma ______ up the mountain.',
              amTranslation: 'ወደ Simple Future Tense ቀይር፦ Emma ______ up the mountain.',
              type: 'fillBlank',
              acceptableAnswers: ['will hike', 'is going to hike'],
              modelAnswer: 'will hike',
              explanation: '«will + base verb (hike)» → «will hike» (ገጽ 124 Activity 1.7)።'
            },
            {
              id: 'eng-u9-sa5',
              prompt: '23. Complete with the Simple Future Tense: They ______ (help) their parents tomorrow.',
              amTranslation: 'በSimple Future Tense ሙላ፦ ነገ ወላጆቻቸውን ______ (help)።',
              type: 'fillBlank',
              acceptableAnswers: ['will help'],
              modelAnswer: 'will help',
              explanation: 'Simple Future = will + base verb → will help (ገጽ 124)። (ለልጅ፡ will + help = ይረዳሉ)።'
            },
            {
              id: 'eng-u9-sa6',
              prompt: '24. Write one good manner you show at school.',
              amTranslation: 'በት/ቤት የምታሳየውን አንድ መልካም ሥነ-ምግባር በእንግሊዝኛ ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['say thank you', 'listen to the teacher', 'share with friends', 'be polite'],
              modelAnswer: 'Say thank you and listen to the teacher.',
              explanation: 'በገጽ 115 Activity 4.2 መሠረት አክብሮት ማሳየት መልካም ሥነ-ምግባር ነው (ለልጅ፡ «Thank you» ማለትና ማዳመጥ አክብሮት ነው)።'
            }
          ]
        }
      },
      {
        id: 'english-u10',
        number: 10,
        title: 'Unit 10: POTTERY (የሸክላ ሥራ)',
        englishTitle: 'Unit 10: POTTERY',
        pageRange: 'ገጽ 127–137',
        status: 'ready',
        tocSubtopics: [
          'Section One: Listening (ገጽ 127–128) — Pottery objects & coffee pot',
          'Section Two: Speaking (ገጽ 129–130) — Comparing similarities & differences',
          'Section Three: Reading (ገጽ 131–133) — "Woizero Haregua and her Pottery"',
          'Section Four: Vocabulary (ገጽ 133–134) — Pottery items & functions',
          'Section Five: Grammar (ገጽ 134–135) — Comparison (-er than, more...than, as...as)',
          'Section Six: Writing (ገጽ 136–137) — Comparing classmates & objects'
        ],
        part1: {
          objectives: [
            'Identify common Ethiopian pottery objects (water pot, clay tray, coffee pot, flower pot/vase, clay pot, cooking dish) and their functions. (ዋና ዋና የሸክላ ዕቃዎችንና አገልግሎታቸውን መለየት።)',
            'Compare similarities and differences between clay objects and plastic objects in speaking. (በሸክላ ዕቃዎችና በፕላስቲክ ዕቃዎች መካከል ያለውን ተመሳሳይነትና ልዩነት መናገር።)',
            'Read "Woizero Haregua and her Pottery" and answer comprehension questions about her family, work, and income. («ወይዘሮ ሐረጓ እና የሸክላ ሥራዋ» ምንባብን አንብቦ የመረዳት ጥያቄዎችን መመለስ።)',
            'Match pottery vocabulary with functions and passage words with meanings. (የሸክላ ዕቃዎችን ከጥቅማቸው እንዲሁም የምንባቡን ቃላት ከፍቻቸው ጋር ማዛመድ።)',
            'Use Comparative Adjectives accurately: short adjectives + "-er than", long adjectives with "more ... than", and equal comparison with "as + adjective + as". (ማነጻጸሪያ ቅጽሎችን — -er than, more...than, as...as — በትክክል መጠቀም።)',
            'Write comparative sentences comparing classmates\' age, weight, and height and everyday objects. (የክፍል ጓደኞችን ዕድሜ፣ ክብደትና ቁመት እንዲሁም ዕቃዎችን የሚያነጻጽሩ ዓረፍተ ነገሮችን መጻፍ።)'
          ],
          mainTopics: [
            'Section One: Listening (ማዳመጥ — ገጽ 127–128) — Pottery Objects & The Coffee Pot (Jebena)',
            'Section Two: Speaking (መናገር — ገጽ 129–130) — Comparing Similarities & Differences (Water Pot vs. Clay Kettle / Clay Pot vs. Plastic Bucket)',
            'Section Three: Reading (ማንበብ — ገጽ 131–133) — "Woizero Haregua and her Pottery"',
            'Section Four: Vocabulary (ቃላት — ገጽ 133–134) — Pottery Functions & 10 Passage Vocabulary Meanings',
            'Section Five: Grammar (ሰዋስው — ገጽ 134–135) — Comparison (-er than, more ... than, as ... as)',
            'Section Six: Writing (መጻፍ — ገጽ 136–137) — Comparing Students (Age, Weight, Height) & Objects'
          ],
          keyTerms: [
            { term: 'Pottery (የሸክላ ሥራ / የሸክላ ዕቃዎች)', definition: 'Pots, dishes, and other objects made of baked clay soil by a potter — በሸክላ ሠራተኛ ከሸክላ አፈር ተሠርተው የሚጋገሩ ዕቃዎች።' },
            { term: 'Clay Soil (የሸክላ አፈር)', definition: 'Special sticky soil used by potters to make clay pots — የሸክላ ዕቃዎችን ለመሥራት የሚያገለግል ልዩ አፈር።' },
            { term: 'Rural (ገጠር)', definition: 'Out of the city / countryside — ከከተማ ውጭ (ገጠር)።' },
            { term: 'Income (ገቢ)', definition: 'Money earned from work — ከሥራ የሚገኝ ገንዘብ/ገቢ።' },
            { term: 'Bring up (ማሳደግ)', definition: 'To raise or grow children — ልጆችን ማሳደግ።' },
            { term: 'Surrounding (አካባቢ / ዙሪያ)', definition: 'Near place or area — በአቅራቢያ ያለ ቦታ/አካባቢ።' },
            { term: 'Wedding Ceremony vs. Funeral Ceremony (ሠርግ እና ቀብር)', definition: 'Wedding ceremony = ceremony for marriage (የጋብቻ ሥነ-ሥርዓት); Funeral ceremony = ceremony for the dead (የቀብር ሥነ-ሥርዓት)።' },
            { term: 'Comparative Degree (የንጽጽር ቅጽል)', definition: 'Comparing two things: short adj + -er + than (taller than), long adj = more + adj + than (more intelligent than), equal = as + adj + as (as tall as)።' }
          ],
          examHighlights: [
            'Coffee Pot Listening Facts (ገጽ 128): A coffee pot (Jebena) is made of CLAY SOIL (NOT cement!), made by local potters in Ethiopia (NOT China!), used for preparing/boiling coffee (NOT keeping drinking water!), and has a round base and long neck (does NOT look like a bucket!).',
            'Woizero Haregua Facts (ገጽ 132 — ለፈተና ወሳኝ!): Lives in a rural area near Addis Ababa | Has TWO daughters: Debritu (9 years old, Grade 4 — older) and Misanesh (5 years old, Grade 1 — younger) | Buys clay soil from surrounding farmers | Makes 5 items: coffee pot, flower pot (vase), clay tray, clay dish, water pot | Sells on SATURDAYS at the Saturday Market | Earns about 5,000 Birr per month | Happy & sends both daughters to school.',
            'Pottery Functions (ገጽ 133): coffee pot → preparing coffee | clay tray → eating food | clay dish/pot → cooking food | water pot → putting drinking water in | flower pot (vase) → growing flowers in.',
            'Three Rules of Comparison (ገጽ 134–137 — ለፈተና እጅግ ወሳኝ!): (1) Equal = as + adjective + as ("Taye is as tall as Teklay", "Defersha is as old as Alemu") | (2) Short adjectives = adj + -er + than (taller, shorter, older, younger, lighter, cleverer, stronger, colder; double consonant: fatter, thinner, bigger; -y → -ier: heavier) | (3) Long adjectives (2+ syllables) = more + adj + than (more intelligent than, more expensive than, more helpful than)!'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Section One & Two: Pottery Objects & Comparing Materials (ገጽ 127–130)',
              blocks: [
                {
                  type: 'table',
                  title: 'Six Pottery Objects & Their Functions (ገጽ 127 & 133)',
                  headers: ['Pottery Object (የሸክላ ዕቃ)', 'Function in English (አገልግሎት)', 'የአማርኛ ትርጉምና አገልግሎት'],
                  rows: [
                    ['coffee pot (Jebena)', 'for preparing / boiling coffee', 'ጀበና — ቡና ለማፍላት'],
                    ['water pot (Ensira)', 'for putting / keeping drinking water in', 'እንስራ / ገንቦ — የመጠጥ ውኃ ለማስቀመጥ'],
                    ['clay tray', 'for eating / serving food', 'የሸክላ ትሪ / ሳህን — ምግብ ለመመገብ'],
                    ['clay pot / cooking dish (Dist)', 'for cooking food', 'የሸክላ ድስት — ምግብ ለማብሰል'],
                    ['flower pot (vase)', 'for growing flowers in', 'የአበባ ማስቀመጫ — አበባ ለመትከል']
                  ]
                },
                {
                  type: 'list',
                  title: 'Listening Activity 3: Coffee Pot True/False Answers (ገጽ 128)',
                  ordered: true,
                  items: [
                    'A coffee pot is used to keep water in it. → FALSE (ሀሰት — ጀበና ቡና ለማፍላት እንጂ ውኃ ለማስቀመጥ አይደለም፤ ውኃ የሚቀመጠው በwater pot ነው)',
                    'A coffee pot is made of cement. → FALSE (ሀሰት — ከሸክላ አፈር / clay soil እንጂ ከሲሚንቶ አይሠራም)',
                    'A coffee pot looks like a bucket. → FALSE (ሀሰት — ጀበና ክብ መሠረትና ረጅም አንገት አለው እንጂ ባልዲ አይመስልም)',
                    'A coffee pot is made in China. → FALSE (ሀሰት — በኢትዮጵያ የሸክላ ሠራተኞች (potters) ይሠራል)'
                  ]
                },
                {
                  type: 'callout',
                  variant: 'info',
                  title: 'Speaking Comparison: Clay Pot vs. Plastic Bucket (ገጽ 129)',
                  text: 'Similarities (ተመሳሳይነት): Both are containers used to hold/carry water. Differences (ልዩነት): A clay pot is made of clay soil, keeps water cool, and is heavier and breaks easily; a plastic bucket is made of plastic, is lighter, and does not break easily.'
                }
              ]
            },
            {
              heading: '2. Section Three & Four: Reading "Woizero Haregua and her Pottery" & Vocabulary (ገጽ 131–134)',
              blocks: [
                {
                  type: 'story',
                  title: 'Woizero Haregua and her Pottery (ወይዘሮ ሐረጓ እና የሸክላ ሥራዋ — ገጽ 132)',
                  text: 'English Text: "Woizero Haregua lives in the rural area near Addis Ababa. She has two children called Debritu and Misanesh. Debritu is 9 years old, but Misanesh is only five years old. Woizero Haregua did not have any income before. As she had not any income, she was not able to bring up her children well. Luckily, as time passed, she learned how to make pots from other pot makers. She then started making clay pots to the surrounding people. She buys clay soil from the surrounding farmers. She uses the soil for producing coffee pot, flower pot (vase), clay tray, clay dish, and water pot. She sells them on Saturdays in the nearby small Saturday Market. She gets about 5000 birr a month. Sometimes she gets a lot of money. Haregua always thanks her God for being healthy and alive. She is also happy in her life. Woizero Haregua sends her daughters to school. Her first daughter, Debritu is a Grade four student but Misanesh is a Grade one student. They help each other in doing their home works."\n\nየአማርኛ ትርጉም፦ ወይዘሮ ሐረጓ በአዲስ አበባ አቅራቢያ በሚገኝ የገጠር አካባቢ ትኖራለች። ደብሪቱ እና ሚሳነሽ የተባሉ ሁለት ሴት ልጆች አሏት። ደብሪቱ 9 ዓመቷ (4ኛ ክፍል)፣ ሚሳነሽ ደግሞ 5 ዓመቷ (1ኛ ክፍል) ናት። ቀደም ሲል ምንም ገቢ ስላልነበራት ልጆቿን በደንብ ማሳደግ አትችልም ነበር። በኋላ ከሌሎች የሸክላ ሠራተኞች የሸክላ ሥራ ተማረች። ከአካባቢው ገበሬዎች የሸክላ አፈር ገዝታ ጀበና (coffee pot)፣ የአበባ ማስቀመጫ (flower pot/vase)፣ የሸክላ ትሪ (clay tray)፣ የሸክላ ድስት (clay dish) እና የውኃ እንስራ (water pot) ታመርታለች። ቅዳሜ ቅዳሜ በአቅራቢያው ባለው የቅዳሜ ገበያ ሸጣ በወር ወደ 5,000 ብር ገደማ ታገኛለች። በሕይወቷ ደስተኛ ናት፤ ልጆቿንም ታስተምራለች።'
                },
                {
                  type: 'table',
                  title: 'Section Four Activity 2: Passage Vocabulary Meanings (ገጽ 134)',
                  headers: ['Word', 'Meaning', 'የአማርኛ ትርጉም'],
                  rows: [
                    ['1. rural', 'g. out of city', 'ገጠር (ከከተማ ውጭ)'],
                    ['2. income', 'd. money', 'ገቢ (ገንዘብ)'],
                    ['3. a lot of', 'f. many', 'ብዙ'],
                    ['4. prepare', 'e. make', 'ማዘጋጀት / መሥራት'],
                    ['5. holiday', 'a. free day', 'በዓል / የዕረፍት ቀን'],
                    ['6. wedding ceremony', 'i. ceremony for marriage', 'የሠርግ ሥነ-ሥርዓት'],
                    ['7. funeral ceremony', 'h. ceremony for the dead', 'የቀብር ሥነ-ሥርዓት'],
                    ['8. bring up', 'k. to grow / raise', 'ማሳደግ'],
                    ['9. surrounding', 'b. near place (area)', 'አካባቢ / ዙሪያ'],
                    ['10. taste', 'j. the goodness or badness of something', 'ጣዕም']
                  ]
                }
              ]
            },
            {
              heading: '3. Section Five & Six: Grammar — Comparison (-er than, more...than, as...as) & Writing (ገጽ 134–137)',
              blocks: [
                {
                  type: 'formula',
                  title: 'Three Comparison Formulas (ሦስቱ የንጽጽር ቀመሮች — ገጽ 134–137)',
                  formula: '1) Equal: as + adj + as   |   2) Short Adj: adj + -er + than   |   3) Long Adj: more + adj + than'
                },
                {
                  type: 'table',
                  title: 'Comparative Adjectives Spelling Rules & Examples (ገጽ 135–137)',
                  headers: ['Rule (ሕግ)', 'Base Adjective', 'Comparative Form', 'Example Sentence'],
                  rows: [
                    ['Equal comparison (እኩል)', 'tall, old, young', 'as tall as, as old as, as young as', 'Taye is as tall as Teklay. / Defersha is as old as Alemu.'],
                    ['Short adj (+er)', 'tall, short, light, clever, old, young, strong, cold', 'taller, shorter, lighter, cleverer, older, younger, stronger, colder', 'Tariku is taller than Lendamo. / The weather today is colder than yesterday\'s.'],
                    ['Short adj ending in CVC (double last consonant + er)', 'fat, thin, big', 'fatter, thinner, bigger', 'Halima is fatter than Merima. / Elephant is bigger than buffalo.'],
                    ['Short adj ending in -y (y → ier)', 'heavy', 'heavier', 'Mahlet is heavier than Almaz.'],
                    ['Long adj (more + adj)', 'intelligent, expensive, helpful', 'more intelligent, more expensive, more helpful', 'Zeberga is more intelligent than Hagos. / Honey is more expensive than oil. / Fikirte is more helpful than Tsion.']
                  ]
                },
                {
                  type: 'list',
                  title: 'Activity 2 Completed Answers (Page 135 & Page 137)',
                  ordered: true,
                  items: [
                    'Page 135 (1–9): (1) taller  (2) heavier  (3) lighter  (4) fatter  (5) cleverer  (6) older  (7) is more intelligent  (8) shorter  (9) as old as',
                    'Page 136 Table Comparison: Beshatu (age 9, 13 kg, 1.05 m), Semira (age 8, 12 kg, 1.20 m), Fasika (age 10, 14 kg, 1.40 m), Soressa (age 9, 12 kg, 1.20 m) → Examples: Beshatu is older than Semira. / Beshatu is as old as Soressa. / Fasika is taller than Beshatu. / Fasika is heavier than Semira. / Semira is as tall as Soressa. / Semira is as heavy as Soressa.',
                    'Page 137 Activity 2 (1–7): (1) colder  (2) bigger  (3) expensive (more expensive)  (4) shorter / thinner  (5) stronger  (6) helpful (more helpful)  (7) thinner / shorter'
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Reading Activity 2 & 3 (Page 131–133): (1) Where does Woizero Haregua live? (2) How many children does she have and what are their names? (3) Who is the younger daughter? (4) What does she do for a living and how much does she earn a month?',
              answer: '(1) In a rural area near Addis Ababa. (2) Two daughters: Debritu (9 years old, Grade 4) and Misanesh (5 years old, Grade 1). (3) Misanesh is the younger daughter. (4) She makes and sells pottery items (coffee pot, flower pot, clay tray, clay dish, water pot) on Saturdays and earns about 5,000 Birr a month.'
            },
            {
              question: '2. Grammar Activity 2 (Page 135): Complete — (1) Mahlet is ___ (heavy) than Almaz. (2) Halima is ___ (fat) than Merima. (3) Zeberga ___ (more/intelligent) than Hagos. (4) Defersha is ___ (as...as/old) his friend, Alemu.',
              answer: '(1) heavier  (2) fatter  (3) is more intelligent  (4) as old as'
            },
            {
              question: '3. Writing Activity 1 (Page 136): Using the chart (Beshatu: 9 yrs, 13 kg, 1.05 m; Semira: 8 yrs, 12 kg, 1.20 m; Fasika: 10 yrs, 14 kg, 1.40 m; Soressa: 9 yrs, 12 kg, 1.20 m), write 4 comparison sentences.',
              answer: '1. Fasika is older than Beshatu. 2. Beshatu is as old as Soressa. 3. Fasika is heavier than Semira. 4. Semira is as tall as Soressa.'
            },
            {
              question: '4. Writing Activity 2 (Page 137): Complete — (1) The weather today is ___ than yesterday\'s. (2) Elephant is ___ than buffalo. (3) Honey is more ___ than oil. (4) Fikirte is more ___ than Tsion.',
              answer: '(1) colder  (2) bigger  (3) expensive  (4) helpful'
            }
          ]
        },
        part3: {
                     title: 'Unit 10 Practice Exam — POTTERY (33 Questions)',
          instructions: 'Read each question carefully. Click «ትርጉም» for Amharic help.',
          passages: [
            {
              id: 'eng-u10-p1',
              title: 'Reading Passage: Woizero Haregua and her Pottery (ምንባብ — ለጥያቄ 1–4)',
              text: 'Woizero Haregua lives in a rural area near Addis Ababa with her two daughters, Debritu (9 years old, Grade 4) and Misanesh (5 years old, Grade 1). She buys clay soil from surrounding farmers to produce coffee pots, flower pots (vases), clay trays, clay dishes, and water pots. She sells them at the Saturday Market and earns about 5,000 birr a month. She is happy and sends both daughters to school.',
              amTranslation: 'ወይዘሮ ሐረጓ ከአዲስ አበባ አቅራቢያ በገጠር ከሁለት ሴት ልጆቿ (ደብሪቱ 9 ዓመት 4ኛ ክፍል እና ሚሳነሽ 5 ዓመት 1ኛ ክፍል) ጋር ትኖራለች። ከገበሬዎች የሸክላ አፈር ገዝታ ጀበና፣ የአበባ ማስቀመጫ፣ የሸክላ ትሪ፣ ድስት እና እንስራ ትሠራለች። ቅዳሜ ገበያ ሸጣ በወር 5,000 ብር ታገኛለች።'
            }
          ],
          trueFalse: [
            {
              id: 'eng-u10-tf1',
              statement: '1. Woizero Haregua sells her clay pots on Saturdays at the Saturday Market.',
              amTranslation: 'ወይዘሮ ሐረጓ የሸክላ ዕቃዎቿን ቅዳሜ ቅዳሜ በቅዳሜ ገበያ ትሸጣለች።',
              answer: true,
              explanation: 'በገጽ 132 ምንባብ መሠረት «She sells them on Saturdays in the nearby small Saturday Market» ይላል። እውነት (True)።'
            },
            {
              id: 'eng-u10-tf2',
              statement: '2. Debritu is younger than Misanesh.',
              amTranslation: 'ደብሪቱ ከሚሳነሽ ታንሳለች (ታናሽ ናት)።',
              answer: false,
              explanation: 'ደብሪቱ 9 ዓመቷ (4ኛ ክፍል) ሲሆን ሚሳነሽ 5 ዓመቷ (1ኛ ክፍል) ናት፤ ስለዚህ ደብሪቱ ታላቅ (older) ናት። ሀሰት (False)።'
            },
            {
              id: 'eng-u10-tf3',
              statement: '3. A coffee pot (Jebena) is made of cement.',
              amTranslation: 'የቡና ጀበና ከሲሚንቶ ይሠራል።',
              answer: false,
              explanation: 'ጀበና የሚሠራው ከሸክላ አፈር (clay soil) እንጂ ከሲሚንቶ አይደለም (ገጽ 128 & 132)። ሀሰት (False)።'
            },
            {
              id: 'eng-u10-tf4',
              statement: '4. "Taye is as tall as Teklay" means Taye and Teklay have the same height.',
              amTranslation: '«Taye is as tall as Teklay» ማለት ታዬና ተክላይ እኩል ቁመት አላቸው ማለት ነው።',
              answer: true,
              explanation: '«as + adjective + as» የሁለት ነገሮችን እኩልነት (equal comparison) ያሳያል (ገጽ 134)። እውነት (True)።'
            },
            {
              id: 'eng-u10-tf5',
              statement: '5. "Zeberga is intelligenter than Hagos" is grammatically correct.',
              amTranslation: '«Zeberga is intelligenter than Hagos» ከሰዋስው አንጻር ትክክል ነው።',
              answer: false,
              explanation: '«intelligent» ረጅም ቅጽል ስለሆነ «-er» አይወስድም፤ «more intelligent than» ይሆናል (ገጽ 135)። ሀሰት (False)።'
            },
            {
              id: 'eng-u10-tf6',
              statement: '6. Pottery is made from clay soil.',
              amTranslation: 'የሸክላ ሥራ የሚሠራው ከሸክላ አፈር ነው።',
              answer: true,
              explanation: 'በገጽ 132 መሠረት የሸክላ ዕቃዎች ከሸክላ አፈር (clay soil) ይሠራሉ (ለልጅ፡ ሸክላ = clay)።'
            },
            {
              id: 'eng-u10-tf7',
              statement: '7. "This pot is more beautiful than that one" is a correct comparative sentence.',
              amTranslation: '«This pot is more beautiful than that one» ትክክለኛ የማነጻጸሪያ ዓረፍተ ነገር ነው።',
              answer: true,
              explanation: '«beautiful» ረጅም ቅጽል ስለሆነ «more beautiful than» ይሆናል (ገጽ 135)። (ለልጅ፡ more + ቅጽል = ይበልጥ)።'
            }
          ],
          matching: {
            instruction: 'Match each pottery item in Column A with its correct function in Column B (Page 133).',
            amTranslation: 'በአምድ «A» ያሉትን የሸክላ ዕቃዎች በአምድ «B» ካለው አገልግሎታቸው ጋር አዛምዱ።',
            columnA: [
              { id: 'eng-u10-m1', text: '6. coffee pot (Jebena)', correctMatch: 'A' },
              { id: 'eng-u10-m2', text: '7. clay tray', correctMatch: 'B' },
              { id: 'eng-u10-m3', text: '8. clay cooking dish', correctMatch: 'C' },
              { id: 'eng-u10-m4', text: '9. flower pot (vase)', correctMatch: 'D' },
              { id: 'eng-u10-m5', text: '10. water pot', correctMatch: 'E' },
              { id: 'eng-u10-m6', text: '11. clay', correctMatch: 'F' },
              { id: 'eng-u10-m7', text: '12. potter', correctMatch: 'G' }
            ],
            columnB: [
              { letter: 'A', text: 'for preparing coffee' },
              { letter: 'B', text: 'for eating food' },
              { letter: 'C', text: 'for cooking food' },
              { letter: 'D', text: 'for growing flowers in' },
              { letter: 'E', text: 'for putting drinking water in' },
              { letter: 'F', text: 'sticky soil used to make pots' },
              { letter: 'G', text: 'a person who makes pottery' }
            ],
            explanation: '6→A (ቡና ማፍያ)፣ 7→B (ምግብ መመገቢያ)፣ 8→C (ምግብ ማብሰያ)፣ 9→D (አበባ መትከያ)፣ 10→E (የመጠጥ ውኃ ማስቀመጫ)፣ 11→F (clay=ሸክላ አፈር)፣ 12→G (potter=ሸክላ ሠራተኛ) (ገጽ 133)።'
          },
          multipleChoice: [
            {
              id: 'eng-u10-mc1',
              question: '11. How much money does Woizero Haregua earn per month from pottery?',
              amTranslation: 'ወይዘሮ ሐረጓ ከሸክላ ሥራ በወር ምን ያህል ብር ታገኛለች?',
              options: [
                { letter: 'A', text: 'About 500 birr' },
                { letter: 'B', text: 'About 5,000 birr' },
                { letter: 'C', text: 'About 50,000 birr' },
                { letter: 'D', text: 'No income' }
              ],
              answer: 'B',
              explanation: 'በገጽ 132 ምንባብ ላይ «She gets about 5000 birr a month» ይላል።'
            },
            {
              id: 'eng-u10-mc2',
              question: '12. Mahlet is ______ than Almaz. (heavy)',
              amTranslation: 'ማኅሌት ከአልማዝ ______ ናት። (heavy — ከባድ)',
              options: [
                { letter: 'A', text: 'heavyer' },
                { letter: 'B', text: 'more heavy' },
                { letter: 'C', text: 'heavier' },
                { letter: 'D', text: 'heavy' }
              ],
              answer: 'C',
              explanation: '«heavy» በconsonant + y ስለሚጨርስ y ወደ i ተቀይሮ -er ይጨምራል → «heavier» (ገጽ 135 Activity 2.2)።'
            },
            {
              id: 'eng-u10-mc3',
              question: '13. Halima is ______ than Merima. (fat)',
              amTranslation: 'ሐሊማ ከመሪማ ______ ናት። (fat — ወፍራም)',
              options: [
                { letter: 'A', text: 'fater' },
                { letter: 'B', text: 'fatter' },
                { letter: 'C', text: 'more fat' },
                { letter: 'D', text: 'fattest' }
              ],
              answer: 'B',
              explanation: '«fat» አጭር CVC ቅጽል ስለሆነ «t» ደግሞ «fatter» ይሆናል (ገጽ 135 Activity 2.4)።'
            },
            {
              id: 'eng-u10-mc4',
              question: '14. Honey is ______ than oil. (expensive)',
              amTranslation: 'ማር ከዘይት ______ ነው። (expensive — ውድ)',
              options: [
                { letter: 'A', text: 'expensiver' },
                { letter: 'B', text: 'more expensive' },
                { letter: 'C', text: 'as expensive' },
                { letter: 'D', text: 'most expensive' }
              ],
              answer: 'B',
              explanation: '«expensive» ረጅም ቅጽል ስለሆነ «more expensive than» ይሆናል (ገጽ 137 Activity 2.3)።'
            },
            {
              id: 'eng-u10-mc5',
              question: '15. Defersha is ______ his friend, Alemu. (equal age)',
              amTranslation: 'ደፈርሻ ከጓደኛው ከዓለሙ ጋር ______ ነው። (እኩል ዕድሜ)',
              options: [
                { letter: 'A', text: 'older than' },
                { letter: 'B', text: 'as old as' },
                { letter: 'C', text: 'as older as' },
                { letter: 'D', text: 'more old than' }
              ],
              answer: 'B',
              explanation: 'እኩል ንጽጽር ሁልጊዜ «as + base adjective + as» → «as old as» ነው (ገጽ 135 Activity 2.9)።'
            },
            {
              id: 'eng-u10-mc6',
              question: '16. What does the word "rural" mean (Page 134)?',
              amTranslation: '«rural» የሚለው ቃል ትርጉም ምንድን ነው?',
              options: [
                { letter: 'A', text: 'in the city center' },
                { letter: 'B', text: 'out of city (countryside)' },
                { letter: 'C', text: 'money' },
                { letter: 'D', text: 'ceremony for marriage' }
              ],
              answer: 'B',
              explanation: 'በገጽ 134 Activity 2.1 መሠረት «rural» = «out of city» (ገጠር)።'
            },
            {
              id: 'eng-u10-mc7',
              question: '17. Elephant is ______ than buffalo. (big)',
              amTranslation: 'ዝሆን ከጎሽ ______ ነው። (big — ትልቅ)',
              options: [
                { letter: 'A', text: 'biger' },
                { letter: 'B', text: 'bigger' },
                { letter: 'C', text: 'more big' },
                { letter: 'D', text: 'biggest' }
              ],
              answer: 'B',
              explanation: '«big» CVC ቅጽል ስለሆነ g ደግሞ «bigger» ይሆናል (ገጽ 137 Activity 2.2)።'
            },
            {
              id: 'eng-u10-mc8',
              question: '18. Which pottery item does Woizero Haregua make from clay soil?',
              amTranslation: 'ወይዘሮ ሐረጓ ከሸክላ አፈር የምትሠራው ዕቃ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Coffee pot and flower pot (vase)' },
                { letter: 'B', text: 'Clay tray and clay dish' },
                { letter: 'C', text: 'Water pot' },
                { letter: 'D', text: 'All' }
              ],
              answer: 'D',
              explanation: 'በገጽ 132 ላይ አምስቱም የሸክላ ዕቃዎች በወይዘሮ ሐረጓ እንደሚሠሩ ተጠቅሷል። ስለዚህ «D. All» ነው።'
            },
            {
              id: 'eng-u10-mc9',
              question: '19. Which sentence uses the comparative form correctly?',
              amTranslation: 'የማነጻጸሪያ ቅጽልን በትክክል የተጠቀመው ዓረፍተ ነገር የቱ ነው?',
              options: [
                { letter: 'A', text: 'This pot is heavier than that one.' },
                { letter: 'B', text: 'This pot is more heavier than that one.' },
                { letter: 'C', text: 'This pot is heaviest than that one.' },
                { letter: 'D', text: 'This pot is heavy than that one.' }
              ],
              answer: 'A',
              explanation: '«heavy» አጭር ቅጽል ስለሆነ «heavier than» ይሆናል (ገጽ 135)። (ለልጅ፡ heavy → heavier።)'
            },
            {
              id: 'eng-u10-mc10',
              question: '20. What is pottery?',
              amTranslation: '«Pottery» (የሸክላ ሥራ) ምንድን ነው?',
              options: [
                { letter: 'A', text: 'Making things from clay' },
                { letter: 'B', text: 'Making things from wood' },
                { letter: 'C', text: 'Making things from metal' },
                { letter: 'D', text: 'Making things from cloth' }
              ],
              answer: 'A',
              explanation: 'Pottery ማለት ከሸክላ (clay) ዕቃዎችን መሥራት ነው (ገጽ 132)። (ለልጅ፡ pottery = የሸክላ ሥራ)።'
            },
            {
              id: 'eng-u10-mc11',
              question: '21. Which pottery item is used for preparing coffee?',
              amTranslation: 'ለቡና ዝግጅት የሚያገለግለው የሸክላ ዕቃ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Coffee pot (Jebena)' },
                { letter: 'B', text: 'Clay tray' },
                { letter: 'C', text: 'Flower pot (vase)' },
                { letter: 'D', text: 'Water pot' }
              ],
              answer: 'A',
              explanation: 'በገጽ 133 መሠረት coffee pot (Jebena) ለቡና ዝግጅት ያገለግላል (ለልጅ፡ ጀበና = ቡና ማፍላቻ)።'
            },
            {
              id: 'eng-u10-mc12',
              question: '22. What does "income" mean?',
              amTranslation: '«income» ማለት ምን ማለት ነው?',
              options: [
                { letter: 'A', text: 'Money earned from work' },
                { letter: 'B', text: 'A type of clay' },
                { letter: 'C', text: 'A pottery tool' },
                { letter: 'D', text: 'A kind of flower' }
              ],
              answer: 'A',
              explanation: 'Income (ገቢ) ከሥራ የሚገኝ ገንዘብ ነው (ገጽ 127)። (ለልጅ፡ income = ገቢ።)'
            },
            {
              id: 'eng-u10-mc13',
              question: '23. What does "rural" mean?',
              amTranslation: '«rural» ማለት ምን ማለት ነው?',
              options: [
                { letter: 'A', text: 'In the city' },
                { letter: 'B', text: 'In the countryside' },
                { letter: 'C', text: 'A type of pot' },
                { letter: 'D', text: 'A pottery tool' }
              ],
              answer: 'B',
              explanation: 'Rural (ገጠር) ማለት ከከተማ ውጭ ያለ ቦታ/አካባቢ ነው (ገጽ 127)። (ለልጅ፡ rural = ገጠር።)'
            }
          ],
          shortAnswer: [
            {
              id: 'eng-u10-sa1',
              prompt: '19. Complete with the comparative form: The weather today is ______ (cold) than yesterday\'s.',
              amTranslation: 'በማነጻጸሪያ ቅጽል ሙላ፦ የዛሬው አየር ከትላንቱ ______ (cold) ነው።',
              type: 'fillBlank',
              acceptableAnswers: ['colder'],
              modelAnswer: 'colder',
              explanation: '«cold» አጭር ቅጽል ስለሆነ -er ይጨምራል → «colder» (ገጽ 137 Activity 2.1)።'
            },
            {
              id: 'eng-u10-sa2',
              prompt: '20. Complete with the comparative form: Fikirte is ______ (helpful) than Tsion.',
              amTranslation: 'በማነጻጸሪያ ቅጽል ሙላ፦ ፍቅርተ ከጽዮን ______ (helpful) ናት።',
              type: 'fillBlank',
              acceptableAnswers: ['more helpful'],
              modelAnswer: 'more helpful',
              explanation: '«helpful» ባለ ሁለት ቀለም ቅጽል ስለሆነ «more helpful» ይሆናል (ገጽ 137 Activity 2.6)።'
            },
            {
              id: 'eng-u10-sa3',
              prompt: '21. From Page 134, what is the meaning of "funeral ceremony"?',
              amTranslation: 'በገጽ 134 መሠረት «funeral ceremony» ምን ማለት ነው?',
              type: 'shortAnswer',
              acceptableAnswers: ['ceremony for the dead', 'Ceremony for the dead'],
              modelAnswer: 'ceremony for the dead (የቀብር ሥነ-ሥርዓት)',
              explanation: 'funeral ceremony = ceremony for the dead፤ wedding ceremony = ceremony for marriage (ገጽ 134)።'
            },
            {
              id: 'eng-u10-sa4',
              prompt: '22. Name Woizero Haregua\'s two daughters from Page 132.',
              amTranslation: 'ከገጽ 132 የወይዘሮ ሐረጓን ሁለት ሴት ልጆች ስም ጻፍ።',
              type: 'shortAnswer',
              acceptableAnswers: ['Debritu and Misanesh', 'Misanesh and Debritu', 'Debritu, Misanesh'],
              modelAnswer: 'Debritu and Misanesh',
              explanation: 'ደብሪቱ (9 ዓመት፣ 4ኛ ክፍል) እና ሚሳነሽ (5 ዓመት፣ 1ኛ ክፍል) የወይዘሮ ሐረጓ ልጆች ናቸው (ገጽ 132)።'
            },
            {
              id: 'eng-u10-sa5',
              prompt: '23. Fill in the blank: Woizero Haregua makes pots from ______ soil.',
              amTranslation: 'ባዶ ቦታውን ሙላ፦ ወይዘሮ ሐረጓ ዕቃዎችን ከ______ አፈር ትሠራለች።',
              type: 'fillBlank',
              acceptableAnswers: ['clay'],
              modelAnswer: 'clay',
              explanation: 'በገጽ 132 መሠረት የሸክላ ዕቃዎች ከclay soil ይሠራሉ (clay)። (ለልጅ፡ clay = ሸክላ አፈር)።'
            },
            {
              id: 'eng-u10-sa6',
              prompt: '24. Complete with the comparative form: This clay pot is ______ (big) than that one.',
              amTranslation: 'በማነጻጸሪያ ቅጽል ሙላ፦ ይህ የሸክላ ዕቃ ከዚያ ______ (big) ነው።',
              type: 'fillBlank',
              acceptableAnswers: ['bigger'],
              modelAnswer: 'bigger',
              explanation: '«big» አጭር ቅጽል ስለሆነ ፊደል ደግሞ «bigger» ይሆናል (ገጽ 135)። (ለልጅ፡ big → bigger።)'
            }
          ]
        }
      }
    ]
  });
})();
