// Iqbal Wasif Diabetes Clinic — frontend (no secrets here)
// Look & wording restored to match the original site: cream/teal theme,
// real emblem, full Mix/English/Urdu text, original WhatsApp greetings.
const $ = s => document.querySelector(s);
const CLINIC = { jampur: { name: 'Jampur', total: 60, hours: '8:00 AM – 2:00 PM' }, dgkhan: { name: 'DG Khan', total: 50, hours: '4:00 PM – 9:00 PM' } };
const WA_NUM = '923333162692';
const I18N = {
mix: {
  title: 'Iqbal Wasif Diabetes Clinic', headerSub: 'Dr. Wasif Iqbal · Jampur & DG Khan · Sunday Closed',
  languageLabel: 'Language — زبان چنیں', menuBook: 'Book Online Token', menuCheck: 'Apna Token Check Karein',
  menuLocations: 'Locations & Timings', menuAbout: 'Doctor & Clinic', menuTests: 'Tests & Sugar Guide',
  callWord: 'Call', menuAdminPanel: 'Admin Panel', menuAdminLogin: 'Admin Login',
  footerSunday: 'Sunday — Clinic Closed (Off)',
  welcomeLine1: 'Dr. Wasif Iqbal Diabetes Clinic mein', welcomeLine2: 'aap ko dil se khush aamdeed kehte hain',
  welcomeTap: 'Aage badhne ke liye kahin bhi tap karein',
  bookKicker: 'Online Token Booking', bookTitle: 'Book Online Token',
  bookSubtitle: 'Sirf naam aur phone number likhein — aap ko foran token number aur us ka time mil jayega.',
  chooseClinic: 'Clinic choose karein', patientName: 'Patient ka naam', phoneNumber: 'Phone number',
  dateLabel: 'Date', dayLabel: 'Day', monthLabel: 'Month', yearLabel: 'Year',
  dateInvalid: 'Sahi date likhein — din, mahina aur saal teeno durust hon.',
  yourToken: 'Aap ko ye token milega', tokenLoading: 'Token number load ho raha hai…',
  tokenLoadError: 'Token number load nahi ho saka. Page refresh karein.',
  sundayMsg: 'Sunday clinic band hota hai — is din koi token nahi milta. Monday se Saturday koi din choose karein.',
  fullMsg: 'Is clinic ke is din ke tamam token lag chuke hain. Koi aur din choose karein.',
  nextKicker: 'Abhi ye token number mil raha hai', timeWord: 'Time',
  nextNote: 'Neeche booking karein — aap ko yehi agla number milega.',
  onlineNote: 'Online token 11 number se shuru hote hain — pehle 10 token sirf clinic par aane walon ke liye hain.',
  getToken: 'Get My Token', gettingToken: 'Token ban raha hai…',
  errName: 'Apna naam likhein (patient name).', errPhone: 'Sahi phone number likhein.',
  errSunday: 'Sunday clinic band hota hai. Koi aur din choose karein.',
  errFull: 'Is clinic ke aaj ke tamam token khatam ho gaye hain. Koi aur din choose karein.',
  errBooking: 'Booking nahi ho saki. Dobara try karein.',
  checkKicker: 'Apni Booking Check Karein', checkTitle: 'Apna Token Check Karein',
  checkSubtitle: 'Jis phone number se booking ki thi, wahi number likhein — aap ka token number, clinic aur time yahin show ho jayega.',
  checkBtn: 'Check Karein', checking: 'Check ho raha hai…',
  errPhoneCheck: 'Sahi phone number likhein — wahi number jo booking par diya tha.',
  errCheck: 'Booking check nahi ho saki. Dobara try karein.',
  noBooking: 'Is number par koi booking nahi mili. Number check karke dobara try karein, ya upar se nayi booking kar lein.',
  tokenWord: 'Token', statusBooked: 'Booked', statusPending: 'Clinic Par Hain — Pending (Baari Ka Intezaar)', statusGone: 'Visit Complete Ho Gaya ✓',
  slipHeader: 'Aap ka Token', tokenNumberLabel: 'Token Number',
  step2: 'Step 2 — Lazmi: Booking abhi confirm NAHI hui. Neeche wala WhatsApp button dabaa kar apni details clinic ko bhejein — tab hi booking confirm hogi.',
  waConfirm: 'WhatsApp par Confirm Karein', liveBtn: 'Show Full Screen — Live Display',
  slipNote: slot => `Clinic par apna token number aur ye time batayein: ${slot}`, closeLive: 'Close live display',
  locTitle: 'Locations & Timings', daysLine: 'Monday – Saturday · Sunday Closed', openMaps: 'Open in Maps',
  callWhatsapp: 'Call / WhatsApp',
  locBlurb: 'Dr. Wasif Iqbal — ڈاکٹر واصف اقبال شوگر سنٹر. Diabetes (sugar) ke mareezon ki dekh bhaal, dono clinics par.',
  aboutTitle: 'Doctor & Clinic',
  aboutText: 'Iqbal Wasif Diabetes Clinic — ڈاکٹر واصف اقبال شوگر سنٹر. Sugar (diabetes) ke mareezon ki mukammal dekh bhaal: sugar checkup, reports ki rehnumai, dawai aur khurak (diet) ka mansooba — Jampur aur DG Khan, dono clinics par.',
  chipJampur: 'Jampur · 8:00 AM – 2:00 PM', chipDgkhan: 'DG Khan · 4:00 PM – 9:00 PM',
  testsTitle: 'Tests & Sugar Guide',
  testsIntro: 'Apni reports khud samjhein — HbA1c aur sugar tests ki normal values neeche di gayi hain. Ye aam maloomat hain; aakhri tashkhees (diagnosis) aap ki reports dekh kar doctor hi karega.',
  photoCaption: 'Ghar par glucometer se sugar check karna aasan hai — apni readings likh kar rakhein aur clinic aate waqt saath laayein.',
  hba1cText: 'HbA1c aap ki pichle 2–3 mahine ki average sugar batata hai. Ye diabetes ka sab se ahem test hai — sugar ke mareez ko ye har 3 mahine baad karwana chahiye.',
  normal: 'Normal', preDiabetes: 'Pre-Diabetes', preDiabetesLong: 'Pre-Diabetes (khatre ki hadd)', diabetes: 'Diabetes',
  targetRow: 'Sugar ke mareez ka aam target', below57: '5.7% se kam', ge65: '6.5% ya zyada', below7: '7% se kam',
  hba1cNote: 'Har mareez ka personal target us ki sehat ke hisaab se doctor tay karta hai.',
  sugarValuesTitle: 'Sugar Tests ki Normal Values', allMgdl: 'Saari values mg/dL mein hain.',
  fastingTitle: 'Fasting Sugar — khali pait', fastingNote: 'Kam az kam 8 ghante kuch khaya piya na ho (pani chalega).',
  below100: '100 se kam', ge126: '126 ya zyada', postmealTitle: 'Khane ke 2 ghante baad wali Sugar',
  below140: '140 se kam', ge200: '200 ya zyada', randomTitle: 'Random Sugar — kisi bhi waqt',
  randomNote: 'Diabetes ki alamat (zyada pyaas, baar baar peshab, thakawat) ke saath ye reading diabetes ki taraf ishara karti hai.',
  sourceLabel: 'Values ka source:', regularTestsTitle: 'Diabetes ke mareezon ke liye zaroori tests', tipsTitle: 'Sugar control mein madadgar baatain',
  reportTitle: 'Apni Report ki Value Check Karein',
  reportIntro: 'Apni lab report par jo number likha hai, woh yahan likh kar Search karein — hum bata denge ke aap ki value kis range mein aati hai: normal, pre-diabetes ya diabetes.',
  testFasting: 'Fasting Sugar', testPostmeal: 'Khane ke 2 ghante baad', testRandom: 'Random Sugar', searchBtn: 'Search',
  reportDisclaimer: 'Ye aam maloomat hain — aakhri tashkhees (diagnosis) aap ki reports dekh kar doctor hi karega.',
  errReportEmpty: 'Apni report wala number likhein.',
  errReportRange: (label, min, max) => `Sahi number likhein — ${label} ki value ${min} se ${max} ke darmiyan hoti hai.`,
  resNormal: 'Normal', resPre: 'Pre-Diabetes', resDiabetesRange: 'Diabetes ki range', resRandomHigh: 'Diabetes ki taraf ishara', resBelow200: '200 se kam hai',
  hba1cNormalDetail: 'Aap ki HbA1c normal range mein hai. Sugar control ke liye sehatmand khurak aur walk jaari rakhein.',
  hba1cPreDetail: 'Ye reading pre-diabetes ki hadd mein hai — abhi ehtiyaat, khurak aur walk se sugar aage badhne se roki ja sakti hai. Doctor se mashwara zaroor karein.',
  hba1cDiabDetail: 'Ye reading diabetes ki range mein hai. Apni report lekar doctor ko dikhayein — sugar ke mareez ka aam HbA1c target 7% se kam rakha jata hai.',
  fastingNormalDetail: 'Aap ki fasting (khali pait) sugar normal range mein hai.',
  preGenericDetail: 'Ye reading pre-diabetes ki hadd mein hai. Ehtiyaat aur doctor ke mashware se sugar control ki ja sakti hai.',
  diabGenericDetail: 'Ye reading diabetes ki range mein hai. Apni report lekar doctor ko dikhayein.',
  postmealNormalDetail: 'Khane ke 2 ghante baad wali sugar normal range mein hai.',
  randomHighDetail: 'Random sugar 200 ya zyada — khaas taur par zyada pyaas, baar baar peshab ya thakawat ke saath — diabetes ki taraf ishara karti hai. Report lekar doctor ko dikhayein.',
  randomLowDetail: 'Sirf random reading se diabetes confirm nahi hoti. Behtar jaanch ke liye fasting sugar aur HbA1c test karwayein aur report doctor ko dikhayein.',
  aiTitle: 'Guider', aiSubtitle: 'Clinic ka guider — token, timing aur sugar ki maloomat',
  aiOpenLabel: 'Guider se poochhein', aiCloseLabel: 'Guider band karein',
  aiWelcome: 'Assalam-o-Alaikum! Mein Guider hoon — clinic ka madadgar. Token book karna, apna token check karna, clinic ki timings ya sugar test ki maloomat — jo poochhna ho, neeche likh dein ya mic dabakar bol kar poochhein.',
  aiPlaceholder: 'Apna sawal likhein…', aiSendLabel: 'Bhejein', aiThinking: 'Jawab likha ja raha hai…',
  aiError: 'Jawab nahi mil saka. Dobara try karein, ya clinic ko call karein: 0333 3162692.',
  aiDisclaimer: 'Ye sirf aam maloomat hai — ilaaj ka faisla doctor hi karega.',
  aiQuick: ['Token kaise book karoon?', 'Clinic ki timings kya hain?', 'Apna token kaise check karoon?', 'HbA1c kitna hona chahiye?'],
  aiMicLabel: 'Bol kar sawal poochhein', aiMicStopLabel: 'Sunna band karein', aiListening: 'Sun raha hoon — boliye…',
  aiSpeakLabel: 'Jawab sunein', aiStopSpeakLabel: 'Awaaz band karein',
},
en: {
  title: 'Iqbal Wasif Diabetes Clinic', headerSub: 'Dr. Wasif Iqbal · Jampur & DG Khan · Sunday Closed',
  languageLabel: 'Language', menuBook: 'Book Online Token', menuCheck: 'Check Your Token',
  menuLocations: 'Locations & Timings', menuAbout: 'Doctor & Clinic', menuTests: 'Tests & Sugar Guide',
  callWord: 'Call', menuAdminPanel: 'Admin Panel', menuAdminLogin: 'Admin Login', footerSunday: 'Sunday — Clinic Closed',
  welcomeLine1: 'Welcome to', welcomeLine2: 'Dr. Wasif Iqbal Diabetes Clinic', welcomeTap: 'Tap anywhere to continue',
  bookKicker: 'Online Token Booking', bookTitle: 'Book Online Token',
  bookSubtitle: 'Just enter your name and phone number — you will get your token number and its time right away.',
  chooseClinic: 'Choose your clinic', patientName: 'Patient name', phoneNumber: 'Phone number',
  dateLabel: 'Date', dayLabel: 'Day', monthLabel: 'Month', yearLabel: 'Year',
  dateInvalid: 'Enter a valid date — day, month and year must all be correct.',
  yourToken: 'You will get this token', tokenLoading: 'Loading the token number…',
  tokenLoadError: 'The token number could not be loaded. Please refresh the page.',
  sundayMsg: 'The clinic is closed on Sunday — no tokens are given on this day. Please choose a day from Monday to Saturday.',
  fullMsg: 'All tokens for this clinic on this day are taken. Please choose another day.',
  nextKicker: 'This token number is being given now', timeWord: 'Time',
  nextNote: 'Book below — you will get this very next number.',
  onlineNote: 'Online tokens start from number 11 — the first 10 tokens are only for patients who come to the clinic.',
  getToken: 'Get My Token', gettingToken: 'Creating your token…',
  errName: "Please enter the patient's name.", errPhone: 'Please enter a correct phone number.',
  errSunday: 'The clinic is closed on Sunday. Please choose another day.',
  errFull: "All of today's tokens for this clinic are finished. Please choose another day.",
  errBooking: 'The booking could not be made. Please try again.',
  checkKicker: 'Check Your Booking', checkTitle: 'Check Your Token',
  checkSubtitle: 'Enter the same phone number you booked with — your token number, clinic and time will appear here.',
  checkBtn: 'Check', checking: 'Checking…',
  errPhoneCheck: 'Please enter a correct phone number — the same number you gave when booking.',
  errCheck: 'Your booking could not be checked. Please try again.',
  noBooking: 'No booking was found for this number. Check the number and try again, or make a new booking above.',
  tokenWord: 'Token', statusBooked: 'Booked', statusPending: 'At the Clinic — Pending (Waiting for Your Turn)', statusGone: 'Visit Completed ✓',
  slipHeader: 'Your Token', tokenNumberLabel: 'Token Number',
  step2: 'Step 2 — Required: Your booking is NOT confirmed yet. Press the WhatsApp button below and send your details to the clinic — only then will your booking be confirmed.',
  waConfirm: 'Confirm on WhatsApp', liveBtn: 'Show Full Screen — Live Display',
  slipNote: slot => `At the clinic, tell them your token number and this time: ${slot}`, closeLive: 'Close live display',
  locTitle: 'Locations & Timings', daysLine: 'Monday – Saturday · Sunday Closed', openMaps: 'Open in Maps',
  callWhatsapp: 'Call / WhatsApp',
  locBlurb: 'Dr. Wasif Iqbal — Dr Wasif Iqbal Sugar Centre. Care for diabetes (sugar) patients at both clinics.',
  aboutTitle: 'Doctor & Clinic',
  aboutText: 'Iqbal Wasif Diabetes Clinic — Dr Wasif Iqbal Sugar Centre. Complete care for diabetes (sugar) patients: sugar checkups, guidance on reports, and a medicine and diet plan — at both clinics, Jampur and DG Khan.',
  chipJampur: 'Jampur · 8:00 AM – 2:00 PM', chipDgkhan: 'DG Khan · 4:00 PM – 9:00 PM',
  testsTitle: 'Tests & Sugar Guide',
  testsIntro: 'Understand your own reports — the normal values for HbA1c and sugar tests are given below. This is general information; the final diagnosis is made by the doctor after seeing your reports.',
  photoCaption: 'Checking sugar at home with a glucometer is easy — write your readings down and bring them when you come to the clinic.',
  hba1cText: 'HbA1c shows your average sugar over the last 2–3 months. It is the most important diabetes test — a sugar patient should have it done every 3 months.',
  normal: 'Normal', preDiabetes: 'Pre-Diabetes', preDiabetesLong: 'Pre-Diabetes (borderline)', diabetes: 'Diabetes',
  targetRow: 'Usual target for a sugar patient', below57: 'Below 5.7%', ge65: '6.5% or more', below7: 'Below 7%',
  hba1cNote: "Each patient's personal target is set by the doctor according to their health.",
  sugarValuesTitle: 'Normal Values of Sugar Tests', allMgdl: 'All values are in mg/dL.',
  fastingTitle: 'Fasting Sugar — empty stomach', fastingNote: 'Nothing eaten or drunk for at least 8 hours (water is fine).',
  below100: 'Below 100', ge126: '126 or more', postmealTitle: 'Sugar 2 Hours After a Meal',
  below140: 'Below 140', ge200: '200 or more', randomTitle: 'Random Sugar — at any time',
  randomNote: 'With diabetes symptoms (excessive thirst, frequent urination, tiredness), this reading points towards diabetes.',
  sourceLabel: 'Source of the values:', regularTestsTitle: 'Important tests for diabetes patients', tipsTitle: 'Things that help control sugar',
  reportTitle: 'Check Your Report Value',
  reportIntro: 'Type the number written on your lab report here and press Search — we will tell you which range your value falls in: normal, pre-diabetes or diabetes.',
  testFasting: 'Fasting Sugar', testPostmeal: '2 hours after a meal', testRandom: 'Random Sugar', searchBtn: 'Search',
  reportDisclaimer: 'This is general information — the final diagnosis is made by the doctor after seeing your reports.',
  errReportEmpty: 'Please enter the number from your report.',
  errReportRange: (label, min, max) => `Please enter a correct number — a ${label} value is between ${min} and ${max}.`,
  resNormal: 'Normal', resPre: 'Pre-Diabetes', resDiabetesRange: 'Diabetes range', resRandomHigh: 'Points to diabetes', resBelow200: 'Below 200',
  hba1cNormalDetail: 'Your HbA1c is in the normal range. Keep up a healthy diet and walking to stay in control.',
  hba1cPreDetail: 'This reading is in the pre-diabetes range — with care, diet and walking, sugar can still be stopped from rising further. Do consult the doctor.',
  hba1cDiabDetail: 'This reading is in the diabetes range. Bring your report and show it to the doctor — the usual HbA1c target for a sugar patient is kept below 7%.',
  fastingNormalDetail: 'Your fasting (empty stomach) sugar is in the normal range.',
  preGenericDetail: 'This reading is in the pre-diabetes range. With care and the doctor\'s advice, sugar can be controlled.',
  diabGenericDetail: 'This reading is in the diabetes range. Bring your report and show it to the doctor.',
  postmealNormalDetail: 'Your sugar 2 hours after a meal is in the normal range.',
  randomHighDetail: 'A random sugar of 200 or more — especially with excessive thirst, frequent urination or tiredness — points towards diabetes. Bring your report and show it to the doctor.',
  randomLowDetail: 'Diabetes cannot be confirmed from a random reading alone. For a proper check, get a fasting sugar and HbA1c test done and show the report to the doctor.',
  aiTitle: 'Guider', aiSubtitle: 'Your clinic guider — tokens, timings and sugar information',
  aiOpenLabel: 'Ask Guider', aiCloseLabel: 'Close Guider',
  aiWelcome: "Hello! I am Guider, the clinic's helper. Ask me how to book a token, how to check your token, the clinic timings, or about sugar tests — type your question below, or tap the mic and ask by speaking.",
  aiPlaceholder: 'Type your question…', aiSendLabel: 'Send', aiThinking: 'Writing the answer…',
  aiError: 'Could not get an answer. Please try again, or call the clinic: 0333 3162692.',
  aiDisclaimer: 'General information only — treatment decisions are made by the doctor.',
  aiQuick: ['How do I book a token?', 'What are the clinic timings?', 'How do I check my token?', 'What should my HbA1c be?'],
  aiMicLabel: 'Ask by speaking', aiMicStopLabel: 'Stop listening', aiListening: 'Listening — please speak…',
  aiSpeakLabel: 'Listen to the answer', aiStopSpeakLabel: 'Stop the voice',
},
ur: {
  title: 'اقبال واصف ذیابیطس کلینک', headerSub: 'ڈاکٹر واصف اقبال · جام پور اور ڈی جی خان · اتوار بند',
  languageLabel: 'زبان منتخب کریں', menuBook: 'آن لائن ٹوکن بک کریں', menuCheck: 'اپنا ٹوکن چیک کریں',
  menuLocations: 'مقامات اور اوقات', menuAbout: 'ڈاکٹر اور کلینک', menuTests: 'ٹیسٹ اور شوگر گائیڈ',
  callWord: 'کال کریں', menuAdminPanel: 'ایڈمن پینل', menuAdminLogin: 'ایڈمن لاگ ان', footerSunday: 'اتوار — کلینک بند ہے',
  welcomeLine1: 'ڈاکٹر واصف اقبال شوگر کلینک میں', welcomeLine2: 'آپ کو دل سے خوش آمدید کہتے ہیں',
  welcomeTap: 'آگے بڑھنے کے لیے کہیں بھی ٹیپ کریں',
  bookKicker: 'آن لائن ٹوکن بکنگ', bookTitle: 'آن لائن ٹوکن بک کریں',
  bookSubtitle: 'صرف اپنا نام اور فون نمبر لکھیں — آپ کو فوراً ٹوکن نمبر اور اس کا وقت مل جائے گا۔',
  chooseClinic: 'کلینک منتخب کریں', patientName: 'مریض کا نام', phoneNumber: 'فون نمبر',
  dateLabel: 'تاریخ', dayLabel: 'دن', monthLabel: 'مہینہ', yearLabel: 'سال',
  dateInvalid: 'درست تاریخ لکھیں — دن، مہینہ اور سال تینوں درست ہوں۔',
  yourToken: 'آپ کو یہ ٹوکن ملے گا', tokenLoading: 'ٹوکن نمبر لوڈ ہو رہا ہے…',
  tokenLoadError: 'ٹوکن نمبر لوڈ نہیں ہو سکا۔ صفحہ ریفریش کریں۔',
  sundayMsg: 'اتوار کو کلینک بند ہوتا ہے — اس دن کوئی ٹوکن نہیں ملتا۔ پیر سے ہفتہ کوئی دن منتخب کریں۔',
  fullMsg: 'اس کلینک کے اس دن کے تمام ٹوکن لگ چکے ہیں۔ کوئی اور دن منتخب کریں۔',
  nextKicker: 'ابھی یہ ٹوکن نمبر مل رہا ہے', timeWord: 'وقت',
  nextNote: 'نیچے بکنگ کریں — آپ کو یہی اگلا نمبر ملے گا۔',
  onlineNote: 'آن لائن ٹوکن 11 نمبر سے شروع ہوتے ہیں — پہلے 10 ٹوکن صرف کلینک پر آنے والوں کے لیے ہیں۔',
  getToken: 'میرا ٹوکن حاصل کریں', gettingToken: 'ٹوکن بن رہا ہے…',
  errName: 'مریض کا نام لکھیں۔', errPhone: 'درست فون نمبر لکھیں۔',
  errSunday: 'اتوار کو کلینک بند ہوتا ہے۔ کوئی اور دن منتخب کریں۔',
  errFull: 'اس کلینک کے آج کے تمام ٹوکن ختم ہو گئے ہیں۔ کوئی اور دن منتخب کریں۔',
  errBooking: 'بکنگ نہیں ہو سکی۔ دوبارہ کوشش کریں۔',
  checkKicker: 'اپنی بکنگ چیک کریں', checkTitle: 'اپنا ٹوکن چیک کریں',
  checkSubtitle: 'جس فون نمبر سے بکنگ کی تھی، وہی نمبر لکھیں — آپ کا ٹوکن نمبر، کلینک اور وقت یہیں نظر آ جائے گا۔',
  checkBtn: 'چیک کریں', checking: 'چیک ہو رہا ہے…',
  errPhoneCheck: 'درست فون نمبر لکھیں — وہی نمبر جو بکنگ پر دیا تھا۔',
  errCheck: 'بکنگ چیک نہیں ہو سکی۔ دوبارہ کوشش کریں۔',
  noBooking: 'اس نمبر پر کوئی بکنگ نہیں ملی۔ نمبر چیک کر کے دوبارہ کوشش کریں، یا اوپر سے نئی بکنگ کر لیں۔',
  tokenWord: 'ٹوکن', statusBooked: 'بک ہو چکا ہے', statusPending: 'کلینک پر ہیں — پینڈنگ (باری کا انتظار)', statusGone: 'وزٹ مکمل ہو گئی ✓',
  slipHeader: 'آپ کا ٹوکن', tokenNumberLabel: 'ٹوکن نمبر',
  step2: 'مرحلہ 2 — لازمی: بکنگ ابھی کنفرم نہیں ہوئی۔ نیچے والا WhatsApp بٹن دبا کر اپنی تفصیل کلینک کو بھیجیں — تب ہی بکنگ کنفرم ہوگی۔',
  waConfirm: 'WhatsApp پر کنفرم کریں', liveBtn: 'فل سکرین دکھائیں — لائیو ڈسپلے',
  slipNote: slot => `کلینک پر اپنا ٹوکن نمبر اور یہ وقت بتائیں: ${slot}`, closeLive: 'لائیو ڈسپلے بند کریں',
  locTitle: 'مقامات اور اوقات', daysLine: 'پیر – ہفتہ · اتوار بند', openMaps: 'نقشے (Maps) میں کھولیں',
  callWhatsapp: 'کال / WhatsApp',
  locBlurb: 'ڈاکٹر واصف اقبال — ڈاکٹر واصف اقبال شوگر سنٹر۔ ذیابیطس (شوگر) کے مریضوں کی دیکھ بھال، دونوں کلینکوں پر۔',
  aboutTitle: 'ڈاکٹر اور کلینک',
  aboutText: 'اقبال واصف ذیابیطس کلینک — ڈاکٹر واصف اقبال شوگر سنٹر۔ شوگر (ذیابیطس) کے مریضوں کی مکمل دیکھ بھال: شوگر چیک اپ، رپورٹس کی رہنمائی، دوائی اور خوراک (ڈائیٹ) کا منصوبہ — جام پور اور ڈی جی خان، دونوں کلینکوں پر۔',
  chipJampur: 'جام پور · 8:00 AM – 2:00 PM', chipDgkhan: 'ڈی جی خان · 4:00 PM – 9:00 PM',
  testsTitle: 'ٹیسٹ اور شوگر گائیڈ',
  testsIntro: 'اپنی رپورٹس خود سمجھیں — HbA1c اور شوگر ٹیسٹ کی نارمل قدریں نیچے دی گئی ہیں۔ یہ عام معلومات ہیں؛ آخری تشخیص آپ کی رپورٹس دیکھ کر ڈاکٹر ہی کرے گا۔',
  photoCaption: 'گھر پر گلوکومیٹر سے شوگر چیک کرنا آسان ہے — اپنی ریڈنگز لکھ کر رکھیں اور کلینک آتے وقت ساتھ لائیں۔',
  hba1cText: 'HbA1c آپ کی پچھلے 2–3 مہینوں کی اوسط شوگر بتاتا ہے۔ یہ ذیابیطس کا سب سے اہم ٹیسٹ ہے — شوگر کے مریض کو یہ ہر 3 مہینے بعد کروانا چاہیے۔',
  normal: 'نارمل', preDiabetes: 'پری ڈایابیٹیز', preDiabetesLong: 'پری ڈایابیٹیز (خطرے کی حد)', diabetes: 'ذیابیطس (شوگر)',
  targetRow: 'شوگر کے مریض کا عام ہدف', below57: '5.7% سے کم', ge65: '6.5% یا زیادہ', below7: '7% سے کم',
  hba1cNote: 'ہر مریض کا ذاتی ہدف اس کی صحت کے حساب سے ڈاکٹر طے کرتا ہے۔',
  sugarValuesTitle: 'شوگر ٹیسٹ کی نارمل قدریں', allMgdl: 'تمام قدریں mg/dL میں ہیں۔',
  fastingTitle: 'فاسٹنگ شوگر — خالی پیٹ', fastingNote: 'کم از کم 8 گھنٹے کچھ کھایا پیا نہ ہو (پانی چلے گا)۔',
  below100: '100 سے کم', ge126: '126 یا زیادہ', postmealTitle: 'کھانے کے 2 گھنٹے بعد والی شوگر',
  below140: '140 سے کم', ge200: '200 یا زیادہ', randomTitle: 'رینڈم شوگر — کسی بھی وقت',
  randomNote: 'ذیابیطس کی علامات (زیادہ پیاس، بار بار پیشاب، تھکاوٹ) کے ساتھ یہ ریڈنگ ذیابیطس کی طرف اشارہ کرتی ہے۔',
  sourceLabel: 'قدروں کا ماخذ:', regularTestsTitle: 'ذیابیطس کے مریضوں کے لیے ضروری ٹیسٹ', tipsTitle: 'شوگر کنٹرول میں مددگار باتیں',
  reportTitle: 'اپنی رپورٹ کی قدر چیک کریں',
  reportIntro: 'اپنی لیب رپورٹ پر جو نمبر لکھا ہے، وہ یہاں لکھ کر تلاش کریں — ہم بتا دیں گے کہ آپ کی قدر کس حد میں آتی ہے: نارمل، پری ڈایابیٹیز یا ذیابیطس۔',
  testFasting: 'فاسٹنگ شوگر', testPostmeal: 'کھانے کے 2 گھنٹے بعد', testRandom: 'رینڈم شوگر', searchBtn: 'تلاش کریں',
  reportDisclaimer: 'یہ عام معلومات ہیں — آخری تشخیص آپ کی رپورٹس دیکھ کر ڈاکٹر ہی کرے گا۔',
  errReportEmpty: 'اپنی رپورٹ والا نمبر لکھیں۔',
  errReportRange: (label, min, max) => `درست نمبر لکھیں — ${label} کی قدر ${min} سے ${max} کے درمیان ہوتی ہے۔`,
  resNormal: 'نارمل', resPre: 'پری ڈایابیٹیز', resDiabetesRange: 'ذیابیطس کی حد', resRandomHigh: 'ذیابیطس کی طرف اشارہ', resBelow200: '200 سے کم ہے',
  hba1cNormalDetail: 'آپ کی HbA1c نارمل حد میں ہے۔ شوگر کنٹرول کے لیے صحت مند خوراک اور واک جاری رکھیں۔',
  hba1cPreDetail: 'یہ ریڈنگ پری ڈایابیٹیز کی حد میں ہے — ابھی احتیاط، خوراک اور واک سے شوگر کو آگے بڑھنے سے روکا جا سکتا ہے۔ ڈاکٹر سے مشورہ ضرور کریں۔',
  hba1cDiabDetail: 'یہ ریڈنگ ذیابیطس کی حد میں ہے۔ اپنی رپورٹ لے کر ڈاکٹر کو دکھائیں — شوگر کے مریض کا عام HbA1c ہدف 7 فیصد سے کم رکھا جاتا ہے۔',
  fastingNormalDetail: 'آپ کی فاسٹنگ (خالی پیٹ) شوگر نارمل حد میں ہے۔',
  preGenericDetail: 'یہ ریڈنگ پری ڈایابیٹیز کی حد میں ہے۔ احتیاط اور ڈاکٹر کے مشورے سے شوگر کنٹرول کی جا سکتی ہے۔',
  diabGenericDetail: 'یہ ریڈنگ ذیابیطس کی حد میں ہے۔ اپنی رپورٹ لے کر ڈاکٹر کو دکھائیں۔',
  postmealNormalDetail: 'کھانے کے 2 گھنٹے بعد والی شوگر نارمل حد میں ہے۔',
  randomHighDetail: 'رینڈم شوگر 200 یا زیادہ — خاص طور پر زیادہ پیاس، بار بار پیشاب یا تھکاوٹ کے ساتھ — ذیابیطس کی طرف اشارہ کرتی ہے۔ رپورٹ لے کر ڈاکٹر کو دکھائیں۔',
  randomLowDetail: 'صرف رینڈم ریڈنگ سے ذیابیطس کنفرم نہیں ہوتی۔ بہتر جانچ کے لیے فاسٹنگ شوگر اور HbA1c ٹیسٹ کروائیں اور رپورٹ ڈاکٹر کو دکھائیں۔',
  aiTitle: 'گائیڈر', aiSubtitle: 'کلینک کا گائیڈر — ٹوکن، ٹائمنگ اور شوگر کی معلومات',
  aiOpenLabel: 'گائیڈر سے پوچھیں', aiCloseLabel: 'گائیڈر بند کریں',
  aiWelcome: 'السلام علیکم! میں گائیڈر ہوں — کلینک کا مددگار۔ ٹوکن بک کرنا، اپنا ٹوکن چیک کرنا، کلینک کی ٹائمنگ یا شوگر ٹیسٹ کی معلومات — جو پوچھنا ہو، نیچے لکھ دیں یا مائیک دبا کر بول کر پوچھیں۔',
  aiPlaceholder: 'اپنا سوال لکھیں…', aiSendLabel: 'بھیجیں', aiThinking: 'جواب لکھا جا رہا ہے…',
  aiError: 'جواب نہیں مل سکا۔ دوبارہ کوشش کریں، یا کلینک کو کال کریں: 0333 3162692۔',
  aiDisclaimer: 'یہ صرف عام معلومات ہے — علاج کا فیصلہ ڈاکٹر ہی کرے گا۔',
  aiQuick: ['ٹوکن کیسے بک کروں؟', 'کلینک کی ٹائمنگ کیا ہے؟', 'اپنا ٹوکن کیسے چیک کروں؟', 'HbA1c کتنا ہونا چاہیے؟'],
  aiMicLabel: 'بول کر سوال پوچھیں', aiMicStopLabel: 'سننا بند کریں', aiListening: 'سن رہا ہوں — بولیے…',
  aiSpeakLabel: 'جواب سنیں', aiStopSpeakLabel: 'آواز بند کریں',
},
};
const REGULAR_TESTS = {
  mix: ['HbA1c — har 3 mahine baad', 'Fasting aur khane ke 2 ghante baad wali sugar', 'Gurday (Kidney) ka test — Creatinine / eGFR, saal mein kam az kam 1 dafa', 'Peshab (Urine) test — protein ki jaanch', 'Cholesterol — Lipid Profile', 'Blood Pressure aur wazan ki jaanch', 'Aankhon (retina) aur paon ka checkup — saal mein 1 dafa'],
  en: ['HbA1c — every 3 months', 'Fasting sugar and sugar 2 hours after a meal', 'Kidney test — Creatinine / eGFR, at least once a year', 'Urine test — check for protein', 'Cholesterol — Lipid Profile', 'Blood pressure and weight check', 'Eye (retina) and foot checkup — once a year'],
  ur: ['HbA1c — ہر 3 مہینے بعد', 'فاسٹنگ اور کھانے کے 2 گھنٹے بعد والی شوگر', 'گردے (Kidney) کا ٹیسٹ — Creatinine / eGFR، سال میں کم از کم 1 دفعہ', 'پیشاب (Urine) ٹیسٹ — پروٹین کی جانچ', 'کولیسٹرول — Lipid Profile', 'بلڈ پریشر اور وزن کی جانچ', 'آنکھوں (ریٹینا) اور پاؤں کا چیک اپ — سال میں 1 دفعہ'],
};
const CONTROL_TIPS = {
  mix: ['Dawai rozana waqt par lein — khud se band ya kam na karein.', 'Meetha, cold drinks aur mithaas wali cheezain kam karein; khana waqt par aur munasib miqdar mein khayein.', 'Rozana kam az kam 30 minute tez walk karein.', 'Paon rozana dekhein — zakham, soojan ya rang badle to foran clinic aayein.', 'Clinic aate waqt purani reports aur saari dawaiyan saath laayein.'],
  en: ['Take your medicine on time every day — do not stop or reduce it yourself.', 'Cut down sweets, cold drinks and sugary foods; eat on time and in the right amount.', 'Walk briskly for at least 30 minutes every day.', 'Check your feet daily — if there is a wound, swelling or a colour change, come to the clinic at once.', 'When coming to the clinic, bring your old reports and all your medicines.'],
  ur: ['دوائی روزانہ وقت پر لیں — خود سے بند یا کم نہ کریں۔', 'میٹھا، کولڈ ڈرنکس اور مٹھاس والی چیزیں کم کریں؛ کھانا وقت پر اور مناسب مقدار میں کھائیں۔', 'روزانہ کم از کم 30 منٹ تیز واک کریں۔', 'پاؤں روزانہ دیکھیں — زخم، سوجن یا رنگ بدلے تو فوراً کلینک آئیں۔', 'کلینک آتے وقت پرانی رپورٹس اور ساری دوائیاں ساتھ لائیں۔'],
};

let lang = localStorage.getItem('site-lang') || 'mix';
let clinic = 'jampur';
let adminToken = localStorage.getItem('admin_token') || '';
let lastBooking = null;
const t = () => I18N[lang] || I18N.mix;

function applyLang() {
  const T = t();
  document.querySelectorAll('[data-i]').forEach(el => { if (T[el.dataset.i]) el.textContent = T[el.dataset.i]; });
  document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
  $('#welcomeLine1').textContent = T.welcomeLine1; $('#welcomeLine2').textContent = T.welcomeLine2; $('#welcomeTap').textContent = T.welcomeTap;
  $('#guiderWelcome').textContent = T.aiWelcome;
  $('#gInput').placeholder = T.aiPlaceholder;
  document.querySelectorAll('[data-lang]').forEach(b => {
    b.classList.toggle('on', b.dataset.lang === lang);
    const c = b.querySelector('.lang-check'); if (c) c.style.visibility = b.dataset.lang === lang ? 'visible' : 'hidden';
  });
  $('#regularTests').innerHTML = REGULAR_TESTS[lang].map(x => `<li>${x}</li>`).join('');
  $('#tipsList').innerHTML = CONTROL_TIPS[lang].map(x => `<li>${x}</li>`).join('');
  $('#chips').innerHTML = T.aiQuick.map(c => `<button class="chip" type="button">${c}</button>`).join('');
  document.querySelectorAll('#chips .chip').forEach(c => c.onclick = () => guiderAsk(c.textContent));
  renderRcPick();
}
function todayStr() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function dateFromBoxes(d, m, y) {
  const dd = +d, mm = +m, yy = +y;
  if (!dd || !mm || !yy || yy < 2000 || yy > 2100 || mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
  const dt = new Date(yy, mm - 1, dd);
  if (dt.getFullYear() !== yy || dt.getMonth() !== mm - 1 || dt.getDate() !== dd) return null;
  return `${yy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
}
function fillDateBoxes(prefix, dateStr) {
  const [y, m, d] = dateStr.split('-');
  $(prefix + 'Day').value = d; $(prefix + 'Month').value = m; $(prefix + 'Year').value = y;
}
function formatDateForLang(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  if (isNaN(d)) return dateStr;
  if (lang === 'ur') { try { return d.toLocaleDateString('ur-PK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { /* fall through */ } }
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
// Original Urdu greeting helpers (clinic.ts)
const URDU_WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
const URDU_MONTHS = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
function formatDateUrdu(dateStr) {
  const [y = 1970, m = 1, d = 1] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (isNaN(dt)) return dateStr;
  return `${URDU_WEEKDAYS[dt.getDay()]} ${d} ${URDU_MONTHS[m - 1]}`;
}
function toMin(h, m, mer) { let hh = h; if (mer === 'PM' && hh < 12) hh += 12; if (mer === 'AM' && hh === 12) hh = 0; return hh * 60 + m; }
function formatTimeUrdu(slotLabel) {
  if (!slotLabel) return null;
  const raw = []; const re = /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/gi; let match;
  while ((match = re.exec(slotLabel)) !== null && raw.length < 2) raw.push({ h: +match[1], m: match[2] ? +match[2] : 0, mer: match[3] ? match[3].toUpperCase() : null });
  const first = raw[0]; if (!first) return null;
  const second = raw[1];
  if (second) {
    if (!first.mer && second.mer) { first.mer = second.mer; if (toMin(first.h, first.m, first.mer) >= toMin(second.h, second.m, second.mer)) first.mer = second.mer === 'PM' ? 'AM' : 'PM'; }
    else if (first.mer && !second.mer) { second.mer = first.mer; if (toMin(second.h, second.m, second.mer) <= toMin(first.h, first.m, first.mer)) second.mer = first.mer === 'PM' ? 'AM' : 'PM'; }
  }
  const startMin = toMin(first.h, first.m, first.mer);
  const daypart = startMin < 720 ? 'صبح' : startMin < 960 ? 'دوپہر' : 'شام';
  const disp = min => { const h24 = Math.floor(min / 60), mm = min % 60, h12 = h24 % 12 === 0 ? 12 : h24 % 12; return `${h12}:${String(mm).padStart(2, '0')}`; };
  if (second) return `${daypart} ${disp(startMin)} سے ${disp(toMin(second.h, second.m, second.mer))} کے درمیان`;
  return `${daypart} ${disp(startMin)} بجے`;
}
function greeting(b) {
  const loc = b.clinic === 'jampur' ? 'جام پور' : 'ڈی جی خان';
  const lines = [
    `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (${loc}) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔`,
    `دن: ${formatDateUrdu(b.date)}`, `ٹوکن نمبر: ${b.token_no}`,
  ];
  const time = formatTimeUrdu(b.time_text);
  if (time) lines.push(`متوقع وقت: ${time}`);
  lines.push('', 'براہ کرم اپنی پرانی رپورٹس اور ادویات ساتھ لائیں۔ اپوائنٹمنٹ میں کسی بھی تبدیلی کی صورت میں ہمیں مطلع کریں۔ شکریہ!', '', '*عبد الوھاب*', 'کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک', '03333162692', '03356091111');
  return lines.join('\n');
}
function thankYou(b) {
  const loc = b.clinic === 'jampur' ? 'جام پور' : 'ڈی جی خان';
  return [
    `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (${loc}) میں تشریف لانے کا بہت بہت شکریہ۔`,
    `آپ کی آج (${formatDateUrdu(b.date)}) کی وزٹ مکمل ہو گئی ہے — ٹوکن نمبر: ${b.token_no}۔`,
    'امید ہے آپ کو ڈاکٹر صاحب سے مل کر تسلی ہوئی ہوگی۔ براہ کرم دوائیں وقت پر اور باقاعدگی سے استعمال کریں، پرہیز کا خاص خیال رکھیں، اور اگلی وزٹ پر اپنی رپورٹس ضرور ساتھ لائیں۔',
    'اللہ تعالیٰ آپ کو مکمل صحت و تندرستی عطا فرمائے۔ کسی بھی رہنمائی کے لیے ہم سے رابطہ کریں۔ شکریہ!',
    '', '*عبد الوھاب*', 'کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک', '03333162692', '03356091111',
  ].join('\n');
}
function missedMsg(b) {
  const loc = b.clinic === 'jampur' ? 'جام پور' : 'ڈی جی خان';
  const lines = [
    `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (${loc}) سے رابطہ کیا جا رہا ہے۔`,
    `ہماری معلومات کے مطابق آپ کی اپوائنٹمنٹ ${formatDateUrdu(b.date)} کو تھی — ٹوکن نمبر: ${b.token_no}۔`,
  ];
  const time = formatTimeUrdu(b.time_text);
  if (time) lines.push(`متوقع وقت: ${time} تھا۔`);
  lines.push(
    'ہمیں معلوم ہوا کہ آپ آج کلینک تشریف نہیں لا سکے۔ امید ہے خیریت ہوگی۔ براہ کرم ہمیں بتائیں کہ آپ کس وجہ سے نہیں آ سکے، تاکہ ہم آپ کے لیے نئی اپوائنٹمنٹ کا بہتر بندوبست کر سکیں۔',
    'آپ اسی نمبر پر جواب دے کر یا کال کر کے نئی اپوائنٹمنٹ بک کرا سکتے ہیں۔ آپ کی صحت ہماری پہلی ترجیح ہے۔ شکریہ!',
    '', '*عبد الوھاب*', 'کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک', '03333162692', '03356091111');
  return lines.join('\n');
}
function waLink(phone, text) { return `https://wa.me/${String(phone).replace(/^0/, '92')}?text=${encodeURIComponent(text)}`; }
function smsLink(phone, text) { const sep = /iPhone|iPad/.test(navigator.userAgent) ? '&body=' : '?body='; return `sms:${phone}${sep}${encodeURIComponent(text)}`; }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

// ---- Splash: 20 falling flowers (original positions/sizes/colours) + tap to skip ----
(function () {
  const FALLING = [
    ['3%', '28px', '#fda4af', '3.4s', '0s'], ['9%', '20px', '#fbcfe8', '2.9s', '0.7s'],
    ['15%', '32px', '#fde68a', '3.8s', '1.4s'], ['21%', '24px', '#fecdd3', '3.1s', '0.3s'],
    ['27%', '20px', '#f9a8d4', '2.7s', '1.9s'], ['33%', '28px', '#fef3c7', '3.6s', '1.1s'],
    ['39%', '24px', '#fda4af', '3.0s', '2.3s'], ['45%', '32px', '#fbcfe8', '3.9s', '0.5s'],
    ['51%', '20px', '#fde68a', '2.8s', '1.6s'], ['57%', '28px', '#fecdd3', '3.3s', '0.9s'],
    ['63%', '24px', '#f9a8d4', '3.5s', '2.1s'], ['69%', '20px', '#fef3c7', '2.9s', '0.2s'],
    ['75%', '32px', '#fda4af', '3.7s', '1.3s'], ['81%', '24px', '#fbcfe8', '3.2s', '1.8s'],
    ['87%', '28px', '#fde68a', '3.4s', '0.6s'], ['93%', '20px', '#fecdd3', '2.8s', '2.5s'],
    ['12%', '24px', '#fef3c7', '3.6s', '2.7s'], ['48%', '24px', '#fecdd3', '3.1s', '2.9s'],
    ['66%', '28px', '#fbcfe8', '3.8s', '3.1s'], ['90%', '24px', '#f9a8d4', '3.3s', '3.3s'],
  ];
  const box = $('#fallingFlowers');
  FALLING.forEach(f => {
    const s = document.createElement('span'); s.className = 'flower'; s.textContent = '✿';
    s.style.left = f[0]; s.style.fontSize = f[1]; s.style.color = f[2];
    s.style.animationDuration = f[3]; s.style.animationDelay = f[4];
    box.appendChild(s);
  });
  setTimeout(() => { const el = $('#splash'); if (el) el.remove(); }, 3700);
  $('#splash').addEventListener('click', () => { const el = $('#splash'); if (el) el.remove(); });
})();

// ---- Date boxes: digits only, auto-advance (original DateParts behaviour) ----
function wireDateBoxes(dayId, monthId, yearId) {
  const d = $(dayId), m = $(monthId), y = $(yearId);
  [[d, 2, m], [m, 2, y], [y, 4, null]].forEach(([el, max, next]) => {
    el.addEventListener('input', () => {
      el.value = el.value.replace(/\D/g, '').slice(0, max);
      if (next && el.value.length === max) next.focus();
    });
  });
}
wireDateBoxes('#dDay', '#dMonth', '#dYear');
wireDateBoxes('#aDay', '#aMonth', '#aYear');

// ---- Next token + booking ----
async function loadNext() {
  const date = todayStr();
  let r;
  try { r = await fetch(`/api/next-token?clinic=${clinic}&date=${date}`).then(r => r.json()); }
  catch (e) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().tokenLoadError; return; }
  if (r.sunday) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().sundayMsg; return; }
  if (!r.token) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().fullMsg; return; }
  $('#nextNum').textContent = r.token;
  $('#nextTime').innerHTML = `🕐 ${t().timeWord}: <span dir="ltr">${esc(r.time)}</span>`;
}
function setClinic(c) {
  clinic = c;
  $('#clinicJampur').classList.toggle('on', c === 'jampur');
  $('#clinicDg').classList.toggle('on', c === 'dgkhan');
  loadNext();
}
$('#clinicJampur').onclick = () => setClinic('jampur');
$('#clinicDg').onclick = () => setClinic('dgkhan');

function renderSlip(b) {
  const T = t();
  $('#slip').innerHTML = `<div class="slip">
    <div class="head">${esc(T.slipHeader)}</div>
    <div class="body">
      <p class="name">${esc(b.patient_name)}</p>
      <p class="phone"><span dir="ltr">${esc(b.phone)}</span></p>
      <p class="k">${esc(T.tokenNumberLabel)}</p>
      <p class="big">${b.token_no}</p>
      <div class="pills"><span>${CLINIC[b.clinic].name}</span><span dir="ltr">${esc(b.time_text)}</span><span>${esc(formatDateForLang(b.date))}</span></div>
    </div>
    <div class="foot">
      <p class="step2">${esc(T.step2)}</p>
      <button class="btn wa" id="waConfirm" style="margin-top:12px">${esc(T.waConfirm)}</button>
      <button class="btn outline" id="liveBtn" style="margin-top:8px">⛶ ${esc(T.liveBtn)}</button>
      <p class="note" style="text-align:center">${esc(T.slipNote(b.time_text))}</p>
    </div></div>`;
  const waText = ['Assalam-o-Alaikum! Meri online token booking hai:', `Name: ${b.patient_name}`, `Phone: ${b.phone}`, `Token No: ${b.token_no}`, `Location: ${CLINIC[b.clinic].name}`, `Date: ${b.date}`, `Time: ${b.time_text}`, 'Clinic: Iqbal Wasif Diabetes Clinic'].join('\n');
  $('#waConfirm').onclick = () => window.open(waLink(WA_NUM, waText), '_blank');
  $('#liveBtn').onclick = openLive;
}
function openLive() {
  if (!lastBooking) return;
  const b = lastBooking, T = t();
  $('#liveName').textContent = b.patient_name;
  $('#livePhone').textContent = b.phone;
  $('#liveKicker').textContent = T.tokenNumberLabel;
  $('#liveNum').textContent = b.token_no;
  $('#liveLoc').textContent = CLINIC[b.clinic].name;
  $('#liveTime').textContent = b.time_text;
  $('#liveDate').textContent = formatDateForLang(b.date);
  $('#live').style.display = 'flex';
  try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch (e) { /* fullscreen is a bonus */ }
}
$('#liveClose').onclick = () => {
  $('#live').style.display = 'none';
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* ignore */ }
};

$('#bookForm').addEventListener('submit', async e => {
  e.preventDefault();
  const T = t();
  const errBox = $('#formErr'); errBox.classList.add('hidden'); errBox.textContent = '';
  const name = $('#pName').value.trim(), phone = $('#pPhone').value.trim();
  if (name.length < 2) { errBox.textContent = T.errName; errBox.classList.remove('hidden'); return; }
  if (!/^[0-9+\-\s]{10,16}$/.test(phone)) { errBox.textContent = T.errPhone; errBox.classList.remove('hidden'); return; }
  const date = dateFromBoxes($('#dDay').value, $('#dMonth').value, $('#dYear').value);
  if (!date || date < todayStr()) { const de = $('#dateErr'); de.textContent = T.dateInvalid; de.classList.remove('hidden'); return; }
  $('#dateErr').classList.add('hidden');
  if (new Date(date + 'T12:00:00').getDay() === 0) { errBox.textContent = T.errSunday; errBox.classList.remove('hidden'); return; }
  const btn = e.target.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = T.gettingToken;
  let r;
  try {
    r = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, phone, clinic, date }) }).then(r => r.json());
  } catch (ex) { r = { error: T.errBooking }; }
  btn.disabled = false; btn.textContent = T.getToken;
  if (r.error) { errBox.textContent = r.error === 'Tokens full for today' ? T.errFull : r.error; errBox.classList.remove('hidden'); return; }
  lastBooking = r.booking;
  renderSlip(r.booking);
  document.getElementById('slip').scrollIntoView({ behavior: 'smooth' });
  loadNext();
});

// ---- Token check ----
$('#checkForm').addEventListener('submit', async e => {
  e.preventDefault();
  const T = t();
  const errBox = $('#checkErr'); errBox.classList.add('hidden');
  const phone = $('#checkPhone').value.trim();
  if (!/^[0-9+\-\s]{10,16}$/.test(phone)) { errBox.textContent = T.errPhoneCheck; errBox.classList.remove('hidden'); return; }
  $('#checkBtn').disabled = true;
  let r;
  try { r = await fetch('/api/my-token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone }) }).then(r => r.json()); }
  catch (ex) { r = { error: T.errCheck }; }
  $('#checkBtn').disabled = false;
  const out = $('#checkOut');
  if (r.error) { errBox.textContent = r.error; errBox.classList.remove('hidden'); return; }
  if (!r.bookings?.length) { out.innerHTML = `<p class="note-box">${esc(T.noBooking)}</p>`; return; }
  out.innerHTML = r.bookings.map(b => {
    const st = b.status === 'complete' ? T.statusGone : b.status === 'pending' ? T.statusPending : T.statusBooked;
    const cls = b.status === 'complete' ? 'complete' : b.status === 'pending' ? 'pending' : 'booked';
    return `<div class="card" style="margin:0 0 12px"><div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">
      <div style="min-width:0"><p style="font-family:Archivo,system-ui,sans-serif;font-size:18px;font-weight:800;margin:0;overflow:hidden;text-overflow:ellipsis">${esc(b.patient_name)}</p>
      <p class="muted" style="margin:2px 0 0"><span dir="ltr">${esc(b.phone)}</span></p></div>
      <div style="text-align:center;flex-shrink:0"><p style="margin:0;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)">${esc(T.tokenWord)}</p>
      <p style="font-family:Archivo,system-ui,sans-serif;font-size:36px;font-weight:900;line-height:1;color:var(--accent);margin:0">${b.token_no}</p></div></div>
      <div class="pills" style="justify-content:flex-start;margin-top:8px"><span>${CLINIC[b.clinic].name}</span><span dir="ltr">${esc(b.time_text)}</span><span>${esc(formatDateForLang(b.date))}</span><span class="pill ${cls}">${esc(st)}</span></div></div>`;
  }).join('');
});

// ---- Report checker (4 test buttons, coloured result + detail, like the original) ----
let rcTest = 'hba1c';
const RC_TESTS = {
  hba1c: { label: () => 'HbA1c', unit: '%', ph: 'e.g. 6.2', min: 2, max: 20 },
  fasting: { label: () => t().testFasting, unit: 'mg/dL', ph: 'e.g. 110', min: 20, max: 900 },
  postmeal: { label: () => t().testPostmeal, unit: 'mg/dL', ph: 'e.g. 165', min: 20, max: 900 },
  random: { label: () => t().testRandom, unit: 'mg/dL', ph: 'e.g. 210', min: 20, max: 900 },
};
function renderRcPick() {
  document.querySelectorAll('#rcPick button').forEach(b => b.classList.toggle('on', b.dataset.test === rcTest));
  const s = RC_TESTS[rcTest];
  $('#rcVal').placeholder = s.ph;
}
document.querySelectorAll('#rcPick button').forEach(b => b.onclick = () => { rcTest = b.dataset.test; $('#rcOut').innerHTML = ''; $('#rcErr').classList.add('hidden'); renderRcPick(); });
function evaluateReport(testId, v) {
  const T = t();
  if (testId === 'hba1c') {
    if (v < 5.7) return { tone: 'ok', title: T.resNormal, detail: T.hba1cNormalDetail };
    if (v <= 6.4) return { tone: 'warn', title: T.resPre, detail: T.hba1cPreDetail };
    return { tone: 'bad', title: T.resDiabetesRange, detail: T.hba1cDiabDetail };
  }
  if (testId === 'fasting') {
    if (v < 100) return { tone: 'ok', title: T.resNormal, detail: T.fastingNormalDetail };
    if (v <= 125) return { tone: 'warn', title: T.resPre, detail: T.preGenericDetail };
    return { tone: 'bad', title: T.resDiabetesRange, detail: T.diabGenericDetail };
  }
  if (testId === 'postmeal') {
    if (v < 140) return { tone: 'ok', title: T.resNormal, detail: T.postmealNormalDetail };
    if (v <= 199) return { tone: 'warn', title: T.resPre, detail: T.preGenericDetail };
    return { tone: 'bad', title: T.resDiabetesRange, detail: T.diabGenericDetail };
  }
  if (v >= 200) return { tone: 'bad', title: T.resRandomHigh, detail: T.randomHighDetail };
  return { tone: 'info', title: T.resBelow200, detail: T.randomLowDetail };
}
$('#rcForm').addEventListener('submit', e => {
  e.preventDefault();
  const T = t();
  const errBox = $('#rcErr'); errBox.classList.add('hidden');
  const s = RC_TESTS[rcTest];
  const raw = $('#rcVal').value.trim().replace(',', '.');
  const v = Number(raw);
  if (raw === '' || !isFinite(v)) { errBox.textContent = T.errReportEmpty; errBox.classList.remove('hidden'); return; }
  if (v < s.min || v > s.max) { errBox.textContent = T.errReportRange(s.label(), s.min, s.max); errBox.classList.remove('hidden'); return; }
  const res = evaluateReport(rcTest, v);
  $('#rcOut').innerHTML = `<div class="report-res"><div class="top"><span>${esc(s.label())}: <span dir="ltr">${esc(raw)} ${s.unit}</span></span><span class="tone ${res.tone}">${esc(res.title)}</span></div>
    <p>${esc(res.detail)}</p><p class="muted" style="font-size:12px">${esc(T.reportDisclaimer)}</p>
    <a href="#book" class="btn" style="display:inline-block;width:auto;margin-top:12px;padding:10px 16px;text-decoration:none">${esc(T.menuBook)}</a></div>`;
});

// ---- Menu / language ----
$('#menuBtn').onclick = () => $('#menu').classList.toggle('hidden');
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem('site-lang', lang); applyLang(); $('#menu').classList.add('hidden'); loadNext(); });
['mBook', 'mCheck', 'mLoc', 'mDoctor', 'mGuide'].forEach(id => { const el = document.getElementById(id); if (el) el.onclick = () => $('#menu').classList.add('hidden'); });
$('#mAdmin').onclick = () => { $('#menu').classList.add('hidden'); openLogin(); };

// ---- Admin (API unchanged) ----
function openLogin() {
  $('#loginModal').classList.remove('hidden');
  const saved = localStorage.getItem('admin_email');
  if (saved) { $('#lgEmail').value = saved; $('#lgRemember').checked = true; }
}
$('#loginClose').onclick = () => $('#loginModal').classList.add('hidden');
$('#forgotBtn').onclick = () => $('#forgotBox').classList.toggle('hidden');
$('#loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const remember = $('#lgRemember').checked;
  const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('#lgEmail').value, password: $('#lgPass').value, remember }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  adminToken = r.token; localStorage.setItem('admin_token', adminToken);
  if (remember) localStorage.setItem('admin_email', $('#lgEmail').value); else localStorage.removeItem('admin_email');
  $('#loginModal').classList.add('hidden'); $('#adminSec').classList.remove('hidden'); loadAdmin();
});
$('#sendOtp').onclick = async () => {
  const r = await fetch('/api/admin/forgot', { method: 'POST' }).then(r => r.json());
  alert(r.error || 'OTP sent to drwasifdiabetes@gmail.com — check Inbox / Spam. Valid 10 minutes.');
};
$('#resetBtn').onclick = async () => {
  const r = await fetch('/api/admin/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ otp: $('#otpCode').value, newPassword: $('#newPass').value }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  adminToken = r.token; localStorage.setItem('admin_token', adminToken);
  $('#loginModal').classList.add('hidden'); $('#adminSec').classList.remove('hidden'); loadAdmin();
};
$('#logoutBtn').onclick = () => { adminToken = ''; localStorage.removeItem('admin_token'); $('#adminSec').classList.add('hidden'); };
async function api(path, body) { return fetch(path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + adminToken }, body: body ? JSON.stringify(body) : undefined }).then(r => r.json()); }
function adminDate() { return dateFromBoxes($('#aDay').value, $('#aMonth').value, $('#aYear').value) || todayStr(); }

async function loadAdmin() {
  const date = adminDate();
  const data = await api(`/api/admin/register?date=${date}`);
  if (data.error) { alert(data.error); return; }
  $('#nextCards').innerHTML = ['jampur', 'dgkhan'].map(c => `<div class="card" style="margin:0"><b>${CLINIC[c].name}</b> — Next token: <b>${data.next[c].token ?? '—'}</b> ${esc(data.next[c].time || '')}</div>`).join('');
  const total = data.bookings.length, booked = data.bookings.filter(b => b.status === 'booked').length;
  const pending = data.bookings.filter(b => b.status === 'pending').length, attended = data.bookings.filter(b => b.status === 'complete').length;
  $('#counts').innerHTML = `<div class="stat"><b>${booked}</b><span>Booked</span></div><div class="stat"><b>${pending}</b><span>Pending (Laal)</span></div><div class="stat"><b>${attended}</b><span>Complete (Sabz)</span></div>`;
  const clinicSel = $('#aClinic').value;
  const rows = data.bookings.filter(b => b.clinic === clinicSel);
  const blocked = new Set(data.blocked.filter(b => b.clinic === clinicSel).map(b => b.token_no));
  const totalN = parseInt(data.totals['total_' + clinicSel] || CLINIC[clinicSel].total, 10);
  let html = '<table><tr><th>Token</th><th>Patient</th><th>Time</th><th>Status</th><th></th></tr>';
  for (let n = 1; n <= totalN; n++) {
    const b = rows.find(x => x.token_no === n);
    if (b) {
      const action = b.status === 'booked'
        ? `<button class="btn small" data-status="${b.id}" data-next="pending">✓ Aa Gaye — Pending</button>`
        : b.status === 'pending'
          ? `<button class="btn small" data-status="${b.id}" data-next="complete">✓ Complete ✓</button>`
          : `<span class="pill complete">Complete ✓</span>`;
      html += `<tr class="st-${b.status}"><td><b>${n}</b></td><td>${esc(b.patient_name)}<br><span class="muted">${esc(b.phone)}</span></td><td>${esc(b.time_text)}<br><button class="btn small ghost" data-time="${b.id}">Time Change</button></td><td>${action}</td><td><button class="btn small" data-wa="${b.id}">WhatsApp</button> <a class="btn small sms" data-sms="${b.id}" style="text-decoration:none">SMS</a>${b.status === 'booked' ? ` <button class="btn small ghost" data-nahi="${b.id}">Nahi Aaye</button>` : ''}${b.status === 'complete' ? ` <button class="btn small" data-shukriya="${b.id}">Shukriya</button>` : ''}</td></tr>`;
    } else {
      html += `<tr><td><b>${n}</b></td><td class="muted">— empty —</td><td></td><td><button class="switch ${blocked.has(n) ? 'off' : ''}" data-block="${n}">${blocked.has(n) ? 'Band' : 'On'}</button></td><td></td></tr>`;
    }
  }
  html += '</table>';
  $('#register').innerHTML = html;
  $('#register').querySelectorAll('[data-status]').forEach(btn => btn.onclick = async () => {
    await api('/api/admin/status', { id: +btn.dataset.status, status: btn.dataset.next }); loadAdmin();
  });
  $('#register').querySelectorAll('[data-block]').forEach(btn => btn.onclick = async () => {
    await api('/api/admin/block', { clinic: clinicSel, date, token: +btn.dataset.block, blocked: !btn.classList.contains('off') }); loadAdmin();
  });
  $('#register').querySelectorAll('[data-wa]').forEach(btn => btn.onclick = () => { const b = rows.find(x => x.id === +btn.dataset.wa); window.open(waLink(b.phone, greeting(b)), '_blank'); });
  $('#register').querySelectorAll('[data-sms]').forEach(a => { const b = rows.find(x => x.id === +a.dataset.sms); a.href = smsLink(b.phone, greeting(b)); });
  $('#register').querySelectorAll('[data-nahi]').forEach(btn => btn.onclick = () => { const b = rows.find(x => x.id === +btn.dataset.nahi); window.open(waLink(b.phone, missedMsg(b)), '_blank'); });
  $('#register').querySelectorAll('[data-shukriya]').forEach(btn => btn.onclick = () => { const b = rows.find(x => x.id === +btn.dataset.shukriya); window.open(waLink(b.phone, thankYou(b)), '_blank'); });
  $('#register').querySelectorAll('[data-time]').forEach(btn => btn.onclick = async () => {
    const b = rows.find(x => x.id === +btn.dataset.time);
    const time = prompt('New time for token ' + b.token_no + ' (blank = reset to chart time):', b.time_text);
    if (time === null) return;
    await api('/api/admin/time', { clinic: b.clinic, date, token: b.token_no, time, reset: !time }); loadAdmin();
  });
  const tb = await api('/api/time-blocks');
  $('#timeTable').innerHTML = ['jampur', 'dgkhan'].map(c => `<h4>${CLINIC[c].name}</h4>` + tb.blocks.filter(b => b.clinic === c).map((b, i) => `<div class="row" style="margin-top:4px"><input data-tt="${c}-${i}-from" type="number" value="${b.from_token}"><input data-tt="${c}-${i}-to" type="number" value="${b.to_token}"><input data-tt="${c}-${i}-time" value="${esc(b.time_text)}"></div>`).join('')).join('');
  $('#timeTable').dataset.blocks = JSON.stringify(tb.blocks);
}
$('#aClinic').onchange = loadAdmin;
$('#wSave').onclick = async () => {
  const date = adminDate();
  const r = await api('/api/admin/add', { name: $('#wName').value, phone: $('#wPhone').value, clinic: $('#aClinic').value, date, token: $('#wToken').value || undefined });
  if (r.error) { alert(r.error); return; }
  alert('Saved — Token ' + r.booking.token_no); loadAdmin();
};
$('#wWa').onclick = () => { const b = { clinic: $('#aClinic').value, date: adminDate(), token_no: $('#wToken').value || '?', time_text: '' }; window.open(waLink($('#wPhone').value, greeting(b)), '_blank'); };
$('#wSms').onclick = () => { const b = { clinic: $('#aClinic').value, date: adminDate(), token_no: $('#wToken').value || '?', time_text: '' }; location.href = smsLink($('#wPhone').value, greeting(b)); };
$('#totSave').onclick = async () => { await api('/api/admin/settings', { total_jampur: $('#totJ').value, total_dgkhan: $('#totD').value }); loadAdmin(); };
$('#ttSave').onclick = async () => {
  const blocks = JSON.parse($('#timeTable').dataset.blocks || '[]');
  const out = blocks.map((b, i) => ({ clinic: b.clinic, from_token: +document.querySelector(`[data-tt="${b.clinic}-${i}-from"]`).value, to_token: +document.querySelector(`[data-tt="${b.clinic}-${i}-to"]`).value, time_text: document.querySelector(`[data-tt="${b.clinic}-${i}-time"]`).value }));
  await api('/api/admin/time-blocks', { blocks: out }); alert('Time Table saved'); loadAdmin();
};
$('#histBtn').onclick = async () => {
  const r = await api('/api/admin/history');
  const list = $('#histList'); list.classList.toggle('hidden');
  list.innerHTML = (r.dates || []).map(d => `<button class="btn ghost" data-hist="${d.date}" style="margin:4px 0">${d.date} · ${d.total} patients · Jampur ${d.jampur} · DG Khan ${d.dgkhan} · Attended ${d.attended}</button>`).join('') || 'No history yet.';
  list.querySelectorAll('[data-hist]').forEach(b => b.onclick = () => { fillDateBoxes('#a', b.dataset.hist); list.classList.add('hidden'); loadAdmin(); });
};

// ---- Guider (keyword answers from clinic info only — no server LLM) ----
const ANSWERS = [
  { k: ['timing', 'time', 'timings', 'khula', 'bajay', 'ٹائمنگ', 'وقت', 'کب'], a: 'Jampur: 8:00 AM – 2:00 PM. DG Khan: 4:00 PM – 9:00 PM. Sunday closed.' },
  { k: ['book', 'token', 'ٹوکن', 'بک', 'کیسے'], a: 'Book Online Token sab se upar hai: naam aur phone likhein, Jampur ya DG Khan chunein, date likhein — token mil jayega. Phir WhatsApp Confirm dabayein (0333 3162692).' },
  { k: ['check', 'mera token', 'چیک'], a: 'Apna Token Check Karein mein apna booking phone number likhein — token, clinic, date aur time dikh jayega.' },
  { k: ['hba1c', 'sugar', 'شوگر', 'report', 'رپورٹ', 'hba1c kitna'], a: 'Tests & Sugar Guide mein HbA1c guide hai: Normal below 5.7%, Pre-Diabetes 5.7–6.4%, Diabetes 6.5% ya zyada. Report Value Checker mein value likh kar check karein.' },
  { k: ['address', 'location', 'kahan', 'پتہ', 'جگہ'], a: 'Jampur: THQ Hospital ke paas. DG Khan: Sarwar, Street 2, Balakh, Trauma Centre ke samne, Dera Ghazi Khan.' },
  { k: ['phone', 'number', 'call', 'نمبر'], a: 'Clinic numbers: 0333 3162692 aur 0335 6091111.' },
  { k: ['sunday', 'itwar', 'اتوار', 'band'], a: 'Sunday clinic band hota hai — dono jagah.' },
];
function guiderAnswer(q) {
  const s = q.toLowerCase();
  const hit = ANSWERS.find(x => x.k.some(k => s.includes(k)));
  return hit ? hit.a : 'Main clinic ki maloomat se jawab deta hoon — token booking, timings, token check, HbA1c ya address ke baare mein poochein.';
}
let speakingIdx = null;
function speakText(text, idx, btn) {
  if (!('speechSynthesis' in window)) return;
  if (speakingIdx === idx) { speechSynthesis.cancel(); speakingIdx = null; if (btn) btn.textContent = '🔊 ' + t().aiSpeakLabel; return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = lang === 'en' ? 'en-US' : 'ur-PK';
  u.onend = u.onerror = () => { speakingIdx = null; if (btn) btn.textContent = '🔊 ' + t().aiSpeakLabel; };
  speakingIdx = idx; speechSynthesis.speak(u);
  if (btn) btn.textContent = '🔇 ' + t().aiStopSpeakLabel;
}
function guiderSay(text) {
  const msgs = $('#guiderMsgs');
  const idx = msgs.querySelectorAll('.msg').length;
  const div = document.createElement('div'); div.className = 'msg ai';
  div.textContent = text;
  const sp = document.createElement('button'); sp.className = 'speak'; sp.type = 'button'; sp.textContent = '🔊 ' + t().aiSpeakLabel;
  sp.onclick = () => speakText(text, idx, sp);
  div.appendChild(document.createElement('br')); div.appendChild(sp);
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
}
function guiderAsk(q) {
  if (!q.trim()) return;
  const msgs = $('#guiderMsgs');
  const m = document.createElement('div'); m.className = 'msg me'; m.textContent = q; msgs.appendChild(m);
  const thinking = document.createElement('div'); thinking.className = 'msg ai'; thinking.textContent = t().aiThinking; msgs.appendChild(thinking);
  msgs.scrollTop = msgs.scrollHeight;
  setTimeout(() => { thinking.remove(); guiderSay(guiderAnswer(q)); }, 350);
}
$('#gSend').onclick = () => { guiderAsk($('#gInput').value); $('#gInput').value = ''; };
$('#gInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#gSend').click(); });
$('#gMic').onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert('Is browser mein voice input nahi hai — sawal likh kar poochein.'); return; }
  const rec = new SR(); rec.lang = lang === 'en' ? 'en-US' : 'ur-PK';
  $('#gMic').classList.add('live'); $('#gInput').placeholder = t().aiListening;
  rec.onresult = e => guiderAsk(e.results[0][0].transcript);
  rec.onend = rec.onerror = () => { $('#gMic').classList.remove('live'); $('#gInput').placeholder = t().aiPlaceholder; };
  try { rec.start(); } catch (e) { $('#gMic').classList.remove('live'); }
};
$('#gClose').onclick = () => { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } speakingIdx = null; $('#guiderPanel').classList.remove('open'); };
// draggable Guider button
(function () {
  const btn = $('#guiderBtn'), panel = $('#guiderPanel');
  const saved = JSON.parse(localStorage.getItem('guider-pos') || 'null');
  if (saved) { btn.style.right = 'auto'; btn.style.left = saved.x + 'px'; btn.style.top = saved.y + 'px'; btn.style.bottom = 'auto'; }
  let sx, sy, ox, oy, moved = false, suppress = false;
  btn.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; const r = btn.getBoundingClientRect(); ox = r.left; oy = r.top; moved = false; btn.setPointerCapture(e.pointerId); });
  btn.addEventListener('pointermove', e => {
    if (sx === undefined) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (moved) { btn.style.left = Math.max(0, Math.min(innerWidth - 64, ox + dx)) + 'px'; btn.style.top = Math.max(0, Math.min(innerHeight - 64, oy + dy)) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto'; }
  });
  btn.addEventListener('pointerup', () => {
    if (moved) { const r = btn.getBoundingClientRect(); localStorage.setItem('guider-pos', JSON.stringify({ x: r.left, y: r.top })); suppress = true; }
    else if (!suppress) panel.classList.toggle('open');
    else suppress = false;
    sx = undefined;
  });
})();

// ---- Init ----
fillDateBoxes('#d', todayStr()); fillDateBoxes('#a', todayStr());
applyLang(); loadNext();
if (adminToken) { $('#adminSec').classList.remove('hidden'); loadAdmin(); }
