const words=[
 {es:"Hola",en:"Hello",romanMeaning:"Salam",urduMeaning:"سلام",roman:"OH-la",urdu:"ہولا"},
 {es:"Gracias",en:"Thank you",romanMeaning:"Shukriya",urduMeaning:"شکریہ",roman:"GRA-thyas",urdu:"گراسیاس"},
 {es:"Por favor",en:"Please",romanMeaning:"Meherbani karke",urduMeaning:"براہِ کرم",roman:"por fa-VOR",urdu:"پور فابور"},
 {es:"Adiós",en:"Goodbye",romanMeaning:"Khuda hafiz",urduMeaning:"خدا حافظ",roman:"a-DYOS",urdu:"ادیوس"},
 {es:"Buenos días",en:"Good morning",romanMeaning:"Subah bakhair",urduMeaning:"صبح بخیر",roman:"BWE-nos DEE-as",urdu:"بوینوس دیاس"}
];
const copy={
 roman:{
  wordExplorerLink:"Alfaaz ki talaash ↗",continueEyebrow:"AAP KA AGLA QADAM",continueProgress:"Aap ka agla qadam: {level} Lesson {lesson}: {title}. Aap ne {total} mein se {done} lessons complete kiye.",continueDone:"Aap ne {level} ke tamam core lessons complete kar liye hain. Course page par closing activities dekhein.",continueAction:"Continue →",progressTitle:"Aap ki progress",progressSummary:"Aap ne {total} mein se {done} lessons complete kiye.",progressKnown:"A1 flashcards mein {count} words ko known mark kiya.",progressLevels:"Level-wise progress",progressNext:"Aap ka agla qadam",progressNoProgress:"Abhi koi lesson progress save nahi hui.",progressStart:"A1 se shuru karein →",progressClose:"Band karein",heroEyebrow:"PAKISTAN KE LIYE FREE SPANISH LEARNING",headline:"Spanish seekhna<br><em>ab asaan hai.</em>",intro:"Bilkul zero se shuru karein. Roman Urdu mein samjhein, Urdu aur English support ke saath rozmarrah Spanish seekhein.",start:"A1 se shuru karein",explorePractice:"Mashq ke tareeqe dekhein",trustLine:"Free core learning · Roman Urdu first · Pakistan ke liye",
  wordOfDay:"AAJ KA SPANISH LAFZ",holaMeaning:"Hello · Salam",statLevels:"Chhay learning levels",statLanguageValue:"Roman Urdu",statLanguage:"Default learning support",statFreeValue:"Free",statFree:"Core lessons muft hain",
  firstStepEyebrow:"AAP KA PEHLA QADAM",lessonTitle:"Aaj ke 5 Spanish words",lessonSub:"Kaam ke Spanish alfaaz sunein, parhein aur yaad karein.",audioNote:"Audio aap ke phone ke browser ki awaaz se chalegi. Spanish pronunciation device ke mutabiq farq ho sakti hai; neeche di gayi guide se bhi madad lein.",quickCheck:"CHHOTA SA TEST",quizTitle:"Chhota sa test — ready?",question:"“Gracias” ka kya matlab hai?",answerThankYou:"Shukriya",answerGoodbye:"Khuda hafiz",answerPlease:"Meherbani karke",
  pathEyebrow:"APNA LEVEL CHUNEIN",pathTitle:"Apna learning path chunein",pathSub:"Bilkul beginner hain? A1 se shuru karein. Har level ka apna course page hai.",a1Desc:"Spanish ki bunyaad: greetings, daily words aur simple conversations.",a2Desc:"Rozmarrah situations, past experiences aur plans par baat karein.",b1Desc:"Apne tajurbe bayan karein, opinions dein aur connected Spanish use karein.",b2Desc:"Complex ideas, arguments aur detailed conversations ko samjhein.",c1Desc:"Academic, professional aur nuanced communication ko develop karein.",c2Desc:"Complex material aur subtle meanings ke saath precise expression par kaam karein.",startLevel:"A1 shuru karein →",openLevel:"Course kholein →",levelNote:"Har level ke course page par available lessons aur end-of-level activities dekhein. Aap apni munasib level ko seedha open kar sakte hain.",
  directoryEyebrow:"COURSE DIRECTORY",directoryTitle:"Tamam levels aik jagah",directorySub:"Apna level kholein. Har course page par us level ke lesson links aur activities milengi.",directoryBeginner:"Beginner course",directoryElementary:"Elementary course",directoryIntermediate:"Intermediate course",directoryUpper:"Upper-intermediate course",directoryAdvanced:"Advanced course",directoryMastery:"Highly proficient course",viewCourse:"Course dekhein →",
  howEyebrow:"SEEKHNE KA TAREEQA",howTitle:"Seekhne ka simple tareeqa",howSub:"Har lesson ko apni pace par complete karein.",stepLearnTitle:"Seekhein",stepLearnDesc:"Naye Spanish words, grammar aur real-life examples samjhein.",stepPracticeTitle:"Practice karein",stepPracticeDesc:"Activities aur exercises se jo seekha hai uski practice karein.",stepCheckTitle:"Check aur continue",stepCheckDesc:"Quiz feedback dekhein, progress save karein aur agla lesson kholein.",
  practiceEyebrow:"JO SEEKHA HAI USKI PRACTICE",practiceTitle:"A1 mein mashq karne ki jagah",practiceSub:"A1 mein seekhe hue alfaaz aur jumlay chaar asaan tareeqon se dohrayein.",openPractice:"Mashq shuru karein →",flashcardsTitle:"Yaad karne ke cards",flashcardsDesc:"Bina dekhe Spanish alfaaz yaad karne ki mashq.",matchingTitle:"Matching · Jor milayein",matchingDesc:"Spanish alfaaz ko unke sahi matlab se milayein.",listeningTitle:"Sun kar pehchanein",listeningDesc:"Awaaz sun kar sahi Spanish lafz ya matlab chunein.",sentenceTitle:"Jumlay banayein",sentenceDesc:"Alfaaz ko sahi tarteeb mein rakh kar Spanish jumlay banayein.",practiceNote:"Yeh chaaron tareeqe A1 ke liye hain. Kisi aik ko chunein aur mashq shuru karein.",
  spainEyebrow:"ROZMARrah ZINDAGI KE LIYE SPANISH",spainTitle:"Spain ki rozmarrah zindagi ke halaat",spainSub:"Spain mein safar, rehne aur roz ke kaam karne mein kaam aane wali Spanish.",transportTitle:"Transport",transportDesc:"Metro, bus aur tickets.",healthTitle:"Healthcare",healthDesc:"Doctor aur pharmacy.",airportTitle:"Airport",airportDesc:"Check-in aur airport par madad.",housingTitle:"Housing",housingDesc:"Rent, ghar aur contract.",officesTitle:"Public offices",officesDesc:"Appointments aur documents.",shoppingTitle:"Shopping",shoppingDesc:"Market, prices aur payment.",
  explorerEyebrow:"TALAASH KAREIN · SAMJHEIN · SEEKHEIN",explorerTitle:"Spanish alfaaz ki talaash",explorerSub:"Spanish alfaaz ke matlab, misaalein aur tarjume dhoondein.",explorerCardTitle:"Online lughat kholein",explorerCardDesc:"Spanish words search karein aur available meanings, examples aur Roman Urdu, Urdu ya English translations dekhein.",explorerAction:"Alfaaz dhoondein →",
  ctaEyebrow:"AAP KA SPANISH SAFAR",ctaTitle:"Aaj hi shuru karein.<br><em>Aik lesson se.</em>",ctaDesc:"Agar aap bilkul naye hain to A1 se shuru karein. Apni raftaar se sabaq, mashq aur Spain ki rozmarrah zindagi ke halaat dekhein.",ctaStart:"A1 se shuru karein →",ctaAllLevels:"Tamam levels dekhein",footerMission:"Making Spanish Learning Accessible to Every Pakistani.",footerNote:"Roman Urdu aur Urdu mein talaffuz ki likhai sirf qareebi rehnumai hai. Browser ki awaaz aap ke phone aur browser par depend karti hai.",
  languageHeading:"Apni language chunein",languageSub:"Website ki zaban select karein.",languageRoman:"Asaan Roman Urdu mein",languageUrdu:"Urdu rasm-ul-khat mein",languageEnglish:"Learn with English support",listen:"▶ Sunen",correct:"¡Muy bien! Gracias ka matlab Shukriya hai.",incorrect:"Dobara koshish karein — Gracias ka matlab Shukriya hai. ¡Sigue practicando!",retryQuiz:"Dobara koshish karein ↻"
 },
 urdu:{
  wordExplorerLink:"ورڈ ایکسپلورر ↗",continueEyebrow:"آپ کا اگلا قدم",continueProgress:"آپ کا اگلا قدم: {level} سبق {lesson}: {title}۔ آپ نے {total} میں سے {done} اسباق مکمل کیے ہیں۔",continueDone:"آپ نے {level} کے تمام بنیادی اسباق مکمل کر لیے ہیں۔ اختتامی سرگرمیوں کے لیے کورس صفحہ کھولیں۔",continueAction:"جاری رکھیں →",progressTitle:"آپ کی پیش رفت",progressSummary:"آپ نے {total} میں سے {done} اسباق مکمل کیے ہیں۔",progressKnown:"A1 فلیش کارڈز میں {count} الفاظ کو یاد شدہ نشان لگایا ہے۔",progressLevels:"ہر لیول کی پیش رفت",progressNext:"آپ کا اگلا قدم",progressNoProgress:"ابھی کسی سبق کی پیش رفت محفوظ نہیں ہوئی۔",progressStart:"A1 سے شروع کریں →",progressClose:"بند کریں",heroEyebrow:"پاکستان کے لیے مفت ہسپانوی تعلیم",headline:"ہسپانوی سیکھنا<br><em>اب آسان ہے۔</em>",intro:"بالکل ابتدا سے سیکھیں۔ رومن اردو میں سمجھیں، اور اردو و انگریزی کی مدد سے روزمرہ ہسپانوی سیکھیں۔",start:"A1 سے شروع کریں",explorePractice:"مشق دیکھیں",trustLine:"بنیادی اسباق مفت · رومن اردو پہلے · پاکستان کے لیے",
  wordOfDay:"آج کا ہسپانوی لفظ",holaMeaning:"سلام · Hello",statLevels:"سیکھنے کے چھ درجے",statLanguageValue:"رومن اردو",statLanguage:"بنیادی تدریسی زبان",statFreeValue:"مفت",statFree:"بنیادی اسباق مفت ہیں",
  firstStepEyebrow:"آپ کا پہلا قدم",lessonTitle:"آج کے پانچ ہسپانوی الفاظ",lessonSub:"مفید الفاظ سنیں، پڑھیں اور یاد کریں۔",audioNote:"آڈیو آپ کے فون کے براؤزر کی آواز استعمال کرے گی۔ ہسپانوی تلفظ کی کوالٹی ڈیوائس کے لحاظ سے بدل سکتی ہے؛ نیچے دی گئی رہنمائی بھی دیکھیں۔",quickCheck:"مختصر سوال",quizTitle:"ایک چھوٹا سا ٹیسٹ — تیار؟",question:"“Gracias” کا کیا مطلب ہے؟",answerThankYou:"شکریہ",answerGoodbye:"خدا حافظ",answerPlease:"براہِ کرم",
  pathEyebrow:"اپنا درجہ منتخب کریں",pathTitle:"اپنا تعلیمی راستہ چنیں",pathSub:"بالکل نئے ہیں؟ A1 سے شروع کریں۔ ہر درجے کا اپنا کورس صفحہ ہے۔",a1Desc:"ہسپانوی کی بنیاد: سلام، روزمرہ الفاظ اور آسان گفتگو۔",a2Desc:"روزمرہ حالات، ماضی کے تجربات اور منصوبوں پر بات کریں۔",b1Desc:"اپنے تجربات بیان کریں، رائے دیں اور مربوط ہسپانوی استعمال کریں۔",b2Desc:"پیچیدہ خیالات، دلائل اور تفصیلی گفتگو سمجھیں۔",c1Desc:"تعلیمی، پیشہ ورانہ اور باریک مفہوم والی گفتگو بہتر بنائیں۔",c2Desc:"پیچیدہ مواد اور باریک معانی کو درست انداز میں بیان کرنے کی مشق کریں۔",startLevel:"A1 شروع کریں →",openLevel:"کورس کھولیں →",levelNote:"ہر کورس صفحے پر دستیاب اسباق اور اختتامی سرگرمیاں دیکھیں۔ آپ اپنی مناسب سطح براہِ راست کھول سکتے ہیں۔",
  directoryEyebrow:"کورس ڈائریکٹری",directoryTitle:"تمام درجے ایک جگہ",directorySub:"اپنا درجہ کھولیں۔ ہر کورس صفحے پر اس کے اسباق اور سرگرمیاں موجود ہیں۔",directoryBeginner:"ابتدائی کورس",directoryElementary:"ابتدائی سے آگے",directoryIntermediate:"درمیانی کورس",directoryUpper:"اعلیٰ درمیانی کورس",directoryAdvanced:"اعلیٰ کورس",directoryMastery:"اعلیٰ مہارت کا کورس",viewCourse:"کورس دیکھیں →",
  howEyebrow:"سیکھنے کا طریقہ",howTitle:"سیکھنے کا آسان طریقہ",howSub:"ہر سبق اپنی رفتار سے مکمل کریں۔",stepLearnTitle:"سیکھیں",stepLearnDesc:"نئے ہسپانوی الفاظ، قواعد اور حقیقی مثالیں سمجھیں۔",stepPracticeTitle:"مشق کریں",stepPracticeDesc:"سرگرمیوں اور مشقوں سے سیکھی ہوئی بات دہرائیں۔",stepCheckTitle:"جانچیں اور آگے بڑھیں",stepCheckDesc:"کوئز کا نتیجہ دیکھیں، پیش رفت محفوظ کریں اور اگلا سبق کھولیں۔",
  practiceEyebrow:"سیکھی ہوئی بات کی مشق",practiceTitle:"A1 پریکٹس اسٹوڈیو",practiceSub:"A1 مشق کے صفحے پر سیکھنے کے چار طریقے موجود ہیں۔ انہیں آزمائیں۔",openPractice:"پریکٹس اسٹوڈیو کھولیں →",flashcardsTitle:"فلیش کارڈز",flashcardsDesc:"ہسپانوی الفاظ یاد سے بتانے کی مشق۔",matchingTitle:"Matching · جوڑ ملائیں",matchingDesc:"ہسپانوی الفاظ کو ان کے معانی سے ملائیں۔",listeningTitle:"سننے کی مشق",listeningDesc:"سن کر درست ہسپانوی لفظ یا مطلب منتخب کریں۔",sentenceTitle:"جملے بنائیں",sentenceDesc:"الفاظ کو درست ترتیب میں رکھ کر جملے بنائیں۔",practiceNote:"یہ چار طریقے A1 پریکٹس اسٹوڈیو میں موجود ہیں۔",
  spainEyebrow:"روزمرہ زندگی کے لیے ہسپانوی",spainTitle:"اسپین لائف کے حالات",spainSub:"اسپین میں روزمرہ کاموں کے لیے عملی زبان۔",transportTitle:"آمدورفت",transportDesc:"میٹرو، بس اور ٹکٹ۔",healthTitle:"صحت",healthDesc:"ڈاکٹر اور فارمیسی۔",airportTitle:"ہوائی اڈہ",airportDesc:"چیک اِن اور ہوائی اڈے پر مدد۔",housingTitle:"رہائش",housingDesc:"کرایہ، گھر اور معاہدہ۔",officesTitle:"سرکاری دفاتر",officesDesc:"ملاقاتیں اور دستاویزات۔",shoppingTitle:"خریداری",shoppingDesc:"بازار، قیمتیں اور ادائیگی۔",
  explorerEyebrow:"تلاش کریں · سمجھیں · سیکھیں",explorerTitle:"ہسپانوی لفظ ایکسپلورر",explorerSub:"ہسپانوی الفاظ کے معنی، مثالیں اور ترجمے دیکھیں۔",explorerCardTitle:"آن لائن لغت کھولیں",explorerCardDesc:"ہسپانوی الفاظ تلاش کریں اور دستیاب معنی، مثالیں اور رومن اردو، اردو یا انگریزی ترجمے دیکھیں۔",explorerAction:"دیکھیں →",
  ctaEyebrow:"آپ کا ہسپانوی سفر",ctaTitle:"آج ہی شروع کریں۔<br><em>ایک سبق سے۔</em>",ctaDesc:"اگر آپ بالکل نئے ہیں تو A1 سے شروع کریں۔ اپنی رفتار سے اسباق، مشق کے اوزار اور اسپین لائف کے حالات دیکھیں۔",ctaStart:"A1 سے شروع کریں →",ctaAllLevels:"تمام درجے دیکھیں",footerMission:"ہر پاکستانی کے لیے ہسپانوی سیکھنا آسان بنانا۔",footerNote:"رومن اردو اور اردو میں تلفظ کی املا صرف قریب ترین مدد ہے۔ براؤزر کی آواز آپ کے آلے اور براؤزر پر منحصر ہے۔",
  languageHeading:"اپنی زبان منتخب کریں",languageSub:"ویب سائٹ کی زبان منتخب کریں۔",languageRoman:"آسان رومن اردو میں",languageUrdu:"اردو رسم الخط میں",languageEnglish:"انگریزی کی مدد سے سیکھیں",listen:"▶ سنیں",correct:"بہت خوب! Gracias کا مطلب شکریہ ہے۔",incorrect:"دوبارہ کوشش کریں — Gracias کا مطلب شکریہ ہے۔",retryQuiz:"دوبارہ کوشش کریں ↻"
 },
 english:{
  wordExplorerLink:"Word Explorer ↗",continueEyebrow:"YOUR NEXT STEP",continueProgress:"Next: {level} Lesson {lesson}: {title}. You have completed {done} of {total} lessons.",continueDone:"You have completed all {level} core lessons. Open the course page for end-of-level activities.",continueAction:"Continue →",progressTitle:"Your progress",progressSummary:"You have completed {done} of {total} lessons.",progressKnown:"A1 flashcards marked as known: {count} words.",progressLevels:"Progress by level",progressNext:"Your next step",progressNoProgress:"No lesson progress has been saved yet.",progressStart:"Start with A1 →",progressClose:"Close",heroEyebrow:"FREE SPANISH LEARNING FOR PAKISTAN",headline:"Learn Spanish<br><em>the friendly way.</em>",intro:"Start from zero. Learn everyday Spanish with Roman Urdu explanations and Urdu and English support.",start:"Start with A1",explorePractice:"Explore practice",trustLine:"Free core learning · Roman Urdu first · Made for Pakistan",
  wordOfDay:"SPANISH WORD OF THE DAY",holaMeaning:"Hello · Salam",statLevels:"Six learning pathways",statLanguageValue:"Roman Urdu",statLanguage:"Default learning support",statFreeValue:"Free",statFree:"Core lessons are free",
  firstStepEyebrow:"YOUR FIRST STEP",lessonTitle:"5 Spanish words for today",lessonSub:"Listen, read and remember useful words.",audioNote:"Audio uses your phone browser’s speech voice. Spanish pronunciation quality can vary by device; use the written guide below as well.",quickCheck:"QUICK CHECK",quizTitle:"A quick check — ready?",question:"What does “Gracias” mean?",answerThankYou:"Thank you",answerGoodbye:"Goodbye",answerPlease:"Please",
  pathEyebrow:"CHOOSE YOUR LEVEL",pathTitle:"Choose your learning path",pathSub:"Completely new to Spanish? Start with A1. Each level has its own course page.",a1Desc:"Build the basics: greetings, everyday words and simple conversations.",a2Desc:"Talk about everyday situations, past experiences and plans.",b1Desc:"Describe experiences, share opinions and use connected Spanish.",b2Desc:"Understand complex ideas, arguments and detailed conversations.",c1Desc:"Develop academic, professional and nuanced communication.",c2Desc:"Work towards precise expression across complex material and subtle meanings.",startLevel:"Start A1 →",openLevel:"Open course →",levelNote:"Each course page contains its available lessons and end-of-level activities. You can open the level that suits you directly.",
  directoryEyebrow:"COURSE DIRECTORY",directoryTitle:"Every level in one place",directorySub:"Choose a level. Its course page contains the lesson links and activities for that pathway.",directoryBeginner:"Beginner course",directoryElementary:"Elementary course",directoryIntermediate:"Intermediate course",directoryUpper:"Upper-intermediate course",directoryAdvanced:"Advanced course",directoryMastery:"Highly proficient course",viewCourse:"View course →",
  howEyebrow:"HOW TO LEARN",howTitle:"A simple way to learn",howSub:"Work through each lesson at your own pace.",stepLearnTitle:"Learn",stepLearnDesc:"Understand new Spanish words, grammar and real-life examples.",stepPracticeTitle:"Practise",stepPracticeDesc:"Use activities and exercises to practise what you have learned.",stepCheckTitle:"Check and continue",stepCheckDesc:"Review quiz feedback, save your progress and open the next lesson.",
  practiceEyebrow:"PRACTISE WHAT YOU LEARN",practiceTitle:"A1 Practice Studio",practiceSub:"The A1 practice page includes four learning modes. Give them a try.",openPractice:"Open practice studio →",flashcardsTitle:"Flashcards",flashcardsDesc:"Practise recalling Spanish words.",matchingTitle:"Matching · Jor milayein",matchingDesc:"Match Spanish words with their meanings.",listeningTitle:"Listening",listeningDesc:"Listen and choose the correct Spanish word or meaning.",sentenceTitle:"Sentence building",sentenceDesc:"Put words in the correct order to build sentences.",practiceNote:"These four modes are available in the A1 Practice Studio.",
  spainEyebrow:"SPANISH FOR EVERYDAY LIFE",spainTitle:"Spain Life scenarios",spainSub:"Practical language for everyday situations in Spain.",transportTitle:"Transport",transportDesc:"Metro, buses and tickets.",healthTitle:"Healthcare",healthDesc:"Doctors and pharmacies.",airportTitle:"Airport",airportDesc:"Check-in and getting help at the airport.",housingTitle:"Housing",housingDesc:"Renting, homes and contracts.",officesTitle:"Public offices",officesDesc:"Appointments and documents.",shoppingTitle:"Shopping",shoppingDesc:"Markets, prices and payment.",
  explorerEyebrow:"LOOK UP · UNDERSTAND · LEARN",explorerTitle:"Spanish Word Explorer",explorerSub:"Explore meanings, examples and translations for Spanish words.",explorerCardTitle:"Open the online dictionary",explorerCardDesc:"Search Spanish words and explore available meanings, examples and translations in Roman Urdu, Urdu or English.",explorerAction:"Explore →",
  ctaEyebrow:"YOUR SPANISH JOURNEY",ctaTitle:"Start today.<br><em>One lesson at a time.</em>",ctaDesc:"If you are a complete beginner, start with A1. Explore lessons, practice tools and Spain Life scenarios at your own pace.",ctaStart:"Start with A1 →",ctaAllLevels:"Explore all levels",footerMission:"Making Spanish Learning Accessible to Every Pakistani.",footerNote:"Roman Urdu and Urdu pronunciation spellings are approximate learning aids. Browser speech playback depends on your device and browser.",
  languageHeading:"Choose your language",languageSub:"Select the website language.",languageRoman:"Simple Roman Urdu",languageUrdu:"In Urdu script",languageEnglish:"Learn with English support",listen:"▶ Listen",correct:"¡Muy bien! Gracias means Thank you.",incorrect:"Not quite — Gracias means Thank you. ¡Sigue practicando!",retryQuiz:"Try again ↻"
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
function renderWords(){
 const grid=document.getElementById("wordGrid");if(!grid)return;
 grid.innerHTML=words.map(word=>{const meaning=language==="urdu"?word.urduMeaning:language==="english"?word.en:word.romanMeaning;return '<article class="word-card"><span class="spanish" lang="es">'+word.es+'</span><span class="meaning">'+meaning+'</span><span class="pronounce">'+word.roman+'</span><span class="urdu" lang="ur" dir="rtl">'+word.urdu+'</span><button class="speak" data-speak="'+word.es+'" type="button">'+copy[language].listen+'</button></article>'}).join("");
 grid.querySelectorAll("[data-speak]").forEach(button=>button.addEventListener("click",()=>speak(button.dataset.speak)));
}

const progressLevels=[
 {level:"A1",key:"ss-a1-done",total:25,folder:"a1",titles:["Greetings & introductions","Alphabet & pronunciation","Numbers, dates & time","Family, people & countries","Everyday objects & places","Food, cafés & shopping","Daily routine & basic verbs","Starter pathway review","Personal information & questions","Articles, gender & plurals","Adjectives & descriptions","Regular present-tense verbs (-AR, -ER, -IR)","Essential irregular verbs: ser, estar, tener, ir & hacer","Negation & simple sentences","Days, dates & schedules","Town, locations & directions","Shopping, prices & quantities","Daily routines, frequency & free time","A1 review & checkpoint","Weather & seasons","Home & household","Clothes & what you wear","Body parts & basic health","Jobs & professions","Education, school & studies"]},
 {level:"A2",key:"ss-a2-done",total:23,folder:"a2",titles:["Past experiences: regular verbs","Past habits & descriptions","Work & studies","Travel & accommodation","Opinions & future plans","Social life & invitations","Health & medical visits","Review & A2 starter checkpoint","Directions & places in town","Present perfect (recent experiences)","Comparisons: más, menos, tan","Advice & obligation: deber, tener que, hay que","Describing people & places","Preferences & giving reasons","Making plans & arrangements","Travel experiences & problems","Technology & communication","Everyday problems & solutions","A2 grammar & communication review","Integrated A2 practice & checkpoint","Home, neighbourhood & local services","Public services, forms & appointments","Connectors & sequencing events"]},
 {level:"B1",key:"ss-b1-done",total:24,folder:"b1",titles:["Narrating past events naturally","Building coherent stories","Experiences and achievements","Life changes and milestones","Expressing opinions with reasons","Agreeing and disagreeing diplomatically","Supporting an argument","Clarifying and reformulating","Future predictions and promises","Hypothetical situations and polite requests","Plans, intentions and possible outcomes","Making decisions and weighing options","Work experience and responsibilities","Education, skills and learning goals","Applications and professional self-presentation","Social issues and everyday change","Explaining causes and consequences","Proposing solutions and negotiating","Advice and expressing necessity","Complaints and service problems","Common subjunctive in context","Relative clauses and adding useful detail","Reported information and retelling","Integrated B1 communication"]},
 {level:"B2",key:"ss-b2-done",total:24,folder:"b2",titles:["Managing narrative perspective","Complex past-time relationships","Reconstructing events and conflicting accounts","Personal, historical and professional narratives","Building strong arguments","Debate, agreement and disagreement","Persuasion, claims and evidence","Counterarguments and balanced opinions","Subjunctive in complex opinions, evaluation and influence","Indicative and subjunctive: contrasts and shifts in meaning","Conditional structures, hypotheses and counterfactuals","Complex relative, subordinate and concessive clauses","Meetings, presentations and collaboration","Reports, proposals and formal correspondence","Academic discussion and source-based writing","Workplace conflict, feedback and negotiation","Understanding news, interviews and public debate","Social change, technology and ethical questions","Culture, identity and intercultural perspectives","Summarising and comparing multiple sources","Register, tone, politeness and pragmatic choices","Idiomatic language, collocations and lexical patterns","Managing misunderstandings and difficult conversations","Integrated B2 communication: defend, synthesise and negotiate"]},
 {level:"C1",key:"ss-c1-done",total:24,folder:"c1",titles:["Expressing stance, certainty, distance and nuance","Cohesion, information structure and sophisticated connectors","Emphasis, focus, word order and rhetorical effect","Complex spoken discourse and extended explanations","Advanced presentations and audience adaptation","Academic argument, critical response and discussion","Research summaries, reports and formal proposals","Professional negotiation, leadership and mediation","Analysing implicit meaning, assumptions and bias","Evaluating complex arguments and evidence","Interpreting interviews, lectures and specialised talks","Synthesising long and contrasting sources","Formal, neutral, informal and specialised registers","Idioms, collocations, connotation and lexical precision","Politeness, irony, humour and indirect communication","Regional variation in Spain and the wider Spanish-speaking world","Advanced mood and tense choices in discourse","Complex clause structures and stylistic compression","Impersonal, passive and distancing strategies","Reformulation, qualification and rhetorical subtlety","Chairing and facilitating complex discussion","Explaining specialised concepts to different audiences","Resolving intercultural misunderstandings","Integrated C1 communication: analyse, synthesise and persuade"]},
 {level:"C2",key:"ss-c2-done",total:24,folder:"c2",titles:["Precision, ambiguity and subtle distinctions","Implication, inference, presupposition and allusion","Idiom, metaphor, humour and wordplay","Adapting voice, style and rhetorical impact","Synthesising multiple long spoken and written sources","Reconstructing arguments and identifying hidden assumptions","Evaluating specialised and unfamiliar material","Producing concise, faithful and nuanced summaries","Persuasive rhetoric and sophisticated argument","Writing nuanced essays, reviews and critical commentary","High-level professional and academic correspondence","Editing for precision, rhythm, coherence and audience","Leading complex discussions and managing disagreement","Mediating between specialist and non-specialist audiences","Negotiation, diplomacy and conflict-sensitive language","Synthesising decisions and documenting collaborative outcomes","Advanced sociolinguistic variation and identity","Pragmatics, humour and culturally situated meaning","Intercultural interpretation and critical perspectives","Adapting language across regions, communities and contexts","Independent research and rigorous source evaluation","Producing extended, nuanced and audience-aware discourse","Integrated listening, reading, mediation and interaction","C2 capstone: defending a complex position with precision"]}
];
function readProgressIds(key){
 try{const value=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value.map(String):[]}catch(_){return[]}
}
function renderContinueLearning(){
 const card=document.getElementById("continueLearning");if(!card)return;
 card.hidden=true;
 const states=progressLevels.map(pathway=>{
  const done=new Set(readProgressIds(pathway.key).filter(id=>{
   const match=/^lesson-(\d{2})$/.exec(id);
   return match&&Number(match[1])>=1&&Number(match[1])<=pathway.total;
  }));
  return {...pathway,done};
 });
 let last=null;
 try{
  const saved=JSON.parse(localStorage.getItem("ss-last-lesson")||"null");
  if(saved&&typeof saved==="object"&&typeof saved.level==="string"&&Number.isInteger(saved.lesson))last=saved;
 }catch(_){}
 const lastPathway=last&&states.find(pathway=>pathway.level===last.level&&last.lesson>=1&&last.lesson<=pathway.total);
 let active=null,next=0;
 if(lastPathway){
  active=lastPathway;
  const currentId="lesson-"+String(last.lesson).padStart(2,"0");
  if(!active.done.has(currentId)){
   next=last.lesson;
  }else{
   for(let number=last.lesson+1;number<=active.total;number++){
    if(!active.done.has("lesson-"+String(number).padStart(2,"0"))){next=number;break}
   }
   if(!next){
    for(let number=1;number<=active.total;number++){
     if(!active.done.has("lesson-"+String(number).padStart(2,"0"))){next=number;break}
    }
   }
  }
 }
 if(!active){
  active=states.find(pathway=>pathway.done.size>0&&pathway.done.size<pathway.total)||states.find(pathway=>pathway.done.size>0)||null;
  if(active){
   for(let number=1;number<=active.total;number++){
    if(!active.done.has("lesson-"+String(number).padStart(2,"0"))){next=number;break}
   }
  }
 }
 if(!active)return;
 const message=document.getElementById("continueMessage");
 const link=document.getElementById("continueLink");
 const strings=copy[language]||copy.roman;
 if(next){
  const storedTitle=lastPathway&&active.level===lastPathway.level&&next===last.lesson&&typeof last.title==="string"?last.title:"";
  const title=storedTitle||active.titles[next-1]||("Lesson "+next);
  message.textContent=strings.continueProgress
   .replace("{level}",active.level)
   .replace("{lesson}",String(next))
   .replace("{title}",title)
   .replace("{done}",String(active.done.size))
   .replace("{total}",String(active.total));
  link.href=active.folder+"/lesson-"+String(next).padStart(2,"0")+".html";
  link.setAttribute("aria-label",active.level+" Lesson "+next+": "+title);
 }else{
  message.textContent=strings.continueDone.replace("{level}",active.level);
  link.href=active.folder+"/index.html";
  link.setAttribute("aria-label",active.level+" course page");
 }
 link.textContent=strings.continueAction;
 card.hidden=false;
}

function applyLanguage(){
 const strings=copy[language]||copy.roman;
 document.querySelectorAll("[data-i18n]").forEach(element=>{const key=element.dataset.i18n;if(strings[key]!==undefined)element.innerHTML=strings[key]});
 document.documentElement.lang=language==="urdu"?"ur":language==="roman"?"ur-Latn":"en";
 document.documentElement.dir=language==="urdu"?"rtl":"ltr";document.body.dir=language==="urdu"?"rtl":"ltr";
 const button=document.getElementById("languageButton");if(button)button.textContent=(labels[language]||labels.roman)+" ▾";
 document.querySelectorAll("[data-language-choice]").forEach(choice=>choice.setAttribute("aria-pressed",String(choice.dataset.languageChoice===language)));
 const nav=document.querySelector(".mobile-nav");if(nav){nav.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(strings[key])el.textContent=strings[key]})}
 renderWords();renderContinueLearning();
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
function openProgressDialog(){
 let dialog=document.getElementById("progressDialog");
 if(!dialog){
  dialog=document.createElement("dialog");
  dialog.id="progressDialog";dialog.className="language-dialog progress-dialog";
  dialog.setAttribute("aria-labelledby","progressHeading");
  dialog.innerHTML='<div class="language-sheet progress-sheet"><div class="sheet-handle"></div><div class="sheet-heading"><div><span class="eyebrow" id="progressEyebrow"></span><h2 id="progressHeading"></h2><p id="progressSummary"></p></div><button type="button" class="sheet-close" id="progressClose" aria-label="Close">×</button></div><p class="progress-known" id="progressKnown"></p><h3 class="progress-levels-heading" id="progressLevelsHeading"></h3><div class="progress-levels" id="progressLevels"></div><section class="progress-next"><b id="progressNextHeading"></b><p id="progressNextText"></p><a id="progressNextLink" class="primary-btn" href="a1/index.html"></a></section></div>';
  document.body.append(dialog);
  document.getElementById("progressClose").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
 }
 const strings=copy[language]||copy.roman;
 const states=progressLevels.map(pathway=>{
  const done=new Set(readProgressIds(pathway.key).filter(id=>{
   const match=/^lesson-(\d{2})$/.exec(id);
   return match&&Number(match[1])>=1&&Number(match[1])<=pathway.total;
  }));
  return {...pathway,done};
 });
 const totalDone=states.reduce((sum,pathway)=>sum+pathway.done.size,0);
 const totalLessons=states.reduce((sum,pathway)=>sum+pathway.total,0);
 let knownCount=0;
 try{
  const saved=JSON.parse(localStorage.getItem("ss-practice-flash")||"[]");
  if(Array.isArray(saved))knownCount=new Set(saved.filter(word=>typeof word==="string"&&word.trim())).size;
 }catch(_){}
 dialog.querySelector("#progressEyebrow").textContent=strings.progressTitle;
 dialog.querySelector("#progressHeading").textContent=strings.progressTitle;
 dialog.querySelector("#progressSummary").textContent=strings.progressSummary.replace("{done}",String(totalDone)).replace("{total}",String(totalLessons));
 dialog.querySelector("#progressKnown").textContent=strings.progressKnown.replace("{count}",String(knownCount));
 dialog.querySelector("#progressLevelsHeading").textContent=strings.progressLevels;
 dialog.querySelector("#progressNextHeading").textContent=strings.progressNext;
 const rows=dialog.querySelector("#progressLevels");rows.replaceChildren();
 states.forEach(pathway=>{
  const row=document.createElement("div");row.className="progress-level-row";
  const head=document.createElement("div");head.className="progress-level-head";
  const name=document.createElement("strong");name.textContent=pathway.level;
  const count=document.createElement("span");count.textContent=pathway.done.size+" / "+pathway.total;
  head.append(name,count);
  const track=document.createElement("div");track.className="progress-track";track.setAttribute("role","progressbar");
  track.setAttribute("aria-label",pathway.level+" progress");track.setAttribute("aria-valuemin","0");
  track.setAttribute("aria-valuemax",String(pathway.total));track.setAttribute("aria-valuenow",String(pathway.done.size));
  const fill=document.createElement("span");fill.style.width=(pathway.done.size/pathway.total*100)+"%";track.append(fill);
  row.append(head,track);rows.append(row);
 });
 const nextText=dialog.querySelector("#progressNextText");
 const nextLink=dialog.querySelector("#progressNextLink");
 const continueCard=document.getElementById("continueLearning");
 const continueMessage=document.getElementById("continueMessage");
 const continueLink=document.getElementById("continueLink");
 if(continueCard&&!continueCard.hidden&&continueMessage&&continueLink){
  nextText.textContent=continueMessage.textContent;
  nextLink.href=continueLink.getAttribute("href")||"a1/index.html";
  nextLink.textContent=strings.continueAction;
 }else{
  nextText.textContent=strings.progressNoProgress;
  nextLink.href="a1/index.html";
  nextLink.textContent=strings.progressStart;
 }
 const close=dialog.querySelector("#progressClose");close.setAttribute("aria-label",strings.progressClose);
 if(!dialog.open)dialog.showModal();
}
function addMobileNavigation(){
 if(document.querySelector(".mobile-nav"))return;
 const nav=document.createElement("nav");nav.className="mobile-nav";nav.setAttribute("aria-label","Main navigation");
 nav.innerHTML='<a class="active" href="./" aria-current="page"><span>⌂</span><small data-i18n="navHome">Home</small></a><a href="a1/index.html"><span>▤</span><small data-i18n="navLearn">Learn</small></a><a href="#practice-tools"><span>✦</span><small data-i18n="navPractice">Practice</small></a><button type="button" id="navProgress"><span>◴</span><small data-i18n="navProgress">Progress</small></button><button type="button" id="navLanguage"><span>文</span><small data-i18n="navLanguage">Language</small></button>';
 document.body.append(nav);document.getElementById("navLanguage").addEventListener("click",openLanguagePicker);document.getElementById("navProgress").addEventListener("click",openProgressDialog);
}
const mobileLabels={roman:{navHome:"Home",navLearn:"Learn",navPractice:"Practice",navProgress:"Progress",navLanguage:"Language"},urdu:{navHome:"گھر",navLearn:"سیکھیں",navPractice:"مشق",navProgress:"پیش رفت",navLanguage:"زبان"},english:{navHome:"Home",navLearn:"Learn",navPractice:"Practice",navProgress:"Courses",navLanguage:"Language"}};
copy.roman.navHome="Home";copy.roman.navLearn="Seekhein";copy.roman.navPractice="Practice";copy.roman.navProgress="Progress";copy.roman.navLanguage="Zaban";
copy.urdu.navHome="گھر";copy.urdu.navLearn="سیکھیں";copy.urdu.navPractice="مشق";copy.urdu.navProgress="پیش رفت";copy.urdu.navLanguage="زبان";
copy.english.navHome="Home";copy.english.navLearn="Learn";copy.english.navPractice="Practice";copy.english.navProgress="Progress";copy.english.navLanguage="Language";
const languageButton=document.getElementById("languageButton");if(languageButton)languageButton.addEventListener("click",openLanguagePicker);
const answers=document.getElementById("answers");
if(answers){
 const retry=document.createElement("button");
 retry.type="button";retry.className="quick-quiz-retry";retry.dataset.i18n="retryQuiz";retry.hidden=true;
 answers.insertAdjacentElement("afterend",retry);
 function shuffleQuickAnswers(){
  const buttons=Array.from(answers.querySelectorAll("button[data-answer]"));
  for(let i=buttons.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[buttons[i],buttons[j]]=[buttons[j],buttons[i]]}
  buttons.forEach(button=>answers.append(button));
 }
 retry.addEventListener("click",()=>{
  answers.querySelectorAll("button[data-answer]").forEach(button=>{button.disabled=false;button.classList.remove("correct","wrong");button.removeAttribute("aria-pressed")});
  const feedback=document.getElementById("feedback");if(feedback)feedback.textContent="";
  retry.hidden=true;shuffleQuickAnswers();
 });
 answers.addEventListener("click",event=>{
  const selected=event.target.closest("button[data-answer]");if(!selected||selected.disabled)return;
  const correct=selected.dataset.answer==="Thank you";
  const correctButton=answers.querySelector('button[data-answer="Thank you"]');
  if(correct)selected.classList.add("correct");
  else{selected.classList.add("wrong");if(correctButton)correctButton.classList.add("correct")}
  const feedback=document.getElementById("feedback");
  if(feedback)feedback.textContent=correct?copy[language].correct:copy[language].incorrect;
  answers.querySelectorAll("button").forEach(button=>button.disabled=true);
  retry.hidden=false;
  if(correct&&!completed.includes("quiz1")){completed.push("quiz1");try{localStorage.setItem("ss-completed",JSON.stringify(completed))}catch(_){}}
 });
 shuffleQuickAnswers();
}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
addMobileNavigation();applyLanguage();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
