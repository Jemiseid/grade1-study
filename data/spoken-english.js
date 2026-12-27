(function () {
  'use strict';

  window.GRADE3_APP.registerBook({
    id: 'spoken-english',
    order: 8,
    category: 'bonus',
    isBilingual: true,
    title: 'Spoken English (የንግግር እንግሊዝኛ)',
    englishTitle: 'Grade 3 Spoken English',
    subtitle: 'ተጨማሪ ትምህርት — 3ኛ ክፍል (እንግሊዝኛ + አማርኛ)',
    sourcePdf: 'Test,exam and worksheet/Grade_3_Spoken_English_Study_Notes_&_Practice_Exam_የ3ኛ_ክፍል_Spoken.pdf',
    icon: '🗣️',
    color: '#0e7490',
    totalPages: 11,
    chapters: [
      {
        id: 'spoken-u1',
        number: 1,
        title: 'ምዕራፍ 1፡ ራስን ማስተዋወቅ እና ስለ ቤተሰብ መናገር (Self-Introduction & Family)',
        englishTitle: 'Unit 1: Self-Introduction & Talking About Family',
        pageRange: 'ገጽ 1–4',
        status: 'ready',
        tocSubtopics: [
          '1. Self-Introduction Sample (ራስን ማስተዋወቅ ሙና)',
          '2. Dialogues: Ahmed & Abdi / Ahmed & Haron (የምልልስ ልምምድ)',
          '3. Talking About Family & 14 Family Relationship Terms (ስለ ቤተሰብ እና 14 የዝምድና መጠሪያዎች)'
        ],
        part1: {
          objectives: [
            'Introduce yourself fluently in English (name, age, grade, school, family, talent, favorite food/drink/subject/color, and future dream). (ራስህን/ራስሽን በእንግሊዝኛ በግልጽ ማስተዋወቅ።)',
            'Practice introductory dialogues using "How do you do?", "Nice to meet you", and "Nice to meet you too." (የመተዋወቂያ ምልልሶችን መለማመድ።)',
            'Ask and answer questions about your family members and how you help them at home. (ስለ ቤተሰብ መጠየቅና መመለስ።)',
            'Identify and memorize all 14 English family relationship words (Nephew, Niece, Cousin, Brother-in-law, Sister-in-law, etc.). (14ቱን የቤተሰብ ዝምድና ቃላት በትክክል መለየት።)'
          ],
          mainTopics: [
            'Self-Introduction Sample — ራስን ማስተዋወቅ ሙና (Ahmed Muhammed)',
            'Dialogue Practice 1 & 2 — የምልልስ ልምምድ (Ahmed & Abdi / Ahmed & Haron)',
            'Talking About Family — ስለ ቤተሰብ መናገር (Questions & Answers)',
            '14 Family Relationship Words — 14 የቤተሰብ ዝምድና መጠሪያዎች'
          ],
          keyTerms: [
            { term: 'Self-Introduction — ራስን ማስተዋወቅ', definition: 'Telling others your name, age, grade, school, family, hobbies, and future dream. (ስምን፣ ዕድሜን፣ ክፍልን፣ ቤተሰብንና ፍላጎትን ለሌሎች መናገር።)' },
            { term: 'How do you do? — እንደምን አለህ/አለሽ?', definition: 'A polite formal expression used when meeting someone for the first time; the correct reply is also "How do you do?". (ለመጀመሪያ ጊዜ ስንተዋወቅ የሚባል፤ ምላሹም ራሱ "How do you do?" ነው።)' },
            { term: 'Nephew / Niece — የወንድም ወይም የእህት ልጅ', definition: 'Nephew = Your brother\'s or sister\'s son (ወንድ ልጅ) | Niece = Your brother\'s or sister\'s daughter (ሴት ልጅ)።' },
            { term: 'Cousin — የአጎት / የአክስት ልጅ', definition: 'Your uncle\'s son or daughter, or your aunt\'s son or daughter. (የአጎት ወይም የአክስት ወንድ/ሴት ልጅ።)' },
            { term: 'Brother-in-law / Sister-in-law — አማች / ምራት', definition: 'Brother-in-law = Your sister\'s husband (የእህት ባል) | Sister-in-law = Your brother\'s wife (የወንድም ሚስት)።' }
          ],
          examHighlights: [
            'When someone says "How do you do?", the exact correct reply is "How do you do?" (NOT "Yes, I do" or "I am nine years old")! (ለ«How do you do?» ትክክለኛ ምላሹ ራሱ «How do you do?» ነው።)',
            'Reply to "Nice to meet you." → "Nice to meet you too." (ስለተዋወቅኩህ ደስ ብሎኛል → እኔም ደስ ብሎኛል።)',
            'Key Family Words often tested on exams: Brother\'s son = Nephew | Sister\'s daughter = Niece | Uncle\'s son / Aunt\'s daughter = Cousin | Brother\'s wife = Sister-in-law | Sister\'s husband = Brother-in-law.',
            'Grandparent/Grandchild terms: Father\'s/Mother\'s father = Grandfather | Father\'s/Mother\'s mother = Grandmother | Son\'s son = Grandson | Daughter\'s daughter = Granddaughter.',
            'Uncle = Brother of someone\'s mother/father (አጎት) | Aunt = Sister of someone\'s father/mother (አክስት)።'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Self-Introduction Sample (ራስን ማስተዋወቅ ሙና)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Full Self-Introduction Sentences (ሙሉ ራስን የማስተዋወቂያ ዓረፍተ ነገሮች)',
                  items: [
                    { en: 'Good morning everyone. Let me introduce myself.', am: 'እንደምን አደራችሁ ሁላችሁም። ራሴን ላስተዋውቃችሁ።' },
                    { en: 'My name is Ahmed Muhammed. I am nine years old.', am: 'ስሜ አህመድ መሀመድ ይባላል። ዕድሜዬ ዘጠኝ ዓመት ነው።' },
                    { en: 'I am a grade three student. I am from Iqra / Umma Academy.', am: 'የሦስተኛ ክፍል ተማሪ ነኝ። የመጣሁት ከኢቅራ / ኡማ አካዳሚ ነው።' },
                    { en: 'I live with my family. There are five family members: my father, mother, brother, sister, and me.', am: 'የምኖረው ከቤተሰቤ ጋር ነው። አምስት የቤተሰብ አባላት አሉን፤ አባቴ፣ እናቴ፣ ወንድሜ፣ እህቴ እና እኔ።' },
                    { en: 'I am a happy and friendly student. My talent is speaking and singing. I can also play football.', am: 'ደስተኛና ተግባቢ ተማሪ ነኝ። ተሰጥኦዬ መናገርና መዘመር ነው። እግር ኳስ መጫወትም እችላለሁ።' },
                    { en: 'I usually go to school by school bus.', am: 'ብዙውን ጊዜ ወደ ትምህርት ቤት የምሄደው በትምህርት ቤት አውቶቡስ (ሰርቪስ) ነው።' },
                    { en: 'My favorite food is bread and chicken. My favorite drink is milk. I dislike lemon.', am: 'የምወደው ምግብ ዳቦና ዶሮ ነው። የምወደው መጠጥ ወተት ነው። ሎሚ አልወድም።' },
                    { en: 'My favorite subject is Spoken English because I want to communicate with English native speakers.', am: 'የምወደው ትምህርት Spoken English ነው፤ ምክንያቱም እንግሊዝኛ አፍ መፍቻ ቋንቋቸው ከሆኑ ሰዎች ጋር መግባባት እፈልጋለሁ።' },
                    { en: 'In my free time, I play football with my friends and watch cartoon movies.', am: 'በትርፍ ጊዜዬ ከጓደኞቼ ጋር እግር ኳስ እጫወታለሁ እንዲሁም የካርቱን ፊልሞችን አያለሁ።' },
                    { en: 'My favorite color is blue. I have a blue school bag. In the future, I want to be a doctor. Thank you for listening.', am: 'የምወደው ቀለም ሰማያዊ ነው። ሰማያዊ ቦርሳ አለኝ። ወደፊት ዶክተር መሆን እፈልጋለሁ። ስላዳመጣችሁኝ አመሰግናለሁ።' }
                  ]
                }
              ]
            },
            {
              heading: '2. Dialogue Practice 1 & 2 (የምልልስ ልምምድ — አህመድ፣ አብዲና ሀሩን)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Dialogue 1: Ahmed and Abdi (አህመድ እና አብዲ)',
                  items: [
                    { en: 'Ahmed: How do you do? → Abdi: How do you do?', am: 'አህመድ፡ እንደምን አለህ? → አብዲ፡ እንደምን አለህ? (ለመጀመሪያ ጊዜ ሲተዋወቁ)' },
                    { en: 'Ahmed: What is your name? → Abdi: My name is Abdi, and you?', am: 'አህመድ፡ ስምህ ማን ይባላል? → አብዲ፡ ስሜ አብዲ ይባላል፣ ያንተስ?' },
                    { en: 'Ahmed: What grade are you in? → Abdi: I am a grade three student.', am: 'አህመድ፡ ስንተኛ ክፍል ነህ? → አብዲ፡ የሦስተኛ ክፍል ተማሪ ነኝ።' },
                    { en: 'Ahmed: How old are you? → Abdi: I am nine years old.', am: 'አህመድ፡ ዕድሜህ ስንት ነው? → አብዲ፡ ዘጠኝ ዓመቴ ነው።' },
                    { en: 'Ahmed: Is football your favorite game? → Abdi: Yes! How do you know? → Ahmed: Because you wear a football jersey.', am: 'አህመድ፡ እግር ኳስ የምትወደው ጨዋታ ነው? → አብዲ፡ አዎ! እንዴት አወቅክ? → አህመድ፡ የእግር ኳስ ማሊያ ለብሰሃል።' },
                    { en: 'Ahmed: Nice to meet you. → Abdi: Nice to meet you too.', am: 'አህመድ፡ ስለተዋወቅኩህ ደስ ብሎኛል። → አብዲ፡ እኔም ስለተዋወቅኩህ ደስ ብሎኛል።' }
                  ]
                }
              ]
            },
            {
              heading: '3. Talking About Family & All 14 Family Relationship Words (ስለ ቤተሰብና 14 የዝምድና ቃላት)',
              blocks: [
                {
                  type: 'table',
                  title: 'All 14 Family Relationship Terms (ሁሉም 14 የቤተሰብ ዝምድና መጠሪያዎች)',
                  headers: ['English Explanation (ገለጻ)', 'Family Word (ቃል)', 'Amharic Meaning (ትርጉም)'],
                  rows: [
                    ['Your brother\'s son is your...', 'Nephew', 'የወንድም/የእህት ወንድ ልጅ'],
                    ['Your sister\'s daughter is your...', 'Niece', 'የእህት/የወንድም ሴት ልጅ'],
                    ['Your father\'s and mother\'s son is your...', 'Brother', 'ወንድም'],
                    ['Your mother\'s and father\'s daughter is your...', 'Sister', 'እህት'],
                    ['Your uncle\'s son is your...', 'Cousin', 'የአጎት/የአክስት ወንድ ልጅ'],
                    ['Your aunt\'s daughter is your...', 'Cousin', 'የአክስት/የአጎት ሴት ልጅ'],
                    ['Your brother\'s wife is your...', 'Sister-in-law', 'የወንድም ሚስት (ምራት)'],
                    ['Your sister\'s husband is your...', 'Brother-in-law', 'የእህት ባል (አማች)'],
                    ['A son of someone\'s son is a...', 'Grandson', 'የልጅ ወንድ ልጅ'],
                    ['A daughter of someone\'s daughter is a...', 'Granddaughter', 'የልጅ ሴት ልጅ'],
                    ['A brother of someone\'s mother/father is an...', 'Uncle', 'አጎት'],
                    ['A sister of someone\'s father/mother is an...', 'Aunt', 'አክስት'],
                    ['A father of someone\'s father/mother is a...', 'Grandfather', 'ወንድ አያት'],
                    ['A mother of someone\'s mother/father is a...', 'Grandmother', 'ሴት አያት']
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Talking About Family Questions (ስለ ቤተሰብ መጠያየቂያ ጥያቄዎች)',
                  items: [
                    { en: 'Do you have a big or small family? — I have a big family.', am: 'ትልቅ ወይስ ትንሽ ቤተሰብ አለህ? — ትልቅ ቤተሰብ አለኝ።' },
                    { en: 'How many brothers and sisters do you have? — I have one brother and two sisters.', am: 'ስንት ወንድሞችና እህቶች አሉህ? — አንድ ወንድምና ሁለት እህቶች አሉኝ።' },
                    { en: 'How do you help your family at home? — I help my family by washing the dishes and looking after the house.', am: 'ቤት ውስጥ ቤተሰብህን እንዴት ትረዳለህ? — ሳህን በማጠብና ቤት በመጠበቅ እረዳለሁ።' },
                    { en: 'Why is your family important to you? — Because they provide good things and support me to learn.', am: 'ቤተሰብህ ለአንተ ለምን አስፈላጊ ነው? — ጥሩ ነገሮችን ስለሚያሟሉልኝና እንድማር ስለሚደግፉኝ።' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Fill in the correct family word: (a) Your sister\'s daughter is your ___. (b) Your uncle\'s son is your ___. (c) Your brother\'s wife is your ___. (d) A sister of someone\'s father is an ___. (e) A mother of someone\'s mother is a ___.',
              answer: '(a) Niece (የእህት ሴት ልጅ) | (b) Cousin (የአጎት ልጅ) | (c) Sister-in-law (የወንድም ሚስት) | (d) Aunt (አክስት) | (e) Grandmother (ሴት አያት)።'
            },
            {
              question: '2. Complete the dialogue: Ahmed: Good morning, Haron. → Haron: (1) ___, Ahmed. Ahmed: What grade are you in? → Haron: (2) ___. Ahmed: How old are you? → Haron: (3) ___.',
              answer: '(1) Good morning | (2) I am a grade three (3) student. | (3) I am nine years old.'
            }
          ]
        },
        part3: {
          title: 'Unit 1 Practice Exam (Self-Introduction & Family)',
          instructions: 'Answer all 20 English questions. Click «ትርጉም አሳይ» anytime for Amharic help!',
          trueFalse: [
            { id: 'sp1-tf1', text: 'Your brother\'s son is called your nephew.', amTranslation: 'የወንድምህ ወንድ ልጅ «Nephew» ይባላል።', answer: true, explanation: 'ትክክል! የወንድም ወይም የእህት ወንድ ልጅ Nephew ይባላል።' },
            { id: 'sp1-tf2', text: 'When someone asks "How do you do?", the correct reply is "I am nine years old."', amTranslation: 'አንድ ሰው «How do you do?» ሲል ትክክለኛው መልስ «I am nine years old.» ነው።', answer: false, explanation: 'ሐሰት! ለ«How do you do?» የሚሰጠው ትክክለኛ ምላሽ ራሱ «How do you do?» ነው።' },
            { id: 'sp1-tf3', text: 'Your sister\'s husband is your brother-in-law.', amTranslation: 'የእህትህ ባል «Brother-in-law» ይባላል።', answer: true, explanation: 'ትክክል! Brother-in-law ማለት የእህት ባል (አማች) ነው።' },
            { id: 'sp1-tf4', text: 'Your aunt\'s daughter is called your niece.', amTranslation: 'የአክስትህ ሴት ልጅ «Niece» ትባላለች።', answer: false, explanation: 'ሐሰት! የአክስት ወይም የአጎት ልጅ «Cousin» ይባላል፤ Niece የእህት/የወንድም ሴት ልጅ ነች።' },
            { id: 'sp1-tf5', text: 'A brother of someone\'s mother or father is an uncle.', amTranslation: 'የእናት ወይም የአባት ወንድም «Uncle» (አጎት) ይባላል።', answer: true, explanation: 'ትክክል! Uncle ማለት አጎት ነው።' }
          ],
          matching: {
            prompt: 'Match each family description in Column A with the correct family word in Column B.',
            columnA: [
              { id: 'sp1-ma1', text: '1. Your sister\'s daughter', correctMatch: 'ሐ' },
              { id: 'sp1-ma2', text: '2. Your brother\'s wife', correctMatch: 'ሀ' },
              { id: 'sp1-ma3', text: '3. A son of someone\'s son', correctMatch: 'ሠ' },
              { id: 'sp1-ma4', text: '4. Your uncle\'s son', correctMatch: 'ለ' },
              { id: 'sp1-ma5', text: '5. A father of someone\'s father', correctMatch: 'መ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Sister-in-law' },
              { letter: 'ለ', text: 'Cousin' },
              { letter: 'ሐ', text: 'Niece' },
              { letter: 'መ', text: 'Grandfather' },
              { letter: 'ሠ', text: 'Grandson' }
            ],
            explanation: 'Sister\'s daughter = Niece | Brother\'s wife = Sister-in-law | Son\'s son = Grandson | Uncle\'s son = Cousin | Father\'s father = Grandfather።'
          },
          multipleChoice: [
            {
              id: 'sp1-mc1',
              question: 'Your brother\'s son is your __________.',
              amTranslation: 'የወንድምህ ወንድ ልጅ ____ህ ነው።',
              options: [
                { letter: 'A', text: 'Niece' },
                { letter: 'B', text: 'Cousin' },
                { letter: 'C', text: 'Nephew' },
                { letter: 'D', text: 'Uncle' }
              ],
              answer: 'C',
              explanation: 'የወንድም ወንድ ልጅ Nephew ይባላል።'
            },
            {
              id: 'sp1-mc2',
              question: 'Your sister\'s husband is your __________.',
              amTranslation: 'የእህትህ ባል ____ህ ነው።',
              options: [
                { letter: 'A', text: 'Brother-in-law' },
                { letter: 'B', text: 'Sister-in-law' },
                { letter: 'C', text: 'Grandfather' },
                { letter: 'D', text: 'Nephew' }
              ],
              answer: 'A',
              explanation: 'የእህት ባል Brother-in-law (አማች) ይባላል።'
            },
            {
              id: 'sp1-mc3',
              question: 'When someone asks you "How do you do?", what is the correct response?',
              amTranslation: 'አንድ ሰው «How do you do?» ሲልህ ትክክለኛው ምላሽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'I am nine years old.' },
                { letter: 'B', text: 'How do you do?' },
                { letter: 'C', text: 'Yes, I do.' },
                { letter: 'D', text: 'No, I don\'t.' }
              ],
              answer: 'B',
              explanation: 'ለ«How do you do?» የሚሰጠው መደበኛ ምላሽ ራሱ «How do you do?» ነው።'
            },
            {
              id: 'sp1-mc4',
              question: 'A sister of someone\'s father or mother is an __________.',
              amTranslation: 'የአባት ወይም የእናት እህት ____ ትባላለች።',
              options: [
                { letter: 'A', text: 'Uncle' },
                { letter: 'B', text: 'Aunt' },
                { letter: 'C', text: 'Niece' },
                { letter: 'D', text: 'Grandmother' }
              ],
              answer: 'B',
              explanation: 'Aunt ማለት አክስት (የአባት ወይም የእናት እህት) ነው።'
            },
            {
              id: 'sp1-mc5',
              question: 'What is the correct reply to "Nice to meet you."?',
              amTranslation: 'ለ«Nice to meet you.» (ስለተዋወቅኩህ ደስ ብሎኛል) ትክክለኛው ምላሽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'I am a grade 3 student.' },
                { letter: 'B', text: 'Nice to meet you too.' },
                { letter: 'C', text: 'My name is Ahmed.' },
                { letter: 'D', text: 'I dislike lemon.' }
              ],
              answer: 'B',
              explanation: '«Nice to meet you too.» ማለት «እኔም ስለተዋወቅኩህ ደስ ብሎኛል።» ማለት ነው።'
            },
            {
              id: 'sp1-mc6',
              question: 'A daughter of someone\'s daughter is a __________.',
              amTranslation: 'የሴት ልጅ ሴት ልጅ ____ ትባላለች።',
              options: [
                { letter: 'A', text: 'Grandson' },
                { letter: 'B', text: 'Grandmother' },
                { letter: 'C', text: 'Granddaughter' },
                { letter: 'D', text: 'Sister' }
              ],
              answer: 'C',
              explanation: 'Granddaughter ማለት የልጅ ሴት ልጅ ነው።'
            },
            {
              id: 'sp1-mc7',
              question: 'In Ahmed\'s self-introduction, why is Spoken English his favorite subject?',
              amTranslation: 'በአህመድ ራስን ማስተዋወቂያ ውስጥ Spoken Englishን የሚወደው ለምንድን ነው?',
              options: [
                { letter: 'A', text: 'Because he wants to communicate with English native speakers.' },
                { letter: 'B', text: 'Because he dislikes milk.' },
                { letter: 'C', text: 'Because he wants to buy a blue bag.' },
                { letter: 'D', text: 'None of the above' }
              ],
              answer: 'A',
              explanation: 'እንግሊዝኛ አፍ መፍቻ ቋንቋቸው ከሆኑ ሰዎች ጋር ለመግባባት ስለሚፈልግ ነው።'
            },
            {
              "id": "spoken-u1-mc-new1",
              "question": "Your uncle's wife is your __________.",
              "options": [
                {
                  "letter": "A",
                  "text": "Aunt"
                },
                {
                  "letter": "B",
                  "text": "Niece"
                },
                {
                  "letter": "C",
                  "text": "Sister"
                },
                {
                  "letter": "D",
                  "text": "Cousin"
                }
              ],
              "answer": "A",
              "explanation": "Your uncle's wife is your aunt."
            },
            {
              "id": "spoken-u1-mc-new2",
              "question": "Your mother's brother is your __________.",
              "options": [
                {
                  "letter": "A",
                  "text": "Uncle"
                },
                {
                  "letter": "B",
                  "text": "Nephew"
                },
                {
                  "letter": "C",
                  "text": "Father"
                },
                {
                  "letter": "D",
                  "text": "Grandfather"
                }
              ],
              "answer": "A",
              "explanation": "Your mother's brother is your uncle."
            },
          ],
          shortAnswer: [
            {
              id: 'sp1-sa1',
              type: 'fillBlank',
              question: 'Your brother\'s wife is your __________ and your uncle\'s son is your __________.',
              amTranslation: 'የወንድምህ ሚስት ____ ሲሆን የአጎትህ ወንድ ልጅ ____ ነው።',
              modelAnswer: 'Sister-in-law / Cousin',
              explanation: 'Sister-in-law = የወንድም ሚስት፤ Cousin = የአጎት/የአክስት ልጅ።'
            },
            {
              id: 'sp1-sa2',
              type: 'shortAnswer',
              question: 'How do you answer the question "What grade are you in?"',
              amTranslation: '«What grade are you in?» (ስንተኛ ክፍል ነህ?) ለሚለው ጥያቄ እንዴት ትመልሳለህ?',
              modelAnswer: 'I am a grade three (3) student.',
              explanation: '«I am a grade three student.» = «የሦስተኛ ክፍል ተማሪ ነኝ።»'
            },
            {
              id: 'sp1-sa3',
              type: 'shortAnswer',
              question: 'Write two ways you help your family at home (from Unit 1 notes).',
              amTranslation: 'በምዕራፍ 1 ኖት መሠረት ቤተሰብህን ቤት ውስጥ የምትረዳባቸውን 2 መንገዶች ጻፍ።',
              modelAnswer: 'By washing the dishes and by looking after the house.',
              explanation: 'ሳህን በማጠብ (washing the dishes) እና ቤት በመጠበቅ (looking after the house)።'
            }
          ]
        }
      },
      {
        id: 'spoken-u2',
        number: 2,
        title: 'ምዕራፍ 2፡ ሰላምታ መለዋወጥ (Greeting)',
        englishTitle: 'Unit 2: Greeting (Formal & Informal)',
        pageRange: 'ገጽ 4–6',
        status: 'ready',
        tocSubtopics: [
          '1. Formal vs. Informal Greeting Rules (መደበኛና ኢ-መደበኛ ሰላምታ)',
          '2. Formal & Informal Greeting Expressions (የሰላምታ አገላለጾች)',
          '3. Formal Dialogue (Teacher & Sumeya) & Informal Dialogue (Nejat & Sumeya)'
        ],
        part1: {
          objectives: [
            'Distinguish between Formal Greetings (መደበኛ ሰላምታ) and Informal Greetings (ኢ-መደበኛ ሰላምታ).',
            'Know whom to greet formally (elders, teachers, doctors, strangers) and informally (friends, classmates, family).',
            'Use all 5 formal greeting expressions and all 5 informal greeting expressions correctly in dialogues.'
          ],
          mainTopics: [
            'When to use Formal vs. Informal Greeting — መደበኛ እና ኢ-መደበኛ ሰላምታ መቼ እንጠቀማለን?',
            '5 Formal Greeting Expressions — 5 መደበኛ የሰላምታ አገላለጾች',
            '5 Informal Greeting Expressions — 5 ኢ-መደበኛ የሰላምታ አገላለጾች',
            'Formal Dialogue (Teacher & Sumeya) & Informal Dialogue (Nejat & Sumeya)'
          ],
          keyTerms: [
            { term: 'Formal Greeting — መደበኛ ሰላምታ', definition: 'Polite greetings used for elders (አዛውንቶች), teachers (መምህራን), doctors (ዶክተሮች), and people we don\'t know well (በደንብ ለማናውቃቸው ሰዎች)።' },
            { term: 'Informal Greeting — ኢ-መደበኛ ሰላምታ', definition: 'Friendly greetings used for friends (ጓደኞች), classmates (የክፍል ጓደኞች), family (ቤተሰብ), and people we know well (በደንብ ለምናውቃቸው)።' },
            { term: 'Good morning / afternoon / evening', definition: 'Formal time-based greetings: Morning (ጠዋት) / Afternoon (ከሰዓት) / Evening (ምሽት)።' },
            { term: 'What\'s up? / Hi / Hey / Hello', definition: 'Common informal greetings used with friends and classmates. (ለጓደኞች የሚውሉ ኢ-መደበኛ ሰላምታዎች።)' }
          ],
          examHighlights: [
            'Formal Greeting is for: Elders, Teachers, Doctors, School Directors, and Strangers (someone we don\'t know well).',
            'Informal Greeting is for: Friends, Classmates, Family, and People we know well.',
            '5 Formal Expressions: Good morning, Good afternoon, Good evening, How are you?, How do you do? (first time meeting!).',
            '5 Informal Expressions: Hi, Hey, Hello, What\'s up? (What is up?), Hello guys.',
            'Important phrase from Teacher & Sumeya dialogue: "Here you are." = «ይኸውልዎት።» (ዕቃ ስንሰጥ የምንለው)!'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Formal vs. Informal Greetings (መደበኛ እና ኢ-መደበኛ ሰላምታ)',
              blocks: [
                {
                  type: 'table',
                  title: 'Formal vs. Informal Greeting Comparison (ንጽጽር)',
                  headers: ['Type (ዓይነት)', 'Used With (ለማን ይውላል?)', 'Expressions (አገላለጾች)'],
                  rows: [
                    ['Formal Greeting (መደበኛ ሰላምታ)', 'Elders (አዛውንቶች), Teachers (መምህራን), Doctors (ዶክተሮች), Strangers (ለማናውቃቸው ሰዎች)', 'Good morning (እንደምን አደሩ)\nGood afternoon (እንደምን ዋሉ)\nGood evening (እንደምን አመሹ)\nHow are you? (እንዴት ነዎት?)\nHow do you do? (ለመጀመሪያ ጊዜ ስንገናኝ)'],
                    ['Informal Greeting (ኢ-መደበኛ ሰላምታ)', 'Friends (ጓደኞች), Classmates (የክፍል ጓደኞች), Family (ቤተሰብ), People we know well', 'Hi (ሃይ)\nHey (ሄይ)\nHello (ሄሎ)\nWhat\'s up? / What is up? (ምን አዲስ ነገር አለ?)\nHello guys (ሄሎ ጓደኞቼ)']
                  ]
                }
              ]
            },
            {
              heading: '2. Formal & Informal Greeting Dialogues (የሰላምታ ምልልሶች)',
              blocks: [
                {
                  type: 'bilingualList',
                  title: 'Formal Dialogue: Teacher and Sumeya (መደበኛ ምልልስ — መምህር እና ሱመያ)',
                  items: [
                    { en: 'Teacher: Good morning, Sumeya. → Sumeya: Good morning, teacher.', am: 'መምህር፡ እንደምን አደርሽ ሱመያ። → ሱመያ፡ እንደምን አደሩ መምህር።' },
                    { en: 'Teacher: How are you? → Sumeya: I am fine. How are you?', am: 'መምህር፡ እንዴት ነሽ? → ሱመያ፡ ደህና ነኝ። እርስዎስ እንዴት ነዎት?' },
                    { en: 'Teacher: Did you finish your homework? → Sumeya: Yes, I finished it yesterday.', am: 'መምህር፡ የቤት ሥራሽን ጨርሰሻል? → ሱመያ፡ አዎ፣ ትናንት ጨርሼዋለሁ።' },
                    { en: 'Teacher: Oh, bring your exercise book. → Sumeya: Here you are.', am: 'መምህር፡ ጥሩ፣ ደብተርሽን አምጪ። → ሱመያ፡ ይኸውልዎት።' },
                    { en: 'Teacher: Thank you. Have a nice day. → Sumeya: Good day, teacher.', am: 'መምህር፡ አመሰግናለሁ። መልካም ቀን ይሁንልሽ። → ሱመያ፡ መልካም ቀን መምህር።' }
                  ]
                },
                {
                  type: 'bilingualList',
                  title: 'Informal Dialogue: Nejat and Sumeya (ኢ-መደበኛ ምልልስ — ነጃት እና ሱመያ)',
                  items: [
                    { en: 'Nejat: Hi, Sumeya. → Sumeya: Hi, Nejat.', am: 'ነጃት፡ ሃይ ሱመያ። → ሱመያ፡ ሃይ ነጃት።' },
                    { en: 'Nejat: How are you? → Sumeya: I\'m good, and you?', am: 'ነጃት፡ እንዴት ነሽ? → ሱመያ፡ ደህና ነኝ፣ አንቺስ?' },
                    { en: 'Nejat: I\'m going to the playground. Do you want to go with me? → Sumeya: Sure, I want to go with you. Let\'s go!', am: 'ነጃት፡ ወደ መጫወቻ ሜዳ እየሄድኩ ነው። ከእኔ ጋር መሄድ ትፈልጊያለሽ? → ሱመያ፡ በእርግጥ፣ እንሂድ!' }
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Classify as Formal or Informal: Good morning, What\'s up?, How do you do?, Hey, Good evening, Hello guys.',
              answer: 'Formal (መደበኛ): Good morning, How do you do?, Good evening. | Informal (ኢ-መደበኛ): What\'s up?, Hey, Hello guys.'
            },
            {
              question: '2. Who do we greet formally, and who do we greet informally?',
              answer: 'Formally: elders, teachers, doctors, and strangers (someone we don\'t know well). Informally: friends, classmates, family, and people we know well.'
            }
          ]
        },
        part3: {
          title: 'Unit 2 Practice Exam (Formal & Informal Greetings)',
          instructions: 'Answer all 20 questions carefully. Use the Amharic translation helper if needed.',
          trueFalse: [
            { id: 'sp2-tf1', text: 'We use formal greetings when we talk to elders, teachers, and doctors.', amTranslation: 'ለአዛውንቶች፣ ለመምህራንና ለዶክተሮች መደበኛ ሰላምታ (Formal Greeting) እንጠቀማለን።', answer: true, explanation: 'ትክክል! መደበኛ ሰላምታ አክብሮት ለመስጠት ይውላል።' },
            { id: 'sp2-tf2', text: '"What\'s up?" is a formal greeting expression.', amTranslation: '«What\'s up?» መደበኛ የሰላምታ አገላለጽ ነው።', answer: false, explanation: 'ሐሰት! «What\'s up?» ከጓደኞች ጋር የሚውል ኢ-መደበኛ (Informal) ሰላምታ ነው።' },
            { id: 'sp2-tf3', text: '"Good afternoon" is used to greet someone in the morning.', amTranslation: '«Good afternoon» ጠዋት ሰላምታ ለመስጠት ይውላል።', answer: false, explanation: 'ሐሰት! «Good afternoon» የከሰዓት ሰላምታ ነው፤ የጠዋት ሰላምታ «Good morning» ነው።' },
            { id: 'sp2-tf4', text: '"How do you do?" is a polite formal expression used when we meet someone for the first time.', amTranslation: '«How do you do?» ከሰው ጋር ለመጀመሪያ ጊዜ ስንገናኝ በትህትና የምንጠቀመው መደበኛ ሰላምታ ነው።', answer: true, explanation: 'ትክክል! ለመጀመሪያ ጊዜ ስንተዋወቅ በትህትና እንጠቀመዋለን።' },
            { id: 'sp2-tf5', text: 'We use informal greetings with close friends, classmates, and family members.', amTranslation: 'ኢ-መደበኛ ሰላምታን ከቅርብ ጓደኞች፣ ከክፍል ጓደኞችና ከቤተሰብ አባላት ጋር እንጠቀማለን።', answer: true, explanation: 'ትክክል! በደንብ ለምናውቃቸው ሰዎች ኢ-መደበኛ ሰላምታ ይውላል።' }
          ],
          matching: {
            prompt: 'Match each greeting expression in Column A with its meaning or type in Column B.',
            columnA: [
              { id: 'sp2-ma1', text: '1. Good morning', correctMatch: 'ሐ' },
              { id: 'sp2-ma2', text: '2. Good evening', correctMatch: 'ሀ' },
              { id: 'sp2-ma3', text: '3. Hello guys / Hey', correctMatch: 'ሠ' },
              { id: 'sp2-ma4', text: '4. Here you are.', correctMatch: 'ለ' },
              { id: 'sp2-ma5', text: '5. How do you do?', correctMatch: 'መ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'An evening formal greeting (የምሽት ሰላምታ)' },
              { letter: 'ለ', text: 'Used when handing something to someone (ይኸውልዎት)' },
              { letter: 'ሐ', text: 'A morning formal greeting (የጠዋት ሰላምታ)' },
              { letter: 'መ', text: 'Polite formal greeting for the first meeting' },
              { letter: 'ሠ', text: 'Informal greeting expressions (ኢ-መደበኛ ሰላምታ)' }
            ],
            explanation: 'Good morning=የጠዋት፤ Good evening=የምሽት፤ Hello guys/Hey=ኢ-መደበኛ፤ Here you are=ይኸውልዎት፤ How do you do=ለመጀመሪያ ጊዜ ስንገናኝ።'
          },
          multipleChoice: [
            {
              id: 'sp2-mc1',
              question: 'Which of the following is a polite formal expression used when we meet someone for the FIRST time?',
              amTranslation: 'ከሰው ጋር ለመጀመሪያ ጊዜ ስንገናኝ የምንጠቀመው መደበኛ አገላለጽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'What\'s up?' },
                { letter: 'B', text: 'How do you do?' },
                { letter: 'C', text: 'Catch you later' },
                { letter: 'D', text: 'See you tomorrow' }
              ],
              answer: 'B',
              explanation: '«How do you do?» ለመጀመሪያ ጊዜ ስንገናኝ የሚውል መደበኛ ሰላምታ ነው።'
            },
            {
              id: 'sp2-mc2',
              question: 'Which one is an INFORMAL greeting?',
              amTranslation: 'ከሚከተሉት ውስጥ ኢ-መደበኛ ሰላምታ የሆነው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Good morning' },
                { letter: 'B', text: 'Good afternoon' },
                { letter: 'C', text: 'What\'s up?' },
                { letter: 'D', text: 'How do you do?' }
              ],
              answer: 'C',
              explanation: '«What\'s up?» ከጓደኞች ጋር የሚውል ኢ-መደበኛ ሰላምታ ነው።'
            },
            {
              id: 'sp2-mc3',
              question: 'We use informal greeting when we talk with our __________.',
              amTranslation: 'ኢ-መደበኛ ሰላምታን የምንጠቀመው ከ____ ጋር ስናወራ ነው።',
              options: [
                { letter: 'A', text: 'Close friends and classmates' },
                { letter: 'B', text: 'Doctors and strangers' },
                { letter: 'C', text: 'School directors and elders' },
                { letter: 'D', text: 'People we don\'t know well' }
              ],
              answer: 'A',
              explanation: 'ኢ-መደበኛ ሰላምታ ለቅርብ ጓደኞችና ለክፍል ጓደኞች ይውላል።'
            },
            {
              id: 'sp2-mc4',
              question: 'When your teacher says "Good morning, Sumeya.", you reply: "__________."',
              amTranslation: 'መምህርህ «Good morning» ሲልህ እንዴት ትመልሳለህ?',
              options: [
                { letter: 'A', text: 'Hey guy!' },
                { letter: 'B', text: 'Good morning, teacher.' },
                { letter: 'C', text: 'What\'s up, teacher?' },
                { letter: 'D', text: 'Good evening, teacher.' }
              ],
              answer: 'B',
              explanation: 'ለመምህር በመደበኛ ሰላምታ «Good morning, teacher.» ብሎ መመለስ ተገቢ ነው።'
            },
            {
              id: 'sp2-mc5',
              question: 'Which of the following is NOT a formal greeting?',
              amTranslation: 'ከሚከተሉት ውስጥ መደበኛ ሰላምታ <u>ያልሆነው</u> የቱ ነው?',
              options: [
                { letter: 'A', text: 'Good morning' },
                { letter: 'B', text: 'Good afternoon' },
                { letter: 'C', text: 'Good evening' },
                { letter: 'D', text: 'Hey' }
              ],
              answer: 'D',
              explanation: '«Hey» ኢ-መደበኛ (Informal) ሰላምታ ነው።'
            },
            {
              id: 'sp2-mc6',
              question: 'When Sumeya gives her exercise book to her teacher, she says: "__________."',
              amTranslation: 'ሱመያ ደብተሯን ለመምህሯ ስትሰጥ ምን አለች?',
              options: [
                { letter: 'A', text: 'Here you are.' },
                { letter: 'B', text: 'How old are you?' },
                { letter: 'C', text: 'What\'s up?' },
                { letter: 'D', text: 'Let\'s go!' }
              ],
              answer: 'A',
              explanation: '«Here you are.» ማለት «ይኸውልዎት።» ማለት ነው።'
            },
            {
              id: 'sp2-mc7',
              question: 'In English, greeting is divided into __________ main types.',
              amTranslation: 'በእንግሊዝኛ ሰላምታ በስንት ዋና ዓይነቶች ይከፈላል?',
              options: [
                { letter: 'A', text: 'Two (Formal and Informal)' },
                { letter: 'B', text: 'Four' },
                { letter: 'C', text: 'Five' },
                { letter: 'D', text: 'One' }
              ],
              answer: 'A',
              explanation: 'ሰላምታ በ2 ይከፈላል፦ Formal (መደበኛ) እና Informal (ኢ-መደበኛ)።'
            },
            {
              "id": "spoken-u2-mc-new1",
              "question": "Which greeting is used with a friend?",
              "options": [
                {
                  "letter": "A",
                  "text": "Good morning, Sir"
                },
                {
                  "letter": "B",
                  "text": "Hi, how are you?"
                },
                {
                  "letter": "C",
                  "text": "Good evening, Madam"
                },
                {
                  "letter": "D",
                  "text": "Dear Teacher"
                }
              ],
              "answer": "B",
              "explanation": "\"Hi, how are you?\" is an informal greeting used with friends."
            },
            {
              "id": "spoken-u2-mc-new2",
              "question": "When you meet your classmate in the morning, you can say:",
              "options": [
                {
                  "letter": "A",
                  "text": "Good morning, Madam"
                },
                {
                  "letter": "B",
                  "text": "Hi, how are you?"
                },
                {
                  "letter": "C",
                  "text": "Good evening, Sir"
                },
                {
                  "letter": "D",
                  "text": "How do you do, Sir?"
                }
              ],
              "answer": "B",
              "explanation": "With a classmate, an informal greeting such as \"Hi, how are you?\" is correct."
            },
          ],
          shortAnswer: [
            {
              id: 'sp2-sa1',
              type: 'fillBlank',
              question: 'Formal greetings are used for elders, teachers, __________, and people we don\'t know well.',
              amTranslation: 'መደበኛ ሰላምታ ለአዛውንቶች፣ ለመምህራን፣ ለ____ እና ለማናውቃቸው ሰዎች ይውላል።',
              modelAnswer: 'doctors',
              explanation: 'በኖቱ መሠረት elders, teachers, doctors, and strangers ናቸው።'
            },
            {
              id: 'sp2-sa2',
              type: 'shortAnswer',
              question: 'Write three formal greeting expressions.',
              amTranslation: 'ሦስት መደበኛ የሰላምታ አገላለጾችን ጻፍ።',
              modelAnswer: 'Good morning, Good afternoon, Good evening (or How are you?, How do you do?)',
              explanation: 'እነዚህ አምስቱ መደበኛ የሰላምታ አገላለጾች ናቸው።'
            },
            {
              id: 'sp2-sa3',
              type: 'shortAnswer',
              question: 'Write three informal greeting expressions.',
              amTranslation: 'ሦስት ኢ-መደበኛ የሰላምታ አገላለጾችን ጻፍ።',
              modelAnswer: 'Hi, Hey, Hello (or What\'s up?, Hello guys)',
              explanation: 'ከጓደኞችና ከቤተሰብ ጋር የሚውሉ ኢ-መደበኛ ሰላምታዎች ናቸው።'
            }
          ]
        }
      },
      {
        id: 'spoken-u3',
        number: 3,
        title: 'ምዕራፍ 3፡ በ«አዎ» ወይም «አይ» የሚመለሱ ጥያቄዎች (Yes/No Questions)',
        englishTitle: 'Unit 3: Asking and Answering Yes/No Questions',
        pageRange: 'ገጽ 6–7',
        status: 'ready',
        tocSubtopics: [
          '1. Auxiliary Verb Matching Rule (የአጋዥ ግስ ሕግ)',
          '2. Positive & Negative Replies with Do, Can, Will, Are, Is, Would'
        ],
        part1: {
          objectives: [
            'Understand the Golden Rule of Yes/No Questions: answer using the same auxiliary verb that starts the question. (በእንግሊዝኛ ጥያቄው በጀመረበት አጋዥ ግስ መመለስ።)',
            'Give correct Positive (አዎንታዊ) and Negative (አሉታዊ) short answers for Do, Can, Will, Are, Is, and Would.'
          ],
          mainTopics: [
            'The Golden Rule of Auxiliary Verbs — የአጋዥ ግሶች ወርቃማ ሕግ (Do, Can, Will, Are, Is, Would)',
            'All 7 Yes/No Question Patterns with Positive & Negative Replies'
          ],
          keyTerms: [
            { term: 'Yes/No Question — የአዎ/አይ ጥያቄ', definition: 'A question that starts with an auxiliary verb and is answered with "Yes" or "No". (በአጋዥ ግስ ጀምሮ በአዎ ወይም በአይ የሚመለስ ጥያቄ።)' },
            { term: 'Auxiliary Verb — አጋዥ ግስ', definition: 'Helping verbs used to start Yes/No questions: Do, Can, Will, Are, Is, Would. (ጥያቄ ለመጀመር የሚያገለግሉ አጋዥ ግሶች።)' },
            { term: 'Positive / Negative Response — አዎንታዊ / አሉታዊ መልስ', definition: 'Positive starts with "Yes," (e.g. Yes, I can.) | Negative starts with "No," + n\'t/not (e.g. No, I can\'t.)።' }
          ],
          examHighlights: [
            'Golden Rule (ወርቃማ ሕግ)፦ ጥያቄው በ«Do» ከጀመረ መልሱ «do / don\'t»፤ በ«Can» ከጀመረ «can / can\'t»፤ በ«Will» ከጀመረ «will / won\'t»፤ በ«Is she» ከጀመረ «she is / she isn\'t»!',
            'Special "Are you...?" rule: When asked "Are you...?", answer "Yes, I am." / "No, I am not." (for 1 person) or "Yes, we are." / "No, we aren\'t." (for plural).',
            'Special "Would you help me, please?" rule: Positive = "Yes, I will." / "Of course." | Negative = "No, I won\'t."',
            'Short negative forms (Contractions): do not = don\'t | can not = can\'t | will not = won\'t | is not = isn\'t | are not = aren\'t!'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Complete Table of Yes/No Questions & Replies (ሙሉ የአዎ/አይ ጥያቄዎች ሠንጠረዥ)',
              blocks: [
                {
                  type: 'formula',
                  title: 'The Golden Auxiliary Verb Rule (የአጋዥ ግስ ሕግ)',
                  formula: 'Do you...? → Yes, I do. / No, I don\'t.  |  Can you...? → Yes, I can. / No, I can\'t.  |  Will you...? → Yes, I will. / No, I won\'t.'
                },
                {
                  type: 'table',
                  title: 'All 7 Useful Yes/No Questions from Unit 3 (ገጽ 7)',
                  headers: ['Useful Question (ጥያቄ)', 'Positive Response (አዎንታዊ መልስ)', 'Negative Response (አሉታዊ መልስ)'],
                  rows: [
                    ['Do you love chocolate? (ቸኮሌት ትወዳለህ?)', 'Yes, I do. / Yes, I love chocolate.', 'No, I don\'t.'],
                    ['Can you ride a bike? (ብስክሌት መንዳት ትችላለህ?)', 'Yes, I can.', 'No, I can\'t.'],
                    ['Do you have a pencil? (እርሳስ አለህ?)', 'Yes, I do.', 'No, I don\'t.'],
                    ['Will you come tomorrow? (ነገ ትመጣለህ?)', 'Yes, I will.', 'No, I won\'t.'],
                    ['Are you a grade four student? (የ4ኛ ክፍል ተማሪ ነህ?)', 'Yes, I am. / Yes, we are.', 'No, I am not. / No, we aren\'t.'],
                    ['Is she your sister? (እሷ እህትህ ናት?)', 'Yes, she is.', 'No, she is not (isn\'t).'],
                    ['Would you help me, please? (እባክህ ትረዳኛለህ?)', 'Yes, I will. / Of course.', 'No, I won\'t.']
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Match Question to Answer: (a) Can you ride a bike? (b) Will you come tomorrow? (c) Do you love chocolate? (d) Is she your sister?',
              answer: '(a) Yes, I can. | (b) Yes, I will. | (c) No, I don\'t. (or Yes, I do.) | (d) Yes, she is.'
            },
            {
              question: '2. Give BOTH positive and negative short answers for "Are you a grade four student?"',
              answer: 'Positive: Yes, I am. (or Yes, we are.) | Negative: No, I am not. (or No, we aren\'t.)'
            }
          ]
        },
        part3: {
          title: 'Unit 3 Practice Exam (Yes/No Questions)',
          instructions: 'Answer all 20 questions by matching each question with its exact auxiliary verb.',
          trueFalse: [
            { id: 'sp3-tf1', text: 'For "Can you ride a bike?", "Yes, I can." is a correct positive response.', amTranslation: 'ለ«Can you ride a bike?» ትክክለኛው አዎንታዊ መልስ «Yes, I can.» ነው።', answer: true, explanation: 'ጥያቄው በ«Can» ስለጀመረ መልሱም «can» ይይዛል።' },
            { id: 'sp3-tf2', text: 'The short negative form of "will not" is "willn\'t".', amTranslation: 'የ«will not» አጭር አሉታዊ ቅርጽ «willn\'t» ነው።', answer: false, explanation: 'ሐሰት! የ«will not» አጭር ቅርጽ «won\'t» ነው (No, I won\'t.)።' },
            { id: 'sp3-tf3', text: 'For "Is she your sister?", "Yes, I am." is a correct answer.', amTranslation: 'ለ«Is she your sister?» ትክክለኛው መልስ «Yes, I am.» ነው።', answer: false, explanation: 'ሐሰት! ባለቤቱ «she» ስለሆነ «Yes, she is.» ወይም «No, she isn\'t.» መሆን አለበት።' },
            { id: 'sp3-tf4', text: '"Of course." is a polite positive reply to "Would you help me, please?".', amTranslation: '«Of course.» ለ«Would you help me, please?» ትክክለኛ አዎንታዊ መልስ ነው።', answer: true, explanation: 'ትክክል! «Yes, I will.» ወይም «Of course.» ብሎ መመለስ ይቻላል።' },
            { id: 'sp3-tf5', text: 'For "Are you a grade four student?", a grade 3 student answers "No, I am not."', amTranslation: 'የ3ኛ ክፍል ተማሪ «Are you a grade four student?» ሲባል «No, I am not.» ብሎ ይመልሳል።', answer: true, explanation: 'ትክክል! «Are you...?» በ«I am / I am not» ይመለሳል።' }
          ],
          matching: {
            prompt: 'Match each question in Column A with its correct answer in Column B.',
            columnA: [
              { id: 'sp3-ma1', text: '1. Can you ride a bike?', correctMatch: 'ሐ' },
              { id: 'sp3-ma2', text: '2. Will you come tomorrow?', correctMatch: 'መ' },
              { id: 'sp3-ma3', text: '3. Do you love chocolate?', correctMatch: 'ሠ' },
              { id: 'sp3-ma4', text: '4. Is she your sister?', correctMatch: 'ለ' },
              { id: 'sp3-ma5', text: '5. Are you a grade 3 student?', correctMatch: 'ሀ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'Yes, I am.' },
              { letter: 'ለ', text: 'Yes, she is.' },
              { letter: 'ሐ', text: 'Yes, I can.' },
              { letter: 'መ', text: 'Yes, I will.' },
              { letter: 'ሠ', text: 'No, I don\'t.' }
            ],
            explanation: 'Can→Yes, I can | Will→Yes, I will | Do→No, I don\'t | Is she→Yes, she is | Are you→Yes, I am።'
          },
          multipleChoice: [
            {
              id: 'sp3-mc1',
              question: '"Do you have a pencil?" — "__________."',
              amTranslation: '«እርሳስ አለህ?» — «____»',
              options: [
                { letter: 'A', text: 'Yes, I am.' },
                { letter: 'B', text: 'Yes, I do.' },
                { letter: 'C', text: 'Yes, I can.' },
                { letter: 'D', text: 'Yes, she is.' }
              ],
              answer: 'B',
              explanation: 'ጥያቄው በ«Do» ስለጀመረ መልሱ «Yes, I do.» (ወይም No, I don\'t.) ይሆናል።'
            },
            {
              id: 'sp3-mc2',
              question: '"Will you come tomorrow?" — Negative answer: "__________."',
              amTranslation: '«ነገ ትመጣለህ?» — አሉታዊ መልስ፡ «____»',
              options: [
                { letter: 'A', text: 'No, I don\'t.' },
                { letter: 'B', text: 'No, I can\'t.' },
                { letter: 'C', text: 'No, I won\'t.' },
                { letter: 'D', text: 'No, she isn\'t.' }
              ],
              answer: 'C',
              explanation: 'በ«Will» የጀመረ ጥያቄ አሉታዊ መልሱ «No, I won\'t.» ነው።'
            },
            {
              id: 'sp3-mc3',
              question: '"Can you ride a bike?" — Negative answer: "__________."',
              amTranslation: '«ብስክሌት መንዳት ትችላለህ?» — አሉታዊ መልስ፡ «____»',
              options: [
                { letter: 'A', text: 'No, I can\'t.' },
                { letter: 'B', text: 'No, I don\'t.' },
                { letter: 'C', text: 'No, I won\'t.' },
                { letter: 'D', text: 'No, I am not.' }
              ],
              answer: 'A',
              explanation: 'በ«Can» የጀመረ ጥያቄ አሉታዊ መልሱ «No, I can\'t.» ነው።'
            },
            {
              id: 'sp3-mc4',
              question: '"Is she your sister?" — Negative answer: "__________."',
              amTranslation: '«እሷ እህትህ ናት?» — አሉታዊ መልስ፡ «____»',
              options: [
                { letter: 'A', text: 'No, he isn\'t.' },
                { letter: 'B', text: 'No, she isn\'t.' },
                { letter: 'C', text: 'No, I am not.' },
                { letter: 'D', text: 'No, she don\'t.' }
              ],
              answer: 'B',
              explanation: '«Is she...?» አሉታዊ መልሱ «No, she is not / No, she isn\'t.» ነው።'
            },
            {
              id: 'sp3-mc5',
              question: '"Would you help me, please?" — Positive answer: "__________."',
              amTranslation: '«እባክህ ትረዳኛለህ?» — አዎንታዊ መልስ፡ «____»',
              options: [
                { letter: 'A', text: 'Yes, I will. / Of course.' },
                { letter: 'B', text: 'Yes, she is.' },
                { letter: 'C', text: 'No, I won\'t.' },
                { letter: 'D', text: 'No, I don\'t.' }
              ],
              answer: 'A',
              explanation: 'ለ«Would you help me, please?» አዎንታዊ መልሱ «Yes, I will.» ወይም «Of course.» ነው።'
            },
            {
              id: 'sp3-mc6',
              question: 'Which of the following is an auxiliary verb used to start Yes/No questions?',
              amTranslation: 'ከሚከተሉት ውስጥ የአዎ/አይ ጥያቄ ለመጀመር የሚያገለግል አጋዥ ግስ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Do' },
                { letter: 'B', text: 'Can' },
                { letter: 'C', text: 'Will' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'D',
              explanation: 'Do, Can, Will, Are, Is, Would ሁሉም የአዎ/አይ ጥያቄ የሚጀምሩ አጋዥ ግሶች ናቸው።'
            },
            {
              id: 'sp3-mc7',
              question: '"Are you students?" — Plural positive answer: "__________."',
              amTranslation: '«ተማሪዎች ናችሁ?» — የብዙ ቁጥር አዎንታዊ መልስ፡ «____»',
              options: [
                { letter: 'A', text: 'Yes, we are.' },
                { letter: 'B', text: 'Yes, I do.' },
                { letter: 'C', text: 'Yes, she is.' },
                { letter: 'D', text: 'Yes, I will.' }
              ],
              answer: 'A',
              explanation: 'ለብዙ ሰዎች «Are you...?» ሲጠየቅ «Yes, we are.» ብለን እንመልሳለን።'
            },
            {
              "id": "spoken-u3-mc-new1",
              "question": "\"Did you finish your homework?\" — Positive answer: \"__________.\"",
              "options": [
                {
                  "letter": "A",
                  "text": "Yes, I did."
                },
                {
                  "letter": "B",
                  "text": "No, I didn't."
                },
                {
                  "letter": "C",
                  "text": "Yes, I am."
                },
                {
                  "letter": "D",
                  "text": "No, I do."
                }
              ],
              "answer": "A",
              "explanation": "A positive answer to a \"Did\" question is \"Yes, I did.\""
            },
            {
              "id": "spoken-u3-mc-new2",
              "question": "\"Are you ready?\" — Negative answer: \"__________.\"",
              "options": [
                {
                  "letter": "A",
                  "text": "No, I am not."
                },
                {
                  "letter": "B",
                  "text": "Yes, I am."
                },
                {
                  "letter": "C",
                  "text": "No, I do not."
                },
                {
                  "letter": "D",
                  "text": "Yes, I do."
                }
              ],
              "answer": "A",
              "explanation": "A negative answer to an \"Are\" question is \"No, I am not.\""
            },
          ],
          shortAnswer: [
            {
              id: 'sp3-sa1',
              type: 'fillBlank',
              question: 'Do you love chocolate? → Positive: Yes, I __________. | Negative: No, I __________.',
              amTranslation: 'ቸኮሌት ትወዳለህ? → አዎንታዊ እና አሉታዊ አጭር መልስ ሙላ።',
              modelAnswer: 'do / don\'t',
              explanation: 'Yes, I do. / No, I don\'t.'
            },
            {
              id: 'sp3-sa2',
              type: 'shortAnswer',
              question: 'Write the negative short answer for: "Will you come tomorrow?"',
              amTranslation: 'ለ«Will you come tomorrow?» አሉታዊ አጭር መልስ ጻፍ።',
              modelAnswer: 'No, I won\'t.',
              explanation: 'Will not በአጭሩ won\'t ይሆናል።'
            },
            {
              id: 'sp3-sa3',
              type: 'shortAnswer',
              question: 'Write the positive short answer for: "Is she your sister?"',
              amTranslation: 'ለ«Is she your sister?» አዎንታዊ አጭር መልስ ጻፍ።',
              modelAnswer: 'Yes, she is.',
              explanation: 'ጥያቄው በ«Is she» ስለጀመረ «Yes, she is.» ይሆናል።'
            }
          ]
        }
      },
      {
        id: 'spoken-u4',
        number: 4,
        title: 'ምዕራፍ 4፡ የስንብት አገላለጾች (Parting / Saying Goodbye)',
        englishTitle: 'Unit 4: Parting / Saying Goodbye',
        pageRange: 'ገጽ 7–8',
        status: 'ready',
        tocSubtopics: [
          '1. Formal vs. Informal Parting Rules (መደበኛና ኢ-መደበኛ ስንብት)',
          '2. Complete Table of Formal (6) & Informal (7) Parting Expressions'
        ],
        part1: {
          objectives: [
            'Distinguish between Formal Parting (መደበኛ ስንብት) and Informal Parting (ኢ-መደበኛ ስንብት).',
            'Memorize all 6 Formal Saying Goodbye expressions and all 7 Informal Saying Goodbye expressions with their Amharic meanings.'
          ],
          mainTopics: [
            'Formal vs. Informal Parting Rules — መደበኛ እና ኢ-መደበኛ ስንብት መቼ እንጠቀማለን?',
            '6 Formal Saying Goodbye Expressions — 6 መደበኛ የስንብት አገላለጾች',
            '7 Informal Saying Goodbye Expressions — 7 ኢ-መደበኛ የስንብት አገላለጾች'
          ],
          keyTerms: [
            { term: 'Parting / Saying Goodbye — ስንብት', definition: 'Polite or friendly expressions we say when leaving someone. (ከሰው ስንለያይ የምንናገራቸው የስንብት አገላለጾች።)' },
            { term: 'Formal Parting — መደበኛ ስንብት', definition: 'Used when leaving strangers, elders, teachers, and doctors (e.g., Goodbye, Until we meet again). (ከማናውቃቸው፣ ከታላላቆችና ከመምህራን ስንለያይ።)' },
            { term: 'Informal Parting — ኢ-መደበኛ ስንብት', definition: 'Used when leaving friends, classmates, and family (e.g., Bye, See you later, Catch you later). (ከጓደኞችና ከቤተሰብ ስንለያይ።)' }
          ],
          examHighlights: [
            '6 Formal Saying Goodbye Expressions: (1) Goodbye (2) Have a nice day (3) Have a pleasant evening (4) It was nice meeting you (5) Until we meet again (6) Thank you for your time.',
            '7 Informal Saying Goodbye Expressions: (1) Bye (2) See you (3) See you later (4) See you tomorrow (5) Catch you later (6) Bye for now (7) Have a nice weekend.',
            'Exam Trap! "Goodbye" is Formal, while "Bye" and "Bye for now" are Informal! "Until we meet again" is Formal, while "Catch you later" and "See you" are Informal!'
          ]
        },
        part2: {
          sections: [
            {
              heading: '1. Complete Formal & Informal Parting Table (ሙሉ የስንብት አገላለጾች ሠንጠረዥ)',
              blocks: [
                {
                  type: 'table',
                  title: 'Formal vs. Informal Saying Goodbye Expressions (ገጽ 8)',
                  headers: ['No.', 'Formal Saying Goodbye (መደበኛ ስንብት)', 'Informal Saying Goodbye (ኢ-መደበኛ ስንብት)'],
                  rows: [
                    ['1', 'Goodbye (ደህና ሁኑ / ሁን)', 'Bye (ባይ / ቻው)'],
                    ['2', 'Have a nice day (መልካም ቀን ይሁንልዎት)', 'See you (እንገናኝ)'],
                    ['3', 'Have a pleasant evening (መልካም ምሽት ይሁንልዎት)', 'See you later (በኋላ እንገናኝ)'],
                    ['4', 'It was nice meeting you (ስለተገናኘን ደስ ብሎኛል)', 'See you tomorrow (ነገ እንገናኝ)'],
                    ['5', 'Until we meet again (በድጋሚ እስክንገናኝ ድረስ ደህና ሁኑ)', 'Catch you later (በኋላ እንገናኛለን)'],
                    ['6', 'Thank you for your time (ስለጊዜዎ አመሰግናለሁ)', 'Bye for now (ለአሁኑ ቻው)'],
                    ['7', '—', 'Have a nice weekend (መልካም የሳምንት መጨረሻ)']
                  ]
                }
              ]
            }
          ],
          reviewExercises: [
            {
              question: '1. Classify into Formal or Informal Parting: Until we meet again, Catch you later, Have a pleasant evening, Bye for now, Thank you for your time, See you tomorrow.',
              answer: 'Formal: Until we meet again, Have a pleasant evening, Thank you for your time. | Informal: Catch you later, Bye for now, See you tomorrow.'
            },
            {
              question: '2. Translate into Amharic: (a) It was nice meeting you. (b) Have a nice weekend.',
              answer: '(a) ስለተገናኘን ደስ ብሎኛል። | (b) መልካም የሳምንት መጨረሻ።'
            }
          ]
        },
        part3: {
          title: 'Unit 4 Practice Exam (Parting / Saying Goodbye)',
          instructions: 'Answer all 20 questions about Formal and Informal Parting.',
          trueFalse: [
            { id: 'sp4-tf1', text: '"Until we meet again" is a formal parting expression.', amTranslation: '«Until we meet again» መደበኛ የስንብት አገላለጽ ነው።', answer: true, explanation: 'ትክክል! «በድጋሚ እስክንገናኝ ድረስ ደህና ሁኑ» መደበኛ ስንብት ነው።' },
            { id: 'sp4-tf2', text: '"Catch you later" is a formal way to say goodbye to your school director.', amTranslation: '«Catch you later» ለትምህርት ቤት ርዕሰ መምህር የምንለው መደበኛ ስንብት ነው።', answer: false, explanation: 'ሐሰት! «Catch you later» ለጓደኞች የሚውል ኢ-መደበኛ (Informal) ስንብት ነው።' },
            { id: 'sp4-tf3', text: 'Just like greeting, parting is divided into Formal and Informal.', amTranslation: 'ልክ እንደ ሰላምታ ሁሉ ስንብትም በመደበኛ እና ኢ-መደበኛ ይከፈላል።', answer: true, explanation: 'ትክክል! Formal Parting እና Informal Parting በመባል በ2 ይከፈላል።' },
            { id: 'sp4-tf4', text: '"Thank you for your time" is a formal parting expression.', amTranslation: '«Thank you for your time» መደበኛ የስንብት አገላለጽ ነው።', answer: true, explanation: 'ትክክል! «ስለጊዜዎ አመሰግናለሁ» መደበኛ ስንብት ነው።' },
            { id: 'sp4-tf5', text: '"Bye for now" and "See you" are formal parting expressions.', amTranslation: '«Bye for now» እና «See you» መደበኛ የስንብት አገላለጾች ናቸው።', answer: false, explanation: 'ሐሰት! ሁለቱም ኢ-መደበኛ (Informal) የስንብት አገላለጾች ናቸው።' }
          ],
          matching: {
            prompt: 'Match each English parting expression in Column A with its Amharic meaning in Column B.',
            columnA: [
              { id: 'sp4-ma1', text: '1. Have a nice day', correctMatch: 'ሐ' },
              { id: 'sp4-ma2', text: '2. It was nice meeting you', correctMatch: 'ሀ' },
              { id: 'sp4-ma3', text: '3. See you tomorrow', correctMatch: 'ሠ' },
              { id: 'sp4-ma4', text: '4. Have a nice weekend', correctMatch: 'ለ' },
              { id: 'sp4-ma5', text: '5. Thank you for your time', correctMatch: 'መ' }
            ],
            columnB: [
              { letter: 'ሀ', text: 'ስለተገናኘን ደስ ብሎኛል' },
              { letter: 'ለ', text: 'መልካም የሳምንት መጨረሻ' },
              { letter: 'ሐ', text: 'መልካም ቀን ይሁንልዎት' },
              { letter: 'መ', text: 'ስለጊዜዎ አመሰግናለሁ' },
              { letter: 'ሠ', text: 'ነገ እንገናኝ' }
            ],
            explanation: 'Have a nice day=መልካም ቀን፤ It was nice meeting you=ስለተገናኘን ደስ ብሎኛል፤ See you tomorrow=ነገ እንገናኝ፤ Have a nice weekend=መልካም የሳምንት መጨረሻ፤ Thank you for your time=ስለጊዜዎ አመሰግናለሁ።'
          },
          multipleChoice: [
            {
              id: 'sp4-mc1',
              question: 'Which of the following is a FORMAL way of saying goodbye (parting)?',
              amTranslation: 'ከሚከተሉት ውስጥ መደበኛ የስንብት አገላለጽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Bye for now' },
                { letter: 'B', text: 'Catch you later' },
                { letter: 'C', text: 'Until we meet again' },
                { letter: 'D', text: 'See you' }
              ],
              answer: 'C',
              explanation: '«Until we meet again» መደበኛ (Formal) ስንብት ነው፤ ሌሎቹ ኢ-መደበኛ ናቸው።'
            },
            {
              id: 'sp4-mc2',
              question: 'Which of the following is an INFORMAL parting expression?',
              amTranslation: 'ከሚከተሉት ውስጥ ኢ-መደበኛ የስንብት አገላለጽ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Have a pleasant evening' },
                { letter: 'B', text: 'It was nice meeting you' },
                { letter: 'C', text: 'Thank you for your time' },
                { letter: 'D', text: 'See you later' }
              ],
              answer: 'D',
              explanation: '«See you later» ከጓደኞች ጋር የሚውል ኢ-መደበኛ ስንብት ነው።'
            },
            {
              id: 'sp4-mc3',
              question: 'We use formal parting when leaving our __________.',
              amTranslation: 'መደበኛ ስንብት የምንጠቀመው ከ____ ስንለያይ ነው።',
              options: [
                { letter: 'A', text: 'Teachers and elders' },
                { letter: 'B', text: 'Strangers' },
                { letter: 'C', text: 'Doctors' },
                { letter: 'D', text: 'All of the above' }
              ],
              answer: 'D',
              explanation: 'መደበኛ ስንብት ለመምህራን፣ ለአዛውንቶች፣ ለዶክተሮችና ለማናውቃቸው ሰዎች ሁሉ ይውላል።'
            },
            {
              id: 'sp4-mc4',
              question: 'What does "Have a pleasant evening" mean in Amharic?',
              amTranslation: '«Have a pleasant evening» በአማርኛ ምን ማለት ነው?',
              options: [
                { letter: 'A', text: 'መልካም ቀን ይሁንልዎት' },
                { letter: 'B', text: 'መልካም ምሽት ይሁንልዎት' },
                { letter: 'C', text: 'ነገ እንገናኝ' },
                { letter: 'D', text: 'ለአሁኑ ቻው' }
              ],
              answer: 'B',
              explanation: 'Evening ማለት ምሽት ስለሆነ «መልካም ምሽት ይሁንልዎት» ማለት ነው።'
            },
            {
              id: 'sp4-mc5',
              question: 'Which pair contains ONLY informal parting expressions?',
              amTranslation: 'ኢ-መደበኛ የስንብት አገላለጾችን <u>ብቻ</u> የያዘው ጥንድ የቱ ነው?',
              options: [
                { letter: 'A', text: 'Goodbye & Bye' },
                { letter: 'B', text: 'Bye & Catch you later' },
                { letter: 'C', text: 'Until we meet again & See you' },
                { letter: 'D', text: 'Have a nice day & Thank you for your time' }
              ],
              answer: 'B',
              explanation: '«Bye» እና «Catch you later» ሁለቱም ኢ-መደበኛ ስንብቶች ናቸው።'
            },
            {
              id: 'sp4-mc6',
              question: 'When leaving a classmate at school on Friday afternoon, you can informally say: "__________."',
              amTranslation: 'ዓርብ ከሰዓት ከክፍል ጓደኛህ ስትለያይ በኢ-መደበኛ መንገድ ምን ማለት ትችላለህ?',
              options: [
                { letter: 'A', text: 'Have a nice weekend!' },
                { letter: 'B', text: 'How do you do?' },
                { letter: 'C', text: 'Good morning!' },
                { letter: 'D', text: 'My name is Ahmed.' }
              ],
              answer: 'A',
              explanation: '«Have a nice weekend!» = «መልካም የሳምንት መጨረሻ!»'
            },
            {
              id: 'sp4-mc7',
              question: 'Which word is FORMAL while "Bye" is INFORMAL?',
              amTranslation: '«Bye» ኢ-መደበኛ ሲሆን መደበኛው አቻው የቱ ነው?',
              options: [
                { letter: 'A', text: 'Goodbye' },
                { letter: 'B', text: 'Hey' },
                { letter: 'C', text: 'Hi' },
                { letter: 'D', text: 'See you' }
              ],
              answer: 'A',
              explanation: '«Goodbye» መደበኛ ሲሆን «Bye» ኢ-መደበኛ ነው።'
            },
            {
              "id": "spoken-u4-mc-new1",
              "question": "Which expression is used to say goodbye to a friend in an informal way?",
              "options": [
                {
                  "letter": "A",
                  "text": "Goodbye, Sir"
                },
                {
                  "letter": "B",
                  "text": "See you later"
                },
                {
                  "letter": "C",
                  "text": "Good afternoon"
                },
                {
                  "letter": "D",
                  "text": "Thank you"
                }
              ],
              "answer": "B",
              "explanation": "\"See you later\" is an informal parting expression for friends."
            },
            {
              "id": "spoken-u4-mc-new2",
              "question": "Which of the following is a formal parting phrase?",
              "options": [
                {
                  "letter": "A",
                  "text": "Bye!"
                },
                {
                  "letter": "B",
                  "text": "See ya!"
                },
                {
                  "letter": "C",
                  "text": "Goodbye, Teacher."
                },
                {
                  "letter": "D",
                  "text": "Later."
                }
              ],
              "answer": "C",
              "explanation": "\"Goodbye, Teacher.\" is a formal way to say goodbye."
            },
          ],
          shortAnswer: [
            {
              id: 'sp4-sa1',
              type: 'fillBlank',
              question: 'Two formal parting expressions are "Goodbye" and "__________".',
              amTranslation: 'ሁለት መደበኛ የስንብት አገላለጾች «Goodbye» እና «____» ናቸው።',
              modelAnswer: 'Have a nice day (or Until we meet again / Thank you for your time / Have a pleasant evening / It was nice meeting you)',
              explanation: 'ከ6ቱ መደበኛ የስንብት አገላለጾች ማንኛውም ትክክል ነው።'
            },
            {
              id: 'sp4-sa2',
              type: 'shortAnswer',
              question: 'Write three informal ways of saying goodbye.',
              amTranslation: 'ሦስት ኢ-መደበኛ የስንብት አገላለጾችን ጻፍ።',
              modelAnswer: 'Bye, See you later, Catch you later (or See you, See you tomorrow, Bye for now, Have a nice weekend)',
              explanation: 'ከጓደኞችና ከቤተሰብ ጋር የሚውሉ ኢ-መደበኛ ስንብቶች ናቸው።'
            },
            {
              id: 'sp4-sa3',
              type: 'shortAnswer',
              question: 'What does "Until we meet again" mean in Amharic?',
              amTranslation: '«Until we meet again» በአማርኛ ምን ማለት ነው?',
              modelAnswer: 'በድጋሚ እስክንገናኝ ድረስ ደህና ሁኑ።',
              explanation: 'መደበኛ የስንብት አገላለጽ ነው።'
            }
          ]
        }
      }
    ]
  });
})();
