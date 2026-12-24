(function () {
  'use strict';

  window.GRADE3_APP.registerBook({
    id: 'ict',
    order: 9,
    category: 'bonus',
    isBilingual: true,
    title: 'ICT (የኢንፎርሜሽን ቴክኖሎጂ)',
    englishTitle: 'Grade 3 ICT (Information & Communication Technology)',
    subtitle: 'ተጨማሪ ትምህርት — የ3ኛ ክፍል የICT ፈተና ሳምፕሎችና የጥናት ኖት (ምዕራፍ 1 እና 2)',
    sourcePdf: 'Test,exam and worksheet/ICT ፈተና.pdf',
    icon: '💻',
    color: '#334155',
    totalPages: 6,
    chapters: [
      {
        id: 'ict-ch1',
        number: 1,
        title: 'ክፍል 1፡ የኮምፒውተር ምንነትና ትውልዶች (Computer Nature & Generations)',
        pageRange: 'የጥናት ኖት ምዕራፍ 1 (Study Note Chapter 1)',
        status: 'ready',
        part1: {
          objectives: [
            'ኮምፒውተር ምን እንደሆነና ዋና ተግባራቱን (Input → Process → Output) መግለጽ።',
            'ከካልኩሌተር በፊት ጥንታዊ ሰዎች የተጠቀሙባቸውን የሂሳብ መሳሪያዎች መለየት።',
            'የመጀመሪያውን የሂሳብ መስሪያ መሳሪያ (አባከስ) እና የፈጠሩትን (ቻይናውያን) ማወቅ።',
            'የኮምፒውተር 5ቱን ትውልዶችና የእያንዳንዱን ዋና ቴክኖሎጂ (Vacuum Tube → Transistor → IC → Microprocessor → AI) መለየት።'
          ],
          mainTopics: [
            '1. የኮምፒውተር ምንነትና ዋና ተግባራት (Input, Process, Output)',
            '2. ጥንታዊ የሂሳብ መስሪያ መሳሪያዎችና አባከስ (Abacus)',
            '3. የኮምፒውተር ትውልዶች (1ኛው – 5ኛው ትውልድ)'
          ],
          keyTerms: [
            { term: 'Computer (ኮምፒውተር)', definition: 'በኤሌክትሪክ ኃይል የሚሰራ የመገናኛና የመረጃ መሳሪያ ነው። መረጃን ይቀበላል (Input)፣ በሂደት ያቀናብራል (Process)፣ ውጤቱንም ያሳያል (Output)።' },
            { term: 'Abacus (አባከስ)', definition: 'ከጠጠርና እንጨት በኋላ በቻይናውያን የተፈጠረ የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ነው።' },
            { term: 'Generation of Computer (የኮምፒውተር ትውልድ)', definition: 'ኮምፒውተር ከጊዜ ወደ ጊዜ እየተሻሻለ የመጣበት የቴክኖሎጂ ለውጥ ነው።' },
            { term: 'Vacuum Tube (ቫኪዩም ቲዩብ)', definition: 'የ1ኛው ትውልድ ዋና የሂደት መሳሪያ ነው።' },
            { term: 'Transistor (ትራንዚስተር)', definition: 'የ2ኛው ትውልድ ዋና የሂደት መሳሪያ ነው።' },
            { term: 'Integrated Circuit — IC (ኢንተግሬትድ ሰርኪዩት)', definition: 'የ3ኛው ትውልድ ዋና የሂደት መሳሪያ ነው።' },
            { term: 'Microprocessor (ማይክሮ ፕሮሰሰር)', definition: 'የ4ኛው ትውልድ ዋና የሂደት መሳሪያ ነው።' },
            { term: 'Artificial Intelligence — AI (አርቲፊሻል ኢንተለጀንስ)', definition: 'የ5ኛው ትውልድ ዋና የሂደት ቴክኖሎጂ ነው።' }
          ],
          examHighlights: [
            'ኮምፒውተር መረጃን ይቀበላል (Input) → ያቀናብራል (Process) → ውጤቱን ያሳያል (Output)።',
            'የመጀመሪያው የሂሳብ መስሪያ መሳሪያ አባከስ (Abacus) ሲሆን የፈጠሩት ቻይናውያን ናቸው።',
            '1ኛው ትውልድ → Vacuum Tube | 2ኛው → Transistor | 3ኛው → Integrated Circuit (IC) | 4ኛው → Microprocessor | 5ኛው → Artificial Intelligence (AI)።',
            'ትራንዚስተር የ2ኛው ትውልድ ነው፤ የ3ኛው ትውልድ ግን IC ነው (በፈተና ተደጋጋሚ ወጥመድ!)።'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. የኮምፒውተር ምንነትና ዋና ተግባራት (Computer Nature & Main Functions)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Computer (ኮምፒውተር)',
                  text: 'ኮምፒውተር በኤሌክትሪክ ኃይል የሚሰራ የመገናኛና የመረጃ መሳሪያ ነው። መረጃን ይቀበላል (መረጃ መቀበያ / Input)፣ በሂደት ያቀናብራል (ሂደት / Process)፣ እንዲሁም ውጤቱን መልሶ ያሳያል (ውጤት / Output)።'
                },
                {
                  type: 'table',
                  headers: ['ተግባር (Function)', 'ምን ያደርጋል? (What it does)', 'ምሳሌ (Example)'],
                  rows: [
                    ['1. Input (መረጃ መቀበያ)', 'መረጃን ወደ ኮምፒውተር ያስገባል።', 'Keyboard, Mouse, Scanner'],
                    ['2. Process (ሂደት)', 'የገባውን መረጃ ያቀናብራል።', 'CPU'],
                    ['3. Output (ውጤት)', 'የተሰራውን ውጤት ያሳያል።', 'Monitor, Printer, Speaker']
                  ]
                },
                {
                  type: 'callout',
                  title: 'በፈተና ላይ የሚመጣ!',
                  text: 'የኮምፒውተርን ዋና ተግባራት በቅደም ተከተል ጻፍ ሲባል፦ Input → Process → Output ብለን እንጽፋለን።'
                }
              ]
            },
            {
              heading: '2. ጥንታዊ የሂሳብ መስሪያ መሳሪያዎች (Ancient Math Tools)',
              blocks: [
                {
                  type: 'definition',
                  term: 'ጥንታዊ የሂሳብ መስሪያ መሳሪያዎች',
                  text: 'በድሮ ዘመን ሰዎች ካልኩሌተር ሳይፈጠር በፊት የሂሳብ ስሌትን ለመስራት ድንጋይ፣ ጠጠር፣ እንጨት እና አጥንት ይጠቀሙ ነበር።'
                },
                {
                  type: 'list',
                  title: 'የአባከስ (Abacus) ዋና ነጥቦች',
                  items: [
                    'ከጠጠርና እንጨት በኋላ የተፈጠረ የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ነው።',
                    'የፈጠሩት ቻይናውያን ናቸው።',
                    'ከካልኩሌተር መፈጠር በፊት ለሂሳብ ስሌት ያገለግል ነበር።'
                  ]
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'ተጠንቀቅ!',
                  text: 'አባከስ የፈጠሩት ቻይናውያን ናቸው፤ የመጀመሪያው የሂሳብ መስሪያ መሳሪያም አባከስ ነው። «ቫኪዩም ቲዩብ» የ1ኛው ትውልድ የሂደት መሳሪያ እንጂ የሂሳብ መስሪያ መሳሪያ አይደለም።'
                }
              ]
            },
            {
              heading: '3. የኮምፒውተር ትውልዶች (Generations of Computer)',
              blocks: [
                {
                  type: 'definition',
                  term: 'የኮምፒውተር ትውልድ (Generation of Computer)',
                  text: 'የኮምፒውተር ትውልድ ማለት ኮምፒውተር ከጊዜ ወደ ጊዜ እየተሻሻለ የመጣበት የቴክኖሎጂ ለውጥ ማለት ነው። በእያንዳንዱ ትውልድ ኮምፒውተሮች ለመረጃ ሂደት (Processing) የሚጠቀሙበት ዋና የኤሌክትሮኒክስ መሳሪያ እየተቀየረና እየተሻሻለ መጥቷል።'
                },
                {
                  type: 'table',
                  headers: ['የኮምፒውተር ትውልድ (Generation)', 'ለመረጃ ሂደት የተጠቀመበት ዋና መሳሪያ / ቴክኖሎጂ'],
                  rows: [
                    ['1ኛው ትውልድ (First Generation)', 'ቫኪዩም ቲዩብ (Vacuum Tube)'],
                    ['2ኛው ትውልድ (Second Generation)', 'ትራንዚስተር (Transistor)'],
                    ['3ኛው ትውልድ (Third Generation)', 'ኢንተግሬትድ ሰርኪዩት (Integrated Circuit — IC)'],
                    ['4ኛው ትውልድ (Fourth Generation)', 'ማይክሮ ፕሮሰሰር (Microprocessor)'],
                    ['5ኛው ትውልድ (Fifth Generation)', 'አርቲፊሻል ኢንተለጀንስ (Artificial Intelligence — AI)']
                  ]
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'የእውነት/ሐሰት ወጥመድ — ተጠንቀቅ!',
                  text: '«ሶስተኛው የኮምፒውተር ትውልድ ትራንዚስተር ይጠቀም ነበር» የሚለው ሐሰት ነው! ትራንዚስተር የ2ኛው ትውልድ ነው፤ 3ኛው ትውልድ የተጠቀመው ኢንተግሬትድ ሰርኪዩት (IC) ነው።'
                }
              ]
            }
          ]
        },
        part3: {
          title: 'Unit 1 Practice Exam — Computer Nature & Generations (22 Questions)',
          instructions: 'Answer all questions carefully. Click «የአማርኛ ትርጉም አሳይ» on any question to see the Amharic translation for parent-guided study.',
          trueFalse: [
            {
              id: 'ict1-q1',
              text: 'The third generation of computers used transistors for data processing.',
              amTranslation: 'ሶስተኛው የኮምፒውተር ትውልድ ለመረጃ ሂደት ትራንዚስተር (Transistor) ይጠቀም ነበር።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ትራንዚስተር የተጠቀመው 2ኛው ትውልድ ሲሆን፣ 3ኛው ትውልድ የተጠቀመው ኢንተግሬትድ ሰርኪዩት (IC) ነው።'
            },
            {
              id: 'ict1-q2',
              text: 'A computer accepts data (Input), processes it (Process), and shows the result (Output).',
              amTranslation: 'ኮምፒውተር መረጃን ይቀበላል (Input)፣ በሂደት ያቀናብራል (Process)፣ ውጤቱንም ያሳያል (Output)።',
              answer: true,
              explanation: 'እውነት ነው፤ ኮምፒውተር መረጃን ይቀበላል፣ ያቀናብራል፣ ውጤቱንም ያሳያል።'
            },
            {
              id: 'ict1-q3',
              text: 'The Abacus was created by the Chinese people.',
              amTranslation: 'አባከስ (Abacus) የተፈጠረው በቻይናውያን ነው።',
              answer: true,
              explanation: 'እውነት ነው፤ አባከስ በቻይናውያን የተፈጠረ የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ነው።'
            },
            {
              id: 'ict1-q4',
              text: 'The first generation of computers used microprocessors for data processing.',
              amTranslation: 'የመጀመሪያው የኮምፒውተር ትውልድ ለመረጃ ሂደት ማይክሮ ፕሮሰሰር (Microprocessor) ይጠቀም ነበር።',
              answer: false,
              explanation: 'ሐሰት ነው፤ 1ኛው ትውልድ ቫኪዩም ቲዩብ (Vacuum Tube) ይጠቀም ነበር። ማይክሮ ፕሮሰሰር የ4ኛው ትውልድ ነው።'
            },
            {
              id: 'ict1-q5',
              text: 'Artificial Intelligence (AI) is the main technology of the fifth generation of computers.',
              amTranslation: 'አርቲፊሻል ኢንተለጀንስ (AI) የአምስተኛው የኮምፒውተር ትውልድ ዋና ቴክኖሎጂ ነው።',
              answer: true,
              explanation: 'እውነት ነው፤ 5ኛው ትውልድ ዋና ቴክኖሎጂው አርቲፊሻል ኢንተለጀንስ (AI) ነው።'
            }
          ],
          matching: {
            prompt: 'Match each Generation of Computers in Column A with its main technology in Column B (የኮምፒውተር ትውልዶችን ከዋና ቴክኖሎጂያቸው ጋር አዛምድ):',
            columnA: [
              { id: 'ict1-m1', text: '1st Generation (1ኛው ትውልድ)', correctMatch: 'ለ' },
              { id: 'ict1-m2', text: '2nd Generation (2ኛው ትውልድ)', correctMatch: 'መ' },
              { id: 'ict1-m3', text: '3rd Generation (3ኛው ትውልድ)', correctMatch: 'ሠ' },
              { id: 'ict1-m4', text: '4th Generation (4ኛው ትውልድ)', correctMatch: 'ሐ' },
              { id: 'ict1-m5', text: '5th Generation (5ኛው ትውልድ)', correctMatch: 'ሀ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Artificial Intelligence — AI (አርቲፊሻል ኢንተለጀንስ)' },
              { letter: 'ለ', text: 'Vacuum Tube (ቫኪዩም ቲዩብ)' },
              { letter: 'ሐ', text: 'Microprocessor (ማይክሮ ፕሮሰሰር)' },
              { letter: 'መ', text: 'Transistor (ትራንዚስተር)' },
              { letter: 'ሠ', text: 'Integrated Circuit — IC (ኢንተግሬትድ ሰርኪዩት)' }
            ],
            explanation: '1ኛው → Vacuum Tube | 2ኛው → Transistor | 3ኛው → IC | 4ኛው → Microprocessor | 5ኛው → AI።'
          },
          multipleChoice: [
            {
              id: 'ict1-q6',
              question: 'Which device is a communication and information device that works with electric power?',
              amTranslation: 'በኤሌክትሪክ ኃይል የሚሰራ የመገናኛና የመረጃ መሳሪያ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Abacus (አባከስ)' },
                { letter: 'B', text: 'Computer (ኮምፒውተር)' },
                { letter: 'C', text: 'Transistor (ትራንዚስተር)' },
                { letter: 'D', text: 'Vacuum Tube (ቫኪዩም ቲዩብ)' }
              ],
              answer: 'B',
              explanation: 'ኮምፒውተር በኤሌክትሪክ ኃይል የሚሰራ የመገናኛና የመረጃ መሳሪያ ነው።'
            },
            {
              id: 'ict1-q7',
              question: 'What is the first math tool created by the Chinese before the calculator was invented?',
              amTranslation: 'ካልኩሌተር ሳይፈጠር በፊት በቻይናውያን የተፈጠረው የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ምን ይባላል?',
              options: [
                { letter: 'A', text: 'Vacuum Tube (ቫኪዩም ቲዩብ)' },
                { letter: 'B', text: 'Microprocessor (ማይክሮ ፕሮሰሰር)' },
                { letter: 'C', text: 'Abacus (አባከስ)' },
                { letter: 'D', text: 'Transistor (ትራንዚስተር)' }
              ],
              answer: 'C',
              explanation: 'አባከስ (Abacus) በቻይናውያን የተፈጠረ የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ነው።'
            },
            {
              id: 'ict1-q8',
              question: 'Before the calculator was invented, which materials did people use for math calculations?',
              amTranslation: 'ካልኩሌተር ሳይፈጠር በፊት ሰዎች ለሂሳብ ስሌት የትኞቹን ነገሮች ይጠቀሙ ነበር?',
              options: [
                { letter: 'A', text: 'Stone, pebble, wood and bone (ድንጋይ፣ ጠጠር፣ እንጨት እና አጥንት)' },
                { letter: 'B', text: 'Plastic, glass and metal (ፕላስቲክ፣ መስታወት እና ብረት)' },
                { letter: 'C', text: 'Paper, pen and ink (ወረቀት፣ እርሳስ እና ቀለም)' },
                { letter: 'D', text: 'Water, sand and fire (ውሃ፣ አሸዋ እና እሳት)' }
              ],
              answer: 'A',
              explanation: 'በድሮ ዘመን ሰዎች ድንጋይ፣ ጠጠር፣ እንጨት እና አጥንት ተጠቅመው የሂሳብ ስሌት ይሰሩ ነበር።'
            },
            {
              id: 'ict1-q9',
              question: 'What does "generation of computers" mean?',
              amTranslation: '«የኮምፒውተር ትውልድ» ማለት ምን ማለት ነው?',
              options: [
                { letter: 'A', text: 'A type of keyboard (የኪቦርድ አይነት)' },
                { letter: 'B', text: 'The technology change of computers over time (ኮምፒውተር ከጊዜ ወደ ጊዜ እየተሻሻለ የመጣበት የቴክኖሎጂ ለውጥ)' },
                { letter: 'C', text: 'A math tool (የሂሳብ መሳሪያ)' },
                { letter: 'D', text: 'A computer virus (የኮምፒውተር ቫይረስ)' }
              ],
              answer: 'B',
              explanation: 'የኮምፒውተር ትውልድ ማለት ኮምፒውተር ከጊዜ ወደ ጊዜ እየተሻሻለ የመጣበት የቴክኖሎጂ ለውጥ ነው።'
            },
            {
              id: 'ict1-q10',
              question: 'Which generation of computers used Integrated Circuits (IC)?',
              amTranslation: 'የትኛው የኮምፒውተር ትውልድ ኢንተግሬትድ ሰርኪዩት (IC) ይጠቀም ነበር?',
              options: [
                { letter: 'A', text: 'First Generation (1ኛው ትውልድ)' },
                { letter: 'B', text: 'Second Generation (2ኛው ትውልድ)' },
                { letter: 'C', text: 'Third Generation (3ኛው ትውልድ)' },
                { letter: 'D', text: 'Fifth Generation (5ኛው ትውልድ)' }
              ],
              answer: 'C',
              explanation: '3ኛው ትውልድ ዋና የሂደት መሳሪያው ኢንተግሬትድ ሰርኪዩት (IC) ነው።'
            },
            {
              id: 'ict1-q11',
              question: 'Which of the following is an example of the Process function of a computer?',
              amTranslation: 'ከሚከተሉት ውስጥ የኮምፒውተር ሂደት (Process) ተግባር ምሳሌ የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Keyboard (ኪቦርድ)' },
                { letter: 'B', text: 'Monitor (ሞኒተር)' },
                { letter: 'C', text: 'CPU (ሲፒዩ)' },
                { letter: 'D', text: 'Printer (ፕሪንተር)' }
              ],
              answer: 'C',
              explanation: 'CPU የገባውን መረጃ የሚያቀናብር የሂደት (Process) አካል ነው። Keyboard Input ሲሆን Monitor እና Printer Output ናቸው።'
            },
            {
              id: 'ict1-q12',
              question: 'Which of the following is the correct order of computer generations?',
              amTranslation: 'ከሚከተሉት ውስጥ የኮምፒውተር ትውልዶች ትክክለኛ ቅደም ተከተል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Vacuum Tube → Transistor → IC → Microprocessor → AI' },
                { letter: 'B', text: 'Transistor → Vacuum Tube → IC → AI → Microprocessor' },
                { letter: 'C', text: 'IC → Vacuum Tube → Transistor → Microprocessor → AI' },
                { letter: 'D', text: 'AI → Microprocessor → IC → Transistor → Vacuum Tube' }
              ],
              answer: 'A',
              explanation: 'ትክክለኛው ቅደም ተከተል፦ 1. Vacuum Tube → 2. Transistor → 3. IC → 4. Microprocessor → 5. AI ነው።'
            },
            {
              id: 'ict1-q13',
              question: 'Which function of a computer shows the result to the user?',
              amTranslation: 'የተሰራውን ውጤት ለተጠቃሚው የሚያሳየው የኮምፒውተር ተግባር የቱ ነው?',
              options: [
                { letter: 'A', text: 'Input (መረጃ መቀበያ)' },
                { letter: 'B', text: 'Process (ሂደት)' },
                { letter: 'C', text: 'Output (ውጤት)' },
                { letter: 'D', text: 'Storage (ማከማቻ)' }
              ],
              answer: 'C',
              explanation: 'Output የተሰራውን ውጤት ያሳያል፤ ለምሳሌ Monitor፣ Printer እና Speaker።'
            },
            {
              id: 'ict1-q14',
              question: 'The Abacus was used before which device was invented?',
              amTranslation: 'አባከስ (Abacus) የትኛው መሳሪያ ከመፈጠሩ በፊት ይጠቀሙበት ነበር?',
              options: [
                { letter: 'A', text: 'Computer (ኮምፒውተር)' },
                { letter: 'B', text: 'Calculator (ካልኩሌተር)' },
                { letter: 'C', text: 'Microprocessor (ማይክሮ ፕሮሰሰር)' },
                { letter: 'D', text: 'Transistor (ትራንዚስተር)' }
              ],
              answer: 'B',
              explanation: 'አባከስ ካልኩሌተር ሳይፈጠር በፊት ለሂሳብ ስሌት ያገለግል ነበር።'
            }
          ],
          shortAnswer: [
            {
              id: 'ict1-q15',
              type: 'shortAnswer',
              question: 'List the three main functions of a computer in the correct order.',
              amTranslation: 'የኮምፒውተርን ሶስቱን ዋና ተግባራት በቅደም ተከተል ጻፍ።',
              modelAnswer: '1. Input (መረጃ መቀበያ) → 2. Process (ሂደት) → 3. Output (ውጤት)',
              explanation: 'ኮምፒውተር መረጃን ይቀበላል፣ ያቀናብራል፣ ውጤቱንም ያሳያል።'
            },
            {
              id: 'ict1-q16',
              type: 'shortAnswer',
              question: 'Explain the difference between the second and third generations of computers.',
              amTranslation: 'በ2ኛውና በ3ኛው የኮምፒውተር ትውልድ መካከል ያለውን ልዩነት ግለጽ።',
              modelAnswer: 'The second generation used Transistors, while the third generation used Integrated Circuits (IC).',
              explanation: '2ኛው ትውልድ ትራንዚስተር ሲጠቀም 3ኛው ትውልድ ደግሞ ኢንተግሬትድ ሰርኪዩት (IC) ይጠቀማል።'
            },
            {
              id: 'ict1-q17',
              type: 'fillBlank',
              question: 'The first math tool created by the Chinese is called ________, and the fifth generation of computers uses ________.',
              amTranslation: 'በቻይናውያን የተፈጠረው የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ________ ይባላል፤ አምስተኛው የኮምፒውተር ትውልድ ደግሞ ________ ይጠቀማል።',
              modelAnswer: 'Abacus (አባከስ) | Artificial Intelligence (AI)',
              explanation: 'አባከስ በቻይናውያን የተፈጠረ የመጀመሪያው የሂሳብ መስሪያ መሳሪያ ሲሆን፣ 5ኛው ትውልድ የ AI ቴክኖሎጂ ይጠቀማል።'
            }
          ]
        }
      },
      {
        id: 'ict-ch2',
        number: 2,
        title: 'ክፍል 2፡ የኮምፒውተር ሀርድዌር — ውጫዊና ውስጣዊ (Computer Hardware — External & Internal)',
        pageRange: 'የጥናት ኖት ምዕራፍ 2 (Study Note Chapter 2)',
        status: 'ready',
        part1: {
          objectives: [
            'የኮምፒውተር ሀርድዌር ምን እንደሆነና ከሶፍትዌር ጋር እንዴት እንደሚሰራ መግለጽ።',
            'ውጫዊ (External) እና ውስጣዊ (Internal) ሀርድዌርን ከምሳሌዎቻቸው መለየት።',
            'ዋና ውስጣዊ ሀርድዌር አካላትን (Power Supply, Motherboard, CPU, Hard Disk, RAM, Cooling) ተግባራቸውን መግለጽ።',
            'የCPUን 3 ክፍሎች (ALU, CU, MU) እና የRAMና የHard Diskን ልዩነት መለየት።'
          ],
          mainTopics: [
            '1. የኮምፒውተር ሀርድዌር ምንነትና ከሶፍትዌር ጋር ያለው ግንኙነት',
            '2. ውጫዊ ሀርድዌር (External Hardware — Input, Output & Flash Drive)',
            '3. ውስጣዊ ሀርድዌር (Internal Hardware — Power Supply, Motherboard, CPU, Hard Disk, RAM, Cooling)',
            '4. የCPU 3 ክፍሎች (ALU, CU, MU) እና የRAM vs Hard Disk ልዩነት'
          ],
          keyTerms: [
            { term: 'Computer Hardware (የኮምፒውተር ሀርድዌር)', definition: 'የኮምፒውተሩ አካላዊ ገፅታ ሲሆን በዓይን የምናየውና በእጅ የምንነካው ነው። ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም።' },
            { term: 'External Hardware (ውጫዊ ሀርድዌር)', definition: 'ከሲስተም ዩኒት ውጪ የሚገኙ ሀርድዌሮች ናቸው (Keyboard, Mouse, Monitor, Printer, Scanner, Projector, Speaker, Flash Drive)።' },
            { term: 'Internal Hardware (ውስጣዊ ሀርድዌር)', definition: 'በሲስተም ዩኒት ውስጥ የሚገኙ ሀርድዌሮች ናቸው (Power Supply, Motherboard, CPU, Hard Disk, RAM)።' },
            { term: 'System Unit (ሲስተም ዩኒት)', definition: 'የውስጣዊ አካላት መያዣ ሳጥን ነው።' },
            { term: 'Power Supply (ፓወር ሳፕላይ)', definition: 'የኤሌክትሪክ ኃይልን ተቀብሎ ለእያንዳንዱ የኮምፒውተር አካል አስፈላጊውን የኃይል መጠን የሚያደርስ (የሚያከፋፍል) ክፍል ነው።' },
            { term: 'Motherboard (ማዘርቦርድ)', definition: 'በሲስተም ዩኒት ውስጥ የሚገኝ ትልቁ ቦርድ ሲሆን ሀርድ ዲስክን፣ RAMን፣ CPUን በአንድ ላይ የሚይዝና የሚያገናኝ «የኮምፒውተር ልብ» ይባላል።' },
            { term: 'CPU — Central Processing Unit (ሲፒዩ)', definition: 'የኮምፒውተሩ ዋና የአዕምሮ ክፍል (የሂደት መሳሪያ) ነው። ሌሎች ስሞቹ፦ የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (MP)።' },
            { term: 'ALU (Arithmetic Logic Unit)', definition: 'የሂሳብና የሎጂክ ስራዎችን የሚሰራ የCPU ክፍል ነው።' },
            { term: 'CU (Control Unit)', definition: 'የኮምፒውተሩን አጠቃላይ ስራና ትዕዛዞች የሚቆጣጠር የCPU ክፍል ነው።' },
            { term: 'MU (Memory Unit)', definition: 'በሂደት ላይ ያሉ መረጃዎችን የሚያስታውስ/የሚይዝ የCPU ክፍል ነው።' },
            { term: 'Hard Disk (ሀርድ ዲስክ)', definition: 'የኮምፒውተር መረጃዎችን በቋሚነት ለማስቀመጥ የሚያገለግል ሀርድዌር ነው።' },
            { term: 'RAM — Random Access Memory (ራም)', definition: 'መረጃን በጊዜያዊነት የሚይዝ ፈጣን የኮምፒውተር ክፍል ነው። ኮምፒውተሩ ሲጠፋ በራም ላይ ያለው መረጃ አብሮ ይጠፋል።' },
            { term: 'Cooling System (የኮምፒውተር ማቀዝቀዣ)', definition: 'ከፍተኛ ሙቀት ከሚያመነጨው CPU ለመጠበቅ የሚያገለግል ነው። 3 አይነት፦ Water Cooling፣ Air Cooling/Fan፣ Heat Sink።' }
          ],
          examHighlights: [
            'ሀርድዌር ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም፤ ሶፍትዌር ለኮምፒውተሩ «ህይወት» ይሰጠዋል።',
            'የኮምፒውተር ቫይረስ የኮምፒውተር አጥፊ ፕሮግራም/ችግር እንጂ መልካም ባህሪ አይደለም።',
            'ውጫዊ ሀርድዌር፦ Input (Mouse, Keyboard, Scanner, Joystick, Microphone, Camera)፣ Output (Monitor, Printer, Projector, Speaker)፣ Flash Drive።',
            'ውስጣዊ ሀርድዌር፦ Power Supply፣ Motherboard (የኮምፒውተር ልብ)፣ CPU (የኮምፒውተር አዕምሮ)፣ Hard Disk፣ RAM።',
            'ከፍተኛ ሙቀት የሚያመነጨው CPU ስለሆነ ማቀዝቀዣ ያስፈልገዋል፤ 3 አይነት፦ Water Cooling፣ Air Cooling/Fan፣ Heat Sink።',
            'RAM በጊዜያዊነት ያስቀምጣል (ሲጠፋ ይጠፋል)፤ Hard Disk በቋሚነት ያስቀምጣል (አይጠፋም)። RAM ከHard Disk በጣም ፈጣን ነው።',
            'የCPU ሌሎች ስሞች፦ የኮምፒውተር አዕምሮ፣ ቺፕ (Chip)፣ ማይክሮ ፕሮሰሰር (MP)።'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. የኮምፒውተር ሀርድዌር ምንነት (Computer Hardware Nature)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Computer Hardware (የኮምፒውተር ሀርድዌር)',
                  text: 'የኮምፒውተር ሀርድዌር ማለት የኮምፒውተሩ አካላዊ ገፅታ ሲሆን፣ በዓይናችን የምናየው፣ በእጃችን ልንዳስሰውና ልንጨብጠው የምንችለው የኮምፒውተር የሂደት፣ የመረጃና የመልዕክት መሳሪያዎችን የያዘ አካል ነው።'
                },
                {
                  type: 'list',
                  title: 'ሀርድዌርና ሶፍትዌር',
                  items: [
                    'ሀርድዌር ያለ ሶፍትዌር (መተግበሪያ) ብቻውን ስራ መስራት አይችልም።',
                    'ሀርድዌር ከሶፍትዌር ጋር በመቀናጀት ኮምፒውተሩ ስራ እንዲሰራ ያግዛል፤ ሶፍትዌር ለኮምፒውተሩ «ህይወት» ይሰጠዋል።',
                    'የኮምፒውተር ሀርድዌር በሁለት ይከፈላል፦ (a) ውጫዊ ሀርድዌር (External Hardware) እና (b) ውስጣዊ ሀርድዌር (Internal Hardware)።'
                  ]
                },
                {
                  type: 'callout',
                  variant: 'warning',
                  title: 'ተጠንቀቅ!',
                  text: 'የኮምፒውተር ቫይረስ የኮምፒውተር ችግር (አጥፊ ፕሮግራም) እንጂ የኮምፒውተር መልካም ባህሪ አይደለም።'
                }
              ]
            },
            {
              heading: '2. ውጫዊ የኮምፒውተር ሀርድዌር (External Hardware)',
              blocks: [
                {
                  type: 'definition',
                  term: 'External Hardware (ውጫዊ ሀርድዌር)',
                  text: 'ከሲስተም ዩኒት (System Unit) ውጪ የሚገኙ የኮምፒውተር ሀርድዌር አካላት ወይም መረጃ አስተላላፊ ሀርድዌሮች ውጫዊ የኮምፒውተር ሀርድዌር ይባላሉ። እነዚህ መሳሪያዎች መረጃን ወደ ኮምፒውተር ለማስገባት (Input) እና የተሰራውን ውጤት ለማሳየት (Output) ያገለግላሉ።'
                },
                {
                  type: 'table',
                  headers: ['ዓይነት (Type)', 'መሳሪያዎች (Devices)'],
                  rows: [
                    ['የመረጃ መቀበያ መሳሪያዎች (Input Devices)', 'ማውስ (Mouse)፣ ኪቦርድ (Keyboard)፣ ስካነር (Scanner)፣ ጆይስቲክ (Joystick)፣ ማይክሮፎን (Microphone)፣ ካሜራ (Camera)'],
                    ['የውጤት ማሳያ / ማውጫ መሳሪያዎች (Output Devices)', 'ሞኒተር (Monitor)፣ ፕሪንተር (Printer)፣ ፕሮጀክተር (Projector)፣ ስፒከር (Speaker)'],
                    ['ተጨማሪ ውጫዊ መሳሪያ (Additional External Device)', 'ፍላሽ ዲስክ (Flash Drive)']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'ዋና ዋና ውጫዊ መሳሪያዎች',
                  items: [
                    { en: 'Mouse (ማውስ) — Input Device', am: 'በስክሪኑ ላይ ያሉ ነገሮችን ለመምረጥና ለመጠቆም የሚያገለግል መረጃ መቀበያ ነው።' },
                    { en: 'Keyboard (ኪቦርድ) — Input Device', am: 'ፊደላትን፣ ቁጥሮችንና ትዕዛዞችን በመተየብ ወደ ኮምፒውተር የሚያስገባ መረጃ መቀበያ ነው።' },
                    { en: 'Scanner (ስካነር) — Input Device', am: 'በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባ ነው።' },
                    { en: 'Joystick (ጆይስቲክ) — Input Device', am: 'በጨዋታና በሌሎች ትዕዛዞች ላይ ለመቆጣጠር የሚያገለግል መረጃ መቀበያ ነው።' },
                    { en: 'Microphone (ማይክሮፎን) — Input Device', am: 'ድምፅን ወደ ኮምፒውተር የሚያስገባ ነው።' },
                    { en: 'Camera (ካሜራ) — Input Device', am: 'ምስልን ወደ ኮምፒውተር የሚያስገባ ነው።' },
                    { en: 'Monitor (ሞኒተር) — Output Device', am: 'ውጤቱን በስክሪን ላይ የሚያሳይ ነው።' },
                    { en: 'Printer (ፕሪንተር) — Output Device', am: 'ውጤቱን በወረቀት ላይ የሚያትመው ነው።' },
                    { en: 'Projector (ፕሮጀክተር) — Output Device', am: 'ውጤቱን በትልቅ ስክሪን/ግድግዳ ላይ የሚያሳይ ነው።' },
                    { en: 'Speaker (ስፒከር) — Output Device', am: 'ድምፅን ወደ ውጭ የሚያወጣ ነው።' },
                    { en: 'Flash Drive (ፍላሽ ዲስክ) — Additional External Device', am: 'መረጃን አስቀምጦ ለማንቀሳቀስ የሚያገለግል ተጨማሪ ውጫዊ መሳሪያ ነው።' }
                  ]
                }
              ]
            },
            {
              heading: '3. ውስጣዊ የኮምፒውተር ሀርድዌር (Internal Hardware)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Internal Hardware (ውስጣዊ ሀርድዌር)',
                  text: 'በሲስተም ዩኒት (System Unit) ውስጥ የሚገኙ አካላት ውስጣዊ የኮምፒውተር ሀርድዌር ይባላሉ። ሲስተም ዩኒት የውስጣዊ አካላት መያዣ ሳጥን ነው። ውስጣዊ ሀርድዌሮች ዋና ውስጣዊ ሀርድዌር እና መለስተኛ ውስጣዊ ሀርድዌር ተብለው በሁለት ይከፈላሉ።'
                },
                {
                  type: 'table',
                  title: 'ዋና ውስጣዊ የኮምፒውተር ሀርድዌር አካላት',
                  headers: ['አካል (Part)', 'ተግባሩ (Function)'],
                  rows: [
                    ['1. ፓወር ሳፕላይ (Power Supply)', 'የኤሌክትሪክ ኃይልን ተቀብሎ ለእያንዳንዱ የኮምፒውተር አካል አስፈላጊውን የኃይል መጠን የሚያደርስ (የሚያከፋፍል) ክፍል ነው።'],
                    ['2. ማዘርቦርድ (Motherboard)', 'በሲስተም ዩኒት ውስጥ የሚገኝ ትልቁ ቦርድ ሲሆን ሀርድ ዲስክን፣ RAMን፣ CPUን በአንድ ላይ የሚይዝና እርስ በርስ መረጃ እንዲለዋወጡ የሚያገናኝ ክፍል ስለሆነ «የኮምፒውተር ልብ» ይባላል።'],
                    ['3. ሲፒዩ (CPU — Central Processing Unit)', 'የኮምፒውተሩ ዋና የአዕምሮ ክፍል (የሂደት መሳሪያ) ነው። መረጃን ያቀናብራል፣ የሂሳብ ስሌቶችን ይሰራል፣ ትዕዛዞችን ይፈጽማል፣ የኮምፒውተር መሳሪያዎችንም ይቆጣጠራል።'],
                    ['4. ሀርድ ዲስክ (Hard Disk)', 'የኮምፒውተር መረጃዎችን በቋሚነት ለማስቀመጥ የሚያገለግል ሲሆን በኤሌክትሮኒክስ ገመድ አማካኝነት ከማዘርቦርድ ጋር ይገናኛል።'],
                    ['5. ራም (RAM — Random Access Memory)', 'መረጃን በጊዜያዊነት የሚይዝ ወይም የሚያስቀምጥ ፈጣን የኮምፒውተር ክፍል ነው። በራም ላይ የሚቀመጡ መረጃዎች ኮምፒውተሩ ሲጠፋ አብረው ይጠፋሉ።'],
                    ['6. የኮምፒውተር ማቀዝቀዣ (Cooling System)', 'ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ ይህንን ሙቀት ለመቆጣጠርና ኮምፒውተሩን ከጉዳት ለመጠበቅ ማቀዝቀዣ ያስፈልጋል።']
                  ]
                },
                {
                  type: 'callout',
                  title: 'የCPU ሌሎች መጠሪያ ስሞች',
                  text: 'የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (Microprocessor — MP) ናቸው።'
                }
              ]
            },
            {
              heading: '4. የCPU 3 ዋና ክፍሎች (CPU Parts: ALU, CU, MU)',
              blocks: [
                {
                  type: 'table',
                  headers: ['የCPU ክፍል (Part)', 'ተግባሩ (Function)'],
                  rows: [
                    ['ALU (Arithmetic Logic Unit)', 'የሂሳብ ስሌት ክፍል — የሂሳብና የሎጂክ ስራዎችን ይሰራል።'],
                    ['CU (Control Unit)', 'የቁጥጥር ክፍል — የኮምፒውተሩን አጠቃላይ ስራና ትዕዛዞች ይቆጣጠራል።'],
                    ['MU (Memory Unit)', 'የማስታወሻ ክፍል — በሂደት ላይ ያሉ መረጃዎችን ያስታውሳል/ይይዛል።']
                  ]
                }
              ]
            },
            {
              heading: '5. የራም እና የሀርድ ዲስክ ልዩነት (RAM vs Hard Disk)',
              blocks: [
                {
                  type: 'table',
                  headers: ['መስፈርት (Criteria)', 'ራም (RAM)', 'ሀርድ ዲስክ (Hard Disk)'],
                  rows: [
                    ['የመረጃ አያያዝ (Data handling)', 'መረጃን በጊዜያዊነት ያስቀምጣል።', 'መረጃን በቋሚነት ያስቀምጣል።'],
                    ['ኮምፒውተሩ ሲጠፋ (When computer is off)', 'በውስጡ ያለው መረጃ አብሮ ይጠፋል።', 'በውስጡ ያለው መረጃ አይጠፋም።'],
                    ['ፍጥነት (Speed)', 'ከሀርድ ዲስክ በተለየ በጣም ፈጣን ነው።', 'ከራም አንፃር ፍጥነቱ ዝቅተኛ ነው።']
                  ]
                },
                {
                  type: 'callout',
                  title: 'አንድነት (Similarity)',
                  text: 'ሁለቱም መረጃን ለማስቀመጥ ያገለግላሉ፣ ሁለቱም ውስጣዊ ሀርድዌር ናቸው (በሲስተም ዩኒት ውስጥ ይገኛሉ)፣ እንዲሁም ከማዘርቦርድ ጋር ይገናኛሉ።'
                }
              ]
            },
            {
              heading: '6. የኮምፒውተር ማቀዝቀዣ (Cooling System)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Cooling System (ማቀዝቀዣ)',
                  text: 'በኮምፒውተር ውስጥ ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ፣ ይህንን ሙቀት ለመቆጣጠርና ኮምፒውተሩን ከጉዳት ለመጠበቅ ማቀዝቀዣ ያስፈልጋል።'
                },
                {
                  type: 'list',
                  title: '3ቱ የኮምፒውተር ማቀዝቀዣ አይነቶች',
                  items: [
                    'የውሀ ማቀዝቀዣ (Water Cooling) — ከፍተኛ ሙቀት የሚያመነጩ ከፍተኛ ኮምፒውተሮች ይጠቀሙታል።',
                    'የአየር ማቀዝቀዣ (Air Cooling / Fan)።',
                    'የሙቀት መምጠጫ (Heat Sink)።'
                  ]
                }
              ]
            }
          ]
        },
        part3: {
          title: 'Unit 2 Practice Exam — Computer Hardware: External & Internal (22 Questions)',
          instructions: 'Answer all questions carefully. Click «የአማርኛ ትርጉም አሳይ» on any question to see the Amharic translation for parent-guided study.',
          trueFalse: [
            {
              id: 'ict2-q1',
              text: 'Computer hardware can work alone without software.',
              amTranslation: 'የኮምፒውተር ሀርድዌር ያለ ሶፍትዌር (መተግበሪያ) ብቻውን ስራ መስራት ይችላል።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ሀርድዌር ያለ ሶፍትዌር ብቻውን ስራ መስራት አይችልም።'
            },
            {
              id: 'ict2-q2',
              text: 'The CPU is the main internal hardware found inside the system unit.',
              amTranslation: 'ሲፒዩ (CPU) በሲስተም ዩኒት ውስጥ የሚገኝ ዋና ውስጣዊ ሀርድዌር ነው።',
              answer: true,
              explanation: 'እውነት ነው፤ CPU በሲስተም ዩኒት ውስጥ የሚገኝ ዋና ውስጣዊ ሀርድዌር ነው።'
            },
            {
              id: 'ict2-q3',
              text: 'A computer virus is a good feature of a computer.',
              amTranslation: 'የኮምፒውተር ቫይረስ የኮምፒውተር መልካም ባህሪ ነው።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ቫይረስ የኮምፒውተር አጥፊ ፕሮግራም/ችግር እንጂ መልካም ባህሪ አይደለም።'
            },
            {
              id: 'ict2-q4',
              text: 'RAM stores data temporarily, and its data disappears when the computer is turned off.',
              amTranslation: 'ራም (RAM) መረጃን በጊዜያዊነት ያስቀምጣል፤ ኮምፒውተሩ ሲጠፋም መረጃው ይጠፋል።',
              answer: true,
              explanation: 'እውነት ነው፤ በራም ላይ የሚቀመጡ መረጃዎች ኮምፒውተሩ ሲጠፋ አብረው ይጠፋሉ።'
            },
            {
              id: 'ict2-q5',
              text: 'The system unit is the box that holds the internal parts of the computer.',
              amTranslation: 'ሲስተም ዩኒት (System Unit) የውስጣዊ አካላት መያዣ ሳጥን ነው።',
              answer: true,
              explanation: 'እውነት ነው፤ ሲስተም ዩኒት የውስጣዊ አካላት መያዣ ሳጥን ነው።'
            }
          ],
          matching: {
            prompt: 'Match each Computer Part in Column A with its correct function in Column B (የኮምፒውተር አካላትን ከተግባራቸው ጋር አዛምድ):',
            columnA: [
              { id: 'ict2-m1', text: 'ALU (Arithmetic Logic Unit)', correctMatch: 'ሐ' },
              { id: 'ict2-m2', text: 'CU (Control Unit)', correctMatch: 'መ' },
              { id: 'ict2-m3', text: 'MU (Memory Unit)', correctMatch: 'ሠ' },
              { id: 'ict2-m4', text: 'Power Supply (ፓወር ሳፕላይ)', correctMatch: 'ለ' },
              { id: 'ict2-m5', text: 'Motherboard (ማዘርቦርድ)', correctMatch: 'ሀ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Holds computer parts together and connects them (heart of the computer)' },
              { letter: 'ለ', text: 'Distributes electric power to each computer part' },
              { letter: 'ሐ', text: 'Performs math and logic operations' },
              { letter: 'መ', text: 'Controls the overall work and commands of the computer' },
              { letter: 'ሠ', text: 'Remembers/holds data that is in process' }
            ],
            explanation: 'ALU → የሂሳብና የሎጂክ ስራ | CU → አጠቃላይ ስራና ትዕዛዝ መቆጣጠር | MU → በሂደት ላይ ያለ መረጃ ማስታወስ | Power Supply → ኃይል ማከፋፈል | Motherboard → አካላትን በአንድ ላይ ማያዝ።'
          },
          multipleChoice: [
            {
              id: 'ict2-q6',
              question: 'Which of the following is an Input Device?',
              amTranslation: 'ከሚከተሉት ውስጥ መረጃ መቀበያ (Input Device) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Printer (ፕሪንተር)' },
                { letter: 'B', text: 'Scanner (ስካነር)' },
                { letter: 'C', text: 'Monitor (ሞኒተር)' },
                { letter: 'D', text: 'Projector (ፕሮጀክተር)' }
              ],
              answer: 'B',
              explanation: 'ስካነር (Scanner) መረጃን ወደ ኮምፒውተር የሚያስገባ Input Device ነው። Printer፣ Monitor እና Projector ደግሞ Output Devices ናቸው።'
            },
            {
              id: 'ict2-q7',
              question: 'Which of the following is an Output Device?',
              amTranslation: 'ከሚከተሉት ውስጥ ውጤት ማሳያ (Output Device) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Mouse (ማውስ)' },
                { letter: 'B', text: 'Keyboard (ኪቦርድ)' },
                { letter: 'C', text: 'Projector (ፕሮጀክተር)' },
                { letter: 'D', text: 'Microphone (ማይክሮፎን)' }
              ],
              answer: 'C',
              explanation: 'ፕሮጀክተር (Projector) ውጤቱን በትልቅ ስክሪን/ግድግዳ ላይ የሚያሳይ Output Device ነው። Mouse፣ Keyboard እና Microphone Input Devices ናቸው።'
            },
            {
              id: 'ict2-q8',
              question: 'Which part of the computer produces high heat and needs a cooling system?',
              amTranslation: 'በኮምፒውተር ውስጥ ከፍተኛ ሙቀት ስለሚያመነጭ የግድ ማቀዝቀዣ የሚያስፈልገው የኮምፒውተር አካል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Keyboard (ኪቦርድ)' },
                { letter: 'B', text: 'Mouse (ማውስ)' },
                { letter: 'C', text: 'CPU (ሲፒዩ)' },
                { letter: 'D', text: 'Monitor (ሞኒተር)' }
              ],
              answer: 'C',
              explanation: 'ከፍተኛ ሙቀት የሚያመነጨው ሀርድዌር CPU ስለሆነ ማቀዝቀዣ ያስፈልገዋል።'
            },
            {
              id: 'ict2-q9',
              question: 'Which of the following is an internal hardware part?',
              amTranslation: 'ከሚከተሉት ውስጥ ውስጣዊ ሀርድዌር (Internal Hardware) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Monitor (ሞኒተር)' },
                { letter: 'B', text: 'Printer (ፕሪንተር)' },
                { letter: 'C', text: 'Motherboard (ማዘርቦርድ)' },
                { letter: 'D', text: 'Scanner (ስካነር)' }
              ],
              answer: 'C',
              explanation: 'ማዘርቦርድ (Motherboard) በሲስተም ዩኒት ውስጥ የሚገኝ ውስጣዊ ሀርድዌር ነው። Monitor፣ Printer እና Scanner ውጫዊ ሀርድዌሮች ናቸው።'
            },
            {
              id: 'ict2-q10',
              question: 'Which of the following is an external hardware part?',
              amTranslation: 'ከሚከተሉት ውስጥ ውጫዊ ሀርድዌር (External Hardware) የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'RAM (ራም)' },
                { letter: 'B', text: 'Power Supply (ፓወር ሳፕላይ)' },
                { letter: 'C', text: 'Printer (ፕሪንተር)' },
                { letter: 'D', text: 'Motherboard (ማዘርቦርድ)' }
              ],
              answer: 'C',
              explanation: 'ፕሪንተር (Printer) ከሲስተም ዩኒት ውጪ የሚገኝ ውጫዊ ሀርድዌር ነው። RAM፣ Power Supply እና Motherboard ውስጣዊ ሀርድዌሮች ናቸው።'
            },
            {
              id: 'ict2-q11',
              question: 'Which of the following is NOT an Output Device?',
              amTranslation: 'ከሚከተሉት ውስጥ ውጤት ማሳያ (Output Device) ያልሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Projector (ፕሮጀክተር)' },
                { letter: 'B', text: 'Monitor (ሞኒተር)' },
                { letter: 'C', text: 'Joystick (ጆይስቲክ)' },
                { letter: 'D', text: 'Speaker (ስፒከር)' }
              ],
              answer: 'C',
              explanation: 'ጆይስቲክ (Joystick) መረጃ መቀበያ (Input) መሳሪያ እንጂ Output Device አይደለም።'
            },
            {
              id: 'ict2-q12',
              question: 'Which of the following is another name for the CPU?',
              amTranslation: 'ከሚከተሉት ውስጥ የሲፒዩ (CPU) ሌላ መጠሪያ ስም የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Hard Disk (ሀርድ ዲስክ)' },
                { letter: 'B', text: 'Microprocessor (ማይክሮ ፕሮሰሰር)' },
                { letter: 'C', text: 'Motherboard (ማዘርቦርድ)' },
                { letter: 'D', text: 'Power Supply (ፓወር ሳፕላይ)' }
              ],
              answer: 'B',
              explanation: 'የCPU ሌሎች መጠሪያ ስሞች የኮምፒውተር አዕምሮ፣ ቺፕ (Chip) እና ማይክሮ ፕሮሰሰር (Microprocessor — MP) ናቸው።'
            },
            {
              id: 'ict2-q13',
              question: 'Which storage part keeps data permanently even when the computer is turned off?',
              amTranslation: 'ኮምፒውተሩ ሲጠፋም መረጃን በቋሚነት የሚያስቀምጠው የቱ ነው?',
              options: [
                { letter: 'A', text: 'RAM (ራም)' },
                { letter: 'B', text: 'Hard Disk (ሀርድ ዲስክ)' },
                { letter: 'C', text: 'CPU (ሲፒዩ)' },
                { letter: 'D', text: 'Monitor (ሞኒተር)' }
              ],
              answer: 'B',
              explanation: 'ሀርድ ዲስክ (Hard Disk) መረጃን በቋሚነት ያስቀምጣል፤ ኮምፒውተሩ ሲጠፋ መረጃው አይጠፋም።'
            },
            {
              id: 'ict2-q14',
              question: 'Which cooling type is used by high-performance computers that produce a lot of heat?',
              amTranslation: 'ከፍተኛ ሙቀት የሚያመነጩ ከፍተኛ ኮምፒውተሮች የሚጠቀሙበት የማቀዝቀዣ አይነት የቱ ነው?',
              options: [
                { letter: 'A', text: 'Water Cooling (የውሀ ማቀዝቀዣ)' },
                { letter: 'B', text: 'Air Cooling / Fan (የአየር ማቀዝቀዣ)' },
                { letter: 'C', text: 'Heat Sink (የሙቀት መምጠጫ)' },
                { letter: 'D', text: 'Flash Cooling (ፍላሽ ማቀዝቀዣ)' }
              ],
              answer: 'A',
              explanation: 'ከፍተኛ ሙቀት የሚያመነጩ ከፍተኛ ኮምፒውተሮች የውሀ ማቀዝቀዣ (Water Cooling) ይጠቀማሉ።'
            }
          ],
          shortAnswer: [
            {
              id: 'ict2-q15',
              type: 'shortAnswer',
              question: 'List three examples of Input Devices and three examples of Output Devices.',
              amTranslation: 'ሶስት የመረጃ መቀበያ (Input) እና ሶስት የውጤት ማሳያ (Output) መሳሪያዎችን ጻፍ።',
              modelAnswer: 'Input: Keyboard, Mouse, Scanner (or Joystick, Microphone, Camera) | Output: Monitor, Printer, Speaker (or Projector)',
              explanation: 'Keyboard፣ Mouse፣ Scanner፣ Joystick፣ Microphone እና Camera Input ሲሆኑ Monitor፣ Printer፣ Projector እና Speaker Output ናቸው።'
            },
            {
              id: 'ict2-q16',
              type: 'shortAnswer',
              question: 'Write the 3 types of computer cooling systems.',
              amTranslation: 'ሶስቱን የኮምፒውተር ማቀዝቀዣ አይነቶች ጻፍ።',
              modelAnswer: '1. Water Cooling (የውሀ ማቀዝቀዣ) 2. Air Cooling / Fan (የአየር ማቀዝቀዣ) 3. Heat Sink (የሙቀት መምጠጫ)',
              explanation: 'ከፍተኛ ሙቀት ከሚያመነጨው CPU ለመጠበቅ እነዚህ 3 የማቀዝቀዣ አይነቶች ያገለግላሉ።'
            },
            {
              id: 'ict2-q17',
              type: 'fillBlank',
              question: '________ is the physical part of the computer, and ________ gives the computer "life".',
              amTranslation: '________ የኮምፒውተሩ አካላዊ ገፅታ ሲሆን ________ ደግሞ ለኮምፒውተሩ «ህይወት» ይሰጠዋል።',
              modelAnswer: 'Hardware (ሀርድዌር) | Software (ሶፍትዌር)',
              explanation: 'ሀርድዌር አካላዊ ገፅታው ሲሆን ሶፍትዌር ደግሞ ለኮምፒውተሩ «ህይወት» ይሰጠዋል።'
            }
          ]
        }
      },
      {
        id: 'ict-ch3',
        number: 3,
        title: 'ክፍል 3፡ የኮምፒውተር ሃርድዌርና የኪቦርድ ቁልፎች (Computer Hardware & Keyboard Keys)',
        pageRange: 'የ1ኛ መንፈቅ ፈተናዎች (ኅዳርና ታኅሣሥ)',
        status: 'ready',
        part1: {
          objectives: [
            'Computer Hardware (የኮምፒውተር ሃርድዌር) ምን እንደሆነ እና በስንት ዋና ክፍሎች (4 ክፍሎች) እንደሚከፈል መግለጽ።',
            'Input Devices (መረጃ መቀበያ አካላት)፣ Processing Unit (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ — CPU)፣ Output Devices (ውጤት መግለጫ አካላት) እና Storage Devices (መረጃ ማከማቻ አካላት)ን ከነምሳሌዎቻቸው መለየት።',
            'የኪቦርድ (Keyboard) ዋና ዋና የቁልፍ ቡድኖችን (Letter Keys, Number Keys, Function Keys F1–F12, Arrow Keys, Special Keys) በቅርጻቸውና በቦታቸው መለየት።',
            'የልዩ ቁልፎችን (Special Keys: Esc, Caps Lock, Windows Key, Enter, Alt) ትክክለኛ ተግባር ማብራራት።'
          ],
          mainTopics: [
            '1. Computer Hardware & Its 4 Main Parts (የኮምፒውተር ሃርድዌርና 4ቱ ዋና ክፍሎቹ)',
            '2. Input, Processing, Output & Storage Devices (መረጃ መቀበያ፣ ማቀነባበሪያ፣ ውጤት መግለጫና ማከማቻ አካላት)',
            '3. Keyboard Key Groups (የኪቦርድ ቁልፍ ቡድኖች — Letter, Number, Function, Arrow & Special Keys)',
            '4. Functions of Important Special Keys (የዋና ዋና ልዩ ቁልፎች ተግባራት — Esc, Caps Lock, Windows, Enter, Alt)'
          ],
          keyTerms: [
            { term: 'Hardware (ሃርድዌር)', definition: 'በዓይን የሚታዩና በእጅ የሚዳሰሱ የኮምፒውተር አካላት ናቸው (በ4 ዋና ክፍሎች ይከፈላሉ፦ Input, Processing, Output, Storage)።' },
            { term: 'Input Devices (መረጃ መቀበያ አካላት)', definition: 'ወደ ኮምፒውተራችን የተለያዩ መረጃዎችን (ጽሑፍ፣ ምስል፣ ድምፅ) ለማስገባት የሚያገለግሉ የሃርድዌር ክፍሎች (Keyboard, Mouse, Scanner, Microphone) ናቸው።' },
            { term: 'Scanner (እስካነር)', definition: 'በወረቀት ላይ ያለን መረጃ (ጽሑፍ ወይም ፎቶ) ወደ ኮምፒውተር ለማስገባት የሚጠቅም የመረጃ መቀበያ (Input) ሃርድዌር ነው።' },
            { term: 'CPU — Central Processing Unit (ሲፒዩ)', definition: 'የኮምፒውተር አንጎልና ትእዛዝ መፈጸሚያ / መረጃ ማቀነባበሪያ (Processing Unit) ክፍል ነው።' },
            { term: 'Output Devices (ውጤት መግለጫ አካላት)', definition: 'በኮምፒውተር የተቀነባበረውን ውጤት ለተጠቃሚው የሚያሳዩ ወይም የሚያሰሙ ክፍሎች (Monitor, Printer, Speaker) ናቸው።' },
            { term: 'Function Keys (የፋንክሽን ቁልፎች)', definition: 'በኪቦርድ አናት ላይ ከ F1 እስከ F12 (F1–F12) ተደርድረው የሚገኙ 12 ቁልፎች ናቸው።' },
            { term: 'Arrow Keys (አሮው / ቀስት ቁልፎች)', definition: 'ጠቋሚውን (Cursor) ወደ ላይ (↑)፣ ወደ ታች (↓)፣ ወደ ግራ (←) እና ወደ ቀኝ (→) ለማንቀሳቀስ የሚያገለግሉ 4 ቁልፎች ናቸው።' },
            { term: 'Special Keys (ልዩ ቁልፎች)', definition: 'ልዩ ትእዛዞችን የሚፈጽሙ የኪቦርድ ቁልፎች (Esc, Caps Lock, Windows Key, Enter, Alt, Ctrl, Shift, Spacebar, Backspace, Delete) ናቸው።' }
          ],
          examHighlights: [
            'የኮምፒውተር ሃርድዌር (Computer Hardware) በ4 ዋና ክፍሎች ይከፈላል (በ6 ይከፈላል የሚለው «ሐሰት» ነው!)፦ Input, Processing, Output, Storage።',
            'Input Devices (መረጃ መቀበያ)፦ Keyboard (ኪቦርድ)፣ Mouse (ማውዝ)፣ Scanner (እስካነር — በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር ያስገባል)፣ Microphone (ማይክሮፎን)።',
            'Output Devices (ውጤት መግለጫ)፦ Monitor (ሞኒተር — ትእዛዝ መፈጸሚያ አይደለም! ውጤት መግለጫ ነው)፣ Printer (ፕሪንተር — በወረቀት ያትማል)፣ Speaker (እስፒከር — ድምፅ ያወጣል)።',
            'Processing Unit (ትእዛዝ መፈጸሚያ)፦ CPU (ሲፒዩ)።',
            'የ4ቱ ልዩ ቁልፎች ዋና ተግባር (በፈተና በተደጋጋሚ የመጣ!)፦ Esc → በስራ ላይ ያለን መመሪያ/ፕሮግራም ለማስቆም | Caps Lock → ፊደልን በካፒታል ለመጻፍ | Windows Key → Start menu ለመክፈት | Enter → በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር።',
            'Alt Key (አልት ቁልፍ) ከሌሎች የኪቦርድ ቁልፎች ጋር በማጣመር መጠቀም የምንችለው ልዩ ቁልፍ ነው (እውነት!)።',
            'ከ F1 እስከ F12 ያሉት ቁልፎች Function Keys (የፋንክሽን ቁልፎች) እንጂ Special Keys (ልዩ ቁልፎች) አይደሉም!'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Computer Hardware & Its 4 Main Parts (የኮምፒውተር ሃርድዌርና 4ቱ ዋና ክፍሎቹ)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Computer Hardware (የኮምፒውተር ሃርድዌር)',
                  text: 'Computer Hardware (ሃርድዌር) ማለት በዓይናችን ማየትና በእጃችን መንካት (መዳሰስ) የምንችላቸው አካላዊ የኮምፒውተር ክፍሎች ናቸው። የኮምፒውተር ሃርድዌር በ4 ዋና ዋና ክፍሎች ይከፈላል፦ (1) Input Devices (መረጃ መቀበያ አካላት)፣ (2) Processing Unit (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ)፣ (3) Output Devices (ውጤት መግለጫ አካላት) እና (4) Storage Devices (መረጃ ማከማቻ አካላት)።'
                },
                {
                  type: 'table',
                  headers: ['Hardware Category (የሃርድዌር ክፍል)', 'Amharic Name (የአማርኛ ስም)', 'Function (ተግባሩ)', 'Examples (ምሳሌዎች)'],
                  rows: [
                    ['1. Input Devices', 'መረጃ መቀበያ አካላት', 'ለኮምፒውተራችን የተለያዩ መረጃዎችን (ጽሑፍ፣ ድምፅ፣ ምስል፣ ትእዛዝ) ለማስገባት ያገለግላሉ።', 'Keyboard (ኪቦርድ), Mouse (ማውዝ), Scanner (እስካነር), Microphone (ማይክሮፎን)'],
                    ['2. Processing Unit', 'ትእዛዝ መፈጸሚያ / ማቀነባበሪያ', 'የገባውን መረጃ ያቀነባብራል፤ ሁሉንም የኮምፒውተር ትእዛዞች ይፈጽማል።', 'CPU — Central Processing Unit (ሲፒዩ)'],
                    ['3. Output Devices', 'ውጤት መግለጫ አካላት', 'የተቀነባበረውን መረጃ (ውጤት) በስክሪን፣ በወረቀት ወይም በድምፅ ለተጠቃሚው ያሳያሉ።', 'Monitor (ሞኒተር), Printer (ፕሪንተር), Speaker (እስፒከር)'],
                    ['4. Storage Devices', 'መረጃ ማከማቻ አካላት', 'መረጃዎችንና ፋይሎችን ለወደፊት አገልግሎት አስቀምጦ ለማቆየት ያገለግላሉ።', 'Hard Disk (ሃርድ ዲስክ), Flash Disk (ፍላሽ ዲስክ), CD/DVD']
                  ]
                },
                {
                  type: 'bilingualList',
                  items: [
                    { en: 'Keyboard (ኪቦርድ) — Input Device', am: 'ፊደላትን፣ ቁጥሮችንና ትእዛዞችን በመተየብ ወደ ኮምፒውተር የምናስገባበት መረጃ መቀበያ አካል ነው።' },
                    { en: 'Mouse (ማውዝ) — Input Device', am: 'በስክሪኑ ላይ ያሉ ነገሮችን ለመምረጥ፣ ለመጠቆምና ለመክፈት (Click/Double-Click) የሚያገለግል መረጃ መቀበያ ነው።' },
                    { en: 'Scanner (እስካነር) — Input Device', am: 'በወረቀት ላይ ያለን ጽሑፍ ወይም ምስል ወደ ኮምፒውተር ውስጥ ለማስገባት የሚጠቅም መረጃ መቀበያ ሃርድዌር ነው።' },
                    { en: 'Microphone (ማይክሮፎን) — Input Device', am: 'ድምፅን ወደ ኮምፒውተር ለማስገባት የሚያገለግል መረጃ መቀበያ ሃርድዌር ነው።' },
                    { en: 'Monitor (ሞኒተር) — Output Device', am: 'ጽሑፍን፣ ሥዕልንና ቪዲዮን በስክሪን ላይ የሚያሳይ ውጤት መግለጫ አካል ነው (ትእዛዝ መፈጸሚያ አይደለም!)።' },
                    { en: 'Printer (ፕሪንተር) — Output Device', am: 'በኮምፒውተር ውስጥ ያለን መረጃ በወረቀት ላይ አትሞ የሚያወጣ ውጤት መግለጫ ሃርድዌር ነው።' },
                    { en: 'Speaker (እስፒከር) — Output Device', am: 'ከኮምፒውተር የሚወጣን ድምፅ (ሙዚቃ፣ ንግግር) የሚያሰማ ውጤት መግለጫ አካል ነው።' }
                  ]
                }
              ]
            },
            {
              heading: '2. Keyboard Key Groups (የኪቦርድ ቁልፍ ቡድኖች)',
              blocks: [
                {
                  type: 'text',
                  text: 'ኪቦርድ (Keyboard) ዋናው የመረጃ ማስገቢያ መሣሪያ ሲሆን በላዩ ላይ ያሉት ቁልፎች በ5 ዋና ዋና ቡድኖች ይከፈላሉ፦ Letter Keys, Number Keys, Function Keys, Arrow Keys እና Special Keys።'
                },
                {
                  type: 'bilingualList',
                  items: [
                    { en: '1. Letter Keys / Alphabet Keys (የፊደል ቁልፎች — A to Z)', am: 'በኪቦርዱ መካከል ላይ በ3 መስመር (QWERTY..., ASDF..., ZXCV...) ተደርድረው የሚገኙ 26 የእንግሊዝኛ ፊደላት ቁልፎች ናቸው። ቃላትንና ዓረፍተ ነገሮችን ለመጻፍ ያገለግላሉ።' },
                    { en: '2. Number Keys (የቁጥር ቁልፎች — 0 to 9)', am: 'ከ0 እስከ 9 ያሉትን ቁጥሮች ለመጻፍ ያገለግላሉ። በኪቦርዱ ላይ በሁለት ቦታ ይገኛሉ፦ (ሀ) ከፊደል ቁልፎች በላይ ባለው አግድም መስመር (1–0) እና (ለ) በኪቦርዱ በስተቀኝ በኩል ባለው የቁጥር ሰሌዳ (Numeric Keypad) ላይ።' },
                    { en: '3. Function Keys (የፋንክሽን ቁልፎች — F1 to F12)', am: 'በኪቦርዱ ከፍተኛው (የላይኛው) መስመር ላይ ከ F1 እስከ F12 ተደርድረው የሚገኙ 12 ቁልፎች ናቸው። እያንዳንዳቸው እንደ ፕሮግራሙ የተለያዩ ፈጣን ትእዛዞችን ይፈጽማሉ።' },
                    { en: '4. Arrow Keys / Navigation Keys (አሮው ቁልፎች — ↑ ↓ ← →)', am: 'ወደ ላይ (Up)፣ ወደ ታች (Down)፣ ወደ ግራ (Left) እና ወደ ቀኝ (Right) የሚያመለክቱ 4 የቀስት ቁልፎች ናቸው። በጽሑፍ ወይም በገጽ ውስጥ ጠቋሚውን (Cursor) ለማንቀሳቀስ ያገለግላሉ።' },
                    { en: '5. Special Keys (ልዩ ቁልፎች)', am: 'ፊደል ወይም ቁጥር ሳይሆኑ ልዩ ተግባር የሚፈጽሙ ቁልፎች ናቸው፦ Esc, Caps Lock, Windows Key, Enter, Alt, Ctrl, Shift, Tab, Spacebar, Backspace, Delete።' }
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: 'በፈተና ላይ የሚያሳስቱ 2 ነጥቦች!',
                  text: '(1) Number Keys (የቁጥር ቁልፎች) በኪቦርድ ላይ በ2 ቦታዎች ይገኛሉ — ከፊደሎቹ በላይ (1–0) እና በቀኝ በኩል (Numeric Keypad)! በሥዕል ቀለም ሲቀባ ሁለቱም መቀባት አለባቸው። (2) F1–F12 «Function Keys» እንጂ «Special Keys» አይደሉም!'
                }
              ]
            },
            {
              heading: '3. Important Special Keys & Their Functions (የዋና ዋና ልዩ ቁልፎች ተግባራት)',
              blocks: [
                {
                  type: 'table',
                  headers: ['Special Key (ልዩ ቁልፍ)', 'Amharic Name', 'Exact Function (ተግባሩ — ለፈተና ወሳኝ!)'],
                  rows: [
                    ['Esc (Escape Key)', 'እስኬፕ ቁልፍ', 'በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም (ለመሰረዝ) ይረዳል። (Stops/cancels a running command or program)'],
                    ['Caps Lock Key', 'ካፕስሎክ ቁልፍ', 'ፊደልን በካፒታል (በአቢይ ፊደል — ABC) ለመጻፍ ያገለግላል። (Used to type letters in CAPITAL)'],
                    ['Windows Key', 'ዊንዶ ቁልፍ', 'Start menu (ስታርት ሜኑ) ለመክፈት ይረዳል። (Opens the Start menu)'],
                    ['Enter Key', 'ኢንተር ቁልፍ', 'በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር (እንዲሁም ትእዛዝ ለማረጋገጥ) ይረዳል። (Starts a new line while typing)'],
                    ['Alt (Alternate Key)', 'አልት ቁልፍ', 'ከሌሎች የኪቦርድ ቁልፎች ጋር በማጣመር (በጥምረት) የተለያዩ አቋራጭ ትእዛዞችን ለመፈጸም እንጠቀምበታለን። (Used in combination with other keys)'],
                    ['Spacebar', 'ስፔስባር', 'በኪቦርድ ላይ ረጅሙ ቁልፍ ሲሆን በቃላት መካከል ክፍተት (Space) ለመተው ያገለግላል።'],
                    ['Backspace / Delete', 'ባክስፔስ / ዲሊት', 'የተሳሳቱ ፊደላትን ወይም ጽሑፎችን ለማጥፋት (ለመሰረዝ) ያገለግላሉ።']
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. የኮምፒውተር ሃርድዌር በስንት ዋና ክፍሎች ይከፈላል? ዘርዝራቸው።',
              answer: 'በ4 ዋና ክፍሎች ይከፈላል (በ6 አይደለም!)፦ (1) Input Devices (መረጃ መቀበያ)፣ (2) Processing Unit / CPU (መረጃ ማቀነባበሪያ / ትእዛዝ መፈጸሚያ)፣ (3) Output Devices (ውጤት መግለጫ) እና (4) Storage Devices (መረጃ ማከማቻ)።'
            },
            {
              question: '2. እነዚህን 4 የኪቦርድ ቁልፎች ከተግባራቸው ጋር አብራራ፦ Esc, Caps Lock, Windows Key, Enter።',
              answer: 'Esc → በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም | Caps Lock → ፊደልን በካፒታል ለመጻፍ | Windows Key → Start menu ለመክፈት | Enter → በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር።'
            },
            {
              question: '3. «Monitor የኮምፒውተር ትእዛዝ መፈጸሚያ ክፍል ነው» እና «በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባው የቱ ነው?» ለሚሉት ጥያቄዎች መልስ ስጥ።',
              answer: 'Monitor ትእዛዝ መፈጸሚያ አይደለም (ሐሰት!) — Monitor ውጤት መግለጫ (Output Device) ነው፤ ትእዛዝ መፈጸሚያው CPU ነው። በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር የሚያስገባው ሃርድዌር Scanner (እስካነር) ነው።'
            }
          ]
        },
        part3: {
          title: 'Unit 3 Practice Exam — Computer Hardware & Keyboard (22 Questions)',
          instructions: 'Answer all questions carefully. Click «የአማርኛ ትርጉም አሳይ» on any question to see the Amharic translation for parent-guided study.',
          trueFalse: [
            {
              id: 'ict3-q1',
              text: 'Input devices are hardware parts used to enter different data into our computer.',
              amTranslation: 'መረጃ መቀበያ አካላት (Input devices) ለኮምፒውተራችን የተለያዩ መረጃዎችን ለማስገባት የሚያገለግሉ ክፍሎች ናቸው።',
              answer: true,
              explanation: 'እውነት ነው፤ Input devices (Keyboard, Mouse, Scanner, Microphone) መረጃን ወደ ኮምፒውተር ለማስገባት ያገለግላሉ።'
            },
            {
              id: 'ict3-q2',
              text: 'Computer hardware components are divided into 6 main parts.',
              amTranslation: 'የኮምፒውተር ሃርድዌር ክፍሎች በ6 ዋና ክፍሎች ይከፈላሉ።',
              answer: false,
              explanation: 'ሐሰት ነው፤ የኮምፒውተር ሃርድዌር በ4 ዋና ክፍሎች (Input, Processing, Output, Storage) ይከፈላል እንጂ በ6 አይደለም።'
            },
            {
              id: 'ict3-q3',
              text: 'We can use the Alt key in combination with other keyboard keys.',
              amTranslation: 'አልት ቁልፍን (Alt key) ከሌሎች የኪቦርድ ቁልፎች ጋር በማጣመር መጠቀም እንችላለን።',
              answer: true,
              explanation: 'እውነት ነው፤ Alt key ከሌሎች ቁልፎች ጋር በጥምረት (ለምሳሌ Alt + F4) የሚሠራ ልዩ ቁልፍ ነው።'
            },
            {
              id: 'ict3-q4',
              text: 'Special keys are the keys arranged from F1 to F12.',
              amTranslation: 'ልዩ ቁልፎች (Special keys) ከ F1 እስከ F12 የተደረደሩ ቁልፎች ናቸው።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ከ F1 እስከ F12 የተደረደሩት ቁልፎች Function Keys (የፋንክሽን ቁልፎች) እንጂ Special Keys አይደሉም።'
            },
            {
              id: 'ict3-q5',
              text: 'The Monitor is the command-executing (processing) unit of a computer.',
              amTranslation: 'ሞኒተር (Monitor) የኮምፒውተር ትእዛዝ መፈጸሚያ (ማቀነባበሪያ) ክፍል ነው።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ሞኒተር ውጤት መግለጫ አካል (Output Device) ነው። ትእዛዝ መፈጸሚያ/ማቀነባበሪያ ክፍሉ CPU (ሲፒዩ) ነው።'
            }
          ],
          matching: {
            prompt: 'Match each Keyboard Key in Column A with its correct function in Column B (የኪቦርድ ቁልፎችን ከጥቅማቸው ጋር አዛምድ):',
            columnA: [
              { id: 'ict3-m1', text: 'Esc Key (እስኬፕ ቁልፍ)', correctMatch: 'ሐ' },
              { id: 'ict3-m2', text: 'Caps Lock Key (ካፕስሎክ ቁልፍ)', correctMatch: 'ለ' },
              { id: 'ict3-m3', text: 'Windows Key (ዊንዶ ቁልፍ)', correctMatch: 'ሀ' },
              { id: 'ict3-m4', text: 'Enter Key (ኢንተር ቁልፍ)', correctMatch: 'መ' },
              { id: 'ict3-m5', text: 'Arrow Keys (አሮው ቁልፎች)', correctMatch: 'ሠ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Opens the Start menu (Start menu ለመክፈት ይረዳል)' },
              { letter: 'ለ', text: 'Types letters in CAPITAL (ፊደልን በካፒታል ለመጻፍ ያገለግላል)' },
              { letter: 'ሐ', text: 'Stops a running command or program (በስራ ላይ ያለን መመሪያ/ፕሮግራም ለማስቆም)' },
              { letter: 'መ', text: 'Starts a new line while typing (በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር)' },
              { letter: 'ሠ', text: 'Moves the cursor Up, Down, Left, Right (ጠቋሚውን ወደ 4 አቅጣጫ ያንቀሳቅሳል)' }
            ],
            explanation: 'Esc → ፕሮግራም/መመሪያ ማስቆም | Caps Lock → በካፒታል መጻፍ | Windows Key → Start menu መክፈት | Enter → አዲስ መስመር መጀመር | Arrow Keys → ወደ ላይ/ታች/ግራ/ቀኝ ማንቀሳቀስ።'
          },
          multipleChoice: [
            {
              id: 'ict3-q6',
              question: 'Which hardware device is used to enter data into a computer (Input Device)?',
              amTranslation: 'መረጃን ወደ ኮምፒውተራችን ለማስገባት የምንጠቀምበት የሃርድዌር ክፍል የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Keyboard (ኪቦርድ)' },
                { letter: 'B', text: 'Mouse (ማውዝ)' },
                { letter: 'C', text: 'Scanner (እስካነር)' },
                { letter: 'D', text: 'All of the above (ሁሉም)' }
              ],
              answer: 'D',
              explanation: 'ኪቦርድ፣ ማውዝ እና እስካነር ሦስቱም መረጃን ወደ ኮምፒውተር የሚያስገቡ Input Devices ስለሆኑ መልሱ «ሁሉም (All)» ነው።'
            },
            {
              id: 'ict3-q7',
              question: 'Which of the following computer hardware parts is an Output Device?',
              amTranslation: 'በኮምፒውተር ላይ ውጤት መግለጫ አካል (Output Device) የሆነው የሃርድዌር ክፍል የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microphone (ማይክሮፎን)' },
                { letter: 'B', text: 'CPU (ሲፒዩ)' },
                { letter: 'C', text: 'Scanner (እስካነር)' },
                { letter: 'D', text: 'Printer (ፕሪንተር)' }
              ],
              answer: 'D',
              explanation: 'ፕሪንተር (Printer) መረጃን በወረቀት ላይ አትሞ የሚያወጣ ውጤት መግለጫ (Output Device) ነው። Microphone እና Scanner Input ሲሆኑ CPU ደግሞ Processing unit ነው።'
            },
            {
              id: 'ict3-q8',
              question: 'Which hardware device is used to enter information from paper into a computer?',
              amTranslation: 'በወረቀት ላይ ያለን መረጃ ወደ ኮምፒውተር ለማስገባት የሚጠቅም የሃርድዌር ክፍል የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Speaker (እስፒከር)' },
                { letter: 'B', text: 'Scanner (እስካነር)' },
                { letter: 'C', text: 'Printer (ፕሪንተር)' },
                { letter: 'D', text: 'Monitor (ሞኒተር)' }
              ],
              answer: 'B',
              explanation: 'እስካነር (Scanner) በወረቀት ላይ ያለን ጽሑፍ ወይም ፎቶ አንብቦ ወደ ኮምፒውተር ውስጥ የሚያስገባ መሣሪያ ነው።'
            },
            {
              id: 'ict3-q9',
              question: 'The keys labelled F1 through F12 at the top of the keyboard are called ________.',
              amTranslation: 'በኪቦርዱ አናት ላይ ከ F1 እስከ F12 ተደርድረው የሚገኙት ቁልፎች ምን ይባላሉ?',
              options: [
                { letter: 'A', text: 'Letter Keys (የፊደል ቁልፎች)' },
                { letter: 'B', text: 'Number Keys (የቁጥር ቁልፎች)' },
                { letter: 'C', text: 'Function Keys (የፋንክሽን ቁልፎች)' },
                { letter: 'D', text: 'Arrow Keys (አሮው ቁልፎች)' }
              ],
              answer: 'C',
              explanation: 'ከ F1 እስከ F12 ያሉት 12 ቁልፎች Function Keys (የፋንክሽን ቁልፎች) ይባላሉ።'
            },
            {
              id: 'ict3-q10',
              question: 'Which key is used to type English letters in CAPITAL (uppercase)?',
              amTranslation: 'ፊደላትን በካፒታል (በአቢይ ፊደል) ለመጻፍ የሚያገለግለው ቁልፍ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Esc Key' },
                { letter: 'B', text: 'Caps Lock Key' },
                { letter: 'C', text: 'Enter Key' },
                { letter: 'D', text: 'Windows Key' }
              ],
              answer: 'B',
              explanation: 'Caps Lock ቁልፍን ስንጫን የምንጽፋቸው ፊደላት ሁሉ በካፒታል (A, B, C...) ይጻፋሉ።'
            },
            {
              id: 'ict3-q11',
              question: 'Which key helps us open the Start Menu on the computer?',
              amTranslation: 'በኮምፒውተር ላይ Start Menu ለመክፈት የሚረዳው ቁልፍ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Windows Key' },
                { letter: 'B', text: 'Spacebar' },
                { letter: 'C', text: 'Esc Key' },
                { letter: 'D', text: 'Backspace' }
              ],
              answer: 'A',
              explanation: 'Windows Key (ዊንዶ ቁልፍ) Start menu ለመክፈት ያገለግላል።'
            },
            {
              id: 'ict3-q12',
              question: 'Which part of the computer is the Processing (command-executing) Unit?',
              amTranslation: 'የኮምፒውተር ትእዛዝ መፈጸሚያ (መረጃ ማቀነባበሪያ) ክፍል የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Monitor' },
                { letter: 'B', text: 'Printer' },
                { letter: 'C', text: 'CPU' },
                { letter: 'D', text: 'Mouse' }
              ],
              answer: 'C',
              explanation: 'CPU (Central Processing Unit) የኮምፒውተር አንጎልና ትእዛዝ መፈጸሚያ ክፍል ነው።'
            },
            {
              id: 'ict3-q13',
              question: 'Which of the following is an Output Device that produces sound?',
              amTranslation: 'ከሚከተሉት ውስጥ ድምፅ የሚያወጣ ውጤት መግለጫ አካል (Output Device) የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microphone' },
                { letter: 'B', text: 'Speaker' },
                { letter: 'C', text: 'Keyboard' },
                { letter: 'D', text: 'Scanner' }
              ],
              answer: 'B',
              explanation: 'Speaker (እስፒከር) ድምፅን ወደ ውጭ የሚያወጣ Output Device ነው። Microphone ደግሞ ድምፅ የሚያስገባ Input Device ነው።'
            },
            {
              id: 'ict3-q14',
              question: 'Where are the Number Keys (0–9) located on a standard desktop keyboard?',
              amTranslation: 'በመደበኛ የኮምፒውተር ኪቦርድ ላይ የቁጥር ቁልፎች (Number Keys 0–9) የት ቦታ ይገኛሉ?',
              options: [
                { letter: 'A', text: 'Only above the letter keys' },
                { letter: 'B', text: 'Only on the right numeric keypad' },
                { letter: 'C', text: 'Both above the letter keys AND on the right numeric keypad' },
                { letter: 'D', text: 'At the bottom row' }
              ],
              answer: 'C',
              explanation: 'የቁጥር ቁልፎች በሁለት ቦታ ይገኛሉ፦ ከፊደሎቹ በላይ ባለው መስመር እና በቀኝ በኩል ባለው Numeric Keypad ላይ!'
            },
            {
              id: 'ict3-q15',
              question: 'Which key stops or cancels a running command or program?',
              amTranslation: 'በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም የሚረዳው ቁልፍ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Enter Key' },
                { letter: 'B', text: 'Esc Key' },
                { letter: 'C', text: 'Caps Lock Key' },
                { letter: 'D', text: 'Spacebar' }
              ],
              answer: 'B',
              explanation: 'Esc (Escape) ቁልፍ በስራ ላይ ያለን መመሪያ ወይም ፕሮግራም ለማስቆም ይረዳል።'
            },
            {
              id: 'ict3-q16',
              question: 'Which key is used to start a new line while typing text?',
              amTranslation: 'በጽሑፍ ሥራ ወቅት አዲስ መስመር ለመጀመር የሚረዳው ቁልፍ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Enter Key' },
                { letter: 'B', text: 'Esc Key' },
                { letter: 'C', text: 'Alt Key' },
                { letter: 'D', text: 'Windows Key' }
              ],
              answer: 'A',
              explanation: 'Enter (ኢንተር) ቁልፍ በጽሑፍ ሥራ ወቅት ወደ አዲስ መስመር ለመውረድ ያገለግላል።'
            },
            {
              id: 'ict3-q17',
              question: 'Which of the following is NOT an Output Device?',
              amTranslation: 'ከሚከተሉት ውስጥ ውጤት መግለጫ አካል (Output Device) ያልሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Monitor' },
                { letter: 'B', text: 'Printer' },
                { letter: 'C', text: 'Speaker' },
                { letter: 'D', text: 'Mouse' }
              ],
              answer: 'D',
              explanation: 'Mouse (ማውዝ) መረጃ መቀበያ (Input Device) እንጂ Output Device አይደለም።'
            }
          ],
          shortAnswer: [
            {
              id: 'ict3-q18',
              type: 'shortAnswer',
              question: 'List the 4 main categories of Computer Hardware.',
              amTranslation: '4ቱን ዋና የኮምፒውተር ሃርድዌር ክፍሎች ዘርዝር።',
              modelAnswer: '1. Input Devices (መረጃ መቀበያ) 2. Processing Unit / CPU (መረጃ ማቀነባበሪያ) 3. Output Devices (ውጤት መግለጫ) 4. Storage Devices (መረጃ ማከማቻ)',
              explanation: 'የኮምፒውተር ሃርድዌር በእነዚህ 4 ዋና ክፍሎች ይመደባል።'
            },
            {
              id: 'ict3-q19',
              type: 'fillBlank',
              question: 'The four directional keys (↑, ↓, ←, →) on a keyboard are called ________ keys, and the keys from A to Z are called ________ keys.',
              amTranslation: 'አራቱ የቀስት ቁልፎች (↑, ↓, ←, →) _____ ቁልፎች ሲባሉ፣ ከ A እስከ Z ያሉት _____ ቁልፎች ይባላሉ።',
              modelAnswer: 'Arrow (አሮው) | Letter / Alphabet (የፊደል)',
              explanation: '↑ ↓ ← → Arrow keys ሲባሉ A–Z ደግሞ Letter keys (የፊደል ቁልፎች) ይባላሉ።'
            },
            {
              id: 'ict3-q20',
              type: 'shortAnswer',
              question: 'Give 3 examples of Input Devices and 2 examples of Output Devices.',
              amTranslation: '3 የመረጃ መቀበያ (Input) እና 2 የውጤት መግለጫ (Output) ሃርድዌር ምሳሌዎችን ጻፍ።',
              modelAnswer: 'Input: Keyboard, Mouse, Scanner (or Microphone) | Output: Monitor, Printer (or Speaker)',
              explanation: 'Keyboard, Mouse, Scanner, Microphone Input ሲሆኑ Monitor, Printer, Speaker Output ናቸው።'
            }
          ]
        }
      },
      {
        id: 'ict-ch4',
        number: 4,
        title: 'ክፍል 4፡ ሶፍትዌርና የማይክሮሶፍት ኦፊስ ፕሮግራሞች (Software & MS Office Programs)',
        pageRange: 'የ2ኛ መንፈቅ ፈተናዎች (የካቲትና መጋቢት)',
        status: 'ready',
        part1: {
          objectives: [
            'Software (ሶፍትዌር) ምን እንደሆነና በ2ቱ ዋና ዓይነቶቹ (System Software እና Application Software) መካከል ያለውን ልዩነት በግልጽ መለየት።',
            'የSystem Software (ሲስተም ሶፍትዌር — ለምሳሌ Windows Vista, Windows 7/10) እና የApplication Software (አፕሊኬሽን ሶፍትዌር — MS Word, PowerPoint, Excel, Access) ምሳሌዎችንና ጥቅማቸውን መዘርዘር።',
            '4ቱን ዋና የMicrosoft Office ፕሮግራሞች (MS Word, MS PowerPoint, MS Excel, MS Access) ከትክክለኛ የአማርኛ ስማቸውና ተግባራቸው ጋር ማዛመድ።',
            'Microsoft Office Wordን የመክፈቻ 4 ደረጃዎች (Start → All Programs → Microsoft Office → Microsoft Office Word) በቅደም ተከተል መጻፍ።',
            'በSave እና Save As መካከል ያለውን ልዩነት እና ማሻሻያ የተደረገበትን ፋይል በኪቦርድ የማስቀመጫ አቋራጭ ትእዛዝ (Ctrl + S) መለየት።'
          ],
          mainTopics: [
            '1. System Software vs. Application Software (ሲስተም ሶፍትዌር እና አፕሊኬሽን ሶፍትዌር)',
            '2. The 4 Main Microsoft Office Programs (4ቱ ዋና የማይክሮሶፍት ኦፊስ ፕሮግራሞች — Word, PowerPoint, Excel, Access)',
            '3. Steps to Open Microsoft Office Word (MS Word የአከፋፈት ቅደም ተከተል)',
            '4. Save vs. Save As & Keyboard Shortcut Ctrl + S (ፋይል ማስቀመጥ — Save፣ Save As እና Ctrl + S)'
          ],
          keyTerms: [
            { term: 'Software (ሶፍትዌር)', definition: 'ሃርድዌርን የሚያንቀሳቅሱና የተለያዩ ሥራዎችን የምንሠራባቸው በእጅ የማይዳሰሱ የኮምፒውተር ፕሮግራሞች ናቸው።' },
            { term: 'System Software (ሲስተም ሶፍትዌር)', definition: 'ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ (ለማስነሳትና ለመቆጣጠር) የምንጠቀምበት ሶፍትዌር ነው (ምሳሌ፦ Windows Vista, Windows 10)።' },
            { term: 'Application Software (አፕሊኬሽን ሶፍትዌር)', definition: 'ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ ሥራዎችን (ጽሑፍ፣ ሂሳብ፣ አቀራረብ) ለመሥራት የምንጠቀምበት ሶፍትዌር ነው (ምሳሌ፦ MS Word, PowerPoint, Excel, Access)።' },
            { term: 'Microsoft Office Word', definition: 'የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Word Processing Program) — በጽሑፍ ላይ የተመሠረቱ መረጃዎችን ለማዘጋጀትና ለማስተካከል ያገለግላል።' },
            { term: 'Microsoft Office PowerPoint', definition: 'የአቀራረብ ፕሮግራም (Presentation Program) — መረጃን በአንድ ጊዜ ለብዙ ሰዎች ለማቅረብ ያገለግላል።' },
            { term: 'Microsoft Office Excel', definition: 'የቀመር ፕሮግራም (Spreadsheet Program) — ሂሳባዊ ስሌቶችን ለመተግበርና አኃዛዊ መረጃን ወደ ግራፍ ለመለወጥ ያገለግላል።' },
            { term: 'Microsoft Office Access', definition: 'የዳታ ቤዝ ፕሮግራም (Database Program) — መረጃን በተቀናጀ መልኩ ለማስቀመጥ፣ ተራ ለማስያዝ (Sort) እና ለመፈለግ (Search) ያገለግላል።' },
            { term: 'Save As (ሴቭ አዝ)', definition: 'መረጃን (ፋይልን) ለመጀመሪያ ጊዜ ስምና ቦታ ሰጥቶ ለማስቀመጥ የሚረዳ ትእዛዝ ነው።' },
            { term: 'Save / Ctrl + S (ሴቭ)', definition: 'ቀድሞ በተቀመጠ ፋይል ላይ ማሻሻያ የተደረገበትን መረጃ ለወደፊት ለማስቀመጥ የሚረዳ ትእዛዝ ነው።' }
          ],
          examHighlights: [
            'ጥንቃቄ (በፈተና ላይ በግልባጭ ይጠየቃል!)፦ ኮምፒውተርን ለሥራ ዝግጁ የሚያደርገው System Software (ለምሳሌ Windows Vista) ነው፤ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው Application Software (MS Word, PowerPoint, Excel, Access) ነው!',
            '4ቱ የMS Office ፕሮግራሞች፦ Word = የጽሑፍ አቀናባሪ (ጽሑፍ ማዘጋጀት/ማስተካከል) | PowerPoint = የአቀራረብ ፕሮግራም (በአንድ ጊዜ ለብዙ ሰዎች ማቅረብ) | Excel = የቀመር ፕሮግራም (ሂሳባዊ ስሌት + አኃዛዊ መረጃን ወደ ግራፍ መለወጥ) | Access = የዳታ ቤዝ ፕሮግራም (መረጃን በተቀናጀ መልኩ ማስቀመጥ + ተራ ማስያዝ + መፈለግ)።',
            'MS Word የአከፋፈት 4 ደረጃዎች፦ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word።',
            'ጥንቃቄ (Save vs Save As በፈተና በግልባጭ ይጠየቃል!)፦ Save As → መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ | Save (Ctrl + S) → ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ!',
            'የኪቦርድ አቋራጭ ትእዛዝ፦ Ctrl + S = Save (ማሻሻያ የተደረገበትን መረጃ በኪቦርድ ለማስቀመጥ)። (Ctrl + A = Select All, Ctrl + Z = Undo, Ctrl + X = Cut)'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. System Software vs. Application Software (ሲስተም ሶፍትዌር እና አፕሊኬሽን ሶፍትዌር)',
              blocks: [
                {
                  type: 'definition',
                  term: 'Computer Software (የኮምፒውተር ሶፍትዌር)',
                  text: 'Software (ሶፍትዌር) ማለት ኮምፒውተሩ ምን መሥራት እንዳለበት የሚነግሩት ፕሮግራሞችና መመሪያዎች ስብስብ ነው። ሶፍትዌር በ2 ዋና ዋና ክፍሎች ይከፈላል፦ System Software (ሲስተም ሶፍትዌር) እና Application Software (አፕሊኬሽን ሶፍትዌር)።'
                },
                {
                  type: 'table',
                  headers: ['Software Type (የሶፍትዌር ዓይነት)', 'Amharic Name', 'When & Why We Use It (መቼና ለምን እንጠቀመዋለን?)', 'Examples (ምሳሌዎች)'],
                  rows: [
                    ['System Software', 'ሲስተም ሶፍትዌር', 'ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ (ለማስነሳትና ሃርድዌሩን ለመቆጣጠር) እንጠቀምበታለን።', 'Windows Vista (ዊንዶ ቪስታ), Windows XP, Windows 7, Windows 10, Windows 11, Linux'],
                    ['Application Software', 'አፕሊኬሽን ሶፍትዌር', 'ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ የዕለት ተዕለት ሥራዎችን ለመሥራት እንጠቀምበታለን።', 'Microsoft Office Word, Microsoft Office PowerPoint, Microsoft Office Excel, Microsoft Office Access']
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: 'የእውነት/ሐሰት ወጥመድ — ተጠንቀቅ!',
                  text: 'በፈተና ላይ፦ «አፕሊኬሽን ሶፍትዌር ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ ያገለግላል» ቢል ሐሰት ነው! «ሲስተም ሶፍትዌር ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ እንጠቀምበታለን» ቢልም ሐሰት ነው! ትክክለኛው፦ System Software = ለሥራ ዝግጁ የሚያደርግ | Application Software = ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው!'
                }
              ]
            },
            {
              heading: '2. The 4 Main Microsoft Office Programs (4ቱ ዋና የማይክሮሶፍት ኦፊስ ፕሮግራሞች)',
              blocks: [
                {
                  type: 'text',
                  text: 'የMicrosoft Office ፕሮግራሞች ሁሉም ከApplication Software (አፕሊኬሽን ሶፍትዌር) ውስጥ ይመደባሉ። እያንዳንዳቸው የራሳቸው የተለየ የአማርኛ ስያሜና ዋና ተግባር አላቸው፦'
                },
                {
                  type: 'table',
                  headers: ['Program Name (English)', 'Amharic Category Name (የአማርኛ ስም)', 'Key Functions (ዋና ዋና ጥቅሞቹ — ለፈተና ወሳኝ!)'],
                  rows: [
                    ['Microsoft Office Word', 'የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Word Processing)', '• በጽሑፍ ላይ የተመሠረቱ ሥራዎችንና መረጃዎችን ለማዘጋጀትና ለማስተካከል (ደብዳቤ፣ ኖት፣ ፈተና፣ መጽሐፍ) እንጠቀምበታለን።'],
                    ['Microsoft Office PowerPoint', 'የአቀራረብ ፕሮግራም (Presentation Program)', '• መረጃዎችን በአንድ ጊዜ ለብዙ ሰዎች በስላይድ መልክ ለማቅረብ እንጠቀምበታለን።'],
                    ['Microsoft Office Excel', 'የቀመር ፕሮግራም (Spreadsheet Program)', '• ሂሳባዊ ስሌቶችን (መደመር፣ መቀነስ፣ ማባዛት፣ አማካይ) ለመተግበር ይረዳል።\n• አኃዛዊ (የቁጥር) መረጃን ወደ ግራፍ (Graph/Chart) ለመለወጥ እንጠቀምበታለን።'],
                    ['Microsoft Office Access', 'የዳታ ቤዝ ፕሮግራም (Database Program)', '• መረጃን በተቀናጀ መልኩ ለማስቀመጥ ይረዳል።\n• መረጃን ተራ ለማስያዝ (Sort) እንዲሁም በፍጥነት ለመፈለግ (Search) እንጠቀምበታለን።']
                  ]
                }
              ]
            },
            {
              heading: '3. Steps to Open Microsoft Office Word (MS Word የአከፋፈት ቅደም ተከተል)',
              blocks: [
                {
                  type: 'list',
                  ordered: true,
                  items: [
                    'Step 1: Click Start (በስክሪኑ ግራ-ታች የሚገኘውን Start ቁልፍ መጫን)።',
                    'Step 2: Click All Programs (ከተከፈተው ዝርዝር All Programs የሚለውን መምረጥ)።',
                    'Step 3: Click Microsoft Office (ከፕሮግራሞቹ ውስጥ Microsoft Office የሚለውን መምረጥ)።',
                    'Step 4: Click Microsoft Office Word (Microsoft Office Word የሚለውን በመጫን መክፈት)።'
                  ]
                },
                {
                  type: 'callout',
                  tone: 'info',
                  title: 'አጭር የፈተና አጻጻፍ (4ቱን ደረጃዎች በቅደም ተከተል)',
                  text: 'Start → All Programs → Microsoft Office → Microsoft Office Word። ይህ ጥያቄ በ2ኛ መንፈቅ የካቲት ፈተና ላይ በአጭር መልስ (2 ነጥብ) የመጣ ወሳኝ ጥያቄ ነው!'
                }
              ]
            },
            {
              heading: '4. Saving Files: Save vs. Save As & Ctrl + S (ፋይል ማስቀመጥ — Save፣ Save As እና Ctrl + S)',
              blocks: [
                {
                  type: 'bilingualList',
                  items: [
                    { en: 'Save As (ሴቭ አዝ — For the FIRST time)', am: 'አዲስ የሠራነውን መረጃ ለመጀመሪያ ጊዜ (ስም ሰጥተንና የሚቀመጥበትን ቦታ መርጠን) ለማስቀመጥ የሚረዳ ትእዛዝ ነው።' },
                    { en: 'Save (ሴቭ — For an EDITED/UPDATED file)', am: 'ቀድሞ በተቀመጠ መረጃ ላይ ማሻሻያ (ለውጥ) የተደረገበትን መረጃ ለወደፊት ለማስቀመጥ የሚረዳ ትእዛዝ ነው።' },
                    { en: 'Ctrl + S (Keyboard Shortcut for Save)', am: 'ኪቦርድን በመጠቀም ማሻሻያ የተደረገበትን መረጃ ለወደፊት በፍጥነት ለማስቀመጥ የሚረዳ የኪቦርድ አቋራጭ ትእዛዝ ነው።' },
                    { en: 'Other Shortcuts (ለልዩነት ማወቂያ)', am: 'Ctrl + A = ሁሉንም መምረጥ (Select All) | Ctrl + Z = ወደ ኋላ መመለስ (Undo) | Ctrl + X = ቆርጦ ማንሳት (Cut)።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. በSystem Software እና Application Software መካከል ያለውን ልዩነት ከነምሳሌው ግለጽ።',
              answer: 'System Software (ለምሳሌ Windows Vista, Windows 10) ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ ያገለግላል። Application Software (ለምሳሌ MS Word, PowerPoint, Excel, Access) ደግሞ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የተለያዩ ሥራዎችን ለመሥራት ያገለግላል።'
            },
            {
              question: '2. የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራምን (Microsoft Office Word) የአከፋፈት ቅደም ተከተል ጻፍ።',
              answer: '1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word።'
            },
            {
              question: '3. በSave እና Save As መካከል ያለው ልዩነት ምንድን ነው? ማሻሻያ የተደረገበትን መረጃ በኪቦርድ ለማስቀመጥ የምንጠቀመው ትእዛዝ ምንድን ነው?',
              answer: 'Save As መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ ሲያገለግል፣ Save ደግሞ ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ ያገለግላል። የኪቦርድ አቋራጭ ትእዛዙ Ctrl + S ነው።'
            }
          ]
        },
        part3: {
          title: 'Unit 4 Practice Exam — Software & MS Office (22 Questions)',
          instructions: 'Answer all questions carefully. Click «የአማርኛ ትርጉም አሳይ» on any question to see the Amharic translation for parent-guided study.',
          trueFalse: [
            {
              id: 'ict4-q1',
              text: 'We use Application Software to make a computer ready for work.',
              amTranslation: 'አፕሊኬሽን ሶፍትዌርን ኮምፒውተርን ለሥራ ዝግጁ ለማድረግ እንጠቀምበታለን።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ኮምፒውተርን ለሥራ ዝግጁ የሚያደርገው System Software (ሲስተም ሶፍትዌር) ነው።'
            },
            {
              id: 'ict4-q2',
              text: 'We use System Software after the computer is already ready for work.',
              amTranslation: 'ሲስተም ሶፍትዌርን ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ እንጠቀምበታለን።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ የምንጠቀመው Application Software (አፕሊኬሽን ሶፍትዌር) ነው።'
            },
            {
              id: 'ict4-q3',
              text: '"Save" is the command used to save a document for the very first time.',
              amTranslation: 'Save መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ የሚረዳ ትእዛዝ ነው።',
              answer: false,
              explanation: 'ሐሰት ነው፤ መረጃን ለመጀመሪያ ጊዜ ለማስቀመጥ የሚረዳው «Save As» ሲሆን «Save» ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ ነው።'
            },
            {
              id: 'ict4-q4',
              text: '"Save As" is the command used to save an edited/updated existing file.',
              amTranslation: 'Save As ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ የሚረዳ ትእዛዝ ነው።',
              answer: false,
              explanation: 'ሐሰት ነው፤ ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ የሚረዳው «Save» (Ctrl + S) ነው። «Save As» ለመጀመሪያ ጊዜ (ወይም በአዲስ ስም) ለማስቀመጥ ነው።'
            },
            {
              id: 'ict4-q5',
              text: 'We can save an edited document using the keyboard.',
              amTranslation: 'ኪቦርድን በመጠቀም ማሻሻያ የተደረገበትን መረጃ ማስቀመጥ እንችላለን።',
              answer: true,
              explanation: 'እውነት ነው፤ በኪቦርድ ላይ «Ctrl + S»ን በመጫን ማሻሻያ የተደረገበትን መረጃ ማስቀመጥ እንችላለን።'
            }
          ],
          matching: {
            prompt: 'Match each Microsoft Office Program in Column A with its function in Column B (የአፕሊኬሽን ሶፍትዌሮችን ከጥቅሞቻቸው ጋር አዛምድ):',
            columnA: [
              { id: 'ict4-m1', text: 'Microsoft Office Word', correctMatch: 'ሐ' },
              { id: 'ict4-m2', text: 'Microsoft Office PowerPoint', correctMatch: 'ሀ' },
              { id: 'ict4-m3', text: 'Microsoft Office Excel', correctMatch: 'መ' },
              { id: 'ict4-m4', text: 'Microsoft Office Access', correctMatch: 'ለ' },
              { id: 'ict4-m5', text: 'Windows Vista', correctMatch: 'ሠ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Presents information to many people at once (በአንድ ጊዜ ለብዙ ሰዎች መረጃ ለማቅረብ)' },
              { letter: 'ለ', text: 'Stores information in an organized way (መረጃን በተቀናጀ መልኩ ለማስቀመጥ)' },
              { letter: 'ሐ', text: 'Prepares text-based documents (በጽሑፍ ላይ የተመሠረቱ መረጃዎችን ለማዘጋጀት)' },
              { letter: 'መ', text: 'Performs mathematical calculations (ሂሳባዊ ስሌቶችን ለመተግበር)' },
              { letter: 'ሠ', text: 'System software that prepares the computer for work (ኮምፒውተርን ለሥራ ዝግጁ የሚያደርግ ሲስተም ሶፍትዌር)' }
            ],
            explanation: 'Word → ጽሑፍ ማዘጋጀት | PowerPoint → ለብዙ ሰዎች ማቅረብ | Excel → ሂሳባዊ ስሌት | Access → በተቀናጀ መልኩ ማስቀመጥ | Windows Vista → ሲስተም ሶፍትዌር።'
          },
          multipleChoice: [
            {
              id: 'ict4-q6',
              question: 'Which of the following is classified under System Software?',
              amTranslation: 'ከሚከተሉት ውስጥ ከሲስተም ሶፍትዌር (System Software) ውስጥ የሚመደበው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microsoft Office PowerPoint' },
                { letter: 'B', text: 'Microsoft Office Word' },
                { letter: 'C', text: 'Windows Vista' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'C',
              explanation: 'Windows Vista (ዊንዶ ቪስታ) ኮምፒውተርን ለሥራ ዝግጁ የሚያደርግ System Software ነው። MS Word እና PowerPoint Application Software ናቸው።'
            },
            {
              id: 'ict4-q7',
              question: 'Which program do we use to prepare and edit text-based works?',
              amTranslation: 'በጽሑፍ ላይ የተመሠረቱ ሥራዎችን ለማዘጋጀትና ለማስተካከል የምንጠቀምበት ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Spreadsheet Program (የቀመር ፕሮግራም)' },
                { letter: 'B', text: 'Word Processing & Publishing Program (የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም)' },
                { letter: 'C', text: 'Presentation Program (የአቀራረብ ፕሮግራም)' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'B',
              explanation: 'የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም (Microsoft Office Word) በጽሑፍ ላይ የተመሠረቱ ሥራዎችን ለማዘጋጀትና ለማስተካከል ያገለግላል።'
            },
            {
              id: 'ict4-q8',
              question: 'Which program do we use to present information to many people at once?',
              amTranslation: 'በአንድ ጊዜ ለብዙ ሰዎች መረጃዎችን ለማቅረብ የምንጠቀምበት ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Presentation Program (የአቀራረብ ፕሮግራም — PowerPoint)' },
                { letter: 'B', text: 'Word Processing Program (የጽሑፍ አቀናባሪ — Word)' },
                { letter: 'C', text: 'Spreadsheet Program (የቀመር ፕሮግራም — Excel)' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'A',
              explanation: 'የአቀራረብ ፕሮግራም (Microsoft Office PowerPoint) መረጃን በአንድ ጊዜ ለብዙ ሰዎች ለማቅረብ ያገለግላል።'
            },
            {
              id: 'ict4-q9',
              question: 'Which of the following is classified under Application Software?',
              amTranslation: 'ከሚከተሉት ውስጥ ከአፕሊኬሽን ሶፍትዌር (Application Software) ውስጥ የሚመደበው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microsoft Office PowerPoint' },
                { letter: 'B', text: 'Microsoft Office Word' },
                { letter: 'C', text: 'Microsoft Office Excel' },
                { letter: 'D', text: 'All of the above (ሁሉም)' }
              ],
              answer: 'D',
              explanation: 'PowerPoint፣ Word እና Excel ሦስቱም Application Software ስለሆኑ መልሱ «ሁሉም (All)» ነው።'
            },
            {
              id: 'ict4-q10',
              question: 'Which keyboard shortcut is used to save an edited document for future use?',
              amTranslation: 'ኪቦርድ በመጠቀም ማሻሻያ የተደረገበትን መረጃ ለወደፊት ለማስቀመጥ የሚረዳ ትእዛዝ የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Ctrl + S' },
                { letter: 'B', text: 'Ctrl + A' },
                { letter: 'C', text: 'Ctrl + Z' },
                { letter: 'D', text: 'Ctrl + X' }
              ],
              answer: 'A',
              explanation: '«Ctrl + S» ማሻሻያ የተደረገበትን መረጃ ለማስቀመጥ (Save) የሚረዳ የኪቦርድ አቋራጭ ትእዛዝ ነው።'
            },
            {
              id: 'ict4-q11',
              question: 'Which program do we use to convert numerical data into a graph (chart)?',
              amTranslation: 'አኃዛዊ መረጃን ወደ ግራፍ (Graph) ለመለወጥ የምንጠቀምበት ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Presentation Program (የአቀራረብ ፕሮግራም)' },
                { letter: 'B', text: 'Spreadsheet Program (የቀመር ፕሮግራም — MS Excel)' },
                { letter: 'C', text: 'Database Program (የዳታ ቤዝ ፕሮግራም — MS Access)' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'B',
              explanation: 'የቀመር ፕሮግራም (Microsoft Office Excel) ሂሳባዊ ስሌቶችን ለመሥራትና አኃዛዊ መረጃን ወደ ግራፍ ለመለወጥ ያገለግላል።'
            },
            {
              id: 'ict4-q12',
              question: 'Which program allows us to sort (order) and search information easily?',
              amTranslation: 'መረጃን ተራ ማስያዝ (Sort) እንዲሁም መፈለግ (Search) የምንችልበት ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Spreadsheet Program (የቀመር ፕሮግራም)' },
                { letter: 'B', text: 'Presentation Program (የአቀራረብ ፕሮግራም)' },
                { letter: 'C', text: 'Database Program (የዳታ ቤዝ ፕሮግራም — MS Access)' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'C',
              explanation: 'የዳታ ቤዝ ፕሮግራም (Microsoft Office Access) መረጃን በተቀናጀ መልኩ ለማስቀመጥ፣ ተራ ለማስያዝና ለመፈለግ ያገለግላል።'
            },
            {
              id: 'ict4-q13',
              question: 'What is the FIRST step when opening Microsoft Office Word via the Start menu?',
              amTranslation: 'Microsoft Office Wordን ስንከፍት የመጀመሪያው እርምጃ (Step 1) ምንድን ነው?',
              options: [
                { letter: 'A', text: 'Click Start' },
                { letter: 'B', text: 'Click Microsoft Office' },
                { letter: 'C', text: 'Click All Programs' },
                { letter: 'D', text: 'Press Ctrl + S' }
              ],
              answer: 'A',
              explanation: 'ቅደም ተከተሉ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word ስለሆነ የመጀመሪያው እርምጃ Start ነው።'
            },
            {
              id: 'ict4-q14',
              question: 'Which command should we choose when saving a brand-new file for the FIRST time?',
              amTranslation: 'አዲስ ፋይል ለመጀመሪያ ጊዜ ስናስቀምጥ የምንመርጠው ትእዛዝ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Save As' },
                { letter: 'B', text: 'Ctrl + X' },
                { letter: 'C', text: 'Ctrl + Z' },
                { letter: 'D', text: 'Esc' }
              ],
              answer: 'A',
              explanation: 'ፋይልን ለመጀመሪያ ጊዜ ስምና ቦታ ሰጥተን ለማስቀመጥ «Save As» እንጠቀማለን።'
            },
            {
              id: 'ict4-q15',
              question: 'Which Microsoft Office program is known as the "Word Processing & Publishing Program"?',
              amTranslation: '«የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም» ተብሎ የሚጠራው የማይክሮሶፍት ኦፊስ ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microsoft Office Excel' },
                { letter: 'B', text: 'Microsoft Office Access' },
                { letter: 'C', text: 'Microsoft Office Word' },
                { letter: 'D', text: 'Microsoft Office PowerPoint' }
              ],
              answer: 'C',
              explanation: 'Microsoft Office Word የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራም ይባላል።'
            },
            {
              id: 'ict4-q16',
              question: 'Which Microsoft Office program is used mainly for mathematical calculations?',
              amTranslation: 'በዋናነት ሂሳባዊ ስሌቶችን ለመተግበር የሚያገለግለው የማይክሮሶፍት ኦፊስ ፕሮግራም የቱ ነው?',
              options: [
                { letter: 'A', text: 'Microsoft Office Word' },
                { letter: 'B', text: 'Microsoft Office PowerPoint' },
                { letter: 'C', text: 'Microsoft Office Excel' },
                { letter: 'D', text: 'Windows Vista' }
              ],
              answer: 'C',
              explanation: 'Microsoft Office Excel (የቀመር ፕሮግራም) ሂሳባዊ ስሌቶችን ለመተግበርና ግራፍ ለመሥራት ያገለግላል።'
            },
            {
              id: 'ict4-q17',
              question: 'What is the THIRD step in opening Microsoft Office Word?',
              amTranslation: 'Microsoft Office Wordን ለመክፈት ሦስተኛው እርምጃ (Step 3) ምንድን ነው?',
              options: [
                { letter: 'A', text: 'Start' },
                { letter: 'B', text: 'All Programs' },
                { letter: 'C', text: 'Microsoft Office' },
                { letter: 'D', text: 'Microsoft Office Word' }
              ],
              answer: 'C',
              explanation: 'ቅደም ተከተሉ 1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word ነው።'
            }
          ],
          shortAnswer: [
            {
              id: 'ict4-q18',
              type: 'shortAnswer',
              question: 'Write the 4 steps to open Microsoft Office Word in the correct order.',
              amTranslation: 'የጽሑፍ አቀናባሪና የሕትመት ሥራ ፕሮግራምን (MS Word) የአከፋፈት ቅደም ተከተል በ4 ደረጃ ጻፍ።',
              modelAnswer: '1. Start → 2. All Programs → 3. Microsoft Office → 4. Microsoft Office Word',
              explanation: 'እነዚህ 4 ደረጃዎች በቅደም ተከተል ሲከናወኑ Microsoft Office Word ይከፈታል።'
            },
            {
              id: 'ict4-q19',
              type: 'fillBlank',
              question: '________ software prepares the computer for work (e.g., Windows Vista), whereas ________ software is used after the computer is ready for work (e.g., MS Word).',
              amTranslation: '_____ ሶፍትዌር ኮምፒውተርን ለሥራ ዝግጁ ሲያደርግ (ምሳሌ Windows Vista)፣ _____ ሶፍትዌር ኮምፒውተር ለሥራ ዝግጁ ከሆነ በኋላ እንጠቀምበታለን።',
              modelAnswer: 'System (ሲስተም) | Application (አፕሊኬሽን)',
              explanation: 'System Software ኮምፒውተርን ለሥራ ዝግጁ ያደርጋል፤ Application Software ደግሞ ከዚያ በኋላ ሥራ ለመሥራት ያገለግላል።'
            },
            {
              id: 'ict4-q20',
              type: 'shortAnswer',
              question: 'Explain the difference between Save and Save As, and state the keyboard shortcut for Save.',
              amTranslation: 'በSave እና Save As መካከል ያለውን ልዩነት ግለጽ፤ የSave የኪቦርድ አቋራጭ ትእዛዝንም ጻፍ።',
              modelAnswer: 'Save As saves a document for the FIRST time (with name/location); Save saves an EDITED/UPDATED document. Keyboard shortcut for Save: Ctrl + S.',
              explanation: 'Save As ለመጀመሪያ ጊዜ ለማስቀመጥ፣ Save (Ctrl + S) ደግሞ ማሻሻያ የተደረገበትን ለማስቀመጥ ያገለግላል።'
            }
          ]
        }
      },
    ]
  });
})();
