// Example: Expanded part3 for maths chapter 1 (እስከ 10,000 ያሉ ቁጥሮች)
// Pattern: keep every original question, add a child-friendly explanation,
// and add scenario/practical variants. Merge into data/maths.js -> maths-ch1.part3.
// This file is a REFERENCE ONLY. It is not loaded by the app.

window.MATHS_CH1_PART3_EXPANDED = {
  title: 'የምዕራፍ 1 ሙሉ ፈተና (እስከ 10,000 ያሉ ቁጥሮች) — የተስፋፋ',
  instructions: 'ሁሉንም ጥያቄዎች በጥንቃቄ ሥራ/ሥሪ። እያንዳንዱ መልስ ከታች በልጅ ቋንቋ ተብራርቷል።',
  trueFalse: [
    { id: 'm1-tf1', text: '10 መቶዎች (10 ዝርጎች) ከ1 ሺህ (1 ትልቅ ኩብ) ጋር እኩል ናቸው።', answer: true, explanation: '10 x 100 = 1,000 ስለሆነ 10 ዝርጎች አንድ ትልቅ ኩብ (1,000) ይፈጥራሉ። (ለልጅ፡ 10 ቡድን የ100 ነገሮች = 1,000 ነገሮች ናቸው።)' },
    { id: 'm1-tf1b', text: ' (አዲስ ቅርጽ) 5 ዝርጎች (500) ከ50 አስሮች (500) ጋር እኩል ናቸው።', answer: true, explanation: '5 x 100 = 500 እና 50 x 10 = 500 ስለሆነ እኩል ናቸው። (ለልጅ፡ ሁለቱም 500 ነገሮች ናቸው።)' },
    { id: 'm1-tf2', text: '«ዘጠኝ ሺህ ስድስት» በአሃዝ ሲጻፍ 9,060 ነው።', answer: false, explanation: '9,060 ማለት ዘጠኝ ሺህ ስልሳ ነው፤ «ዘጠኝ ሺህ ስድስት» 9,006 ነው (መቶና አስር ቤት 0)። (ለልጅ፡ ዘጠኝ ሺህ ስድስት = 9,006፣ 9,060 ደግሞ ዘጠኝ ሺህ ስልሳ ነው።)' },
    { id: 'm1-tf3', text: 'በ5,408 ውስጥ የሆሄ 4 የቤት ዋጋ 400 (የመቶ ቤት) ነው።', answer: true, explanation: '5 በሺህ ቤት፣ 4 በመቶ ቤት (400)፣ 0 በአስር ቤት፣ 8 በአንድ ቤት ነው። (ለልጅ፡ 4 በመቶ ቤት ስለሆነ 400 ነው።)' },
    { id: 'm1-tf4', text: '4,329 ከ 4,392 ይበልጣል።', answer: false, explanation: 'የሺህ (4) እና የመቶ (3) ቤታቸው እኩል ናቸው፤ በአስር ቤት ግን 2 < 9 ስለሆነ 4,329 < 4,392 ነው። (ለልጅ፡ በአስር ቤት 2 ከ9 ትንሽ ስለሆነ 4,329 ትንሽ ነው።)' },
    { id: 'm1-tf5', text: 'የኢትዮጵያ የቁጥር ሆሄ «፰» ስምንትን ይወክላል።', answer: true, explanation: '፩=1፣ ፪=2፣ ፫=3፣ ፬=4፣ ፭=5፣ ፮=6፣ ፯=7፣ ፰=8፣ ፱=9፣ ፲=10። (ለልጅ፡ የኢትዮጵያ ቁጥር ፰ = 8 ነው።)' },
    { id: 'm1-tf6', text: '3,789 ወደ አቅራብ 1,000 ቤት ሲጠጋጋ 3,000 ይሆናል።', answer: false, explanation: 'የመቶ ቤቱ 7 (≥5) ስለሆነ ወደ ላይ ይጠጋጋል፤ ስለዚህ 4,000 ይሆናል። (ለልጅ፡ 7 ከ5 በላይ ስለሆነ ወደ 4,000 ይጠጋጋል።)' }
  ],
  multipleChoice: [
    { id: 'm1-mc1', question: '«ስምንት ሺህ ሰባ ስምንት» በአሃዝ ሲጻፍ የቱ ነው?', options: [{ letter: 'ሀ', text: '8,780' }, { letter: 'ለ', text: '8,078' }, { letter: 'ሐ', text: '8,708' }, { letter: 'መ', text: '80,078' }], answer: 'ለ', explanation: 'በመቶ ቤት 0 ስላለ 8 ሺህ + 0 መቶ + 7 አስር + 8 አንድ = 8,078። (ለልጅ፡ ሰባ ማለት 7 አስሮች = 70፣ ስለዚህ 8,078።)' },
    { id: 'm1-mc1b', question: ' (አዲስ ቅርጽ — በምሳሌ) አበበ 8,078 ብር አለው። ይህን በቃላት እንዴት እንጽፈዋለን?', options: [{ letter: 'ሀ', text: 'ስምንት ሺህ ሰባ ስምንት' }, { letter: 'ለ', text: 'ስምንት ሺህ ሰባት መቶ ስምንት' }, { letter: 'ሐ', text: 'ስምንት ሺህ ስምንት' }, { letter: 'መ', text: 'ሰማንያ ሺህ ሰባ ስምንት' }], answer: 'ሀ', explanation: '8,078 = 8 ሺህ + 0 መቶ + 7 አስር + 8 አንድ = ስምንት ሺህ ሰባ ስምንት። (ለልጅ፡ መቶ ቤቱ 0 ስለሆነ «ሰባ» ብቻ እንላለን።)' },
    { id: 'm1-mc2', question: 'በ6,942 ውስጥ <u>9</u> ያለበት የቁጥር ቤት እና ዋጋው የቱ ነው?', options: [{ letter: 'ሀ', text: 'የአስር ቤት — 90' }, { letter: 'ለ', text: 'የሺህ ቤት — 9,000' }, { letter: 'ሐ', text: 'የመቶ ቤት — 900' }, { letter: 'መ', text: 'የአንድ ቤት — 9' }], answer: 'ሐ', explanation: 'ከቀኝ ወደ ግራ 2=አንድ፣ 4=አስር፣ 9=መቶ (900)፣ 6=ሺህ። (ለልጅ፡ 9 በሶስተኛ ቦታ ስለሆነ መቶ ቤት = 900 ነው።)' }
  ],
  shortAnswer: [
    { id: 'm1-sa1', type: 'fillBlank', question: '7,492 = ____ (1,000) + ____ (100) + ____ (10) + ____ (1)።', modelAnswer: '7፣ 4፣ 9፣ 2', explanation: '7 በሺህ ቤት፣ 4 በመቶ ቤት፣ 9 በአስር ቤት እና 2 በአንድ ቤት ይገኛሉ። (ለልጅ፡ ቁጥሩን በየቤቱ እናካክለዋለን — 7,000+400+90+2 = 7,492።)' },
    { id: 'm1-sa1b', type: 'fillBlank', question: ' (አዲስ ቅርጽ) 5,065 = ____ (1,000) + ____ (100) + ____ (10) + ____ (1)።', modelAnswer: '5፣ 0፣ 6፣ 5', explanation: '5 በሺህ ቤት፣ 0 በመቶ ቤት፣ 6 በአስር ቤት እና 5 በአንድ ቤት ይገኛሉ። (ለልጅ፡ መቶ ቤቱ ዜሮ ስለሆነ 0 እንጽፋለን — 5,000+0+60+5 = 5,065።)' }
  ]
};
"