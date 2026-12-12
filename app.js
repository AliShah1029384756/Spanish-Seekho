const words=[
 {es:"Hola",en:"Hello",romanMeaning:"Salam",urduMeaning:"سلام",roman:"OH-la",urdu:"اولا"},
 {es:"Gracias",en:"Thank you",romanMeaning:"Shukriya",urduMeaning:"شکریہ",roman:"GRA-thyas",urdu:"گرا تھیاس"},
 {es:"Por favor",en:"Please",romanMeaning:"Meherbani karke",urduMeaning:"براہِ کرم",roman:"por fa-VOR",urdu:"پور فابور"},
 {es:"Adiós",en:"Goodbye",romanMeaning:"Khuda hafiz",urduMeaning:"خدا حافظ",roman:"a-DYOS",urdu:"ادیوس"},
 {es:"Buenos días",en:"Good morning",romanMeaning:"Subah bakhair",urduMeaning:"صبح بخیر",roman:"BWE-nos DEE-as",urdu:"بوینوس دیاس"},
 {es:"Buenas tardes",en:"Good afternoon",romanMeaning:"Dopahar bakhair",urduMeaning:"دوپہر بخیر",roman:"BWE-nas TAR-des",urdu:"بویناس تاردیس"},
 {es:"Buenas noches",en:"Good evening / Good night",romanMeaning:"Shab bakhair",urduMeaning:"شب بخیر",roman:"BWE-nas NO-ches",urdu:"بویناس نوچیس"},
 {es:"Agua",en:"Water",romanMeaning:"Pani",urduMeaning:"پانی",roman:"AH-gwa",urdu:"آگوا"},
 {es:"Casa",en:"House",romanMeaning:"Ghar",urduMeaning:"گھر",roman:"KA-sa",urdu:"کاسا"},
 {es:"Amigo",en:"Friend (male)",romanMeaning:"Dost",urduMeaning:"دوست",roman:"a-MEE-go",urdu:"امیگو"}
];
const copy={
 roman:{
  wordExplorerLink:"Alfaaz ki talaash ↗",continueEyebrow:"AAP KA AGLA QADAM",continueProgress:"Aap ne {done} mein se {total} lessons complete kiye. Agla lesson kholein.",continueToLesson:"{level} Lesson {lesson} se jari rakhein.",progressEyebrow:"AAP KI LEARNING",progressTitle:"Aap ki progress",progressSubtitle:"Har level par apni learning aur agla qadam dekhein.",progressLessons:"{done} / {total} lessons",progressNext:"Agla: Lesson {lesson}",progressStart:"Shuru karein: Lesson {lesson}",progressComplete:"Core lessons mukammal",knownWords:"Aap ke known words: {count}",quickCheckDone:"Homepage Quick Check: complete ✓",quickCheckPending:"Homepage Quick Check: abhi baqi",progressOpen:"Course kholein",continueDone:"Aap ne {level} ke tamam core lessons complete kar liye hain. Course page par closing activities dekhein.",continueAction:"Continue →",heroEyebrow:"PAKISTAN KE LIYE FREE SPANISH LEARNING",headline:"Spanish seekhna<br><em>ab asaan hai.</em>",intro:"Bilkul zero se shuru karein. Roman Urdu mein samjhein, Urdu aur English support ke saath rozmarrah Spanish seekhein.",start:"A1 se shuru karein",explorePractice:"Mashq ke tareeqe dekhein",trustLine:"Free core learning · Roman Urdu first · Pakistan ke liye",
  wordOfDay:"AAJ KA SPANISH LAFZ",holaMeaning:"Hello · Salam",statLevels:"Chhay learning levels",statLanguageValue:"Roman Urdu",statLanguage:"Default learning support",statFreeValue:"Free",statFree:"Core lessons muft hain",
  firstStepEyebrow:"AAP KA PEHLA QADAM",lessonTitle:"Aaj ke 5 Spanish words",lessonSub:"Kaam ke Spanish alfaaz sunein, parhein aur yaad karein.",audioNote:"Audio aap ke phone ke browser ki awaaz se chalegi. Spanish pronunciation device ke mutabiq farq ho sakti hai; neeche di gayi guide se bhi madad lein.",quickCheck:"CHHOTA SA TEST",quizTitle:"Chhota sa test — ready?",question:"“Gracias” ka kya matlab hai?",answerThankYou:"Shukriya",answerGoodbye:"Khuda hafiz",answerPlease:"Meherbani karke",
  pathEyebrow:"APNA LEVEL CHUNEIN",pathTitle:"Apna learning path chunein",pathSub:"Bilkul beginner hain? A1 se shuru karein. Har level ka apna course page hai.",a1Desc:"Spanish ki bunyaad: greetings, daily words aur simple conversations.",a2Desc:"Rozmarrah situations, past experiences aur plans par baat karein.",b1Desc:"Apne tajurbe bayan karein, opinions dein aur connected Spanish use karein.",b2Desc:"Complex ideas, arguments aur detailed conversations ko samjhein.",c1Desc:"Academic, professional aur nuanced communication ko develop karein.",c2Desc:"Complex material aur subtle meanings ke saath precise expression par kaam karein.",startLevel:"A1 shuru karein →",openLevel:"Course kholein →",levelNote:"Har level ke course page par available lessons aur end-of-level activities dekhein. Aap apni munasib level ko seedha open kar sakte hain.",
  directoryEyebrow:"COURSE DIRECTORY",directoryTitle:"Tamam levels aik jagah",directorySub:"Apna level kholein. Har course page par us level ke lesson links aur activities milengi.",directoryBeginner:"Beginner course",directoryElementary:"Elementary course",directoryIntermediate:"Intermediate course",directoryUpper:"Upper-intermediate course",directoryAdvanced:"Advanced course",directoryMastery:"Highly proficient course",viewCourse:"Course dekhein →",
  howEyebrow:"SEEKHNE KA TAREEQA",howTitle:"Seekhne ka simple tareeqa",howSub:"Har lesson ko apni pace par complete karein.",stepLearnTitle:"Seekhein",stepLearnDesc:"Naye Spanish words, grammar aur real-life examples samjhein.",stepPracticeTitle:"Practice karein",stepPracticeDesc:"Activities aur exercises se jo seekha hai uski practice karein.",stepCheckTitle:"Check aur continue",stepCheckDesc:"Quiz feedback dekhein, progress save karein aur agla lesson kholein.",
  practiceEyebrow:"JO SEEKHA HAI USKI PRACTICE",practiceTitle:"A1 mein mashq karne ki jagah",practiceSub:"A1 mein seekhe hue alfaaz aur jumlay chaar asaan tareeqon se dohrayein.",openPractice:"Mashq shuru karein →",flashcardsTitle:"Yaad karne ke cards",flashcardsDesc:"Bina dekhe Spanish alfaaz yaad karne ki mashq.",matchingTitle:"Jor milayein",matchingDesc:"Spanish alfaaz ko unke sahi matlab se milayein.",listeningTitle:"Sun kar pehchanein",listeningDesc:"Awaaz sun kar sahi Spanish lafz ya matlab chunein.",sentenceTitle:"Jumlay banayein",sentenceDesc:"Alfaaz ko sahi tarteeb mein rakh kar Spanish jumlay banayein.",practiceNote:"Yeh chaaron tareeqe A1 ke liye hain. Kisi aik ko chunein aur mashq shuru karein.",
  spainEyebrow:"ROZMARrah ZINDAGI KE LIYE SPANISH",spainTitle:"Spain ki rozmarrah zindagi ke halaat",spainSub:"Spain mein safar, rehne aur roz ke kaam karne mein kaam aane wali Spanish.",transportTitle:"Transport",transportDesc:"Metro, bus aur tickets.",healthTitle:"Healthcare",healthDesc:"Doctor aur pharmacy.",airportTitle:"Airport",airportDesc:"Check-in aur airport par madad.",housingTitle:"Housing",housingDesc:"Rent, ghar aur contract.",officesTitle:"Public offices",officesDesc:"Appointments aur documents.",shoppingTitle:"Shopping",shoppingDesc:"Market, prices aur payment.",
  explorerEyebrow:"TALAASH KAREIN · SAMJHEIN · SEEKHEIN",explorerTitle:"Spanish alfaaz ki talaash",explorerSub:"Spanish alfaaz ke matlab, misaalein aur tarjume dhoondein.",explorerCardTitle:"Online lughat kholein",explorerCardDesc:"Spanish words search karein aur available meanings, examples aur Roman Urdu, Urdu ya English translations dekhein.",explorerAction:"Alfaaz dhoondein →",
  ctaEyebrow:"AAP KA SPANISH SAFAR",ctaTitle:"Aaj hi shuru karein.<br><em>Aik lesson se.</em>",ctaDesc:"Agar aap bilkul naye hain to A1 se shuru karein. Apni raftaar se sabaq, mashq aur Spain ki rozmarrah zindagi ke halaat dekhein.",ctaStart:"A1 se shuru karein →",ctaAllLevels:"Tamam levels dekhein",footerMission:"Making Spanish Learning Accessible to Every Pakistani.",footerNote:"Roman Urdu aur Urdu mein talaffuz ki likhai sirf qareebi rehnumai hai. Spain ke Spanish mein z aur ce/ci ki awaaz English “think” ke th jaisi hoti hai; Urdu “تھ” sirf qareebi guide hai. Browser ki awaaz aap ke phone aur browser par depend karti hai.",
  languageHeading:"Apni language chunein",languageSub:"Website ki zaban select karein.",languageRoman:"Asaan Roman Urdu mein",languageUrdu:"Urdu rasm-ul-khat mein",languageEnglish:"Learn with English support",listen:"▶ Sunen",correct:"¡Muy bien! Gracias ka matlab Shukriya hai.",incorrect:"Dobara koshish karein — Gracias ka matlab Shukriya hai. ¡Sigue practicando!",retryQuiz:"Dobara koshish karein"
 },
 urdu:{
  wordExplorerLink:"ورڈ ایکسپلورر ↗",continueEyebrow:"آپ کا اگلا قدم",continueProgress:"آپ نے {total} میں سے {done} اسباق مکمل کیے ہیں۔ اگلا سبق کھولیں۔",continueToLesson:"{level} سبق {lesson} سے جاری رکھیں۔",progressEyebrow:"آپ کی تعلیم",progressTitle:"آپ کی پیش رفت",progressSubtitle:"ہر لیول کی پیش رفت اور اگلا قدم دیکھیں۔",progressLessons:"{done} / {total} اسباق",progressNext:"اگلا: سبق {lesson}",progressStart:"شروع کریں: سبق {lesson}",progressComplete:"بنیادی اسباق مکمل",knownWords:"آپ کے یاد کیے ہوئے الفاظ: {count}",quickCheckDone:"ہوم پیج کوئک چیک: مکمل ✓",quickCheckPending:"ہوم پیج کوئک چیک: ابھی باقی",progressOpen:"کورس کھولیں",continueDone:"آپ نے {level} کے تمام بنیادی اسباق مکمل کر لیے ہیں۔ اختتامی سرگرمیوں کے لیے کورس صفحہ کھولیں۔",continueAction:"جاری رکھیں →",heroEyebrow:"پاکستان کے لیے مفت ہسپانوی تعلیم",headline:"ہسپانوی سیکھنا<br><em>اب آسان ہے۔</em>",intro:"بالکل ابتدا سے سیکھیں۔ رومن اردو میں سمجھیں، اور اردو و انگریزی کی مدد سے روزمرہ ہسپانوی سیکھیں۔",start:"A1 سے شروع کریں",explorePractice:"مشق دیکھیں",trustLine:"بنیادی اسباق مفت · رومن اردو پہلے · پاکستان کے لیے",
  wordOfDay:"آج کا ہسپانوی لفظ",holaMeaning:"سلام · Hello",statLevels:"سیکھنے کے چھ درجے",statLanguageValue:"رومن اردو",statLanguage:"بنیادی تدریسی زبان",statFreeValue:"مفت",statFree:"بنیادی اسباق مفت ہیں",
  firstStepEyebrow:"آپ کا پہلا قدم",lessonTitle:"آج کے پانچ ہسپانوی الفاظ",lessonSub:"مفید الفاظ سنیں، پڑھیں اور یاد کریں۔",audioNote:"آڈیو آپ کے فون کے براؤزر کی آواز استعمال کرے گی۔ ہسپانوی تلفظ کی کوالٹی ڈیوائس کے لحاظ سے بدل سکتی ہے؛ نیچے دی گئی رہنمائی بھی دیکھیں۔",quickCheck:"مختصر سوال",quizTitle:"ایک چھوٹا سا ٹیسٹ — تیار؟",question:"“Gracias” کا کیا مطلب ہے؟",answerThankYou:"شکریہ",answerGoodbye:"خدا حافظ",answerPlease:"براہِ کرم",
  pathEyebrow:"اپنا درجہ منتخب کریں",pathTitle:"اپنا تعلیمی راستہ چنیں",pathSub:"بالکل نئے ہیں؟ A1 سے شروع کریں۔ ہر درجے کا اپنا کورس صفحہ ہے۔",a1Desc:"ہسپانوی کی بنیاد: سلام، روزمرہ الفاظ اور آسان گفتگو۔",a2Desc:"روزمرہ حالات، ماضی کے تجربات اور منصوبوں پر بات کریں۔",b1Desc:"اپنے تجربات بیان کریں، رائے دیں اور مربوط ہسپانوی استعمال کریں۔",b2Desc:"پیچیدہ خیالات، دلائل اور تفصیلی گفتگو سمجھیں۔",c1Desc:"تعلیمی، پیشہ ورانہ اور باریک مفہوم والی گفتگو بہتر بنائیں۔",c2Desc:"پیچیدہ مواد اور باریک معانی کو درست انداز میں بیان کرنے کی مشق کریں۔",startLevel:"A1 شروع کریں →",openLevel:"کورس کھولیں →",levelNote:"ہر کورس صفحے پر دستیاب اسباق اور اختتامی سرگرمیاں دیکھیں۔ آپ اپنی مناسب سطح براہِ راست کھول سکتے ہیں۔",
  directoryEyebrow:"کورس ڈائریکٹری",directoryTitle:"تمام درجے ایک جگہ",directorySub:"اپنا درجہ کھولیں۔ ہر کورس صفحے پر اس کے اسباق اور سرگرمیاں موجود ہیں۔",directoryBeginner:"ابتدائی کورس",directoryElementary:"ابتدائی سے آگے",directoryIntermediate:"درمیانی کورس",directoryUpper:"اعلیٰ درمیانی کورس",directoryAdvanced:"اعلیٰ کورس",directoryMastery:"اعلیٰ مہارت کا کورس",viewCourse:"کورس دیکھیں →",
  howEyebrow:"سیکھنے کا طریقہ",howTitle:"سیکھنے کا آسان طریقہ",howSub:"ہر سبق اپنی رفتار سے مکمل کریں۔",stepLearnTitle:"سیکھیں",stepLearnDesc:"نئے ہسپانوی الفاظ، قواعد اور حقیقی مثالیں سمجھیں۔",stepPracticeTitle:"مشق کریں",stepPracticeDesc:"سرگرمیوں اور مشقوں سے سیکھی ہوئی بات دہرائیں۔",stepCheckTitle:"جانچیں اور آگے بڑھیں",stepCheckDesc:"کوئز کا نتیجہ دیکھیں، پیش رفت محفوظ کریں اور اگلا سبق کھولیں۔",
  practiceEyebrow:"سیکھی ہوئی بات کی مشق",practiceTitle:"A1 پریکٹس اسٹوڈیو",practiceSub:"A1 مشق کے صفحے پر سیکھنے کے چار طریقے موجود ہیں۔ انہیں آزمائیں۔",openPractice:"پریکٹس اسٹوڈیو کھولیں →",flashcardsTitle:"فلیش کارڈز",flashcardsDesc:"ہسپانوی الفاظ یاد سے بتانے کی مشق۔",matchingTitle:"جوڑ ملائیں",matchingDesc:"ہسپانوی الفاظ کو ان کے معانی سے ملائیں۔",listeningTitle:"سننے کی مشق",listeningDesc:"سن کر درست ہسپانوی لفظ یا مطلب منتخب کریں۔",sentenceTitle:"جملے بنائیں",sentenceDesc:"الفاظ کو درست ترتیب میں رکھ کر جملے بنائیں۔",practiceNote:"یہ چار طریقے A1 پریکٹس اسٹوڈیو میں موجود ہیں۔",
  spainEyebrow:"روزمرہ زندگی کے لیے ہسپانوی",spainTitle:"اسپین لائف کے حالات",spainSub:"اسپین میں روزمرہ کاموں کے لیے عملی زبان۔",transportTitle:"آمدورفت",transportDesc:"میٹرو، بس اور ٹکٹ۔",healthTitle:"صحت",healthDesc:"ڈاکٹر اور فارمیسی۔",airportTitle:"ہوائی اڈہ",airportDesc:"چیک اِن اور ہوائی اڈے پر مدد۔",housingTitle:"رہائش",housingDesc:"کرایہ، گھر اور معاہدہ۔",officesTitle:"سرکاری دفاتر",officesDesc:"ملاقاتیں اور دستاویزات۔",shoppingTitle:"خریداری",shoppingDesc:"بازار، قیمتیں اور ادائیگی۔",
  explorerEyebrow:"تلاش کریں · سمجھیں · سیکھیں",explorerTitle:"ہسپانوی لفظ ایکسپلورر",explorerSub:"ہسپانوی الفاظ کے معنی، مثالیں اور ترجمے دیکھیں۔",explorerCardTitle:"آن لائن لغت کھولیں",explorerCardDesc:"ہسپانوی الفاظ تلاش کریں اور دستیاب معنی، مثالیں اور رومن اردو، اردو یا انگریزی ترجمے دیکھیں۔",explorerAction:"دیکھیں →",
  ctaEyebrow:"آپ کا ہسپانوی سفر",ctaTitle:"آج ہی شروع کریں۔<br><em>ایک سبق سے۔</em>",ctaDesc:"اگر آپ بالکل نئے ہیں تو A1 سے شروع کریں۔ اپنی رفتار سے اسباق، مشق کے اوزار اور اسپین لائف کے حالات دیکھیں۔",ctaStart:"A1 سے شروع کریں →",ctaAllLevels:"تمام درجے دیکھیں",footerMission:"ہر پاکستانی کے لیے ہسپانوی سیکھنا آسان بنانا۔",footerNote:"رومن اردو اور اردو میں تلفظ کی املا صرف قریب ترین مدد ہے۔ اسپین کی ہسپانوی میں z اور ce/ci کی آواز English “think” کے th جیسی ہے؛ اردو “تھ” صرف قریب ترین رہنمائی ہے۔ براؤزر کی آواز آپ کے آلے اور براؤزر پر منحصر ہے۔",
  languageHeading:"اپنی زبان منتخب کریں",languageSub:"ویب سائٹ کی زبان منتخب کریں۔",languageRoman:"آسان رومن اردو میں",languageUrdu:"اردو رسم الخط میں",languageEnglish:"انگریزی کی مدد سے سیکھیں",listen:"▶ سنیں",correct:"بہت خوب! Gracias کا مطلب شکریہ ہے۔",incorrect:"دوبارہ کوشش کریں — Gracias کا مطلب شکریہ ہے۔",retryQuiz:"دوبارہ کوشش کریں"
 },
 english:{
  wordExplorerLink:"Word Explorer ↗",continueEyebrow:"YOUR NEXT STEP",continueProgress:"You have completed {done} of {total} lessons. Open your next lesson.",continueToLesson:"Continue with {level} Lesson {lesson}.",progressEyebrow:"YOUR LEARNING",progressTitle:"Your progress",progressSubtitle:"See your learning across every level and find your next step.",progressLessons:"{done} / {total} lessons",progressNext:"Next: Lesson {lesson}",progressStart:"Start: Lesson {lesson}",progressComplete:"Core lessons complete",knownWords:"Words marked as known: {count}",quickCheckDone:"Homepage Quick Check: complete ✓",quickCheckPending:"Homepage Quick Check: not completed yet",progressOpen:"Open course",continueDone:"You have completed all {level} core lessons. Open the course page for end-of-level activities.",continueAction:"Continue →",heroEyebrow:"FREE SPANISH LEARNING FOR PAKISTAN",headline:"Learn Spanish<br><em>the friendly way.</em>",intro:"Start from zero. Learn everyday Spanish with Roman Urdu explanations and Urdu and English support.",start:"Start with A1",explorePractice:"Explore practice",trustLine:"Free core learning · Roman Urdu first · Made for Pakistan",
  wordOfDay:"SPANISH WORD OF THE DAY",holaMeaning:"Hello · Salam",statLevels:"Six learning pathways",statLanguageValue:"Roman Urdu",statLanguage:"Default learning support",statFreeValue:"Free",statFree:"Core lessons are free",
  firstStepEyebrow:"YOUR FIRST STEP",lessonTitle:"5 Spanish words for today",lessonSub:"Listen, read and remember useful words.",audioNote:"Audio uses your phone browser’s speech voice. Spanish pronunciation quality can vary by device; use the written guide below as well.",quickCheck:"QUICK CHECK",quizTitle:"A quick check — ready?",question:"What does “Gracias” mean?",answerThankYou:"Thank you",answerGoodbye:"Goodbye",answerPlease:"Please",
  pathEyebrow:"CHOOSE YOUR LEVEL",pathTitle:"Choose your learning path",pathSub:"Completely new to Spanish? Start with A1. Each level has its own course page.",a1Desc:"Build the basics: greetings, everyday words and simple conversations.",a2Desc:"Talk about everyday situations, past experiences and plans.",b1Desc:"Describe experiences, share opinions and use connected Spanish.",b2Desc:"Understand complex ideas, arguments and detailed conversations.",c1Desc:"Develop academic, professional and nuanced communication.",c2Desc:"Work towards precise expression across complex material and subtle meanings.",startLevel:"Start A1 →",openLevel:"Open course →",levelNote:"Each course page contains its available lessons and end-of-level activities. You can open the level that suits you directly.",
  directoryEyebrow:"COURSE DIRECTORY",directoryTitle:"Every level in one place",directorySub:"Choose a level. Its course page contains the lesson links and activities for that pathway.",directoryBeginner:"Beginner course",directoryElementary:"Elementary course",directoryIntermediate:"Intermediate course",directoryUpper:"Upper-intermediate course",directoryAdvanced:"Advanced course",directoryMastery:"Highly proficient course",viewCourse:"View course →",
  howEyebrow:"HOW TO LEARN",howTitle:"A simple way to learn",howSub:"Work through each lesson at your own pace.",stepLearnTitle:"Learn",stepLearnDesc:"Understand new Spanish words, grammar and real-life examples.",stepPracticeTitle:"Practise",stepPracticeDesc:"Use activities and exercises to practise what you have learned.",stepCheckTitle:"Check and continue",stepCheckDesc:"Review quiz feedback, save your progress and open the next lesson.",
  practiceEyebrow:"PRACTISE WHAT YOU LEARN",practiceTitle:"A1 Practice Studio",practiceSub:"The A1 practice page includes four learning modes. Give them a try.",openPractice:"Open practice studio →",flashcardsTitle:"Flashcards",flashcardsDesc:"Practise recalling Spanish words.",matchingTitle:"Matching",matchingDesc:"Match Spanish words with their meanings.",listeningTitle:"Listening",listeningDesc:"Listen and choose the correct Spanish word or meaning.",sentenceTitle:"Sentence building",sentenceDesc:"Put words in the correct order to build sentences.",practiceNote:"These four modes are available in the A1 Practice Studio.",
  spainEyebrow:"SPANISH FOR EVERYDAY LIFE",spainTitle:"Spain Life scenarios",spainSub:"Practical language for everyday situations in Spain.",transportTitle:"Transport",transportDesc:"Metro, buses and tickets.",healthTitle:"Healthcare",healthDesc:"Doctors and pharmacies.",airportTitle:"Airport",airportDesc:"Check-in and getting help at the airport.",housingTitle:"Housing",housingDesc:"Renting, homes and contracts.",officesTitle:"Public offices",officesDesc:"Appointments and documents.",shoppingTitle:"Shopping",shoppingDesc:"Markets, prices and payment.",
  explorerEyebrow:"LOOK UP · UNDERSTAND · LEARN",explorerTitle:"Spanish Word Explorer",explorerSub:"Explore meanings, examples and translations for Spanish words.",explorerCardTitle:"Open the online dictionary",explorerCardDesc:"Search Spanish words and explore available meanings, examples and translations in Roman Urdu, Urdu or English.",explorerAction:"Explore →",
  ctaEyebrow:"YOUR SPANISH JOURNEY",ctaTitle:"Start today.<br><em>One lesson at a time.</em>",ctaDesc:"If you are a complete beginner, start with A1. Explore lessons, practice tools and Spain Life scenarios at your own pace.",ctaStart:"Start with A1 →",ctaAllLevels:"Explore all levels",footerMission:"Making Spanish Learning Accessible to Every Pakistani.",footerNote:"Roman Urdu and Urdu pronunciation spellings are approximate learning aids. In Castilian Spanish, z and ce/ci sound like the “th” in “think”; Urdu “تھ” is only an approximation. Browser speech playback depends on your device and browser.",
  languageHeading:"Choose your language",languageSub:"Select the website language.",languageRoman:"Simple Roman Urdu",languageUrdu:"In Urdu script",languageEnglish:"Learn with English support",listen:"▶ Listen",correct:"¡Muy bien! Gracias means Thank you.",incorrect:"Not quite — Gracias means Thank you. ¡Sigue practicando!",retryQuiz:"Try again"
 }
};
const labels={roman:"Roman Urdu",urdu:"اردو",english:"English"};
let language="roman";
try{language=localStorage.getItem("ss-language")||"roman"}catch(_){}
if(!copy[language])language="roman";
let completed=[];
try{const stored=JSON.parse(localStorage.getItem("ss-completed")||"[]");if(Array.isArray(stored))completed=stored}catch(_){}
function speak(text){
 if(!("speechSynthesis"in window)){alert("Speech playback is not available in this browser. You can still read the pronunciation guide.");return}
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang="es-ES";utterance.rate=.85;
 window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
}
function getDailyWords(){
 const today=new Date();
 const dayNumber=Math.floor((Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())-Date.UTC(today.getFullYear(),0,0))/86400000);
 const start=dayNumber%words.length;
 return Array.from({length:5},(_,index)=>words[(start+index)%words.length]);
}
function renderWords(){
 const grid=document.getElementById("wordGrid");if(!grid)return;
 const daily=getDailyWords();
 grid.innerHTML=daily.map(word=>{const meaning=language==="urdu"?word.urduMeaning:language==="english"?word.en:word.romanMeaning;return '<article class="word-card"><span class="spanish" lang="es">'+word.es+'</span><span class="meaning">'+meaning+'</span><span class="pronounce">'+word.roman+'</span><span class="urdu" lang="ur" dir="rtl">'+word.urdu+'</span><button class="speak" data-speak="'+word.es+'" type="button">'+copy[language].listen+'</button></article>'}).join("");
 grid.querySelectorAll("[data-speak]").forEach(button=>button.addEventListener("click",()=>speak(button.dataset.speak)));
 const featured=daily[0];
 const featuredMeaning=language==="urdu"?featured.urduMeaning:language==="english"?featured.en:featured.romanMeaning;
 const dailyWord=document.getElementById("dailyWord"),dailyMeaning=document.getElementById("dailyMeaning"),dailyPronounce=document.getElementById("dailyPronounce"),dailySpeak=document.getElementById("dailySpeak");
 if(dailyWord)dailyWord.textContent=featured.es;
 if(dailyMeaning)dailyMeaning.textContent=featuredMeaning;
 if(dailyPronounce)dailyPronounce.textContent=featured.roman;
 if(dailySpeak){dailySpeak.setAttribute("aria-label","Listen to "+featured.es+" in Spanish");dailySpeak.onclick=()=>speak(featured.es);}
}

const progressLevels=[
 {level:"A1",key:"ss-a1-done",total:25,folder:"a1"},
 {level:"A2",key:"ss-a2-done",total:23,folder:"a2"},
 {level:"B1",key:"ss-b1-done",total:24,folder:"b1"},
 {level:"B2",key:"ss-b2-done",total:24,folder:"b2"},
 {level:"C1",key:"ss-c1-done",total:24,folder:"c1"},
 {level:"C2",key:"ss-c2-done",total:24,folder:"c2"}
];
function readProgressIds(key){
 try{const value=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value.map(String):[]}catch(_){return[]}
}
function renderContinueLearning(){
 const card=document.getElementById("continueLearning");if(!card)return;
 const message=document.getElementById("continueMessage");
 const link=document.getElementById("continueLink");
 const strings=copy[language]||copy.roman;
 const readLevelProgress=(pathway)=>new Set(readProgressIds(pathway.key).filter(id=>{
  const match=/^lesson-(\d{2})$/.exec(id);
  return match&&Number(match[1])<=pathway.total;
 }));
 let target=null;
 let lastVisited=null;
 try{
  const saved=JSON.parse(localStorage.getItem("ss-last-lesson")||"null");
  if(saved&&typeof saved==="object"&&typeof saved.folder==="string"&&typeof saved.level==="string"&&/^lesson-\d{2}$/.test(saved.lessonId)){
   const pathway=progressLevels.find(item=>item.folder===saved.folder&&item.level===saved.level);
   if(pathway)lastVisited={pathway,lessonId:saved.lessonId};
  }
 }catch(_){}
 if(lastVisited){
  const pathway=lastVisited.pathway;
  const done=readLevelProgress(pathway);
  const visitedNumber=Number(lastVisited.lessonId.slice(-2));
  if(visitedNumber>=1&&visitedNumber<=pathway.total&&!done.has(lastVisited.lessonId)){
   target={pathway,number:visitedNumber,done};
  }else{
   for(let number=visitedNumber+1;number<=pathway.total;number++){
    if(!done.has("lesson-"+String(number).padStart(2,"0"))){target={pathway,number,done};break;}
   }
   if(!target)for(let number=1;number<=pathway.total;number++){
    if(!done.has("lesson-"+String(number).padStart(2,"0"))){target={pathway,number,done};break;}
   }
  }
 }
 if(!target){
  let active=null;
  for(const pathway of progressLevels){
   const done=readLevelProgress(pathway);
   if(done.size)active={pathway,done};
  }
  if(!active)return;
  for(let number=1;number<=active.pathway.total;number++){
   if(!active.done.has("lesson-"+String(number).padStart(2,"0"))){target={pathway:active.pathway,number,done:active.done};break;}
  }
  if(!target){
   message.textContent=strings.continueDone.replace("{level}",active.pathway.level);
   link.href=active.pathway.folder+"/index.html";
   link.setAttribute("aria-label",active.pathway.level+" course page");
   link.textContent=strings.continueAction;
   card.hidden=false;
   return;
  }
 }
 const lesson=String(target.number).padStart(2,"0");
 message.textContent=strings.continueToLesson.replace("{level}",target.pathway.level).replace("{lesson}",lesson);
 link.href=target.pathway.folder+"/lesson-"+lesson+".html";
 link.setAttribute("aria-label",target.pathway.level+" lesson "+lesson);
 link.textContent=strings.continueAction;
 card.hidden=false;
}


function renderProgressOverview(){
 const grid=document.getElementById("progressOverview");
 if(!grid)return;
 const strings=copy[language]||copy.roman;
 grid.innerHTML=progressLevels.map(pathway=>{
  const done=new Set(readProgressIds(pathway.key).filter(id=>/^lesson-(\d{2})$/.test(id)&&Number(id.slice(-2))<=pathway.total));
  let next=0;
  for(let number=1;number<=pathway.total;number++)if(!done.has("lesson-"+String(number).padStart(2,"0"))){next=number;break;}
  const percent=Math.round(done.size/pathway.total*100);
  const lesson=String(next||pathway.total).padStart(2,"0");
  const action=next?(done.size?strings.progressNext:strings.progressStart).replace("{lesson}",lesson):strings.progressComplete;
  const href=next?pathway.folder+"/lesson-"+lesson+".html":pathway.folder+"/index.html";
  return '<article class="progress-level-card"><div class="progress-level-head"><strong>'+pathway.level+'</strong><span>'+strings.progressLessons.replace("{done}",String(done.size)).replace("{total}",String(pathway.total))+'</span></div><div class="progress-track" role="progressbar" aria-label="'+pathway.level+' progress" aria-valuemin="0" aria-valuemax="'+pathway.total+'" aria-valuenow="'+done.size+'"><span style="width:'+percent+'%"></span></div><a href="'+href+'">'+action+' <span aria-hidden="true">→</span></a></article>';
 }).join("");
 let known=[];
 try{const stored=JSON.parse(localStorage.getItem("ss-practice-flash")||"[]");if(Array.isArray(stored))known=[...new Set(stored.filter(value=>typeof value==="string"))]}catch(_){}
 const knownEl=document.getElementById("knownWordsSummary");
 if(knownEl)knownEl.textContent=strings.knownWords.replace("{count}",String(known.length));
 let quizDone=false;
 try{const stored=JSON.parse(localStorage.getItem("ss-completed")||"[]");quizDone=Array.isArray(stored)&&stored.includes("quiz1")}catch(_){}
 const quizEl=document.getElementById("quickCheckSummary");
 if(quizEl)quizEl.textContent=quizDone?strings.quickCheckDone:strings.quickCheckPending;
}

function applyLanguage(){
 const strings=copy[language]||copy.roman;
 document.querySelectorAll("[data-i18n]").forEach(element=>{const key=element.dataset.i18n;if(strings[key]!==undefined)element.innerHTML=strings[key]});
 document.documentElement.lang=language==="urdu"?"ur":language==="roman"?"ur-Latn":"en";
 document.documentElement.dir=language==="urdu"?"rtl":"ltr";document.body.dir=language==="urdu"?"rtl":"ltr";
 const button=document.getElementById("languageButton");if(button)button.textContent=(labels[language]||labels.roman)+" ▾";
 document.querySelectorAll("[data-language-choice]").forEach(choice=>choice.setAttribute("aria-pressed",String(choice.dataset.languageChoice===language)));
 const nav=document.querySelector(".mobile-nav");if(nav){nav.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(strings[key])el.textContent=strings[key]})}
 renderWords();renderContinueLearning();renderProgressOverview();
}
function openLanguagePicker(){
 let dialog=document.getElementById("languageDialog");
 if(!dialog){
  dialog=document.createElement("dialog");dialog.id="languageDialog";dialog.className="language-dialog";
  dialog.innerHTML='<form method="dialog" class="language-sheet"><div class="sheet-handle"></div><div class="sheet-heading"><div><span class="eyebrow">LANGUAGE / زبان</span><h2 data-i18n="languageHeading">Choose your language</h2><p data-i18n="languageSub">Select the website language.</p></div><button class="sheet-close" aria-label="Close">×</button></div><div class="language-options"><button type="button" data-language-choice="roman"><span>Roman Urdu</span><small data-i18n="languageRoman">Simple Roman Urdu</small><b>✓</b></button><button type="button" data-language-choice="urdu"><span lang="ur" dir="rtl">اردو</span><small data-i18n="languageUrdu">In Urdu script</small><b>✓</b></button><button type="button" data-language-choice="english"><span>English</span><small data-i18n="languageEnglish">Learn with English support</small><b>✓</b></button></div></form>';
  document.body.append(dialog);
  dialog.addEventListener("click",event=>{if(event.target===dialog){dialog.close();return}const choice=event.target.closest("[data-language-choice]");if(choice){language=choice.dataset.languageChoice;try{localStorage.setItem("ss-language",language)}catch(_){}applyLanguage();dialog.close()}});
 }
 applyLanguage();dialog.showModal();
}
function addDesktopNavigation(){
 const header=document.querySelector(".topbar");
 if(!header||header.querySelector(".desktop-nav"))return;
 const nav=document.createElement("nav");
 nav.className="desktop-nav";
 nav.setAttribute("aria-label","Main navigation");
 nav.innerHTML='<a href="./" data-i18n="navHome">Home</a><a href="a1/index.html" data-i18n="navLearn">Learn</a><a href="#practice-tools" data-i18n="navPractice">Practice</a><a href="#progress" data-i18n="navProgress">Progress</a>';
 const actions=header.querySelector(".top-actions");
 header.insertBefore(nav,actions||null);
}
function addMobileNavigation(){
 if(document.querySelector(".mobile-nav"))return;
 const nav=document.createElement("nav");nav.className="mobile-nav";nav.setAttribute("aria-label","Main navigation");
 nav.innerHTML='<a class="active" href="./" aria-current="page"><span>⌂</span><small data-i18n="navHome">Home</small></a><a href="a1/index.html"><span>▤</span><small data-i18n="navLearn">Learn</small></a><a href="#practice-tools"><span>✦</span><small data-i18n="navPractice">Practice</small></a><a href="#progress"><span>◔</span><small data-i18n="navProgress">Progress</small></a><button type="button" id="navLanguage"><span>文</span><small data-i18n="navLanguage">Language</small></button>';
 document.body.append(nav);document.getElementById("navLanguage").addEventListener("click",openLanguagePicker);
}
const mobileLabels={roman:{navHome:"Home",navLearn:"Learn",navPractice:"Practice",navProgress:"Courses",navLanguage:"Language"},urdu:{navHome:"گھر",navLearn:"سیکھیں",navPractice:"مشق",navProgress:"کورسز",navLanguage:"زبان"},english:{navHome:"Home",navLearn:"Learn",navPractice:"Practice",navProgress:"Courses",navLanguage:"Language"}};
copy.roman.navHome="Home";copy.roman.navLearn="Seekhein";copy.roman.navPractice="Practice";copy.roman.navProgress="Progress";copy.roman.navLanguage="Zaban";
copy.urdu.navHome="گھر";copy.urdu.navLearn="سیکھیں";copy.urdu.navPractice="مشق";copy.urdu.navProgress="پیش رفت";copy.urdu.navLanguage="زبان";
copy.english.navHome="Home";copy.english.navLearn="Learn";copy.english.navPractice="Practice";copy.english.navProgress="Progress";copy.english.navLanguage="Language";
const languageButton=document.getElementById("languageButton");if(languageButton)languageButton.addEventListener("click",openLanguagePicker);
const answers=document.getElementById("answers");
const retryButton=document.getElementById("retryQuiz");
function shuffleQuickAnswers(){
 if(!answers)return;
 const options=[...answers.querySelectorAll("button[data-answer]")];
 for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}
 options.forEach(button=>answers.append(button));
}
if(answers){
 shuffleQuickAnswers();
 answers.addEventListener("click",event=>{
  const selected=event.target.closest("button[data-answer]");
  if(!selected||selected.disabled)return;
  const correct=selected.dataset.answer==="Thank you";
  const feedback=document.getElementById("feedback");
  answers.querySelectorAll("button[data-answer]").forEach(button=>{
   button.disabled=true;
   button.classList.remove("correct","wrong");
   if(button.dataset.answer==="Thank you")button.classList.add("correct");
  });
  if(!correct){selected.classList.remove("correct");selected.classList.add("wrong");}
  if(feedback)feedback.textContent=correct?copy[language].correct:copy[language].incorrect;
  if(correct&&!completed.includes("quiz1")){
   completed.push("quiz1");
   try{localStorage.setItem("ss-completed",JSON.stringify(completed))}catch(_){}
  }
  if(retryButton)retryButton.hidden=false;
 });
}
if(retryButton)retryButton.addEventListener("click",()=>{
 if(answers)answers.querySelectorAll("button[data-answer]").forEach(button=>{
  button.disabled=false;
  button.classList.remove("correct","wrong");
 });
 const feedback=document.getElementById("feedback");
 if(feedback)feedback.textContent="";
 retryButton.hidden=true;
 shuffleQuickAnswers();
});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
addMobileNavigation();addDesktopNavigation();applyLanguage();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
