// Iqbal Wasif Diabetes Clinic — frontend (no secrets here)
// Look & wording restored to match the original site: cream/teal theme,
// real emblem, full Mix/English/Urdu text, original WhatsApp greetings.
// BUILD 5 — 2026-12-06. Duplicate-token race fix (server + this line only). Bump this (and the ?v= in index.html) on every
// deploy, so a phone that had the site open can never keep running a
// stale cached app.js after a new deploy.
const BUILD = '5';
const $ = s => document.querySelector(s);
// Guarded bindings: a missing element must NEVER kill the whole script
// at load (e.g. if a cached old index.html meets a new app.js, or the
// other way round). `on`/`onClick` silently skip a missing element.
function on(id, ev, fn) { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); }
function onClick(id, fn) { on(id, 'click', fn); }
// Stale-build check (silent): if the server is on a newer build than the
// code actually running in this tab (cached old app.js after a deploy),
// reload ONCE so the tab picks up the new files. Only while the patient
// site is showing — never while the admin panel is open, so no work is
// ever lost. Guarded by sessionStorage so it can never loop.
async function checkBuildFresh() {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch('/api/version', { signal: ctl.signal });
    clearTimeout(timer);
    const j = await r.json();
    if (!j || !j.build) return;
    const serverBuild = String(j.build);
    // Reload at most ONCE per server build: if we already reloaded for
    // this exact server build and still run old code, do NOT loop.
    if (serverBuild !== BUILD && sessionStorage.getItem('reloaded-for-build') !== serverBuild) {
      sessionStorage.setItem('reloaded-for-build', serverBuild);
      location.reload();
    }
  } catch (e) { /* offline or old server — carry on with what we have */ }
}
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
  guideTitle: 'Register Guide',
  guideText: 'All changes made here apply to the patient site instantly. Token times and WhatsApp messages are generated from the Settings and Time Table below.',
  lgNotArr: 'Not Arrived', lgPend: 'Pending — Arrived', lgComp: 'Complete',
  lgHint: 'Side button: 1st tap = Arrived · 2nd tap = Complete',
  setTitle: '⚙️ Daily Token Settings', setSub: 'Daily token limit for each clinic.',
  totJ: 'Jampur — tokens per day', totD: 'DG Khan — tokens per day',
  saveSettings: 'Save Settings', nextTitle: 'Next Token — Patient Site',
  ttTitle: '🕐 Time Table', ttSub: 'Token ranges and their times — for both clinics.',
  loginTitle: 'Admin Login', lblEmail: 'Admin Email', lblPass: 'Password', rememberT: 'Remember me', loginBtn: 'Login', forgotT: 'Forgot Password',
  forgotText: 'A 6-digit verification code will be sent to the admin email address. The code is valid for 10 minutes.',
  sendCode: 'Send Code', resetBtn: 'Set New Password & Login', cancelT: 'Cancel',
  liveNote: 'Location shown is approximate area only — never an exact address.',
  locGateTitle: 'Location Required',
  locGateText: 'Location must be turned on before the Admin Panel opens, so the LIVE list can show which admin is online and from where. Only an approximate area is shown — never an exact address.',
  locStep1: 'Turn on your phone Location / GPS.',
  locStep2: 'In Chrome: Site settings → Location → Allow.',
  locStep3: 'Then tap Try Again below.',
  locTryAgain: 'Try Again', locBack: '← Back to Website',
  locErrDenied: 'Location permission was not allowed. Tap Try Again to allow it.',
  locErrOff: 'Location could not be found — your GPS may be off. Turn it on and tap Try Again.',
  locErrUnsupported: 'This browser cannot share location. Please open the site in Chrome on your phone.',
  selectOneTitle: 'Select one', selectOneSub: 'Clinic chunein',
  histSelectSub: 'Kis clinic ki history dekhni hai?', histChange: 'Clinic Change Karein',
  histEmptyClinic: 'Is clinic ki koi purani booking nahi mili.',
  weekdayToday: 'Aaj', weekdayTomorrow: 'Kal', sundayOff: 'Sunday is Off', liveFrom: 'Logged in from',
  editTitle: 'Token {n} — Edit karein', saveEdit: 'Save Karein',
  editErrName: 'Patient ka naam likhein.', editErrPhone: 'Sahi phone number likhein.',
  errPhone11: 'Phone number 11 digit ka hona chahiye — 0 se shuru, kul 11 digit (e.g. 03333162692).',
  errMax3: 'Is number par aaj ke 3 token pehle se hain — ek number par ek din mein zyada se zyada 3 token mil sakte hain.',
  errSameNamePhone: 'Is naam aur number par aaj ka token pehle se hai — dusra token lene ke liye naam ya number mein se ek change karein.',
  statTotal: 'Total Tokens', statBooked: 'Booked Patients', statNotArr: 'Booked (Not Arrived)', statPending: 'Pending', statComplete: 'Complete',
  msgTitle: '💬 WhatsApp Messages',
  msgSub: 'Neeche message par tap karein, phir Jampur ya DG Khan chunein — us clinic ka message neeche khul kar edit ho jayega.',
  msgGreet: '💬 Greeting Message (appointment confirmed)', msgShare: '🎟 Token Share Message (patient WhatsApp par bhejta hai)',
  msgThanks: '🙏 Thank You Message (visit complete)', msgMissed: '❓ Not Arrived Message (patient nahi aa saka)',
  msgPickClinic: 'Kis clinic ka message change karna hai?',
  msgPlaceholders: 'Jahan bhi ye likhein, patient ki apni details khud bhar jayengi:',
  msgSave: 'Save Message', msgReset: 'Reset to Default',
  msgSaved: '✓ Message saved — naya message ab use ho raha hai',
  msgResetDone: '✓ Message reset to default',
  msgEmpty: 'Message khali nahi ho sakta — kuch likhein ya Reset to Default dabayein.',
  notifNew: (n, name, clinic, time) => `⚫ New Token ${n} — ${name} (${clinic}) · ${time}`,
  notifArrived: (n, name, clinic) => `🔴 Token ${n} — Pending (patient aa gaya) — ${name} (${clinic})`,
  notifComplete: (n, name, clinic) => `🟢 Token ${n} — Complete ✓ — ${name} (${clinic})`,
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
  guideTitle: 'Register Guide',
  guideText: 'All changes made here apply to the patient site instantly. Token times and WhatsApp messages are generated from the Settings and Time Table below.',
  lgNotArr: 'Not Arrived', lgPend: 'Pending — Arrived', lgComp: 'Complete',
  lgHint: 'Side button: 1st tap = Arrived · 2nd tap = Complete',
  setTitle: '⚙️ Daily Token Settings', setSub: 'Daily token limit for each clinic.',
  totJ: 'Jampur — tokens per day', totD: 'DG Khan — tokens per day',
  saveSettings: 'Save Settings', nextTitle: 'Next Token — Patient Site',
  ttTitle: '🕐 Time Table', ttSub: 'Token ranges and their times — for both clinics.',
  loginTitle: 'Admin Login', lblEmail: 'Admin Email', lblPass: 'Password', rememberT: 'Remember me', loginBtn: 'Login', forgotT: 'Forgot Password',
  forgotText: 'A 6-digit verification code will be sent to the admin email address. The code is valid for 10 minutes.',
  sendCode: 'Send Code', resetBtn: 'Set New Password & Login', cancelT: 'Cancel',
  liveNote: 'Location shown is approximate area only — never an exact address.',
  locGateTitle: 'Location Required',
  locGateText: 'Location must be turned on before the Admin Panel opens, so the LIVE list can show which admin is online and from where. Only an approximate area is shown — never an exact address.',
  locStep1: 'Turn on your phone Location / GPS.',
  locStep2: 'In Chrome: Site settings → Location → Allow.',
  locStep3: 'Then tap Try Again below.',
  locTryAgain: 'Try Again', locBack: '← Back to Website',
  locErrDenied: 'Location permission was not allowed. Tap Try Again to allow it.',
  locErrOff: 'Location could not be found — your GPS may be off. Turn it on and tap Try Again.',
  locErrUnsupported: 'This browser cannot share location. Please open the site in Chrome on your phone.',
  selectOneTitle: 'Select one', selectOneSub: 'Choose a clinic',
  histSelectSub: 'Which clinic’s history do you want to see?', histChange: 'Change Clinic',
  histEmptyClinic: 'No past bookings for this clinic yet.',
  weekdayToday: 'Today', weekdayTomorrow: 'Tomorrow', sundayOff: 'Sunday is Off', liveFrom: 'Logged in from',
  editTitle: 'Edit Token {n}', saveEdit: 'Save',
  editErrName: 'Please enter the patient’s name.', editErrPhone: 'Please enter a correct phone number.',
  errPhone11: 'The phone number must be exactly 11 digits, starting with 0 (e.g. 03333162692).',
  errMax3: 'This number already has 3 tokens for today — a maximum of 3 tokens per number per day.',
  errSameNamePhone: 'A token already exists for this name and number today — to take another token, change either the name or the number.',
  statTotal: 'Total Tokens', statBooked: 'Booked Patients', statNotArr: 'Booked (Not Arrived)', statPending: 'Pending', statComplete: 'Complete',
  msgTitle: '💬 WhatsApp Messages',
  msgSub: 'Tap a message below, then choose Jampur or DG Khan — that clinic’s message will open underneath for editing.',
  msgGreet: '💬 Greeting Message (appointment confirmed)', msgShare: '🎟 Token Share Message (patient sends on WhatsApp)',
  msgThanks: '🙏 Thank You Message (visit complete)', msgMissed: '❓ Not Arrived Message (patient could not come)',
  msgPickClinic: 'Which clinic’s message do you want to change?',
  msgPlaceholders: 'Wherever you write these, the patient’s own details are filled in automatically:',
  msgSave: 'Save Message', msgReset: 'Reset to Default',
  msgSaved: '✓ Message saved — the new message is now in use',
  msgResetDone: '✓ Message reset to default',
  msgEmpty: 'The message cannot be empty — write something or tap Reset to Default.',
  notifNew: (n, name, clinic, time) => `⚫ New Token ${n} — ${name} (${clinic}) · ${time}`,
  notifArrived: (n, name, clinic) => `🔴 Token ${n} — Pending (patient has arrived) — ${name} (${clinic})`,
  notifComplete: (n, name, clinic) => `🟢 Token ${n} — Complete ✓ — ${name} (${clinic})`,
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
  guideTitle: 'رجسٹر گائیڈ',
  guideText: 'یہاں کی گئی ہر تبدیلی مریضوں کی سائٹ پر فوراً لاگو ہوتی ہے۔ ٹوکن کا وقت اور واٹس ایپ پیغامات نیچے والی سیٹنگز اور ٹائم ٹیبل سے بنتے ہیں۔',
  lgNotArr: 'نہیں آئے', lgPend: 'زیر التوا — آ گئے', lgComp: 'مکمل',
  lgHint: 'سائیڈ بٹن: پہلا کلک = آ گئے · دوسرا کلک = مکمل',
  setTitle: '⚙️ روزانہ ٹوکن سیٹنگز', setSub: 'ہر کلینک کے روزانہ ٹوکن کی حد۔',
  totJ: 'جامپور — روزانہ ٹوکن', totD: 'ڈی جی خان — روزانہ ٹوکن',
  saveSettings: 'سیٹنگز محفوظ کریں', nextTitle: 'اگلا ٹوکن — مریض سائٹ',
  ttTitle: '🕐 ٹائم ٹیبل', ttSub: 'ٹوکن کی حدیں اور ان کے اوقات — دونوں کلینکس کے لیے۔',
  loginTitle: 'ایڈمن لاگ ان', lblEmail: 'ایڈمن ای میل', lblPass: 'پاس ورڈ', rememberT: 'مجھے یاد رکھیں', loginBtn: 'لاگ ان', forgotT: 'پاس ورڈ بھول گئے',
  forgotText: 'ایڈمن ای میل پر 6 ہندسوں کا تصدیقی کوڈ بھیجا جائے گا۔ کوڈ 10 منٹ کے لیے کارآمد ہے۔',
  sendCode: 'کوڈ بھیجیں', resetBtn: 'نیا پاس ورڈ لگائیں اور لاگ ان کریں', cancelT: 'منسوخ کریں',
  liveNote: 'لوکیشن صرف تقریبی علاقہ دکھاتی ہے — درست پتہ کبھی نہیں۔',
  locGateTitle: 'لوکیشن درکار ہے',
  locGateText: 'ایڈمن پینل کھولنے سے پہلے لوکیشن آن کرنا ضروری ہے، تاکہ LIVE لسٹ میں دکھایا جا سکے کہ کون سا ایڈمن کہاں سے آن لائن ہے۔ صرف تقریبی علاقہ دکھایا جاتا ہے — درست پتہ نہیں۔',
  locStep1: 'فون کی Location / GPS آن کریں۔',
  locStep2: 'Chrome میں سائٹ سیٹنگز کھولیں → Location → Allow کریں۔',
  locStep3: 'پھر نیچے Try Again دبائیں۔',
  locTryAgain: 'دوبارہ کوشش کریں', locBack: '← ویب سائٹ پر واپس',
  locErrDenied: 'لوکیشن کی اجازت نہیں ملی۔ اجازت دینے کے لیے Try Again دبائیں۔',
  locErrOff: 'لوکیشن نہیں مل سکی — شاید GPS بند ہے۔ آن کر کے Try Again دبائیں۔',
  locErrUnsupported: 'یہ براؤزر لوکیشن شیئر نہیں کر سکتا۔ سائٹ فون پر Chrome میں کھولیں۔',
  selectOneTitle: 'ایک منتخب کریں', selectOneSub: 'کلینک منتخب کریں',
  histSelectSub: 'کس کلینک کی ہسٹری دیکھنی ہے؟', histChange: 'کلینک تبدیل کریں',
  histEmptyClinic: 'اس کلینک کی کوئی پرانی بکنگ نہیں ملی۔',
  weekdayToday: 'آج', weekdayTomorrow: 'کل', sundayOff: 'Sunday is Off', liveFrom: 'لاگ ان کی جگہ',
  editTitle: 'ٹوکن {n} میں ترمیم کریں', saveEdit: 'محفوظ کریں',
  editErrName: 'مریض کا نام لکھیں۔', editErrPhone: 'درست فون نمبر لکھیں۔',
  errPhone11: 'فون نمبر بالکل 11 ہندسوں کا ہونا چاہیے — 0 سے شروع ہو (مثلاً 03333162692)۔',
  errMax3: 'اس نمبر پر آج کے 3 ٹوکن پہلے سے ہیں — ایک نمبر پر ایک دن میں زیادہ سے زیادہ 3 ٹوکن مل سکتے ہیں۔',
  errSameNamePhone: 'اس نام اور نمبر پر آج کا ٹوکن پہلے سے ہے — دوسرا ٹوکن لینے کے لیے نام یا نمبر میں سے ایک تبدیل کریں۔',
  statTotal: 'کل ٹوکن', statBooked: 'بک شدہ مریض', statNotArr: 'بک شدہ (نہیں آئے)', statPending: 'پینڈنگ', statComplete: 'مکمل',
  msgTitle: '💬 WhatsApp پیغامات',
  msgSub: 'نیچے کسی پیغام پر ٹیپ کریں، پھر جام پور یا ڈی جی خان منتخب کریں — اس کلینک کا پیغام نیچے کھل کر ایڈٹ ہو جائے گا۔',
  msgGreet: '💬 سلامی پیغام (اپوائنٹمنٹ کنفرم)', msgShare: '🎟 ٹوکن شیئر پیغام (مریض WhatsApp پر بھیجتا ہے)',
  msgThanks: '🙏 شکریہ پیغام (وزٹ مکمل)', msgMissed: '❓ نہ آنے کا پیغام (مریض نہیں آ سکا)',
  msgPickClinic: 'کس کلینک کا پیغام تبدیل کرنا ہے؟',
  msgPlaceholders: 'جہاں بھی یہ لکھیں، مریض کی اپنی تفصیل خود بھر جائے گی:',
  msgSave: 'پیغام محفوظ کریں', msgReset: 'ڈیفالٹ پر واپس کریں',
  msgSaved: '✓ پیغام محفوظ ہو گیا — نیا پیغام اب استعمال ہو رہا ہے',
  msgResetDone: '✓ پیغام ڈیفالٹ پر واپس کر دیا گیا',
  msgEmpty: 'پیغام خالی نہیں ہو سکتا — کچھ لکھیں یا ڈیفالٹ پر واپس کریں۔',
  notifNew: (n, name, clinic, time) => `⚫ نیا ٹوکن ${n} — ${name} (${clinic}) · ${time}`,
  notifArrived: (n, name, clinic) => `🔴 ٹوکن ${n} — پینڈنگ (مریض آ گیا) — ${name} (${clinic})`,
  notifComplete: (n, name, clinic) => `🟢 ٹوکن ${n} — مکمل ✓ — ${name} (${clinic})`,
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
let adminToken = loadSession();
// "Remember me" sessions live in localStorage (they survive the browser
// closing); without it the session lives in sessionStorage and ends with
// the browser session — like the original. The old 'admin_token' key is
// still read once, for sessions saved by the earlier package.
function loadSession() {
  try {
    return localStorage.getItem('admin_session') || sessionStorage.getItem('admin_session') || localStorage.getItem('admin_token') || '';
  } catch (e) { return ''; }
}
function storeSession(token, remember) {
  try {
    localStorage.removeItem('admin_session'); sessionStorage.removeItem('admin_session'); localStorage.removeItem('admin_token');
    if (remember) localStorage.setItem('admin_session', token);
    else sessionStorage.setItem('admin_session', token);
  } catch (e) { try { localStorage.setItem('admin_token', token); } catch (_) { /* ignore */ } }
}
function clearSession() {
  try { localStorage.removeItem('admin_session'); sessionStorage.removeItem('admin_session'); localStorage.removeItem('admin_token'); } catch (e) { /* ignore */ }
}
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
  // Menu shows "Admin Panel" while a session exists, "Admin Login" otherwise (original).
  const ml = $('#mAdminLabel'); if (ml) ml.textContent = adminToken ? T.menuAdminPanel : T.menuAdminLogin;
  $('#regularTests').innerHTML = REGULAR_TESTS[lang].map(x => `<li>${x}</li>`).join('');
  $('#tipsList').innerHTML = CONTROL_TIPS[lang].map(x => `<li>${x}</li>`).join('');
  $('#chips').innerHTML = T.aiQuick.map(c => `<button class="chip" type="button">${c}</button>`).join('');
  document.querySelectorAll('#chips .chip').forEach(c => c.onclick = () => guiderAsk(c.textContent));
  renderRcPick();
  refreshClinicTrigger();
  updateWeekdayHint('#d', '#weekdayHint');
  updateWeekdayHint('#a', '#adminWeekdayHint', { banner: true });
  // Messages editor labels follow the language — list + chooser only;
  // an open editor's textarea is never touched.
  if (typeof msgSectionInit !== 'undefined' && msgSectionInit) {
    renderMsgList();
    if (msgKind) renderMsgClinicPick();
    const mt = $('#msgEditorTitle');
    if (mt && msgKind && msgClinic) mt.textContent = msgKindLabel(msgKind) + ' — ' + CLINIC[msgClinic].name;
  }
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
// ---- Weekday guidance: a live strip under the Day/Month/Year boxes ----
// Shows the weekday + full date of the typed date (e.g. "Saturday —
// 5 December 2026") with a Today/Tomorrow tag, so a patient booking
// for tomorrow or a week ahead knows which day that date falls on.
// Same strip under the admin register's date boxes. A Sunday turns
// RED on both sides; on the admin side it also says "Sunday is Off"
// (English) and shows a red banner above the register — the clinic
// is closed on Sundays and takes no bookings that day.
function tomorrowStr() {
  const d = new Date(); d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function selectedDateFrom(prefix) { return dateFromBoxes($(prefix + 'Day').value, $(prefix + 'Month').value, $(prefix + 'Year').value); }
function updateWeekdayHint(prefix, hintId, opts) {
  const el = $(hintId);
  if (!el) return;
  const banner = opts && opts.banner ? $('#adminOffBanner') : null;
  const date = selectedDateFrom(prefix);
  if (!date) {
    el.classList.add('hidden');
    if (banner) banner.classList.add('hidden');
    return;
  }
  const d = new Date(date + 'T12:00:00');
  const isSun = d.getDay() === 0;
  const tag = date === todayStr() ? t().weekdayToday : date === tomorrowStr() ? t().weekdayTomorrow : '';
  el.classList.toggle('sunday', isSun);
  el.innerHTML = `📅 ${esc(formatDateForLang(date))}${tag ? ` <span class="tag">${esc(tag)}</span>` : ''}${isSun ? ` <span class="tag">${esc(t().sundayOff)}</span>` : ''}`;
  el.classList.remove('hidden');
  if (banner) banner.classList.toggle('hidden', !isSun);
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
// ---- WhatsApp message templates (per clinic, admin-editable) ----
// Defaults are Faisal's original texts, exactly as the site has always
// sent them. {name} {token} {clinic} {time} {date} {phone} are filled
// in automatically. The admin edits any of the 8 templates (4 types x
// 2 clinics) in the Messages editor below the Time Table; edited texts
// are saved on the server (/api/admin/messages) and used everywhere at
// once — register links and the patient's WhatsApp confirm button.
// Until the server texts load, the defaults below are used.
const MSG_DEFAULT = {
  jampur: {
    greet: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔
دن: {date}
ٹوکن نمبر: {token}
متوقع وقت: {time}

براہ کرم اپنی پرانی رپورٹس اور ادویات ساتھ لائیں۔ اپوائنٹمنٹ میں کسی بھی تبدیلی کی صورت میں ہمیں مطلع کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    share: `Assalam-o-Alaikum! Meri online token booking hai:
Name: {name}
Phone: {phone}
Token No: {token}
Location: Jampur
Time: {time}`,
    thanks: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) میں تشریف لانے کا بہت بہت شکریہ۔
آپ کی آج ({date}) کی وزٹ مکمل ہو گئی ہے — ٹوکن نمبر: {token}۔
امید ہے آپ کو ڈاکٹر صاحب سے مل کر تسلی ہوئی ہوگی۔ براہ کرم دوائیں وقت پر اور باقاعدگی سے استعمال کریں، پرہیز کا خاص خیال رکھیں، اور اگلی وزٹ پر اپنی رپورٹس ضرور ساتھ لائیں۔
اللہ تعالیٰ آپ کو مکمل صحت و تندرستی عطا فرمائے۔ کسی بھی رہنمائی کے لیے ہم سے رابطہ کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    missed: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (جام پور) سے رابطہ کیا جا رہا ہے۔
ہماری معلومات کے مطابق آپ کی اپوائنٹمنٹ {date} کو تھی — ٹوکن نمبر: {token}۔
متوقع وقت: {time} تھا۔
ہمیں معلوم ہوا کہ آپ آج کلینک تشریف نہیں لا سکے۔ امید ہے خیریت ہوگی۔ براہ کرم ہمیں بتائیں کہ آپ کس وجہ سے نہیں آ سکے، تاکہ ہم آپ کے لیے نئی اپوائنٹمنٹ کا بہتر بندوبست کر سکیں۔
آپ اسی نمبر پر جواب دے کر یا کال کر کے نئی اپوائنٹمنٹ بک کرا سکتے ہیں۔ آپ کی صحت ہماری پہلی ترجیح ہے۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
  },
  dgkhan: {
    greet: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) میں آپ کی اپوائنٹمنٹ کنفرم ہو گئی ہے۔
دن: {date}
ٹوکن نمبر: {token}
متوقع وقت: {time}

براہ کرم اپنی پرانی رپورٹس اور ادویات ساتھ لائیں۔ اپوائنٹمنٹ میں کسی بھی تبدیلی کی صورت میں ہمیں مطلع کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    share: `Assalam-o-Alaikum! Meri online token booking hai:
Name: {name}
Phone: {phone}
Token No: {token}
Location: DG Khan
Time: {time}`,
    thanks: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) میں تشریف لانے کا بہت بہت شکریہ۔
آپ کی آج ({date}) کی وزٹ مکمل ہو گئی ہے — ٹوکن نمبر: {token}۔
امید ہے آپ کو ڈاکٹر صاحب سے مل کر تسلی ہوئی ہوگی۔ براہ کرم دوائیں وقت پر اور باقاعدگی سے استعمال کریں، پرہیز کا خاص خیال رکھیں، اور اگلی وزٹ پر اپنی رپورٹس ضرور ساتھ لائیں۔
اللہ تعالیٰ آپ کو مکمل صحت و تندرستی عطا فرمائے۔ کسی بھی رہنمائی کے لیے ہم سے رابطہ کریں۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
    missed: `السلام علیکم! ڈاکٹر واصف اقبال شوگر کلینک (ڈی جی خان) سے رابطہ کیا جا رہا ہے۔
ہماری معلومات کے مطابق آپ کی اپوائنٹمنٹ {date} کو تھی — ٹوکن نمبر: {token}۔
متوقع وقت: {time} تھا۔
ہمیں معلوم ہوا کہ آپ آج کلینک تشریف نہیں لا سکے۔ امید ہے خیریت ہوگی۔ براہ کرم ہمیں بتائیں کہ آپ کس وجہ سے نہیں آ سکے، تاکہ ہم آپ کے لیے نئی اپوائنٹمنٹ کا بہتر بندوبست کر سکیں۔
آپ اسی نمبر پر جواب دے کر یا کال کر کے نئی اپوائنٹمنٹ بک کرا سکتے ہیں۔ آپ کی صحت ہماری پہلی ترجیح ہے۔ شکریہ!

*عبد الوھاب*
کمیونیکیشن منیجر ڈاکٹر واصف شوگر کلینک
03333162692
03356091111`,
  },
};
let MSG = null; // server texts once loaded, else MSG_DEFAULT
function fillMsg(template, b) {
  const time = formatTimeUrdu(b.time_text) || b.time_text || '';
  let out = String(template || '')
    .replaceAll('{name}', b.patient_name || '')
    .replaceAll('{phone}', b.phone || '')
    .replaceAll('{token}', String(b.token_no ?? ''))
    .replaceAll('{clinic}', CLINIC[b.clinic] ? CLINIC[b.clinic].name : (b.clinic || ''))
    .replaceAll('{date}', formatDateUrdu(b.date))
    .replaceAll('{time}', time);
  // A template line "متوقع وقت:" with no time behind it reads broken —
  // drop it when there is no time (the old functions only added the
  // line when a time existed).
  if (!time) out = out.split('\n').filter(l => !l.trim().startsWith('متوقع وقت:')).join('\n');
  return out;
}
function msgText(clinic, type) { const m = MSG || MSG_DEFAULT; return (m[clinic] && m[clinic][type]) || MSG_DEFAULT[clinic][type] || ''; }
function greeting(b) { return fillMsg(msgText(b.clinic, 'greet'), b); }
function thankYou(b) { return fillMsg(msgText(b.clinic, 'thanks'), b); }
function missedMsg(b) { return fillMsg(msgText(b.clinic, 'missed'), b); }
function shareMsg(b) { return fillMsg(msgText(b.clinic, 'share'), b); }
async function loadMessages() {
  try {
    const r = await fetch('/api/messages').then(r => r.json());
    if (r && r.messages && r.messages.jampur && r.messages.dgkhan) MSG = r.messages;
  } catch (e) { /* defaults stay in use */ }
}

// ---- Phone + booking-rule helpers (client side) ----
// Phone must be EXACTLY 11 digits (0 + 10 digits); +92/92 prefixes
// are normalised to 0 first, like the server does.
function normPhoneClient(p) {
  let s = String(p || '').replace(/[^0-9+]/g, '');
  if (s.startsWith('+92')) s = '0' + s.slice(3);
  else if (s.startsWith('92') && s.length >= 11) s = '0' + s.slice(2);
  return s;
}
function validPhone11(p) { return /^0\d{10}$/.test(normPhoneClient(p)); }
function normNameClient(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
// Server error codes -> the patient's / admin's language.
function serverErrText(code) {
  const T = t();
  if (code === 'phone_11') return T.errPhone11;
  if (code === 'max_3') return T.errMax3;
  if (code === 'same_name_phone') return T.errSameNamePhone;
  return code;
}
// Client-side booking rules (the admin side has the register loaded;
// the patient side relies on the server's answer for these two).
// Returns a translated error string, or '' when the booking is allowed.
function clientRuleError(name, phone, date, excludeId) {
  const ph = normPhoneClient(phone);
  const rows = (adminData ? adminData.bookings : []).filter(b => b.date === date && (!excludeId || b.id !== excludeId));
  if (rows.some(b => normPhoneClient(b.phone) === ph && normNameClient(b.patient_name) === normNameClient(name))) return t().errSameNamePhone;
  if (rows.filter(b => normPhoneClient(b.phone) === ph).length >= 3) return t().errMax3;
  return '';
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
  if (box) FALLING.forEach(f => {
    const s = document.createElement('span'); s.className = 'flower'; s.textContent = '✿';
    s.style.left = f[0]; s.style.fontSize = f[1]; s.style.color = f[2];
    s.style.animationDuration = f[3]; s.style.animationDelay = f[4];
    box.appendChild(s);
  });
  setTimeout(() => { const el = $('#splash'); if (el) el.remove(); }, 3700);
  on('splash', 'click', () => { const el = $('#splash'); if (el) el.remove(); });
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
// Patient date boxes: weekday strip + next token follow the typed date,
// so booking for tomorrow / next week shows that date's weekday and
// that date's next token right away.
['#dDay', '#dMonth', '#dYear'].forEach(sel => { const el = $(sel); if (!el) return; el.addEventListener('input', () => {
  updateWeekdayHint('#d', '#weekdayHint');
  if (selectedDateFrom('#d')) loadNext();
}); });

// ---- Next token + booking ----
// The next-token box follows the date in the booking boxes (not just
// today): a patient booking in advance sees that future date's next
// token. An invalid or past date falls back to today.
async function loadNext() {
  let date = selectedDateFrom('#d');
  if (!date || date < todayStr()) date = todayStr();
  let r;
  try { r = await fetch(`/api/next-token?clinic=${clinic}&date=${date}`).then(r => r.json()); }
  catch (e) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().tokenLoadError; return; }
  if (r.sunday) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().sundayMsg; return; }
  if (!r.token) { $('#nextNum').textContent = '—'; $('#nextTime').textContent = t().fullMsg; return; }
  $('#nextNum').textContent = r.token;
  $('#nextTime').innerHTML = `🕐 ${t().timeWord}: <span dir="ltr">${esc(r.time)}</span>`;
}
// ---- White bottom sheets (clinic select + History clinic select) ----
// Both choices open as a white sheet sliding up from the bottom, over a
// dimmed overlay — never as an inline line of buttons. Tap outside,
// Cancel, or Escape closes the sheet.
function openSheet(id) {
  closeSheets();
  $('#sheetOverlay').classList.remove('hidden');
  $('#' + id).classList.remove('hidden');
}
function closeSheets() {
  $('#sheetOverlay').classList.add('hidden');
  document.querySelectorAll('.sheet').forEach(s => s.classList.add('hidden'));
}
onClick('sheetOverlay', closeSheets);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });
onClick('clinicSheetCancel', closeSheets);
onClick('histSheetCancel', closeSheets);

// Booking clinic: one select-style field; tapping it opens the sheet.
function refreshClinicTrigger() {
  const c = CLINIC[clinic];
  const n = $('#ctName'), tm = $('#ctTime');
  if (n) n.textContent = c.name;
  if (tm) tm.textContent = c.hours;
}
function setClinic(c) {
  clinic = c;
  $('#clinicJampur').classList.toggle('on', c === 'jampur');
  $('#clinicDg').classList.toggle('on', c === 'dgkhan');
  refreshClinicTrigger();
  closeSheets();
  loadNext();
}
onClick('clinicTrigger', () => openSheet('clinicSheet'));
onClick('clinicJampur', () => setClinic('jampur'));
onClick('clinicDg', () => setClinic('dgkhan'));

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
  const waText = shareMsg(b);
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
onClick('liveClose', () => {
  const lv = $('#live');
  if (lv) lv.style.display = 'none';
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* ignore */ }
});

on('bookForm', 'submit', async e => {
  e.preventDefault();
  const T = t();
  const errBox = $('#formErr'); errBox.classList.add('hidden'); errBox.textContent = '';
  const name = $('#pName').value.trim(), phone = $('#pPhone').value.trim();
  if (name.length < 2) { errBox.textContent = T.errName; errBox.classList.remove('hidden'); return; }
  if (!validPhone11(phone)) { errBox.textContent = T.errPhone11; errBox.classList.remove('hidden'); return; }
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
  if (r.error) { errBox.textContent = r.error === 'Tokens full for today' ? T.errFull : serverErrText(r.error); errBox.classList.remove('hidden'); return; }
  lastBooking = r.booking;
  // Same-device admin (a saved session on this phone) sees the booking
  // as a notification when the panel opens.
  if (adminToken) adminNotify(T.notifNew(r.booking.token_no, r.booking.patient_name, CLINIC[r.booking.clinic].name, r.booking.time_text), 'black');
  renderSlip(r.booking);
  document.getElementById('slip').scrollIntoView({ behavior: 'smooth' });
  loadNext();
});

// ---- Token check ----
on('checkForm', 'submit', async e => {
  e.preventDefault();
  const T = t();
  const errBox = $('#checkErr'); errBox.classList.add('hidden');
  const phone = $('#checkPhone').value.trim();
  if (!validPhone11(phone)) { errBox.textContent = T.errPhone11; errBox.classList.remove('hidden'); return; }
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
on('rcForm', 'submit', e => {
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
onClick('menuBtn', () => { const m = $('#menu'); if (m) m.classList.toggle('hidden'); });
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem('site-lang', lang); applyLang(); $('#menu').classList.add('hidden'); loadNext(); });
['mBook', 'mCheck', 'mLoc', 'mDoctor', 'mGuide'].forEach(id => { const el = document.getElementById(id); if (el) el.onclick = () => $('#menu').classList.add('hidden'); });
// The ONLY way into the admin side: the admin deliberately taps Admin
// Panel / Admin Login in the three-dot menu. With a saved session the
// panel opens after the location prompt (showAdmin gates on location);
// without one, the login form opens first. Location is never requested
// anywhere else — never on the patient site, never on page load.
onClick('mAdmin', () => { const m = $('#menu'); if (m) m.classList.add('hidden'); if (adminToken) showAdmin(); else openLogin(); });

// ---- Admin: a completely separate full view, like the original ----
// When the admin is logged in, the ENTIRE patient site is hidden
// (header, splash, booking, token check, locations, sugar guide, Guider,
// footer) and ONLY the admin panel shows. Logout / "Website" returns to
// the patient site. The login modal itself is unchanged.
let adminLoc = 'dgkhan'; // original Admin.tsx default location tab
let adminBlocks = []; // chart blocks from /api/time-blocks
let ttDrafts = { jampur: [], dgkhan: [] };
let ttDirty = { jampur: false, dgkhan: false };
let presenceTimer = null;
let syncTimer = null;
let lastAdminKey = '';
let adminData = null; // last loaded register (for client-side rule checks)

async function showAdmin() {
  // Location is mandatory: the panel opens only after it is allowed.
  if (!adminLocInfo) {
    const ok = await ensureAdminLocation();
    if (!ok) return; // gate is showing; Try Again resumes from here
  }
  hideLocGate();
  $('#siteView').classList.add('hidden');
  $('#adminView').classList.remove('hidden');
  $('#livePanel').classList.add('hidden');
  // Clock FIRST: it must tick even if anything below throws, so the
  // header can never again sit frozen at "--:--:--" on a blank page.
  startAdminClock();
  // Language must never block the panel: one bad label or missing
  // element used to abort everything after it (register load, clock).
  try { applyLang(); } catch (e) { /* carry on — the register still loads */ }
  loadAdmin();
  flushAdminNotifs();
  startPresence();
  startSync();
  // Watchdog: the admin body must NEVER stay blank. Loads are capped at
  // 20s by withTimeout, so if 25s after opening NOTHING is visible
  // (no loading spinner, no error, no register) something went wrong
  // outside the load path — force the visible error box with retry.
  armAdminWatchdog();
  window.scrollTo(0, 0);
}
// If the admin view is open and History is not showing, one of the
// loading / error / body blocks must be visible. Otherwise show the
// error box with a retry button — never a blank cream page.
let adminWatchdogTimer = null;
function armAdminWatchdog() {
  if (adminWatchdogTimer) clearTimeout(adminWatchdogTimer);
  adminWatchdogTimer = setTimeout(() => {
    adminWatchdogTimer = null;
    const view = $('#adminView');
    if (!view || view.classList.contains('hidden')) return;
    const hist = $('#histSec');
    if (hist && !hist.classList.contains('hidden')) return; // History is showing — body is hidden on purpose
    const anyVisible = ['#adminLoading', '#adminError', '#adminBody'].some(sel => { const el = $(sel); return el && !el.classList.contains('hidden'); });
    if (!anyVisible) showAdminError('Data load nahi ho saka.', 'Register khul nahi saka — internet ya server ka masla ho sakta hai. Dobara try karein.', 'Dobara Try Karein', () => loadAdmin());
  }, 25000);
}
function showSite() {
  hideLocGate();
  stopPresence();
  stopSync();
  stopAdminClock();
  if (adminWatchdogTimer) { clearTimeout(adminWatchdogTimer); adminWatchdogTimer = null; }
  $('#adminView').classList.add('hidden');
  $('#siteView').classList.remove('hidden');
  applyLang();
  loadNext();
  window.scrollTo(0, 0);
}
function doLogout() {
  adminToken = '';
  pendingLogin = null;
  adminLocInfo = null;
  locDenyCount = 0;
  notifQueue = []; notifShowing = false;
  if (notifTimer) { clearTimeout(notifTimer); notifTimer = null; }
  knownBookingIds = new Set(); knownBookingDate = '';
  msgSectionInit = false; msgKind = null; msgClinic = null;
  const nb = $('#adminNotif'); if (nb) nb.className = 'admin-notif';
  clearSession();
  try { sessionStorage.removeItem('presence_id'); } catch (e) { /* ignore */ }
  showSite();
}
function openLogin() {
  $('#loginModal').classList.remove('hidden');
  const saved = localStorage.getItem('admin_email');
  if (saved) { $('#lgEmail').value = saved; $('#lgRemember').checked = true; }
}
onClick('loginClose', () => { const m = $('#loginModal'); if (m) m.classList.add('hidden'); });
onClick('forgotBtn', () => { const b = $('#forgotBox'); if (b) b.classList.toggle('hidden'); });
on('loginForm', 'submit', async e => {
  e.preventDefault();
  const remember = $('#lgRemember').checked;
  const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('#lgEmail').value, password: $('#lgPass').value, remember }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  // Login is held here — it completes only after location is allowed
  // (see completeLoginIfLocated), so no panel opens before that.
  pendingLogin = { token: r.token, remember, email: $('#lgEmail').value };
  $('#loginModal').classList.add('hidden');
  completeLoginIfLocated();
});
onClick('sendOtp', async () => {
  const r = await fetch('/api/admin/forgot', { method: 'POST' }).then(r => r.json());
  alert(r.error || 'OTP sent to drwasifdiabetes@gmail.com — check Inbox / Spam. Valid 10 minutes.');
});
onClick('resetBtn', async () => {
  const r = await fetch('/api/admin/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ otp: $('#otpCode').value, newPassword: $('#newPass').value }) }).then(r => r.json());
  if (r.error) { $('#loginErr').textContent = r.error; return; }
  // Same as login: held until location is allowed, then it completes.
  pendingLogin = { token: r.token, remember: $('#lgRemember').checked, email: $('#lgEmail').value };
  $('#loginModal').classList.add('hidden');
  completeLoginIfLocated();
});
onClick('logoutBtn', () => doLogout());
onClick('backToSite', () => showSite());
// ---- Admin header clock — small live pill, 12-hour time with seconds ----
// e.g. "🕐 5:42:18 PM". Never 24-hour. Ticks every second while the
// admin panel is open; the automatic day-change system itself stays
// silent — no visible box anywhere.
let clockTimer = null;
function tickAdminClock() {
  try {
    const el = $('#adminClock');
    if (!el) return;
    el.textContent = '🕐 ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
  } catch (e) { /* the clock must never kill the panel */ }
}
function startAdminClock() { stopAdminClock(); tickAdminClock(); clockTimer = setInterval(tickAdminClock, 1000); }
function stopAdminClock() { if (clockTimer) { clearInterval(clockTimer); clockTimer = null; } }

// ---- Automatic day change (silent, hidden) ----
// No box, no banner: the system works inside only. Every 20s, on tab
// focus and on visibility return, it checks the real clock — when the
// day has rolled over, the patient booking boxes and (if the admin was
// looking at the old "today") the register switch to the new date, and
// the old day's register is already in History (bookings are stored
// per date on the server). A date the admin or patient chose on purpose
// is never overwritten, and a future date's register is never rebuilt
// or cleared — advance bookings keep their token numbers.
let currentDay = todayStr();
function checkDayChange() {
  const now = todayStr();
  if (now === currentDay) return;
  const old = currentDay;
  currentDay = now;
  if (selectedDateFrom('#d') === old) fillDateBoxes('#d', now);
  updateWeekdayHint('#d', '#weekdayHint');
  loadNext();
  if (!$('#adminView').classList.contains('hidden')) {
    if (adminDate() === old) { fillDateBoxes('#a', now); loadAdmin(); }
    updateWeekdayHint('#a', '#adminWeekdayHint', { banner: true });
  }
}
setInterval(checkDayChange, 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkDayChange(); });
window.addEventListener('focus', checkDayChange);

async function api(path, body) { return fetch(path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + adminToken }, body: body ? JSON.stringify(body) : undefined }).then(r => r.json()); }
function adminDate() { return dateFromBoxes($('#aDay').value, $('#aMonth').value, $('#aYear').value) || todayStr(); }
function formatDateLong(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function chartTimeFor(clinic, tokenNo) {
  const b = adminBlocks.find(b => b.clinic === clinic && tokenNo >= b.from_token && tokenNo <= b.to_token);
  return b ? b.time_text : '';
}
function chartSlotsFor(clinic) {
  const seen = [];
  adminBlocks.filter(b => b.clinic === clinic).forEach(b => { if (!seen.includes(b.time_text)) seen.push(b.time_text); });
  return seen;
}

// ---- LIVE presence + MANDATORY location ----
// Order (like a bank app): the admin types Gmail + password and taps
// Login FIRST; only then is location requested. The panel opens only
// after location is allowed, and the login only completes then — the
// login is held in memory (pendingLogin) until location is allowed.
// If location is denied by mistake, a small box offers Try Again, so
// the admin can re-request location WITHOUT re-typing Gmail/password.
// If permission is blocked in browser settings, the box also shows
// the short enable-steps. Location is approximate only: coordinates
// rounded to 2 decimals + an area/city name from client-side reverse
// geocoding (Nominatim, best effort). Nothing exact is sent or stored.
let adminLocInfo = null; // {lat, lng, area} — set once per login
let pendingLogin = null; // {token, remember, email} — held until location is allowed
let locDenyCount = 0;

function round2(v) { const n = Number(v); return Number.isFinite(n) ? Math.round(n * 100) / 100 : null; }
async function reverseGeocode(lat, lng) {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`, { signal: ctl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(timer);
    const j = await r.json();
    const a = j && j.address ? j.address : {};
    const place = a.city || a.town || a.village || a.county || a.state || '';
    const region = a.state && a.state !== place ? a.state : '';
    return [place, region, a.country || ''].filter(Boolean).join(', ');
  } catch (e) { return ''; }
}
function requestLocationOnce() {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) { reject({ code: 0, unsupported: true }); return; }
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  });
}
async function ensureAdminLocation() {
  if (adminLocInfo) return true;
  try {
    const pos = await requestLocationOnce();
    const lat = round2(pos.coords.latitude), lng = round2(pos.coords.longitude);
    adminLocInfo = { lat, lng, area: await reverseGeocode(lat, lng) };
    locDenyCount = 0;
    return true;
  } catch (e) {
    locDenyCount++;
    if (e && e.unsupported) { showLocGate('unsupported', true); return false; }
    const code = e && e.code;
    const reason = code === 1 ? 'denied' : (code === 3 ? 'timeout' : 'unavailable');
    // First accidental denial: small message + Try Again only.
    // Denied again (blocked in settings): also show the enable-steps.
    showLocGate(reason, reason !== 'denied' || locDenyCount > 1);
    return false;
  }
}
function showLocGate(reason, showSteps) {
  const T = t();
  const err = $('#locGateErr');
  if (err) {
    err.textContent = reason === 'denied' ? T.locErrDenied : reason === 'unsupported' ? T.locErrUnsupported : T.locErrOff;
    err.classList.remove('hidden');
  }
  const steps = document.querySelector('#locGate .loc-steps');
  if (steps) steps.classList.toggle('hidden', !showSteps);
  const gate = $('#locGate');
  if (gate) gate.classList.remove('hidden');
}
function hideLocGate() { const g = $('#locGate'); if (g) g.classList.add('hidden'); }
// Called after a successful Gmail+password login (or password reset):
// location first — only once it is allowed does the login complete.
async function completeLoginIfLocated() {
  const ok = await ensureAdminLocation();
  if (!ok) return; // gate is showing; Try Again resumes from here
  const p = pendingLogin; pendingLogin = null;
  if (!p) return;
  adminToken = p.token; storeSession(adminToken, p.remember);
  if (p.remember) localStorage.setItem('admin_email', p.email); else localStorage.removeItem('admin_email');
  showAdmin();
}
onClick('locRetry', () => { hideLocGate(); if (pendingLogin) completeLoginIfLocated(); else showAdmin(); });
onClick('locBack', () => { pendingLogin = null; hideLocGate(); showSite(); });

// ---- LIVE presence: heartbeat every 15s, list of live admins ----
// One presence id per browser tab (sessionStorage), so two admins sharing
// one account still count as two devices — even from the same clinic.
function presenceId() {
  try {
    let id = sessionStorage.getItem('presence_id');
    if (!id) { id = 'd-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('presence_id', id); }
    return id;
  } catch (e) { return 'd-fallback'; }
}
function deviceType() { return /Mobi|Android|iPhone|iPad|iPod/.test(navigator.userAgent) ? 'Mobile' : 'Computer'; }
async function presencePing() {
  try {
    const body = { clinic: adminLoc, device: deviceType(), deviceId: presenceId() };
    if (adminLocInfo) {
      body.lat = adminLocInfo.lat; body.lng = adminLocInfo.lng;
      if (adminLocInfo.area) body.area = adminLocInfo.area;
    }
    const r = await api('/api/admin/presence', body);
    if (r && Array.isArray(r.admins)) renderLive(r.admins);
  } catch (e) { /* keep the last shown state */ }
}
function startPresence() { stopPresence(); presencePing(); presenceTimer = setInterval(presencePing, 15000); }
function stopPresence() { if (presenceTimer) { clearInterval(presenceTimer); presenceTimer = null; } }
function fmtLiveTime(ts) { if (!ts) return ''; try { return new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } }
function liveMins(ts) { if (!ts) return ''; const m = Math.max(0, Math.floor((Date.now() - ts) / 60000)); return m < 1 ? 'abhi se' : m + ' min se'; }
// LIVE dot rule (user's exact rule):
//   1 admin device online  -> dot STILL (no blink), RED.
//   2+ admin devices online -> dot GREEN and BLINKING (devices connected).
function renderLive(admins) {
  const names = { jampur: 'Jampur', dgkhan: 'DG Khan' };
  const clinics = [...new Set(admins.map(a => a.clinic))];
  const multi = admins.length >= 2;
  const ind = $('#liveInd');
  ind.classList.toggle('multi', multi);
  $('#liveText').textContent = multi
    ? 'LIVE · ' + clinics.map(c => (names[c] || c) + ' online').join(' · ') + ` (${admins.length} admins online)`
    : 'LIVE · ' + (names[adminLoc] || '') + ' online';
  const sorted = [...admins].sort((a, b) => (a.clinic === 'jampur' ? -1 : 1));
  $('#liveList').innerHTML = sorted.length ? sorted.map(a => {
    const since = a.since ? fmtLiveTime(a.since) : '';
    const mins = a.since ? liveMins(a.since) : '';
    const loc = a.area ? '📍 ' + t().liveFrom + ': ' + a.area : (a.lat != null && a.lng != null ? `📍 ${a.lat}, ${a.lng}` : '');
    const bits = [a.device || '', since ? since + ' se live' : '', mins ? '(' + mins + ')' : '', loc].filter(Boolean);
    return `<div class="live-row"><span class="live-row-dot"></span><div class="live-row-main"><b>${names[a.clinic] || a.clinic}</b><span>${esc(bits.join(' · '))}</span></div></div>`;
  }).join('') : '<p class="muted">Koi admin online nahi.</p>';
}
onClick('liveInd', () => { const p = $('#livePanel'); if (!p) return; p.classList.toggle('hidden'); if (!p.classList.contains('hidden')) presencePing(); });
onClick('livePanelClose', () => { const p = $('#livePanel'); if (p) p.classList.add('hidden'); });

// ---- Admin notifications (top banner) ----
// New token = BLACK, Arrived = RED, Complete = GREEN, message
// saved/reset = TEAL. One banner at a time; the rest queue (max 5
// while the panel is closed, flushed when the admin opens it).
// Swipe/drag left, right or up (finger or mouse) dismisses a banner;
// a short drag snaps it back. Otherwise it hides itself after 4.6s.
let notifQueue = [];
let notifShowing = false;
let notifTimer = null;
function adminNotify(text, colour) {
  if (!text) return;
  const open = !$('#adminView').classList.contains('hidden');
  notifQueue.push({ text, colour });
  if (!open && notifQueue.length > 5) notifQueue.shift();
  if (open) showNextNotif();
}
function showNextNotif() {
  if (notifShowing) return;
  const item = notifQueue.shift();
  const el = $('#adminNotif');
  if (!item || !el) return;
  notifShowing = true;
  el.textContent = item.text;
  el.className = 'admin-notif show ' + item.colour;
  el.style.transform = ''; el.style.opacity = ''; el.style.transition = '';
  if (notifTimer) clearTimeout(notifTimer);
  notifTimer = setTimeout(() => dismissNotif(false), 4600);
}
function dismissNotif(bySwipe, dx) {
  const el = $('#adminNotif');
  if (!el || !notifShowing) return;
  if (notifTimer) { clearTimeout(notifTimer); notifTimer = null; }
  notifShowing = false;
  if (bySwipe) {
    el.style.transition = 'transform .27s ease, opacity .27s ease';
    el.style.transform = dx !== undefined
      ? `translateX(calc(-50% ${dx > 0 ? '+' : '-'} 60vw ${dx > 0 ? '+' : '-'} 220px))`
      : 'translateX(-50%) translateY(-140px)';
    el.style.opacity = '0';
    setTimeout(() => { el.className = 'admin-notif'; el.style.transform = ''; el.style.opacity = ''; el.style.transition = ''; showNextNotif(); }, 280);
  } else {
    el.className = 'admin-notif';
    el.style.transform = ''; el.style.opacity = ''; el.style.transition = '';
    showNextNotif();
  }
}
function flushAdminNotifs() { if (notifQueue.length) showNextNotif(); }
// Swipe / drag to dismiss (pointer events: finger and mouse).
(function () {
  const el = $('#adminNotif');
  if (!el) return;
  let sx, sy, st, dragging = false, dx = 0, dy = 0;
  el.addEventListener('pointerdown', e => {
    if (!notifShowing) return;
    sx = e.clientX; sy = e.clientY; st = Date.now(); dragging = true; dx = 0; dy = 0;
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    if (notifTimer) { clearTimeout(notifTimer); notifTimer = null; }
    el.style.transition = 'none';
  });
  el.addEventListener('pointermove', e => {
    if (!dragging) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    const dampY = dy > 0 ? dy * 0.35 : dy;
    el.style.transform = `translateX(calc(-50% + ${dx}px)) translateY(${dampY}px)`;
    const dist = Math.abs(dx) + Math.abs(dy);
    el.style.opacity = String(Math.max(0.35, 1 - dist / 400));
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const dt = Date.now() - st;
    const flick = dt < 240;
    if (Math.abs(dx) > 70 || (flick && Math.abs(dx) > 34)) { dismissNotif(true, dx); return; }
    if (dy < -50 || (flick && dy < -30)) { dismissNotif(true, undefined); return; }
    el.style.transition = 'transform .2s ease, opacity .2s ease';
    el.style.transform = ''; el.style.opacity = '';
    if (notifTimer) clearTimeout(notifTimer);
    notifTimer = setTimeout(() => dismissNotif(false), 3000);
  };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
})();

// New bookings seen by the admin: the register refresh (every 5s) and
// every admin load compare booking ids with the last snapshot — a
// booking that was not there before fires a BLACK notification.
// The first load for a date only sets the snapshot (no banners for
// bookings that were already there).
let knownBookingIds = new Set();
let knownBookingDate = '';
function noteNewBookings(data, date) {
  if (!data || !Array.isArray(data.bookings)) return;
  if (knownBookingDate !== date) { knownBookingDate = date; knownBookingIds = new Set(data.bookings.map(b => b.id)); return; }
  for (const b of data.bookings) {
    if (!knownBookingIds.has(b.id)) {
      adminNotify(t().notifNew(b.token_no, b.patient_name, CLINIC[b.clinic].name, b.time_text), 'black');
    }
  }
  knownBookingIds = new Set(data.bookings.map(b => b.id));
}

// ---- Live data sync: quiet register refresh every 5s while admin is open ----
// Only re-renders when the data actually changed, and never while the
// admin is typing in a form or has a time/add form open — so scroll
// position and open forms are never reset.
function startSync() { stopSync(); syncTimer = setInterval(() => refreshAdminData(true), 5000); }
function stopSync() { if (syncTimer) { clearInterval(syncTimer); syncTimer = null; } }
function adminBusy() {
  const ae = document.activeElement;
  if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT') && $('#adminView').contains(ae)) return true;
  if (document.querySelector('#register .time-editor:not(.hidden), #register .add-form:not(.hidden), #register .edit-editor:not(.hidden)')) return true;
  return false;
}
async function refreshAdminData(quiet) {
  if ($('#adminView').classList.contains('hidden')) return;
  if (quiet && adminBusy()) return;
  const date = adminDate();
  let data;
  try { data = await api(`/api/admin/register?date=${date}`); } catch (e) { return; }
  if (!data || data.error) return;
  adminData = data;
  noteNewBookings(data, date);
  const key = JSON.stringify([data.bookings, data.blocked, data.totals, data.next]);
  if (quiet && key === lastAdminKey) return; // nothing changed — leave the screen alone
  lastAdminKey = key;
  const y = window.scrollY;
  try { renderAdmin(data, date); } catch (e) { return; } // keep the last good view on a bad refresh
  window.scrollTo(0, y);
}

// A fetch that hangs (e.g. database waking up) must never leave a blank
// page: give up after 20s and show a visible error with a retry button.
function withTimeout(promise, ms, label) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error(label || 'Request timed out.')), ms))]);
}
function showAdminError(title, text, btnLabel, onRetry) {
  $('#adminLoading').classList.add('hidden');
  $('#adminBody').classList.add('hidden');
  $('#adminErrorTitle').textContent = title;
  $('#adminErrorText').textContent = text;
  const btn = $('#adminErrorBtn');
  btn.textContent = btnLabel;
  btn.onclick = onRetry;
  $('#adminError').classList.remove('hidden');
}

async function loadAdmin() {
  // Outer guard: ANY unexpected throw in here (a missing element, a bad
  // data shape) must end in the visible error box with retry — never a
  // silent blank page behind the header.
  try {
  $('#histSec').classList.add('hidden');
  $('#adminBody').classList.add('hidden');
  $('#adminError').classList.add('hidden');
  $('#adminLoading').classList.remove('hidden');
  const date = adminDate();
  let data, tb;
  try {
    data = await withTimeout(api(`/api/admin/register?date=${date}`), 20000, 'Register load nahi ho saka — server ne 20 second mein jawab nahi diya.');
    tb = await withTimeout(api('/api/time-blocks'), 20000, 'Time Table load nahi ho saka.');
  } catch (e) { data = { error: (e && e.message) || 'Data load nahi ho saka.' }; }
  $('#adminLoading').classList.add('hidden');
  if (!data || data.error) {
    const msg = String((data && data.error) || '');
    const expired = /unauthorized|login|401/i.test(msg);
    if (expired) showAdminError('Login session khatam ho gaya hai.', 'Dobara login karein.', 'Login Page Par Jayein', () => { doLogout(); openLogin(); });
    else showAdminError('Data load nahi ho saka.', msg, 'Dobara Try Karein', () => loadAdmin());
    return;
  }
  if (tb && Array.isArray(tb.blocks)) {
    adminBlocks = tb.blocks;
    for (const c of ['jampur', 'dgkhan']) {
      if (!ttDirty[c]) ttDrafts[c] = adminBlocks.filter(b => b.clinic === c).map(b => ({ start: String(b.from_token), end: String(b.to_token), label: b.time_text }));
    }
  }
  $('#totJ').value = (data.totals && data.totals.total_jampur) || '60';
  $('#totD').value = (data.totals && data.totals.total_dgkhan) || '50';
  $('#settingsMsg').textContent = '';
  $('#settingsMsg').classList.add('hidden');
  lastAdminKey = JSON.stringify([data.bookings, data.blocked, data.totals, data.next]);
  adminData = data;
  noteNewBookings(data, date);
  // WhatsApp Messages editor: load the server texts once per admin
  // open, then render the closed list. It is never re-rendered by the
  // 5s refresh, so an open editor is never wiped while the admin types.
  if (!msgSectionInit) {
    msgSectionInit = true;
    try { await withTimeout(loadMessages(), 8000, 'Messages load nahi ho sake.'); } catch (e) { /* defaults stay in use */ }
    initMsgSection();
  }
  // If rendering itself fails (bad data shape), show the error box with
  // retry — never leave a blank page behind the header.
  try {
    renderAdmin(data, date);
  } catch (e) {
    showAdminError('Register dikhaya nahi ja saka.', 'Kuch data samajh nahi aaya — dobara try karein. Agar phir bhi na khule to dobara login karein.', 'Dobara Try Karein', () => loadAdmin());
    return;
  }
  $('#adminBody').classList.remove('hidden');
  } catch (e) {
    try { showAdminError('Register dikhaya nahi ja saka.', 'Kuch ghalat ho gaya — dobara try karein.', 'Dobara Try Karein', () => loadAdmin()); } catch (_) { /* last resort: never fail silently */ }
  }
}

function countsFor(data, c) {
  const rows = data.bookings.filter(b => b.clinic === c);
  return {
    booked: rows.length,
    pending: rows.filter(b => b.status === 'pending').length,
    complete: rows.filter(b => b.status === 'complete').length,
    total: parseInt((data.totals && data.totals['total_' + c]) || CLINIC[c].total, 10),
  };
}

function renderAdmin(data, date) {
  // Next-token guide — "Patient Website Par Agla Token"
  $('#nextCards').innerHTML = ['jampur', 'dgkhan'].map(c => {
    const n = data.next && data.next[c];
    const inner = n && n.token
      ? `<p class="next-num">Token ${n.token}</p><p class="next-time">Time: ${esc(n.time || '—')}</p>`
      : `<p class="next-time">Is din ke tamam token lag chuke hain (ya Sunday hai).</p>`;
    return `<div class="next-card"><p class="next-lbl">${CLINIC[c].name} — website par ab ye token milega</p>${inner}</div>`;
  }).join('');
  // Location tabs
  $('#locTabs').innerHTML = ['jampur', 'dgkhan'].map(c => {
    const k = countsFor(data, c);
    return `<button type="button" class="loc-tab ${adminLoc === c ? 'on' : ''}" data-loc="${c}"><b>${CLINIC[c].name}</b><span>Booked ${k.booked} / ${k.total} · Pending ${k.pending} · Complete ${k.complete}</span></button>`;
  }).join('');
  document.querySelectorAll('#locTabs .loc-tab').forEach(b => b.onclick = () => { adminLoc = b.dataset.loc; try { renderAdmin(data, date); } catch (e) { /* keep the last good view */ } presencePing(); });
  // Stats — one colour per status: Total (teal) / Booked / Not Arrived
  // (black) / Pending (red) / Complete (green).
  const T = t();
  const k = countsFor(data, adminLoc);
  const notArr = Math.max(0, k.booked - k.pending - k.complete);
  $('#counts').innerHTML = [
    ['total', T.statTotal, k.total], ['booked', T.statBooked, k.booked], ['notarr', T.statNotArr, notArr], ['pending', T.statPending, k.pending], ['complete', T.statComplete, k.complete],
  ].map(([cls, l, v]) => `<div class="stat ${cls}"><b>${v}</b><span>${l}</span></div>`).join('');
  // Register rows
  const rows = data.bookings.filter(b => b.clinic === adminLoc);
  const blocked = new Set(data.blocked.filter(b => b.clinic === adminLoc).map(b => b.token_no));
  let html = '';
  for (let n = 1; n <= k.total; n++) {
    const b = rows.find(x => x.token_no === n);
    html += b ? regRowBooked(b) : regRowEmpty(n, blocked.has(n));
  }
  $('#register').innerHTML = html;
  wireRegister(data, date);
  renderTimeTable();
  updateWeekdayHint('#a', '#adminWeekdayHint', { banner: true });
}

function regRowBooked(b) {
  const chart = chartTimeFor(b.clinic, b.token_no);
  const overridden = !!chart && !!b.time_text && b.time_text !== chart;
  const chip = b.status === 'pending' ? 'pending' : b.status === 'complete' ? 'complete' : 'booked';
  const rowBg = b.status === 'pending' ? ' row-pending' : b.status === 'complete' ? ' row-complete' : '';
  const stagePill = b.status === 'pending'
    ? `<span class="reg-pill pending">Pending — clinic par hain, baari ka intezaar</span>`
    : b.status === 'complete'
      ? `<span class="reg-pill complete">Complete ✓ — visit ho gaya, ghar chale gaye</span>` : '';
  // All small action buttons live together in ONE side column, like the
  // original first version: stage, Greeting, Not Arrived?, Thank You.
  const sideExtra = b.status === 'booked'
    ? `<a class="abtn danger" data-nahi-wa="${b.id}">💬 Not Arrived?</a>
       <a class="abtn danger" data-nahi-sms="${b.id}">✉️ SMS</a>`
    : b.status === 'complete'
      ? `<a class="abtn wa" data-shukriya-wa="${b.id}">💬 Thank You</a>
         <a class="abtn wa" data-shukriya-sms="${b.id}">✉️ SMS</a>`
      : '';
  const action = b.status === 'booked'
    ? `<button type="button" class="abtn black" data-status="${b.id}" data-next="pending">✓ Aa Gaye — Pending</button>`
    : b.status === 'pending'
      ? `<button type="button" class="abtn red" data-status="${b.id}" data-next="complete">✓ Complete ✓</button>
         <button type="button" class="abtn" data-status="${b.id}" data-next="booked">↺ Undo</button>`
      : `<button type="button" class="abtn" data-status="${b.id}" data-next="pending">↺ Undo</button>`;
  return `<div class="reg-row${rowBg}" data-row="${b.id}">
    <div class="reg-chip ${chip}"><b>${b.token_no}</b><span>Token</span></div>
    <div class="reg-main">
      <p class="reg-time">${esc(b.time_text || '—')}${overridden ? ' · Admin time' : ''}</p>
      <button type="button" class="reg-timechange" data-time="${b.id}">✏️ Time Change</button>
      <p class="reg-name">${esc(b.patient_name)}</p>
      <p class="reg-phone"><span dir="ltr">${esc(b.phone)}</span> · ${b.source === 'online' ? 'Online' : 'Clinic par'}</p>
      ${stagePill}
      <div class="inline-form time-editor hidden" data-time-editor="${b.id}"></div>
      <div class="inline-form edit-editor hidden" data-edit-editor="${b.id}"></div>
    </div>
    <div class="reg-side">
      <a class="abtn wa" data-wa="${b.id}">💬 Greeting</a>
      <a class="abtn" data-sms="${b.id}">✉️ SMS</a>
      ${action}
      ${sideExtra}
      <button type="button" class="abtn" data-edit="${b.id}">✏️ Edit</button>
      <button type="button" class="abtn danger" data-del="${b.id}">🗑 Delete</button>
    </div></div>`;
}

function regRowEmpty(n, isBlocked) {
  const slot = chartTimeFor(adminLoc, n);
  const chip = isBlocked ? 'blocked' : 'empty';
  return `<div class="reg-row" data-row="empty-${n}">
    <div class="reg-chip ${chip}"><b>${n}</b><span>Token</span></div>
    <div class="reg-main">
      <p class="reg-time">${esc(slot || '—')}</p>
      ${isBlocked ? '<p class="reg-blocked">Band hai — ye number kisi ko nahi milega</p>' : '<p class="reg-empty">Khali — koi patient nahi</p>'}
      <div class="inline-form add-form hidden" data-add-form="empty-${n}"></div>
    </div>
    <div class="reg-side">
      ${isBlocked ? '' : `<button type="button" class="abtn accent" data-add="${n}">＋ Add</button>`}
      <button type="button" class="toggle ${isBlocked ? 'off' : ''}" role="switch" aria-checked="${!isBlocked}" data-block="${n}"><span class="track"><span class="knob"></span></span><span class="lbl2">${isBlocked ? 'Band' : 'Milega'}</span></button>
    </div></div>`;
}

function wireRegister(data, date) {
  const reg = $('#register');
  const rows = data.bookings.filter(b => b.clinic === adminLoc);
  const byId = id => rows.find(x => x.id === +id);
  reg.querySelectorAll('[data-status]').forEach(btn => btn.onclick = async () => {
    const next = btn.dataset.next;
    const r = await api('/api/admin/status', { id: +btn.dataset.status, status: next });
    if (r && r.booking) {
      // Aa Gaye button is the black one; Undo back to Pending is the plain one.
      if (next === 'pending' && btn.classList.contains('black')) adminNotify(t().notifArrived(r.booking.token_no, r.booking.patient_name, CLINIC[r.booking.clinic].name), 'red');
      else if (next === 'complete') adminNotify(t().notifComplete(r.booking.token_no, r.booking.patient_name, CLINIC[r.booking.clinic].name), 'green');
    }
    loadAdmin();
  });
  reg.querySelectorAll('[data-block]').forEach(btn => btn.onclick = async () => {
    await api('/api/admin/block', { clinic: adminLoc, date, token: +btn.dataset.block, blocked: !btn.classList.contains('off') }); loadAdmin();
  });
  reg.querySelectorAll('[data-wa]').forEach(btn => btn.onclick = () => { const b = byId(btn.dataset.wa); if (b) window.open(waLink(b.phone, greeting(b)), '_blank'); });
  reg.querySelectorAll('[data-sms]').forEach(a => { const b = byId(a.dataset.sms); if (b) a.href = smsLink(b.phone, greeting(b)); });
  reg.querySelectorAll('[data-nahi-wa]').forEach(btn => btn.onclick = () => { const b = byId(btn.dataset.nahiWa); if (b) window.open(waLink(b.phone, missedMsg(b)), '_blank'); });
  reg.querySelectorAll('[data-nahi-sms]').forEach(a => { const b = byId(a.dataset.nahiSms); if (b) a.href = smsLink(b.phone, missedMsg(b)); });
  reg.querySelectorAll('[data-shukriya-wa]').forEach(btn => btn.onclick = () => { const b = byId(btn.dataset.shukriyaWa); if (b) window.open(waLink(b.phone, thankYou(b)), '_blank'); });
  reg.querySelectorAll('[data-shukriya-sms]').forEach(a => { const b = byId(a.dataset.shukriyaSms); if (b) a.href = smsLink(b.phone, thankYou(b)); });
  reg.querySelectorAll('[data-del]').forEach(btn => btn.onclick = async () => {
    if (!btn.dataset.confirm) { btn.dataset.confirm = '1'; btn.textContent = 'Confirm?'; return; }
    await api('/api/admin/delete', { id: +btn.dataset.del }); loadAdmin();
  });
  reg.querySelectorAll('[data-time]').forEach(btn => btn.onclick = () => { const b = byId(btn.dataset.time); if (b) openTimeEditor(b, date); });
  reg.querySelectorAll('[data-edit]').forEach(btn => btn.onclick = () => { const b = byId(btn.dataset.edit); if (b) openEditForm(b); });
  reg.querySelectorAll('[data-add]').forEach(btn => btn.onclick = () => openAddForm(+btn.dataset.add, date));
}

function openTimeEditor(b, date) {
  const box = document.querySelector(`[data-time-editor="${b.id}"]`);
  if (!box) return;
  const slots = chartSlotsFor(b.clinic);
  const current = b.time_text || '';
  const inChart = slots.includes(current);
  const chart = chartTimeFor(b.clinic, b.token_no);
  box.innerHTML = `<p class="ef-title">Token ${b.token_no} ka time set karein</p>
    <p class="ef-note">Ye time patient ko bhi show hoga — website, token check aur WhatsApp message mein.</p>
    <div class="row" style="margin-top:8px"><div><label>Table time choose karein</label>
      <select data-te-select>${slots.map(s => `<option ${s === (inChart ? current : slots[0]) ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
    <div><label>Ya apna time likhein (ye choose wale par jeetega)</label>
      <input data-te-custom placeholder="e.g. 10:30 AM" value="${esc(inChart ? '' : current)}"></div></div>
    <p class="err hidden" data-te-err></p>
    <div class="row" style="margin-top:8px"><button type="button" class="btn small" data-te-save>Save Time</button>
    ${chart && current !== chart ? '<button type="button" class="btn small ghost" data-te-reset>Table Time Par Reset</button>' : ''}
    <button type="button" class="btn small ghost" data-te-cancel>Cancel</button></div>`;
  box.classList.remove('hidden');
  box.querySelector('[data-te-cancel]').onclick = () => box.classList.add('hidden');
  box.querySelector('[data-te-save]').onclick = async () => {
    const errEl = box.querySelector('[data-te-err]');
    const label = (box.querySelector('[data-te-custom]').value || '').trim() || box.querySelector('[data-te-select]').value;
    if (!label) { errEl.textContent = 'Time choose karein ya apna time likhein.'; errEl.classList.remove('hidden'); return; }
    await api('/api/admin/time', { clinic: b.clinic, date, token: b.token_no, time: label }); loadAdmin();
  };
  const resetBtn = box.querySelector('[data-te-reset]');
  if (resetBtn) resetBtn.onclick = async () => { await api('/api/admin/time', { clinic: b.clinic, date, token: b.token_no, reset: true }); loadAdmin(); };
}

// ---- Edit a booked patient (name / phone) ----
// Opens a small inline form in the row. Saving updates the booking in
// the database, so the patient's own token check shows the new details
// too. The token number and its time are not changed here (time has
// its own separate Time Change editor).
function openEditForm(b) {
  const box = document.querySelector(`[data-edit-editor="${b.id}"]`);
  if (!box) return;
  box.innerHTML = `<p class="ef-title">${esc(t().editTitle.replace('{n}', b.token_no))}</p>
    <div class="row" style="margin-top:8px"><div><label>${esc(t().patientName)}</label><input data-edit-name autocomplete="off" value="${esc(b.patient_name)}"></div>
    <div><label>${esc(t().phoneNumber)}</label><input data-edit-phone inputmode="tel" autocomplete="off" value="${esc(b.phone)}"></div></div>
    <p class="err hidden" data-edit-err></p>
    <div class="row" style="margin-top:8px"><button type="button" class="btn small" data-edit-save>${esc(t().saveEdit)}</button>
    <button type="button" class="btn small ghost" data-edit-cancel>${esc(t().cancelT)}</button></div>`;
  box.classList.remove('hidden');
  const errEl = box.querySelector('[data-edit-err]');
  box.querySelector('[data-edit-cancel]').onclick = () => box.classList.add('hidden');
  box.querySelector('[data-edit-save]').onclick = async () => {
    const name = box.querySelector('[data-edit-name]').value.trim();
    const phone = box.querySelector('[data-edit-phone]').value.trim();
    if (name.length < 2) { errEl.textContent = t().editErrName; errEl.classList.remove('hidden'); return; }
    if (!validPhone11(phone)) { errEl.textContent = t().errPhone11; errEl.classList.remove('hidden'); return; }
    const ruleErr = clientRuleError(name, phone, b.date, b.id);
    if (ruleErr) { errEl.textContent = ruleErr; errEl.classList.remove('hidden'); return; }
    const r = await api('/api/admin/edit', { id: b.id, name, phone });
    if (r.error) { errEl.textContent = serverErrText(r.error); errEl.classList.remove('hidden'); return; }
    loadAdmin();
  };
}

function openAddForm(n, date) {
  const box = document.querySelector(`[data-add-form="empty-${n}"]`);
  if (!box) return;
  const slot = chartTimeFor(adminLoc, n);
  box.innerHTML = `<p class="ef-title">Token ${n} — ${esc(slot || 'Walk-in')}</p>
    <div class="row" style="margin-top:8px"><div><label>Patient ka naam</label><input data-add-name autocomplete="off"></div>
    <div><label>Phone number</label><input data-add-phone inputmode="tel" autocomplete="off"></div></div>
    <p class="err hidden" data-add-err></p>
    <div class="row" style="margin-top:8px">
      <button type="button" class="abtn wa" data-add-wa>💬 WhatsApp Greeting</button>
      <a class="abtn" data-add-sms>✉️ SMS Greeting</a>
      <button type="button" class="btn small" data-add-save>Add Patient</button></div>`;
  box.classList.remove('hidden');
  const errEl = box.querySelector('[data-add-err]');
  const validPhone = () => validPhone11(box.querySelector('[data-add-phone]').value.trim());
  box.querySelector('[data-add-wa]').onclick = () => {
    if (!validPhone()) { errEl.textContent = t().errPhone11; errEl.classList.remove('hidden'); return; }
    const b = { clinic: adminLoc, date, token_no: n, time_text: slot };
    window.open(waLink(box.querySelector('[data-add-phone]').value.trim(), greeting(b)), '_blank');
  };
  box.querySelector('[data-add-sms]').onclick = e => {
    if (!validPhone()) { e.preventDefault(); errEl.textContent = t().errPhone11; errEl.classList.remove('hidden'); return; }
    const b = { clinic: adminLoc, date, token_no: n, time_text: slot };
    e.currentTarget.href = smsLink(box.querySelector('[data-add-phone]').value.trim(), greeting(b));
  };
  box.querySelector('[data-add-save]').onclick = async () => {
    const name = box.querySelector('[data-add-name]').value.trim();
    const phone = box.querySelector('[data-add-phone]').value.trim();
    if (name.length < 2) { errEl.textContent = 'Patient ka naam likhein.'; errEl.classList.remove('hidden'); return; }
    if (!validPhone()) { errEl.textContent = t().errPhone11; errEl.classList.remove('hidden'); return; }
    const ruleErr = clientRuleError(name, phone, date, null);
    if (ruleErr) { errEl.textContent = ruleErr; errEl.classList.remove('hidden'); return; }
    const r = await api('/api/admin/add', { name, phone, clinic: adminLoc, date, token: n });
    if (r.error) { errEl.textContent = serverErrText(r.error); errEl.classList.remove('hidden'); return; }
    if (r.tokenTaken) { errEl.textContent = 'Token ' + r.requestedToken + ' pehle se bhara tha — patient ko Token ' + r.booking.token_no + ' mila.'; errEl.classList.remove('hidden'); }
    loadAdmin();
  };
}

// ---- Settings (daily totals) ----
on('settingsForm', 'submit', async e => {
  e.preventDefault();
  const j = parseInt($('#totJ').value, 10), d = parseInt($('#totD').value, 10);
  const msg = $('#settingsMsg');
  if (!Number.isInteger(j) || !Number.isInteger(d) || j < 11 || d < 11 || j > 200 || d > 200) {
    msg.textContent = 'Har clinic ke daily token 11 se 200 ke darmiyan likhein.';
    msg.classList.remove('hidden'); return;
  }
  msg.textContent = 'Save ho raha hai…'; msg.classList.remove('hidden'); msg.style.color = '';
  const r = await api('/api/admin/settings', { total_jampur: j, total_dgkhan: d });
  msg.textContent = r.error ? r.error : '✓ Settings saved.';
  msg.style.color = r.error ? '' : 'var(--wa)';
  if (!r.error) loadAdmin();
});

// ---- Admin date boxes: a full valid date reloads the register ----
['#aDay', '#aMonth', '#aYear'].forEach(sel => { const el = $(sel); if (!el) return; el.addEventListener('input', () => {
  updateWeekdayHint('#a', '#adminWeekdayHint', { banner: true });
  const d = dateFromBoxes($('#aDay').value, $('#aMonth').value, $('#aYear').value);
  if (d) { $('#aDateErr').classList.add('hidden'); loadAdmin(); }
  else if ($('#aDay').value && $('#aMonth').value && $('#aYear').value) $('#aDateErr').classList.remove('hidden');
}); });

// ---- History: small button at the top; the clinic choice opens as a
// white sheet (never an inline line inside the panel). Picking a clinic
// opens only that clinic's dates, newest first, with that clinic's
// Total / Complete counts. "Change Clinic" reopens the same sheet.
let histClinic = 'jampur';
onClick('histBtn', () => {
  const sec = $('#histSec');
  if (!sec) return;
  if (!sec.classList.contains('hidden')) { sec.classList.add('hidden'); const b = $('#adminBody'); if (b) b.classList.remove('hidden'); return; }
  openSheet('histSheet');
});
onClick('histChange', () => openSheet('histSheet'));
onClick('histPickJ', () => pickHistClinic('jampur'));
onClick('histPickD', () => pickHistClinic('dgkhan'));
async function pickHistClinic(c) {
  histClinic = c;
  closeSheets();
  const sec = $('#histSec');
  $('#adminBody').classList.add('hidden');
  sec.classList.remove('hidden');
  $('#histTitle').textContent = '📜 History — ' + CLINIC[c].name;
  const list = $('#histList');
  list.innerHTML = '<p class="muted" style="padding:16px">History load ho rahi hai…</p>';
  const r = await api('/api/admin/history');
  if (r.error) { list.innerHTML = `<p class="err">${esc(r.error)}</p>`; return; }
  const days = (r.dates || []).filter(d => +d[c] > 0);
  if (!days.length) { list.innerHTML = `<p class="muted" style="text-align:center;padding:24px 0">${esc(t().histEmptyClinic)}</p>`; return; }
  const cur = adminDate();
  const attKey = c === 'jampur' ? 'jatt' : 'datt';
  list.innerHTML = days.map(d => `<button type="button" class="hist-row" data-hist="${d.date}">
    <div class="hist-main"><p class="hist-date">${esc(formatDateLong(d.date))}${d.date === cur ? '<span class="hist-tag">Register mein khula hai</span>' : ''}</p>
    <p class="hist-counts">Total ${d[c]} · Complete ${d[attKey] || 0}</p></div>
    <span class="hist-chev">›</span></button>`).join('');
  list.querySelectorAll('[data-hist]').forEach(b => b.onclick = () => {
    adminLoc = histClinic; // open that clinic's register for the picked date
    fillDateBoxes('#a', b.dataset.hist);
    sec.classList.add('hidden'); $('#adminBody').classList.remove('hidden'); loadAdmin();
  });
}
onClick('histClose', () => { const h = $('#histSec'), b = $('#adminBody'); if (h) h.classList.add('hidden'); if (b) b.classList.remove('hidden'); });

// ---- Editable Time Table (very end of the admin page) ----
function renderTimeTable() {
  const wrap = $('#timeTable');
  wrap.innerHTML = ['jampur', 'dgkhan'].map(c => {
    const rows = ttDrafts[c];
    return `<div class="card tt-card"><h3>${CLINIC[c].name}<span class="tt-hours">${CLINIC[c].hours}</span></h3>
      <div class="tt-grid tt-head"><span>Token se</span><span>Token tak</span><span>Time</span><span></span></div>
      ${rows.map((d, i) => `<div class="tt-grid"><input data-tt="${c}-${i}-from" inputmode="numeric" value="${esc(d.start)}"><input data-tt="${c}-${i}-to" inputmode="numeric" value="${esc(d.end)}"><input data-tt="${c}-${i}-time" value="${esc(d.label)}"><button type="button" class="abtn danger" data-tt-del="${c}-${i}" aria-label="Delete block">🗑</button></div>`).join('') || '<p class="muted">Koi block nahi — neeche se naya block add karein.</p>'}
      <p class="err hidden" data-tt-msg="${c}"></p>
      <button type="button" class="abtn" data-tt-add="${c}" style="margin-top:8px">➕ Add Block</button>
      <button type="button" class="btn" data-tt-save="${c}" style="margin-top:8px">Save Time Table</button></div>`;
  }).join('');
  wrap.querySelectorAll('[data-tt-add]').forEach(b => b.onclick = () => {
    const c = b.dataset.ttAdd, rows = ttDrafts[c], last = rows[rows.length - 1];
    const start = last && /^\d+$/.test(last.end) ? +last.end + 1 : 1;
    rows.push({ start: String(start), end: '', label: '' }); ttDirty[c] = true; renderTimeTable();
  });
  wrap.querySelectorAll('[data-tt-del]').forEach(b => b.onclick = () => {
    const [c, i] = b.dataset.ttDel.split('-');
    ttDrafts[c].splice(+i, 1); ttDirty[c] = true; renderTimeTable();
  });
  wrap.querySelectorAll('input[data-tt]').forEach(inp => inp.oninput = () => {
    const [c, i, f] = inp.dataset.tt.split('-');
    ttDrafts[c][+i][f === 'from' ? 'start' : f === 'to' ? 'end' : 'label'] = inp.value; ttDirty[c] = true;
  });
  wrap.querySelectorAll('[data-tt-save]').forEach(b => b.onclick = async () => {
    const c = b.dataset.ttSave;
    const msgEl = wrap.querySelector(`[data-tt-msg="${c}"]`);
    const fail = m => { msgEl.textContent = m; msgEl.classList.remove('hidden'); };
    const rows = ttDrafts[c];
    if (!rows.length) return fail('Kam az kam ek time block rakhein.');
    for (const d of rows) {
      const s = +d.start, e = +d.end;
      if (!Number.isInteger(s) || !Number.isInteger(e) || s < 1 || e < 1) return fail("Har block mein 'Token se' aur 'Token tak' sahi number likhein.");
      if (!String(d.label).trim()) return fail('Har block ka time likhein, e.g. 9:00 – 10:00 AM.');
    }
    msgEl.classList.add('hidden');
    const blocks = ['jampur', 'dgkhan'].flatMap(cc => ttDrafts[cc].map(d => ({ clinic: cc, from_token: +d.start, to_token: +d.end, time_text: d.label.trim() })));
    const r = await api('/api/admin/time-blocks', { blocks });
    if (r.error) return fail(r.error);
    ttDirty[c] = false;
    msgEl.textContent = '✓ Time Table saved.';
    msgEl.style.color = 'var(--wa)';
    msgEl.classList.remove('hidden');
    loadAdmin();
  });
}

// ---- WhatsApp Messages editor (below the Time Table) ----
// A closed list: Greeting / Token Share / Thank You / Not Arrived.
// Tap one -> choose Jampur or DG Khan -> only that clinic's editor
// opens below. Save/Reset affect only that one clinic + message.
// Edited texts are saved on the server and used everywhere at once.
// The section is rendered once per admin open — never by the 5s
// refresh — so an open editor is never wiped while the admin types.
let msgKind = null; // 'greet' | 'share' | 'thanks' | 'missed'
let msgClinic = null; // 'jampur' | 'dgkhan'
let msgSectionInit = false;
const MSG_KINDS = ['greet', 'share', 'thanks', 'missed'];
function msgKindLabel(kind) { const T = t(); return { greet: T.msgGreet, share: T.msgShare, thanks: T.msgThanks, missed: T.msgMissed }[kind]; }
function initMsgSection() { renderMsgList(); renderMsgClinicPick(); renderMsgEditor(); }
function renderMsgList() {
  const list = $('#msgList');
  if (!list) return;
  list.innerHTML = MSG_KINDS.map(k => `<button type="button" class="msg-item ${msgKind === k ? 'on' : ''}" data-msg-kind="${k}" aria-expanded="${msgKind === k}"><span>${esc(msgKindLabel(k))}</span><span class="chev">›</span></button>`).join('');
  list.querySelectorAll('[data-msg-kind]').forEach(b => b.onclick = () => {
    msgKind = b.dataset.msgKind; msgClinic = null;
    renderMsgList(); renderMsgClinicPick(); renderMsgEditor();
    const pick = $('#msgClinicPick'); if (pick) pick.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function renderMsgClinicPick() {
  const pick = $('#msgClinicPick');
  if (!pick) return;
  if (!msgKind) { pick.classList.add('hidden'); pick.innerHTML = ''; return; }
  const T = t();
  pick.classList.remove('hidden');
  pick.innerHTML = `<p class="msg-pick-q" id="msgPickQ">${esc(T.msgPickClinic)}</p>
    <div class="loc-tabs" style="margin-top:8px">${['jampur', 'dgkhan'].map(c => `<button type="button" class="loc-tab ${msgClinic === c ? 'on' : ''}" data-msg-clinic="${c}"><b>${CLINIC[c].name}</b><span>${CLINIC[c].hours}</span></button>`).join('')}</div>`;
  pick.querySelectorAll('[data-msg-clinic]').forEach(b => b.onclick = () => {
    msgClinic = b.dataset.msgClinic;
    renderMsgClinicPick(); renderMsgEditor();
    const ed = $('#msgEditor'); if (ed) ed.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
function renderMsgEditor() {
  const ed = $('#msgEditor');
  if (!ed) return;
  if (!msgKind || !msgClinic) { ed.classList.add('hidden'); ed.innerHTML = ''; return; }
  const T = t();
  ed.classList.remove('hidden');
  ed.innerHTML = `<p class="ef-title" id="msgEditorTitle">${esc(msgKindLabel(msgKind))} — ${CLINIC[msgClinic].name}</p>
    <textarea id="msgText" rows="10" dir="auto">${esc(msgText(msgClinic, msgKind))}</textarea>
    <p class="note" style="margin-top:8px">${esc(T.msgPlaceholders)}</p>
    <div class="msg-chips">${['{name}', '{token}', '{clinic}', '{time}', '{date}', '{phone}'].map(c => `<code>${c}</code>`).join(' ')}</div>
    <p class="err hidden" id="msgErr"></p>
    <p class="msg-note hidden" id="msgNote"></p>
    <div class="row" style="margin-top:8px">
      <button type="button" class="btn small" id="msgSave">${esc(T.msgSave)}</button>
      <button type="button" class="btn small ghost" id="msgReset">${esc(T.msgReset)}</button>
    </div>`;
  $('#msgSave').onclick = saveMsg;
  $('#msgReset').onclick = resetMsg;
}
async function saveMsg() {
  const ta = $('#msgText'), errEl = $('#msgErr'), noteEl = $('#msgNote');
  if (!ta || !msgKind || !msgClinic) return;
  const text = ta.value;
  if (errEl) errEl.classList.add('hidden');
  if (!text.trim()) { if (errEl) { errEl.textContent = t().msgEmpty; errEl.classList.remove('hidden'); } return; }
  const r = await api('/api/admin/messages', { clinic: msgClinic, type: msgKind, text });
  if (r.error) { if (errEl) { errEl.textContent = serverErrText(r.error); errEl.classList.remove('hidden'); } return; }
  if (!MSG) MSG = JSON.parse(JSON.stringify(MSG_DEFAULT));
  MSG[msgClinic][msgKind] = text;
  if (noteEl) { noteEl.textContent = t().msgSaved; noteEl.classList.remove('hidden'); }
  adminNotify(t().msgSaved, 'teal');
  loadAdmin();
}
async function resetMsg() {
  const errEl = $('#msgErr');
  if (!msgKind || !msgClinic) return;
  if (errEl) errEl.classList.add('hidden');
  const r = await api('/api/admin/messages', { clinic: msgClinic, type: msgKind, reset: true });
  if (r.error) { if (errEl) { errEl.textContent = serverErrText(r.error); errEl.classList.remove('hidden'); } return; }
  if (!MSG) MSG = JSON.parse(JSON.stringify(MSG_DEFAULT));
  MSG[msgClinic][msgKind] = MSG_DEFAULT[msgClinic][msgKind];
  renderMsgEditor();
  const noteEl = $('#msgNote');
  if (noteEl) { noteEl.textContent = t().msgResetDone; noteEl.classList.remove('hidden'); }
  adminNotify(t().msgResetDone, 'teal');
  loadAdmin();
}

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
onClick('gSend', () => { const i = $('#gInput'); if (!i) return; guiderAsk(i.value); i.value = ''; });
on('gInput', 'keydown', e => { if (e.key === 'Enter') { const b = $('#gSend'); if (b) b.click(); } });
onClick('gMic', () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert('Is browser mein voice input nahi hai — sawal likh kar poochein.'); return; }
  const rec = new SR(); rec.lang = lang === 'en' ? 'en-US' : 'ur-PK';
  const mic = $('#gMic'), inp = $('#gInput');
  if (mic) mic.classList.add('live');
  if (inp) inp.placeholder = t().aiListening;
  rec.onresult = e => guiderAsk(e.results[0][0].transcript);
  rec.onend = rec.onerror = () => { if (mic) mic.classList.remove('live'); if (inp) inp.placeholder = t().aiPlaceholder; };
  try { rec.start(); } catch (e) { if (mic) mic.classList.remove('live'); }
});
onClick('gClose', () => { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } speakingIdx = null; const p = $('#guiderPanel'); if (p) p.classList.remove('open'); });
// draggable Guider button
(function () {
  const btn = $('#guiderBtn'), panel = $('#guiderPanel');
  if (!btn || !panel) return; // missing element must never kill the script
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('guider-pos') || 'null'); } catch (e) { saved = null; }
  if (saved) { btn.style.right = 'auto'; btn.style.left = saved.x + 'px'; btn.style.top = saved.y + 'px'; btn.style.bottom = 'auto'; }
  let sx, sy, ox, oy, moved = false, suppress = false, suppressClick = false;
  btn.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; const r = btn.getBoundingClientRect(); ox = r.left; oy = r.top; moved = false; btn.setPointerCapture(e.pointerId); });
  btn.addEventListener('pointermove', e => {
    if (sx === undefined) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (moved) { btn.style.left = Math.max(0, Math.min(innerWidth - 24, ox + dx)) + 'px'; btn.style.top = Math.max(0, Math.min(innerHeight - 24, oy + dy)) + 'px'; btn.style.right = 'auto'; btn.style.bottom = 'auto'; }
  });
  btn.addEventListener('pointerup', () => {
    if (moved) { const r = btn.getBoundingClientRect(); localStorage.setItem('guider-pos', JSON.stringify({ x: r.left, y: r.top })); suppress = true; }
    else if (!suppress) panel.classList.toggle('open');
    else suppress = false;
    sx = undefined;
    // A real tap also fires a click right after pointerup — swallow it
    // so the panel is not toggled twice.
    suppressClick = true; setTimeout(() => { suppressClick = false; }, 0);
  });
  // Click fallback: keyboards, assistive tech and synthetic clicks do not
  // fire pointer events, so a plain click must also open the panel.
  btn.addEventListener('click', () => { if (!suppressClick) panel.classList.toggle('open'); });
})();

// ---- Init ----
// ALWAYS start on the patient site — even when a saved admin session
// exists. The admin view opens ONLY when the admin deliberately taps
// "Admin Panel" in the three-dot menu (which then asks for location).
// NEVER auto-open the admin view and NEVER ask for location on page
// load: patients must never see a location prompt.
fillDateBoxes('#d', todayStr()); fillDateBoxes('#a', todayStr());
// Language must never kill the page at load: if applyLang throws, the
// booking form and the admin menu still have to work.
try { applyLang(); } catch (e) { /* carry on in the default language */ }
loadNext();
// Message templates (server texts when available, else defaults) —
// the patient's WhatsApp confirm button uses the token-share template.
loadMessages();
// If this tab is running a stale cached build after a deploy, reload
// once so it picks up the new files (silent; only on the patient site).
checkBuildFresh();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && $('#siteView') && !$('#siteView').classList.contains('hidden')) checkBuildFresh();
});
// Patient site next-token card refreshes live every 5s while it is open,
// so a token taken at the clinic shows up here too.
setInterval(() => { if (!$('#siteView').classList.contains('hidden')) loadNext(); }, 5000);
