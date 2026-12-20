'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PR=['fajr','dhuhr','asr','maghrib','isha'],K='srm.v1',MAXN=24;
/* Happiness (Track, one answer per day): well | moderate | none.
   fromEmo turns an old Emotions answer (older data or backup files) into a level. Nothing writes Emotions any more. */
const HAP=['well','moderate','none'];
const fromEmo=a=>!Array.isArray(a)||!a.length?null:a.includes('happy')?(a.some(x=>x!=='happy')?'moderate':'well'):'none';
// TIME WINDOW: true = Track opens only 8:30 PM – 11:59 PM (release); false = open all day (testing build).
const ENFORCE_TIME_WINDOW=false;
// Quran 29:45 (portion supplied by the owner). Replace translations with your trusted source if needed.
const VERSE={ar:'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',
en:'Indeed, prayer prohibits immorality and wrongdoing.',
ml:'തീർച്ചയായും നമസ്കാരം നീചവൃത്തിയിൽ നിന്നും നിഷിദ്ധകർമ്മത്തിൽ നിന്നും തടയുന്നു.'};
/* Track: accountability card at the top (59:18; Malayalam and English meanings supplied by the owner) */
const HV={ref:'59:18',ar:'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ ۖ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ',
 ml:'സത്യവിശ്വാസികളേ, നിങ്ങള്‍ അല്ലാഹുവെ സൂക്ഷിക്കുക. ഓരോ വ്യക്തിയും താന്‍ നാളെക്ക് വേണ്ടി എന്തൊരു മുന്നൊരുക്കമാണ് ചെയ്തു വെച്ചിട്ടുള്ളതെന്ന് നോക്കിക്കൊള്ളട്ടെ. നിങ്ങള്‍ അല്ലാഹുവെ സൂക്ഷിക്കുക. തീര്‍ച്ചയായും അല്ലാഹു നിങ്ങള്‍ പ്രവര്‍ത്തിക്കുന്നതിനെ പറ്റി സൂക്ഷ്മജ്ഞാനമുള്ളവനാകുന്നു.',
 en:'O you who have believed, fear Allah. And let every soul look to what it has put forth for tomorrow - and fear Allah. Indeed, Allah is Acquainted with what you do.'};
const L={en:{dDelR:'Delete data',nDays:'{n} days',honT:'What have you put forth for tomorrow?',honF:'Every prayer is provision for tomorrow. So track honestly.',wrongT:'Wrongdoing',wrongD:'falling short in your responsibility to yourself, to others or to the natural world — doing what harms, and leaving undone what should be done.',insL:'Insight',remQ:'Through your prayers today, how much were you able to remember Allah?',remT:'It is this remembrance that truly keeps you from wrongdoing, above all the awareness that Allah fully knows you at every moment. When prayer builds this awareness, staying away from wrong becomes possible.',impPD:'{d} saved days',wlc:'Welcome',wlcSub:'Create your profile to start.',strk:'Streak',pdfRange:'Choose dates between {a} and {b}.',pdfAllRest:'All selected days were exempt days.',pdfLast:'Last 31 days',pdfPick:'Choose dates',pdfMax:'Up to 31 days',pdfMaxE:'You can choose up to 31 days.',rMap:'Day by day',rC:'Performed, no shortfall',rS:'Performed, with shortfall',rX:'Missed',rU:'Not recorded',rR:'Exempt',cRx:' (excluding {x} exempt prayers)',iRecX:'{x} days recorded',o_mod:'the effect was moderate on {x} days',o_poor:'weak on {x} days',o_na:'could not be assessed on {x} days because prayers were missed or the day was not recorded',h_a:'On {x} days your prayer was complete and you felt happy. This is real happiness.',h_b:'On {x} days your prayer was complete, yet happiness was low. Find contentment in the good you did.',h_c:'On {x} days you felt happy despite shortfalls in prayer. Improve your prayer to earn real happiness.',h_d:'On {x} days there were shortfalls in prayer and happiness was low too. Improve your prayer and real happiness will follow.',iNone:'No prayer was performed on these days, so motive, manner and life impact cannot be assessed.',rAsk2:'Is your exemption still continuing?',rCont:'Continuing',rCancel:'Undo',rFromT:'Exempt from {p} today.',rEndT:'Exemption ended. Prayers resume from {p} today.',rEndT0:'Exemption ended.',rToday:'Exempt day',iBaseA:'Based on {e} days',iRestX:'{x} exempt days',iUnX:'{x} days not recorded',iFirst:'Save today’s entry to start the analysis.',iAllRest:'All of the last {n} days were exempt days. The analysis continues after your exemption.',iSecA:'Prayer',iSecB:'Prayer in life',ia_cons:'Consistency',ia_mot:'Motive',ia_man:'Manner',c1_A:'Well done — you performed all {t} prayers{rx} across {n} days. Keep this steadiness in prayer and in your other duties in life.',c1_B:'{m} of {t} prayers{rx} were missed ({l}). Every prayer is an obligation that must be fulfilled.',m1_A:'Well done — all {p} prayers you performed were offered with the purpose of life in mind. Carry out your other duties in life with purpose too.',m1_B:'{w} of the {p} prayers you performed were not offered with the purpose of life in mind. A pure intention is essential to a complete prayer.',q1_A:'Well done — all {p} prayers you performed were on time and in the right way. Try to carry out your other duties in life with full attention too.',q1_B:'{w} of the {p} prayers you performed were not on time or not in the right way. Time and the right way both matter in prayer — give care to both.',o1_A:'Well done — on all {n} days your prayer strongly kept you away from immorality and wrongdoing.',o1_B:'Over {n} days, {l}. Prayer is meaningful only when it keeps you away from immorality and wrongdoing.',rgPr:'Prayer',rgPr2:'Performed',rgMo:'Motive',rgMo2:'Purpose of life',rgMa:'Manner',rgMa2:'Right way',noHap:'Not recorded',pHap:'Happiness',hapQ:'When you think about today, how happy do you feel?',hap_well:'Very happy',hap_moderate:'Somewhat happy',hap_none:'Not happy',hs_well:'Very',hs_moderate:'Somewhat',hs_none:'Not',
pdfT:'PDF summary',pdfHint:'In the print window, choose “Save as PDF”.',pdfFrom:'From',pdfTo:'To',pdfGo:'Create PDF',pdfErr:'The “From” date must not be after the “To” date.',pdfNone:'No days tracked yet.',rpTitle:'Prayer summary',rpName:'Name',rpPeriod:'Period',rpMade:'Created',
dm:'Data management',dDel:'Delete data',dDelS:'Remove all saved days of this profile',impPickT:'Choose a profile',impPickS:'This file has more than one profile. Whose saved days should be added to {n}?',okB:'OK',expT:'Export data',expS:'Save a backup file of this profile',expDone:'Backup file saved.',impT:'Import data',impS:'Add saved days from a backup file',impBadT:'Cannot import',impBad:'This file is not a Self Regulation Mastery backup.',impQT:'Import this backup?',impQ:'Saved days in the file: {d} ({a} – {b}). They will be added to {n}. Your current data stays. If a day is in both, the newer save is kept.',impB:'Import',impDone:'Imported. New days: {d} · Updated days: {u}',impSkip:'Damaged days skipped: {s}.',
insights:'Insights',s_insights:'Insight into your prayers.',
iNote:'This is only a reflection of your own entries.',
m_habit:'Out of habit',m_pressure:'Pressure from others',m_purpose:'Purpose of life',
guide:'How to use',gBack:'Back',gNext:'Next',gDone:'Got it',gStep:'Step {n} of {t}',g1h:'Profile',g1p:'First, create a profile. Each person needs a separate profile.',g2h:'Time',g2p:'You can track only from 8:30 PM to 11:59 PM. Record each day on the same day; it can’t be added later.',g3h:'Answers',g3p:'Answer honestly for each prayer: did you pray, why, and was it on time and in the right way.',g4h:'Impact & happiness',g4p:'Life impact is asked only when every prayer is done. Then choose today’s happiness.',g5h:'Save',g5p:'Once saved, the day is locked and can’t be changed.',g6h:'Exemption (women)',g6p:'Mark on Track when your exemption starts and ends. Exempt days are not counted.',g7h:'Results & backup',g7p:'See your growth in Progress and Insights, and download a PDF. Before changing phones, take a backup from Profile.',kicker:'Daily Prayer Tracker',tagline:'Record, evaluate and improve your daily prayers.',login:'Log in',loginSub:'Choose a profile to continue.',createProfile:'Create profile',pname:'Profile name',gender:'Gender',choose:'Select gender',male:'Male',female:'Female',create:'Create',
jamaN:'(For men: in congregation at the masjid)',jxL:'Missed congregation for a valid reason',jxI:'Without congregation for a valid reason: {x}.',eName:'Enter a name.',eGender:'Select a gender.',eDup:'A profile with this name already exists.',
track:'Track',progress:'Progress',profile:'Profile',s_track:'Record today’s prayers.',s_progress:'Analyze your consistency and growth.',s_profile:'Manage your profile.',
locked:'Tracking: 8:30 PM – 11:59 PM only.',
p_fajr:'Fajr',p_dhuhr:'Dhuhr',p_asr:'Asr',p_maghrib:'Maghrib',p_isha:'Isha',didPray:'Did you pray?',sLocked:'Locked',sPick:'Select one',hAns:'Answer every question to save.',grpAcc:'Account',doneT:'Today is done',doneS:'See you tomorrow.',doneAt:'Saved at {t}',thisWk:'Last 7 days',prevWk:'Previous 7 days',nextWk:'Next 7 days',pToday:'Today',pDaily:'Daily prayers',streakL:'Streak',daysL:'Days recorded',restL:'Exempt days',goTrack:'Go to Track',restShort:'Exempt',sNo:'Not prayed',sDone:'Completed',sLeft:'{n} more to answer',yes:'Yes',no:'No',notQ:'No',k_motive:'Motive',k_manner:'Manner',motive:'Why did you pray?',manner:'On time and in the right way',
impact:'Life impact',impactQ:'Through your prayers today, how far were you able to stay away from wrongdoing?',better:'Strong',average:'Moderate',poor:'Weak',
unlock:'Unlocks when you answer Yes for every prayer.',
save:'Save today',saveT:'Save today?',saveM:'Once saved, it is locked and cannot be changed.',cancel:'Cancel',savedToast:'Saved',
none:'Nothing recorded for today yet.',exCard:'Marked as an exempt day',
cons:'Consistency',nr:'Not recorded',pending:'Pending',
noImp:'Not assessed',
joined:'Joined',lang:'Language',theme:'Theme',tLight:'Light',tDark:'Dark',switchP:'Switch profile',editN:'Edit name',del:'Delete profile',
editQ:'Are you sure you want to change your profile name?',saveName:'Save name',
clrQ:'Are you sure you want to delete all saved days of this profile? This cannot be undone.',clrB:'Delete all data',
delQ:'Are you sure you want to permanently delete this profile and all its data? This cannot be undone.',delB:'Delete permanently',
done:'Done',storeErr:'Could not save. Storage may be full.'},
ml:{dDelR:'ഡിലീറ്റ് ചെയ്യുക',nDays:'{n} ദിവസം',honT:'നിങ്ങൾ നാളേക്കു വേണ്ടി എന്താണ് കരുതിവെച്ചത്?',honF:'ഓരോ നമസ്കാരവും നാളേക്കുള്ള കരുതലാണ്. അതുകൊണ്ട്, സത്യസന്ധമായി ട്രാക്ക് ചെയ്യുക.',wrongT:'തിന്മ',wrongD:'സ്വന്തത്തോടോ മറ്റുള്ളവരോടോ പ്രകൃതിയോടോ ഉള്ള ഉത്തരവാദിത്തത്തിൽ വീഴ്ച വരുത്തൽ; ദോഷമുള്ളത് ചെയ്യലും, ചെയ്യേണ്ടത് ചെയ്യാതിരിക്കലും.',insL:'ഉൾക്കാഴ്ച',remQ:'ഇന്ന് നിങ്ങൾക്ക് നമസ്കാരത്തിലൂടെ എത്രത്തോളം അല്ലാഹുവിനെ ഓർക്കാൻ സാധിച്ചു?',remT:'യഥാർത്ഥത്തിൽ തെറ്റിൽ നിന്ന് നിങ്ങളെ തടഞ്ഞുനിർത്തുന്നത് ഈ ഓർമ്മയാണ്; പ്രത്യേകിച്ച്, അല്ലാഹു നിങ്ങളെ എപ്പോഴും പൂർണ്ണമായി അറിയുന്നവനാണ് എന്ന ബോധം. നമസ്കാരത്തിലൂടെ ഈ ബോധം വളർത്തിയെടുക്കുമ്പോഴാണ് തെറ്റിൽ നിന്ന് മാറിനിൽക്കാൻ കഴിയുന്നത്.',impPD:'സേവ് ചെയ്ത ദിവസം: {d}',wlc:'സ്വാഗതം',wlcSub:'തുടങ്ങാൻ നിങ്ങളുടെ പ്രൊഫൈൽ സൃഷ്ടിക്കുക.',strk:'തുടർച്ച',pdfRange:'{a} മുതൽ {b} വരെയുള്ള തീയതികൾ തിരഞ്ഞെടുക്കുക.',pdfAllRest:'തിരഞ്ഞെടുത്ത ദിവസങ്ങളെല്ലാം ഒഴിവ് ദിവസങ്ങളാണ്.',pdfLast:'അവസാന 31 ദിവസം',pdfPick:'തീയതി നൽകുക',pdfMax:'പരമാവധി 31 ദിവസം',pdfMaxE:'പരമാവധി 31 ദിവസം തിരഞ്ഞെടുക്കാം.',rMap:'ദിവസം തിരിച്ച്',rC:'കുറവില്ലാതെ നിർവഹിച്ചു',rS:'കുറവോടെ നിർവഹിച്ചു',rX:'വിട്ടുപോയി',rU:'രേഖപ്പെടുത്തിയില്ല',rR:'ഒഴിവ്',cRx:' ({x} നമസ്കാരം ഒഴിവ്)',iRecX:'{x} ദിവസം രേഖപ്പെടുത്തി',o_mod:'{x} ദിവസം സ്വാധീനം മിതം',o_poor:'{x} ദിവസം ദുർബലം',o_na:'{x} ദിവസം നമസ്കാരം വിട്ടുപോയതിനാലോ രേഖപ്പെടുത്താത്തതിനാലോ സ്വാധീനം വിലയിരുത്താൻ കഴിയില്ല',h_a:'{x} ദിവസം നമസ്കാരം പൂർണ്ണമായിരുന്നു, നല്ല സന്തോഷവും തോന്നി. ഇതാണ് യഥാർത്ഥ സന്തോഷം.',h_b:'{x} ദിവസം നമസ്കാരം പൂർണ്ണമായിട്ടും സന്തോഷം കുറവായിരുന്നു. നിങ്ങൾ ചെയ്ത നന്മയിൽ സംതൃപ്തി കണ്ടെത്തുക.',h_c:'{x} ദിവസം നമസ്കാരത്തിൽ കുറവുണ്ടായിട്ടും നല്ല സന്തോഷം തോന്നി. യഥാർത്ഥ സന്തോഷത്തിന് അർഹത നേടാൻ നമസ്കാരം മെച്ചപ്പെടുത്തുക.',h_d:'{x} ദിവസം നമസ്കാരത്തിൽ കുറവുണ്ടായി, സന്തോഷവും കുറവായിരുന്നു. നമസ്കാരം മെച്ചപ്പെടുത്തിയാൽ യഥാർത്ഥ സന്തോഷം ലഭിക്കും.',iNone:'ഈ ദിവസങ്ങളിൽ ഒരു നമസ്കാരവും നിർവഹിക്കാത്തതിനാൽ പ്രേരണ, രീതി, സ്വാധീനം എന്നിവ വിലയിരുത്താൻ കഴിയില്ല.',rAsk2:'ഒഴിവ് ഇപ്പോഴും തുടരുന്നുണ്ടോ?',rCont:'തുടരുന്നു',rCancel:'പഴയപടിയാക്കുക',rFromT:'ഇന്ന് {p} മുതൽ ഒഴിവ്.',rEndT:'ഒഴിവ് തീർന്നു. ഇന്ന് {p} മുതൽ നമസ്കാരം തുടരും.',rEndT0:'ഒഴിവ് തീർന്നു.',rToday:'ഒഴിവ് ദിവസം',iBaseA:'{e} ദിവസം അടിസ്ഥാനമാക്കി',iRestX:'{x} ഒഴിവ് ദിവസം',iUnX:'{x} ദിവസം രേഖപ്പെടുത്തിയില്ല',iFirst:'ഇന്നത്തെ ദിവസം സേവ് ചെയ്താൽ വിശകലനം തുടങ്ങും.',iAllRest:'കഴിഞ്ഞ {n} ദിവസവും ഒഴിവ് ദിവസങ്ങളായിരുന്നു. ഒഴിവ് കഴിഞ്ഞ് വിശകലനം തുടരും.',iSecA:'നമസ്കാരം',iSecB:'നമസ്കാരം ജീവിതത്തിൽ',ia_cons:'സ്ഥിരത',ia_mot:'പ്രേരണ',ia_man:'രീതി',c1_A:'അഭിനന്ദനങ്ങൾ! {n} ദിവസത്തെ {t} നമസ്കാരവും{rx} നിങ്ങൾ നിർവഹിച്ചു. ഈ സ്ഥിരത നമസ്കാരത്തിലും ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളിലും നിലനിർത്തുക.',c1_B:'{t} നമസ്കാരത്തിൽ{rx} {m} നമസ്കാരം വിട്ടുപോയി ({l}). ഓരോ നമസ്കാരവും നിർബന്ധമായും നിർവഹിക്കേണ്ട ഉത്തരവാദിത്തമാണ്.',m1_A:'അഭിനന്ദനങ്ങൾ! നിർവഹിച്ച {p} നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നു. ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും ലക്ഷ്യബോധത്തോടെ നിർവഹിക്കുക.',m1_B:'നിർവഹിച്ച {p} നമസ്കാരത്തിൽ {w} എണ്ണം ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നില്ല. ഉദ്ദേശ്യശുദ്ധി നമസ്കാരത്തിന്റെ പൂർണ്ണതയ്ക്ക് അനിവാര്യമാണ്.',q1_A:'അഭിനന്ദനങ്ങൾ! നിർവഹിച്ച {p} നമസ്കാരവും കൃത്യസമയത്തും ശരിയായ രീതിയിലും ആയിരുന്നു. ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും പൂർണ്ണ ശ്രദ്ധയോടെ നിർവഹിക്കാൻ ശ്രമിക്കുക.',q1_B:'നിർവഹിച്ച {p} നമസ്കാരത്തിൽ {w} എണ്ണം കൃത്യസമയത്തും ശരിയായ രീതിയിലും ആയിരുന്നില്ല. കൃത്യസമയവും ശരിയായ രീതിയും നമസ്കാരത്തിൽ പ്രധാനമാണ്, രണ്ടിനും ശ്രദ്ധ നൽകുക.',o1_A:'അഭിനന്ദനങ്ങൾ! {n} ദിവസവും നമസ്കാരം നിങ്ങളെ നീചവൃത്തിയിൽ നിന്നും നിഷിദ്ധകർമ്മത്തിൽ നിന്നും ശക്തമായി തടഞ്ഞു.',o1_B:'{n} ദിവസത്തിൽ, {l}. നീചവൃത്തിയിൽ നിന്നും നിഷിദ്ധകർമ്മത്തിൽ നിന്നും തടയുമ്പോൾ മാത്രമാണ് നമസ്കാരം അർത്ഥവത്താകുന്നത്.',rgPr:'നമസ്കാരം',rgPr2:'നിർവഹിച്ചത്',rgMo:'പ്രേരണ',rgMo2:'ജീവിതലക്ഷ്യം',rgMa:'രീതി',rgMa2:'ശരിയാംവിധം',noHap:'രേഖപ്പെടുത്തിയില്ല',pHap:'സന്തോഷം',hapQ:'ഇന്നത്തെ ദിവസത്തെക്കുറിച്ച് ചിന്തിക്കുമ്പോൾ നിങ്ങൾക്ക് എത്രമാത്രം സന്തോഷം തോന്നുന്നു?',hap_well:'നല്ല സന്തോഷം',hap_moderate:'കുറച്ച് സന്തോഷം',hap_none:'സന്തോഷമില്ല',hs_well:'നല്ലത്',hs_moderate:'കുറച്ച്',hs_none:'ഇല്ല',
pdfT:'PDF സംഗ്രഹം',pdfHint:'പ്രിന്റ് വിൻഡോയിൽ “Save as PDF” തിരഞ്ഞെടുക്കുക.',pdfFrom:'മുതൽ',pdfTo:'വരെ',pdfGo:'PDF ഉണ്ടാക്കുക',pdfErr:'“മുതൽ” തീയതി “വരെ” തീയതിക്ക് ശേഷമാകരുത്.',pdfNone:'ഇതുവരെ രേഖപ്പെടുത്തിയ ദിവസങ്ങളില്ല.',rpTitle:'നമസ്കാര സംഗ്രഹം',rpName:'പേര്',rpPeriod:'കാലയളവ്',rpMade:'തയ്യാറാക്കിയത്',
dm:'ഡാറ്റ മാനേജ്മെന്റ്',dDel:'ഡാറ്റ ഡിലീറ്റ് ചെയ്യുക',dDelS:'ഈ പ്രൊഫൈലിൽ സേവ് ചെയ്ത എല്ലാ ദിവസങ്ങളും നീക്കുക',impPickT:'ഒരു പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക',impPickS:'ഈ ഫയലിൽ ഒന്നിലധികം പ്രൊഫൈലുണ്ട്. ആരുടെ സേവ് ചെയ്ത ദിവസങ്ങളാണ് {n} എന്ന പ്രൊഫൈലിലേക്ക് ചേർക്കേണ്ടത്?',okB:'ശരി',expT:'എക്സ്പോർട്ട് ചെയ്യുക',expS:'ഈ പ്രൊഫൈലിന്റെ ബാക്കപ്പ് ഫയൽ സേവ് ചെയ്യുക',expDone:'ബാക്കപ്പ് ഫയൽ സേവ് ചെയ്തു.',impT:'ഇമ്പോർട്ട് ചെയ്യുക',impS:'ബാക്കപ്പ് ഫയലിൽ നിന്ന് സേവ് ചെയ്ത ദിവസങ്ങൾ ചേർക്കുക',impBadT:'ഇമ്പോർട്ട് ചെയ്യാൻ കഴിയില്ല',impBad:'ഇത് Self Regulation Mastery-യുടെ ബാക്കപ്പ് ഫയൽ അല്ല.',impQT:'ഈ ബാക്കപ്പ് ഇമ്പോർട്ട് ചെയ്യണോ?',impQ:'ഫയലിൽ സേവ് ചെയ്ത ദിവസം: {d} ({a} – {b}). ഇവ {n} എന്ന പ്രൊഫൈലിലേക്ക് ചേർക്കും. ഇപ്പോഴത്തെ ഡാറ്റ നിലനിൽക്കും. ഒരേ ദിവസം രണ്ടിലും ഉണ്ടെങ്കിൽ പുതിയതായി സേവ് ചെയ്തത് നിലനിർത്തും.',impB:'ഇമ്പോർട്ട് ചെയ്യുക',impDone:'ഇമ്പോർട്ട് ചെയ്തു. പുതിയ ദിവസം: {d} · പുതുക്കിയ ദിവസം: {u}',impSkip:'കേടായതിനാൽ ഒഴിവാക്കിയ ദിവസം: {s}.',
insights:'ഉൾക്കാഴ്ച',s_insights:'നിങ്ങളുടെ നമസ്കാരത്തെക്കുറിച്ചുള്ള ഉൾക്കാഴ്ച.',
iNote:'ഇത് നിങ്ങളുടെ സ്വന്തം രേഖകളിൽ നിന്നുള്ള പ്രതിഫലനം മാത്രമാണ്.',
m_habit:'കേവല ശീലം',m_pressure:'മറ്റുള്ളവരുടെ സമ്മർദ്ദം',m_purpose:'ജീവിതലക്ഷ്യം',
guide:'ഉപയോഗക്രമം',gBack:'മുമ്പത്തേത്',gNext:'അടുത്തത്',gDone:'മനസ്സിലായി',gStep:'{t}-ൽ {n}-ാം സ്റ്റെപ്പ്',g1h:'പ്രൊഫൈൽ',g1p:'ആദ്യം പ്രൊഫൈൽ സൃഷ്ടിക്കുക. ഓരോ വ്യക്തിക്കും വേറെ പ്രൊഫൈൽ.',g2h:'സമയം',g2p:'രാത്രി 8:30 മുതൽ 11:59 വരെ മാത്രം ട്രാക്ക് ചെയ്യാം. അന്നത്തേത് അന്നുതന്നെ ചെയ്യുക, പിന്നീട് ചേർക്കാനാവില്ല.',g3h:'ഉത്തരങ്ങൾ',g3p:'ഓരോ നമസ്കാരത്തിനും സത്യസന്ധമായി ഉത്തരം നൽകുക: നമസ്കരിച്ചോ, എന്തിനുവേണ്ടി, ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നോ.',g4h:'സ്വാധീനവും സന്തോഷവും',g4p:'എല്ലാ നമസ്കാരവും നിർവഹിച്ചാൽ മാത്രം ജീവിതത്തിലെ സ്വാധീനം ചോദിക്കും. അതിന് ശേഷം ഇന്നത്തെ സന്തോഷം തിരഞ്ഞെടുക്കുക.',g5h:'സേവ്',g5p:'സേവ് ചെയ്താൽ ലോക്ക് ആകും, പിന്നെ മാറ്റാനാവില്ല.',g6h:'ഒഴിവ് (സ്ത്രീകൾക്ക്)',g6p:'ഒഴിവ് തുടങ്ങുമ്പോഴും തീരുമ്പോഴും ട്രാക്കിൽ രേഖപ്പെടുത്തുക. ഒഴിവ് ദിവസങ്ങൾ കണക്കിൽ വരില്ല.',g7h:'ഫലവും ബാക്കപ്പും',g7p:'പുരോഗതിയിലും ഉൾക്കാഴ്ചയിലും നിങ്ങളുടെ വളർച്ച കാണാം, PDF എടുക്കാം. ഫോൺ മാറുന്നതിന് മുമ്പ് പ്രൊഫൈലിൽ നിന്ന് ബാക്കപ്പ് എടുക്കുക.',kicker:'ദൈനംദിന നമസ്കാര ട്രാക്കർ',tagline:'നിങ്ങളുടെ ദൈനംദിന നമസ്കാരങ്ങൾ രേഖപ്പെടുത്തുക, വിലയിരുത്തുക, മെച്ചപ്പെടുത്തുക.',login:'ലോഗിൻ',loginSub:'തുടരാൻ ഒരു പ്രൊഫൈൽ തിരഞ്ഞെടുക്കുക.',createProfile:'പ്രൊഫൈൽ സൃഷ്ടിക്കുക',pname:'പ്രൊഫൈൽ പേര്',gender:'ലിംഗം',choose:'ലിംഗം തിരഞ്ഞെടുക്കുക',male:'പുരുഷൻ',female:'സ്ത്രീ',create:'സൃഷ്ടിക്കുക',
jamaN:'(പുരുഷന്മാർക്ക്: പള്ളിയിൽ ജമാഅത്തോടെ)',jxL:'ന്യായമായ കാരണത്താൽ ജമാഅത്ത് പറ്റിയില്ല',jxI:'ന്യായമായ കാരണത്താൽ ജമാഅത്ത് ഇല്ലാതെ: {x} നമസ്കാരം.',eName:'പേര് നൽകുക.',eGender:'ലിംഗം തിരഞ്ഞെടുക്കുക.',eDup:'ഈ പേരിൽ ഒരു പ്രൊഫൈൽ നിലവിലുണ്ട്.',
track:'ട്രാക്ക്',progress:'പുരോഗതി',profile:'പ്രൊഫൈൽ',s_track:'ഇന്നത്തെ നമസ്കാരങ്ങൾ രേഖപ്പെടുത്തുക.',s_progress:'നിങ്ങളുടെ സ്ഥിരതയും വളർച്ചയും വിശകലനം ചെയ്യുക.',s_profile:'നിങ്ങളുടെ പ്രൊഫൈൽ കൈകാര്യം ചെയ്യുക.',
locked:'ട്രാക്കിങ് രാത്രി 8:30 മുതൽ 11:59 വരെ മാത്രം.',
p_fajr:'സുബ്ഹ്',p_dhuhr:'ളുഹ്ർ',p_asr:'അസ്ർ',p_maghrib:'മഗ്രിബ്',p_isha:'ഇശാ',didPray:'നമസ്കരിച്ചോ?',sLocked:'ലോക്ക് ചെയ്തിരിക്കുന്നു',sPick:'ഒന്ന് തിരഞ്ഞെടുക്കുക',hAns:'സേവ് ചെയ്യാൻ എല്ലാ ചോദ്യത്തിനും ഉത്തരം നൽകുക.',grpAcc:'അക്കൗണ്ട്',doneT:'ഇന്നത്തേത് പൂർത്തിയായി',doneS:'നാളെ വീണ്ടും കാണാം.',doneAt:'സേവ് ചെയ്തത്: {t}',thisWk:'കഴിഞ്ഞ 7 ദിവസം',prevWk:'മുമ്പത്തെ 7 ദിവസം',nextWk:'അടുത്ത 7 ദിവസം',pToday:'ഇന്ന്',pDaily:'ദൈനംദിന നമസ്കാരം',streakL:'തുടർച്ച',daysL:'രേഖപ്പെടുത്തിയ ദിവസങ്ങൾ',restL:'ഒഴിവ് ദിവസങ്ങൾ',goTrack:'ട്രാക്കിലേക്ക് പോകുക',restShort:'ഒഴിവ്',sNo:'നമസ്കരിച്ചില്ല',sDone:'പൂർത്തിയായി',sLeft:'{n} ഉത്തരം ബാക്കി',yes:'അതെ',no:'ഇല്ല',notQ:'അല്ല',k_motive:'പ്രേരണ',k_manner:'രീതി',motive:'എന്തിനുവേണ്ടി നമസ്കരിച്ചു?',manner:'ശരിയായ സമയത്തും രീതിയിലും',
impact:'ജീവിതത്തിലെ സ്വാധീനം',impactQ:'ഇന്ന് നിങ്ങൾക്ക് നമസ്കാരത്തിലൂടെ എത്രത്തോളം തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കാൻ സാധിച്ചു?',better:'ശക്തം',average:'മിതം',poor:'ദുർബലം',
unlock:'എല്ലാ നമസ്കാരവും “അതെ” ആകുമ്പോൾ തുറക്കും.',
save:'ഇന്നത്തേത് സേവ് ചെയ്യുക',saveT:'ഇന്നത്തേത് സേവ് ചെയ്യണോ?',saveM:'സേവ് ചെയ്താൽ ലോക്ക് ആകും; പിന്നീട് മാറ്റാൻ കഴിയില്ല.',cancel:'വേണ്ട',savedToast:'സേവ് ചെയ്തു',
none:'ഇന്ന് ഇതുവരെ ഒന്നും രേഖപ്പെടുത്തിയിട്ടില്ല.',exCard:'ഒഴിവ് ദിവസമായി രേഖപ്പെടുത്തി',
cons:'സ്ഥിരത',nr:'രേഖപ്പെടുത്തിയില്ല',pending:'ബാക്കിയുണ്ട്',
noImp:'വിലയിരുത്താനായില്ല',
joined:'ചേർന്നത്',lang:'ഭാഷ',theme:'തീം',tLight:'ലൈറ്റ്',tDark:'ഡാർക്ക്',switchP:'പ്രൊഫൈൽ മാറ്റുക',editN:'പേര് മാറ്റുക',del:'പ്രൊഫൈൽ ഡിലീറ്റ് ചെയ്യുക',
editQ:'പ്രൊഫൈൽ പേര് മാറ്റണമെന്ന് ഉറപ്പാണോ?',saveName:'പേര് സേവ് ചെയ്യുക',
clrQ:'ഈ പ്രൊഫൈലിൽ സേവ് ചെയ്ത എല്ലാ ദിവസങ്ങളും ഡിലീറ്റ് ചെയ്യണമെന്ന് ഉറപ്പാണോ? ഇത് തിരികെ ലഭിക്കില്ല.',clrB:'എല്ലാ ഡാറ്റയും ഡിലീറ്റ് ചെയ്യുക',
delQ:'ഈ പ്രൊഫൈലും അതിലെ എല്ലാ ഡാറ്റയും ശാശ്വതമായി ഡിലീറ്റ് ചെയ്യണമെന്ന് ഉറപ്പാണോ? ഇത് തിരികെ ലഭിക്കില്ല.',delB:'ശാശ്വതമായി ഡിലീറ്റ് ചെയ്യുക',
done:'ശരി',storeErr:'സേവ് ചെയ്യാനായില്ല. സ്റ്റോറേജ് നിറഞ്ഞിരിക്കാം.'}};
const IC={track:'<path d="M20 6 9 17l-5-5"/><circle cx="12" cy="12" r="10"/>',progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',profile:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',insights:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',sw:'<path d="M17 3l4 4-4 4M21 7H9M7 21l-4-4 4-4M3 17h12"/>',ed:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',tr:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',ul:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',doc:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'};
Object.assign(IC,{good:'<path d="M12 20s-7-4.3-9-8.7A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 9 5.1C19 15.7 12 20 12 20z"/>'});
/* ---------- v5.1.0 texts (owner-agreed Malayalam; English drafts) ---------- */
Object.assign(L.en,{ch_sleep:'Sleep',ch_mobile:'Mobile',ch_hygiene:'Hygiene',ch_food:'Food',ch_exercise:'Exercise',ch_study:'Learning',ch_money:'Finance',ch_speech:'Speech',ch_service:'Service',ch_env:'Environment',
chd_sleep:'Sleeping early after Isha and waking before Fajr.',chd_mobile:'Instead of aimless use for entertainment, controlled use for good things only.',chd_hygiene:'Brushing teeth morning and night, bathing daily, wearing clean clothes and keeping the home clean.',chd_food:'Instead of food chosen only for taste that harms the body or is too much, nourishing food on time and in moderation.',chd_exercise:'Exercising daily to keep the body healthy.',chd_study:'Reading and other learning every day for intellectual growth, especially studying the Quran.',chd_money:'Earning in halal ways; avoiding needless spending and waste, spending only on need and ensuring savings.',chd_speech:'Instead of lying, blaming and speaking in anger, speaking truthfully, gently and with good words.',chd_service:'Seeing and meeting the needs of others; parents first, then other family members and others.',chd_env:'Handling waste properly instead of throwing it carelessly; avoiding any act that harms plants and other living things.',
chgG_self:'Self',chgG_rel:'Relationships',chgG_env:'Environment',chgT:'Positive change',chgEvQ:'Were you able to keep these today?',chgY:'Kept',chgN:'Lapsed',chgPick:'Choose',chgPickS:'What you choose is checked here from tomorrow.',chgGuideT:'Change, step by step',chgGuide:'Life does not change all at once, but step by step. Start with the first step; once it is steady, add the next.',chgGuideH:'The deeds most loved by Allah are the most constant, even if small. (Bukhari, Muslim)',chgNextB:'Next step',chgTmr:'From tomorrow',chgOffT:'Remove this?',chgOffM:'If you remove {x}, the steadiness built so far stops here. Are you sure?',chgOffB:'Remove',chgSelH:'Positive change: chosen',chgNone:'Nothing chosen yet. You can choose in Track.',chg7:'{n} of 7',chgKeep:'Alhamdulillah, 7 days in a row. Keep it up without stopping.',chgLgY:'Kept',chgLgN:'Lapsed',svT:'Today’s tracking is complete',svS:'Save to record today.',
iPrOk:'Congratulations! Yesterday all {n} prayers were for the purpose of life, on time and in the right way.',iPrMot:'In the same way, fulfil life’s other responsibilities with life’s purpose, in the right way.',iPrDone:'Yesterday all {n} prayers were performed.',iPrFix:'Try to correct these.',iMissImp:'Prayer is an obligation at fixed times. Take special care today that no prayer is missed.',iEvH:'Assessment',
iE1:'Yesterday, staying away from wrongdoing, fulfilling responsibilities and remembering the Creator all went in the same direction. This is intentional living. Alhamdulillah.',
iE2:'You recorded that you stayed away from wrongdoing as far as possible, yet there was a lapse in positive change ({l}). A lapse in responsibility is also wrongdoing. So this is not an honest assessment.',
iE3:'You recorded that you stayed away from wrongdoing as far as possible and remembered the Creator well, yet there was a lapse in positive change ({l}). So this is not an honest assessment.',
iE4:'You could not fully stay away from wrongdoing{x}. Even so, you recorded that you remembered the Creator well. So this is not an honest assessment.',
iE5:'You honestly recorded that you could not fully stay away from wrongdoing{x}. Recognising this is where change begins. Keep the Creator in mind and make your life purpose-driven; that is the remedy for this shortfall.',
iE6:'You stayed away from wrongdoing and fulfilled your responsibilities. But you recorded that your remembrance of the Creator was low. Then with what motive did you do all this — mere habit, for others, or with life’s purpose before you? It is when they are done with life’s purpose that they have value with Allah.',
iEvX:', and there was a lapse in positive change ({l})',cgA:'Well done — in all {n} checks, the chosen positive changes were kept.',cgB:'In {n} checks, {x} lapsed. Every lapse in responsibility is also wrongdoing.',iGoodP:'Yesterday you ',iGoodPrAll:'performed all {n} prayers properly',iGoodPrN:'performed {n} prayers properly',iGoodPr1:'performed 1 prayer properly',iGoodWr:'stayed away from wrongdoing as far as possible',iGoodGd:'kept steady in good as far as possible',iGoodDh:'were able to live remembering your Creator well',iGoodLike:'likewise ',iGoodMost:'most importantly, ',iGoodAnd:'and ',sealOk:'Everything today was in very good form, alhamdulillah.',sealFix:'May Allah bless you to put right, from tomorrow, what needs correcting today.',iGoodH:'What went well',iFixH:'To correct',iDecH:'These were the decisions you made yesterday:',iPrAll:'Yesterday you were able to perform all {n} prayers properly.',iPrN:'Yesterday you were able to perform {n} prayers properly.',iPr1:'Yesterday you were able to perform 1 prayer properly.',iWr:'You were able to stay away from wrongdoing as far as possible.',iGd:'You were able to keep steady in good as far as possible.',iDh:'You were able to remember your Creator well.',iHon:'Make sure all of this was honest.',iPurL:'An important thing:',iPur:'Just as all {n} prayers were performed for the purpose of life, think whether the other responsibilities in your life are purpose-driven too.',iMissAll:'Yesterday all {n} prayers were missed.',iMiss:'Yesterday {l} was missed.',iMissP:'Yesterday {l} were missed.',iMot:'{l} was not for the purpose of life.',iMotP:'{l} were not for the purpose of life.',iMan:'{l} was not on time and in the right way.',iManP:'{l} were not on time and in the right way.',iWr_average:'You stayed away from wrongdoing only partly.',iWr_poor:'You could hardly stay away from wrongdoing.',iGd_average:'You kept steady in good only partly.',iGd_poor:'You could hardly keep steady in good.',iDh_average:'You kept your Creator in mind only partly.',iDh_poor:'You could hardly keep your Creator in mind.',iFixEnd:'These are what to correct.',decT:'Tomorrow’s decision',decPri:'Give this the highest priority tomorrow.',decS2:'The prayer decision is required. You may tick the others too.',decLock:'Required',sMissW:'missed',dc7:'Last 7 days',dcAll:'So far',dcKept:'kept',dcDone:'kept',dcArea:'Last 7 days — by area',dgOk:'Kept',dgNo:'Not kept',dgPend:'Awaiting result',dgNone:'No decision',missShort:'Prayer missed',better:'Well',average:'Partly',poor:'Barely',
restOpt:'Rest',nMiss:'{p} will not be missed.',nMissN:'All 5 prayers will be completed.',nMot:'{p} will be for the purpose of life.',nMotAll:'Every prayer will be for the purpose of life.',nMan:'Every effort to pray {p} on time and in the right way.',nManAll:'Every effort to pray every prayer on time and in the right way.',nJx:'Every effort to pray {p} in congregation at the masjid.',nJxAll:'Every effort to pray {l} in congregation at the masjid.',nAll:'All 5 prayers for the purpose of life, on time and in the right way.',nRest:'Even without prayer, a life in remembrance of the Creator will be kept.',nWr_better:'Stay away from wrongdoing as far as possible.',nWr_average:'Stay away from wrongdoing as far as possible.',nWr_poor:'A conscious effort to keep away from wrongdoing as far as possible.',nGd_better:'Keep steady in good as far as possible.',nGd_average:'Steadiness in good as far as possible.',nGd_poor:'Every effort to keep steadiness and progress in good.',k_jx:'Congregation',dhikrS:'Creator',stStart:'Start',stBack:'Back',winOpen:'Yesterday at a glance',
wrongT:'Wrongdoing',goodT:'Good',goodD:'any word or deed that benefits you, other people and the natural world.',dhikrT:'Mindful of the Creator',
q1r:'Today, how far were you able to stay away from wrongdoing?',goodQ:'Through your prayers today, how far were you able to keep consistency and progress in good?',q2r:'Today, how far were you able to keep consistency and progress in good?',
dhikrQ:'Today, how far were you able to keep your Creator in mind?',finT:'It is truly the thought of our Creator that enables us to stay away from wrongdoing, remain steady in good and live with our purpose of life in view.',
rvT:'Review',rvEdit:'Edit',rvNotRight:'not on time / right way',rvJx:'valid reason, no congregation',rvNoLife:'A prayer was missed, so wrongdoing, good and mindfulness of the Creator were not asked today.',rNaMiss:'A prayer itself was missed, so this decision is not assessed today. Prayer is the foundation.',rNaRest:'This prayer is exempt today, so this decision does not apply.',decA_rest:'Even without prayer: mindful of the Creator',
decQ:'What will you give special attention to tomorrow?',decS:'Tick at least one. You may tick all three.',decA_prayer:'Prayer',decA_wrong:'Wrongdoing',decA_good:'Good',hDec:'Tick at least one decision for tomorrow to save.',
tMiss:'Today you missed {p}.',tMissN:'Today {n} prayers were missed.',tHab:'Today {p} was out of habit.',tPrs:'Today {p} was due to pressure from others.',tMotAll:'Today {l} were not for the purpose of life.',tMan:'Today {p} was not on time and in the right way.',tManAll:'Today {l} were not on time and in the right way.',tJx:'Today {p} was without congregation.',tJxAll:'Today {l} were without congregation.',tAll:'Today all 5 prayers were for the purpose of life, on time and in the right way.',tRest:'Today was a rest day.',
tWr_better:'Today you stayed away from wrongdoing as far as possible.',tWr_average:'Today you stayed away from wrongdoing only partly.',tWr_poor:'Today you stayed away from wrongdoing only barely.',
tGd_better:'Today you kept steady in good as far as possible.',tGd_average:'Today you kept steady in good only partly.',tGd_poor:'Today you kept steady in good only barely.',
dMiss:'Tomorrow {p} will not be missed.',dMissN:'Tomorrow all 5 prayers will be completed.',dMot:'Tomorrow {p} will be for the purpose of life.',dMotAll:'Tomorrow every prayer will be for the purpose of life.',dMan:'Tomorrow, every effort to pray {p} on time and in the right way.',dManAll:'Tomorrow, every effort to pray every prayer on time and in the right way.',dJx:'Tomorrow, every effort to pray {p} in congregation at the masjid.',dJxAll:'Tomorrow, every effort to pray {l} in congregation at the masjid.',dAll:'Tomorrow too, this completeness will be kept.',dRest:'Even without prayer, tomorrow too a life in remembrance of the Creator will be kept.',
dWr_better:'Tomorrow too, this distance from wrongdoing will be kept.',dWr_average:'Tomorrow, stay away from wrongdoing as far as possible.',dWr_poor:'Tomorrow, a conscious effort to keep away from wrongdoing as far as possible.',
dGd_better:'Tomorrow too, this steadiness in good will continue.',dGd_average:'Tomorrow, steadiness in good as far as possible.',dGd_poor:'Tomorrow, every effort to keep steadiness and progress in good.',
sealT:'Today is recorded',duaOk:'May Allah accept it.',duaNo:'May Allah help you complete it tomorrow.',sealDec:'Today’s decision',sealNext:'Tomorrow’s decisions',
rOk:'Done as decided.',rVr:'Not possible today for a valid reason.',rNa:'Cannot be assessed today.',
lockT:'Track opens at 8:30 PM',lockIn:'in {h} h {m} min',hm:'h : min',decLast:'Yesterday you decided:',
f7:'Last 7 days: kept <b>{k}</b> of <b>{n}</b> decisions',fAll:'So far: carried out <b>{k}</b> of <b>{n}</b> decisions',decCard:'Decisions',decNone:'Your first decision is made just before saving the day.',
tcT:'Tracking consistency',tcBig:'Tracked <b>{n}</b> of the last 7 days',tcRun:'🔥 <b>{s}</b> days in a row',tcAll:'<b>{a}</b> days in all',tcL1:'Tracked',tcL2:'Not tracked',tcL3:'Today',
calT:'Prayer calendar',calNone:'Not tracked',
impT2:'Away from wrong',goodT2:'Steady in good',dhikrT2:'Mindful of the Creator',
wT:'Yesterday',wGo:'Track today',wCong:'Well done!',wUn:'Yesterday was not tracked. Look back over today and record it honestly.',
y_pr_ok:'Yesterday you performed all 5 prayers.',y_pr_part:'Yesterday you performed all {n} prayers that were not rest.',y_pr_rest:'Yesterday was a rest day.',y_pr_none:'Yesterday no prayer could be performed.',y_pr_x:'Yesterday you missed {l}.',y_pr_x2:'For a believer, prayer is an obligation fixed to its time.',y_pr_x3:'May you miss no prayer tomorrow.',
y_mo_ok:'Every prayer was for the purpose of life. Only you can make sure this is honest.',y_mo_h1:'Out of habit: {l}.',y_mo_p1:'Due to pressure from others: {l}.',y_mo_hp:'Out of habit: {h}. Due to pressure from others: {p}.',y_mo_t:'Prayer in this form counts for nothing with Allah.',
y_ma_ok:'Every prayer was on time and in the right way. Keep it up.',y_ma_x:'{l}: not on time and in the right way. Prayer is a meeting with the Creator. With that seriousness, try to pray on time and in the right way tomorrow.',
y_jx_x:'{l}: without congregation for a valid reason. Ask yourself honestly: was it truly that you could not join, even after trying?',
y_wr_okr:'Yesterday you stayed away from wrongdoing as far as you could. If you recorded this honestly, try to keep it so.',y_wr_ok:'Yesterday your prayer helped you stay away from wrongdoing as far as you could. If you recorded this honestly, try to keep it so.',y_wr_x:'Yesterday you could stay away from wrongdoing only {v}. Prayer is meaningful only when it keeps you away from wrongdoing as far as you can.',
y_gd_ok:'Yesterday you kept consistency and progress in good as far as possible.',y_gd_x:'Yesterday you kept steady in good only {v}. Life becomes more valuable when the reflection of prayer reaches other good deeds too.',
y_dh_ok:'Yesterday you kept your Creator in mind well. Make sure you recorded this from the heart.',y_dh_x:'Yesterday you kept your Creator in mind only {v}. For a believer, the thought of the Creator matters most in life.',
lv_average:'partly',lv_poor:'barely',
trkOf:'Tracked {b} of {a} days',rU:'Not tracked',iRestX:'{x} full rest days',
iNone:'No prayer was performed on these days, so motive and manner cannot be assessed.',
o_mod:'partly on {x} days',o_poor:'barely on {x} days',o_na:'could not be assessed on {x} days because prayers were missed',
o1_A:'Well done — on all {n} days, through prayer, you stayed away from wrongdoing as far as possible.',o1_B:'Over {n} days, {l}. Prayer is meaningful only when it keeps you away from wrongdoing.',
g1_A:'Well done — on all {n} days, through prayer, you kept consistency and progress in good as far as possible.',g1_B:'Over {n} days, {l}. The good done steadily, even if little, is most beloved to Allah.',
d1_A:'Well done — on all {n} days you kept your Creator in mind well.',d1_B:'Over {n} days, {l}. This thought keeps you away from wrong and steady in good; nurture it.',
g3h:'Answers',g3p:'One prayer at a time: did you pray, why, and was it on time and in the right way. Women can also choose “Rest”.',g4h:'Prayer in life',g4p:'When every prayer is done, three questions follow: wrongdoing, good and mindfulness of the Creator. On a full rest day they are asked too.',g5h:'Decide and save',g5p:'Before saving, tick at least one thing to give special attention to tomorrow. Once saved, the day is locked.',g6h:'Yesterday',g6p:'From 8:30 PM, a short look at yesterday and your decision opens first.',g7p:'See your growth, decisions and calendar in Progress, and download a PDF. Before changing phones, take a backup from Profile.'});
Object.assign(L.ml,{ch_sleep:'ഉറക്കം',ch_mobile:'മൊബൈൽ',ch_hygiene:'ശുചിത്വം',ch_food:'ഭക്ഷണം',ch_exercise:'വ്യായാമം',ch_study:'പഠനം',ch_money:'സാമ്പത്തികം',ch_speech:'സംസാരം',ch_service:'സേവനം',ch_env:'പരിസ്ഥിതി',
chd_sleep:'ഇശാക്ക് ശേഷം നേരത്തെ ഉറങ്ങി, സുബ്ഹിക്ക് മുമ്പ് ഉണരൽ.',chd_mobile:'ആസ്വാദനത്തിനായുള്ള ലക്ഷ്യമില്ലാത്ത ഉപയോഗത്തിന് പകരം, ഗുണകരമായ കാര്യങ്ങൾക്ക് മാത്രമുള്ള നിയന്ത്രിത ഉപയോഗം.',chd_hygiene:'രാവിലെയും രാത്രിയും പല്ല് തേക്കൽ, ദിവസവും കുളിക്കൽ, വൃത്തിയുള്ള വസ്ത്രം ധരിക്കൽ, വീട് വൃത്തിയായി സൂക്ഷിക്കൽ.',chd_food:'രുചി മാത്രം നോക്കി ശരീരത്തിന് ദോഷമുള്ളതും ആവശ്യത്തിലധികവുമായ ഭക്ഷണത്തിന് പകരം, ആരോഗ്യത്തിന് വേണ്ട പോഷകാഹാരം യഥാസമയം മിതമായ അളവിൽ കഴിക്കൽ.',chd_exercise:'ശരീരത്തിന്റെ ആരോഗ്യം നിലനിർത്താൻ ദിവസവും വ്യായാമം ചെയ്യൽ.',chd_study:'ബൗദ്ധിക വളർച്ചയ്ക്കായി ദിവസവും വായനയും മറ്റ് പഠനങ്ങളും, പ്രത്യേകിച്ച് ഖുർആൻ പഠനം.',chd_money:'ഹലാലായ മാർഗ്ഗത്തിൽ സമ്പാദിക്കൽ; അനാവശ്യ ചെലവും പാഴാക്കലും ഒഴിവാക്കി, ആവശ്യത്തിന് മാത്രം ചെലവഴിച്ച് സമ്പാദ്യം ഉറപ്പുവരുത്തൽ.',chd_speech:'കള്ളം പറയൽ, കുറ്റപ്പെടുത്തൽ, ദേഷ്യത്തോടെയുള്ള സംസാരം എന്നിവയ്ക്ക് പകരം, സത്യസന്ധവും സൗമ്യവുമായ നല്ല വാക്കുകൾ മാത്രം പറയൽ.',chd_service:'മറ്റുള്ളവരുടെ ആവശ്യങ്ങൾ കണ്ടറിഞ്ഞ് നിറവേറ്റൽ; പ്രഥമ പരിഗണന മാതാപിതാക്കൾക്ക്, തുടർന്ന് മറ്റ് കുടുംബാംഗങ്ങൾക്കും മറ്റുള്ളവർക്കും.',chd_env:'മാലിന്യം അലക്ഷ്യമായി വലിച്ചെറിയാതെ ശരിയായി കൈകാര്യം ചെയ്യൽ; സസ്യങ്ങൾക്കും മറ്റ് ജീവജാലങ്ങൾക്കും നാശമുണ്ടാക്കുന്ന പ്രവൃത്തികൾ ഒഴിവാക്കൽ.',
chgG_self:'വ്യക്തി',chgG_rel:'ബന്ധങ്ങൾ',chgG_env:'പരിസ്ഥിതി',chgT:'ഗുണകരമായ മാറ്റം',chgEvQ:'ഇന്ന് ഇവ പാലിക്കാൻ സാധിച്ചോ?',chgY:'പാലിച്ചു',chgN:'വീഴ്ച',chgPick:'തിരഞ്ഞെടുക്കാം',chgPickS:'തിരഞ്ഞെടുക്കുന്നവ നാളെ മുതൽ ഇവിടെ വിലയിരുത്തും.',chgGuideT:'ഘട്ടം ഘട്ടമായുള്ള മാറ്റം',chgGuide:'ജീവിതം ഒറ്റയടിക്കല്ല, ഘട്ടം ഘട്ടമായാണ് മാറുന്നത്. ആദ്യ പടിയിൽ നിന്ന് തുടങ്ങുക. അത് സ്ഥിരമായ ശേഷം അടുത്തത് ചേർക്കുക.',chgGuideH:'അല്ലാഹുവിന് ഏറ്റവും പ്രിയപ്പെട്ട കർമ്മം, ചെറുതാണെങ്കിലും സ്ഥിരമായതാണ്. (ബുഖാരി, മുസ്‌ലിം)',chgNextB:'അടുത്ത സ്റ്റെപ്പ്',chgTmr:'നാളെ മുതൽ',chgOffT:'ഒഴിവാക്കണോ?',chgOffM:'{x} ഒഴിവാക്കിയാൽ ഇതുവരെയുള്ള സ്ഥിരത ഇവിടെ നിൽക്കും. ഉറപ്പാണോ?',chgOffB:'ഒഴിവാക്കുക',chgSelH:'ഗുണകരമായ മാറ്റം: തിരഞ്ഞെടുത്തവ',chgNone:'ഇതുവരെ ഒന്നും തിരഞ്ഞെടുത്തിട്ടില്ല. ട്രാക്കിൽ തിരഞ്ഞെടുക്കാം.',chg7:'7-ൽ {n}',chgKeep:'അൽഹംദുലില്ലാഹ്, 7 ദിവസം തുടർച്ചയായി. ഇനി ഇത് നിർത്താതെ തുടരുക.',chgLgY:'പാലിച്ചു',chgLgN:'വീഴ്ച',svT:'ഇന്നത്തെ ട്രാക്കിംഗ് പൂർത്തിയായി',svS:'സേവ് ചെയ്ത് ഇന്നത്തെ ദിവസം രേഖപ്പെടുത്തുക.',
iPrOk:'അഭിനന്ദനങ്ങൾ! ഇന്നലെ {n} നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ, ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിച്ചു.',iPrMot:'ഇതുപോലെ ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും ജീവിതലക്ഷ്യത്തോടെ, ശരിയായ രീതിയിൽ നിറവേറ്റുക.',iPrDone:'ഇന്നലെ {n} നമസ്കാരവും നിർവ്വഹിച്ചു.',iPrFix:'ഇവ തിരുത്താൻ ശ്രമിക്കുക.',iMissImp:'നമസ്കാരം സമയം നിർണയിക്കപ്പെട്ട നിർബന്ധ ബാധ്യതയാണ്. ഇന്ന് ഒരു നമസ്കാരവും വിട്ടുപോകാതിരിക്കാൻ പ്രത്യേകം ശ്രദ്ധിക്കുക.',iEvH:'വിലയിരുത്തൽ',
iE1:'തിന്മയിൽ നിന്നുള്ള അകലവും ഉത്തരവാദിത്തങ്ങളുടെ നിർവ്വഹണവും സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ഓർമ്മയും ഇന്നലെ ഒരേ ദിശയിലായിരുന്നു. ഇതാണ് ബോധപൂർവമായ ജീവിതം. അൽഹംദുലില്ലാഹ്.',
iE2:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു എന്ന് രേഖപ്പെടുത്തിയെങ്കിലും ഗുണകരമായ മാറ്റത്തിൽ ({l}) വീഴ്ച വന്നു. ഉത്തരവാദിത്തത്തിലെ വീഴ്ചയും തിന്മയാണ്. അതുകൊണ്ട് ഇത് സത്യസന്ധമായ വിലയിരുത്തലല്ല.',
iE3:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു എന്നും സ്രഷ്ടാവിനെ നല്ല രൂപത്തിൽ ഓർത്തു എന്നും രേഖപ്പെടുത്തിയെങ്കിലും ഗുണകരമായ മാറ്റത്തിൽ ({l}) വീഴ്ച വന്നു. അതുകൊണ്ട് ഇത് സത്യസന്ധമായ വിലയിരുത്തലല്ല.',
iE4:'തിന്മയിൽ നിന്ന് പൂർണ്ണമായി വിട്ടുനിൽക്കാനായില്ല{x}. എന്നിട്ടും സ്രഷ്ടാവിനെ നല്ല രൂപത്തിൽ ഓർത്തു എന്ന് രേഖപ്പെടുത്തി. അതുകൊണ്ട് ഇത് സത്യസന്ധമായ വിലയിരുത്തലല്ല.',
iE5:'തിന്മയിൽ നിന്ന് പൂർണ്ണമായി വിട്ടുനിൽക്കാനായില്ല{x} എന്ന് സത്യസന്ധമായി രേഖപ്പെടുത്തി. ഇത് തിരിച്ചറിയുന്നതാണ് മാറ്റത്തിന്റെ തുടക്കം. സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ഓർമ്മ നിലനിർത്തി ജീവിതം ലക്ഷ്യാധിഷ്ഠിതമാക്കുക. അതാണ് ഈ പോരായ്മയ്ക്കുള്ള പരിഹാരം.',
iE6:'തിന്മയിൽ നിന്ന് വിട്ടുനിന്നു, ഉത്തരവാദിത്തങ്ങളും നിറവേറ്റി. എന്നാൽ സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ഓർമ്മ കുറവായിരുന്നു എന്നാണ് രേഖപ്പെടുത്തിയത്. അങ്ങനെയെങ്കിൽ ഇവയെല്ലാം എന്ത് പ്രേരണയിലാണ് ചെയ്തത്? കേവല ശീലം കൊണ്ടോ, മറ്റുള്ളവരെ ഓർത്തോ, അതോ ജീവിതലക്ഷ്യം മുന്നിൽ കണ്ടോ? ജീവിതലക്ഷ്യത്തോടെ ചെയ്യുമ്പോഴാണ് ഇവ അല്ലാഹുവിന്റെ അടുക്കൽ മൂല്യമുള്ളതാകുന്നത്.',
iEvX:', ഗുണകരമായ മാറ്റത്തിൽ ({l}) വീഴ്ചയും വന്നു',cgA:'അഭിനന്ദനങ്ങൾ! {n} വിലയിരുത്തലുകളിലും തിരഞ്ഞെടുത്ത ഗുണകരമായ മാറ്റങ്ങൾ പാലിച്ചു.',cgB:'{n} വിലയിരുത്തലുകളിൽ {x} എണ്ണത്തിൽ വീഴ്ച വന്നു. ഉത്തരവാദിത്തത്തിലെ ഓരോ വീഴ്ചയും തിന്മയാണ്.',iGoodP:'ഇന്നലെ ',iGoodPrAll:'{n} നമസ്കാരവും കൃത്യമായി നിർവ്വഹിച്ചു',iGoodPrN:'{n} നമസ്കാരം കൃത്യമായി നിർവ്വഹിച്ചു',iGoodPr1:'1 നമസ്കാരം കൃത്യമായി നിർവ്വഹിച്ചു',iGoodWr:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു',iGoodGd:'നന്മയിൽ പരമാവധി സ്ഥിരത നിലനിർത്തി',iGoodDh:'സ്രഷ്ടാവിനെ നല്ല രൂപത്തിൽ ഓർത്തുകൊണ്ട് ജീവിക്കാൻ സാധിച്ചു',iGoodLike:'അതുപോലെ ',iGoodMost:'ഏറ്റവും പ്രധാനമായി ',sealOk:'ഇന്നത്തെ ദിവസം എല്ലാം വളരെ നല്ല രൂപത്തിലായിരുന്നു, അൽഹംദുലില്ലാഹ്.',sealFix:'ഇന്നത്തെ ദിവസത്തിൽ പരിഹരിക്കേണ്ട വിഷയങ്ങൾ നാളെ മുതൽ പരിഹരിക്കാൻ അല്ലാഹു അനുഗ്രഹിക്കട്ടെ.',iGoodH:'നല്ല കാര്യങ്ങൾ',iFixH:'തിരുത്തേണ്ടവ',iDecH:'ഇന്നലെ നിങ്ങളെടുത്ത തീരുമാനങ്ങൾ ഇതായിരുന്നു:',iPrAll:'ഇന്നലെ {n} നമസ്കാരവും കൃത്യമായി നിർവ്വഹിക്കാൻ സാധിച്ചു.',iPrN:'ഇന്നലെ {n} നമസ്കാരം കൃത്യമായി നിർവ്വഹിക്കാൻ സാധിച്ചു.',iPr1:'ഇന്നലെ 1 നമസ്കാരം കൃത്യമായി നിർവ്വഹിക്കാൻ സാധിച്ചു.',iWr:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാൻ സാധിച്ചു.',iGd:'നന്മയിൽ പരമാവധി സ്ഥിരത നിലനിർത്താൻ സാധിച്ചു.',iDh:'സ്രഷ്ടാവിനെ നല്ല രൂപത്തിൽ ഓർക്കാൻ സാധിച്ചു.',iHon:'ഇതെല്ലാം സത്യസന്ധമായിരുന്നു എന്ന് ഉറപ്പുവരുത്തുക.',iPurL:'ഒരു പ്രധാന കാര്യം:',iPur:'{n} നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ നിർവ്വഹിച്ചത് പോലെ, ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും ലക്ഷ്യാധിഷ്ഠിതമാണോ എന്ന് ചിന്തിക്കുക.',iMissAll:'ഇന്നലെ {n} നമസ്കാരവും വിട്ടുപോയി.',iMiss:'ഇന്നലെ {l} വിട്ടുപോയി.',iMissP:'ഇന്നലെ {l} വിട്ടുപോയി.',iMot:'{l} ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നില്ല.',iMotP:'{l} ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നില്ല.',iMan:'{l} ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നില്ല.',iManP:'{l} ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നില്ല.',iWr_average:'തിന്മയിൽ നിന്ന് ഭാഗികമായി മാത്രമേ വിട്ടുനിൽക്കാൻ സാധിച്ചുള്ളൂ.',iWr_poor:'തിന്മയിൽ നിന്ന് തീരെ വിട്ടുനിൽക്കാൻ സാധിച്ചില്ല.',iGd_average:'നന്മയിൽ ഭാഗികമായി മാത്രമേ സ്ഥിരത നിലനിർത്താൻ സാധിച്ചുള്ളൂ.',iGd_poor:'നന്മയിൽ തീരെ സ്ഥിരത നിലനിർത്താൻ സാധിച്ചില്ല.',iDh_average:'സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ഓർമ്മ ഭാഗികമായി മാത്രമേ നിലനിർത്താൻ സാധിച്ചുള്ളൂ.',iDh_poor:'സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ഓർമ്മ തീരെ നിലനിർത്താൻ സാധിച്ചില്ല.',iFixEnd:'ഇവയാണ് പരിഹരിക്കേണ്ടത്.',decT:'നാളത്തേക്കുള്ള തീരുമാനം',decPri:'നാളെ ഇതിന് പരമപ്രാധാന്യം നൽകുക.',decS2:'നമസ്കാര തീരുമാനം നിർബന്ധമാണ്. മറ്റുള്ളവ കൂടെ ടിക്ക് ചെയ്യാം.',decLock:'നിർബന്ധം',sMissW:'വിട്ടുപോയി',dc7:'കഴിഞ്ഞ 7 ദിവസം',dcAll:'ഇതുവരെ',dcKept:'പാലിച്ചത്',dcDone:'പാലിച്ചത്',dcArea:'കഴിഞ്ഞ 7 ദിവസം — മേഖല തിരിച്ച്',dgOk:'പാലിച്ചു',dgNo:'പാലിച്ചില്ല',dgPend:'ഫലം വരാനുണ്ട്',dgNone:'തീരുമാനം ഇല്ല',missShort:'നമസ്കാരം വിട്ടു',better:'പരമാവധി',average:'ഭാഗികമായി',poor:'വളരെ കുറച്ച്',
restOpt:'ഒഴിവ്',nMiss:'{p} വിട്ടുപോകില്ല.',nMissN:'5 നമസ്കാരവും പൂർത്തിയാക്കും.',nMot:'{p} ജീവിതലക്ഷ്യത്തോടെ ആയിരിക്കും.',nMotAll:'എല്ലാ നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ ആയിരിക്കും.',nMan:'{p} ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',nManAll:'എല്ലാ നമസ്കാരവും ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',nJx:'{p} പള്ളിയിൽ ജമാഅത്തോടെ നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',nJxAll:'{l} പള്ളിയിൽ ജമാഅത്തോടെ നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',nAll:'5 നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ, ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിക്കും.',nRest:'നമസ്കാരം ഇല്ലെങ്കിലും, സ്രഷ്ടാവിനെ സ്മരിച്ചുകൊണ്ടുള്ള ജീവിതം നിലനിർത്തും.',nWr_better:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കും.',nWr_average:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കും.',nWr_poor:'തിന്മയിൽ നിന്ന് പരമാവധി മാറിനിൽക്കാൻ ബോധപൂർവ്വം ശ്രമിക്കും.',nGd_better:'നന്മയിൽ പരമാവധി സ്ഥിരത തുടരും.',nGd_average:'നന്മയിൽ പരമാവധി സ്ഥിരത നിലനിർത്തും.',nGd_poor:'നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും നിലനിർത്താൻ പരമാവധി ശ്രമിക്കും.',k_jx:'ജമാഅത്ത്',dhikrS:'സ്രഷ്ടാവ്',stStart:'തുടങ്ങാം',stBack:'തിരികെ',winOpen:'ഇന്നലെ ഒറ്റനോട്ടത്തിൽ',
wrongT:'തിന്മ',goodT:'നന്മ',goodD:'നിങ്ങൾക്കും മറ്റുള്ളവർക്കും പ്രകൃതിക്കും ഗുണം ചെയ്യുന്ന ഏത് വാക്കും പ്രവൃത്തിയും.',dhikrT:'സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത',
q1r:'ഇന്ന് നിങ്ങൾക്ക് എത്രത്തോളം തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കാൻ സാധിച്ചു?',goodQ:'ഇന്ന് നിങ്ങൾക്ക് നമസ്കാരത്തിലൂടെ എത്രത്തോളം നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും നിലനിർത്താൻ സാധിച്ചു?',q2r:'ഇന്ന് നിങ്ങൾക്ക് എത്രത്തോളം നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും നിലനിർത്താൻ സാധിച്ചു?',
dhikrQ:'ഇന്നത്തെ ദിവസം സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത എത്രത്തോളം നിങ്ങൾക്ക് നിലനിർത്താൻ സാധിച്ചു?',finT:'യഥാർത്ഥത്തിൽ സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്തയാണ് തിന്മയിൽ നിന്ന് വിട്ടുനിന്ന്, നന്മയിൽ സ്ഥിരതയോടെ, ജീവിതലക്ഷ്യത്തെ മുൻനിർത്തി ജീവിക്കാൻ നമ്മെ പ്രാപ്തരാക്കുന്നത്.',
rvT:'അവലോകനം',rvEdit:'തിരുത്തുക',rvNotRight:'ശരിയായ സമയത്ത് / രീതിയിൽ അല്ല',rvJx:'ന്യായമായ കാരണം, ജമാഅത്ത് ഇല്ല',rvNoLife:'നമസ്കാരം വിട്ടുപോയതിനാൽ തിന്മ, നന്മ, സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത എന്നിവ ഇന്ന് ചോദിച്ചില്ല.',rNaMiss:'നമസ്കാരം തന്നെ വിട്ടുപോയതിനാൽ ഇന്ന് ഈ തീരുമാനം വിലയിരുത്തുന്നില്ല. നമസ്കാരമാണ് അടിസ്ഥാനം.',rNaRest:'ഇന്ന് ഈ നമസ്കാരം ഒഴിവായതിനാൽ ഈ തീരുമാനം ബാധകമല്ല.',decA_rest:'നമസ്കാരം ഇല്ലെങ്കിലും: സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത',
decQ:'നാളെ നിങ്ങൾ എന്തിന് പ്രത്യേക ശ്രദ്ധ നൽകും?',decS:'ഒരെണ്ണമെങ്കിലും ടിക്ക് ചെയ്യുക. മൂന്നും ടിക്ക് ചെയ്യാം.',decA_prayer:'നമസ്കാരം',decA_wrong:'തിന്മ',decA_good:'നന്മ',hDec:'സേവ് ചെയ്യാൻ നാളത്തേക്ക് ഒരു തീരുമാനമെങ്കിലും ടിക്ക് ചെയ്യുക.',
tMiss:'ഇന്ന് {p} വിട്ടുപോയി.',tMissN:'ഇന്ന് {n} നമസ്കാരം വിട്ടുപോയി.',tHab:'ഇന്ന് {p} കേവല ശീലം കൊണ്ടായിരുന്നു.',tPrs:'ഇന്ന് {p} മറ്റുള്ളവരുടെ സമ്മർദ്ദം കൊണ്ടായിരുന്നു.',tMotAll:'ഇന്ന് {l} ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നില്ല.',tMan:'ഇന്ന് {p} ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നില്ല.',tManAll:'ഇന്ന് {l} ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നില്ല.',tJx:'ഇന്ന് {p} ജമാഅത്ത് ഇല്ലാതെയായിരുന്നു.',tJxAll:'ഇന്ന് {l} ജമാഅത്ത് ഇല്ലാതെയായിരുന്നു.',tAll:'ഇന്ന് 5 നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ, ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നു.',tRest:'ഇന്ന് ഒഴിവ് ദിവസമായിരുന്നു.',
tWr_better:'ഇന്ന് തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു.',tWr_average:'ഇന്ന് തിന്മയിൽ നിന്ന് ഭാഗികമായി മാത്രം വിട്ടുനിന്നു.',tWr_poor:'ഇന്ന് തിന്മയിൽ നിന്ന് വളരെ കുറച്ച് മാത്രം വിട്ടുനിന്നു.',
tGd_better:'ഇന്ന് നന്മയിൽ പരമാവധി സ്ഥിരത നിലനിർത്തി.',tGd_average:'ഇന്ന് നന്മയിൽ ഭാഗികമായി മാത്രം സ്ഥിരത നിലനിർത്തി.',tGd_poor:'ഇന്ന് നന്മയിൽ വളരെ കുറച്ച് മാത്രം സ്ഥിരത നിലനിർത്തി.',
dMiss:'നാളെ {p} വിട്ടുപോകില്ല.',dMissN:'നാളെ 5 നമസ്കാരവും പൂർത്തിയാക്കും.',dMot:'നാളെ {p} ജീവിതലക്ഷ്യത്തോടെ ആയിരിക്കും.',dMotAll:'നാളെ എല്ലാ നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ ആയിരിക്കും.',dMan:'നാളെ {p} ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',dManAll:'നാളെ എല്ലാ നമസ്കാരവും ശരിയായ സമയത്തും രീതിയിലും നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',dJx:'നാളെ {p} പള്ളിയിൽ ജമാഅത്തോടെ നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',dJxAll:'നാളെ {l} പള്ളിയിൽ ജമാഅത്തോടെ നിർവ്വഹിക്കാൻ പരമാവധി ശ്രമിക്കും.',dAll:'നാളെയും ഇതേ പൂർണ്ണത നിലനിർത്തും.',dRest:'നമസ്കാരം ഇല്ലെങ്കിലും, നാളെയും സ്രഷ്ടാവിനെ സ്മരിച്ചുകൊണ്ടുള്ള ജീവിതം നിലനിർത്തും.',
dWr_better:'നാളെയും ഈ അകലം നിലനിർത്തും.',dWr_average:'നാളെ തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കും.',dWr_poor:'നാളെ തിന്മയിൽ നിന്ന് പരമാവധി മാറിനിൽക്കാൻ ബോധപൂർവ്വം ശ്രമിക്കും.',
dGd_better:'നാളെയും ഈ സ്ഥിരത തുടരും.',dGd_average:'നാളെ നന്മയിൽ പരമാവധി സ്ഥിരത നിലനിർത്തും.',dGd_poor:'നാളെ നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും നിലനിർത്താൻ പരമാവധി ശ്രമിക്കും.',
sealT:'ഇന്നത്തെ ദിവസം രേഖപ്പെടുത്തി',duaOk:'അല്ലാഹു സ്വീകരിക്കട്ടെ.',duaNo:'നാളെ പൂർണ്ണമാക്കാൻ അല്ലാഹു സഹായിക്കട്ടെ.',sealDec:'ഇന്നത്തെ തീരുമാനം',sealNext:'നാളത്തേക്കുള്ള തീരുമാനങ്ങൾ',
rOk:'തീരുമാനിച്ചത് പോലെ ചെയ്തു.',rVr:'ന്യായമായ കാരണത്താൽ ഇന്ന് സാധിച്ചില്ല.',rNa:'ഇന്ന് വിലയിരുത്താൻ കഴിയില്ല.',
lockT:'ട്രാക്ക് രാത്രി 8:30-ന് തുറക്കും',lockIn:'ഇനി {h} മണിക്കൂർ {m} മിനിറ്റ്',hm:'മണി : മിനിറ്റ്',decLast:'ഇന്നലെ നിങ്ങളെടുത്ത തീരുമാനം:',
f7:'കഴിഞ്ഞ 7 ദിവസം: <b>{n}</b> തീരുമാനങ്ങളിൽ <b>{k}</b> പാലിച്ചു',fAll:'ഇതുവരെ: <b>{n}</b> തീരുമാനങ്ങളിൽ <b>{k}</b> നടപ്പിലാക്കി',decCard:'തീരുമാനങ്ങൾ',decNone:'ആദ്യ തീരുമാനം ദിവസം സേവ് ചെയ്യുന്നതിന് തൊട്ടുമുമ്പ് എടുക്കാം.',
tcT:'ട്രാക്കിങ് സ്ഥിരത',tcBig:'കഴിഞ്ഞ 7 ദിവസത്തിൽ <b>{n}</b> ദിവസം ട്രാക്ക് ചെയ്തു',tcRun:'🔥 തുടർച്ചയായി <b>{s}</b> ദിവസം',tcAll:'ആകെ <b>{a}</b> ദിവസം',tcL1:'ട്രാക്ക് ചെയ്തു',tcL2:'ട്രാക്ക് ചെയ്തില്ല',tcL3:'ഇന്ന്',
calT:'നമസ്കാര കലണ്ടർ',calNone:'ട്രാക്ക് ചെയ്തില്ല',
impT2:'തിന്മയിൽ നിന്ന് അകലം',goodT2:'നന്മയിൽ സ്ഥിരത',dhikrT2:'സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത',
wT:'ഇന്നലെ',wGo:'ഇന്ന് ട്രാക്ക് ചെയ്യാം',wCong:'അഭിനന്ദനങ്ങൾ!',wUn:'ഇന്നലെ ട്രാക്ക് ചെയ്തിട്ടില്ല. ഇന്നത്തെ ദിവസം ഒന്ന് ഓർത്തുനോക്കി സത്യസന്ധമായി രേഖപ്പെടുത്തുക.',
y_pr_ok:'ഇന്നലെ 5 നമസ്കാരവും നിർവ്വഹിച്ചു.',y_pr_part:'ഇന്നലെ ഒഴിവല്ലാത്ത {n} നമസ്കാരവും നിർവ്വഹിച്ചു.',y_pr_rest:'ഇന്നലെ ഒഴിവ് ദിവസമായിരുന്നു.',y_pr_none:'ഇന്നലെ ഒരു നമസ്കാരവും നിർവ്വഹിക്കാൻ കഴിഞ്ഞില്ല.',y_pr_x:'ഇന്നലെ {l} വിട്ടുപോയി.',y_pr_x2:'സത്യവിശ്വാസിയെ സംബന്ധിച്ചിടത്തോളം നമസ്കാരം സമയം നിർണ്ണയിക്കപ്പെട്ട നിർബന്ധ ബാധ്യതയാണ്.',y_pr_x3:'നാളെ ഒരു നമസ്കാരവും വിട്ടുപോകാതിരിക്കട്ടെ.',
y_mo_ok:'എല്ലാ നമസ്കാരവും ജീവിതലക്ഷ്യത്തോടെ ആയിരുന്നു. ഇത് സത്യസന്ധമാണെന്ന് ഉറപ്പുവരുത്തേണ്ടത് നിങ്ങൾ തന്നെയാണ്.',y_mo_h1:'{l} കേവല ശീലം കൊണ്ടായിരുന്നു.',y_mo_p1:'{l} മറ്റുള്ളവരുടെ സമ്മർദ്ദം കൊണ്ടായിരുന്നു.',y_mo_hp:'{h} കേവല ശീലം കൊണ്ടും {p} മറ്റുള്ളവരുടെ സമ്മർദ്ദം കൊണ്ടുമായിരുന്നു.',y_mo_t:'ഈ രൂപത്തിലുള്ള നമസ്കാരം കൊണ്ട് അല്ലാഹുവിന്റെ അടുക്കൽ യാതൊരു കാര്യവുമില്ല.',
y_ma_ok:'എല്ലാ നമസ്കാരവും ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നു. ഇതേപോലെ തുടരുക.',y_ma_x:'{l} ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നില്ല. നമസ്കാരം സ്രഷ്ടാവുമായുള്ള കൂടിക്കാഴ്ചയാണ്. ആ ഗൗരവത്തോടെ നാളെ കൃത്യസമയത്ത്, ശരിയായ രീതിയിൽ നിർവ്വഹിക്കാൻ ശ്രമിക്കുക.',
y_jx_x:'{l} ന്യായമായ കാരണത്താൽ ജമാഅത്ത് ഇല്ലാതെയായിരുന്നു. ശ്രമിച്ചിട്ടും പങ്കെടുക്കാൻ കഴിയാത്തത് കൊണ്ട് തന്നെയായിരുന്നോ എന്ന് സത്യസന്ധമായി സ്വയം ചോദിക്കുക.',
y_wr_okr:'ഇന്നലെ തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു. ഇത് സത്യസന്ധമായി രേഖപ്പെടുത്തിയതാണെങ്കിൽ, അതേപോലെ തുടരാൻ ശ്രമിക്കുക.',y_wr_ok:'ഇന്നലെ തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാൻ നമസ്കാരം നിങ്ങളെ സഹായിച്ചു. ഇത് സത്യസന്ധമായി രേഖപ്പെടുത്തിയതാണെങ്കിൽ, അതേപോലെ തുടരാൻ ശ്രമിക്കുക.',y_wr_x:'ഇന്നലെ തിന്മയിൽ നിന്ന് {v} മാത്രമേ വിട്ടുനിൽക്കാൻ സാധിച്ചുള്ളൂ. തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാൻ കഴിയുമ്പോൾ മാത്രമാണ് നമസ്കാരം അർത്ഥവത്താകുന്നത്.',
y_gd_ok:'ഇന്നലെ നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും പരമാവധി നിലനിർത്തി.',y_gd_x:'ഇന്നലെ നന്മയിൽ {v} മാത്രമേ സ്ഥിരത നിലനിർത്താൻ സാധിച്ചുള്ളൂ. നമസ്കാരത്തിന്റെ പ്രതിഫലനം മറ്റ് നന്മകളിലേക്ക് കൂടി എത്തുമ്പോഴാണ് ജീവിതം കൂടുതൽ മൂല്യവത്താകുന്നത്.',
y_dh_ok:'ഇന്നലെ സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത നല്ല രൂപത്തിൽ നിലനിർത്തി. ഇത് മനസ്സറിഞ്ഞ് രേഖപ്പെടുത്തിയതാണെന്ന് ഉറപ്പുവരുത്തുക.',y_dh_x:'ഇന്നലെ സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത {v} മാത്രമേ നിലനിർത്താൻ സാധിച്ചുള്ളൂ. സത്യവിശ്വാസിയെ സംബന്ധിച്ചിടത്തോളം ജീവിതത്തിൽ ഏറ്റവും പ്രധാനം സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്തയാണ്.',
lv_average:'ഭാഗികമായി',lv_poor:'വളരെ കുറച്ച്',
trkOf:'{a} ദിവസത്തിൽ {b} ദിവസം ട്രാക്ക് ചെയ്തു',rU:'ട്രാക്ക് ചെയ്തില്ല',iRestX:'{x} പൂർണ്ണ ഒഴിവ് ദിവസം',
iNone:'ഈ ദിവസങ്ങളിൽ ഒരു നമസ്കാരവും നിർവ്വഹിക്കാത്തതിനാൽ പ്രേരണ, രീതി എന്നിവ വിലയിരുത്താൻ കഴിയില്ല.',
o_mod:'{x} ദിവസം ഭാഗികമായി',o_poor:'{x} ദിവസം വളരെ കുറച്ച്',o_na:'{x} ദിവസം നമസ്കാരം വിട്ടുപോയതിനാൽ വിലയിരുത്താൻ കഴിയില്ല',
o1_A:'അഭിനന്ദനങ്ങൾ! {n} ദിവസവും നമസ്കാരത്തിലൂടെ തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാൻ സാധിച്ചു.',o1_B:'{n} ദിവസത്തിൽ, {l}. തിന്മയിൽ നിന്ന് തടയുമ്പോൾ മാത്രമാണ് നമസ്കാരം അർത്ഥവത്താകുന്നത്.',
g1_A:'അഭിനന്ദനങ്ങൾ! {n} ദിവസവും നമസ്കാരത്തിലൂടെ നന്മയിൽ സ്ഥിരതയും പുരോഗതിയും പരമാവധി നിലനിർത്തി.',g1_B:'{n} ദിവസത്തിൽ, {l}. കുറച്ചാണെങ്കിലും മുടങ്ങാതെ ചെയ്യുന്ന നന്മയാണ് അല്ലാഹുവിന് ഏറ്റവും പ്രിയപ്പെട്ടത്.',
d1_A:'അഭിനന്ദനങ്ങൾ! {n} ദിവസവും സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത നല്ല രൂപത്തിൽ നിലനിർത്താൻ സാധിച്ചു.',d1_B:'{n} ദിവസത്തിൽ, {l}. ഈ ചിന്തയാണ് തിന്മയിൽ നിന്ന് അകറ്റി നന്മയിൽ ഉറപ്പിച്ചുനിർത്തുന്നത്; അത് വളർത്തിയെടുക്കുക.',
g3h:'ഉത്തരങ്ങൾ',g3p:'ഓരോ നമസ്കാരവും ഓരോന്നായി: നമസ്കരിച്ചോ, എന്തിനുവേണ്ടി, ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നോ. സ്ത്രീകൾക്ക് “ഒഴിവ്” എന്നും തിരഞ്ഞെടുക്കാം.',g4h:'നമസ്കാരം ജീവിതത്തിൽ',g4p:'എല്ലാ നമസ്കാരവും നിർവ്വഹിച്ചാൽ തിന്മ, നന്മ, സ്രഷ്ടാവിനെക്കുറിച്ചുള്ള ചിന്ത എന്നീ മൂന്ന് ചോദ്യങ്ങൾ വരും. പൂർണ്ണ ഒഴിവ് ദിവസവും ഇവ ചോദിക്കും.',g5h:'തീരുമാനവും സേവും',g5p:'സേവ് ചെയ്യുന്നതിന് മുമ്പ് നാളെ പ്രത്യേക ശ്രദ്ധ നൽകേണ്ട ഒരു കാര്യമെങ്കിലും ടിക്ക് ചെയ്യുക. സേവ് ചെയ്താൽ ലോക്ക് ആകും.',g6h:'ഇന്നലെ',g6p:'രാത്രി 8:30-ന് ശേഷം ആദ്യം ഇന്നലത്തെ ഒരു ചെറിയ അവലോകനവും നിങ്ങളുടെ തീരുമാനവും കാണിക്കും.',g7p:'പുരോഗതിയിൽ നിങ്ങളുടെ വളർച്ചയും തീരുമാനങ്ങളും കലണ്ടറും കാണാം, PDF എടുക്കാം. ഫോൺ മാറുന്നതിന് മുമ്പ് പ്രൊഫൈലിൽ നിന്ന് ബാക്കപ്പ് എടുക്കുക.'});
/* verses used from v5.1.0 (Malayalam meanings supplied by the owner) */
const V4103={ref:'4:103',ar:'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',ml:'തീര്‍ച്ചയായും നമസ്കാരം സത്യവിശ്വാസികള്‍ക്ക് സമയം നിര്‍ണയിക്കപ്പെട്ട ഒരു നിര്‍ബന്ധബാധ്യതയാകുന്നു.',en:'Indeed, prayer has been decreed upon the believers a decree of specified times.'};
const V7513={ref:'75:13',ar:'يُنَبَّأُ الْإِنسَانُ يَوْمَئِذٍۭ بِمَا قَدَّمَ وَأَخَّرَ',ml:'അന്നേ ദിവസം മനുഷ്യന്‍ മുന്‍കൂട്ടി ചെയ്തതിനെപ്പറ്റിയും നീട്ടിവെച്ചതിനെപ്പറ്റിയും അവന്ന് വിവരമറിയിക്കപ്പെടും.',en:'Man will be informed that Day of what he sent ahead and kept back.'};
const V1311={ref:'13:11',ar:'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',ml:'ഏതൊരു ജനതയും തങ്ങളുടെ സ്വന്തം നിലപാടുകളില്‍ മാറ്റം വരുത്തുന്നത് വരെ അല്ലാഹു അവരുടെ സ്ഥിതിക്ക് വ്യത്യാസം വരുത്തുകയില്ല; തീര്‍ച്ച.',en:'Indeed, Allah will not change the condition of a people until they change what is in themselves.'};
/* v5.3.0 Daily Life Tracker */
Object.assign(L.en,{kicker:'Daily Life Tracker',tagline:'Your daily journey from Autopilot Living to Intentional Living.',
m_habit:'Habit',m_pressure:'Social pressure',m_purpose:'The Creator’s approval',
mFound:'Punctuality and the right motive in prayer are the foundation of a purpose-driven life.',
wrongD:'any word or deed that deviates from the Creator’s guidance.',wrNA:'Since the prayer itself was missed, this question does not apply.',
chgN:'No',chgLgN:'No',
iPrOk:'Congratulations! Yesterday all {n} prayers were on time and in the right manner, seeking the Creator’s approval.',
iPrMot:'Likewise, fulfil the other responsibilities of life seeking the Creator’s approval.',
iMot:'{l} was not for the Creator’s approval.',iMotP:'{l} were not for the Creator’s approval.',
m1_A:'Congratulations! All {p} prayers performed were for the Creator’s approval. Fulfil the other responsibilities of life with the same aim.',
m1_B:'Of {p} prayers performed, {w} were not for the Creator’s approval. A sincere motive is essential to a complete prayer.',
cgB:'In {n} checks, {x} were not kept. A life that follows the Creator’s guidance is a purpose-driven life.',
aW1:'You stayed away from wrongdoing and kept the positive change too. This is intentional living. Alhamdulillah, keep it up.',
aW2:'You could not fully stay away from wrongdoing, but you kept the positive change.',
aW3:'You stayed away from wrongdoing, but did not keep the positive change ({l}).',
aW4:'You could not fully stay away from wrongdoing, and did not keep the positive change ({l}) either.',
aW5:'You stayed away from wrongdoing, Alhamdulillah. Next step: start the positive change. First choose “{x}”.',
aW5b:'You stayed away from wrongdoing, Alhamdulillah. Next step: keep “{x}”, which you chose, from today.',
aW6:'You could not fully stay away from wrongdoing.',
aT:'A life that follows the Creator’s guidance is a purpose-driven life. Try to correct the shortfall.',
s_track:'Record today’s life.',iaP1:'Prayer: 5 Pauses a day',iaP2:'Perfect the prayer, and life changes',iaHint:'Tap to replay',rpTitle:'Daily life summary',
g3p:'One prayer at a time: did you pray, was it on time and in the right way, and why. Women can also choose “Rest”.',
g4h:'Wrongdoing & positive change',g4p:'After the prayers come the wrongdoing question and positive change. If a prayer was missed, the wrongdoing question does not apply.',
g5h:'Save',g5p:'Once saved, the day is locked and can’t be changed.',
g6h:'Yesterday',g6p:'From 8:30 PM, a short assessment of yesterday opens first.',
g7p:'See your growth in Progress and download a PDF. Before changing phones, take a backup from Profile.'});
Object.assign(L.ml,{kicker:'ദൈനംദിന ജീവിത ട്രാക്കർ',tagline:'Autopilot Living-ൽ നിന്ന് Intentional Living-ലേക്കുള്ള ദൈനംദിന യാത്ര.',
m_habit:'ശീലം',m_pressure:'സാമൂഹിക സമ്മർദ്ദം',m_purpose:'സ്രഷ്ടാവിന്റെ അംഗീകാരം',
mFound:'നമസ്കാരത്തിലെ കൃത്യനിഷ്ഠയും ശരിയായ പ്രചോദനവുമാണ് ലക്ഷ്യാധിഷ്ഠിത ജീവിതത്തിന്റെ അടിസ്ഥാനം.',
wrongD:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങളിൽ നിന്ന് വ്യതിചലിക്കുന്ന ഏത് വാക്കും പ്രവൃത്തിയും.',wrNA:'നമസ്കാരം തന്നെ ഒഴിവാക്കിയതിനാൽ ഈ ചോദ്യം അപ്രസക്തമാണ്.',
chgN:'ഇല്ല',chgLgN:'ഇല്ല',
iPrOk:'അഭിനന്ദനങ്ങൾ! ഇന്നലെ {n} നമസ്കാരവും ശരിയായ സമയത്തും രീതിയിലും, സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കി നിർവ്വഹിച്ചു.',
iPrMot:'ഇതുപോലെ ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കി നിറവേറ്റുക.',
iMot:'{l} സ്രഷ്ടാവിന്റെ അംഗീകാരത്തിനായിരുന്നില്ല.',iMotP:'{l} സ്രഷ്ടാവിന്റെ അംഗീകാരത്തിനായിരുന്നില്ല.',
m1_A:'അഭിനന്ദനങ്ങൾ! നിർവഹിച്ച {p} നമസ്കാരവും സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കിയായിരുന്നു. ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും ഇതേ ലക്ഷ്യത്തോടെ നിർവഹിക്കുക.',
m1_B:'നിർവഹിച്ച {p} നമസ്കാരത്തിൽ {w} എണ്ണം സ്രഷ്ടാവിന്റെ അംഗീകാരത്തിനായിരുന്നില്ല. ഉദ്ദേശ്യശുദ്ധി നമസ്കാരത്തിന്റെ പൂർണ്ണതയ്ക്ക് അനിവാര്യമാണ്.',
cgB:'{n} വിലയിരുത്തലുകളിൽ {x} എണ്ണം പാലിച്ചില്ല. സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം.',
aW1:'തിന്മയിൽ നിന്ന് വിട്ടുനിന്നു, ഗുണകരമായ മാറ്റവും പാലിച്ചു. ഇതാണ് ബോധപൂർവമായ ജീവിതം. അൽഹംദുലില്ലാഹ്, ഇത് തുടരുക.',
aW2:'തിന്മയിൽ നിന്ന് പൂർണ്ണമായി വിട്ടുനിൽക്കാനായില്ല, എന്നാൽ ഗുണകരമായ മാറ്റം പാലിച്ചു.',
aW3:'തിന്മയിൽ നിന്ന് വിട്ടുനിന്നു, എന്നാൽ ഗുണകരമായ മാറ്റം ({l}) പാലിച്ചില്ല.',
aW4:'തിന്മയിൽ നിന്ന് പൂർണ്ണമായി വിട്ടുനിൽക്കാനായില്ല, ഗുണകരമായ മാറ്റവും ({l}) പാലിച്ചില്ല.',
aW5:'തിന്മയിൽ നിന്ന് വിട്ടുനിന്നു, അൽഹംദുലില്ലാഹ്. അടുത്ത പടി: ഗുണകരമായ മാറ്റം തുടങ്ങുക. ആദ്യം “{x}” തിരഞ്ഞെടുക്കുക.',
aW5b:'തിന്മയിൽ നിന്ന് വിട്ടുനിന്നു, അൽഹംദുലില്ലാഹ്. അടുത്ത പടി: തിരഞ്ഞെടുത്ത “{x}” ഇന്ന് മുതൽ പാലിക്കുക.',
aW6:'തിന്മയിൽ നിന്ന് പൂർണ്ണമായി വിട്ടുനിൽക്കാനായില്ല.',
aT:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. പോരായ്മ തിരുത്താൻ ശ്രമിക്കുക.',
s_track:'ഇന്നത്തെ ജീവിതം രേഖപ്പെടുത്തുക.',iaP1:'നമസ്കാരം: ദിവസത്തിലെ 5 Pause',iaP2:'നമസ്കാരം നന്നായാൽ ജീവിതം മാറും',iaHint:'വീണ്ടും കാണാൻ ടാപ്പ് ചെയ്യുക',rpTitle:'ദൈനംദിന ജീവിത സംഗ്രഹം',
g3p:'ഓരോ നമസ്കാരവും ഓരോന്നായി: നമസ്കരിച്ചോ, ശരിയായ സമയത്തും രീതിയിലും ആയിരുന്നോ, എന്തിനുവേണ്ടി. സ്ത്രീകൾക്ക് “ഒഴിവ്” എന്നും തിരഞ്ഞെടുക്കാം.',
g4h:'തിന്മയും ഗുണകരമായ മാറ്റവും',g4p:'നമസ്കാരങ്ങൾക്ക് ശേഷം തിന്മയെക്കുറിച്ചുള്ള ചോദ്യവും ഗുണകരമായ മാറ്റവും വരും. ഒരു നമസ്കാരം വിട്ടുപോയാൽ തിന്മയുടെ ചോദ്യം ബാധകമല്ല.',
g5h:'സേവ്',g5p:'സേവ് ചെയ്താൽ ലോക്ക് ആകും, പിന്നെ മാറ്റാനാവില്ല.',
g6h:'ഇന്നലെ',g6p:'രാത്രി 8:30-ന് ശേഷം ആദ്യം ഇന്നലത്തെ ഒരു ചെറിയ വിലയിരുത്തൽ കാണിക്കും.',
g7p:'പുരോഗതിയിൽ നിങ്ങളുടെ വളർച്ച കാണാം, PDF എടുക്കാം. ഫോൺ മാറുന്നതിന് മുമ്പ് പ്രൊഫൈലിൽ നിന്ന് ബാക്കപ്പ് എടുക്കുക.'});
/* v5.3.6: “10 positive changes”, numbered, mobile first */
Object.assign(L.en,{chgT:'10 Positive Changes'});Object.assign(L.ml,{chgT:'ഗുണകരമായ 10 മാറ്റങ്ങൾ'});
/* v5.3.3: motive “Mere habit” */
Object.assign(L.en,{m_habit:'Mere habit'});Object.assign(L.ml,{m_habit:'കേവല ശീലം'});
/* v5.3.1: animation texts, English polish, “the Creator’s acceptance” */
Object.assign(L.en,{"s_progress": "Analyse your consistency and growth.", "wlcSub": "Create your profile to begin.", "wUn": "Yesterday was not tracked. Reflect on today and record it honestly.", "iMissAll": "All {n} prayers were missed yesterday.", "iMiss": "{l} was missed yesterday.", "iMissP": "{l} were missed yesterday.", "iMissImp": "Prayer is an obligation prescribed at fixed times. Take special care today not to miss any prayer.", "iPrOk": "Congratulations! Yesterday you performed all {n} prayers on time and in the right way, seeking the Creator’s acceptance.", "iPrMot": "In the same way, fulfil the other responsibilities of life seeking the Creator’s acceptance.", "iPrDone": "Yesterday you performed all {n} prayers.", "iMan": "{l} was not offered on time and in the right way.", "iManP": "{l} were not offered on time and in the right way.", "iMot": "{l} was not offered seeking the Creator’s acceptance.", "iMotP": "{l} were not offered seeking the Creator’s acceptance.", "chgSelH": "Positive change: chosen steps", "aW1": "You stayed away from wrongdoing and also kept the positive change. This is intentional living. Alhamdulillah — keep it up.", "aW4": "You could not fully stay away from wrongdoing, and the positive change ({l}) was not kept either.", "aW5": "You stayed away from wrongdoing, Alhamdulillah. Next step: begin the positive change — first choose “{x}”.", "aW5b": "You stayed away from wrongdoing, Alhamdulillah. Next step: from today, keep “{x}”, the step you chose.", "iaP2": "Perfect your prayer, and your life changes", "restShort": "Rest", "rR": "Rest", "cRx": " (excluding {x} on rest)", "sDone": "Done", "wrNA": "As the prayer itself was missed, this question does not apply.", "chgPickS": "Steps you choose are checked here from tomorrow.", "chgGuide": "Life changes not all at once, but step by step. Start with the first step; once it is steady, add the next.", "chd_mobile": "Instead of aimless use for entertainment, controlled use for beneficial purposes only.", "chd_food": "Instead of food chosen for taste alone that harms the body or exceeds need, eating nourishing food on time and in moderation.", "chd_money": "Earning in halal ways; avoiding needless spending and waste, spending only on what is needed, and ensuring savings.", "chd_speech": "Instead of lying, blaming and angry speech, speaking only good words, truthfully and gently.", "chd_service": "Recognising and meeting the needs of others: parents first, then other family members and others.", "chd_env": "Handling waste properly instead of littering; avoiding anything that harms plants and other living beings.", "chgOffM": "If you remove {x}, the consistency built so far ends here. Are you sure?", "sealOk": "Everything today went very well, alhamdulillah.", "sealFix": "May Allah help you put right, from tomorrow, what needs correcting from today.", "tcAll": "<b>{a}</b> days in total", "impT2": "Away from wrongdoing", "chgKeep": "Alhamdulillah, 7 days in a row. Now keep it going without a break.", "chgNone": "Nothing chosen yet. You can choose steps in Track.", "c1_A": "Congratulations! You performed all {t} prayers{rx} over {n} days. Keep this consistency in prayer and in your other responsibilities in life.", "cgA": "Congratulations! The chosen positive changes were kept in all {n} checks.", "q1_A": "Congratulations! All {p} prayers you performed were on time and in the right way. Try to carry out your other responsibilities in life with full attention too.", "q1_B": "{w} of the {p} prayers you performed were not on time and in the right way. Both time and manner matter in prayer — give care to both.", "m1_A": "Congratulations! All {p} prayers you performed sought the Creator’s acceptance. Carry out your other responsibilities in life with the same aim.", "m1_B": "{w} of the {p} prayers you performed did not seek the Creator’s acceptance. A sincere motive is essential to a complete prayer.", "o1_A": "Congratulations! On all {n} days, through prayer, you stayed away from wrongdoing as far as possible.", "rC": "Performed without shortfall", "rS": "Performed with shortfall", "dDelR": "Delete", "g1p": "First, create a profile. Each person needs their own profile.", "g6p": "From 8:30 PM, a short assessment of yesterday appears first.", "iaT": "Prayer", "iaP1": "Five key daily Pauses that secure Intentional Living instead of Autopilot Living", "m_purpose": "The Creator’s acceptance"});
Object.assign(L.ml,{"iaT": "നമസ്കാരം", "iaP1": "Autopilot Living-ന് പകരം Intentional Living ഉറപ്പാക്കുന്ന ദിവസത്തിലെ അഞ്ച് പ്രധാന Pause (നിർത്തൽ)"});
/* v5.3.7: “as far as possible”; study text; encouragement */
Object.assign(L.en,{aT:'A life that follows the Creator’s guidance as far as possible is a purpose-driven life. Try to correct the shortfall.',
cgB:'In {n} checks, {x} were not kept. A life that follows the Creator’s guidance as far as possible is a purpose-driven life.',
chd_study:'Studying the Quran, the guidance for life, and other reading needed for intellectual growth.',
chgKeep:'Alhamdulillah, 7 days in a row. Keep going just like this.',chg7:'{n} of last 7'});
Object.assign(L.ml,{aT:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ പരമാവധി പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. പോരായ്മ തിരുത്താൻ ശ്രമിക്കുക.',
cgB:'{n} വിലയിരുത്തലുകളിൽ {x} എണ്ണം പാലിച്ചില്ല. സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ പരമാവധി പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം.',
chd_study:'ജീവിത മാർഗദർശനമായ ഖുർആൻ പഠനവും ബൗദ്ധിക വികാസത്തിനാവശ്യമായ മറ്റ് വായനകളും.',
chgKeep:'അൽഹംദുലില്ലാഹ്, 7 ദിവസം തുടർച്ചയായി. ഇതേപോലെ തുടരുക.',chg7:'കഴിഞ്ഞ 7-ൽ {n}'});
/* v5.4.0: one change at a time; Progress summary; Insight wording */
Object.assign(L.en,{chgGuideT:'Change, one step at a time',chgGuide:'Life changes not all at once, but step by step. The next change comes 7 days after you choose one. So keep it for 7 days without a break and try to make it a habit.',
chgPickS:'Changes you choose are checked here from tomorrow.',chgNew:'New',chgNxtD:'The next change opens in {d} days.',chgNxt1:'The next change opens tomorrow.',
chgAll:'Alhamdulillah, all 10 changes have begun. Now make them all lasting habits.',
chgOnT:'Choose {x}?',chgOnM:'Once chosen, it stays in your changes for good. It cannot be removed later.',chgOnB:'Choose',
chgSelH:'Positive changes: chosen',chgNone:'Nothing chosen yet. You can choose changes in Track.',
cgOk:'{l} was kept every day for the last 7 days. Alhamdulillah, keep going just like this.',cgOkP:'{l} were kept every day for the last 7 days. Alhamdulillah, keep going just like this.',
cgOkN:'{l} has been kept every day since it was chosen. Alhamdulillah, keep going just like this.',cgOkNP:'{l} have been kept every day since they were chosen. Alhamdulillah, keep going just like this.',
cgWn:'{x} was kept on only {n} of the last 7 days. Try to keep it steadily.',cgWnD:'{x} was kept on only {n} of the last {t} days. Try to keep it steadily.',
cgEr:'{l} was chosen but has not been started yet. Start it.',cgErP:'{l} were chosen but have not been started yet. Start them.',
aW1:'You stayed away from wrongdoing as far as possible and also kept the positive change. This is intentional living. Alhamdulillah — keep it up.',
aW2:'You did not stay away from wrongdoing as much as possible, but you kept the positive change.',
aW3:'You stayed away from wrongdoing as far as possible, but did not keep the positive change ({l}).',
aW4:'You did not stay away from wrongdoing as much as possible, and the positive change ({l}) was not kept either.',
aW5:'You stayed away from wrongdoing as far as possible, Alhamdulillah. Next, begin the positive change: in today’s tracking, choose “{x}”.',
aW5b:'You stayed away from wrongdoing as far as possible, Alhamdulillah. In today’s tracking, record whether you kept “{x}”, the change you chose.',
aW6:'You did not stay away from wrongdoing as much as possible.',
aT:'A life that follows the Creator’s guidance as far as you can is a purpose-driven life. Try to correct the shortfall.'});
Object.assign(L.ml,{chgGuideT:'ഘട്ടം ഘട്ടമായുള്ള മാറ്റം',chgGuide:'ജീവിതം ഒറ്റയടിക്കല്ല, ഘട്ടം ഘട്ടമായാണ് മാറുന്നത്. ഒന്ന് തിരഞ്ഞെടുത്ത് 7 ദിവസം കഴിഞ്ഞാണ് അടുത്ത മാറ്റം വരുന്നത്. അതുകൊണ്ട് 7 ദിവസം മുടങ്ങാതെ ചെയ്ത് അത് ശീലമാക്കാൻ ശ്രമിക്കുക.',
chgNew:'പുതിയത്',chgNxtD:'അടുത്ത മാറ്റം {d} ദിവസം കഴിഞ്ഞ് തുറക്കും.',chgNxt1:'അടുത്ത മാറ്റം നാളെ തുറക്കും.',
chgAll:'അൽഹംദുലില്ലാഹ്, 10 മാറ്റങ്ങളും തുടങ്ങി. ഇനി ഇവയെല്ലാം ശീലമാക്കി നിലനിർത്തുക.',
chgOnT:'{x} തിരഞ്ഞെടുക്കട്ടെ?',chgOnM:'ഒരിക്കൽ തിരഞ്ഞെടുത്താൽ ഇത് സ്ഥിരമായി നിങ്ങളുടെ മാറ്റങ്ങളിൽ ഉണ്ടാകും. പിന്നീട് ഒഴിവാക്കാൻ കഴിയില്ല.',chgOnB:'തിരഞ്ഞെടുക്കുക',
cgOk:'{l} കഴിഞ്ഞ 7 ദിവസവും തുടർച്ചയായി പാലിക്കുന്നുണ്ട്. അൽഹംദുലില്ലാഹ്, ഇതേപോലെ തുടരുക.',cgOkP:'{l} എന്നിവ കഴിഞ്ഞ 7 ദിവസവും തുടർച്ചയായി പാലിക്കുന്നുണ്ട്. അൽഹംദുലില്ലാഹ്, ഇതേപോലെ തുടരുക.',
cgOkN:'{l} തിരഞ്ഞെടുത്തത് മുതൽ തുടർച്ചയായി പാലിക്കുന്നുണ്ട്. അൽഹംദുലില്ലാഹ്, ഇതേപോലെ തുടരുക.',cgOkNP:'{l} എന്നിവ തിരഞ്ഞെടുത്തത് മുതൽ തുടർച്ചയായി പാലിക്കുന്നുണ്ട്. അൽഹംദുലില്ലാഹ്, ഇതേപോലെ തുടരുക.',
cgWn:'{x} കഴിഞ്ഞ 7 ദിവസത്തിൽ {n} ദിവസം മാത്രമേ പാലിച്ചിട്ടുള്ളൂ. സ്ഥിരമായി പാലിക്കാൻ ശ്രമിക്കുക.',cgWnD:'{x} കഴിഞ്ഞ {t} ദിവസത്തിൽ {n} ദിവസം മാത്രമേ പാലിച്ചിട്ടുള്ളൂ. സ്ഥിരമായി പാലിക്കാൻ ശ്രമിക്കുക.',
cgEr:'{l} തിരഞ്ഞെടുത്തിട്ടും ഇതുവരെ തുടങ്ങിയിട്ടില്ല. ഇത് തുടങ്ങുക.',cgErP:'{l} എന്നിവ തിരഞ്ഞെടുത്തിട്ടും ഇതുവരെ തുടങ്ങിയിട്ടില്ല. ഇവ തുടങ്ങുക.',
aW1:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു, ഗുണകരമായ മാറ്റവും പാലിച്ചു. ഇതാണ് ബോധപൂർവമായ ജീവിതം. അൽഹംദുലില്ലാഹ്, ഇത് തുടരുക.',
aW2:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാനായില്ല, എന്നാൽ ഗുണകരമായ മാറ്റം പാലിച്ചു.',
aW3:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു, എന്നാൽ ഗുണകരമായ മാറ്റം ({l}) പാലിച്ചില്ല.',
aW4:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാനായില്ല, ഗുണകരമായ മാറ്റവും ({l}) പാലിച്ചില്ല.',
aW5:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു, അൽഹംദുലില്ലാഹ്. അടുത്തതായി ഗുണകരമായ മാറ്റം തുടങ്ങുക: ഇന്നത്തെ ട്രാക്കിംഗിൽ “{x}” തിരഞ്ഞെടുക്കുക.',
aW5b:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിന്നു, അൽഹംദുലില്ലാഹ്. തിരഞ്ഞെടുത്ത “{x}” ഇന്ന് പാലിച്ചോ എന്ന് ഇന്നത്തെ ട്രാക്കിംഗിൽ രേഖപ്പെടുത്തുക.',
aW6:'തിന്മയിൽ നിന്ന് പരമാവധി വിട്ടുനിൽക്കാനായില്ല.',
aT:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ സാധ്യമാകുന്നത്ര പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. പോരായ്മ തിരുത്താൻ ശ്രമിക്കുക.'});
/* ---------- v6.0.0 texts (owner-approved Malayalam, 11 Dec 2026; English kept to the same meaning) ---------- */
Object.assign(L.ml,{
mgB:'ട്രാക്കിംഗ് രീതി',mgI:'ട്രാക്കിംഗിനെ കുറിച്ച് കൃത്യമായി അറിയാൻ',lbL:'ലേബൽ (ആവശ്യമെങ്കിൽ മാത്രം)',lbPh:'ഈ ശീലം ഓർക്കാൻ ഒരു വാക്ക്',lbT:'ലേബൽ',lbE:'ലേബൽ മാറ്റുക',lbSave:'സേവ് ചെയ്യുക',pdLb:'“മറ്റുള്ളവ” ശീലങ്ങളുടെ ലേബലുകൾ PDF-ൽ ഉൾപ്പെടുത്തുക',lbN:'“മറ്റുള്ളവ” എന്നതിൽ നിന്ന് ഒരു ശീലം തിരഞ്ഞെടുക്കുമ്പോൾ, ആവശ്യമെങ്കിൽ അത് ഓർക്കാൻ ഒരു ചെറിയ ലേബൽ കൊടുക്കാം (ഉദാ: “തെറ്റായ ശീലം 1 · ലേബൽ”). ഇത് പിന്നീട് ✎ അമർത്തി മാറ്റാം. ലേബൽ ഈ ഫോണിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്. PDF എടുക്കുമ്പോൾ ലേബൽ ഉൾപ്പെടുത്താൻ തിരഞ്ഞെടുത്താൽ മാത്രമേ അത് PDF-ൽ വരൂ.',gQ:'മുൻകൂട്ടി ചെയ്യുന്നതും പിന്നത്തേക്ക് നീട്ടിവെക്കുന്നതും നിസ്സാരമല്ല. ഖുർആൻ തന്നെ ഇക്കാര്യം ഓർമ്മിപ്പിക്കുന്നു:',gRead:'മനസ്സിലായി, ട്രാക്ക് ചെയ്യാം',lockS:'രാത്രി 8:30-ന് ഇന്നത്തെ ട്രാക്കിംഗ് തുടങ്ങാം.',
stgT:'ട്രാക്കിംഗ് ഘട്ടങ്ങൾ',stg1:'ഘട്ടം 1 · നമസ്കാരം',stg2:'ഘട്ടം 2 · തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ',stg3:'ഘട്ടം 3 · നല്ല ശീലങ്ങൾ വളർത്തൽ',
h1:'① നമസ്കാരം',h2:'② തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ',h3:'③ നല്ല ശീലങ്ങൾ വളർത്തൽ',hEv:'വിലയിരുത്തൽ',
s1Left:'നമസ്കാരം ഇനി {n} ദിവസം കൂടി പൂർണ്ണമായി നിർവഹിച്ചാൽ, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കലും നല്ല ശീലങ്ങൾ വളർത്തലും തുടങ്ങാം.',
s1Note:'ശ്രദ്ധിക്കുക: ഏതെങ്കിലും ഒരു ദിവസം ട്രാക്ക് ചെയ്യാതെ വിട്ടുപോയാൽ, അത് ഈ 7 ദിവസത്തെ തുടർച്ചയെ ബാധിക്കും.',
hNote:'ശ്രദ്ധിക്കുക: ഏതെങ്കിലും ഒരു ദിവസം ട്രാക്ക് ചെയ്യാതെ വിട്ടുപോയാൽ, അത് പരിശീലനത്തിലുള്ള ശീലങ്ങളുടെ 7 ദിവസത്തെ തുടർച്ചയെ ബാധിക്കും.',
firstH:'ആദ്യ ശീലം തിരഞ്ഞെടുക്കാം',startB:'ഇന്നത്തെ ട്രാക്കിംഗ് തുടങ്ങാം',
glink:'എങ്ങനെ ചെയ്യണമെന്ന് സംശയമുണ്ടോ? ഇവിടെ ക്ലിക്ക് ചെയ്യുക',
stTr:'പരിശീലനത്തിൽ',stRc:'വീണ്ടെടുക്കുന്നു',ofSeven:'7 ദിവസത്തിൽ {n}',
pkB:'ഒഴിവാക്കേണ്ട ശീലം ലിസ്റ്റിൽ നിന്ന് തിരഞ്ഞെടുക്കുക',pkG:'വളർത്തേണ്ട ശീലം ലിസ്റ്റിൽ നിന്ന് തിരഞ്ഞെടുക്കുക',pkSel:'ശീലം തിരഞ്ഞെടുക്കുക',
hbOther:'മറ്റുള്ളവ',pkStart:'ഇത് തുടങ്ങാം',more:'കൂടുതൽ വായിക്കുക',tmr:'നാളെ മുതൽ ഇവിടെ വിലയിരുത്തും.',
qB:'ഇന്ന് ഇതിലേക്കുള്ള പ്രേരണ വന്നപ്പോൾ എന്ത് ചെയ്തു?',oG:'അനന്തരഫലം ചിന്തിച്ച് പൂർണ്ണമായി മാറിനിന്നു',oY:'ചിന്തിച്ച് Delay ചെയ്തു, പക്ഷേ പിന്നീട് ചെയ്തുപോയി',oR:'ഒട്ടും ചിന്തിക്കാതെ ഉടൻ ചെയ്തുപോയി',
qG:'ഇന്ന് പാലിച്ചോ?',kept:'പാലിച്ചു',notKept:'ഇല്ല',
lapseWB:'⚠ വീഴ്ച വന്നു. ഇത് വീണ്ടും നിയന്ത്രണത്തിലാകുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.',lapseWG:'⚠ വീഴ്ച വന്നു. ഇത് വീണ്ടും ശീലമാകുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.',
ctHB:'നിയന്ത്രണത്തിലുള്ളവ',ctHG:'ശീലമായവ',ctQB:'നിയന്ത്രണത്തിലുള്ളവ എല്ലാം ഇന്നും പാലിച്ചോ?',ctQG:'ശീലമായവ എല്ലാം ഇന്നും പാലിച്ചോ?',ctK:'പാലിച്ചു',ctX:'ഒന്നിൽ വീഴ്ച',ctWhich:'ഏതിലാണ് വീഴ്ച വന്നത്?',
lkB:'{x}: {y} നിയന്ത്രണത്തിലായാൽ തുടങ്ങാം.',lkG:'{x}: {y} ശീലമായാൽ തുടങ്ങാം.',lkRB:'{x}: {y} വീണ്ടും നിയന്ത്രണത്തിലായാൽ തുടങ്ങാം.',lkRG:'{x}: {y} വീണ്ടും ശീലമായാൽ തുടങ്ങാം.',
addB:'+ മറ്റൊരു തെറ്റായ ശീലം ചേർക്കുക',addG:'+ മറ്റൊരു നല്ല ശീലം ചേർക്കുക',lockStage:'നമസ്കാരം 7 ദിവസം പൂർണ്ണമായാൽ ഈ ഭാഗം തുടങ്ങാം.',
hb_mobile:'മൊബൈൽ',hb_food:'ഭക്ഷണശീലം',hb_money:'പണം ചെലവഴിക്കൽ',hb_time:'സമയം ചെലവഴിക്കൽ',
hb_sleep:'ഉറക്കം',hb_hygiene:'ശുചിത്വം',hb_exercise:'വ്യായാമം',hb_study:'പഠനം',hb_speech:'സംസാരം',hb_service:'സേവനം',
hbOB:'തെറ്റായ ശീലം {n}',hbOG:'നല്ല ശീലം {n}',
hbd_mobile:'കേവല ആസ്വാദനത്തിന് വേണ്ടി മാത്രം മൊബൈൽ (ലാപ്ടോപ്പ്, കമ്പ്യൂട്ടർ എന്നിവ ഉൾപ്പെടെ) ഉപയോഗിക്കുന്നത്. പ്രത്യേകിച്ച് സോഷ്യൽ മീഡിയ, ഗെയിമിംഗ്, വീഡിയോ കാണൽ എന്നിവയിൽ സമയം ചെലവഴിച്ച്, ഈ ഉപകരണങ്ങൾ ജീവിതത്തിന്റെ നിയന്ത്രണം തന്നെ ഏറ്റെടുക്കുന്ന അവസ്ഥ.',
hbd_food:'ഭക്ഷണത്തെ കേവല ആസ്വാദനമായി കണ്ട്, രുചിക്ക് മാത്രം പ്രാധാന്യം നൽകി, ഉപ്പും മധുരവും കൊഴുപ്പുമെല്ലാം കൂടുതലുള്ള ഭക്ഷണപദാർത്ഥങ്ങൾ കഴിക്കുന്നത്. പ്രത്യേകിച്ച് ഇവ ഇടയ്ക്കിടെ കഴിച്ച് ആസക്തിയായി മാറുന്ന അവസ്ഥ.',
hbd_money:'ആവശ്യമില്ലെങ്കിൽ പോലും ആസ്വാദനത്തിനും മറ്റുള്ളവരുടെ അംഗീകാരത്തിനും വേണ്ടി പണം ചെലവഴിച്ച് സാധനങ്ങൾ വാങ്ങുന്നത്. പ്രത്യേകിച്ച് ഓൺലൈൻ ഷോപ്പിംഗിലും മറ്റും മാർക്കറ്റിംഗ് തന്ത്രങ്ങൾ തിരിച്ചറിയാതെ വാങ്ങിക്കൂട്ടുന്ന രീതി.',
hbd_time:'ജീവിതലക്ഷ്യം സാക്ഷാത്കരിക്കാൻ ഉപകരിക്കാത്ത കാര്യങ്ങളിൽ ഏർപ്പെട്ട് സമയം ചെലവഴിക്കുന്നത്. ഉദാഹരണത്തിന്, ആവശ്യത്തിലധികമുള്ള വിശ്രമവും വിനോദങ്ങളും, വാർത്താമാധ്യമങ്ങൾ ഏറെ സജീവമായ ഇക്കാലത്ത് അനാവശ്യ ചർച്ചകൾ അമിതമായി പിന്തുടരൽ തുടങ്ങിയവ.',
hbdOB:'മുകളിൽ പറഞ്ഞവയ്ക്ക് പുറമെ, അനന്തരഫലം ദോഷകരമാകുന്നതും നിയന്ത്രിക്കേണ്ടതുമായ ശീലങ്ങൾ ഇവിടെ ഉൾപ്പെടുത്താം. ഉദാഹരണത്തിന് ദേഷ്യം, ലഹരി വസ്തുക്കളുടെ ഉപയോഗം തുടങ്ങിയവ. ഇവ തെറ്റായ ശീലം 1, തെറ്റായ ശീലം 2 എന്നിങ്ങനെ ചേർക്കാം.',
hbd_sleep:'ഇശാക്ക് ശേഷം നേരത്തെ ഉറങ്ങി, സുബ്ഹി ബാങ്കിന് മുമ്പ് എഴുന്നേൽക്കുന്ന ശീലം. മാനസികവും ശാരീരികവുമായ ആരോഗ്യത്തിന് ആവശ്യമായ വിശ്രമം ലഭിക്കുന്നതോടൊപ്പം, ഓരോ ദിവസവും ഏറ്റവും ഉന്മേഷത്തോടെ ഉപയോഗപ്പെടുത്താൻ ഈ ശീലം അനിവാര്യമാണ്.',
hbd_hygiene:'ശരീരവും വസ്ത്രവും എപ്പോഴും വൃത്തിയായി സൂക്ഷിക്കുന്നത്. പ്രത്യേകിച്ച് രാവിലെയും രാത്രിയുമുള്ള ദന്തശുദ്ധി, ദിവസേനയുള്ള കുളി, വൃത്തിയുള്ള വസ്ത്രധാരണം, വീടും പരിസരവും വൃത്തിയായി സൂക്ഷിക്കൽ.',
hbd_exercise:'മാനസികവും ശാരീരികവുമായ ആരോഗ്യം നിലനിർത്താൻ ദിവസേനയുള്ള വ്യായാമം. നടത്തമോ മറ്റ് ലഘുവ്യായാമങ്ങളോ ചുരുങ്ങിയത് 20 മിനിറ്റെങ്കിലും ശീലമാക്കുക.',
hbd_study:'സ്രഷ്ടാവിന്റെ മാർഗദർശനമായ ഖുർആൻ പഠനം നിത്യജീവിതത്തിന്റെ ഭാഗമാക്കുക. അതോടൊപ്പം, വിദ്യാർത്ഥികൾ തങ്ങൾ പഠിക്കുന്ന മേഖലയിൽ കൂടുതൽ ആഴത്തിലുള്ള പഠനവും, മറ്റുള്ളവർ ചിന്താവികാസത്തിന് ആവശ്യമായ വായനയും ശീലമാക്കുക.',
hbd_speech:'കള്ളം, പരദൂഷണം, പരിഹാസം തുടങ്ങിയവ ഒഴിവാക്കി, സത്യസന്ധവും മാന്യവുമായ സംസാരം ശീലമാക്കുക. അങ്ങനെ ബന്ധങ്ങൾ സുദൃഢമാകുന്ന രീതിയിൽ സംസാരം നല്ലതാക്കിത്തീർക്കുക.',
hbd_service:'മറ്റുള്ളവരുടെ ആവശ്യങ്ങൾ കണ്ടറിഞ്ഞ് നിർവഹിക്കുക. പ്രഥമ പരിഗണന മാതാപിതാക്കൾക്ക്, തുടർന്ന് മറ്റ് കുടുംബാംഗങ്ങൾക്കും മറ്റുള്ളവർക്കും.',
hbdOG:'മുകളിൽ പറഞ്ഞവയ്ക്ക് പുറമെ, ജീവിതത്തിൽ വളർത്തിയെടുക്കേണ്ട ഗുണകരമായ ശീലങ്ങൾ ഇവിടെ ഉൾപ്പെടുത്താം. ഉദാഹരണത്തിന് സാമൂഹിക ക്ഷേമ പ്രവർത്തനങ്ങൾ, പരിസ്ഥിതി സംരക്ഷണം തുടങ്ങിയവ. ഇവ നല്ല ശീലം 1, നല്ല ശീലം 2 എന്നിങ്ങനെ ചേർക്കാം.',
stT:'{x} തുടങ്ങട്ടെ?',stM:'ഒരിക്കൽ തുടങ്ങിയാൽ ഇത് സ്ഥിരമായി നിങ്ങളുടെ ട്രാക്കിംഗിൽ ഉണ്ടാകും. പിന്നീട് ഒഴിവാക്കാൻ കഴിയില്ല. ഇന്ന് വിലയിരുത്തില്ല; നാളെ മുതൽ ട്രാക്കിംഗിൽ ചോദിക്കും.',stY:'തുടങ്ങുക',
wnT:'ഇപ്പോൾ തുടങ്ങണോ?',wn1:'“{x}” ഇപ്പോഴും പരിശീലനത്തിലാണ്. ഒരേ സമയം പല ശീലങ്ങൾ തുടങ്ങിയാൽ പിന്തുടരാൻ പ്രയാസമാകും. അത് സ്ഥിരമായ ശേഷം ഇത് തുടങ്ങുന്നതാണ് നല്ലത്.',
wn2B:'{x} ഇപ്പോൾ വീണ്ടെടുക്കലിലാണ്. അത് വീണ്ടും നിയന്ത്രണത്തിലായ ശേഷം പുതിയത് തുടങ്ങുന്നതാണ് നല്ലത്.',wn2G:'{x} ഇപ്പോൾ വീണ്ടെടുക്കലിലാണ്. അത് വീണ്ടും ശീലമായ ശേഷം പുതിയത് തുടങ്ങുന്നതാണ് നല്ലത്.',
wLater:'പിന്നീട് തുടങ്ങാം',wAny:'എന്നാലും തുടങ്ങുക',
sgT:'അടുത്ത ഘട്ടം തുടങ്ങാം',sgM:'അൽഹംദുലില്ലാഹ്, നമസ്കാരം 7 ദിവസം പൂർണ്ണം. ഇനി തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കലും നല്ല ശീലങ്ങൾ വളർത്തലും ഒരുമിച്ച് തുടങ്ങാം.',cont:'തുടരുക',
c7T:'7 ദിവസം തുടർച്ചയായി!',c7B:'“{x}” പൂർണ്ണമായി നിയന്ത്രിക്കാൻ സാധിച്ചോ?',c7G:'“{x}” ശീലമാക്കാൻ സാധിച്ചോ?',c7Y:'അതെ, അൽഹംദുലില്ലാഹ്',c7N:'ഇല്ല, തുടരാം',
ctdTB:'{x} നിയന്ത്രണത്തിലായി',ctdTG:'{x} ശീലമായി',ctdM:'ഇനി ദിവസവും ഒരു ടാപ്പിൽ നിരീക്ഷിക്കും.',ctdN:'അടുത്തത്: {x}.',
lpT:'ഒരു വീഴ്ച പരാജയമല്ല',lpB:'“{x}” പരിശീലനത്തിലേക്ക് തിരികെ മാറി. നാളെ മുതൽ വീണ്ടും നിയന്ത്രണത്തിലാക്കാം. അത് കഴിയുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.',lpG:'“{x}” പരിശീലനത്തിലേക്ക് തിരികെ മാറി. നാളെ മുതൽ വീണ്ടും ശീലമാക്കാം. അത് കഴിയുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.',
svLine:'നാളെ ഓരോ പ്രേരണയിലും ഒരു Pause (നിർത്തൽ).',savedAt:'സേവ് ചെയ്തത്: {t}',
wUn2:'ഇന്നലെ ട്രാക്ക് ചെയ്യാത്തതിനാൽ, 7 ദിവസത്തെ തുടർച്ചയ്ക്കായി വീണ്ടും ആദ്യം മുതൽ തുടങ്ങേണ്ടതുണ്ട്. ഇനി ഒരു ദിവസവും മുടങ്ങാതെ ട്രാക്ക് ചെയ്യാം.',
iS1ok:'ഇപ്പോൾ നമസ്കാരം {n} / 7 ദിവസം പൂർണ്ണമായി നിർവഹിച്ചു. ഇനി {m} ദിവസം കൂടി പൂർണ്ണമായാൽ, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കലും നല്ല ശീലങ്ങൾ വളർത്തലും തുടങ്ങാം.',
iS1re:'ഇന്നലെ നമസ്കാരം പൂർണ്ണമാകാത്തതിനാൽ, 7 ദിവസത്തെ തുടർച്ചയ്ക്കായി ഇനി ആദ്യം മുതൽ തുടങ്ങേണ്ടതുണ്ട്. പ്രതീക്ഷയോടെ ശ്രമിക്കാം.',
iMissImp:'നമസ്കാരം സമയം നിർണയിക്കപ്പെട്ട നിർബന്ധ ബാധ്യതയാണ്. നാളെ മുതൽ ഒരു നമസ്കാരവും വിട്ടുപോകാതിരിക്കാൻ പ്രത്യേകം ശ്രദ്ധിക്കുക.',
iLock:'തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കലും നല്ല ശീലങ്ങൾ വളർത്തലും: നമസ്കാരം 7 ദിവസം പൂർണ്ണമായാൽ തുടങ്ങാം.',iFirst2:'ഇന്നത്തെ ട്രാക്കിംഗിൽ ആദ്യ ശീലം തിരഞ്ഞെടുക്കാം.',
iCtB:'നിയന്ത്രണത്തിലുള്ളവ: {l}',iCtG:'ശീലമായവ: {l}',
iBall:'ഇന്നലെ എല്ലാ പ്രേരണകളിലും അനന്തരഫലം ചിന്തിച്ച് പൂർണ്ണമായി മാറിനിന്നു. അൽഹംദുലില്ലാഹ്.',
iBy:'{x} ഭാഗികമായി പിടിച്ചുനിൽക്കാനായി. ഇതൊരു പുരോഗതിയാണ്. അടുത്ത തവണ പൂർണ്ണമായി മാറിനിൽക്കാൻ പരമാവധി ശ്രമിക്കുക.',
iBr:'{x} ഒട്ടും Pause ചെയ്യാനായില്ല. അടുത്ത തവണ പ്രേരണ വരുമ്പോൾ പരമാവധി ശ്രമിക്കുക. മനസ്സിനോട് പറയുക: “ഇപ്പോൾ ഞാൻ ചെയ്യുന്നില്ല. അത്ര നിർബന്ധമാണെങ്കിൽ പിന്നീട് ആകാം.”',
iLpB:'{x} വീഴ്ച വന്നു. ഒരു വീഴ്ച പരാജയമല്ല. ഇനി മുതൽ വീണ്ടും നിയന്ത്രണത്തിലാക്കാം.',iLpG:'{x} വീഴ്ച വന്നു. ഒരു വീഴ്ച പരാജയമല്ല. ഇനി മുതൽ വീണ്ടും ശീലമാക്കാം.',
iGall:'ഇന്നലെ എല്ലാ നല്ല ശീലങ്ങളും പാലിച്ചു. അൽഹംദുലില്ലാഹ്.',
iGno:'{n} പാലിച്ചില്ല. അടുത്ത തവണ മാറ്റിവെക്കൽ ചിന്തയെ തരണം ചെയ്ത്, പരമാവധി ചെയ്യാൻ ശ്രമിക്കുക. മനസ്സിനോട് പറയുക: “ഇപ്പോൾ ഞാൻ എന്തായാലും തുടങ്ങുന്നു. പോരായ്മകളുണ്ടെങ്കിൽ പിന്നീട് പരിഹരിക്കാം.”',
iOkAll:'ഇതാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. അൽഹംദുലില്ലാഹ്, ഇത് തുടരുക.',
iFixAll:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ സാധ്യമാകുന്നത്ര പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. പോരായ്മകൾ തിരുത്തി, നാളെ മുതൽ കൂടുതൽ മെച്ചപ്പെടുത്താൻ ശ്രമിക്കുക.',
pSub:'ഓരോ ദിവസവും 5 നമസ്കാരത്തിൽ എത്രയെണ്ണം',lgPr:'നമസ്കരിച്ചത്',lgMa:'ശരിയായ രീതി',lgMo:'ശരിയായ പ്രേരണ',
pRun:'നമസ്കാരം പൂർണ്ണമായി നിർവഹിച്ച തുടർച്ചയായ ദിവസങ്ങൾ: {n}',pLockM:'നമസ്കാരം 7 ദിവസം പൂർണ്ണമായാൽ തുടങ്ങാം. ഇനി {n} ദിവസം കൂടി.',
hsT:'ശീലങ്ങളുടെ നില',wwT:'ആഴ്ച തിരിച്ച്',ddT:'ദിവസം തിരിച്ച്',ddN:'കഴിഞ്ഞ {n} ദിവസം',
ctDaysB:'നിയന്ത്രണത്തിലായിട്ട് {n} ദിവസം',ctTodB:'ഇന്ന് നിയന്ത്രണത്തിലായി',ctTodG:'ഇന്ന് ശീലമായി',ctDaysG:'ശീലമായിട്ട് {n} ദിവസം',unk:'{n} ദിവസം ട്രാക്ക് ചെയ്യാത്തതിനാൽ അന്നത്തെ നില അറിയില്ല',
rcDays:'വീണ്ടെടുക്കുന്നു · വീഴ്ച വന്നിട്ട് {n} ദിവസം',trDays:'പരിശീലനത്തിൽ · 7 ദിവസത്തിൽ {n}',tmrS:'നാളെ മുതൽ വിലയിരുത്തും',
lgBg:'പൂർണ്ണമായി മാറിനിന്നു',lgBy:'Delay ചെയ്തു',lgBr:'Pause (നിർത്തൽ) ചെയ്യാനായില്ല',lgGg:'പാലിച്ചു',lgGr:'പാലിച്ചില്ല',
totT:'മൊത്തം നില: ആഴ്ചക്രമത്തിൽ',totA:'തുടക്കത്തിൽ',totA2:'ആദ്യ 7 ദിവസം',totB:'ഇപ്പോൾ',totB2:'കഴിഞ്ഞ 7 ദിവസം',
tot1:'7 ദിവസം പൂർത്തിയാകുമ്പോൾ വിലയിരുത്തൽ തുടങ്ങും (ഇനി {n} ദിവസം)',tot2:'14 ദിവസം ആകുമ്പോൾ താരതമ്യം തുടങ്ങും (ഇനി {n} ദിവസം)',
totUp:'↗ {n}% മെച്ചപ്പെട്ടു',totDn:'↘ {n}% കുറഞ്ഞു',totEq:'→ മാറ്റമില്ല',wkN:'ആഴ്ച {n}',
rpTitle:'പുരോഗതി സംഗ്രഹം',
g1h:'പ്രൊഫൈൽ',g1p:'ആദ്യം പ്രൊഫൈൽ സൃഷ്ടിക്കുക. ഓരോ വ്യക്തിക്കും വേറെ പ്രൊഫൈൽ.',
g2h:'സമയം',g2p:'രാത്രി 8:30 മുതൽ 11:59 വരെ മാത്രം ട്രാക്ക് ചെയ്യാം. അന്നത്തേത് അന്നുതന്നെ ചെയ്യുക, പിന്നീട് ചേർക്കാനാവില്ല.',
g3h:'ട്രാക്കിംഗ്',g3p:'നമസ്കാരം, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ, നല്ല ശീലങ്ങൾ വളർത്തൽ എന്നിങ്ങനെ ഘട്ടം ഘട്ടമായാണ് ട്രാക്കിംഗ്. വിശദമായ രീതി ട്രാക്ക് ടാബിലെ “ട്രാക്കിംഗ് രീതി” ബട്ടണിൽ കാണാം.',
g4h:'സേവ്',g4p:'സേവ് ചെയ്താൽ ലോക്ക് ആകും, പിന്നെ മാറ്റാനാവില്ല.',
g5h:'ഇന്നലെ',g5p:'രാത്രി 8:30-ന് ശേഷം ആദ്യം ഇന്നലത്തെ ഒരു ചെറിയ വിലയിരുത്തൽ കാണിക്കും.',
g6h:'ഫലവും ബാക്കപ്പും',g6p:'പുരോഗതിയിൽ നിങ്ങളുടെ വളർച്ച കാണാം, PDF എടുക്കാം. ഫോൺ മാറുന്നതിന് മുമ്പ് പ്രൊഫൈലിൽ നിന്ന് ബാക്കപ്പ് എടുക്കുക.',
close:'അടയ്ക്കുക'});
Object.assign(L.en,{
mgB:'Tracking method',mgI:'To understand tracking clearly',lbL:'Label (only if you want)',lbPh:'A word to remember this habit',lbT:'Label',lbE:'Change label',lbSave:'Save',pdLb:'Include the labels of “Other” habits in the PDF',lbN:'When you choose a habit from “Other”, you can give it a short label to remember it by, if you wish (e.g. “Bad habit 1 · label”). You can change it later with ✎. The label is kept only on this phone, and it appears in the PDF only if you choose to include it.',gQ:'What we do now and what we put off are not small matters. The Qur\'an itself reminds us of this:',gRead:'Understood, continue tracking',lockS:'Today’s tracking begins at 8:30 PM.',lockIn:'{h} h {m} min to go',
stgT:'Tracking stages',stg1:'Stage 1 · Prayer',stg2:'Stage 2 · Staying away from wrongdoing',stg3:'Stage 3 · Building good habits',
h1:'① Prayer',h2:'② Staying away from wrongdoing',h3:'③ Building good habits',hEv:'Overall',
s1Left:'Complete your prayers fully for {n} more days, and you can begin staying away from wrongdoing and building good habits.',
s1Note:'Note: missing even one day of tracking breaks this 7-day count.',
hNote:'Note: missing even one day of tracking breaks the 7-day count of the habits in training.',
firstH:'Choose your first habit',startB:'Start today’s tracking',glink:'Not sure how to do this? Tap here',
stTr:'In training',stRc:'Recovering',ofSeven:'{n} of 7 days',
pkB:'Choose a habit to give up',pkG:'Choose a habit to build',pkSel:'Choose a habit',
hbOther:'Other',pkStart:'Start this',more:'Read more',tmr:'This will be reviewed here from tomorrow.',
qB:'When the urge came today, what did you do?',oG:'Thought of the consequence and stayed fully away',oY:'Thought and delayed, but gave in later',oR:'Gave in at once, without any thought',
qG:'Did you keep it today?',kept:'Kept',notKept:'Not kept',
lapseWB:'⚠ There was a lapse. The next habit in the list cannot begin until this one is back under control.',lapseWG:'⚠ There was a lapse. The next habit in the list cannot begin until this one is established again.',
ctHB:'Under control',ctHG:'Established',ctQB:'Did you keep all of these today?',ctQG:'Did you keep all of these today?',ctK:'All kept',ctX:'Lapsed in one',ctWhich:'Which one lapsed?',
lkB:'{x}: begins once {y} is under control.',lkG:'{x}: begins once {y} is established.',lkRB:'{x}: begins once {y} is back under control.',lkRG:'{x}: begins once {y} is established again.',
addB:'+ Add another bad habit',addG:'+ Add another good habit',lockStage:'This stage begins after 7 days of complete prayer.',
hb_mobile:'Mobile use',hb_food:'Eating habits',hb_money:'Spending money',hb_time:'Spending time',
hb_sleep:'Sleep',hb_hygiene:'Hygiene',hb_exercise:'Exercise',hb_study:'Learning',hb_speech:'Speech',hb_service:'Service',
hbOB:'Bad habit {n}',hbOG:'Good habit {n}',
hbd_mobile:'Using the phone (and the laptop or computer) purely for entertainment, especially social media, games and videos, to the point where these devices take control of one’s life.',
hbd_food:'Treating food as mere pleasure and choosing it for taste alone, eating foods high in salt, sugar and fat, especially when eating them often turns into a craving.',
hbd_money:'Buying things for pleasure or for the approval of others, even when they are not needed, especially piling up purchases online without seeing through marketing tactics.',
hbd_time:'Spending time on things that do nothing to fulfil the purpose of life: for example, more rest and entertainment than one needs, or, in today’s news-saturated world, following needless debates far too closely, and the like.',
hbdOB:'Any other habit with harmful consequences that needs to be controlled can be added here, such as anger or the use of intoxicants. These are added as Bad habit 1, Bad habit 2, and so on.',
hbd_sleep:'The habit of sleeping early after Isha and rising before the call to Fajr. It brings the rest that mental and physical health need, and it is essential for using each day with full energy.',
hbd_hygiene:'Keeping body and clothing clean at all times, especially brushing your teeth morning and night, bathing daily, dressing cleanly, and keeping your home and surroundings clean.',
hbd_exercise:'Daily exercise to maintain mental and physical health. Make walking or other light exercise a habit, for at least 20 minutes a day.',
hbd_study:'Make the study of the Quran, the Creator’s guidance, part of daily life. Alongside it, students should study their own field in greater depth, and others should make a habit of reading that broadens their thinking.',
hbd_speech:'Avoid lying, backbiting, mockery and the like, and make honest, respectful speech a habit, so that your words strengthen your relationships.',
hbd_service:'Notice what others need and meet those needs: parents first, then other family members, and then others.',
hbdOG:'Any other beneficial habit worth building can be added here, such as social welfare work or care for the environment. These are added as Good habit 1, Good habit 2, and so on.',
stT:'Start {x}?',stM:'Once started, it stays in your tracking permanently and cannot be removed. It will not be reviewed today; tracking will ask about it from tomorrow.',stY:'Start',
wnT:'Start now?',wn1:'“{x}” is still in training. Taking on several habits at once makes them hard to keep up. It is better to start this one once that one is steady.',
wn2B:'{x} is currently in recovery. It is better to start something new once it is back under control.',wn2G:'{x} is currently in recovery. It is better to start something new once it is established again.',
wLater:'Later',wAny:'Start anyway',
sgT:'The next stage can begin',sgM:'Alhamdulillah, 7 days of complete prayer. You can now begin staying away from wrongdoing and building good habits, side by side.',cont:'Continue',
c7T:'7 days in a row!',c7B:'Do you now have “{x}” fully under control?',c7G:'Has “{x}” become a habit?',c7Y:'Yes, alhamdulillah',c7N:'Not yet, keep going',
ctdTB:'{x} is now under control',ctdTG:'{x} is now a habit',ctdM:'From now on, it is checked each day with a single tap.',ctdN:'Next: {x}.',
lpT:'A single lapse is not failure',lpB:'“{x}” is back in training. From tomorrow, let us bring it back under control. Until then, the next habit in the list cannot begin.',lpG:'“{x}” is back in training. From tomorrow, let us make it a habit again. Until then, the next habit in the list cannot begin.',
svLine:'Tomorrow, a Pause with every urge.',savedAt:'Saved at {t}',
wUn2:'Because yesterday was not tracked, the 7-day count starts over. Let us track every day from now on, without a break.',
iS1ok:'You have now completed your prayers fully on {n} of 7 days. {m} more such days, and you can begin staying away from wrongdoing and building good habits.',
iS1re:'Because yesterday’s prayers were not complete, the 7-day count starts over. Let us keep trying, with hope.',
iMissImp:'Prayer is an obligation bound to fixed times. From tomorrow, take special care not to miss a single prayer.',
iLock:'Staying away from wrongdoing and building good habits: these begin after 7 days of complete prayer.',iFirst2:'You can choose your first habit in today’s tracking.',
iCtB:'Under control: {l}',iCtG:'Established: {l}',
iBall:'Yesterday, with every urge, you thought of the consequence and stayed fully away. Alhamdulillah.',
iBy:'With {e}, you held back in part. That is progress. Next time, try your best to stay away fully.',
iBr:'With {e}, there was no Pause at all. Next time the urge comes, try your very best. Tell yourself: “I am not doing it now. If it really matters, it can wait.”',
iLpB:'There was a lapse in {e}. A single lapse is not failure. From now on, let us bring it back under control.',iLpG:'There was a lapse in {e}. A single lapse is not failure. From now on, let us make it a habit again.',
iGall:'Yesterday you kept all your good habits. Alhamdulillah.',
iGno:'{e} was not kept. Next time, overcome the urge to put it off, and do as much as you can. Tell yourself: “I am starting now, no matter what. Any shortcomings can be fixed later.”',
iOkAll:'This is a purposeful life. Alhamdulillah. Keep it up.',
iFixAll:'A purposeful life is one that follows the Creator’s guidance as far as possible. Correct the shortcomings, and try to do better from tomorrow.',
iPrOk:'Congratulations! Yesterday you offered all {n} prayers on time, in the right way, and for the Creator’s acceptance.',iPrMot:'Carry out your other responsibilities in life in the same way, seeking the Creator’s acceptance.',
iPrDone:'Yesterday you offered all {n} prayers.',iMan:'{l} was not on time or not in the right way.',iManP:'{l} were not on time or not in the right way.',iMot:'{l} was not offered for the Creator’s acceptance.',iMotP:'{l} were not offered for the Creator’s acceptance.',
iMiss:'Yesterday you missed {l}.',iMissP:'Yesterday you missed {l}.',iMissAll:'Yesterday you missed all {n} prayers.',
wUn:'Yesterday was not tracked. Take a moment to reflect on today, and record it honestly.',
pSub:'How many of the 5 prayers, day by day',lgPr:'Prayed',lgMa:'Right manner',lgMo:'Right motive',
pRun:'Days in a row with complete prayer: {n}',pLockM:'These begin after 7 days of complete prayer. {n} more days to go.',
hsT:'Habit status',wwT:'By week',ddT:'By day',ddN:'Last {n} days',
ctDaysB:'Under control for {n} days',ctTodB:'Under control from today',ctTodG:'Established from today',ctDaysG:'Established for {n} days',unk:'Status unknown for {n} days, as they were not tracked',
rcDays:'Recovering · {n} days since the lapse',trDays:'In training · {n} of 7 days',tmrS:'Reviewed from tomorrow',
lgBg:'Stayed fully away',lgBy:'Delayed',lgBr:'No Pause',lgGg:'Kept',lgGr:'Not kept',
totT:'Overall, week by week',totA:'At the start',totA2:'First 7 days',totB:'Now',totB2:'Last 7 days',
tot1:'The review begins after 7 days ({n} more days)',tot2:'The comparison begins at 14 days ({n} more days)',
totUp:'↗ {n}% better',totDn:'↘ {n}% lower',totEq:'→ No change',wkN:'Week {n}',
restOpt:'Exempt',restShort:'Exempt',rR:'Exempt',restL:'Exempt days',
s_progress:'Review your consistency and growth.',rpTitle:'Progress summary',
g1h:'Profile',g1p:'Start by creating a profile. Each person needs a separate profile.',
g2h:'Time',g2p:'Tracking is open only from 8:30 PM to 11:59 PM. Record each day on the same day; it cannot be added later.',
g3h:'Tracking',g3p:'Tracking moves in three stages: prayer, staying away from wrongdoing, and building good habits. The full method is explained under “How tracking works” in the Track tab.',
g4h:'Save',g4p:'Once saved, the day is locked and cannot be changed.',
g5h:'Yesterday',g5p:'After 8:30 PM, a short review of yesterday is shown first.',
g6h:'Results and backup',g6p:'Follow your growth in Progress and download it as a PDF. Before changing phones, take a backup from Profile.',
eName:'Please enter a name.',eGender:'Please select a gender.',jxL:'Could not join the congregation for a valid reason',
pdfErr:'The “From” date cannot be after the “To” date.',pdfNone:'No days have been tracked yet.',impDone:'Import complete. New days: {d} · Updated days: {u}',
close:'Close'});
/* the "How tracking works" guide: paragraphs per section (HTML built by mgSec) */
/* v6.0.2: Insight texts, clearer and conversational, without repetition */
Object.assign(L.ml,{iPrMot:'ഇതുപോലെ ജീവിതത്തിലെ മറ്റ് ഉത്തരവാദിത്തങ്ങളും ലക്ഷ്യാധിഷ്ഠിതമായി നിറവേറ്റുക.',
iMissImp:'നാളെ മുതൽ ഒരു നമസ്കാരവും വിട്ടുപോകാതിരിക്കാൻ പ്രത്യേകം ശ്രദ്ധിക്കുക.',
iS1ok:'ഇപ്പോൾ {n} / 7 ദിവസം നമസ്കാരം പൂർണ്ണമായി നിർവഹിച്ചു. ഇനി {m} ദിവസം കൂടി ഇങ്ങനെയായാൽ, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കലും നല്ല ശീലങ്ങൾ വളർത്തലും തുടങ്ങാം.',
wUn2:'ഇന്നലെ ട്രാക്ക് ചെയ്യാത്തതിനാൽ, 7 ദിവസത്തെ തുടർച്ചയ്ക്കായി വീണ്ടും ആദ്യം മുതൽ തുടങ്ങേണ്ടതുണ്ട്. ഇനി ഒരു ദിവസവും മുടക്കരുത്.',
iFixAll:'സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ സാധ്യമാകുന്നത്ര പാലിക്കുന്നതാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം. പോരായ്മകൾ തിരുത്തി, നാളെ മുതൽ കൂടുതൽ മെച്ചപ്പെടുത്താൻ ശ്രമിക്കുക.',
iBr:'{x} ഒട്ടും Pause (നിർത്തൽ) ചെയ്യാനായില്ല. അടുത്ത തവണ പ്രേരണ വരുമ്പോൾ പരമാവധി ശ്രമിക്കുക.',
iGno:'{n} പാലിച്ചില്ല. അടുത്ത തവണ മാറ്റിവെക്കൽ ചിന്തയെ തരണം ചെയ്ത്, പരമാവധി ചെയ്യാൻ ശ്രമിക്കുക.'});
Object.assign(L.en,{iPrMot:'Carry out your other responsibilities in life with the same purpose.',
iMissImp:'From tomorrow, take special care not to miss a single prayer.',
iS1ok:'You have now completed your prayers fully on {n} of 7 days. {m} more such days, and you can begin staying away from wrongdoing and building good habits.',
wUn2:'Because yesterday was not tracked, the 7-day count starts over. From now on, do not miss a single day.',
iFixAll:'A purposeful life means following the Creator’s guidance as far as possible. Correct the shortcomings, and try to do better from tomorrow.',
iBr:'With {e}, there was no Pause at all. Next time the urge comes, try your very best.',
iGno:'{e} was not kept. Next time, overcome the urge to put it off, and do as much as you can.'});
/* v6.0.3: Spending time, examples */
Object.assign(L.ml,{hbd_time:'ജീവിതലക്ഷ്യം സാക്ഷാത്കരിക്കാൻ ഉപകരിക്കാത്ത കാര്യങ്ങളിൽ ഏർപ്പെട്ട് സമയം വെറുതെ കളയുന്നത്. ഉദാഹരണത്തിന്, ആവശ്യത്തിലധികമുള്ള ഉറക്കവും വിശ്രമവും വിനോദങ്ങളും, അതുപോലെ ലക്ഷ്യമില്ലാത്ത കറക്കവും യാത്രകളും, കേവലം നേരം പോക്കിനായുള്ള കൂട്ടുകൂടൽ തുടങ്ങിയവ.'});
Object.assign(L.en,{hbd_time:'Wasting time on things that do nothing to fulfil the purpose of life: for example, more sleep, rest and entertainment than one needs, aimless outings and trips, and spending time with others just to pass the time.'});
/* v6.0.4: final deep-check texts */
Object.assign(L.ml,{g3p:'നമസ്കാരം, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ, നല്ല ശീലങ്ങൾ വളർത്തൽ എന്നിങ്ങനെ ഘട്ടം ഘട്ടമായാണ് ട്രാക്കിംഗ്. വിശദമായ രീതി ട്രാക്ക് ടാബിലെ “ട്രാക്കിംഗ് രീതി” ബട്ടണിൽ ക്ലിക്ക് ചെയ്ത് വായിക്കുക.',
iaHint:'വീണ്ടും കാണാൻ ക്ലിക്ക് ചെയ്യുക',ctdM:'ഇനി ദിവസവും ഒറ്റ ക്ലിക്കിൽ നിരീക്ഷിക്കും.',
wGo:'ഇന്നത്തെ ട്രാക്കിംഗ് തുടങ്ങാം',
hbOB:'മറ്റൊരു തെറ്റായ ശീലം {n}',hbOG:'മറ്റൊരു നല്ല ശീലം {n}',
hbdOB:'മൊബൈൽ, ഭക്ഷണശീലം തുടങ്ങി പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, അനന്തരഫലം ദോഷകരമാകുന്നതും മാറ്റാൻ ആഗ്രഹിക്കുന്നതുമായ ഏതൊരു ശീലവും. ഉദാഹരണത്തിന് ദേഷ്യം, ലഹരി വസ്തുക്കളുടെ ഉപയോഗം തുടങ്ങിയവ. ഇവ മറ്റൊരു തെറ്റായ ശീലം 1, 2 എന്നിങ്ങനെയാണ് ചേർക്കുക. ഇതിന്റെ കൂടെ ആവശ്യമെങ്കിൽ ലേബലും ചേർക്കാം.',
hbdOG:'ഉറക്കം, ശുചിത്വം തുടങ്ങി പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, ജീവിതത്തിൽ വളർത്തിയെടുക്കാൻ ആഗ്രഹിക്കുന്ന ഏതൊരു ഗുണകരമായ ശീലവും. ഉദാഹരണത്തിന് സാമൂഹിക ക്ഷേമ പ്രവർത്തനങ്ങൾ, പരിസ്ഥിതി സംരക്ഷണം തുടങ്ങിയവ. ഇവ മറ്റൊരു നല്ല ശീലം 1, 2 എന്നിങ്ങനെയാണ് ചേർക്കുക. ഇതിന്റെ കൂടെ ആവശ്യമെങ്കിൽ ലേബലും ചേർക്കാം.',
hbdOB2:'മൊബൈൽ, ഭക്ഷണശീലം തുടങ്ങി ലിസ്റ്റിൽ പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, നിങ്ങൾ സ്വയം ചേർത്ത ഒരു തെറ്റായ ശീലം. അനന്തരഫലം ദോഷകരമായതിനാൽ, ഇതിലേക്കുള്ള പ്രേരണ വരുമ്പോൾ Pause (നിർത്തൽ) ചെയ്ത് പരമാവധി വിട്ടുനിൽക്കാൻ ശ്രമിക്കുക. ✎ ക്ലിക്ക് ചെയ്ത് ആവശ്യമെങ്കിൽ ലേബൽ ചേർക്കുകയോ മാറ്റുകയോ ചെയ്യാം.',
hbdOG2:'ഉറക്കം, ശുചിത്വം തുടങ്ങി ലിസ്റ്റിൽ പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, നിങ്ങൾ സ്വയം ചേർത്ത ഒരു നല്ല ശീലം. “നാളെ ചെയ്യാം” എന്ന് മാറ്റിവെക്കാതെ, പരമാവധി ഇന്ന് തന്നെ ചെയ്ത് ഇത് ശീലമാക്കാൻ ശ്രമിക്കുക. ✎ ക്ലിക്ക് ചെയ്ത് ആവശ്യമെങ്കിൽ ലേബൽ ചേർക്കുകയോ മാറ്റുകയോ ചെയ്യാം.',
lbN:'“മറ്റുള്ളവ” എന്നതിൽ നിന്ന് ഒരു ശീലം തിരഞ്ഞെടുക്കുമ്പോൾ, ആവശ്യമെങ്കിൽ അത് ഓർക്കാൻ ഒരു ചെറിയ ലേബൽ കൊടുക്കാം (ഉദാ: “മറ്റൊരു തെറ്റായ ശീലം 1 · ദേഷ്യം”). ഇത് പിന്നീട് ✎ ക്ലിക്ക് ചെയ്ത് മാറ്റാം. ലേബൽ ഈ ഫോണിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്. PDF എടുക്കുമ്പോൾ ലേബൽ ഉൾപ്പെടുത്താൻ തിരഞ്ഞെടുത്താൽ മാത്രമേ അത് PDF-ൽ വരൂ.',
lbNG:'“മറ്റുള്ളവ” എന്നതിൽ നിന്ന് ഒരു ശീലം തിരഞ്ഞെടുക്കുമ്പോൾ, ആവശ്യമെങ്കിൽ അത് ഓർക്കാൻ ഒരു ചെറിയ ലേബൽ കൊടുക്കാം (ഉദാ: “മറ്റൊരു നല്ല ശീലം 1 · വായന”). ഇത് പിന്നീട് ✎ ക്ലിക്ക് ചെയ്ത് മാറ്റാം. ലേബൽ ഈ ഫോണിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്. PDF എടുക്കുമ്പോൾ ലേബൽ ഉൾപ്പെടുത്താൻ തിരഞ്ഞെടുത്താൽ മാത്രമേ അത് PDF-ൽ വരൂ.',
ctK:'പാലിച്ചു',ctX:'വീഴ്ച പറ്റി',ctWhich:'ഏതിലൊക്കെയാണ് വീഴ്ച വന്നത്?',
pkNo:'വേണ്ട',mgOk:'മനസ്സിലായി',gDone:'മനസ്സിലായി'});
Object.assign(L.en,{g3p:'Tracking moves in three stages: prayer, staying away from wrongdoing, and building good habits. To read the full method, click the “Tracking method” button in the Track tab.',
iaHint:'Click to replay',glink:'Not sure how to do this? Click here',ctdM:'From now on, it is checked each day with a single click.',
wGo:'Start today’s tracking',
hbOB:'Other bad habit {n}',hbOG:'Other good habit {n}',
hbdOB:'Besides the habits named in the list, such as mobile use and eating habits, any habit with harmful consequences that you want to change. For example, anger or the use of intoxicants. These are added as Other bad habit 1, 2, and so on, and you can add a label to them if you wish.',
hbdOG:'Besides the habits named in the list, such as sleep and hygiene, any beneficial habit you want to build in your life. For example, social welfare work or care for the environment. These are added as Other good habit 1, 2, and so on, and you can add a label to them if you wish.',
hbdOB2:'Besides the habits named in the list, such as mobile use and eating habits, this is a bad habit you added yourself. Because its consequences are harmful, when the urge comes, Pause and stay away from it as best you can. Click ✎ to add or change a label if you wish.',
hbdOG2:'Besides the habits named in the list, such as sleep and hygiene, this is a good habit you added yourself. Do not put it off until tomorrow; do as much as you can today, and make it a habit. Click ✎ to add or change a label if you wish.',
lbN:'When you choose a habit from “Other”, you can give it a short label to remember it by, if you wish (e.g. “Other bad habit 1 · anger”). You can change it later by clicking ✎. The label is kept only on this phone, and it appears in the PDF only if you choose to include it.',
lbNG:'When you choose a habit from “Other”, you can give it a short label to remember it by, if you wish (e.g. “Other good habit 1 · reading”). You can change it later by clicking ✎. The label is kept only on this phone, and it appears in the PDF only if you choose to include it.',
ctK:'Kept',ctX:'Lapsed',ctWhich:'Which ones lapsed?',
pkNo:'Cancel',mgOk:'Understood',gDone:'Understood'});
/* v6.0.5: 7-day confirmation, conversational */
Object.assign(L.ml,{c7T:'7 ദിവസം തുടർച്ചയായി! അൽഹംദുലില്ലാഹ്',
c7B:'{x} നിന്ന് 7 ദിവസവും പൂർണ്ണമായി മാറിനിൽക്കാനായി. ഇപ്പോൾ ഇത് പൂർണ്ണ നിയന്ത്രണത്തിലായി എന്ന് നിങ്ങൾക്ക് തോന്നുന്നുണ്ടോ?',
c7G:'{n} 7 ദിവസവും പാലിക്കാനായി. ഇപ്പോൾ ഇത് പൂർണ്ണമായി ശീലമായി എന്ന് നിങ്ങൾക്ക് തോന്നുന്നുണ്ടോ?',
c7Y:'അതെ',c7N:'ഇല്ല',c7Ya:'എങ്കിൽ ഇനി ദിവസവും ഒറ്റ ക്ലിക്കിൽ നോക്കിയാൽ മതി.',c7Yn:' അടുത്തതായി “{x}” തുടങ്ങാം.',
c7NB:'എങ്കിൽ നമുക്ക് പരിശീലനം തുടരാം. നിയന്ത്രണത്തിലായി എന്ന് ഉറപ്പാകുന്നത് വരെ ദിവസവും ഇത് ചോദിക്കാം.',
c7NG:'എങ്കിൽ നമുക്ക് പരിശീലനം തുടരാം. ശീലമായി എന്ന് ഉറപ്പാകുന്നത് വരെ ദിവസവും ഇത് ചോദിക്കാം.',
c7F:'നിങ്ങൾ ഉറപ്പിച്ചാലേ അടുത്ത ശീലം തുടങ്ങാനാകൂ.',
ctdM:'ഇനി ദിവസവും ഒറ്റ ക്ലിക്കിൽ നോക്കിയാൽ മതി.',ctdNx:'നാളെ ട്രാക്ക് ചെയ്യുമ്പോൾ ലിസ്റ്റിൽ നിന്ന് “{x}” തിരഞ്ഞെടുത്ത് തുടങ്ങാം.',
ctdRB:'“{x}” ഇപ്പോൾ വീണ്ടെടുക്കലിലാണ്. അത് വീണ്ടും നിയന്ത്രണത്തിലായാൽ അടുത്തത് തുടങ്ങാം.',
ctdRG:'“{x}” ഇപ്പോൾ വീണ്ടെടുക്കലിലാണ്. അത് വീണ്ടും ശീലമായാൽ അടുത്തത് തുടങ്ങാം.'});
Object.assign(L.en,{c7T:'7 days in a row! Alhamdulillah',
c7B:'You stayed fully away from {x} on all 7 days. Do you feel it is now fully under control?',
c7G:'You kept {n} on all 7 days. Do you feel it has now fully become a habit?',
c7Y:'Yes',c7N:'No',c7Ya:'Then a single click each day is enough from now on.',c7Yn:' Next, you can start “{x}”.',
c7NB:'Then let’s keep training. We’ll ask every day until you’re sure it’s under control.',
c7NG:'Then let’s keep training. We’ll ask every day until you’re sure it has become a habit.',
c7F:'The next habit can start only after you confirm.',
ctdM:'From now on, a single click each day is enough.',ctdNx:'In tomorrow’s tracking, choose “{x}” from the list to start it.',
ctdRB:'“{x}” is in recovery right now. The next habit can start once it is back under control.',
ctdRG:'“{x}” is in recovery right now. The next habit can start once it is established again.'});
/* v6.0.7: no-urge option, sequential habit cards, prayer strip, save summary */
Object.assign(L.ml,{oZ:'ഇന്ന് പ്രേരണ ഉണ്ടായില്ല',tcBigW:'ഈ 7 ദിവസത്തിൽ <b>{n}</b> ദിവസം ട്രാക്ക് ചെയ്തു',bdM:'പല തവണ പ്രേരണ ഉണ്ടായെങ്കിൽ: എല്ലാ തവണയും മാറിനിന്നാൽ പച്ച, ചിലതിൽ മാത്രമെങ്കിൽ മഞ്ഞ, ഒന്നിലും Pause ചെയ്യാനായില്ലെങ്കിൽ ചുവപ്പ്. പ്രേരണ ഉണ്ടാകാത്ത ദിവസവും 7 ദിവസത്തെ തുടർച്ചയിൽ പച്ച പോലെ കണക്കാക്കും.',qBm:'പല തവണ ഉണ്ടായെങ്കിൽ: എല്ലാറ്റിലും മാറിനിന്നു 🟢 · ചിലതിൽ മാത്രം 🟡 · ഒന്നിലും Pause ഇല്ല 🔴',lgBz:'പ്രേരണ ഉണ്ടായില്ല',pBz:'പ്രേരണ ഉണ്ടാകാത്തത്',hxE:'മാറ്റുക'});
Object.assign(L.en,{oZ:'No urge today',tcBigW:'Tracked <b>{n}</b> of these 7 days',bdM:'If the urge came more than once: green if you stayed away every time, yellow if only some times, red if there was no Pause at all. A day with no urge also counts like a green day in the 7-day run.',qBm:'If it came more than once: stayed away every time 🟢 · only some times 🟡 · no Pause at all 🔴',lgBz:'No urge',pBz:'No urge',hxE:'Change'});
/* v6.0.1: PDF legend labels read as nouns before a count */
Object.assign(L.ml,{rC:'കുറവില്ലാതെ നിർവഹിച്ചത്',rS:'കുറവോടെ നിർവഹിച്ചത്',rX:'വിട്ടുപോയത്',rU:'ട്രാക്ക് ചെയ്യാത്തത്',rR:'ഒഴിവ്',pBg:'പൂർണ്ണമായി മാറിനിന്നത്',pBy:'Delay ചെയ്തത്',pBr:'Pause (നിർത്തൽ) ചെയ്യാനാകാത്തത്',pGg:'പാലിച്ചത്',pGr:'പാലിക്കാത്തത്',pN:'ട്രാക്ക് ചെയ്യാത്തത്'});
Object.assign(L.en,{rC:'Performed fully',rS:'Performed with shortfall',rX:'Missed',rU:'Not tracked',rR:'Exempt',pBg:'Stayed fully away',pBy:'Delayed',pBr:'No Pause',pGg:'Kept',pGr:'Not kept',pN:'Not tracked'});

/* v6.0.15 — ML strings (founder-approved, 16 Dec 2026) */
Object.assign(L.ml,{"hb_time": "സമയം പാഴാക്കൽ", "hbd_sleep": "ഇശാക്ക് ശേഷം നേരത്തെ ഉറങ്ങി, സുബ്ഹി ബാങ്കിന് മുമ്പ് ഉണരുന്ന ശീലം. മാനസികവും ശാരീരികവുമായ ആരോഗ്യത്തിന് ആവശ്യമായ വിശ്രമം ലഭിക്കുന്നതോടൊപ്പം, ഓരോ ദിവസവും ഏറ്റവും ഉന്മേഷത്തോടെ ഉപയോഗപ്പെടുത്താൻ ഈ ശീലം അനിവാര്യമാണ്.", "hbdOB": "മൊബൈൽ, ഭക്ഷണശീലം തുടങ്ങി പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, അനന്തരഫലം ദോഷകരമാകുന്നതും മാറ്റാൻ ആഗ്രഹിക്കുന്നതുമായ ഏതൊരു ശീലവും. ഉദാഹരണത്തിന് ലഹരി വസ്തുക്കളുടെ ഉപയോഗം. ഇവ മറ്റൊരു തെറ്റായ ശീലം 1, 2 എന്നിങ്ങനെയാണ് ചേർക്കുക. ഇതിന്റെ കൂടെ ആവശ്യമെങ്കിൽ ലേബലും ചേർക്കാം.", "hbdOG": "ഉറക്കം, ശുചിത്വം തുടങ്ങി ലിസ്റ്റിൽ പറഞ്ഞവയ്ക്ക് പുറമെയുള്ള നന്മകൾ. ഇതിൽ പ്രധാനമായും രണ്ട് തരം നന്മകളാണ് വരിക. ഒന്ന്, മറ്റുള്ളവരുടെ ആവശ്യങ്ങൾ കണ്ടറിഞ്ഞ് നിറവേറ്റൽ പോലെ നാം നിർബന്ധമായും വളർത്തേണ്ട സ്വഭാവപരമായ ശീലങ്ങൾ. രണ്ട്, വലിയ ലക്ഷ്യങ്ങൾ മുൻനിർത്തി ആസൂത്രണം ചെയ്യുന്ന പ്രവർത്തനങ്ങൾ. ഇവ ചെറിയ ഘട്ടങ്ങളായാണ് നടപ്പിലാക്കുന്നത്. ഓരോ ഘട്ടവും മുടങ്ങാതെ ചെയ്യുമ്പോഴാണ് ലക്ഷ്യത്തിലെത്തുന്നത്. അതിനാൽ അവ ഇവിടെ ചേർത്ത് സ്ഥിരത ഉറപ്പാക്കാം. ഇവ മറ്റൊരു നല്ല ശീലം 1, 2 എന്നിങ്ങനെയാണ് ചേർക്കുക. ഓർക്കാൻ ഓരോന്നിനും ഒരു ചെറിയ ലേബലും നൽകാം.", "hbdOG2": "ഉറക്കം, ശുചിത്വം തുടങ്ങി ലിസ്റ്റിൽ പ്രത്യേകം പറഞ്ഞവയ്ക്ക് പുറമെ, നിങ്ങൾ സ്വയം ചേർത്ത ഒരു നല്ല ശീലം. “പിന്നീട് ചെയ്യാം” അല്ലെങ്കിൽ “നാളെ ചെയ്യാം” എന്ന് മാറ്റിവെക്കാതെ, പരമാവധി ഇന്ന് തന്നെ ചെയ്ത് ഇത് ശീലമാക്കാൻ ശ്രമിക്കുക. ✎ ക്ലിക്ക് ചെയ്ത് ആവശ്യമെങ്കിൽ ലേബൽ ചേർക്കുകയോ മാറ്റുകയോ ചെയ്യാം.", "lbN": "“മറ്റുള്ളവ” എന്നതിൽ നിന്ന് ഒരു ശീലം തിരഞ്ഞെടുക്കുമ്പോൾ, ആവശ്യമെങ്കിൽ അത് ഓർക്കാൻ ഒരു ചെറിയ ലേബൽ ചേർക്കാം (ഉദാ: “മറ്റൊരു തെറ്റായ ശീലം 1 · ലഹരി”). ഇത് പിന്നീട് ✎ ക്ലിക്ക് ചെയ്ത് മാറ്റാം.", "lbNG": "“മറ്റുള്ളവ” എന്നതിൽ നിന്ന് ഒരു ശീലം തിരഞ്ഞെടുക്കുമ്പോൾ, ആവശ്യമെങ്കിൽ അത് ഓർക്കാൻ ഒരു ചെറിയ ലേബൽ ചേർക്കാം (ഉദാ: “മറ്റൊരു നല്ല ശീലം 1 · സേവനം”). ഇത് പിന്നീട് ✎ ക്ലിക്ക് ചെയ്ത് മാറ്റാം.", "bdM": "പല തവണ പ്രേരണ ഉണ്ടായെങ്കിൽ: എല്ലാ തവണയും പൂർണ്ണമായി മാറിനിന്നാൽ പച്ച. ഭാഗികമായി മാത്രം മാറിനിന്നാൽ മഞ്ഞ. ഒരു തവണ പോലും Pause (നിർത്തൽ) ചെയ്യാനാകാതെ ഉടൻ ചെയ്തുപോയാൽ ചുവപ്പ്. പ്രേരണ ഉണ്ടാകാത്ത ദിവസവും 7 ദിവസത്തെ തുടർച്ചയിൽ പച്ച പോലെ കണക്കാക്കും.", "qBm": "പല തവണ ഉണ്ടായെങ്കിൽ: എല്ലാറ്റിലും മാറിനിന്നു 🟢 · ഭാഗികമായി മാത്രം 🟡 · ഒന്നിലും Pause ഇല്ല 🔴", "tagline": "Autopilot ജീവിതത്തിൽ നിന്ന് Intentional ജീവിതത്തിലേക്കുള്ള ദൈനംദിന മാറ്റം."});
/* v6.0.17 D10/T19: multi-urge rule as a note block below the options, guide wording */
Object.assign(L.ml,{qBmH:'പല തവണ പ്രേരണ ഉണ്ടായെങ്കിൽ:',qBm1:'എല്ലാ തവണയും പൂർണ്ണമായി മാറിനിന്നാൽ പച്ച',qBm2:'ഭാഗികമായി മാത്രം മാറിനിന്നാൽ മഞ്ഞ',qBm3:'ഒരു തവണ പോലും Pause (നിർത്തൽ) ചെയ്യാനാകാതെ ഉടൻ ചെയ്തുപോയാൽ ചുവപ്പ്'});
Object.assign(L.en,{qBmH:'If the urge came more than once:',qBm1:'Green if you stayed away fully every time',qBm2:'Yellow if you stayed away only partly',qBm3:'Red if you acted at once without a single Pause'});
/* v6.0.17 EN: paged guide + "read first" gate in both languages; strings that were hard-coded in Malayalam */
Object.assign(L.ml,{gsS1:'നമസ്കാരം',gsS2:'തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ',gsS3:'നല്ല ശീലങ്ങൾ വളർത്തൽ',gOpenL:'ട്രാക്കിംഗ് രീതി മനസ്സിലാക്കുക',gLockN:'വായിച്ച് ‘മനസ്സിലായി’ ടിക്ക് ചെയ്ത ശേഷമേ ഈ ഘട്ടം ട്രാക്ക് ചെയ്യാനാകൂ.',gFirstN:'ട്രാക്കിംഗ് തുടങ്ങുന്നതിന് മുമ്പ് ‘ട്രാക്കിംഗ് രീതി’ വായിച്ച് ‘മനസ്സിലായി’ ടിക്ക് ചെയ്യുക.',sbDay:'ഇന്നത്തെ ദിവസം ഒന്ന് ഓർത്തെടുക്കാം — സുബ്ഹി മുതൽ ഇപ്പോൾ വരെ.'});
Object.assign(L.en,{gsS1:'Prayer',gsS2:'Staying away from wrongdoing',gsS3:'Building good habits',gOpenL:'Understand the tracking method',gLockN:'You can track this stage only after reading it and ticking ‘Understood’.',gFirstN:'Before you start tracking, read ‘Tracking method’ and tick ‘Understood’.',sbDay:'Let us look back over today — from Fajr until now.'});
/* v6.0.17 EN review: same idea and same wording as the ML strings and the EN guide (glossary: purpose in life, mere habit, Wasting time, the 7-day run) */
Object.assign(L.en,{qB:'When the urge for this came today, what did you do?',oR:'Gave in at once, without thinking at all',
qBmH:'If the urge came several times:',qBm1:'Green if you stayed fully away every time',qBm2:'Yellow if you stayed away only partly',qBm3:'Red if you could not Pause even once and gave in at once',
qBm:'If it came several times: stayed away every time <i class="cd g"></i> · only partly <i class="cd y"></i> · no Pause at all <i class="cd r"></i>',
bdM:'If the urge came several times: green if you stayed fully away every time. Yellow if you stayed away only partly. Red if you could not Pause even once and gave in at once. A day with no urge also counts as green in the 7-day run.',
hb_mobile:'Mobile',hb_time:'Wasting time',
hbd_mobile:'Using the mobile phone (including the laptop or computer) purely for pleasure. Especially spending time on social media, gaming and videos, to the point where these devices take control of life itself.',
hbd_time:'Wasting time on things that do not help to fulfil our purpose in life. For example, more sleep, rest and entertainment than needed, aimless outings and trips, and keeping company just to pass the time.',
pkB:'Choose a habit to give up from the list',pkG:'Choose a habit to build from the list',lbL:'Label (only if needed)',gRead:'Understood, let’s track',
iaP2:'When prayer improves, life changes',tagline:'The daily change from Autopilot Living to Intentional Living.',
rgMo2:'Purpose in life',nMot:'{p} will be for my purpose in life.',nMotAll:'Every prayer will be for my purpose in life.',nAll:'All 5 prayers for my purpose in life, on time and in the right way.',
dMot:'Tomorrow {p} will be for my purpose in life.',dMotAll:'Tomorrow every prayer will be for my purpose in life.',
tAll:'Today all 5 prayers were for your purpose in life, on time and in the right way.',tMotAll:'Today {l} were not for your purpose in life.',
y_mo_ok:'Every prayer was for your purpose in life. Only you can make sure this is honest.',
iPur:'Just as all {n} prayers were performed for your purpose in life, think whether the other responsibilities in your life are purpose-driven too.',
finT:'In truth, it is the thought of the Creator that enables us to stay away from wrongdoing, remain steady in good deeds and live with our purpose in life in view.',
iE6:'You stayed away from wrongdoing and fulfilled your responsibilities. But you recorded that your remembrance of the Creator was low. Then with what motive did you do all this? Out of mere habit, for the sake of others, or with your purpose in life in view? It is when they are done with your purpose in life in view that they have value with Allah.',
tHab:'Today {p} was out of mere habit.',y_mo_h1:'Out of mere habit: {l}.',y_mo_hp:'Out of mere habit: {h}. Due to pressure from others: {p}.'});
Object.assign(L.en,{"hbd_study": "Make the study of the Qur’an, the Creator’s guidance, part of daily life. Alongside it, students should study their own field in greater depth, and others should make a habit of reading that broadens their thinking.", "chd_study": "Studying the Qur’an, the guidance for life, and other reading needed for intellectual growth.", "gQ": "What we do now and what we put off are not small matters. The Qur’an itself reminds us of this:", "d1_B": "Over {n} days, {l}. This thought keeps you away from wrongdoing and steady in good deeds; nurture it.", "remT": "It is this remembrance that truly keeps you from wrongdoing, above all the awareness that Allah fully knows you at every moment. When prayer builds this awareness, staying away from wrongdoing becomes possible.", "iOkAll": "This is a purpose-driven life. Alhamdulillah, keep it up.", "iFixAll": "A purpose-driven life means following the Creator’s guidance as far as possible. Correct the shortcomings, and try to do better from tomorrow.", "s1Note": "Note: missing even one day of tracking breaks this 7-day run.", "wUn2": "Because yesterday was not tracked, the 7-day run starts over. From now on, do not miss a single day.", "iS1re": "Because yesterday’s prayers were not complete, the 7-day run starts over. Let us keep trying, with hope.", "hNote": "Note: if tracking is missed on any one day, it breaks the 7-day run of the habits in training.", "chd_sleep": "Going to bed early after Isha and waking up before Fajr.", "hbd_sleep": "The habit of going to bed early after Isha and waking up before the call to Fajr. Along with the rest needed for mental and physical health, this habit is essential for using each day with full energy.", "hbdOB": "Besides those named in the list, such as mobile use and eating habits, any habit whose consequences are harmful and that you want to change. For example, the use of intoxicants. These are added as Other bad habit 1, 2 and so on. You can also add a label with it if needed.", "hbdOB2": "Besides those named in the list, such as mobile use and eating habits, this is a bad habit you added yourself. Because its consequences are harmful, when the urge for it comes, Pause and try as far as possible to stay away from it. Click ✎ to add or change a label if needed.", "hbdOG": "Good deeds besides those named in the list, such as sleep and hygiene. Mainly two kinds of good deeds come here. One, traits of character that we must build, such as noticing and meeting the needs of others. Two, activities planned with bigger goals in mind. These are carried out in small stages. The goal is reached when each stage is done without a break. So add them here to make sure of consistency. These are added as Other good habit 1, 2 and so on. To help you remember, you can also give each one a short label.", "hbdOG2": "Besides those named in the list, such as sleep and hygiene, this is a good habit you added yourself. Do not put it off with “I’ll do it later” or “I’ll do it tomorrow”; as far as possible, do it today itself and try to make it a habit. Click ✎ to add or change a label if needed.", "c7NB": "Then let us continue the training. We will ask this every day until you are sure it is under control.", "c7NG": "Then let us continue the training. We will ask this every day until you are sure it has become a habit."});
Object.assign(L.ml,{"c7P":"7 ദിവസവും അഞ്ച് നേരത്തെ നമസ്കാരം പൂർണ്ണമായി നിർവഹിക്കാനായി. ഇപ്പോൾ നമസ്കാരം സ്ഥിരമായി എന്ന് നിങ്ങൾക്ക് തോന്നുന്നുണ്ടോ?","c7NP":"എങ്കിൽ നമുക്ക് ഇതേ രീതിയിൽ തുടരാം. സ്ഥിരമായി എന്ന് ഉറപ്പാകുന്നത് വരെ ദിവസവും ഇത് ചോദിക്കാം.","c7Ya":"എങ്കിൽ ഇനി ദിവസവും ഒറ്റ ക്ലിക്കിൽ വിലയിരുത്തിയാൽ മതി.","ctdM":"ഇനി ദിവസവും ഒറ്റ ക്ലിക്കിൽ വിലയിരുത്തിയാൽ മതി.","ctdTP":"നമസ്കാരം സ്ഥിരമായി","p1H":"ഇന്നത്തെ നമസ്കാരം","p1Q":"ഇന്ന് അഞ്ച് നേരവും കൃത്യസമയത്ത്, ശരിയായ രീതിയിൽ, സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കി നമസ്കരിച്ചോ?","p1N":"എങ്കിൽ, ഏത് നമസ്കാരത്തിൽ എന്ത് വീഴ്ചയാണ് പറ്റിയതെന്ന് ഉൾപ്പെടുത്തി ഇന്നത്തേത് കൃത്യമായി രേഖപ്പെടുത്തുക. ഇനി 7 ദിവസം അഞ്ച് നേരവും ഇതേ രൂപത്തിൽ രേഖപ്പെടുത്തി നമസ്കാരം വീണ്ടും സ്ഥിരമാക്കണം. അതിന് ശേഷം, സ്ഥിരമായെന്ന് ഉറപ്പിച്ചാൽ വീണ്ടും ഒറ്റ ക്ലിക്കിൽ വിലയിരുത്താം.","p1RQ":"ഏതൊക്കെ നമസ്കാരങ്ങളാണ് ഒഴിവ്?","p1RA":"എല്ലാ നമസ്കാരവും","p1BQ":"ബാക്കിയുള്ളവ കൃത്യസമയത്ത്, ശരിയായ രീതിയിൽ, സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കി നമസ്കരിച്ചോ?","cfM":"ഒരു വീഴ്ചയും രേഖപ്പെടുത്തിയിട്ടില്ല. എല്ലാം കൃത്യമായിരുന്നോ?","cfY":"അതെ, കൃത്യമായിരുന്നു","cfN":"തിരുത്താം","stSt":"സ്ഥിരം","lkP":"{x}: നമസ്കാരം വീണ്ടും 7 ദിവസം പൂർണ്ണമായാൽ തുടങ്ങാം.","wnP":"നമസ്കാരം ഇപ്പോൾ വീണ്ടും പരിശീലനത്തിലാണ്. 7 ദിവസം പൂർണ്ണമായി സ്ഥിരമായ ശേഷം പുതിയ ശീലം തുടങ്ങുന്നതാണ് നല്ലത്.","lkAP":"വ്യക്തമായ ഒരു ലക്ഷ്യവുമില്ലാതെ, രാവും പകലും മാറിവരുന്നതിനൊപ്പം യാന്ത്രികമായി നീങ്ങുന്ന ജീവിതം.","lkIN":"വ്യക്തമായ ലക്ഷ്യം മുൻനിർത്തി, ഓരോ ദിവസവും അതിനായി പ്രയത്നിച്ചുകൊണ്ടുള്ള ജീവിതം."});Object.assign(L.en,{"c7P":"You prayed all five prayers fully on all 7 days. Do you feel your prayer has now become steady?","c7NP":"Then let us continue in the same way. We will ask every day until you are sure it is steady.","c7Ya":"Then, from now on, a single click each day is enough to assess it.","ctdM":"From now on, a single click each day is enough to assess it.","ctdTP":"Your prayer is now steady","p1H":"Today’s prayers","p1Q":"Today, did you pray all five prayers on time, in the right way, and for the Creator’s acceptance?","p1N":"Then record today accurately, including which prayer fell short and how. For the next 7 days, record all five prayers in this way to make your prayer steady again. After that, once you confirm it is steady, you can go back to assessing it with a single click.","p1RQ":"Which prayers are you exempt from?","p1RA":"All prayers","p1BQ":"Did you pray the rest on time, in the right way, and for the Creator’s acceptance?","cfM":"No shortfall has been recorded. Was everything right?","cfY":"Yes, it was all right","cfN":"Let me correct it","stSt":"Steady","lkP":"{x}: begins once your prayer has again been complete for 7 days.","wnP":"Your prayer is back in training. It is better to start a new habit once it has been complete for 7 days and is steady again.","lkAP":"Life going on mechanically as the days and nights go by, without any clear purpose.","lkIN":"Life guided by a clear purpose, with every day spent striving towards it."});//E29
Object.assign(L.en,{"c1_A":"Congratulations! You performed all {t} prayers{rx} over {n} days. Keep up this consistency, in prayer and in your other responsibilities in life.","m1_A":"Congratulations! Every one of the {p} prayers you performed was offered for the Creator’s acceptance. Fulfil your other responsibilities in life with the same aim.","m1_B":"{w} of the {p} prayers you performed were not offered for the Creator’s acceptance. A sincere intention is essential to a complete prayer.","q1_A":"Congratulations! All {p} prayers you performed were on time and in the right way. Try to fulfil your other responsibilities in life with full attention, too.","q1_B":"{w} of the {p} prayers you performed were not offered on time and in the right way. Timing and manner both matter in prayer, so attend to both.","o1_A":"Congratulations! On all {n} days, your prayer helped you stay away from wrongdoing as far as possible.","o1_B":"Over {n} days, {l}. Prayer has meaning only when it keeps you from wrongdoing.","impPickS":"This file contains more than one profile. Whose saved days should be added to {n}?","impQ":"Saved days in the file: {d} ({a} – {b}). They will be added to {n}, and your current data will be kept. Where a day appears in both, the more recent save is kept.","iNote":"This is simply a reflection of your own entries.","g1p":"Start by creating a profile. Each person needs their own profile.","g2p":"Tracking is open only from 8:30 PM to 11:59 PM. Record each day on the day itself; it cannot be added later.","g3p":"Tracking proceeds in stages: prayer, staying away from wrongdoing, and building good habits. For the full method, click the “Tracking method” button in the Track tab.","g5p":"After 8:30 PM, you will first see a short review of yesterday.","g6p":"Follow your growth in Progress and save it as a PDF. Before changing phones, make a backup from Profile.","g7p":"Follow your growth in Progress and save it as a PDF. Before changing phones, make a backup from Profile.","clrQ":"Are you sure you want to delete all the saved days of this profile? This cannot be undone.","chgGuide":"Life changes step by step, not all at once. The next change becomes available 7 days after you choose one, so keep it up for 7 days without a break and try to make it a habit.","iPrMot":"Fulfil your other responsibilities in life with the same sense of purpose.","cgB":"In {n} checks, {x} were not kept. A purpose-driven life is one that follows the Creator’s guidance as far as possible.","sealOk":"Today went very well in every way, Alhamdulillah.","sealFix":"May Allah help you, from tomorrow, to put right what needs correcting today.","iMan":"{l} was not prayed on time and in the right way.","tHab":"Today {p} was offered out of mere habit.","tPrs":"Today {p} was offered under pressure from others.","tMotAll":"Today {l} were not offered with your purpose in life in view.","tMan":"Today {p} was not offered on time and in the right way.","tManAll":"Today {l} were not offered on time and in the right way.","tAll":"Today all 5 prayers were offered with your purpose in life in view, on time and in the right way.","dMiss":"Tomorrow I will not miss {p}.","dMissN":"Tomorrow I will complete all 5 prayers.","dMot":"Tomorrow I will offer {p} with my purpose in life in view.","dMotAll":"Tomorrow I will offer every prayer with my purpose in life in view.","dMan":"Tomorrow I will do my best to pray {p} on time and in the right way.","dManAll":"Tomorrow I will do my best to pray every prayer on time and in the right way.","dJx":"Tomorrow I will do my best to pray {p} in congregation at the masjid.","dJxAll":"Tomorrow I will do my best to pray {l} in congregation at the masjid.","dAll":"Tomorrow, too, I will keep every prayer complete.","dRest":"Tomorrow, too, even without prayer, I will live mindful of the Creator.","wUn":"Yesterday was not tracked. Take a moment to look back over today, and record it honestly.","g1_A":"Congratulations! On all {n} days, through prayer, you maintained consistency and progress in good deeds as far as possible.","g1_B":"Over {n} days, {l}. The good deed most beloved to Allah is the one done consistently, even if it is small.","wrNA":"Since the prayer itself was missed, this question does not apply.","aW2":"You were not able to stay away from wrongdoing as far as possible, but you kept the positive change.","aW4":"You were not able to stay away from wrongdoing as far as possible, and the positive change ({l}) was not kept either.","aW6":"You were not able to stay away from wrongdoing as far as possible.","aT":"A purpose-driven life is one that follows the Creator’s guidance as far as possible. Try to correct the shortcomings.","iaP1":"Five key Pauses in the day that secure Intentional Living in place of Autopilot Living","chgOnM":"Once chosen, it stays among your changes permanently and cannot be removed later.","cgOk":"{l} was kept every day for the last 7 days. Alhamdulillah — keep it up.","cgOkP":"{l} were kept every day for the last 7 days. Alhamdulillah — keep it up.","cgOkN":"{l} has been kept every day since it was chosen. Alhamdulillah — keep it up.","cgOkNP":"{l} have been kept every day since they were chosen. Alhamdulillah — keep it up.","cgWn":"{x} was kept on only {n} of the last 7 days. Try to keep it up consistently.","cgWnD":"{x} was kept on only {n} of the last {t} days. Try to keep it up consistently.","cgEr":"{l} was chosen but has not been started yet. Make a start.","cgErP":"{l} were chosen but have not been started yet. Make a start.","lbN":"When you choose a habit from “Other”, you can give it a short label as a reminder if you wish (e.g. “Other bad habit 1 · Intoxicants”). You can change it later by clicking ✎.","lbNG":"When you choose a habit from “Other”, you can give it a short label as a reminder if you wish (e.g. “Other good habit 1 · Service”). You can change it later by clicking ✎.","hNote":"Note: Missing even one day of tracking breaks the 7-day run of the habits in training.","oG":"Weighed the consequences and stayed fully away","oY":"Thought it over and delayed, but gave in later","oR":"Gave in at once, without a second thought","bdM":"If the urge came more than once: Green if you stayed fully away every time. Yellow if you held back only partly. Red if you gave in straight away without a single Pause. A day without any urge also counts as green in the 7-day run.","qBmH":"If the urge came more than once:","qBm1":"Green if you stayed fully away every time","qBm2":"Yellow if you held back only partly","qBm3":"Red if you gave in straight away without a single Pause","qBm":"If it came more than once: stayed away every time <i class=\"cd g\"></i> · only partly <i class=\"cd y\"></i> · no Pause at all <i class=\"cd r\"></i>","lapseWB":"<svg class=\"eic wr\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3 2 20h20z\"/><path d=\"M12 10v4M12 17h.01\"/></svg>There was a lapse. The next habit on the list cannot begin until this one is back under control.","lapseWG":"<svg class=\"eic wr\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3 2 20h20z\"/><path d=\"M12 10v4M12 17h.01\"/></svg>There was a lapse. The next habit on the list cannot begin until this one is established again.","lpB":"“{x}” is back in training. From tomorrow, let us bring it back under control. Until then, the next habit on the list cannot begin.","lpG":"“{x}” is back in training. From tomorrow, let us make it a habit again. Until then, the next habit on the list cannot begin.","hbd_mobile":"Using the mobile phone (including laptops and computers) purely for pleasure, especially on social media, gaming and videos, to the point where these devices take over life itself.","hbd_food":"Treating food as mere pleasure and choosing it for taste alone: eating foods high in salt, sugar and fat, especially when eating them often turns into an addiction.","hbd_money":"Spending money on things we do not need, for pleasure or for the approval of others, especially piling up online purchases without seeing through marketing tactics.","hbd_time":"Wasting time on things that do nothing to help fulfil our purpose in life: for example, more sleep, rest and entertainment than we need, aimless outings and trips, and socialising just to pass the time.","hbdOB":"Any habit other than those on the list (such as mobile use and eating habits) whose consequences are harmful and which you want to change – for example, the use of intoxicants. These are added as Other bad habit 1, 2 and so on, with a label if needed.","hbd_sleep":"Going to bed early after Isha and waking before the call to Fajr. Besides giving the rest needed for mental and physical health, this habit is essential for making the most of each day with full energy.","hbd_exercise":"Daily exercise to maintain mental and physical health: make a habit of walking or other light exercise for at least 20 minutes a day.","hbd_speech":"Avoid lying, backbiting, mockery and the like, and make honest, respectful speech a habit, so that the way you speak strengthens your relationships.","hbd_service":"Notice what others need and meet those needs: parents first, then other family members, then others.","hbdOG":"Good deeds other than those on the list, such as sleep and hygiene. These are mainly of two kinds. The first are traits of character that we must cultivate, such as noticing and meeting the needs of others. The second are activities planned with larger goals in mind. Such activities are carried out in small stages. The goal is reached only when each stage is completed without fail. Adding them here helps you carry them out consistently. They are added as Other good habit 1, 2 and so on, and you can also give each one a short label as a reminder.","wn1":"“{x}” is still in training. Taking on several habits at once makes them hard to keep up, so it is better to wait until that one is steady before starting this one.","sgM":"Alhamdulillah — 7 days of complete prayer. You can now begin staying away from wrongdoing and building good habits, side by side.","wUn2":"As yesterday was not tracked, the 7-day run starts again from the beginning. From now on, don’t miss a single day.","iS1re":"As yesterday’s prayers were not complete, the 7-day run starts again from the beginning. Let us keep trying, with hope.","iBall":"Yesterday you weighed the consequences each time the urge came, and stayed fully away. Alhamdulillah.","iBy":"With {e}, you managed to hold back partly. That is progress. Next time, do your best to stay away completely.","iBr":"With {e}, there was no Pause at all. The next time the urge comes, do your very best.","iGno":"{e} was not kept. Next time, overcome the thought of putting it off, and do as much as you can.","tot1":"The review begins once 7 days are complete ({n} more days)","hbdOB2":"This is a bad habit you added yourself, separate from those on the list such as mobile use and eating habits. Because its consequences are harmful, Pause when the urge comes and do your best to stay away from it. Click ✎ to add or change a label if needed.","hbdOG2":"This is a good habit you added yourself, separate from those on the list such as sleep and hygiene. Rather than putting it off with “I’ll do it later” or “I’ll do it tomorrow”, do it today wherever possible and try to make it a habit. Click ✎ to add or change a label if needed.","c7NB":"Then let us continue the training. We will ask every day until you are sure it is under control.","c7NG":"Then let us continue the training. We will ask every day until you are sure it has become a habit.","svLine":"Tomorrow: a Pause with every urge.","gRead":"Understood — let’s track","sbDay":"Let us look back over today, from Fajr until now.","better":"Fully","hEv":"Assessment","cRx":" ({x} exempt)","iRestX":"{x} fully exempt days","tRest":"Today was an exempt day.","rS":"Performed with shortcomings","jxI":"Not in congregation, for a valid reason: {x}.","jxL":"Could not pray in congregation, for a valid reason","tJx":"Today {p} was not prayed in congregation.","tJxAll":"Today {l} were not prayed in congregation.","s_track":"Record your day.","impact":"Impact on life","aW1":"You stayed away from wrongdoing as far as possible and also kept the positive change. This is Intentional Living. Alhamdulillah — keep it up.","goodT2":"Steady in good deeds","chgSelH":"Chosen positive changes","mgI":"Understand how tracking works","lbL":"Label (optional)","lbPh":"A word to remember this habit by","pkB":"From the list, choose a habit to give up","pkG":"From the list, choose a habit to build","dDelS":"Remove all saved days from this profile","c7T":"Alhamdulillah — 7 days in a row!","c7Ya":"Then, from now on, a single click each day is enough to assess it.","ctdM":"From now on, a single click each day is enough to assess it.","g7h":"Results and backup","s1Note":"Note: Missing even one day of tracking breaks this 7-day run."});//EN-v2
const MG={ml:{
aimH:'ലക്ഷ്യം: Autopilot-ൽ നിന്ന് Intentional-ലേക്കുള്ള മാറ്റം',
ap:'<b>Autopilot:</b> താൽക്കാലിക ആസ്വാദനങ്ങൾക്ക് വേണ്ടിയുള്ള തെറ്റായ ശീലങ്ങളും, സാമൂഹിക സമ്മർദ്ദം കാരണം ചെയ്യുന്ന പ്രവൃത്തികളുമാണ് Autopilot ജീവിതം. ഇവിടെ ഒരു പ്രേരണ വരുമ്പോൾ, അനന്തരഫലങ്ങളെക്കുറിച്ച് വേണ്ടത്ര ചിന്തിക്കാതെ പ്രതികരിക്കുന്നു.',
in:'<b>Intentional:</b> സ്രഷ്ടാവിന്റെ അംഗീകാരത്തിന് വേണ്ടി, അവന്റെ നിയമങ്ങൾ പാലിച്ചുള്ള ജീവിതമാണ് Intentional ജീവിതം. ഇവിടെ ഏതൊരു പ്രേരണ വരുമ്പോഴും പെട്ടെന്ന് പ്രതികരിക്കാതെ, അത് യഥാർത്ഥത്തിൽ ജീവിതലക്ഷ്യത്തിന് അനുഗുണമാണോ എന്ന് ചിന്തിച്ച് ഉറപ്പുവരുത്തിയ ശേഷം പ്രതികരിക്കുന്നു.',
aimE:'ഈ മാറ്റമാണ് നമ്മുടെ ലക്ഷ്യം.',
pzH:'Pause: മാറ്റത്തിന്റെ താക്കോൽ',
pz1:'Autopilot-ൽ നിന്ന് Intentional-ലേക്കുള്ള മാറ്റത്തിന്റെ താക്കോൽ, മുകളിൽ സൂചിപ്പിച്ച Pause ആണ്. പ്രവൃത്തിയുടെ അനന്തരഫലത്തെക്കുറിച്ച് ചിന്തിക്കുക, ചിന്തിച്ച ശേഷം മാത്രം പ്രതികരിക്കുക. ഇതാണ് Pause-ന്റെ ലക്ഷ്യം.',
pz2:'അനന്തരഫലം എന്ന് പറയുമ്പോൾ, ഖുർആനിക വീക്ഷണത്തിൽ ഏറ്റവും പ്രധാനം മരണാനന്തര ജീവിതമാണ്. ഖുർആൻ ഓർമ്മിപ്പിക്കുന്നു:',
pz3:'ആദ്യം പറഞ്ഞത് പോലെ, Intentional ജീവിതത്തിൽ നാം ലക്ഷ്യമാക്കുന്നത് സ്രഷ്ടാവിന്റെ അംഗീകാരമാണ്. ആ അംഗീകാരത്തിലൂടെ നാം ആത്യന്തികമായി ആഗ്രഹിക്കുന്നത്, സ്രഷ്ടാവ് ഏൽപ്പിച്ച ഉത്തരവാദിത്തങ്ങൾ സാധ്യമാകുന്നത്ര നിർവഹിച്ച സംതൃപ്തിയോടെയും സന്തോഷത്തോടെയും മരണാനന്തരം അവനെ കണ്ടുമുട്ടുക എന്നതാണ്. അതുകൊണ്ട്, ഓരോ Pause-ലും ആത്യന്തികമായി ചിന്തിക്കേണ്ടത്, ഈ പ്രവൃത്തി അത്തരമൊരു കണ്ടുമുട്ടലിന് അനുകൂലമാകുമോ അതോ പ്രതികൂലമാകുമോ എന്നതാണ്.',
pz4:'ഈ Pause രണ്ട് രൂപത്തിലാണ്:',
f1h:'1. തെറ്റായ ശീലങ്ങൾ ഒഴിവാക്കാൻ',f1:'ശീലത്തിന്റെയോ സാമൂഹിക സമ്മർദ്ദത്തിന്റെയോ ഭാഗമായി തെറ്റിലേക്ക് പ്രേരണ വരുമ്പോൾ, അതിന്റെ അനന്തരഫലങ്ങളെക്കുറിച്ച് ചിന്തിക്കുക: ഇപ്പോൾ താൽക്കാലികമായി കിട്ടുന്നത് എന്താണ്? അതിന് പകരം പിന്നീട് നഷ്ടപ്പെടുന്ന നന്മകളും ഉണ്ടാകാവുന്ന പ്രയാസങ്ങളും എന്താണ്? ഇങ്ങനെ ചിന്തിക്കുന്നതിലൂടെ, അതിൽ നിന്ന് വിട്ടുനിൽക്കാനുള്ള കരുത്ത് നേടാം.',
f2h:'2. നന്മകൾ “നാളെ ചെയ്യാം” എന്ന് ചിന്തിച്ച് മാറ്റിവെക്കുന്നത് ഒഴിവാക്കാൻ',f2:'പലപ്പോഴും നന്മ ചെയ്യാൻ തടസ്സമാകുന്നത് നമ്മുടെ മാറ്റിവെക്കൽ ശീലമാണ് (Procrastination). “നാളെ ചെയ്യാം” എന്ന ചിന്ത വരുമ്പോൾ, മാറ്റിവെച്ചാൽ എന്ത് ലഭിക്കും, എന്ത് നഷ്ടപ്പെടും എന്ന് ചിന്തിക്കുക. ഇങ്ങനെ ചിന്തിക്കുന്നതിലൂടെ, പരമാവധി അപ്പോൾ തന്നെ ചെയ്യുന്ന ശീലം വളർത്തിയെടുക്കാം.',
whyH:'ട്രാക്കിംഗ് എന്തിന്?',
w1:'മുകളിൽ സൂചിപ്പിച്ചത് പോലെ, പ്രേരണ വരുമ്പോൾ Pause ചെയ്യുക എന്നതാണ് നമ്മുടെ രീതി. പക്ഷേ ഓരോ സാഹചര്യത്തിലും Pause ചെയ്യാൻ എപ്പോഴും ഓർമ്മ വരണമെന്നില്ല, പ്രത്യേകിച്ചും ഇന്നത്തെ തിരക്ക് പിടിച്ച ജീവിതത്തിൽ. അതുകൊണ്ടാണ് ദിവസവും രാത്രി ഈ ട്രാക്കിംഗ് വേണ്ടിവരുന്നത്.',
w2:'യഥാർത്ഥത്തിൽ ഈ ട്രാക്കിംഗ്, ഓരോ ദിവസത്തെയും മുഴുവനായി തിരിഞ്ഞുനോക്കാനുള്ള ഒരു വലിയ Pause ആണ്. രണ്ട് Pause-കളും തമ്മിൽ ഒരു വ്യത്യാസമുണ്ട്. പ്രേരണ വരുമ്പോഴുള്ള Pause പ്രവൃത്തിക്ക് മുമ്പാണ്: അതിന്റെ അനന്തരഫലം ചിന്തിക്കാൻ. എന്നാൽ ട്രാക്കിംഗ് എന്ന ഈ വലിയ Pause, ദിവസം കഴിഞ്ഞ ശേഷമാണ്: അങ്ങനെ ചിന്തിച്ച് പ്രവർത്തിക്കാൻ ഇന്ന് എത്രത്തോളം സാധിച്ചു എന്ന് തിരിഞ്ഞുനോക്കാൻ. ഓരോ രാത്രിയുമുള്ള ഈ തിരിഞ്ഞുനോട്ടം, മുകളിലെ ആയത്തിൽ പറഞ്ഞ “നാളേക്ക് വേണ്ടി എന്ത് മുന്നൊരുക്കം ചെയ്തു” എന്ന പരിശോധന തന്നെയാണ്.',
wf:['പ്രേരണ','Pause: അനന്തരഫലം ചിന്തിക്കുക','പ്രവൃത്തി','രാത്രി: വലിയ Pause (ട്രാക്കിംഗ്)','നാളത്തെ Pause കൂടുതൽ ശക്തം'],
w3:'ഈ തിരിഞ്ഞുനോട്ടത്തിൽ കിട്ടുന്ന തിരിച്ചറിവ്, അടുത്ത ദിവസം പ്രേരണ വരുമ്പോൾ Pause ചെയ്യാൻ നമ്മെ സഹായിക്കുന്നു. ഇങ്ങനെ കടന്നുപോകുന്ന ഓരോ ദിവസത്തെയും വിലയിരുത്തുന്നതിലൂടെയാണ്, Pause ചെയ്ത് ചിന്തിച്ച് തീരുമാനമെടുക്കാനുള്ള നമ്മുടെ കഴിവ് ശക്തിപ്പെടുന്നത്.',
w4:'അതുകൊണ്ട്, ഓരോ ദിവസവും മുടങ്ങാതെ, സത്യസന്ധമായി ട്രാക്ക് ചെയ്യാൻ ശ്രമിക്കുക.',
stH:'ട്രാക്കിംഗിന്റെ ഘട്ടങ്ങൾ',st1:'ട്രാക്കിംഗിൽ പ്രധാനമായും മൂന്ന് ഘട്ടങ്ങളാണ്: നമസ്കാരം, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ, നല്ല ശീലങ്ങൾ വളർത്തൽ.',
sf:['① നമസ്കാരം (7 ദിവസം)','② തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കൽ + ③ നല്ല ശീലങ്ങൾ വളർത്തൽ'],
p1:'നമസ്കാരത്തിലൂടെയാണ് നമ്മുടെ തുടക്കം. രാത്രിയിലെ ട്രാക്കിംഗ് ദിവസം മുഴുവനായി തിരിഞ്ഞുനോക്കാനുള്ള ഒരു വലിയ Pause ആണെന്ന് പറഞ്ഞല്ലോ. അതേപോലെ, ദിവസത്തിനുള്ളിൽ അഞ്ച് തവണ തിരിഞ്ഞുനോക്കാനുള്ള Pause-കളാണ് നമസ്കാരം. അഞ്ച് നേരത്തെ നമസ്കാരം ദിവസത്തെ അഞ്ച് ഭാഗങ്ങളായി തിരിക്കുന്നു. ഓരോ ഭാഗത്തിന്റെയും അവസാനം ഒന്ന് നിർത്തി തിരിഞ്ഞുനോക്കാൻ അത് അവസരം നൽകുന്നു. അതുകൊണ്ട്, Autopilot-ൽ നിന്ന് Intentional-ലേക്കുള്ള മാറ്റത്തിന്റെ അടിത്തറയാണ് നമസ്കാരം.',
p2:'ഓരോ നമസ്കാരവും ഇങ്ങനെ വിലയിരുത്തുന്നു:',p2l:['നമസ്കരിച്ചോ?','കൃത്യസമയത്തും ശരിയായ രീതിയിലുമാണോ?','പ്രേരണ എന്തായിരുന്നു?'],
p3:'ഇതിൽ നമസ്കാരത്തിന്റെ പ്രേരണ വിശകലനമാണ് ഏറ്റവും പ്രധാനം. നമസ്കാരത്തിന് പിന്നിൽ മൂന്ന് തരം പ്രേരണകൾ ഉണ്ടാകാം: കേവല ശീലം, സാമൂഹിക സമ്മർദ്ദം, സ്രഷ്ടാവിന്റെ അംഗീകാരം. ഇതിൽ ആദ്യ രണ്ടും Autopilot-ന്റെ ഭാഗമാണ്. സ്രഷ്ടാവിന്റെ അംഗീകാരം എന്ന പ്രേരണയാണ് നാം ലക്ഷ്യമാക്കേണ്ടത്. കാരണം, കഴിഞ്ഞ ഇടവേളയിൽ അനന്തരഫലം ചിന്തിച്ച് എത്രത്തോളം ലക്ഷ്യാധിഷ്ഠിതമായി ജീവിക്കാൻ സാധിച്ചു എന്നതിന്റെ പ്രതിഫലനമാണ് നമസ്കാരത്തിലെ പ്രേരണ. അതുകൊണ്ട്, ജീവിതം എത്രത്തോളം ലക്ഷ്യാധിഷ്ഠിതമായി മുന്നോട്ട് പോകുന്നു എന്ന് തിരിച്ചറിയാനുള്ള മാനദണ്ഡം ഈ പ്രേരണ വിശകലനമാണ്.',
p4:'അതുകൊണ്ട് ആദ്യം, നമസ്കാരം കൃത്യമായി നിർവഹിക്കുന്ന അവസ്ഥയിലേക്ക് നാം മാറേണ്ടതുണ്ട്. അതായത്, അഞ്ച് നേരവും കൃത്യസമയത്ത്, ശരിയായ രീതിയിൽ, സ്രഷ്ടാവിന്റെ അംഗീകാരം ലക്ഷ്യമാക്കി നമസ്കരിക്കുക. ഇങ്ങനെ 7 ദിവസം തുടർച്ചയായി നിർവഹിച്ചു എന്ന ഘട്ടത്തിൽ എത്തുമ്പോഴാണ് അടുത്ത ഘട്ടം തുടങ്ങാനാകുന്നത്. അതുവരെ നമസ്കാരത്തിൽ തന്നെ ശ്രദ്ധ കേന്ദ്രീകരിക്കും. 7 ദിവസം തുടർച്ചയായി വിലയിരുത്തേണ്ടതിനാൽ, സ്ത്രീകൾ ആർത്തവ ദിവസങ്ങൾ കഴിഞ്ഞ ശേഷം തുടങ്ങുക.',
note:'ശ്രദ്ധിക്കുക: ഏതെങ്കിലും ഒരു ദിവസം ട്രാക്ക് ചെയ്യാതെ വിട്ടുപോയാൽ, ആ ദിവസം പാലിച്ചിട്ടുണ്ടെങ്കിൽ പോലും അത് 7 ദിവസത്തെ തുടർച്ചയെ ബാധിക്കും. പിന്നീട് വീണ്ടും ആദ്യം മുതൽ തുടങ്ങേണ്ടി വരും. അതുകൊണ്ട് ഒരു ദിവസവും ട്രാക്കിംഗ് മുടക്കാതിരിക്കുക.',
b1:'നമസ്കാരം കൃത്യമായാൽ, അതിന്റെ യഥാർത്ഥ പ്രതിഫലനം കാണേണ്ടത് തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കാനുള്ള കരുത്ത് നേടുന്നതിലാണ്.',
b2:'അതുകൊണ്ട്, നമസ്കാരം 7 ദിവസം പൂർണ്ണമായാൽ അടുത്ത ഘട്ടം തെറ്റായ ശീലങ്ങളെ ഒഴിവാക്കലാണ്. എന്നാൽ തിന്മയിൽ നിന്നുള്ള വിട്ടുനിൽക്കൽ ഒരു ദിവസം കൊണ്ട് പൂർണ്ണമായി സാധ്യമാകുന്നതല്ല. അതിനായി നാം സ്വീകരിക്കുന്ന ശാസ്ത്രീയ രീതിയാണ് Delay.',
b3:'തെറ്റായ പ്രവൃത്തിയിലേക്കുള്ള പ്രേരണ വരുമ്പോൾ ഉടൻ പ്രതികരിക്കാതെ, അനന്തരഫലം ചിന്തിച്ച് അത് മാറ്റിവെക്കുക. ഇതാണ് Delay രീതി.',
bkH:'Delay രീതിയുടെ കരുത്ത്',
bk1:'തിന്മ ചെയ്യുന്നതിന്റെ അടിസ്ഥാന കാരണം നമ്മുടെ ആസ്വാദന ത്വരയാണ്. മിക്കപ്പോഴും അത് തെറ്റാണെന്ന ബോധ്യത്തോടെ തന്നെയാണ് നാം അത് ചെയ്യുന്നത്. അപ്പോൾ മനസ്സ് പറയും: “ഇത് അവസാന തവണ. ഇനി ഞാൻ ചെയ്യില്ല.” ആ ആസ്വാദനത്തോടുള്ള ആസക്തി കൂടുന്നതിനനുസരിച്ച് ഈ ചിന്തയും ശക്തമാകും. പക്ഷേ ഈ ചിന്ത ഒരിക്കലും ആ പ്രവൃത്തി നിർത്താൻ സഹായിക്കില്ല. കാരണം അടുത്ത തവണയും ഇതേ ചിന്ത തന്നെയാണ് വരിക.',
bk2:'Delay രീതി ഈ ചിന്തയെ തിരിച്ചിടുന്നു. “ഇത് അവസാന തവണ” എന്നതിന് പകരം, “ഇപ്പോൾ ഞാൻ എന്തായാലും ചെയ്യുന്നില്ല. അത്ര നിർബന്ധമാണെങ്കിൽ പിന്നീട് ആകാം” എന്ന് ചിന്തിക്കുക. അങ്ങനെ, ഉടൻ ചെയ്യണമെന്ന ത്വരയെ ആ നിമിഷം തന്നെ പിടിച്ചുനിർത്തുന്നു. ഇങ്ങനെ ചെയ്യുന്ന ഓരോ Delay-യും തിന്മ ചെയ്യാനുള്ള ആഗ്രഹം കുറയ്ക്കുകയും ആത്മനിയന്ത്രണം വർദ്ധിപ്പിക്കുകയും ചെയ്യും.',
bsI:'അതുകൊണ്ട്, പ്രേരണ വരുന്ന നിമിഷത്തിൽ ഇങ്ങനെ ചെയ്യുക:',
bs:[['Pause','ഉടൻ പ്രതികരിക്കാതെ പിടിച്ചുനിൽക്കുക.'],['ചിന്തിക്കുക','ഇപ്പോൾ ലഭിക്കുന്നത് താൽക്കാലിക ആസ്വാദനം മാത്രം. അതിന് പകരം പിന്നീട് നഷ്ടപ്പെടുന്ന നന്മകളും ഉണ്ടാകാവുന്ന പ്രയാസങ്ങളും എന്തെല്ലാം?'],['മനസ്സിനോട് പറയുക','“ഇപ്പോൾ ഞാൻ ചെയ്യുന്നില്ല. അത്ര നിർബന്ധമാണെങ്കിൽ പിന്നീട് ആകാം.”'],['ശ്രദ്ധ മാറ്റുക','ആ ത്വരയുടെ ശക്തി കുറയ്ക്കാൻ, ഗുണകരമായ മറ്റൊരു പ്രവൃത്തിയിൽ ഏർപ്പെട്ട് ശ്രദ്ധ തിരിക്കുക.']],
whichH:'ഏത് ശീലത്തിൽ നിന്ന് തുടങ്ങണം?',
bw:'ഒരു സമയം ഒരു ശീലം മാത്രം. ഇന്നത്തെ സാഹചര്യം പരിഗണിച്ചുള്ള മുൻഗണനാ ക്രമത്തിലാണ് ശീലങ്ങൾ: മൊബൈൽ, ഭക്ഷണശീലം, പണം ചെലവഴിക്കൽ, സമയം ചെലവഴിക്കൽ. അതുകൊണ്ട് ആദ്യം മൊബൈൽ ഉപയോഗത്തിൽ നിന്ന് തുടങ്ങും. ഇതിന് പുറമെ, ദേഷ്യം, ലഹരി വസ്തുക്കളുടെ ഉപയോഗം പോലെ നിങ്ങൾക്ക് നിയന്ത്രിക്കേണ്ട മറ്റ് ശീലങ്ങളുണ്ടെങ്കിൽ, അവ “മറ്റുള്ളവ” എന്നതിൽ ക്രമം നോക്കാതെ എപ്പോൾ വേണമെങ്കിലും ചേർക്കാം. എന്നാൽ ഇവിടെയും ഒരു സമയം ഒന്ന് എന്ന രീതിയാണ് നല്ലത്: ഒന്ന് സ്ഥിരമായ ശേഷം അടുത്തത് ചേർക്കുക. അതുപോലെ, ഏതെങ്കിലും ശീലം വീണ്ടെടുക്കലിലാണെങ്കിൽ, അത് കഴിയുന്നത് വരെ പുതിയത് ചേർക്കാതിരിക്കുന്നതാണ് നല്ലത്.',
dayH:'ദിവസവും എങ്ങനെ വിലയിരുത്തും?',
bd:'ഓരോ രാത്രിയും, ഇന്ന് ആ ശീലത്തിലേക്കുള്ള പ്രേരണ വന്നപ്പോൾ എന്ത് ചെയ്തു എന്ന് രേഖപ്പെടുത്തുക:',
dNext:'ലിസ്റ്റിൽ നിന്ന് ശീലം തിരഞ്ഞെടുക്കുന്ന ദിവസം ഇത് ചോദിക്കില്ല, പിറ്റേന്ന് മുതലാണ് ചോദിക്കുന്നത്.',
nxH:'അടുത്ത ശീലം എപ്പോൾ?',
bn:'ഓരോ ശീലവും പരമാവധി 7 ദിവസത്തിനുള്ളിൽ നിയന്ത്രണത്തിലാക്കാൻ ശ്രമിക്കുക. 7 ദിവസം തുടർച്ചയായി പച്ചയായാൽ, അത് നിയന്ത്രണത്തിലായോ എന്ന് ആപ്പ് നിങ്ങളോട് ചോദിക്കും. “അതെ” എന്ന് നിങ്ങൾ ഉറപ്പിച്ചാൽ മാത്രമേ അടുത്ത ശീലം തുടങ്ങാനാകൂ. നിയന്ത്രണത്തിലായ ശീലം പിന്നീട് ദിവസവും ഒറ്റ ക്ലിക്കിൽ നോക്കിയാൽ മതി. അതിൽ എപ്പോഴെങ്കിലും വീഴ്ച വന്നാൽ, അത് വീണ്ടും പരിശീലനത്തിലേക്ക് മാറും. അത് വീണ്ടും നിയന്ത്രണത്തിലാകുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.',
g1:'തിന്മയിൽ നിന്ന് മോചനം നേടുന്നതോടൊപ്പം, നല്ല ശീലങ്ങൾ വളർത്തുകയും വേണം. അതുകൊണ്ട്, നമസ്കാരം 7 ദിവസം പൂർണ്ണമായാൽ, തിന്മയിൽ നിന്ന് വിട്ടുനിൽക്കുന്നതിനൊപ്പം ഈ ഘട്ടവും തുടങ്ങാം. നന്മ ആഗ്രഹിക്കാത്തവരില്ല. പക്ഷേ അതിന് തടസ്സം നമ്മുടെ മാറ്റിവെക്കൽ ശീലമാണ് (Procrastination). അതിനെ ബ്രേക്ക് ചെയ്യലാണ് വിജയത്തിന്റെ താക്കോൽ.',
gkH:'ഇപ്പോൾ തന്നെ തുടങ്ങുന്നതിന്റെ കരുത്ത്',
gk1:'നന്മ ചെയ്യണമെന്ന ആഗ്രഹവും അതിനുള്ള പ്ലാനുകളും മിക്കപ്പോഴും നമുക്കുണ്ടാകും. പക്ഷേ ചെയ്യേണ്ട സമയമാകുമ്പോൾ മനസ്സ് പറയും: “ഇപ്പോൾ ചെയ്താൽ ശരിയാകില്ല. ഒന്നുകൂടി ഒരുങ്ങിയിട്ട് അടുത്ത തവണ മുതൽ തുടങ്ങാം.” തിന്മയിലെ “ഇത് അവസാന തവണ” എന്ന ചിന്തയുടെ മറുവശമാണിത്. ഇതും ഒരു മിഥ്യാചിന്തയാണ്. കാരണം അടുത്ത തവണയും നാം ഇതേ ആൾ തന്നെയാണ്, സാഹചര്യത്തിലും പ്രത്യേക മാറ്റമൊന്നും വരാനില്ല. അതുകൊണ്ട് അടുത്ത തവണയും ഇതേ ചിന്ത തന്നെയാണ് വരിക.',
gk2:'ഇവിടെയും ചിന്തയെ തിരിച്ചിടുകയാണ് വേണ്ടത്. “അടുത്ത തവണ മുതൽ” എന്നതിന് പകരം, “ഇപ്പോൾ ഞാൻ എന്തായാലും തുടങ്ങുന്നു. പോരായ്മകളുണ്ടെങ്കിൽ പിന്നീട് പരിഹരിക്കാം” എന്ന് ചിന്തിക്കുക. ഇങ്ങനെ ഇപ്പോൾ തന്നെ തുടങ്ങുന്ന ഓരോ തവണയും മാറ്റിവെക്കൽ ശീലത്തിന്റെ പിടി കുറയുകയും നല്ല ശീലം ഉറയ്ക്കുകയും ചെയ്യും.',
gsI:'അതുകൊണ്ട്, “നാളെ ചെയ്യാം” എന്ന് തോന്നുന്ന നിമിഷത്തിൽ ഇങ്ങനെ ചെയ്യുക:',
gs:[['Pause','മാറ്റിവെക്കാനുള്ള തീരുമാനം പെട്ടെന്ന് നടപ്പിലാക്കാതെ ഒന്ന് നിർത്തുക.'],['ചിന്തിക്കുക','മാറ്റിവെക്കുന്നതിലൂടെ ഇപ്പോൾ എന്ത് ലഭിക്കും? പകരം എന്ത് നഷ്ടപ്പെടും?'],['മനസ്സിനോട് പറയുക','“ഇപ്പോൾ ഞാൻ എന്തായാലും തുടങ്ങുന്നു. പോരായ്മകളുണ്ടെങ്കിൽ പിന്നീട് പരിഹരിക്കാം.”'],['ചെറുതായി തുടങ്ങുക','പൂർണ്ണതയിൽ ചെയ്യാൻ കഴിയില്ലെങ്കിലും, സാധ്യമാകുന്നത്ര ചെറിയ രൂപത്തിലെങ്കിലും ഇപ്പോൾ തന്നെ തുടങ്ങുക. യഥാർത്ഥത്തിൽ ഇതാണ് പ്രായോഗികമായ വഴി. ചെറിയ തുടക്കങ്ങളാണ് പിന്നീട് പൂർണ്ണതയിലേക്ക് വളരുന്നത്.']],
gw:'ജീവിതം ഒറ്റയടിക്കല്ല, ഘട്ടം ഘട്ടമായാണ് മാറുന്നത്. അതുകൊണ്ട് ഇവിടെയും ഒരു സമയം ഒരു ശീലം മാത്രം, ഈ ക്രമത്തിൽ: ഉറക്കം, ശുചിത്വം, വ്യായാമം, പഠനം, സംസാരം, സേവനം. അതുകൊണ്ട് ആദ്യം ഉറക്കം ക്രമീകരിച്ചുകൊണ്ട് തുടങ്ങും. ഇതിന് പുറമെ, സാമൂഹിക ക്ഷേമ പ്രവർത്തനങ്ങൾ, പരിസ്ഥിതി സംരക്ഷണം പോലെ നിങ്ങൾക്ക് വളർത്തേണ്ട മറ്റ് നല്ല ശീലങ്ങളുണ്ടെങ്കിൽ, അവ “മറ്റുള്ളവ” എന്നതിൽ ക്രമം നോക്കാതെ എപ്പോൾ വേണമെങ്കിലും ചേർക്കാം. എന്നാൽ ഇവിടെയും ഒരു സമയം ഒന്ന് എന്ന രീതിയാണ് നല്ലത്: ഒന്ന് സ്ഥിരമായ ശേഷം അടുത്തത് ചേർക്കുക. അതുപോലെ, ഏതെങ്കിലും ശീലം വീണ്ടെടുക്കലിലാണെങ്കിൽ, അത് കഴിയുന്നത് വരെ പുതിയത് ചേർക്കാതിരിക്കുന്നതാണ് നല്ലത്.',
gd:'ഓരോ രാത്രിയും, ഇന്ന് ആ ശീലം പാലിച്ചോ എന്ന് രേഖപ്പെടുത്തുക: പാലിച്ചു / ഇല്ല.',
gn:'തിന്മയുടെ ഭാഗത്ത് പറഞ്ഞത് പോലെ തന്നെ. ഓരോ നന്മയും പരമാവധി 7 ദിവസത്തിനുള്ളിൽ ശീലമാക്കാൻ ശ്രമിക്കുക. 7 ദിവസം തുടർച്ചയായി പാലിച്ച്, ശീലമായി എന്ന് നിങ്ങൾ ഉറപ്പിച്ചാൽ അടുത്തത് തുടങ്ങാം. പിന്നീട് വീഴ്ച വന്നാൽ, അത് വീണ്ടും പരിശീലനത്തിലേക്ക് മാറും. അത് വീണ്ടും ശീലമാകുന്നത് വരെ ലിസ്റ്റിലെ അടുത്ത ശീലം തുടങ്ങാനാകില്ല.'},
en:{
aimH:'The aim: from Autopilot to Intentional',
ap:'<b>Autopilot:</b> Autopilot living is made up of bad habits that chase passing pleasures, and of actions done under social pressure. Here, when an urge arises, we respond without thinking enough about the consequences.',
in:'<b>Intentional:</b> Intentional living is a life lived by the Creator’s laws, for His acceptance. Here, whatever the urge, we do not respond at once. We first think it through and make sure it truly serves the purpose of life, and only then respond.',
aimE:'This change is our aim.',
pzH:'Pause: the key to change',
pz1:'The key to moving from Autopilot to Intentional is the Pause shown above. Its purpose is simple: think about the consequence of an action, and respond only after thinking.',
pz2:'When we speak of consequences, the most important, in the Quranic view, is the life after death. The Quran reminds us:',
pz3:'As said at the outset, what we seek in an intentional life is the Creator’s acceptance. And what we ultimately hope for through that acceptance is to meet Him after death with the contentment and joy of having fulfilled, as far as we could, the responsibilities He entrusted to us. So in every Pause, the final question is this: will this action bring me closer to such a meeting, or take me further from it?',
pz4:'This Pause takes two forms.',
f1h:'1. To give up bad habits',f1:'When habit or social pressure pulls you towards something wrong, think about its consequences: What do I gain for the moment? In return, what good will I lose later, and what difficulties may follow? Thinking this way gives you the strength to stay away from it.',
f2h:'2. To stop putting off good deeds “until tomorrow”',f2:'What often keeps us from doing good is our habit of putting things off (procrastination). When the thought “I’ll do it tomorrow” comes, ask yourself what you gain and what you lose by delaying. Thinking this way builds the habit of acting at once, as far as possible.',
whyH:'Why track?',
w1:'As described above, our method is to Pause whenever an urge arises. But we will not always remember to Pause, especially amid the rush of modern life. That is why we track every night.',
w2:'In fact, this tracking is one big Pause in which we look back over the whole day. The two Pauses differ in one way. The Pause at an urge comes before the action, so that we can think about its consequence. The big Pause of tracking comes after the day is over, so that we can look back and see how far we managed to act in that way. This nightly review is the very self-examination the verse above calls for: “What have I sent ahead for tomorrow?”',
wf:['Urge','Pause: think of the consequence','Action','Night: the big Pause (tracking)','A stronger Pause tomorrow'],
w3:'The insight gained from this review helps us Pause when an urge arises the next day. It is by reviewing each day as it passes that our ability to Pause, think, and then decide grows stronger.',
w4:'So make a point of tracking every day, without a break, and honestly.',
stH:'The stages of tracking',st1:'Tracking has three main stages: prayer, staying away from wrongdoing, and building good habits.',
sf:['① Prayer (7 days)','② Staying away from wrongdoing + ③ Building good habits'],
p1:'We begin with prayer. We said that the nightly tracking is one big Pause to look back over the whole day. In the same way, the prayers are Pauses to look back five times within the day. The five prayers divide the day into five parts, and at the end of each part they give us a moment to stop and look back. That is why prayer is the foundation of the change from Autopilot to Intentional.',
p2:'Each prayer is reviewed with three questions:',p2l:['Did you pray?','Was it on time and in the right way?','What was the motive?'],
p3:'Of these, the motive matters most. A prayer may be driven by one of three motives: mere habit, social pressure, or the Creator’s acceptance. The first two belong to Autopilot; the one to aim for is the Creator’s acceptance. This is because the motive behind a prayer reflects how purposefully, with an eye on consequences, we lived the hours before it. The motive check is therefore the measure of how purposefully our life is moving.',
p4:'So our first task is to establish prayer properly: all five prayers, on time, in the right way, and for the Creator’s acceptance. Once this has been done for 7 days in a row, the next stage can begin. Until then, the focus stays on prayer. Because the 7 days must be continuous, women should begin after their menstrual days.',
note:'Note: if you miss tracking on any day, it breaks the 7-day count, even if you kept everything that day, and you will have to start again. So do not skip tracking on any day.',
b1:'Once prayer is established, its true effect should show in the strength to stay away from wrongdoing.',
b2:'So, after 7 days of complete prayer, the next stage is giving up bad habits. But staying away from wrongdoing cannot be achieved fully in a single day. The science-based method we use for it is Delay.',
b3:'When the urge to do something wrong arises, do not act on it at once; think about the consequence and put it off. This is the Delay method.',
bkH:'Why Delay works',
bk1:'At the root of wrongdoing is our craving for pleasure. Most of the time, we do it fully aware that it is wrong. The mind then says: “This is the last time. I won’t do it again.” The stronger the craving, the stronger this thought becomes. Yet it never helps us stop, because the very same thought returns the next time.',
bk2:'The Delay method turns this thought around. Instead of “this is the last time”, tell yourself: “I am not doing it now, no matter what. If it really matters, it can wait.” This holds back the urge to act in that very moment. Every such Delay weakens the desire for wrong and strengthens self-control.',
bsI:'So, in the moment the urge comes:',
bs:[['Pause','Hold back. Do not respond at once.'],['Think','What I get now is only a passing pleasure. In return, what good will I lose later, and what difficulties may follow?'],['Tell yourself','“I am not doing it now. If it really matters, it can wait.”'],['Shift your focus','To weaken the urge, turn your attention to something else that is worthwhile.']],
whichH:'Which habit comes first?',
bw:'One habit at a time. The habits are listed in order of priority for today’s world: mobile use, eating habits, spending money, and spending time. So we begin with mobile use. If there are other habits you need to control, such as anger or the use of intoxicants, you can add them under “Other” at any time, regardless of the order. Even so, one at a time works best: add the next only once the current one is steady. Likewise, while any habit is in recovery, it is better not to add a new one until the recovery is complete.',
dayH:'How is each day reviewed?',
bd:'Each night, record what you did when the urge for that habit came that day:',
dNext:'This is not asked on the day you choose a habit; it begins the following day.',
nxH:'When does the next habit begin?',
bn:'Aim to bring each habit under control within 7 days at most. After 7 green days in a row, the app will ask whether the habit is under control. Only when you confirm “Yes” can the next habit begin. From then on, a single click each day is enough for a controlled habit. If it ever lapses, it returns to training, and the next habit in the list cannot begin until it is back under control.',
g1:'Freeing ourselves from wrongdoing must go hand in hand with building good habits. So, after 7 days of complete prayer, this stage begins alongside staying away from wrongdoing. Everyone wants to do good; what stands in the way is our habit of putting things off (procrastination). Breaking that habit is the key to success.',
gkH:'Why starting now works',
gk1:'We often have the wish to do good, and even plans for it. But when the time comes, the mind says: “If I do it now, it won’t be done right. Let me prepare a little more and start next time.” This is the mirror image of the “last time” thought in wrongdoing, and it is just as much an illusion. Next time we will be the same person, and our circumstances will hardly have changed, so the same thought will simply return.',
gk2:'Here too, the answer is to turn the thought around. Instead of “from next time”, tell yourself: “I am starting now, no matter what. Any shortcomings can be fixed later.” Each time you start right away, the grip of procrastination loosens and the good habit takes firmer root.',
gsI:'So, in the moment you feel “I’ll do it tomorrow”:',
gs:[['Pause','Stop before acting on the decision to put it off.'],['Think','What do I gain now by putting it off? What do I lose instead?'],['Tell yourself','“I am starting now, no matter what. Any shortcomings can be fixed later.”'],['Start small','Even if you cannot do it perfectly, start now in whatever small way you can. This is, in fact, the practical way: small beginnings are what grow into completeness.']],
gw:'Life changes step by step, not all at once. So here too, one habit at a time, in this order: sleep, hygiene, exercise, learning, speech, and service. We begin by setting our sleep right. If there are other good habits you want to build, such as social welfare work or care for the environment, you can add them under “Other” at any time, regardless of the order. Even so, one at a time works best: add the next only once the current one is steady. Likewise, while any habit is in recovery, it is better not to add a new one until the recovery is complete.',
gd:'Each night, record whether you kept the habit that day: Kept / Not kept.',
gn:'The same as for wrongdoing. Aim to make each good deed a habit within 7 days at most. Once you have kept it for 7 days in a row and confirm that it has become a habit, the next one can begin. If it lapses later, it returns to training, and the next habit in the list cannot begin until it is established again.'}};
/* Malayalam spelling, one form everywhere (v6.0.0) */
for(const k in L.ml)if(typeof L.ml[k]==='string')L.ml[k]=L.ml[k].replace(/ട്രാക്കിങ്/g,'ട്രാക്കിംഗ്').replace(/നിർവ്വഹി/g,'നിർവഹി');

const V2945={ref:'29:45',ar:VERSE.ar,ml:VERSE.ml,en:VERSE.en};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`
/* v6.0.16: palette icons in place of emoji (emoji carry their own colours, outside COLOR.html) */
const LOCKI='<svg class="eic lk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 FIREI='<svg class="eic fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-6.8 0-3.4-2.2-5.6-3.9-7.6-.3 2-1.3 3.2-2.6 3.8.4-3.7-1.4-6.8-4.5-9.4.2 3.9-3 6.4-3 10.8C5 18.6 8 22 12 22z"/></svg>',
 WARNI='<svg class="eic wr" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/></svg>';;
for(const lg of ['ml','en'])for(const k in L[lg]){const v=L[lg][k];if(typeof v==='string'&&/[\u{1F7E2}\u{1F7E1}\u{1F534}\u{1F525}\u26A0]/u.test(v))L[lg][k]=v.replace(/\u{1F7E2}/gu,'<i class="cd g"></i>').replace(/\u{1F7E1}/gu,'<i class="cd y"></i>').replace(/\u{1F534}/gu,'<i class="cd r"></i>').replace(/\u{1F525}\s?/gu,FIREI).replace(/\u26A0\uFE0F?\s?/gu,WARNI)}
const ch=(ic,title,right='')=>`<div class="ch"><span class="ti">${svg(ic)}</span><div class="pi"><div class="pt">${title}</div></div>${right}</div>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fresh=()=>({schemaVersion:4,settings:{lang:'en'},profiles:{},trackingData:{},drafts:{}});
// schemaVersion lets future releases migrate old data safely (see migrate()).
function migrate(d){d.settings=d.settings||{lang:'en'};d.profiles=d.profiles||{};d.trackingData=d.trackingData||{};d.drafts=d.drafts||{};
/* v2: Motive was Yes/No, now habit | pressure | purpose. Saved Yes -> purpose, saved No -> unknown (we can't guess why).
   An unsaved draft's No is cleared so the user simply answers again. */
if((d.schemaVersion||1)<2){const fix=(p,dr)=>{if(p)PR.forEach(k=>{const x=p[k];if(x&&typeof x.motive==='boolean')x.motive=x.motive?'purpose':(dr?null:'unknown')})};
for(const a in d.trackingData)for(const k in d.trackingData[a]||{})fix((d.trackingData[a][k]||{}).prayers);
for(const a in d.drafts)for(const k in d.drafts[a]||{})fix((d.drafts[a][k]||{}).p,true)}
for(const a in d.trackingData)for(const k in d.trackingData[a]||{}){const e=d.trackingData[a][k];if(e&&!HAP.includes(e.happy))e.happy=fromEmo(e.emotions)}
for(const a in d.drafts)for(const k in d.drafts[a]||{}){const x=d.drafts[a][k];if(x&&!('hap' in x))x.hap=fromEmo(x.emo)}
/* v4 (v5.1.0): women's rest periods become per-prayer "rest" answers on saved days; a full rest day becomes a saved day
   with all five prayers rest (its life questions unanswered). Today is never written: it is tracked as usual. The period list is dropped. */
if((d.schemaVersion||1)<4){const dk=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'),today=dk(new Date()),allRest=sv=>({isExempt:false,prayers:Object.fromEntries(PR.map(k=>[k,{prayed:false,motive:null,manner:null,rest:true}])),impact:null,savedAt:sv});
 for(const id in d.profiles){const p=d.profiles[id];if(!p)continue;const td=d.trackingData[id]||(d.trackingData[id]={});
  if(Array.isArray(p.rest))for(const r of p.rest){if(!r||!/^\d{4}-\d{2}-\d{2}$/.test(r.s))continue;const yd=new Date();yd.setDate(yd.getDate()-1);const last=r.e&&r.e<today?r.e:dk(yd);
   for(let x=new Date(r.s+'T00:00:00');dk(x)<=last;x.setDate(x.getDate()+1)){const k=dk(x),o=td[k];if(o&&!o.auto&&!o.isExempt)continue;
    let a=PR.slice(k===r.s?(r.sp|0):0);if(r.e&&k===r.e)a=a.filter(q=>PR.indexOf(q)<r.ep);if(a.length===5)td[k]=allRest((o&&o.savedAt)||new Date(k+'T21:00:00').toISOString())}}
  for(const k in td){const e=td[k];if(e&&e.isExempt){if(k>=today&&e.auto){delete td[k];continue}td[k]=allRest(e.savedAt||new Date(k+'T21:00:00').toISOString())}}
  delete p.rest}}
d.schemaVersion=4;return d}
function load(){let d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){return fresh()}if(!d||!d.schemaVersion)return fresh();
try{return migrate(d)}catch(e){console.error('migrate failed, data kept as is',e);return d}}
let DB=load();
const store=()=>{try{localStorage.setItem(K,JSON.stringify(DB))}catch(e){toast(t('storeErr'))}};
const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):{matches:false};
function applyTheme(){const m=DB.settings.theme||'dark',d=m==='dark'||(m==='system'&&mq.matches);document.documentElement.dataset.theme=d?'dark':'light';const e=document.querySelector('meta[name=theme-color]');e&&e.setAttribute('content',d?'#0f172a':'#1e3a8a');thmUpdate()}
mq.addEventListener&&mq.addEventListener('change',applyTheme);
const THI={light:'sun',dark:'moon'},THL={light:'tLight',dark:'tDark'};
function thmUpdate(){const e=$('[data-theme-seg]');if(!e)return;const c=document.documentElement.dataset.theme||'light';e.innerHTML=`<div class="seg" role="group" aria-label="${t('theme')}">${['light','dark'].map(k=>`<button data-a="theme" data-v="${k}" class="${c===k?'on':''}" aria-pressed="${c===k}" title="${t(THL[k])}">${svg(THI[k])}<span class="sr">${t(THL[k])}</span></button>`).join('')}</div>`}
const S={pid:null,tab:'track'};
try{localStorage.removeItem('srm.dev')}catch(e){}   // tidy the old developer switch from earlier test builds
const t=k=>(L[DB.settings.lang]&&L[DB.settings.lang][k])||L.en[k]||k;
const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); // local date, never UTC
const ini=n=>{n=n.trim();try{return[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(n)][0].segment.toLocaleUpperCase()}catch(e){return Array.from(n)[0].toUpperCase()}};
const P=()=>DB.profiles[S.pid],TD=()=>DB.trackingData[S.pid]||(DB.trackingData[S.pid]={});
const uid=()=>'p_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const dupe=(n,except)=>Object.values(DB.profiles).some(p=>p.id!==except&&p.name.trim().toLocaleLowerCase()===n.trim().toLocaleLowerCase());
let tm;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2200)}
function lang(){thmUpdate();document.documentElement.lang=DB.settings.lang;$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('[data-ip]').forEach(e=>e.placeholder=t(e.dataset.ip));
$$('[data-lang-seg]').forEach(e=>e.innerHTML=langSeg())}
const langSeg=()=>`<div class="seg" role="group" aria-label="${t('lang')}"><button data-a="lang" data-v="en" lang="en" class="${DB.settings.lang==='en'?'on':''}" aria-pressed="${DB.settings.lang==='en'}">English</button><button data-a="lang" data-v="ml" lang="ml" class="${DB.settings.lang==='ml'?'on':''}" aria-pressed="${DB.settings.lang==='ml'}">മലയാളം</button></div>`;
/* ---------- Welcome ---------- */
function plist(newId){$('#welcome').classList.toggle('noprof',!Object.keys(DB.profiles).length);$('#plist').innerHTML=Object.values(DB.profiles).sort((a,b)=>a.createdAt<b.createdAt?-1:1).map(p=>`<button class="pf${p.id===newId?' new':''}" data-a="login" data-id="${p.id}"><span class="av" aria-hidden="true">${esc(ini(p.name))}</span><span class="pn">${esc(p.name)}</span><span class="chev" aria-hidden="true">›</span></button>`).join('')}
function createProfile(){const n=$('#pname').value.trim().replace(/\s+/g,' '),g=$('#pgender').value,e=$('#cpErr');
e.textContent=!n?t('eName'):!g?t('eGender'):dupe(n)?t('eDup'):'';if(e.textContent)return;
const id=uid();DB.profiles[id]={id,name:n,gender:g,createdAt:new Date().toISOString()};DB.trackingData[id]={};store();
$('#pname').value='';$('#pgender').value='';$('#cpForm').classList.remove('open');plist(id)}
function showWelcome(){S.pid=null;$('#app').hidden=true;$('#welcome').hidden=false;closeSheet(true);plist();lang();$('#welcome').scrollTop=0}
function login(id){if(!DB.profiles[id])return;S.pid=id;S.tab='track';S.st=null;$('#welcome').hidden=true;$('#app').hidden=false;history.pushState({tab:'track'},'');go('track',false)}
/* ---------- Shell ---------- */
function go(tab,push=true){if(!S.pid)return;const vw=$('#view');if(vw)vw.classList.remove('inplace');if(push&&tab!==S.tab)history.pushState({tab},'');S.tab=tab;
$('#hI').innerHTML=svg(tab);$('#hT').textContent=t(tab);$('#hS').textContent=t('s_'+tab);
$('#nav').innerHTML=['track','progress','profile'].map(k=>`<button data-a="tab" data-v="${k}" class="${k===tab?'on':''}" aria-current="${k===tab}">${svg(k)}<span>${t(k)}</span></button>`).join('');
({track:vTrack,progress:vProgress,profile:vProfile})[tab]();$('#view').scrollTop=0}
const redraw=()=>{lang();if(S.pid)go(S.tab,false);else plist()};
/* ---------- Track (v5.1.0): one step at a time ----------
   0 start (59:18) · 1–5 one prayer each · 6 wrongdoing · 7 good · 8 mindful of the Creator · review (+ tomorrow's decisions) → Save → day seal.
   6–8 are asked only when every prayer that is not "rest" was performed (a full rest day too, with its own wording).
   Women can answer a prayer "Rest" (stored as prayed:false, rest:true). A day that is not saved is simply "not tracked". */
/* TEST builds only (time window off): index.html?lock shows the before-8:30 PM screen for review */
const LOCKP=!ENFORCE_TIME_WINDOW&&/[?&]lock\b/.test(location.search);
const hour=()=>new Date().getHours(),isOpen=()=>LOCKP?false:(!ENFORCE_TIME_WINDOW||(()=>{const d=new Date();return d.getHours()*60+d.getMinutes()>=1230})());   // Track opens 9:00 PM – 11:59 PM
const PN=k=>t('p_'+k);
const blankP=()=>Object.fromEntries(PR.map(k=>[k,{prayed:null,motive:null,manner:null}]));
function draft(){const dr=DB.drafts[S.pid]||(DB.drafts[S.pid]={}),d=dk();for(const k in dr)if(k!==d)delete dr[k];
const x=dr[d]||(dr[d]={p:blankP(),impact:null,dec:[]});
if(!x.p)x.p=blankP();if(!IMP.includes(x.impact))x.impact=null;if(!Array.isArray(x.dec))x.dec=[];
if(!x.chg||typeof x.chg!=='object')x.chg={};if(!Array.isArray(x.sel))x.sel=chgSel().map(o=>o.id);return x}
/* ---------- Positive change: 10 steps, chosen one by one; each chosen step is checked ✓ / ✕ every day from the day after it was chosen ---------- */
/* v5.3.6: mobile first — the habit that most keeps people on autopilot today (and the animation's own example) */
const CH=['mobile','sleep','hygiene','food','exercise','money','study','speech','service','env'],CHG={speech:'rel',service:'rel',env:'env'};
const chgSel=()=>{const a=(P()&&Array.isArray(P().chgSel))?P().chgSel:[];return a.filter(o=>o&&CH.includes(o.id)&&/^\d{4}-\d{2}-\d{2}$/.test(o.since)).sort((x,y)=>CH.indexOf(x.id)-CH.indexOf(y.id))};
const chN=id=>`${CH.indexOf(id)+1}. ${t('ch_'+id)}`;   // numbered step name (1–10)
const chgDue=()=>chgSel().filter(o=>o.since<dk()).map(o=>o.id);   // chosen on an earlier day: checked today
const chgDone=D=>chgDue().every(id=>typeof D.chg[id]==='boolean');
/* a step's state up to a day: rs not checked yet · er never kept · wn a lapse in the last 7 days · ok steady */
function chgState(id,since,end){const td=TD(),from=dk(addD(new Date(end+'T00:00:00'),-6));let any=false,kept=false,lapse7=false;
for(const k in td){if(k<=since||k>end)continue;const v=td[k]&&td[k].chg&&td[k].chg[id];if(typeof v!=='boolean')continue;any=true;if(v)kept=true;else if(k>=from)lapse7=true}
if(any&&kept&&!lapse7)for(let d=new Date(end+'T00:00:00');dk(d)>since&&dk(d)>=from;d=addD(d,-1)){const v=td[dk(d)]&&td[dk(d)].chg&&td[dk(d)].chg[id];if(v!==true){lapse7=true;break}}   // v5.4.0: an untracked day in the last 7 is not "kept every day"
return!any?'rs':!kept?'er':lapse7?'wn':'ok'}
const CHSYM={ok:'✓',wn:'!',er:'✕',rs:'•'};
/* v5.4.0 one change at a time: the chosen ones (saved + chosen today in the draft) are shown, plus the next one in order once
   7 days have passed since the last one was chosen. The rest stay hidden. Returns {sel, next|null, wait (days left, 0 = open)} */
function chgOpen(D){const sv=chgSel(),sel=CH.filter(id=>sv.some(o=>o.id===id)||(D&&D.sel.includes(id)));
 const nx=CH.find(id=>!sel.includes(id))||null;if(!nx)return{sel,next:null,wait:0};if(!sel.length)return{sel,next:nx,wait:0};
 const today=dk(),last=sel.map(id=>(sv.find(o=>o.id===id)||{since:today}).since).sort().pop(),open=dk(addD(new Date(last+'T00:00:00'),7));
 const wait=open<=today?0:Math.round((new Date(open+'T00:00:00')-new Date(today+'T00:00:00'))/864e5);return{sel,next:nx,wait}}
const chgChips=end=>`<div class="chps">${chgSel().map(o=>{const c=chgState(o.id,o.since,end);return`<span class="chp ${c}"><i aria-hidden="true">${CHSYM[c]}</i>${chN(o.id)}</span>`}).join('')}</div>`;
const saved=()=>!!TD()[dk()];
const isRestP=x=>!!(x&&x.rest);
const dueK=D=>PR.filter(k=>!isRestP(D.p[k]));
const pDone=x=>x.prayed!==null&&(x.prayed!==true||(x.motive!==null&&x.manner!==null));
const answered=D=>PR.every(k=>pDone(D.p[k]));
const anyNo=D=>dueK(D).some(k=>D.p[k].prayed===false);
const unlocked=D=>answered(D)&&dueK(D).every(k=>D.p[k].prayed===true);   // a full rest day: nothing due, so the questions are asked
const fullRestD=D=>PR.every(k=>isRestP(D.p[k]));
/* v5.3.0: a missed prayer makes only the wrongdoing question not apply; positive change is always asked */
function valid(D){if(!answered(D))return false;if(!anyNo(D)&&!D.impact)return false;return chgDone(D)}
/* the decisions ticked; on a day a prayer was missed, the prayer decision is always among them and cannot be unticked */
const decSel=D=>anyNo(D)&&!D.dec.includes('prayer')?['prayer',...D.dec]:D.dec;
const MOT=['habit','pressure','purpose'];
const MOTD=['habit','pressure','purpose'];   // v5.3.0: autopilot motives first, the Creator’s approval last (data values unchanged)
const LIFE=['wrong','chg'],LF={wrong:'impact'};
const STEPS=D=>s2Open()?['start',...(pMode()==='ct'?['p1',...(p1Det(D)?PR:[])]:PR),'bad','good']:['start',...PR,'lk'];   // v5.3.2: saved from the positive-change step (no separate save screen)
function stepDone(s,D){if(PR.includes(s))return pDone(D.p[s]);if(s==='wrong')return anyNo(D)||!!D.impact;if(s==='chg')return chgDone(D);return false}
function resumeStep(D){const pristine=PR.every(k=>D.p[k].prayed===null);if(pristine)return'start';return STEPS(D).find(s=>s!=='start'&&!stepDone(s,D))||'chg'}
/* one prayer's colour in the 5-part ring: green fully right · amber lacking · red missed · soft rest · empty not answered */
const segOf=x=>!x||x.prayed===null?'em':isRestP(x)?'rs':x.prayed===false?'er':(x.motive===null||x.manner===null)?'em':(x.motive==='purpose'&&x.manner===true)?'ok':'wn';
const SEGC={ok:'var(--cb-ok)',wn:'var(--cb-warn)',er:'var(--cb-err)',rs:'var(--cb-blue-light)',em:'var(--line)'};
function ring5(seg,size,stroke,center,cls=''){const r=(size-stroke)/2,c=size/2,L5=2*Math.PI*r,g=L5*.035,sl=L5/5-g;
return`<span class="r5 ${cls}" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">${seg.map((s,i)=>`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${SEGC[s]}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${sl} ${L5-sl}" stroke-dashoffset="${-(i*L5/5)+L5/4-g/2}" style="--d:${i*90}ms"/>`).join('')}</svg>${center?`<span class="r5c">${center}</span>`:''}</span>`}
function pRing(f,size,stroke,center,col='var(--accent)'){const r=(size-stroke)/2,C=2*Math.PI*r;
return`<span class="r5" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/>${f>0?`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${Math.min(f,1)*C} ${C}" transform="rotate(-90 ${size/2} ${size/2})"/>`:''}</svg><span class="r5c">${center}</span></span>`}
const lst=a=>DB.settings.lang==='ml'?a.join(', '):(()=>{try{return new Intl.ListFormat('en',{type:'conjunction'}).format(a)}catch(e){return a.join(', ')}})();
/* ---------- tomorrow's decisions ----------
   Always three options: one about prayer, one about wrongdoing, one about good, built from today's answers.
   Stored as keys (never as text) so the wording can change and the meaning stays: {a, k, ps?, from?} */
function decOpts(D){const due=dueK(D),male=P().gender==='male',miss=due.filter(k=>D.p[k].prayed===false);let pr;
if(fullRestD(D))pr={a:'prayer',k:'rest'};
else if(miss.length===1)pr={a:'prayer',k:'miss',ps:miss};
else if(miss.length>1)pr={a:'prayer',k:'missN',ps:miss};
else{const mo=due.filter(k=>D.p[k].motive&&D.p[k].motive!=='purpose'),ma=due.filter(k=>D.p[k].manner===false),jx=male?due.filter(k=>D.p[k].manner===true&&D.p[k].jx===true):[];
 pr=mo.length?{a:'prayer',k:'mot',ps:mo}:ma.length?{a:'prayer',k:'man',ps:ma}:jx.length?{a:'prayer',k:'jx',ps:jx}:{a:'prayer',k:'all'}}
return[pr,{a:'wrong',k:'wrong',from:D.impact||null},{a:'good',k:'good',from:D.good||null}]}
function decText(o,now){const ps=(o.ps||[]).map(PN),one=ps.length===1,K=k=>now?k.replace(/^d/,'n'):k;
switch(o.k){case'miss':return tf(K('dMiss'),{p:ps[0]});case'missN':return t(K('dMissN'));
case'mot':return one?tf(K('dMot'),{p:ps[0]}):t(K('dMotAll'));case'man':return one?tf(K('dMan'),{p:ps[0]}):t(K('dManAll'));
case'jx':return one?tf(K('dJx'),{p:ps[0]}):tf(K('dJxAll'),{l:lst(ps)});case'all':return t(K('dAll'));case'rest':return t(K('dRest'));
case'wrong':return t(K('dWr_'+(o.from||'average')));case'good':return t(K('dGd_'+(o.from==='better'?'better':o.from==='average'?'average':'poor')))}return''}
function decToday(o,D){const ps=(o.ps||[]).map(PN),one=ps.length===1;
switch(o.k){case'miss':return tf('tMiss',{p:ps[0]});case'missN':return tf('tMissN',{n:ps.length});
case'mot':return one?tf(D.p[o.ps[0]].motive==='pressure'?'tPrs':'tHab',{p:ps[0]}):tf('tMotAll',{l:lst(ps)});
case'man':return one?tf('tMan',{p:ps[0]}):tf('tManAll',{l:lst(ps)});case'jx':return one?tf('tJx',{p:ps[0]}):tf('tJxAll',{l:lst(ps)});
case'all':return t('tAll');case'rest':return t('tRest');case'wrong':return o.from?t('tWr_'+o.from):'';case'good':return o.from?t('tGd_'+o.from):''}return''}
/* was a decision kept? checked against the next day's own answers (nothing new is asked)
   ok kept · no not kept · vr valid reason (congregation) · na cannot be assessed · un next day not tracked */
function decRes(o,E){if(!E||!E.prayers)return'un';const p=E.prayers,nr=k=>p[k]&&!p[k].rest,tg=(o.ps&&o.ps.length&&o.k!=='missN'?o.ps:PR).filter(nr);
switch(o.k){case'miss':case'missN':return!tg.length?'na':tg.every(k=>p[k].prayed)?'ok':'no';
case'mot':return!tg.length?'na':tg.every(k=>p[k].prayed&&p[k].motive==='purpose')?'ok':'no';
case'man':return!tg.length?'na':tg.every(k=>p[k].prayed&&p[k].manner===true)?'ok':'no';
case'jx':if(!tg.length)return'na';if(tg.every(k=>p[k].prayed&&p[k].manner===true&&p[k].jx!==true))return'ok';return tg.every(k=>p[k].prayed&&p[k].manner===true)?'vr':'no';
case'all':return!tg.length?'na':tg.every(k=>p[k].prayed&&p[k].motive==='purpose'&&p[k].manner===true)?'ok':'no';
case'rest':return!IMP.includes(E.dhikr)?'na':E.dhikr==='better'?'ok':'no';
case'wrong':case'good':{const v=E[o.k==='wrong'?'impact':'good'];if(!IMP.includes(v))return'na';return(o.from==='poor'?['better','average']:['better']).includes(v)?'ok':'no'}}return'na'}
const decList=e=>e&&Array.isArray(e.intent)?e.intent:[];
/* every decision whose day has come and is saved (or has passed): {t: target day, a, r} */
function decAll(){const td=TD(),today=dk(),out=[];
for(const k of Object.keys(td).sort()){const L0=decList(td[k]);if(!L0.length)continue;const tk=dk(addD(new Date(k+'T00:00:00'),1));
 if(tk>today||(tk===today&&!td[tk]))continue;L0.forEach(o=>out.push({t:tk,a:o.a,r:decRes(o,td[tk])}))}return out}
function decStats(){const A=decAll(),from=dk(addD(d0(new Date()),-6)),W=A.filter(x=>x.t>=from),c=L1=>({k:L1.filter(x=>x.r==='ok').length,n:L1.filter(x=>x.r==='ok'||x.r==='no').length});
return{w:c(W),all:c(A),area:Object.fromEntries(['prayer','wrong','good'].map(a=>[a,c(W.filter(x=>x.a===a))]))}}
/* a decision as shown the next day: in its "today" form (ഇന്ന് …), complete on its own — no "yesterday" line is needed.
   As made (Review, and the day seal's list for tomorrow) it keeps its "tomorrow" form with the day's own line above it. */
const quotesNow=L1=>L1.map(o=>`<p class="dquote">${esc(decText(o,true))}</p>`).join('');
function quotes(L1,E){const D=E&&E.prayers?asDraft(E):null;
return L1.map(o=>{const c=D?decToday(o,D):'';return`<div class="dpair">${c?`<p class="dctx">${esc(c)}</p>`:''}<p class="dquote">“${esc(decText(o))}”</p></div>`}).join('')}
/* ---------- screens ---------- */
function vTrack(){const v=$('#view');v.classList.remove('ro');
if(!isOpen()){v.innerHTML=lockView();lockFit();requestAnimationFrame(()=>{lockFit();introPlay()});return}
if(saved()){v.innerHTML=sealView();return}
const D=draft(),L0=STEPS(D);if(!S.st||!L0.includes(S.st)||S.stDay!==dk()){S.st=resumeStep(D);S.stDay=dk();S.rev=false}
v.innerHTML=stepView(D);maybeWin();requestAnimationFrame(introPlay)}
function stepTop(D){const L0=STEPS(D).filter(s=>s!=='start'),i=L0.indexOf(S.st),segs=PR.map(k=>segOf(D.p[k]));if(S.mxDay!==dk()){S.mxDay=dk();S.mx=-1}S.mx=Math.max(S.mx,i);/* E4: only steps already reached can show their colour */
return`<div class="stp-top"><button class="stp-bk${S.st==='start'?' off':''}" data-a="stPrev" aria-label="${t('stBack')}"${S.st==='start'?' tabindex="-1" aria-hidden="true"':''}>‹</button><div class="stp-mid"><span class="stp-rg">${ring5(segs,50,5,'',S.st==='start'?'anim':'')}<span class="stp-n">${i+1}/${L0.length}</span></span></div><span class="stp-bk sp"></span></div>
<div class="stp-dots" aria-hidden="true">${L0.map((s,j)=>`<i class="${s===S.st?'c':j<=S.mx&&stepDone(s,D)?'d':''} k-${secOf(s)}"></i>`).join('')}</div>`}   // progress only; jump back from Review's rows (48px)
/* collapsible block: opens and closes smoothly (grid rows 0fr ↔ 1fr) instead of appearing at once */
const clp=(c,open,inner)=>`<div class="clp${open?'':' shut'}" data-c="${c}"><div>${inner}</div></div>`;
/* v5.3.0 intro: Autopilot Living → Intentional Living → prayer, 5 Pauses (SVG + CSS, ~14.5 s). Shown on the Track start screen
   every time it opens after 8:30 PM until the day is saved. It waits (ia-hold) while a sheet is open, then plays once; tap replays. */
const IA1="<svg viewBox=\"0 0 320 196\" aria-hidden=\"true\"><defs>\n <linearGradient id=\"ia-wp\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1e3a8a\"/><stop offset=\".55\" stop-color=\"#3b82f6\"/><stop offset=\"1\" stop-color=\"#60a5fa\"/></linearGradient>\n <linearGradient id=\"ia-im\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93c5fd\"/><stop offset=\"1\" stop-color=\"#1e3a8a\"/></linearGradient>\n</defs>\n  <g class=\"ia-f1s ia-bxa ia-tb\"><rect class=\"ia-bxr\" x=\"14.0\" y=\"4\" width=\"84\" height=\"24\" rx=\"7\"/><text class=\"ia-bxt\" x=\"56\" y=\"20.5\" text-anchor=\"middle\">Stimulus</text></g><g class=\"ia-f1r ia-bxa ia-tb\"><rect class=\"ia-bxr\" x=\"220.0\" y=\"4\" width=\"88\" height=\"24\" rx=\"7\"/><text class=\"ia-bxt\" x=\"264\" y=\"20.5\" text-anchor=\"middle\">Response</text></g>\n  <g class=\"ia-a-ph\" transform=\"translate(24,36)\"><g class=\"ia-tb ia-a-php\"><defs><clipPath id=\"ia-ac\"><rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\"/></clipPath></defs>\n  <rect x=\"0\" y=\"0\" width=\"64\" height=\"124\" rx=\"12\" fill=\"var(--dev)\" stroke=\"var(--dev-edge)\" stroke-width=\"1.5\"/>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\" fill=\"url(#ia-wp)\"/>\n  <rect x=\"11\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/>\n  <rect x=\"24\" y=\"8\" width=\"16\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/>\n  <text x=\"10\" y=\"12.5\" font-size=\"5\" font-weight=\"600\" fill=\"#ffffff\" font-family=\"Inter\">9:41</text>\n  <g clip-path=\"url(#ia-ac)\"><g class=\"ia-a-nt\">\n    <rect x=\"7\" y=\"17\" width=\"50\" height=\"17\" rx=\"5\" fill=\"#ffffff\" opacity=\".96\"/>\n    <rect x=\"10\" y=\"20.5\" width=\"10\" height=\"10\" rx=\"3\" fill=\"var(--cb-err)\"/>\n    <path d=\"M15 28 l-2.6-2.6 a1.6 1.6 0 0 1 2.6-2 a1.6 1.6 0 0 1 2.6 2 z\" fill=\"#ffffff\"/>\n    <rect x=\"23\" y=\"21.5\" width=\"24\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-navy)\"/>\n    <rect x=\"23\" y=\"26.5\" width=\"17\" height=\"2.2\" rx=\"1.1\" fill=\"var(--cb-text-muted)\"/>\n  </g></g>\n  <circle class=\"ia-a-pg\" cx=\"32\" cy=\"25\" r=\"20\" fill=\"none\" stroke=\"var(--cb-err)\" stroke-width=\"1.5\" opacity=\"0\"/></g></g>\n  <path class=\"ia-a-ar\" pathLength=\"1\" d=\"M100 98 H214\" fill=\"none\" stroke=\"var(--cb-err)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <path class=\"ia-a-hd\" d=\"M211 90 L222 98 L211 106\" fill=\"none\" stroke=\"var(--cb-err)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <g transform=\"translate(232,36)\"><g class=\"ia-tb ia-a-r\"><defs><clipPath id=\"ia-a2c\"><rect x=\"4\" y=\"16\" width=\"56\" height=\"104\" rx=\"2\"/></clipPath><clipPath id=\"ia-a2o\"><rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\"/></clipPath></defs>\n  <rect x=\"0\" y=\"0\" width=\"64\" height=\"124\" rx=\"12\" fill=\"var(--dev)\" stroke=\"var(--cb-err)\" stroke-width=\"2\"/>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\" fill=\"#ffffff\"/>\n  <g clip-path=\"url(#ia-a2c)\"><g class=\"ia-a2-sc\"><circle cx=\"12\" cy=\"20\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"18.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"26\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"38\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 56 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 63 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"60\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"76\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"74.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"82\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"94\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 112 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 119 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"116\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"132\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"130.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"138\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"150\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 168 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 175 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"172\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"188\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"186.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"194\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"206\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 224 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 231 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"228\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/></g></g>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"13\" fill=\"#ffffff\" clip-path=\"url(#ia-a2o)\"/>\n  <rect x=\"24\" y=\"8\" width=\"16\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/>\n  <text x=\"10\" y=\"12.5\" font-size=\"5\" font-weight=\"600\" fill=\"#0f172a\" font-family=\"Inter\">9:41</text></g></g>\n  <g class=\"ia-a-th\"><path d=\"M264 160 q0 -12 0 -22\" stroke=\"var(--cb-slate-mid)\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".35\" fill=\"none\"/><ellipse cx=\"264\" cy=\"134\" rx=\"7.5\" ry=\"9.5\" fill=\"var(--cb-slate-mid)\" opacity=\".55\" stroke=\"#ffffff\" stroke-width=\"1.5\"/></g>\n  <text class=\"ia-cap ia-a-cs\" x=\"56\" y=\"186\" text-anchor=\"middle\">Notification</text><text class=\"ia-cap ia-a-cr\" x=\"264\" y=\"186\" text-anchor=\"middle\">Scrolling</text>\n</svg>",IA2="<svg viewBox=\"0 0 320 196\" aria-hidden=\"true\">\n  <g class=\"ia-f2s ia-tb\"><rect class=\"ia-bxr\" x=\"4.0\" y=\"4\" width=\"84\" height=\"24\" rx=\"7\"/><text class=\"ia-bxt\" x=\"46\" y=\"20.5\" text-anchor=\"middle\">Stimulus</text></g><g class=\"ia-f2p ia-tb\"><rect class=\"ia-bxr\" x=\"115.0\" y=\"4\" width=\"70\" height=\"24\" rx=\"7\"/><text class=\"ia-bxt\" x=\"150\" y=\"20.5\" text-anchor=\"middle\">Pause</text></g><g class=\"ia-f2r ia-tb\"><rect class=\"ia-bxr\" x=\"220.0\" y=\"4\" width=\"88\" height=\"24\" rx=\"7\"/><text class=\"ia-bxt\" x=\"264\" y=\"20.5\" text-anchor=\"middle\">Response</text></g>\n  <g transform=\"translate(14,36)\"><g class=\"ia-tb\"><defs><clipPath id=\"ia-bc\"><rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\"/></clipPath></defs>\n  <rect x=\"0\" y=\"0\" width=\"64\" height=\"124\" rx=\"12\" fill=\"var(--dev)\" stroke=\"var(--dev-edge)\" stroke-width=\"1.5\"/>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\" fill=\"url(#ia-wp)\"/>\n  <rect x=\"11\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"30\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"47\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"64\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"11\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"26\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/><rect x=\"41\" y=\"81\" width=\"10\" height=\"10\" rx=\"3\" fill=\"#ffffff\" opacity=\".22\"/>\n  <rect x=\"24\" y=\"8\" width=\"16\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/>\n  <text x=\"10\" y=\"12.5\" font-size=\"5\" font-weight=\"600\" fill=\"#ffffff\" font-family=\"Inter\">9:41</text>\n  <g clip-path=\"url(#ia-bc)\"><g class=\"ia-b-nt\">\n    <rect x=\"7\" y=\"17\" width=\"50\" height=\"17\" rx=\"5\" fill=\"#ffffff\" opacity=\".96\"/>\n    <rect x=\"10\" y=\"20.5\" width=\"10\" height=\"10\" rx=\"3\" fill=\"var(--cb-err)\"/>\n    <path d=\"M15 28 l-2.6-2.6 a1.6 1.6 0 0 1 2.6-2 a1.6 1.6 0 0 1 2.6 2 z\" fill=\"#ffffff\"/>\n    <rect x=\"23\" y=\"21.5\" width=\"24\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-navy)\"/>\n    <rect x=\"23\" y=\"26.5\" width=\"17\" height=\"2.2\" rx=\"1.1\" fill=\"var(--cb-text-muted)\"/>\n  </g></g>\n  <circle class=\"ia-b-pg\" cx=\"32\" cy=\"25\" r=\"20\" fill=\"none\" stroke=\"var(--cb-err)\" stroke-width=\"1.5\" opacity=\"0\"/></g></g>\n  <path class=\"ia-b-ar\" pathLength=\"1\" d=\"M90 98 H122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <g class=\"ia-b-rp1 ia-tb\"><circle cx=\"150\" cy=\"98\" r=\"22\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/></g>\n  <g class=\"ia-b-rp2 ia-tb\"><circle cx=\"150\" cy=\"98\" r=\"22\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/></g>\n  <g class=\"ia-b-pz ia-tb\">\n    <g class=\"ia-b-br ia-tb\"><circle cx=\"150\" cy=\"98\" r=\"27\" fill=\"var(--accent)\" opacity=\".16\"/></g>\n    <circle class=\"ia-b-rg\" pathLength=\"1\" cx=\"150\" cy=\"98\" r=\"24\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" transform=\"rotate(-90 150 98)\"/>\n    <circle cx=\"150\" cy=\"98\" r=\"19\" fill=\"var(--accent)\"/>\n    <rect x=\"143\" y=\"90\" width=\"5\" height=\"16\" rx=\"2\" fill=\"#ffffff\"/><rect x=\"152\" y=\"90\" width=\"5\" height=\"16\" rx=\"2\" fill=\"#ffffff\"/>\n  </g>\n  <path class=\"ia-b-dn\" pathLength=\"1\" d=\"M178 98 H214\" fill=\"none\" stroke=\"var(--cb-ok)\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <path class=\"ia-b-dh\" d=\"M211 90 L222 98 L211 106\" fill=\"none\" stroke=\"var(--cb-ok)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  <g transform=\"translate(232,36)\"><g class=\"ia-tb ia-b-sp\"><g class=\"ia-b-dim\"><defs><clipPath id=\"ia-b2c\"><rect x=\"4\" y=\"16\" width=\"56\" height=\"104\" rx=\"2\"/></clipPath><clipPath id=\"ia-b2o\"><rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\"/></clipPath></defs>\n  <rect x=\"0\" y=\"0\" width=\"64\" height=\"124\" rx=\"12\" fill=\"var(--dev)\" stroke=\"var(--cb-err)\" stroke-width=\"2\"/>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"116\" rx=\"9\" fill=\"#ffffff\"/>\n  <g clip-path=\"url(#ia-b2c)\"><g class=\"ia-b2-sc\"><circle cx=\"12\" cy=\"20\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"18.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"26\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"38\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 56 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 63 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"60\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"76\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"74.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"82\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"94\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 112 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 119 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"116\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"132\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"130.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"138\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"150\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 168 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 175 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"172\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/><circle cx=\"12\" cy=\"188\" r=\"3.5\" fill=\"var(--cb-blue-light)\"/>\n    <rect x=\"18\" y=\"186.6\" width=\"20\" height=\"2.6\" rx=\"1.3\" fill=\"var(--cb-line-subtle)\"/>\n    <rect x=\"8\" y=\"194\" width=\"48\" height=\"30\" rx=\"3\" fill=\"url(#ia-im)\"/>\n    <circle cx=\"23\" cy=\"206\" r=\"5\" fill=\"#ffffff\" opacity=\".35\"/><path d=\"M8 224 l14 -12 l10 8 l8 -6 l16 10 z\" fill=\"#ffffff\" opacity=\".18\"/>\n    <path d=\"M12 231 l-2.4-2.4 a1.5 1.5 0 0 1 2.4-1.9 a1.5 1.5 0 0 1 2.4 1.9 z\" fill=\"var(--cb-err)\"/>\n    <rect x=\"18\" y=\"228\" width=\"28\" height=\"2.4\" rx=\"1.2\" fill=\"var(--cb-line-subtle)\"/></g></g>\n  <rect x=\"4\" y=\"4\" width=\"56\" height=\"13\" fill=\"#ffffff\" clip-path=\"url(#ia-b2o)\"/>\n  <rect x=\"24\" y=\"8\" width=\"16\" height=\"5\" rx=\"2.5\" fill=\"#0f172a\"/>\n  <text x=\"10\" y=\"12.5\" font-size=\"5\" font-weight=\"600\" fill=\"#0f172a\" font-family=\"Inter\">9:41</text></g></g></g>\n  <g class=\"ia-b-x ia-tb\"><circle cx=\"264\" cy=\"98\" r=\"19\" fill=\"var(--surface)\" opacity=\".9\"/><path d=\"M254 88 L274 108 M274 88 L254 108\" stroke=\"var(--cb-err)\" stroke-width=\"5\" stroke-linecap=\"round\"/></g>\n  <text class=\"ia-cap ia-b-cs\" x=\"46\" y=\"186\" text-anchor=\"middle\">Notification</text>\n  <text class=\"ia-cap ia-b-tk\" x=\"150\" y=\"186\" text-anchor=\"middle\">Thinking<tspan class=\"ia-b-d1\">.</tspan><tspan class=\"ia-b-d2\">.</tspan><tspan class=\"ia-b-d3\">.</tspan></text>\n  <text class=\"ia-cap ia-b-cr\" x=\"264\" y=\"186\" text-anchor=\"middle\">No scrolling</text>\n</svg>";
function introHTML(loop){return`<div class="ia ia-play ia-hold" data-a="iaR"${loop?' data-loop="1"':''} role="img" aria-label="Autopilot Living: Stimulus → Response. Intentional Living: Stimulus → Pause → Response. ${esc(t('iaT'))}: ${esc(t('iaP1'))}">
<div class="ia-stg">
<section class="ia-sc ia-s1"><div class="ia-sh"><b>Autopilot Living</b></div>${IA1}</section>
<section class="ia-sc ia-s2"><div class="ia-sh"><b>Intentional Living</b></div>${IA2}</section>
<section class="ia-sc ia-s3"><div class="ia-sh"><b>${t('iaT')}</b><p class="ia-sub">${t('iaP1')}</p></div><div class="ia-pr5"><i class="ia-ln"></i>${PR.map(k=>`<div class="ia-pd"><span class="ia-pc"></span><small>${PN(k)}</small></div>`).join('')}</div><p class="ia-pmsg">${t('iaP2')}</p></section>
</div><div class="ia-nav" aria-hidden="true"><i class="ia-d1"></i><i class="ia-d2"></i><i class="ia-d3"></i></div><p class="ia-hint">${t('iaHint')}</p></div>`}
function introPlay(){const ia=$('#view .ia.ia-hold');if(ia&&!sheetOpen)ia.classList.remove('ia-hold')}
function introReplay(ia){clearTimeout(ia._lp);ia.classList.remove('ia-play','ia-hold');void ia.offsetWidth;ia.classList.add('ia-play')}
/* looping (lock screen): when the last line has risen, rest 3.5 s on the prayer card, then play again */
document.addEventListener('animationend',e=>{if(e.animationName!=='iarise')return;const ia=e.target.closest('.ia[data-loop]');if(!ia)return;clearTimeout(ia._lp);const go=()=>{if(!ia.isConnected)return;if(document.hidden){ia._lp=setTimeout(go,3500);return}introReplay(ia)};ia._lp=setTimeout(go,3500)});
function stepView(D){const s=S.st;let b;
if(s==='start'){const any=Object.keys(TD()).length;
 b=`${introHTML()}<button class="btn pri wide" data-a="stNext">${t('stStart')}</button>${any?`<button class="btn ghost wide stp-w" data-a="win">${svg('insights')}<span>${t('winOpen')}</span></button>`:''}`}
else if(PR.includes(s))b=prayerStep(s,D);
else if(LF[s])b=lifeStep(s,D);
else if(s==='chg')b=chgStep(D);
else b=reviewStep(D);
if(s==='start'||s==='review'||s==='chg')return`<div class="stp" data-st="${s}">${stepTop(D)}<div class="stp-b">${b}</div></div>`;
/* the 8 question steps share one frame: every question step is laid, hidden, in the same grid cell, so the frame is always
   as tall as the tallest of them (any language, width or font) and never changes size from step to step. The visible step is
   centred in it; the Next button sits at its foot, always in the same place. Sizers carry no data-* hooks, so nothing reaches them. */
const sz=[PR.includes(s)?null:prayerStep('fajr',D),...LIFE.filter(x=>x!==s&&LF[x]).map(x=>lifeStep(x,D))].filter(Boolean).map(h=>`<div class="fr-p fr-z" aria-hidden="true" inert>${h.replace(/ (data-[a-z]+|id)="[^"]*"/g,'')}</div>`).join('');
return`<div class="stp" data-st="${s}">${stepTop(D)}<div class="stp-b fr"><div class="fr-g"><div class="fr-p">${b}</div>${sz}</div>${nxBtn(s,D)}</div></div>`}
/* Next: always there. Filled where it is the way on (a man's jama'ah choice; a step opened again, which does not move on by itself);
   outlined where the answer already moves on; faint until the step is answered. */
function nxCls(s,D){const done=stepDone(s,D);return!done?'ghost':(S.rev||(s==='wrong'&&anyNo(D)))?'pri':'ghost'}
const nxBtn=(s,D)=>`<button class="btn wide stp-nx ${nxCls(s,D)}" data-a="stNext"${stepDone(s,D)?'':' disabled'}>${t('gNext')}</button>`;
/* the state of a prayer step: which question is active (0 prayed · 1 motive · 2 manner · 3 done) and its subtitle */
function pState(x){const rest=isRestP(x),st=x.prayed===null?0:x.prayed!==true?3:x.manner===null?1:x.motive===null?2:3;
return{st,rest,pv:rest?'r':x.prayed===true?'1':x.prayed===false?'0':null,
 sub:x.prayed===null?t('didPray'):rest?t('restShort'):x.prayed===false?t('sNo'):pDone(x)?t('sDone'):tf('sLeft',{n:(x.motive===null)+(x.manner===null)}),
 sc:'stp-s'+(x.prayed===false&&!rest?' miss':pDone(x)?' ok':'')}}
const qCls=(st,i)=>st===i?'on':st<i?'off':'ok';
function prayerStep(k,D){const x=D.p[k],fem=P().gender==='female',male=!fem,S0=pState(x),st=S0.st,opts=[['1','yes'],['0','no'],...(fem?[['r','restOpt']]:[])];
const dis=i=>st<i||(i>0&&x.prayed!==true)?' disabled':'',qc=i=>i>0&&x.prayed!==null&&x.prayed!==true?'off':qCls(st,i);
return`<p class="kick">${t('stg1')}</p>${glink('s1')}${pStrip(k,D)}<h2 class="stp-h">${PN(k)}</h2><p class="${S0.sc}">${S0.sub}</p>
<div class="sq ${qc(0)}" data-q="0"><p class="sq-t">${t('didPray')}</p><div class="yn sgx c${opts.length}" role="group">${opts.map(([v,l])=>`<button data-a="ans" data-p="${k}" data-f="prayed" data-v="${v}" class="${S0.pv===v?'on':''}" aria-pressed="${S0.pv===v}">${t(l)}</button>`).join('')}</div></div>
<div class="sq ${qc(1)}" data-q="1"><small class="qk">${t('k_manner')}</small><p class="sq-t">${t('manner')}${male?`<small class="qn">${t('jamaN')}</small>`:''}</p><div class="yn sgx c2" role="group">${[1,0].map(v=>`<button data-a="ans" data-p="${k}" data-f="manner" data-v="${v}" class="${x.manner===(v===1)?'on':''}"${dis(1)}>${t(v?'yes':'notQ')}</button>`).join('')}</div>
${male?`<button type="button" class="jx" role="switch" aria-checked="${x.jx===true}" data-a="jx" data-p="${k}"${x.prayed===true&&x.manner===true?'':' disabled'}><span class="jt">${t('jxL')}</span><span class="tg" aria-hidden="true"></span></button>`:''}</div>
<div class="sq ${qc(2)}" data-q="2"><small class="qk">${t('k_motive')}</small><p class="sq-t">${t('motive')}</p><div class="seg full mot" role="group" aria-label="${t('k_motive')}">${MOTD.map(m=>`<button data-a="ans" data-p="${k}" data-f="motive" data-v="${m}" class="${x.motive===m?'on':''}"${dis(2)}>${t('m_'+m)}</button>`).join('')}</div></div>`}
/* v5.3.0: the wrongdoing step. On a day a prayer was missed the options stand disabled with a short note: the question does not apply. */
function lifeStep(s,D){const fr=fullRestD(D),na=anyNo(D),v=na?null:D.impact;
const opts=`<div class="opts${na?' na':''}">${[['better','✓'],['average','–'],['poor','✕']].map(([k,g])=>`<button class="opt${v===k?' on':''}" data-a="lq" data-f="impact" data-v="${k}" aria-pressed="${v===k}"${na?' disabled':''}><i aria-hidden="true">${g}</i>${t(k)}</button>`).join('')}</div>`;
return`<h2 class="stp-h">${t('wrongT')}</h2>${verseHTML(V2945)}<div class="sq on"><p class="sq-t">${t(fr?'q1r':'impactQ')}</p><p class="def"><b>${t('wrongT')}:</b> ${t('wrongD')}</p>${opts}${na?`<p class="wrna">${t('wrNA')}</p>`:''}</div>`}
const saveHint=D=>valid(D)?'':t('hAns');
/* the last step: tomorrow's decision only (the answers were just given, one by one). On a day a prayer was missed,
   4:103 stands above, and the prayer decision is ticked and cannot be unticked. */
/* Positive change (one screen): the steps chosen earlier are checked ✓ / ✕ for today; below, the 10 steps to choose from.
   A step chosen today is checked from tomorrow. Removing a step that has started asks first. */
function chgStep(D){const due=chgDue(),sel=D.sel,O=chgOpen(D),waiting=O.next&&!O.wait,first=!chgSel().length&&!sel.length;
const ev=due.length?`<div class="glass card chev"><p class="iw-h">${t('chgEvQ')}</p>${due.map(id=>{const v=D.chg[id];return`<div class="chr" data-id="${id}"><span class="chl">${chN(id)}</span><div class="yn sgx c2" role="group" aria-label="${t('ch_'+id)}">${[['1','chgY'],['0','chgN']].map(([x,l])=>`<button data-a="chgE" data-id="${id}" data-v="${x}" class="${v===(x==='1')?'on':''}" aria-pressed="${v===(x==='1')}">${t(l)}</button>`).join('')}</div></div>`}).join('')}</div>`:'';
const guide=(first||waiting)?`<div class="glass card chgd"><h3>${t('chgGuideT')}</h3><p>${t('chgGuide')}</p>${verseHTML(V1311)}</div>`:'';
const show=[...O.sel,...(waiting?[O.next]:[])];
let list='',g0='';CH.filter(id=>show.includes(id)).forEach(id=>{const g=CHG[id]||'self';if(g!==g0){list+=`<p class="chgg">${t('chgG_'+g)}</p>`;g0=g}
 const on=sel.includes(id)||chgSel().some(o=>o.id===id),started=chgSel().some(o=>o.id===id);
 list+=`<button class="chs${on?' on fixed':''}" data-a="chgS" data-id="${id}" role="checkbox" aria-checked="${on}"${on?' aria-disabled="true"':''}><span class="dbx" aria-hidden="true">✓</span><span class="dtx"><b>${chN(id)}${on&&!started?`<span class="dlk">${t('chgTmr')}</span>`:''}${!on?`<span class="dlk nx">${t('chgNew')}</span>`:''}</b><small>${t('chd_'+id)}</small></span></button>`});
const foot=!O.next?`<p class="chgn ok">${t('chgAll')}</p>`:O.wait?`<p class="chgn">${O.wait===1?t('chgNxt1'):tf('chgNxtD',{d:O.wait})}</p>`:'';
return`<h2 class="stp-h">${t('chgT')}</h2>${ev}${guide}<p class="chgp">${t('chgPick')}</p><p class="chgps">${t('chgPickS')}</p><div class="chsl">${list}</div>${foot}
<button class="btn pri wide stp-nx2" id="saveB" data-a="save"${valid(D)?'':' disabled'}>${t('save')}</button><p class="hint2" id="saveH" role="status">${saveHint(D)}</p>`}
/* the last step: save (the answers were just given, one by one) */
function reviewStep(D){return`<div class="svb"><h2 class="stp-h">${t('svT')}</h2></div>
<button class="btn pri wide" id="saveB" data-a="save"${valid(D)?'':' disabled'}>${t('save')}</button><p class="hint2" id="saveH" role="status">${saveHint(D)}</p>`}
/* after Save: the day seal — the 5-part ring, a one-line prayer, today's decision result, tomorrow's decisions, and the answers */
/* What went well / what to correct, for one saved day. Only what applies is listed; a full rest day has no prayer line.
   ok: [kind, short label]; fix: [kind, short label, short detail, sentence]; pur: every due prayer done for the purpose of life. */
function dayLists(e){const D=asDraft(e),due=dueK(D),pf=due.filter(k=>D.p[k].prayed),ms=due.filter(k=>!D.p[k].prayed),ok=[],fix=[],en=DB.settings.lang!=='ml',
 nm=a=>lst(a.map(PN)),pl=(k,a,o)=>tf(en&&a.length>1?k+'P':k,o);
let prS='';if(due.length){
 if(pf.length)prS=pf.length===due.length?tf('iGoodPrAll',{n:pf.length}):pf.length===1?t('iGoodPr1'):tf('iGoodPrN',{n:pf.length});
 if(!ms.length)ok.push(['ok',t('rgPr')]);
 else fix.push(['er',t('rgPr'),nm(ms)+' '+t('sMissW'),ms.length===due.length&&due.length>1?tf('iMissAll',{n:due.length}):pl('iMiss',ms,{l:nm(ms)})]);
 if(pf.length){const bm=pf.filter(k=>D.p[k].motive!=='purpose'),bn=pf.filter(k=>D.p[k].manner!==true);
  bn.length?fix.push(['wn',t('rgMa'),nm(bn),pl('iMan',bn,{l:nm(bn)})]):ok.push(['ok',t('rgMa')]);
  bm.length?fix.push(['wn',t('rgMo'),nm(bm),pl('iMot',bm,{l:nm(bm)})]):ok.push(['ok',t('rgMo')])}}
else ok.push(['rs',t('rgPr')+' · '+t('restShort')]);
Object.entries(e.chg||{}).forEach(([id,v])=>{if(v===false&&CH.includes(id))fix.push(['er',t('ch_'+id),'',''])});
const lifeS=[];[['impact','wrongT','iWr','Wr']].forEach(([f,a,k,g])=>{const v=e[f];if(!IMP.includes(v))return;
 if(v==='better'){ok.push(['ok',t(a)]);lifeS.push(g)}else fix.push([v==='poor'?'er':'wn',t(a),t(v),t(k+'_'+v)])});
const pur=due.length>0&&!ms.length&&pf.every(k=>D.p[k].motive==='purpose');
/* one sentence: "Yesterday … , … , likewise … , most importantly … ." — only the parts that apply */
const parts=[...(prS?[['Pr',prS]]:[]),...lifeS.map(g=>[g,t('iGood'+g)])];
const goodS=parts.length?t('iGoodP')+parts.map(([g,x],i)=>(i&&i===parts.length-1&&DB.settings.lang!=='ml'?t('iGoodAnd'):'')+(i&&g==='Gd'?t('iGoodLike'):'')+(i&&g==='Dh'?t('iGoodMost'):'')+x).join(', ')+'.':'';
return{ok,fix,goodS,pur,n:due.length}}
function sealView(){const e=TD()[dk()],D=asDraft(e),segs=PR.map(k=>segOf(D.p[k])),due=dueK(D),n=due.filter(k=>D.p[k].prayed).length;
const full=!due.length,good=!dayLists(e).fix.length,T=decList(e);
return`<div class="seal">${ring5(segs,132,13,full?`<b>${t('restShort')}</b>`:`<b>${n}/${due.length}</b>`,'big anim')}<h2>${t('sealT')}</h2><p class="dua${good?' ok':''}">${t(good?'sealOk':'sealFix')}</p></div>
${T.length?`<div class="glass card iw"><p class="iw-h">${svg('target')}${t('sealNext')}</p>${quotesNow(T)}</div>`:''}`}
function asDraft(e){return{p:e.prayers?JSON.parse(JSON.stringify(e.prayers)):blankP(),impact:e.impact||null,good:e.good||null,dhikr:e.dhikr||null,dec:decList(e).map(o=>o.a)}}
/* before 8:30 PM: the time left, and last night's decisions for today (with yesterday's line, so the meaning is clear) */
/* v5.3.5: before 8:30 PM — a fixed frame of two parts: the intro animation looping (a short rest on the prayer card between rounds)
   and the countdown ring (h:mm only). lockFit() spreads the free space evenly between header and nav. tick() refreshes only #lockcd. */
function lockCd(){const now=new Date(),o=new Date(now);o.setHours(20,30,0,0);const ms=Math.max(0,o-now),h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);
return`${pRing(1-ms/(20.5*36e5),124,10,`<b>${h}:${String(m).padStart(2,'0')}</b>`)}<h3>${t('lockT')}</h3><p>${tf('lockIn',{h,m})}</p>`}
function lockView(){return`<div class="lkp">${introHTML(true)}<div class="lkc" id="lockcd" role="status">${lockCd()}</div></div>`}
function lockFit(){const w=$('#view .lkp');if(!w)return;const v=$('#view'),pb=parseFloat(getComputedStyle(v).paddingBottom)||0;w.style.minHeight=Math.max(0,innerHeight-w.getBoundingClientRect().top-scrollY-pb)+'px'}
addEventListener('resize',lockFit);
function doSave(){const D=draft();if(saved()||!valid(D))return;const na=anyNo(D),male=P().gender==='male';
const e={isExempt:false,prayers:JSON.parse(JSON.stringify(D.p)),impact:na?null:D.impact,savedAt:new Date().toISOString()};
{const due=chgDue();if(due.length)e.chg=Object.fromEntries(due.map(id=>[id,D.chg[id]===true]));
 const old=chgSel();P().chgSel=CH.filter(id=>D.sel.includes(id)||old.some(o=>o.id===id)).map(id=>({id,since:(old.find(o=>o.id===id)||{}).since||dk()}))}
PR.forEach(k=>{const x=e.prayers[k];if(isRestP(x)){e.prayers[k]={prayed:false,motive:null,manner:null,rest:true};return}delete x.rest;if(!x.prayed){x.motive=null;x.manner=null}if(!(male&&x.prayed&&x.manner===true&&x.jx===true))delete x.jx});
TD()[dk()]=e;delete DB.drafts[S.pid][dk()];S.st=null;store();closeSheet();toast(t('savedToast'));
vt(()=>{vTrack();$('#view').scrollTop=0},'save')}
/* ---------- smooth movement ----------
   Within a step nothing is redrawn: buttons, question states, collapsible blocks, the ring and the bars change in place
   (CSS transitions). Between steps the content slides (View Transitions where the browser has them, otherwise a short
   out/in animation); the top bar stays put. Reduced motion: plain switch. */
const RM=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function vt(run,kind){const R=document.documentElement;if(RM()||!document.startViewTransition){run();return}
R.dataset.vt=kind;const x=document.startViewTransition(run);x.finished.finally(()=>{delete R.dataset.vt})}
function goStep(s,dir){clearTimeout(advT);const fx=x=>x==='start'||x==='review'||x==='chg',run=()=>{S.st=s;S.hx=null;S.rev=fx(s)?false:stepDone(s,draft());$('#view').classList.add('inplace');vTrack();$('#view').scrollTop=0};
if(RM())return run();
if(document.startViewTransition)return vt(run,fx(s)||fx(S.st)?'fd':dir>0?'f':'b');
const old=$('.stp-b');if(!old||!old.animate)return run();
old.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*28}px)`}],{duration:150,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}).onfinish=()=>{run();const nb=$('.stp-b');nb&&nb.animate&&nb.animate([{opacity:0,transform:`translateX(${dir*28}px)`},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'})}}
const shut=(el,open)=>{if(el)el.classList.toggle('shut',!open)};
function patchTop(D){const top=$('.stp-top'),dots=$('.stp-dots');if(!top)return;const L0=STEPS(D).filter(s=>s!=='start');
if(!dots||dots.children.length!==L0.length){const w=document.createElement('div');w.innerHTML=stepTop(D);top.replaceWith(w.children[0]);dots&&dots.replaceWith(w.children[0]);return}
$$('.stp-top .r5 circle').forEach((c,i)=>c.setAttribute('stroke',SEGC[segOf(D.p[PR[i]])]));
$('.stp-n').textContent=(L0.indexOf(S.st)+1)+'/'+L0.length;
[...dots.children].forEach((d,j)=>d.className=L0[j]===S.st?'c':stepDone(L0[j],D)?'d':'')}
function patchStep(D){const s=S.st,v=$('#view');patchTop(D);{const ps=$('.pstrip',v);if(ps&&PR.includes(s))ps.outerHTML=pStrip(s,D)}
if(PR.includes(s)){const x=D.p[s],S0=pState(x);const sub=$('.stp-s',v);if(sub){sub.textContent=S0.sub;sub.className=S0.sc}
 $$('[data-f=prayed]',v).forEach(b=>{const on=b.dataset.v===S0.pv;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $$('[data-f=motive]',v).forEach(b=>{b.classList.toggle('on',x.motive===b.dataset.v);b.disabled=S0.st<2||x.prayed!==true});
 $$('[data-f=manner]',v).forEach(b=>{b.classList.toggle('on',x.manner===(b.dataset.v==='1'));b.disabled=S0.st<1||x.prayed!==true});
 $$('.sq[data-q]',v).forEach(q=>{const i=+q.dataset.q;q.classList.remove('on','off','ok');q.classList.add(i>0&&x.prayed!==null&&x.prayed!==true?'off':qCls(S0.st,i))});
 const j=$('[data-a=jx]',v);if(j){j.setAttribute('aria-checked',x.jx===true);j.disabled=!(x.prayed===true&&x.manner===true)}}
else if(LF[s])$$('[data-a=lq]',v).forEach(b=>{const on=D[LF[s]]===b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
else if(s==='chg'){$$('[data-a=chgE]',v).forEach(b=>{const x=D.chg[b.dataset.id],on=typeof x==='boolean'&&x===(b.dataset.v==='1');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const sb=$('#saveB',v);if(sb)sb.disabled=!valid(D);const sh=$('#saveH',v);if(sh)sh.textContent=saveHint(D)}
else if(s==='review'){
 const sb=$('#saveB');if(sb)sb.disabled=!valid(D);const sh=$('#saveH');if(sh)sh.textContent=saveHint(D)}
const nb=$('.stp-nx',v);if(nb){nb.disabled=!stepDone(s,D);nb.classList.remove('pri','ghost');nb.classList.add(nxCls(s,D))}}
/* auto-advance: when the answer just given completes the step, a short ✓ pulse, then on to the next step */
let advT=null;
function afterAns(wasDone,btn){const D=draft(),s=S.st;clearTimeout(advT);patchStep(D);
if(!wasDone&&stepDone(s,D)){if(btn&&!RM()){btn.classList.remove('pulse');void btn.offsetWidth;btn.classList.add('pulse')}
 const L0=STEPS(D),nx=L0[L0.indexOf(s)+1]||'chg';advT=setTimeout(()=>{if(S.st===s&&S.tab==='track'&&!saved()&&!sheetOpen)goStep(nx,1)},650)}}
/* ---------- the Insight window (opens first from 8:30 PM, once a day per profile) ---------- */
function maybeWin(){const p=P();if(!isOpen()||saved()||p.winDay===dk()||sheetOpen)return;if(!Object.keys(TD()).length)return;p.winDay=dk();store();openWin()}
/* the Insight window (from 8:30 PM, once a day): what went well, then what to correct, then yesterday's decisions — in sentences */
/* the Insight window (from 8:30 PM, once a day): yesterday's prayer · the positive changes chosen · the assessment.
   A day a prayer was missed: the prayer part only (4:103) — nothing else matters as much. */
/* v5.3.0 Insight window: 1 prayer · 2 positive change chosen (always) · 3 assessment: wrongdoing first, then positive change.
   A day a prayer was missed: the prayer part (4:103) and the chips; the wrongdoing question did not apply, so no assessment. */
function winHTML(){const yk=dk(addD(d0(new Date()),-1)),e=TD()[yk];
let h=`<div class="wh"><h3>${t('wT')}</h3><p class="muted">${fD(yk,{weekday:'long',day:'numeric',month:'long'})}</p></div>`;
const go=`<div class="btns"><button class="btn pri" data-a="close">${t('wGo')}</button></div>`;
if(!e||!e.prayers)return h+`<div class="glass card iw"><p class="iw-t">${t('wUn')}</p></div>`+go;
const D=asDraft(e),due=dueK(D),pf=due.filter(k=>D.p[k].prayed),ms=due.filter(k=>!D.p[k].prayed),en=DB.settings.lang!=='ml',nm=a=>lst(a.map(PN)),pl=(k,a,o)=>tf(en&&a.length>1?k+'P':k,o);
if(ms.length){const l=ms.length===due.length&&due.length>1?tf('iMissAll',{n:due.length}):pl('iMiss',ms,{l:nm(ms)});
 h+=`<div class="glass card iw"><p class="iw-h fx">${svg('track')}${t('rgPr')}</p><p class="iw-t">${l}</p>${verseHTML(V4103)}<p class="iw-t">${t('iMissImp')}</p></div>`}
else if(due.length){const bm=pf.filter(k=>D.p[k].motive!=='purpose'),bn=pf.filter(k=>D.p[k].manner!==true);
 h+=`<div class="glass card iw"><p class="iw-h ${bm.length||bn.length?'fx':'ok'}">${svg('track')}${t('rgPr')}</p>`+(!bm.length&&!bn.length
  ?`<p class="iw-t">${tf('iPrOk',{n:due.length})}</p><p class="iw-pur">${t('iPrMot')}</p>`
  :`<p class="iw-t">${tf('iPrDone',{n:due.length})}</p><ul class="iw-l">${bn.length?`<li>${pl('iMan',bn,{l:nm(bn)})}</li>`:''}${bm.length?`<li>${pl('iMot',bm,{l:nm(bm)})}</li>`:''}</ul><p class="iw-end">${t('iPrFix')}</p>`)+`</div>`}
if(chgSel().length)h+=`<div class="glass card iw"><p class="iw-h">${svg('target')}${t('chgSelH')}</p>${chgChips(yk)}</div>`;
if(!ms.length&&IMP.includes(e.impact)){const W=e.impact==='better',c=e.chg||{},ids=Object.keys(c).filter(id=>CH.includes(id)&&typeof c[id]==='boolean'),lap=ids.filter(id=>c[id]===false),l=lst(lap.map(chN));
 let k,x='';
 if(!ids.length){if(W){const nw=chgSel().filter(o=>o.since>=yk).map(o=>o.id);if(nw.length){k='aW5b';x=lst(nw.map(chN))}else{const nx=CH.find(id=>!chgSel().some(o=>o.id===id));k=nx?'aW5':'aW1';x=nx?chN(nx):''}}else k='aW6'}
 else k=W?(lap.length?'aW3':'aW1'):(lap.length?'aW4':'aW2');
 const ok=k==='aW1'||k==='aW5'||k==='aW5b',txt=tf(k,{l,x})+(ok?'':' '+t('aT'));
 h+=`<div class="glass card iw"><p class="iw-h ${ok?'ok':'fx'}">${svg('spark')}${t('iEvH')}</p><p class="iw-t">${txt}</p></div>`}
return h+go}
function openWin(){openSheet(winHTML());$('#sheet').dataset.k='win';$('#sheet').classList.add('wsheet');countUp($('#sheet'))}
/* ---------- Analytics ---------- */
function stat(e){if(!e||e.isExempt||!e.prayers)return null;const p=PR.map(k=>e.prayers[k]),n=p.filter(x=>x.prayed).length;return{n,r:p.filter(x=>!x.rest).length,m:p.filter(x=>x.prayed&&x.motive==='purpose').length,q:p.filter(x=>x.prayed&&x.manner).length}}
const HG={well:'✓',moderate:'–',none:'✕'},hapBadge=h=>h?`<span class="bd h-${h}">${HG[h]} ${t('hap_'+h)}</span>`:`<span class="bd none">—</span>`;
const impBadge=i=>i?`<span class="bd ${i}">${{better:'✓',average:'–',poor:'✕'}[i]} ${t(i)}</span>`:`<span class="bd none">—</span>`;
function streak(){const td=TD();let d=new Date();if(!td[dk(d)])d.setDate(d.getDate()-1);let n=0;while(td[dk(d)]){n++;d.setDate(d.getDate()-1)}return n}
const EMO=['happy','sad','fear'],IMP=['better','average','poor'],IG={better:'✓',average:'–',poor:'✕'};
const pLoc=()=>DB.settings.lang==='ml'?'ml-IN':'en-IN';
/* one date style in every screen and the PDF: day first — "7 Nov 2026", "Sat, 7 Nov"; Malayalam "7 നവം 2026", "7 നവം, ശനി" */
function fD(d,o){d=d instanceof Date?d:new Date(d+'T00:00:00');const p=x=>d.toLocaleDateString(pLoc(),x);if(DB.settings.lang!=='ml')return p(o);
return[[o.day?d.getDate():'',o.month?p({month:o.month}):'',o.year?d.getFullYear():''].filter(x=>x!=='').join(' '),o.weekday?p({weekday:o.weekday}):''].filter(Boolean).join(', ')}
const d0=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate());
function dayOf(d){const k=dk(d);return{k,d:new Date(d),e:TD()[k]||null,pre:k<dk(new Date(P().createdAt))}}
/* same window as Insights: ends yesterday until today is saved, then today joins */
function wkDays(){const end=iWeek();end.setDate(end.getDate()-7*(S.wk||0));const o=[];for(let i=6;i>=0;i--){const d=new Date(end);d.setDate(d.getDate()-i);o.push(dayOf(d))}return o}
function earliest(){let m=dk(new Date(P().createdAt));for(const k in TD())if(k<m)m=k;return m}
function maxWk(){const a=new Date(earliest()+'T00:00:00'),n=iWeek(),diff=Math.round((n-a)/864e5);return Math.min(26,Math.max(0,Math.ceil((diff-6)/7)))}
function wnav(){const mx=maxWk();
return`<div class="wrow${mx?'':' off'}"><button class="wb" data-a="wk" data-v="1" aria-label="${t('prevWk')}">‹</button><div class="wsl"><input type="range" class="wkR" min="0" max="${mx||1}" step="1" value="${mx||1}" aria-label="${t('thisWk')}"${mx?'':' disabled'}><div class="wsl-l"><span class="wkA"></span><span>${t('thisWk')}</span></div></div><button class="wb" data-a="wk" data-v="-1" aria-label="${t('nextWk')}">›</button></div>`}
function updNav(){const mx=maxWk(),w=S.wk||0;
$$('.wrow .wb[data-v="1"]').forEach(b=>b.disabled=w>=mx);$$('.wrow .wb[data-v="-1"]').forEach(b=>b.disabled=!w);
const a=iWeek();a.setDate(a.getDate()-7*mx-6);const al=fD(a,{day:'numeric',month:'short'});
$$('.wkR').forEach(r=>{if(document.activeElement!==r||!$('#view').classList.contains('drag'))r.value=mx?mx-w:1;r.style.setProperty('--p',(mx?(mx-w)/mx*100:100)+'%')});
$$('.wkA').forEach(x=>x.textContent=al)}
function xAxis(days,y,cw){const loc=pLoc();return days.map((o,i)=>{const x=i*cw+cw/2,td=o.k===dk();
return`<text class="xd${td?' now':''}" x="${x}" y="${y}">${o.d.getDate()}</text><text class="xw" x="${x}" y="${y+14}">${o.d.toLocaleDateString(loc,{weekday:DB.settings.lang==='ml'?'narrow':'short'})}</text>`}).join('')}
function cols(days,h,cw){return days.map((o,i)=>`<rect class="colbg${o.k===dk()?' now':''}" data-k="${o.k}" x="${i*cw+2}" y="0" width="${cw-4}" height="${h}" rx="10"/>`).join('')}
function hits(days,h,cw){return days.map((o,i)=>`<rect class="hit" data-a="psel" data-v="${o.k}" x="${i*cw}" y="0" width="${cw}" height="${h}"/>`).join('')}
function ring(v,max,sz,w,cls,lb){const two=Array.isArray(lb),label=two?lb.join(' '):lb,r=(sz-w)/2,C=2*Math.PI*r,f=max?Math.min(v/max,1):0;
return`<div class="rgw"><svg class="rg ${cls}" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" role="img" aria-label="${label}: ${max?v+'/'+max:'—'}"><circle class="tr" cx="${sz/2}" cy="${sz/2}" r="${r}" stroke-width="${w}"/>${f?`<circle class="fg" cx="${sz/2}" cy="${sz/2}" r="${r}" stroke-width="${w}" stroke-dasharray="${f*C} ${C}" style="--c:${C}" transform="rotate(-90 ${sz/2} ${sz/2})"/>`:''}<text x="50%" y="50%" dy=".35em">${max?v+'/'+max:'—'}</text></svg><span class="rgl">${two?`<b>${lb[0]}</b><span>${lb[1]}</span>`:label}</span></div>`}
/* Progress (v5.1.0): Tracking consistency · Decisions · Prayer calendar · Today · Daily prayers + three life charts (week by week) · PDF.
   Only saved days are evaluated; a day that was not saved is a plain gap. */
/* Decisions card (Progress): two rings (last 7 days, so far), then a week grid —
   one row per area, one cell per day: kept (filled), not kept (outlined), awaiting today's save (dashed), none (empty). */
function decCardHTML(st){const ring=(x,lab,sub)=>{const f=x.n?x.k/x.n:0;
 return`<div class="dring">${pRing(f,96,10,`<b>${x.k}/${x.n}</b>${x.n?`<small>${Math.round(f*100)}%</small>`:''}`,'var(--cb-blue-electric)')}<span class="drl">${lab}</span><span class="drs">${sub}</span></div>`};
const td=TD(),today=dk(),A=decAll(),days=[...Array(7)].map((_,i)=>{const d=addD(d0(new Date()),i-6);return{k:dk(d),d}}),
 yI=decList(td[dk(addD(d0(new Date()),-1))]),
 cell=(k,a)=>{const y=A.find(z=>z.t===k&&z.a===a&&(z.r==='ok'||z.r==='no'));if(y)return y.r;return k===today&&!td[today]&&yI.some(o=>o.a===a)?'pd':'e'};
return`<div class="drings">${ring(st.w,t('dc7'),t('dcKept'))}${ring(st.all,t('dcAll'),t('dcDone'))}</div>
<p class="dgh">${t('dcArea')}</p><div class="dgrid"><span></span>${days.map(o=>`<span class="dgd">${o.d.toLocaleDateString(pLoc(),{weekday:'narrow'})}</span>`).join('')}<span></span>
${['prayer','wrong','good'].map(a=>{const x=st.area[a];return`<span class="dgl">${t('decA_'+a)}</span>${days.map(o=>`<i class="${cell(o.k,a)}"></i>`).join('')}<b>${x.n?x.k+'/'+x.n:'—'}</b>`}).join('')}</div>
<div class="dglg"><span><i class="ok"></i>${t('dgOk')}</span><span><i class="no"></i>${t('dgNo')}</span><span><i class="pd"></i>${t('dgPend')}</span><span><i class="e"></i>${t('dgNone')}</span></div>`}
/* Progress: one row per chosen step — its state chip, the last 7 days (✓ kept · ✕ lapsed · empty not checked) and "n of 7".
   7 of 7: a word of encouragement. A lapse anywhere in the last 7 days: 13:11. */
/* v5.4.0 Progress card: each chosen change in order — its name coloured by its state over the last 7 days (green steady ·
   yellow some missed · red never kept · grey not checked yet), no symbols — and its daily boxes for the week shown (swipe / ‹ ›).
   One summary below (last 7 days, fixed): steady ones, then each one that slips with its count, then the ones not started; 13:11 if any slips. */
function chgCard(){const td=TD(),end=td[dk()]?dk():dk(addD(d0(new Date()),-1)),from=dk(addD(new Date(end+'T00:00:00'),-6)),L0=chgSel();
const DN=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);   // calendar days: an untracked day counts as not kept
const st=L0.map(o=>{const c=chgState(o.id,o.since,end);let n=0;for(const k in td){if(k<=o.since||k<from||k>end)continue;const v=td[k]&&td[k].chg&&td[k].chg[o.id];if(v===true)n++}return{id:o.id,since:o.since,c,n,t7:Math.min(7,DN(o.since,end))}});
const rows=st.map(o=>`<div class="cgr"><span class="chp cgl ${o.c}">${chN(o.id)}</span><span class="cgd" data-id="${o.id}" data-s="${o.since}"></span></div>`).join('');
const nm=a=>lst(a.map(o=>chN(o.id))),ok=st.filter(o=>o.c==='ok'),wn=st.filter(o=>o.c==='wn'),er=st.filter(o=>o.c==='er');
let msg='';
if(ok.length){const full=ok.every(o=>o.t7>=7);msg+=`<p>${tf(full?(ok.length>1?'cgOkP':'cgOk'):(ok.length>1?'cgOkNP':'cgOkN'),{l:nm(ok)})}</p>`}
wn.forEach(o=>{msg+=`<p>${tf(o.t7>=7?'cgWn':'cgWnD',{x:chN(o.id),n:o.n,t:o.t7})}</p>`});
if(er.length)msg+=`<p>${tf(er.length>1?'cgErP':'cgEr',{l:nm(er)})}</p>`;
return`<div class="glass card pcard cgc">${ch('target',t('chgT'))}${L0.length?`<div class="cgcx">${rows}<div class="cgx" aria-hidden="true"></div></div><div class="wn"></div>${msg?`<div class="cgm">${msg}</div>`:''}`:`<p class="tnone">${t('chgNone')}</p>`}${wn.length||er.length?verseHTML(V1311):''}</div>`}
/* v6.0.7b: Tracking consistency — any week (‹ slider ›, its own position): the 7 days ending today, or ending 7·n days earlier */
/* v6.0.9b: Tracking consistency follows the shared week (S.wk), like every other day-by-day card: one nav, all move together */
function drawTc(){const cd=$('#view .tcard');if(!cd)return;const td=TD(),today=dk(),cr=dk(new Date(P().createdAt)),w=S.wk||0;
const W7=[...Array(7)].map((_,i)=>{const d=addD(d0(new Date()),i-6-7*w),k=dk(d);return{k,d,t:!!td[k],now:k===today,pre:k<cr&&!td[k]}}),n=W7.filter(o=>o.t).length;
$('.tcb',cd).innerHTML=`<p class="tbig">${w?tf('tcBigW',{n}):tf('tcBig',{n})}</p>
<div class="tdots">${W7.map(o=>`<div><span class="td ${o.t?'t':o.now?'n':o.pre?'p':'u'}">${o.t?'✓':''}</span><span class="tdl"><b>${o.d.getDate()}</b>${o.now?t('tcL3'):o.d.toLocaleDateString(pLoc(),{weekday:DB.settings.lang==='ml'?'narrow':'short'})}</span></div>`).join('')}</div>`}
function vProgress(){S.wk=0;const td=TD(),today=dk(),e=td[today];
const cr=dk(new Date(P().createdAt));
/* ---- Tracking consistency: the last 7 days ending today ---- */
const W7=[...Array(7)].map((_,i)=>{const d=addD(d0(new Date()),i-6),k=dk(d);return{k,d,t:!!td[k],now:k===today,pre:k<cr&&!td[k]}});
const n7=W7.filter(o=>o.t).length,tot=Object.keys(td).length;
let h=`<div class="glass card pcard psg sg-t tcard">${ch('repeat',t('tcT'))}<p class="tbig">${tf('tcBig',{n:n7})}</p>
<div class="tdots">${W7.map(o=>`<div><span class="td ${o.t?'t':o.now?'n':o.pre?'p':'u'}">${o.t?'✓':''}</span><span class="tdl"><b>${o.d.getDate()}</b>${o.now?t('tcL3'):o.d.toLocaleDateString(pLoc(),{weekday:DB.settings.lang==='ml'?'narrow':'short'})}</span></div>`).join('')}</div>
<div class="tlg"><span><i class="t"></i>${t('tcL1')}</span><span><i class="u"></i>${t('tcL2')}</span><span><i class="n"></i>${t('tcL3')}</span></div>
<div class="tst"><span>${tf('tcRun',{s:streak()})}</span><span>${tf('tcAll',{a:tot})}</span></div></div>`;
/* ---- weekly charts: shells; SVGs are drawn by drawCharts() once widths are known ---- */
h+=`<div class="glass card pcard psg sg-p">${ch('track',t('pDaily'))}
<div class="lgd"><span><i class="sw s1"></i>${t('rgPr2')}</span><span><i class="sw s2"></i>${t('rgMa2')}</span><span><i class="sw s3"></i>${t('m_purpose')}</span>${P().gender==='female'?`<span><i class="sw rest"></i>${t('restShort')}</span>`:''}</div>
<div class="cx"><svg class="yax" width="24" height="${BH+40}">${[0,1,2,3,4,5].map(v=>`<text class="yl" x="18" y="${byv(v)}" dy=".35em">${v}</text>`).join('')}</svg><div class="sc" data-ch="bars"></div></div><div class="wn"></div></div>`;
const ylab=`<svg class="yax lab" width="72" height="${DH+40}">${[...IMP,'miss'].map((k,j)=>`<circle class="imp-${k}" cx="5" cy="${RY[j]}" r="4"/><text class="yl l" x="13" y="${RY[j]}" dy=".35em">${t(k==='miss'?'missShort':k)}</text>`).join('')}</svg>`;
[['spark','impT2','impact'],['chg']].forEach(([ic,k,f])=>{if(ic==='chg'){h+=chgCard();return}h+=`<div class="glass card pcard">${ch(ic,t(k))}<div class="cx">${ylab}<div class="sc" data-ch="${f}"></div></div><div class="wn"></div></div>`});
if(tot)h+=`<button class="btn pri wide pdfb" data-a="pdf">${svg('doc')}<span>${t('pdfT')}</span></button>`;
$('#view').innerHTML=h;
{let w=0;$$('#view .yax.lab text').forEach(x=>{try{w=Math.max(w,x.getBBox().width)}catch(_){}});if(w)$$('#view .yax.lab').forEach(ax=>ax.setAttribute('width',Math.ceil(13+w+10)))}
/* swipe left/right on any chart to change week */
$$('#view .cx,#view .cgcx').forEach(cx=>{let x0=null;cx.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
cx.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)<50)return;stepWk(dx>0?1:-1)},{passive:true})});
drawCharts()}
const BH=150,BT=10,byv=v=>BT+(1-v/5)*(BH-BT),RY=[22,62,102,142],DH=164;
function stepWk(n){const w=(S.wk||0)+n;if(w<0||w>maxWk())return;S.wk=w;drawCharts()}
function drawCharts(){const days=wkDays();drawTc();
$$('#view .wn').forEach(wn=>{if(!wn.firstChild)wn.innerHTML=wnav()});updNav();
$$('#view .sc').forEach(sc=>{const W=sc.clientWidth||300,cw=W/7,kind=sc.dataset.ch;let body='',H;
const bw=Math.max(5,Math.min(9,(cw-14)/3)),gp=Math.min(3,bw/3),tot=3*bw+2*gp,
rest=(i,y0,y1)=>`<rect class="rest" x="${i*cw+(cw-tot)/2}" y="${y0}" width="${tot}" height="${y1-y0}" rx="8"/><text class="restt" transform="translate(${i*cw+cw/2} ${(y0+y1)/2}) rotate(-90)" dy=".35em">${t('restShort')}</text>`,
miss=i=>`<circle class="imp-miss" cx="${i*cw+cw/2}" cy="${RY[3]}" r="9"/>`;
if(kind==='bars'){H=BH+40;
for(let v=0;v<=5;v++)body+=`<line class="gl${v===0?' base':''}" x1="0" x2="${W}" y1="${byv(v)}" y2="${byv(v)}"/>`;
days.forEach((o,i)=>{if(o.pre||!o.e||!o.e.prayers)return;const x0=i*cw+(cw-tot)/2,s=stat(o.e);   // not tracked: a plain gap
 if(!s.r){body+=rest(i,byv(5),byv(0));return}
 [[s.n,'s1'],[s.q,'s2'],[s.m,'s3']].forEach(([v,c],j)=>{const y=v?byv(v):byv(0)-2;body+=`<rect class="bar ${c}" x="${x0+j*(bw+gp)}" y="${y}" width="${bw}" height="${byv(0)-y}" rx="3" style="animation-delay:${i*40}ms"/>`})});
body=cols(days,BH+4,cw)+body+xAxis(days,BH+18,cw)+hits(days,H,cw)}
else{H=DH+40;body=cols(days,DH+6,cw)+RY.map(y=>`<line class="gl band" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`).join('');
/* a dot with ✓ – ✕ on each answered day; next-day answers joined by a solid line, a gap by a faint dashed one.
   A saved day where the question was not asked (a prayer was missed) gets a grey-blue dot on its own fourth row "Prayer missed", not joined by the line; a day not tracked, nothing. */
let solid='',dash='',marks='',dots='',prev=null;days.forEach((o,i)=>{if(o.pre||!o.e||!o.e.prayers)return;const v=o.e[kind];
if(!IMP.includes(v)){if(kind==='impact'||kind in o.e)marks+=miss(i);return}
const x=i*cw+cw/2,y=RY[IMP.indexOf(v)];
if(prev){const seg=`M${prev.x} ${prev.y} L${x} ${y} `;if(i===prev.i+1)solid+=seg;else dash+=seg}prev={i,x,y};
dots+=`<g class="pt"><circle class="imp-${v}" cx="${x}" cy="${y}" r="9"/><text class="pg${v==='average'?' dk':''}" x="${x}" y="${y}" dy=".35em">${IG[v]}</text></g>`});
body+=(dash?`<path class="ln gap" d="${dash}"/>`:'')+marks+(solid?`<path class="ln" d="${solid}"/>`:'')+dots;
body+=xAxis(days,DH+18,cw)+hits(days,H,cw)}
sc.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="${t(kind==='bars'?'pDaily':kind==='impact'?'impT2':kind==='good'?'goodT2':'dhikrT2')}">${body}</svg>`});
/* positive-change dots for the week shown */
const tdd=TD(),today=dk(),loc=pLoc();
$$('#view .cgd[data-id]').forEach(el=>{const id=el.dataset.id,s0=el.dataset.s;el.innerHTML=days.map(o=>{const v=o.k>s0&&tdd[o.k]&&tdd[o.k].chg?tdd[o.k].chg[id]:undefined;return`<i class="${v===true?'y':v===false?'n':''}${o.k===today?' now':''}"></i>`}).join('')});
$$('#view .cgx').forEach(x=>{x.innerHTML=days.map(o=>`<span${o.k===today?' class="now"':''}><b>${o.d.getDate()}</b>${o.d.toLocaleDateString(loc,{weekday:DB.settings.lang==='ml'?'narrow':'short'})}</span>`).join('')});drawHb()}
/* shared helpers */
/* the week (Progress) ends yesterday until today is saved; once today is saved it joins */
function iWeek(){const today=d0(new Date());return TD()[dk(today)]?today:addD(today,-1)}
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
/* ---------- Analysis (PDF) ----------
   Only saved (tracked) days are evaluated. A day not saved is only counted ("Tracked 4 of 7 days").
   Rest prayers are left out of the prayer counts; a full rest day still counts for the three life questions.
   Prayer: 1 Consistency · 2 Motive · 3 Manner.  Prayer in life: 4 Wrongdoing · 5 Good · 6 Mindful of the Creator. */
const tf=(k,o={})=>{let s=Object.entries(o).reduce((a,[x,v])=>a.split('{'+x+'}').join(v),t(k));
return DB.settings.lang==='ml'?s:s.replace(/\b1(?) (exempt |saved |full rest )?days\b/g,'1$1 $2day').replace(/\b1(?) (exempt )?prayers\b/g,'1$1 $2prayer').replace(/^((?:\w+)?1? of [^.]*?) were\b/,'$1 was').replace(/\b1 days in a row\b/,'1 day in a row').replace(/\b1 days in all\b/,'1 day in all').replace(/<b>1<\/b> days in a row/,'<b>1</b> day in a row').replace(/<b>1<\/b> days in all/,'<b>1</b> day in all')};
/* PDF only: a sentence number can carry its graph colour (k = c/p/x/r). Invisible markers survive the
   English singular rules above; buildReport turns them into coloured chips. */
let NC=false;const nc=(n,k)=>NC?`${k}${n}`:n,ncHTML=s=>s.replace(/(\w+)(\d+)/g,'<b class="nc g-$1">$2</b>');
function iRange(from,to){const td=TD(),cr=dk(new Date(P().createdAt)),o={days:0,rest:0,pd:[],un:0};
for(let d=d0(from);d<=to;d=addD(d,1)){const k=dk(d),e=td[k];if(k<cr&&!e)continue;o.days++;
 if(!e||!e.prayers){o.un++;continue}
 const s=stat(e);o.pd.push({k,e,s});if(!s.r)o.rest++}
o.nd=o.pd.length;o.T=o.pd.reduce((x,a)=>x+a.s.r,0);o.P=o.pd.reduce((x,a)=>x+a.s.n,0);o.rp=o.pd.reduce((x,a)=>x+5-a.s.r,0);return o}
const ok1=txt=>({tone:'s',ic:'track',txt}),warn=(ic,txt)=>({tone:'n',ic,txt});
/* 1. Consistency: due prayers on tracked days vs performed, with the missed ones by prayer (most first) */
function aCons(D){if(!D.T)return null;const m=D.T-D.P,rx=D.rp?tf('cRx',{x:D.rp}):'';if(!m)return[ok1(tf('c1_A',{n:D.nd,t:D.T,rx}))];
const c={};PR.forEach(p=>c[p]=0);
D.pd.forEach(o=>PR.forEach(p=>{const x=o.e.prayers[p];if(!x.rest&&!x.prayed)c[p]++}));
const list=PR.filter(p=>c[p]).sort((a,b)=>c[b]-c[a]||PR.indexOf(a)-PR.indexOf(b)).map(p=>t('p_'+p)+' '+c[p]).join(', ');
return[warn('repeat',tf('c1_B',{t:D.T,m:nc(m,'x'),l:list,rx}))]}
/* 2. Motive and 3. Manner: among performed prayers */
function aPer(D,f,ic,A,B,j){let p=0,y=0,jx=0;D.pd.forEach(o=>PR.forEach(k=>{const x=o.e.prayers[k];if(!x.prayed)return;p++;if(f(x)){y++;if(x.jx===true)jx++}}));
const out=[y===p?ok1(tf(A,{p})):warn(ic,tf(B,{p,w:nc(p-y,'p')}))];if(j&&jx)out.push({tone:'g',ic,txt:tf('jxI',{x:jx})});return out}
/* 4–6. Life questions: asked on a tracked day when every due prayer was performed.
   A day with a missed prayer "cannot be assessed"; an old day (before v5.1.0) without the new answers is left out. */
const askedOn=e=>PR.every(k=>e.prayers[k].rest||e.prayers[k].prayed);
function lifeCount(D,f){const c={better:0,average:0,poor:0,na:0};D.pd.forEach(o=>{const v=o.e[f];if(IMP.includes(v))c[v]++;else if(!askedOn(o.e))c.na++});c.n=c.better+c.average+c.poor+c.na;return c}
function aLife(D,f,ic,A,B){const c=lifeCount(D,f);if(!c.n)return null;
if(c.better===c.n)return[ok1(tf(A,{n:c.n}))];
const parts=[c.average&&tf('o_mod',{x:nc(c.average,'p')}),c.poor&&tf('o_poor',{x:nc(c.poor,'x')}),c.na&&tf('o_na',{x:nc(c.na,'r')})].filter(Boolean);
return[warn(ic,tf(B,{n:c.n,l:parts.join(', ')}))]}
function aChg(D){let n=0,no=0;D.pd.forEach(o=>{const c=o.e.chg;if(!c)return;for(const id in c){if(typeof c[id]!=='boolean')continue;n++;if(!c[id])no++}});if(!n)return null;
return no?[warn('target',tf('cgB',{n,x:nc(no,'x')}))]:[ok1(tf('cgA',{n}))]}
function iAreas(D){const none=D.T>0&&D.P===0,A=[],B=[];
if(D.T)A.push(['cons','repeat',t('ia_cons'),aCons(D)]);
if(D.P)A.push(['man','eye',t('ia_man'),aPer(D,x=>!!x.manner,'eye','q1_A','q1_B',1)],['mot','target',t('ia_mot'),aPer(D,x=>x.motive==='purpose','target','m1_A','m1_B')]);
B.push(['imp','spark',t('impT2'),aLife(D,'impact','spark','o1_A','o1_B')],['chg','target',t('chgT'),aChg(D)]);
const has=x=>x[3]&&x[3].length;return{none,A:A.filter(has),B:B.filter(has)}}
/* the head line: "Tracked 4 of 7 days" (+ full rest days, if any) */
const iParts=D=>[D.rest&&tf('iRestX',{x:D.rest})].filter(Boolean).map(s=>`<span class="nw">${esc(s)}</span>`);
const verseHTML=v=>`<div class="verse"><div class="ar" lang="ar" dir="rtl">${v.ar}</div><p class="tr">${esc(v[DB.settings.lang]||v.en)}</p><span class="ref">Quran ${v.ref}</span></div>`;
/* ---------- Profile ---------- */
/* Profile: the person (name, joined date, streak), then every action as its own tile:
   Account (switch, edit name) · Data management (export, import, delete days) · Delete profile at the very end */
function vProfile(){const p=P(),j=fD(new Date(p.createdAt),{day:'numeric',month:'short',year:'numeric'}),n=streak();
const a=(k,ic,ti,su,cls='')=>`<button class="act tile ${cls}" data-a="${k}"><span class="ti sm" aria-hidden="true">${svg(ic)}</span><span class="al">${t(ti)}${su?`<small>${t(su)}</small>`:''}</span><span class="chev" aria-hidden="true">›</span></button>`;
$('#view').innerHTML=`<div class="glass me2"><span class="av big" aria-hidden="true">${esc(ini(p.name))}</span><h2>${esc(p.name)}</h2>
<div class="mstats"><div class="mst"><small>${t('joined')}</small><b><span class="mi" aria-hidden="true">${svg('cal')}</span>${j}</b></div><div class="mst"><small>${t('strk')}</small><b><span class="mi" aria-hidden="true">${FIREI}</span>${tf('nDays',{n})}</b></div></div></div>
<h2 class="sec">${t('grpAcc')}</h2><div class="tiles">${a('sw','sw','switchP')}${a('editN','ed','editN')}</div>
<h2 class="sec">${t('dm')}</h2><div class="tiles">${a('exp','dl','expT','expS')}${a('impPick','ul','impT','impS')}${a('dDel','tr','dDelR','dDelS','dng')}</div>
<div class="tiles tlast">${a('del','tr','del','','dng')}</div>`}
/* ---------- Bottom sheets (History-API aware) ---------- */
let sheetOpen=false,lastFocus=null;
function openSheet(html,danger){lastFocus=document.activeElement;const s=$('#sheet');s.className=danger?'danger':'';s.dataset.k='';s.innerHTML=html;s.setAttribute('aria-hidden','false');
requestAnimationFrame(()=>{s.classList.add('on');$('#scrim').classList.add('on');const f=$('input,button.btn',s);f&&f.focus({preventScroll:true});s.scrollTop=0});
if(!sheetOpen){history.pushState({sheet:1},'');sheetOpen=true}}
function closeSheet(silent){const s=$('#sheet');if(!sheetOpen&&!s.classList.contains('on'))return;s.classList.remove('on');$('#scrim').classList.remove('on');s.setAttribute('aria-hidden','true');
if(sheetOpen){sheetOpen=false;if(!silent&&history.state&&history.state.sheet)history.back()}lastFocus&&lastFocus.focus&&lastFocus.focus();setTimeout(introPlay,300)}
const confirmSheet=(title,msg,btn,act,danger)=>openSheet(`<h3>${title}</h3><p class="msg">${msg}</p><div class="btns"><button class="btn ${danger?'dng':'pri'}" data-a="${act}">${btn}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`,danger);
function editSheet(){openSheet(`<h3>${t('editN')}</h3><p class="msg">${t('editQ')}</p><input id="nn" class="inp" maxlength="${MAXN}" value="${esc(P().name)}" aria-label="${t('pname')}"><p class="err" id="nerr" role="alert"></p><div class="btns"><button class="btn pri" data-a="editSave">${t('saveName')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`)}
/* ---------- Data management (Profile tab): export, import and delete — for the open profile only ---------- */
/* Export: one JSON file with this profile and its saved days (same layout as before, so every version can read it) */
function doExport(){const p=P();if(!p)return;
const data={app:'self-regulation-mastery',type:'backup',schemaVersion:4,exportedAt:new Date().toISOString(),profiles:{[p.id]:p},trackingData:{[p.id]:TD()}};
const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:'application/json'})),a=document.createElement('a'),nm=p.name.replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'profile';
a.href=url;a.download=`srm-${nm}-${dk()}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);toast(t('expDone'))}
/* Import step 1: read and check the file. Every day is rebuilt from known fields only, so a damaged or foreign file can never break the app. */
const isoOk=v=>typeof v==='string'&&!isNaN(Date.parse(v));
function cleanDay(e){if(!e||typeof e!=='object')return null;const emo=Array.isArray(e.emotions)?[...new Set(e.emotions.filter(x=>EMO.includes(x)))]:[];
const lv=v=>IMP.includes(v)?v:null,sv=isoOk(e.savedAt)?e.savedAt:null;
const hp=HAP.includes(e.happy)?e.happy:fromEmo(emo),old=o=>{if(emo.length)o.emotions=emo;if(hp)o.happy=hp;return o};   // old Happiness / Emotions stay as they were; nothing new is written
const allRest=()=>Object.fromEntries(PR.map(k=>[k,{prayed:false,motive:null,manner:null,rest:true}]));
if(e.isExempt===true)return old({isExempt:false,prayers:allRest(),impact:null,savedAt:sv});   // an old exempt day = a full rest day
if(!e.prayers||typeof e.prayers!=='object')return null;const pr={};
for(const k of PR){const x=e.prayers[k];if(!x||typeof x.prayed!=='boolean')return null;
 pr[k]=x.rest===true?{prayed:false,motive:null,manner:null,rest:true}:x.prayed?{prayed:true,motive:['habit','pressure','purpose','unknown'].includes(x.motive)?x.motive:'unknown',manner:x.manner===true,...(x.jx===true?{jx:true}:{})}:{prayed:false,motive:null,manner:null}}
const asked=PR.every(k=>pr[k].rest||pr[k].prayed),o={isExempt:false,prayers:pr,impact:asked?lv(e.impact):null,savedAt:sv};
if('good' in e)o.good=asked?lv(e.good):null;if('dhikr' in e)o.dhikr=asked?lv(e.dhikr):null;
if(e.hb&&typeof e.hb==='object'){const h={};for(const [id,v] of Object.entries(e.hb))if(/^[bg]:[a-z]+\d*$/.test(id)&&['g','y','r','z','k','x'].includes(v))h[id]=v;if(Object.keys(h).length)o.hb=h}
if(e.chg&&typeof e.chg==='object'){const c={};for(const id of CH)if(typeof e.chg[id]==='boolean')c[id]=e.chg[id];if(Object.keys(c).length)o.chg=c}
const DA={prayer:['miss','missN','mot','man','jx','all','rest'],wrong:['wrong'],good:['good']};
if(Array.isArray(e.intent)){const it=e.intent.filter(x=>x&&DA[x.a]&&DA[x.a].includes(x.k)).map(x=>{const y={a:x.a,k:x.k};if(Array.isArray(x.ps))y.ps=x.ps.filter(q=>PR.includes(q));if('from' in x)y.from=lv(x.from);return y});if(it.length)o.intent=it}
return old(o)}
function readBackup(txt){let d;try{d=JSON.parse(txt)}catch(e){return null}
if(!d||typeof d!=='object'||!d.profiles||typeof d.profiles!=='object'||!d.trackingData||typeof d.trackingData!=='object')return null;
d=migrate({schemaVersion:d.schemaVersion||1,settings:{},drafts:{},profiles:d.profiles,trackingData:d.trackingData}); // old Yes/No motive -> words
const out={profiles:{},trackingData:{},days:0,skip:0,first:null,last:null},today=dk();
for(const [key,p] of Object.entries(d.profiles)){if(!p||typeof p.name!=='string'||!p.name.trim()||!['male','female'].includes(p.gender))continue;
 const id=typeof p.id==='string'&&/^[\w-]{1,40}$/.test(p.id)?p.id:key;
 out.profiles[id]={id,name:p.name.trim().replace(/\s+/g,' ').slice(0,MAXN),gender:p.gender,createdAt:isoOk(p.createdAt)?p.createdAt:new Date().toISOString()};
 {const P0=out.profiles[id],DR=/^\d{4}-\d{2}-\d{2}$/;
  if(Array.isArray(p.hbl)){const L0=p.hbl.filter(o=>o&&/^[bg]:[a-z]+\d*$/.test(o.id)&&DR.test(o.since)).map(o=>{const y={id:o.id,since:o.since};if(o.ev&&typeof o.ev==='object'){const ev={};for(const [k,v] of Object.entries(o.ev))if(DR.test(k)&&v==='ct')ev[k]='ct';if(Object.keys(ev).length)y.ev=ev}return y});if(L0.length)P0.hbl=L0}
  if(p.hlb&&typeof p.hlb==='object'){const lb={};for(const [k,v] of Object.entries(p.hlb))if(/^[bg]:o\d+$/.test(k)&&typeof v==='string'&&v.trim())lb[k]=v.trim().slice(0,25);if(Object.keys(lb).length)P0.hlb=lb}
  if(typeof p.s2==='string'&&DR.test(p.s2))P0.s2=p.s2}
 if(Array.isArray(p.chgSel)){const cs=p.chgSel.filter(o=>o&&CH.includes(o.id)&&/^\d{4}-\d{2}-\d{2}$/.test(o.since)).map(o=>({id:o.id,since:o.since}));if(cs.length)out.profiles[id].chgSel=cs}
 const days=d.trackingData[key]||d.trackingData[id]||{},td=out.trackingData[id]={};
 for(const [k,e] of Object.entries(days)){if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||k>today){out.skip++;continue}const c=cleanDay(e);if(!c){out.skip++;continue}
  td[k]=c;out.days++;if(!out.first||k<out.first)out.first=k;if(!out.last||k>out.last)out.last=k}}
return Object.keys(out.profiles).length?out:null}
let pendImp=null;
const fmtD=k=>fD(k,{day:'numeric',month:'short',year:'numeric'});
const sheetSet=(html,danger,k)=>{if(sheetOpen){$('#sheet').classList.toggle('danger',!!danger);$('#sheet').innerHTML=html;$('#sheet').dataset.k=k}else{openSheet(html,danger);$('#sheet').dataset.k=k}};
const badImp=()=>sheetSet(`<h3>${t('impBadT')}</h3><p class="msg">${t('impBad')}</p><div class="btns"><button class="btn pri" data-a="close">${t('okB')}</button></div>`,true,'imp');
/* Import step 2: one profile of the file is chosen (a file from this app's older "all profiles" backup can hold several) */
function importFile(f){if(!f)return;if(f.size>5e6)return badImp();
const r=new FileReader();r.onload=()=>{const b=readBackup(String(r.result));pendImp=b;if(!b)return badImp();
 const ps=Object.values(b.profiles),me=P(),low=n=>n.trim().toLocaleLowerCase();
 const one=ps.length===1?ps[0]:ps.find(x=>x.id===me.id)||ps.find(x=>low(x.name)===low(me.name)&&x.gender===me.gender);
 if(one)return impAsk(one.id);
 sheetSet(`<h3>${t('impPickT')}</h3><p class="msg">${esc(tf('impPickS',{n:me.name}))}</p><div class="glass list">${ps.map(x=>`<button class="act" data-a="impP" data-id="${esc(x.id)}"><span class="av" aria-hidden="true">${esc(ini(x.name))}</span><span class="al">${esc(x.name)}<small>${tf('impPD',{d:Object.keys(b.trackingData[x.id]||{}).length})}</small></span><span class="chev" aria-hidden="true">›</span></button>`).join('')}</div>
 <div class="btns"><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`,false,'imp')};
r.onerror=()=>{pendImp=null};r.readAsText(f)}
/* Import step 3: confirm, showing what will be added to the open profile */
function impAsk(id){const b=pendImp;if(!b||!b.profiles[id])return;b.pick=id;const ks=Object.keys(b.trackingData[id]||{}).sort(),sk=b.skip;
 sheetSet(`<h3>${t('impQT')}</h3><p class="msg">${esc(tf('impQ',{d:ks.length,a:ks.length?fmtD(ks[0]):'–',b:ks.length?fmtD(ks[ks.length-1]):'–',n:P().name}))}${sk?' '+t('impSkip').replace('{s}',sk):''}</p>
 <div class="btns"><button class="btn pri" data-a="impGo">${t('impB')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`,false,'imp')}
/* Import step 4: merge into the open profile. A day that exists on both sides keeps the newer save. Nothing is ever deleted.
   Rest periods come along only into a female profile. */
function mergeInto(b){const id=b.pick,p=b.profiles[id],tg=P();let nd=0,up=0;
 if(p.createdAt<tg.createdAt)tg.createdAt=p.createdAt; // keep the earliest start so older imported days still count
 const td=DB.trackingData[tg.id]||(DB.trackingData[tg.id]={});
 for(const [k,e] of Object.entries(b.trackingData[id]||{})){const o=td[k];if(!o){td[k]=e;nd++}else if((e.savedAt||'')>(o.savedAt||'')){td[k]=e;up++}}
 /* v6.0.7: the habits ② ③ come with the days: chosen habits (earliest start, confirmations joined), labels, the day ② ③ opened */
 if(p.hbl){tg.hbl=Array.isArray(tg.hbl)?tg.hbl:[];p.hbl.forEach(o=>{const m=tg.hbl.find(x=>x.id===o.id);if(!m)tg.hbl.push(JSON.parse(JSON.stringify(o)));else{if(o.since<m.since)m.since=o.since;if(o.ev)m.ev=Object.assign({},o.ev,m.ev||{})}})}
 if(p.hlb){tg.hlb=Object.assign({},p.hlb,tg.hlb||{})}
 if(p.s2&&(!tg.s2||p.s2<tg.s2))tg.s2=p.s2;
 store();return{nd,up}}
/* ---------- PDF summary ----------
   The browser prints an A4 report ("Save as PDF"): Malayalam text stays perfect, it works offline, no server.
   It is the Insights analysis (same rules, same sentences, no verses) for the dates the user picks:
   from the first tracked day to the last tracked day by default, and never outside them. Current profile only. */
function pdfLim(){const ks=Object.keys(TD()).sort();return ks.length?{min:ks[0],max:ks[ks.length-1]}:null}
const PMAX=31,nDay=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5)+1;
/* the last 31 days up to the last tracked day (fewer if tracking started later) */
function lastRange(L){const a=dk(addD(new Date(L.max+'T00:00:00'),-(PMAX-1)));return{a:a<L.min?L.min:a,b:L.max}}
/* the sheet: "Last 31 days" (default, one tap) or "Choose dates" (any span of up to 31 days) */
function pdfSheet(){const L=pdfLim();if(!L)return toast(t('pdfNone'));
openSheet(`<h3>${t('pdfT')}</h3><p class="msg">${t('pdfHint')}</p>
<div class="seg full" role="group" aria-label="${t('pdfT')}"><button data-a="pdfMode" data-v="last" class="on" aria-pressed="true">${t('pdfLast')}</button><button data-a="pdfMode" data-v="pick" aria-pressed="false">${t('pdfPick')}</button></div>
<div id="pdfBody"></div>${P().hlb&&Object.keys(P().hlb).length?`<label class="pdlb"><input type="checkbox" id="pdLb"> <span>${t('pdLb')}</span></label>`:''}<p class="err" id="pdfE" role="alert"></p>
<div class="btns"><button class="btn pri" data-a="pdfGo">${svg('doc')}${t('pdfGo')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);$('#sheet').dataset.k='pdf';pdfMode('last')}
function pdfMode(m){const L=pdfLim(),B=$('#pdfBody');if(!L||!B)return;$('#sheet').dataset.m=m;$('#pdfE').textContent='';
$$('[data-a=pdfMode]').forEach(x=>{const on=x.dataset.v===m;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
const R=lastRange(L);
if(m==='last'){B.innerHTML=`<div class="rng">${svg('cal')}<div><b>${fmtD(R.a)} – ${fmtD(R.b)}</b><small>${tf('nDays',{n:nDay(R.a,R.b)})}</small></div></div>`;return}
const inp=(id,lab,v)=>`<div><label class="lbl" for="${id}">${t(lab)}</label><input type="date" id="${id}" class="inp" min="${L.min}" max="${L.max}" value="${v}"></div>`;
B.innerHTML=`<div class="dates">${inp('pdfA','pdfFrom',R.a)}${inp('pdfB','pdfTo',R.b)}</div><p class="rmax">${t('pdfMax')}</p>`}
function pdfGo(){const L=pdfLim(),E=$('#pdfE'),re=/^\d{4}-\d{2}-\d{2}$/;if(!L)return;let a,b;
if($('#sheet').dataset.m==='pick'){a=$('#pdfA').value;b=$('#pdfB').value;
 if(!re.test(a)||!re.test(b)||a>b)return E.textContent=t('pdfErr');
 if(a<L.min||b>L.max)return E.textContent=tf('pdfRange',{a:fmtD(L.min),b:fmtD(L.max)});
 if(nDay(a,b)>PMAX)return E.textContent=t('pdfMaxE')}
else({a,b}=lastRange(L));
S.noLb=!($('#pdLb')&&$('#pdLb').checked);let html;try{html=buildReport(a,b)}finally{S.noLb=false}const pr=$('#print'),tt=document.title;pr.innerHTML=html;pr.lang=DB.settings.lang;document.body.classList.add('printing');
document.title=`SRM ${P().name} ${a} – ${b}`;const back=()=>{document.title=tt;document.body.classList.remove('printing');removeEventListener('afterprint',back)};addEventListener('afterprint',back);
closeSheet();fitPage(pr).then(()=>setTimeout(()=>window.print(),80))}
/* one A4 page, always: measure the report at A4 width once the fonts are ready; if it is taller than the page, shrink it to fit */
function fitPage(pr){pr.style.zoom=pr.style.width='';
const go=()=>{pr.classList.add('measure');const mm=96/25.4,h=pr.scrollHeight;pr.classList.remove('measure');
 if(h>297*mm){const z=Math.floor(297*mm/h*1000)/1000;pr.style.zoom=String(z);pr.style.width=(210/z).toFixed(2)+'mm'}}; // zoom scales lengths too: 210/z mm keeps the full A4 width
 return(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go,go)}
function buildReport(a,b){const D=iRange(new Date(a+'T00:00:00'),new Date(b+'T00:00:00')),c=D.nd,parts=iParts(D);let Z=null;
NC=true;try{if(c)Z=iAreas(D)}finally{NC=false}
const mk=x=>x.tone==='s'?`<span class="mk ok">✓</span>`:x.tone==='n'?`<span class="mk no">!</span>`:`<span class="mk">•</span>`;
const G=rGraphs(D,a,b),area=x=>`<section class="ra"><div class="rah"><h3>${x[2]}</h3>${G[x[0]]||''}</div>${x[3].map(l=>`<p class="rl">${mk(l)}<span>${ncHTML(l.txt)}</span></p>`).join('')}</section>`;
return`<header class="rh"><img src="icon-192.png" alt=""><div><h1>Self Regulation Mastery</h1><p>${t('rpTitle')}</p></div></header>
<dl class="meta"><dt>${t('rpName')}</dt><dd>${esc(P().name)}</dd><dt>${t('rpPeriod')}</dt><dd>${fmtD(a)} – ${fmtD(b)}</dd><dt>${t('rpMade')}</dt><dd>${fmtD(dk())}</dd></dl>
<p class="head">${tf('trkOf',{a:D.days,b:c})}</p>${parts.length?`<p class="rsub">${parts.join(' · ')}</p>`:''}${c&&Z.none?`<p class="rnone">${t('iNone')}</p>`:''}${G.map}
${!c?`<p class="rl"><span>${t('pdfNone')}</span></p>`:`${Z.A.length?`<h2>${t('iSecA')}</h2>${Z.A.map(area).join('')}`:''}${Z.B.length?`<h2>${t('iSecB')}</h2>${Z.B.map(area).join('')}`:''}`}
<p class="rfoot">${t('iNote')}</p>`}
/* PDF graphs (print-light, colours from COLOR.html's diverging scale: green good, amber shortfall, red missed; grey = rest / not tracked / not assessed).
   Same counting as the sentences above them, so every number on the page agrees.
   map: one cell per prayer per day (max 31 days) + per-prayer Consistency / Motive / Manner counts + legend.
   Each area: one thin bar beside its title; the sentence's coloured numbers name its segments (no legend needed). */
function rGraphs(D,a,b){const td=TD(),cr=dk(new Date(P().createdAt)),days=[];
for(let d=new Date(a+'T00:00:00');dk(d)<=b;d=addD(d,1)){const k=dk(d),e=td[k];if(k<cr&&!e)continue;
 if(!e||!e.prayers){days.push({k,c:PR.map(()=>'u')});continue}
 days.push({k,c:PR.map(p=>{const x=e.prayers[p];return x.rest?'r':!x.prayed?'x':(x.motive==='purpose'&&x.manner)?'c':'p'})})}
const cnt={c:0,p:0,x:0,u:0,r:0},P5=PR.map(()=>({due:0,pr:0,pur:0,man:0}));
days.forEach(d=>PR.forEach((p,r)=>{const c=d.c[r],o=P5[r];cnt[c]++;if(c==='r'||c==='u')return;o.due++;if(c==='x')return;o.pr++;
 const x=td[d.k].prayers[p];if(x.motive==='purpose')o.pur++;if(x.manner)o.man++}));
cnt.u=days.filter(d=>d.c[0]==='u').length;   // the legend counts days not tracked, not cells
const sum=k=>P5.reduce((s,o)=>s+o[k],0),N=31,pad=n=>'<span></span>'.repeat(n);
const sw=([k,l,n])=>`<span><i class="g-${k}"></i>${l} <b>${n}</b></span>`,lgd=L=>`<span class="lgd">${L.filter(x=>x[2]).map(sw).join('')}</span>`;
const bar=L=>`<span class="sb">${L.filter(x=>x[1]).map(([k,n])=>`<i class="g-${k}" style="flex:${n}"></i>`).join('')}</span>`; // segment order = order of the coloured numbers in the sentence
let g=`<div class="mg"><span></span>${days.map((d,j)=>`<span class="mo">${j===0||d.k.endsWith('-01')?fD(d.k,{month:'short'}):''}</span>`).join('')}${pad(N-days.length+1)}${['ia_cons','ia_man','ia_mot'].map(x=>`<span class="nh">${t(x)}</span>`).join('')}`;
PR.forEach((p,r)=>{const o=P5[r];g+=`<span class="pl">${t('p_'+p)}</span>${days.map(d=>`<i class="g-${d.c[r]}"></i>`).join('')}${pad(N-days.length+1)}${[[o.pr,o.due],[o.man,o.pr],[o.pur,o.pr]].map(([x,y])=>`<span class="nm">${x}/${y}</span>`).join('')}`});
g+=`<span></span>${days.map(d=>`<span class="dn">${+d.k.slice(8)}</span>`).join('')}${pad(N-days.length+4)}</div>`;
const map=`<section class="map"><h3>${t('rMap')}</h3>${g}${lgd([['c',t('rC'),cnt.c],['p',t('rS'),cnt.p],['x',t('rX'),cnt.x],['u',t('rU'),cnt.u],['r',t('rR'),cnt.r]])}</section>`;
const lb=f=>{const c=lifeCount(D,f);return bar([['c',c.better],['p',c.average],['x',c.poor],['r',c.na]])};
return{map,
 cons:bar([['c',sum('pr')],['x',sum('due')-sum('pr')]]),
 mot:bar([['c',sum('pur')],['p',sum('pr')-sum('pur')]]),
 man:bar([['c',sum('man')],['p',sum('pr')-sum('man')]]),
 imp:lb('impact'),chg:(()=>{let y=0,x=0;D.pd.forEach(o=>{const c=o.e.chg;if(c)for(const id in c){if(c[id]===true)y++;else if(c[id]===false)x++}});return bar([['c',y],['x',x]])})()}}
/* How to use: 7 short steps in one sheet. All cards share one grid cell, so the card keeps the height of the
   longest step and the buttons never jump. Back / Next, dots, swipe; the last step's button closes the sheet. */
const GIC=['user','clock','track','spark','lock','insights','cal'],GN=GIC.length;let gI=0;
function guide(i){gI=Math.max(0,Math.min(GN-1,i));const s=$('#sheet');
 if(s.dataset.k!=='guide'||!s.classList.contains('on')||!$('.gstack',s)){openSheet(`<div class="gtop"><h3>${t('guide')}</h3><span class="gcount" aria-live="polite"></span></div>
<div class="gstack">${GIC.map((ic,j)=>`<div class="gcard" data-g="${j}"><span class="gic">${svg(ic)}</span><h4>${t('g'+(j+1)+'h')}</h4><p>${t('g'+(j+1)+'p')}</p></div>`).join('')}</div>
<div class="gdots" aria-hidden="true">${GIC.map(()=>'<i></i>').join('')}</div>
<div class="gnav"><button class="btn ghost" data-a="gGo" data-v="-1">${t('gBack')}</button><button class="btn pri" data-a="gGo" data-v="1"></button></div>`);s.dataset.k='guide';
  const st=$('.gstack',s);let x0=null;st.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)guide(gI+(dx<0?1:-1))})}
 $$('.gcard',s).forEach((c,j)=>{c.classList.toggle('on',j===gI);c.setAttribute('aria-hidden',j!==gI)});
 $$('.gdots i',s).forEach((d,j)=>d.classList.toggle('on',j===gI));
 $('.gcount',s).textContent=`${gI+1} / ${GN}`;$('.gcount',s).setAttribute('aria-label',tf('gStep',{n:gI+1,t:GN}));
 const bk=$('[data-v="-1"]',s),nx=$('[data-v="1"]',s);bk.disabled=gI===0;nx.textContent=gI===GN-1?t('gDone'):t('gNext');nx.dataset.last=gI===GN-1?'1':''}
/* =====================================================================
   v6.0.0 — Track in three stages: ① prayer (7 complete days in a row) → ② staying away from wrongdoing (Delay)
   and ③ building good habits (no procrastination), side by side, one habit at a time.
   Data: profile.s2 = the day stages ② ③ began (never locks again); profile.hbl = [{id:'b:mobile'|'b:o1'|'g:sleep'|…,
   since:'YYYY-MM-DD' (chosen that night; reviewed from the next day), ev:{'YYYY-MM-DD':'ct'} (confirmed under control /
   established after that day's save)}]. Each saved day: e.hb = {id: 'g'|'y'|'r' (training, recovery) | 'k'|'x' (controlled: kept / lapse)}.
   A habit's state is always worked out from these, never stored: training → (7 green in a row + "Yes") → controlled →
   (a lapse) → recovery → (7 green in a row + "Yes") → controlled. A day not tracked breaks a run of green; for a controlled
   habit it is "unknown", never a lapse.
   ===================================================================== */
const HB={b:['mobile','food','money','time'],g:['sleep','hygiene','exercise','study']};
/* g:speech / g:service were dropped from the list in v6.0.15; old data keeps its name (hb_speech/hb_service) */
const hG=id=>id[0],hK=id=>id.slice(2),hOth=id=>/^o\d+$/.test(hK(id));
const hLb=id=>(!S.noLb&&P()&&P().hlb&&P().hlb[id])||'';
const hName=id=>hOth(id)?tf(hG(id)==='b'?'hbOB':'hbOG',{n:hK(id).slice(1)})+(hLb(id)?' · '+hLb(id):''):t('hb_'+hK(id));
const lbBtn=id=>hOth(id)?`<button class="lbe" data-a="lbE" data-v="${id}" aria-label="${t('lbE')}">✎</button>`:'';
const hDesc=id=>t(hOth(id)?(hG(id)==='b'?'hbdOB2':'hbdOG2'):'hbd_'+hK(id));
const hOrd=id=>{if(hOth(id))return 100+(+hK(id).slice(1));const i=HB[hG(id)].indexOf(hK(id));return i<0?50:i};
const hSort=(a,b)=>a.id[0]===b.id[0]?hOrd(a.id)-hOrd(b.id):(a.id[0]==='b'?-1:1);
function hbl(){const p=P();if(!Array.isArray(p.hbl))p.hbl=[];p.hbl=p.hbl.filter(o=>o&&/^[bg]:/.test(o.id)&&/^\d{4}-\d{2}-\d{2}$/.test(o.since));return p.hbl}
const yest=()=>dk(addD(d0(new Date()),-1));
const nextK=k=>dk(addD(new Date(k+'T00:00:00'),1));
const dDiff=(a,b)=>Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5);
/* the way a habit is named inside a sentence: named ones “X” എന്ന ശീലത്തിൽ / “X” എന്ന ശീലം; "Other" ones (already "… ശീലം 1") “X” എന്നതിൽ / “X” */
const hSl=id=>/ശീല/.test(hName(id));
const hIn=id=>DB.settings.lang==='ml'?`“${hName(id)}” ${hSl(id)?'എന്നതിൽ':'എന്ന ശീലത്തിൽ'}`:`“${hName(id)}”`;
const hNom=id=>DB.settings.lang==='ml'&&!hSl(id)?`“${hName(id)}” എന്ന ശീലം`:`“${hName(id)}”`;
const PGEN={fajr:'സുബ്ഹിന്റെ',dhuhr:'ളുഹ്റിന്റെ',asr:'അസ്റിന്റെ',maghrib:'മഗ്‌രിബിന്റെ',isha:'ഇശായുടെ'};
const motL=(a,nm)=>DB.settings.lang==='ml'?`${a.length===1?PGEN[a[0]]:nm(a)+' എന്നിവയുടെ'} പ്രേരണ ശരിയായിരുന്നില്ല.`:`The motive for ${nm(a)} was not right.`;
const hRef=id=>({x:hIn(id),n:hNom(id),e:`“${hName(id)}”`});
/* v6.0.1: several habits with the same result share one message */
const hRefM=ids=>{if(ids.length===1)return hRef(ids[0]);const q=ids.map(id=>`“${hName(id)}”`),oth=ids.some(hSl),ml=DB.settings.lang==='ml';
 const en=q.slice(0,-1).join(', ')+' and '+q[q.length-1],mlL=q.join(', ');
 return ml?{x:`${mlL} ${oth?'എന്നിവയിൽ':'എന്നീ ശീലങ്ങളിൽ'}`,n:`${mlL} ${oth?'എന്നിവ':'എന്നീ ശീലങ്ങൾ'}`,e:en}:{x:en,n:en,e:en}};
const tfM=(k,ids)=>{const m=tf(k,hRefM(ids));return ids.length>1&&DB.settings.lang!=='ml'?m.replace(' was not kept',' were not kept').replace('There was a lapse in','There were lapses in').replace('bring it back','bring them back').replace('make it a habit again','make them habits again'):m};
/* ---- ① prayer ---- */
const fullDay=e=>!!(e&&e.prayers&&PR.every(k=>{const x=e.prayers[k];return x&&!x.rest&&x.prayed===true&&x.manner===true&&x.motive==='purpose'}));
function s2Open(){const p=P();if(p.s2)return p.s2;const td=TD(),ks=Object.keys(td).sort();let run=0,prev=null;
for(const k of ks){const f=fullDay(td[k]);run=f?(prev&&nextK(prev)===k?run+1:1):0;prev=f?k:null;if(run>=7){p.s2=k;store();return k}}return null}
/* complete-prayer days in a row, ending with `end` */
function pRun(end){const td=TD();let n=0,d=new Date(end+'T00:00:00');while(fullDay(td[dk(d)])){n++;d=addD(d,-1)}return n}
/* v6.0.7: after stage 1, rest (exempt) prayers neither count nor break the run: a day whose required prayers are all complete is skipped */
const restOk=e=>!!(e&&e.prayers&&PR.some(k=>e.prayers[k]&&e.prayers[k].rest)&&PR.every(k=>{const x=e.prayers[k];return x&&(x.rest||(x.prayed===true&&x.manner===true&&x.motive==='purpose'))}));
function pRunN(end){const td=TD();let n=0,d=new Date(end+'T00:00:00');for(;;){const e=td[dk(d)];if(fullDay(e))n++;else if(!restOk(e))break;d=addD(d,-1)}return n}
const endRef=()=>TD()[dk()]?dk():yest();
/*E29*/ /* prayer after stage 1: 7 full days -> the app asks “steady?” (P().pev[day]='ct'). Steady: one click a day; a day with a shortfall
   -> recovering (detailed, 0/7) until 7 full days and a new “Yes”. Rest (exempt) days neither count nor break; an untracked day
   breaks the run in training/recovery and is only counted (unk) while steady — the same rules as the habits. */
function pSt(end){const s2=s2Open();if(!s2||s2>end)return{st:'s1',run:0,unk:0};const td=TD(),ev=P().pev||{};
let st=ev[s2]==='ct'?'ct':'tr',run=st==='ct'?0:7,lap=null,unk=0;
for(let k=nextK(s2);k<=end;k=nextK(k)){const e=td[k];
 if(st==='ct'){if(!e)unk++;else if(!fullDay(e)&&!restOk(e)){st='rc';run=0;lap=k}}
 else if(fullDay(e))run++;else if(!restOk(e))run=0;
 if(ev[k]==='ct'&&st!=='ct'){st='ct';run=0;lap=null}}
return{st,run,lap,unk}}
const pMode=()=>pSt(yest()).st;
const p1Det=D=>D.p1==='n'||(D.p1==='r'&&D.p1r.length>0&&D.p1r.length<5&&D.p1b==='n');
const p1Done=D=>D.p1==='y'||D.p1==='n'||(D.p1==='r'&&D.p1r.length>0&&(D.p1r.length===5||!!D.p1b));
const pGreen=()=>({prayed:true,manner:true,motive:'purpose'}),pRest=()=>({prayed:false,motive:null,manner:null,rest:true});
/* the one-click answers written into the same five prayer records as the detailed screens (so Progress, PDF and Insight are unchanged) */
function p1Apply(D){if(D.p1==='y')PR.forEach(k=>D.p[k]=pGreen());else if(D.p1==='n')D.p=blankP();
 else if(D.p1==='r')PR.forEach(k=>D.p[k]=D.p1r.includes(k)?pRest():D.p1b==='y'?pGreen():{prayed:null,motive:null,manner:null})}
/* after “No”, every answer given as right: asked once more before saving */
const cfNeed=D=>!!s2Open()&&pMode()==='ct'&&p1Det(D)&&(fullDay({prayers:D.p})||restOk({prayers:D.p}));
const s1Run=()=>Math.min(7,pRun(endRef()));
/* ---- habits ---- */
function hState(o,end){if(o.since>=dk())return{st:'new',run:0,unk:0};
const td=TD();let st='tr',run=0,ct=null,lap=null,unk=0;
for(let k=nextK(o.since);k<=end;k=nextK(k)){const e=td[k],v=e&&e.hb?e.hb[o.id]:undefined;
 if(st==='ct'){if(v==='x'){st='rc';run=0;lap=k}else if(v===undefined)unk++}
 else run=v==='g'||v==='z'?run+1:0;
 if(o.ev&&o.ev[k]==='ct'&&st!=='ct'){st='ct';ct=k;run=0;unk=0;lap=null}}
return{st,run,ct,lap,unk}}
/* one group (b wrongdoing / g good) as tonight's tracking sees it: every habit with its state up to yesterday, plus the ones
   chosen tonight (D.sel); the next habit of the list; whether it can begin; habits in recovery */
function hView(g,D,E){const end=E||yest(),today=dk(),L=hbl().filter(o=>hG(o.id)===g);
const H=L.map(o=>({o,id:o.id,...hState(o,end)}));
(D?D.sel:[]).filter(id=>hG(id)===g&&!L.some(o=>o.id===id)).forEach(id=>H.push({o:{id,since:today},id,st:'new',run:0,unk:0,dr:1}));
H.sort((a,b)=>hOrd(a.id)-hOrd(b.id));
const started=HB[g].filter(k=>H.some(x=>x.id===g+':'+k)),next=HB[g].find(k=>!started.includes(k))||null,
 cur=started.length?H.find(x=>x.id===g+':'+started[started.length-1]):null,rec=H.filter(x=>x.st==='rc'),
 block=cur&&cur.st!=='ct'?cur:null,pb=pSt(end).st==='rc',nextOk=!!next&&!block&&!rec.length&&!pb;
return{H,next,nextOk,block,rec,pb,nO:H.filter(x=>hOth(x.id)).length+1,act:H.filter(x=>x.st==='tr'||x.st==='rc'),ct:H.filter(x=>x.st==='ct')}}
function hDone(g,D){const V=hView(g,D);if(V.act.some(x=>!D.hb[x.id]))return false;
if(V.ct.length){const c=D.ck[g];if(!c)return false;if(c==='x'&&!(D.lx[g]||[]).length)return false}return true}
/* ---- Track: steps ---- */
function draft(){const dr=DB.drafts[S.pid]||(DB.drafts[S.pid]={}),d=dk();for(const k in dr)if(k!==d)delete dr[k];
const x=dr[d]||(dr[d]={p:blankP()});if(!x.p)x.p=blankP();
if(x.v!==6){x.v=6;x.sel=[];x.hb={};x.ck={};x.lx={b:[],g:[]}}
if(!Array.isArray(x.sel))x.sel=[];if(!x.hb||typeof x.hb!=='object')x.hb={};if(!x.ck||typeof x.ck!=='object')x.ck={};
if(!x.lx||typeof x.lx!=='object')x.lx={};['b','g'].forEach(g=>{if(!Array.isArray(x.lx[g]))x.lx[g]=[]});
if(!['y','n','r'].includes(x.p1))x.p1=null;if(!Array.isArray(x.p1r))x.p1r=[];x.p1r=x.p1r.filter(k=>PR.includes(k));if(!['y','n'].includes(x.p1b))x.p1b=null;return x}
function stepDone(s,D){if(s==='p1')return p1Done(D);if(PR.includes(s))return pDone(D.p[s]);if(s==='bad')return hDone('b',D);if(s==='good')return hDone('g',D);if(s==='lk')return answered(D);return false}
function valid(D){return answered(D)&&(!s2Open()||(hDone('b',D)&&hDone('g',D)))}
function resumeStep(D){if(PR.every(k=>D.p[k].prayed===null))return'start';const L0=STEPS(D);return L0.find(s=>s!=='start'&&!stepDone(s,D))||L0[L0.length-1]}
const mgBtn=()=>`<div class="mgbox"><p>${t('mgI')}</p><button class="mgb" data-a="mg">${svg('help')}<span>${t('mgB')}</span></button></div>`;
/* "Not sure how to do this? Tap here ▾": the same part of the guide opens in place */
/* v6.0.16 (ML): each stage page starts with its own guide card; until it is read and ticked once, the stage stays locked */
const GSN={get s1(){return t('gsS1')},get s2(){return t('gsS2')},get s3(){return t('gsS3')}},gdn=k=>!!((P().gd||{})[k]),gML=()=>true; /* v6.0.17: paged guide + gate in ML and EN (old in-place MG guide retired) */
const glink=sec=>gML()?`<div class="gwrap gk${gdn(sec)?' ok':''}"><button class="gl" data-a="gopen" data-v="${sec}">${svg('help')}<span>${GSN[sec]} — ${t('gOpenL')}</span><i class="gch" aria-hidden="true">${gdn(sec)?'✓':'›'}</i></button>${gdn(sec)?'':`<p class="gkn">${t('gLockN')}</p>`}</div>`:`<div class="gwrap"><button class="gl" data-a="tg" data-c="g-${sec}" aria-expanded="false">${svg('help')}<span>${t('glink')}</span><i class="gch" aria-hidden="true">▾</i></button>${clp('g-'+sec,false,`<div class="gin">${mgSec(sec)}<button class="btn pri wide gdone" data-a="gdone" data-c="g-${sec}">${t('gRead')}</button></div>`)}</div>`;
const bar7=(n,cls='')=>`<span class="b7 ${cls}" aria-hidden="true">${[...Array(7)].map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function startView(D){let r='';
if(!s2Open()){const n=s1Run();
 r=`<div class="sg cur"><div class="sgh"><b>${t('stg1')}</b><span class="sgn">${n} / 7</span></div>${bar7(n)}<p class="sgp">${tf('s1Left',{n:7-n})} ${t('s1Note').replace(/^([^:]+:)/,'<b>$1</b>')}</p></div>
<div class="sg lk"><div class="sgh"><b>${t('stg2')}</b><span aria-hidden="true">${LOCKI}</span></div></div><div class="sg lk"><div class="sgh"><b>${t('stg3')}</b><span aria-hidden="true">${LOCKI}</span></div></div>`}
else{let anyT=false;
 const P1=pSt(endRef());
 r=(P1.st==='ct'?`<div class="sg ok"><div class="sgh"><b>${t('stg1')}</b><span class="sgk" aria-hidden="true">✓</span></div><span class="sgl ok">✓ ${t('stSt')}</span></div>`
  :`<div class="sg cur"><div class="sgh"><b>${t('stg1')}</b></div><span class="sgl${P1.st==='rc'?' rc':''}">${t(P1.st==='rc'?'stRc':'stTr')} · ${Math.min(7,P1.run)} / 7</span></div>`)+['b','g'].map(g=>{const V=hView(g,null);
  const ln=V.act.length?V.act.map(x=>x.st==='rc'?`<span class="sgl rc">${esc(hName(x.id))} · ${t('stRc')} ${x.run} / 7</span>`:`<span class="sgl">${esc(hName(x.id))} · ${x.run} / 7</span>`):
   V.H.filter(x=>x.st==='new').length?V.H.filter(x=>x.st==='new').map(x=>`<span class="sgl">${esc(hName(x.id))} · ${t('tmrS')}</span>`):
   V.ct.length?[`<span class="sgl ok">✓ ${V.ct.map(x=>esc(hName(x.id))).join(' · ')}</span>`]:[];
  if(V.act.length)anyT=true;
  return`<div class="sg cur"><div class="sgh"><b>${t(g==='b'?'stg2':'stg3')}</b></div>${ln.join('')}</div>`}).join('')+(anyT?`<p class="sgnote">${t('hNote').replace(/^([^:]+:)/,'<b>$1</b>')}</p>`:'')}
if(gML()&&!gdn('main'))return`<div class="stg"><h2 class="stp-h">${t('stgT')}</h2>${r}</div><div class="mgfirst">${mgBtn()}<p class="gkn">${t('gFirstN')}</p></div><button class="btn pri wide" data-a="stNext" disabled>${t('startB')}</button>`;
return`<div class="stg"><h2 class="stp-h">${t('stgT')}</h2>${r}</div><button class="btn pri wide" data-a="stNext">${t('startB')}</button>${mgBtn()}`}
function stepView(D){const s=S.st;let b;const gk=gML()?(PR.includes(s)||s==='p1'?'s1':s==='bad'?'s2':s==='good'?'s3':null):null,glk=gk&&!gdn(gk)?' glock':'';
if(s==='start')b=startView(D);else if(PR.includes(s))b=prayerStep(s,D);else if(s==='p1')b=p1Step(D);else if(s==='bad'||s==='good')b=hbStep(s==='bad'?'b':'g',D);else b=lkStep(D);
if(!PR.includes(s))return`<div class="stp${glk}" data-st="${s}">${stepTop(D)}${secBand(s,D)}<div class="stp-b">${b}</div></div>`;
return`<div class="stp${glk}" data-st="${s}">${stepTop(D)}${secBand(s,D)}<div class="stp-b fr"><div class="fr-g"><div class="fr-p">${b}</div></div>${nxBtn(s,D)}</div></div>`}
const saveBtn=D=>`<button class="btn pri wide stp-nx2" id="saveB" data-a="save"${valid(D)?'':' disabled'}>${t('save')}</button>`;
function lkStep(D){return`${[['stg2'],['stg3']].map(([k])=>`<div class="sg lk"><div class="sgh"><b>${t(k)}</b><span aria-hidden="true">${LOCKI}</span></div><p class="sgp">${t('lockStage')}</p></div>`).join('')}${saveBtn(D)}`}
const more=id=>`<button class="more" data-a="tg" data-c="d-${id}" aria-expanded="false">${t('more')}<i class="gch" aria-hidden="true">▾</i></button>${clp('d-'+id,false,`<p class="hdesc">${hDesc(id)}</p>`)}`;
function hCard(x,g,D){const nm=esc(hName(x.id))+lbBtn(x.id);
if(x.st==='new')return`<div class="hc h-new"><div class="hch"><b>${nm}</b></div><p class="hcs">${t('tmr')}</p>${more(x.id)}</div>`;
const rc=x.st==='rc',v=D.hb[x.id];
const ob=(k,l)=>`<button class="hopt ${k}${v===k?' on':''}" data-a="hbA" data-id="${x.id}" data-v="${k}" aria-pressed="${v===k}"><i aria-hidden="true"></i><span>${t(l)}</span></button>`;
const opts=g==='b'?`<div class="hopts" role="group">${[['g','oG'],['y','oY'],['r','oR']].map(([k,l])=>ob(k,l)).join('')}<div class="hzs">${ob('z','oZ')}</div></div>`
 :`<div class="yn sgx c2" role="group">${[['g','kept'],['r','notKept']].map(([k,l])=>`<button class="${v===k?'on':''}" data-a="hbA" data-id="${x.id}" data-v="${k}" aria-pressed="${v===k}">${t(l)}</button>`).join('')}</div>`;
return`<div class="hc ${rc?'h-rc':'h-tr'}"><div class="hch"><b>${nm}</b><span class="hst">${t(rc?'stRc':'stTr')} · ${tf('ofSeven',{n:x.run})}</span></div>${bar7(x.run,rc?'rc':'')}${more(x.id)}
${rc?`<p class="hwarn">${t(g==='b'?'lapseWB':'lapseWG')}</p>`:''}<p class="sq-t">${t(g==='b'?'qB':'qG')}</p>${opts}${g==='b'?`<div class="qbm2"><p class="qbh">${svg('help')}<span>${t('qBmH')}</span></p>${[['g','qBm1'],['y','qBm2'],['r','qBm3']].map(([c,k])=>`<p class="qbr"><i class="mdot ${c}" aria-hidden="true"></i><span>${t(k)}</span></p>`).join('')}</div>`:''}</div>`}
function ctCard(V,g,D){const c=D.ck[g],lx=D.lx[g]||[];
return`<div class="hc h-ct"><div class="hch"><b>${t(g==='b'?'ctHB':'ctHG')}</b></div><div class="ctl">${V.ct.map(x=>`<span class="ctn">✓ ${esc(hName(x.id))}${lbBtn(x.id)}</span>`).join('')}</div>
<p class="sq-t">${t(g==='b'?'ctQB':'ctQG')}</p><div class="yn sgx c2" role="group">${[['k','ctK'],['x','ctX']].map(([k,l])=>`<button class="${c===k?'on':''}" data-a="hbC" data-g="${g}" data-v="${k}" aria-pressed="${c===k}">${t(l)}</button>`).join('')}</div>
${clp('x-'+g,c==='x',`<p class="ctw">${t('ctWhich')}</p>${V.ct.map(x=>{const on=lx.includes(x.id);return`<button class="ckx${on?' on':''}" data-a="hbL" data-g="${g}" data-id="${x.id}" role="checkbox" aria-checked="${on}"><span class="dbx" aria-hidden="true">✓</span><span>${esc(hName(x.id))}</span></button>`}).join('')}`)}</div>`}
function lockLines(V,g){if(!V.next||V.nextOk)return'';const B=g==='b',r=V.rec[0],y=r?hName(r.id):V.block?hName(V.block.id):'';
if(!y&&V.pb)return`<div class="hr h-lk lkr"><span class="hi hlk" aria-hidden="true">${LOCKI}</span><span><b>${esc(t('hb_'+V.next))}</b><small>${esc(tf('lkP',{x:''}).replace(/^:\s*/,'').replace(/^[a-z]/,c=>c.toUpperCase()))}</small></span></div>`;if(!y)return'';
return`<div class="hr h-lk lkr"><span class="hi hlk" aria-hidden="true">${LOCKI}</span><span><b>${esc(t('hb_'+V.next))}</b><small>${esc(tf(r?(B?'lkRB':'lkRG'):(B?'lkB':'lkG'),{x:'',y}).replace(/^:\s*/,'').replace(/^[a-z]/,c=>c.toUpperCase()))}</small></span></div>`}
function picker(V,g){const pk=(S.pk||{})[g]||null,B=g==='b',it=[];
HB[g].forEach(k=>{if(V.H.some(x=>x.id===g+':'+k))return;it.push({v:k,nm:t('hb_'+k),ok:k===V.next&&V.nextOk})});it.push({v:'o',nm:t('hbOther'),ok:true});
const sel=it.find(x=>x.v===pk&&x.ok),sd=sel?(sel.v==='o'?t(B?'hbdOB':'hbdOG'):t('hbd_'+sel.v)):'';
return`<div class="pk"><p class="pkh">${t(B?'pkB':'pkG')}</p><button class="pkd" data-a="tg" data-c="pl-${g}" aria-expanded="false"><span>${sel?esc(sel.nm):t('pkSel')}</span><i class="gch" aria-hidden="true">▾</i></button>
${clp('pl-'+g,false,`<div class="pkl" role="listbox">${it.map(x=>`<button class="pki${x.ok?'':' lk'}${sel&&sel.v===x.v?' on':''}" data-a="pkS" data-g="${g}" data-v="${x.v}" role="option" aria-selected="${!!(sel&&sel.v===x.v)}"${x.ok?'':' disabled'}><span>${esc(x.nm)}</span>${x.ok?'':`<span aria-hidden="true">${LOCKI}</span>`}</button>`).join('')}</div>`)}
${sel?`<div class="pkx"><b>${esc(sel.nm)}</b><p>${esc(sd)}</p>${sel.v==='o'?`<label class="lbl" for="lbi-${g}">${t('lbL')}</label><input class="lbi" id="lbi-${g}" maxlength="25" autocomplete="off" placeholder="${esc(t('lbPh'))}">`:''}<div class="pkb"><button class="btn pri" data-a="pkGo" data-g="${g}">${t('pkStart')}</button><button class="btn ghost" data-a="pkNo" data-g="${g}">${t('pkNo')}</button></div></div>`:''}</div>`}
function hFold(it,g,D){const B=g==='b';let nm,c,l;
if(it.ct){const x=D.ck[g]==='x';nm=t(B?'ctHB':'ctHG');c=x?'r':'g';l=t(x?'ctX':'ctK')}
else{const v=D.hb[it.k];nm=hName(it.k);c=v;l=t(B?{g:'lgBg',z:'lgBz',y:'lgBy',r:'lgBr'}[v]:{g:'lgGg',r:'lgGr'}[v])}
return`<button class="hfold" data-a="hx" data-k="${it.k}" aria-label="${esc(nm)} · ${esc(l)} · ${t('hxE')}"><span class="hfn">${esc(nm)}</span><span class="hfc ${c}"><i aria-hidden="true"></i>${esc(l)}</span><span class="hfe" aria-hidden="true">✎</span></button>`}
/* the five prayers of the day as one strip: colour by answer; a click opens that prayer (answered ones and the first open one) */
function pStrip(k,D){const fi=PR.findIndex(q=>!pDone(D.p[q]));
return`<div class="pstrip" role="group">${PR.map((q,i)=>{const sg=segOf(D.p[q]),ok=fi<0||i<=fi;return`<button class="psd ${sg}${q===k?' cur':''}" data-a="pj" data-p="${q}"${ok&&q!==k?'':' disabled'}${q===k?' aria-current="step"':''}><i aria-hidden="true"></i><small>${PN(q)}</small></button>`}).join('')}</div>`}
/* the day in one look, before it is locked */
function daySum(D){let h=`<div class="dsum"><div class="secband sb-prayer dsky" aria-hidden="true">${skyArc(D,-1)}</div><div class="dsr">${PR.map(q=>`<span class="psd ${segOf(D.p[q])}"><i aria-hidden="true"></i><small>${PN(q)}</small></span>`).join('')}</div>`;
if(s2Open())['b','g'].forEach(g=>{const V=hView(g,D),B=g==='b',ch=[];
 V.act.forEach(x=>{const v=D.hb[x.id];if(v)ch.push(`<span class="ichip ${v}"><i aria-hidden="true"></i>${esc(hName(x.id))}</span>`)});
 if(V.ct.length){const lx=D.ck[g]==='x'?(D.lx[g]||[]):[];V.ct.forEach(x=>ch.push(`<span class="ichip ${lx.includes(x.id)?'r':'g'}"><i aria-hidden="true"></i>${esc(hName(x.id))}</span>`))}
 if(ch.length)h+=`<div class="ichips">${ch.join('')}</div>`});
return h+'</div>'}
function hbStep(g,D){const V=hView(g,D),B=g==='b';
let h=`<h2 class="stp-h">${t(B?'stg2':'stg3')}</h2>${glink(B?'s2':'s3')}`;
/* v6.0.7: one card at a time — answered cards fold to one line (✎ opens again), the next opens only after the one before */
const items=V.H.filter(x=>x.st!=='ct').map(x=>({k:x.id,q:x.st!=='new',done:x.st==='new'||!!D.hb[x.id],x}));
if(V.ct.length){const c=D.ck[g];items.push({k:'ct-'+g,q:true,done:c==='k'||(c==='x'&&(D.lx[g]||[]).length>0),ct:1})}
let gate=false;
items.forEach(it=>{if(gate)return;
 const fold=it.q&&it.done&&S.hx!==it.k&&!(it.ct&&D.ck[g]==='x');
 h+=fold?hFold(it,g,D):it.ct?ctCard(V,g,D):hCard(it.x,g,D);
 if(it.q&&!it.done)gate=true});
if(gate){h+=B?`<button class="btn wide stp-nx2 ghost" data-a="stNext" disabled>${t('gNext')}</button>`:saveBtn(D);return h}
h+=lockLines(V,g);
const open=(S.pko&&S.pko[g])||!V.H.length||V.nextOk;
h+=open?picker(V,g):`<button class="btn ghost wide addb" data-a="pkO" data-g="${g}">${t(B?'addB':'addG')}</button>`;
h+=B?`<button class="btn wide stp-nx2 ${hDone(g,D)?'pri':'ghost'}" data-a="stNext"${hDone(g,D)?'':' disabled'}>${t('gNext')}</button>`:saveBtn(D);
return h}
/* E29: steady prayer — one question; “No” opens the five detailed screens blank; Exempt (women): all, or chosen prayers + one question for the rest */
function p1Step(D){const fem=P().gender==='female',v=D.p1,O=[['y','yes'],['n','no'],...(fem?[['r','restOpt']]:[])],r=D.p1r,part=r.length>0&&r.length<5,done=p1Done(D);
const yn=(a,cur,o)=>`<div class="yn sgx c${o.length}" role="group">${o.map(([k,l])=>`<button data-a="${a}" data-v="${k}" class="${cur===k?'on':''}" aria-pressed="${cur===k}">${t(l)}</button>`).join('')}</div>`;
const ck=(k,on,l)=>`<button class="ckx${on?' on':''}" data-a="p1R" data-v="${k}" role="checkbox" aria-checked="${on}"><span class="dbx" aria-hidden="true">✓</span><span>${esc(l)}</span></button>`;
let h=`<p class="kick">${t('stg1')}</p>${glink('s1')}<h2 class="stp-h">${t('p1H')}</h2><div class="sq on"><p class="sq-t">${t('p1Q')}</p>${yn('p1A',v,O)}</div>`;
if(v==='r')h+=`<div class="sq on p1r"><p class="sq-t">${t('p1RQ')}</p>${ck('all',r.length===5,t('p1RA'))}${PR.map(k=>ck(k,r.includes(k),PN(k))).join('')}</div>`+(part?`<div class="sq on"><p class="sq-t">${t('p1BQ')}</p>${yn('p1B',D.p1b,[['y','yes'],['n','no']])}</div>`:'');
if(p1Det(D))h+=`<p class="hwarn p1n">${t('p1N')}</p>`;
return h+`<button class="btn wide stp-nx2 ${done?'pri':'ghost'}" data-a="stNext"${done?'':' disabled'}>${t('gNext')}</button>`}
function p1After(was){clearTimeout(advT);hRedraw();const D=draft();if(!was&&D.p1==='y'||(!was&&p1Done(D)&&!p1Det(D))){const L0=STEPS(D),nx=L0[L0.indexOf('p1')+1];advT=setTimeout(()=>{if(S.st==='p1'&&S.tab==='track'&&!saved()&&!sheetOpen)goStep(nx,1)},650)}}
/* re-draw the open step in place, keeping the scroll position */
function hRedraw(nx){const v=$('#view'),y=v.scrollTop;v.classList.add('inplace');vTrack();v.scrollTop=y;
if(nx){const c=$$('#view .stp-b .hc,#view .stp-b .pk,#view .stp-b .addb').find(e=>!e.classList.contains('h-new'));const el=c||$('#view .stp-nx2');if(el)requestAnimationFrame(()=>el.scrollIntoView({block:'nearest',behavior:RM()?'auto':'smooth'}))}}
/* ---- choosing a habit: warnings (never blocking for "Other"), then the confirm sheet ---- */
function pkGo(g){const D=draft(),V=hView(g,D),v=(S.pk||{})[g];if(!v)return;let id;
if(v==='o'){id=g+':o'+V.nO;const el=$('#lbi-'+g),lb=el?el.value.trim().slice(0,25):'',p=P();p.hlb=p.hlb||{};if(lb)p.hlb[id]=lb;else delete p.hlb[id];store()}else{if(v!==V.next||!V.nextOk)return;id=g+':'+v}
S.pkId=id;const conf=()=>confirmSheet(tf('stT',{x:hName(id)}),t('stM'),t('stY'),'pkYes');
if(v==='o'){const ot=V.H.find(x=>hOth(x.id)&&x.st!=='ct'),rc=V.rec[0];
 if(ot||rc||V.pb){openSheet(`<h3>${t('wnT')}</h3><p class="msg">${esc(ot?tf('wn1',{x:hName(ot.id)}):rc?tf(g==='b'?'wn2B':'wn2G',{x:hNom(rc.id)}):t('wnP'))}</p><div class="btns"><button class="btn ghost" data-a="close">${t('wLater')}</button><button class="btn pri" data-a="pkAny">${t('wAny')}</button></div>`);return}}
conf()}
/* ---- Save: the day, then (one after another) the stage sheet, lapse sheets, and the 7-days question ---- */
function doSave(){const D=draft();if(saved()||!valid(D))return;const male=P().gender==='male',today=dk(),open0=s2Open();
const e={isExempt:false,prayers:JSON.parse(JSON.stringify(D.p)),savedAt:new Date().toISOString()};
PR.forEach(k=>{const x=e.prayers[k];if(isRestP(x)){e.prayers[k]={prayed:false,motive:null,manner:null,rest:true};return}delete x.rest;if(!x.prayed){x.motive=null;x.manner=null}if(!(male&&x.prayed&&x.manner===true&&x.jx===true))delete x.jx});
if(open0){const hb={};['b','g'].forEach(g=>{const V=hView(g,D);V.act.forEach(x=>{const v=D.hb[x.id];if(v)hb[x.id]=v});V.ct.forEach(x=>{hb[x.id]=D.ck[g]==='x'&&(D.lx[g]||[]).includes(x.id)?'x':'k'})});
 e.hb=hb;D.sel.forEach(id=>{if(!hbl().some(o=>o.id===id))hbl().push({id,since:today,ev:{}})})}
TD()[today]=e;delete DB.drafts[S.pid][today];S.st=null;S.pk={};S.pko={};
const q=[];if(!open0&&s2Open()===today)q.push({k:'sg'});
{const ps=pSt(today);if((ps.st==='tr'||ps.st==='rc')&&ps.run>=7&&fullDay(e))q.push({k:'p7'})}
if(open0)hbl().slice().sort(hSort).forEach(o=>{if(o.since>=today)return;const s=hState(o,today);
 if(s.st==='rc'&&s.lap===today)q.push({k:'lp',id:o.id});else if((s.st==='tr'||s.st==='rc')&&s.run>=7)q.push({k:'c7',id:o.id})});
{const lp={};q.filter(x=>x.k==='lp').forEach(x=>(lp[hG(x.id)]=lp[hG(x.id)]||[]).push(x.id));const q2=q.filter(x=>x.k!=='lp'),at=q.findIndex(x=>x.k==='lp');if(at>=0){q2.splice(Math.min(at,q2.length),0,...Object.values(lp).map(ids=>({k:'lp',id:ids[0],ids})));q.length=0;q.push(...q2)}}
store();closeSheet();toast(t('savedToast'));S.q=q;
vt(()=>{vTrack();$('#view').scrollTop=0},'save');if(q.length)setTimeout(qNext,700)}
const sheetBtns=(a)=>`<div class="btns">${a.map(([act,lab,cls])=>`<button class="btn ${cls||'pri'}" data-a="${act}">${lab}</button>`).join('')}</div>`;
const lpMsg=(g,ids)=>{const ml=DB.settings.lang==='ml',m=tf(g==='b'?'lpB':'lpG',{x:hName(ids[0])});if(ids.length<2)return m;
 const q=ids.map(id=>`“${hName(id)}”`),l=ml?q.join(', '):q.slice(0,-1).join(', ')+' and '+q[q.length-1];
 let r=m.replace(`“${hName(ids[0])}”`,ml?l+(ids.some(hSl)?' എന്നിവ':' എന്നീ ശീലങ്ങൾ'):l);
 return ml?r:r.replace(' is back in training',' are back in training').replace('bring it back','bring them back').replace('make it a habit again','make them habits again')};
function qNext(){const x=(S.q||[]).shift();if(!x)return;const g=x.id?hG(x.id):'';
if(x.k==='sg')openSheet(`<h3>${t('sgT')}</h3><p class="msg">${t('sgM')}</p>${sheetBtns([['qGo',t('cont')]])}`);
else if(x.k==='p7'){$('#toast').classList.remove('on');
 openSheet(`<div class="c7s"><div class="c7i" aria-hidden="true">✓</div><h3>${t('c7T')}</h3><div class="c7b" aria-hidden="true">${'<i></i>'.repeat(7)}</div>
 <div class="c7q">${esc(t('c7P'))}</div>
 <div class="c7o"><div class="c7r"><button class="btn c7y" data-a="p7Y">✓ ${t('c7Y')}</button><small>${t('c7Ya')}</small></div>
 <div class="c7r"><button class="btn c7x" data-a="qGo">${t('c7N')}</button><small>${t('c7NP')}</small></div></div></div>`)}
else if(x.k==='lp')openSheet(`<h3>${t('lpT')}</h3><p class="msg">${esc(lpMsg(g,x.ids||[x.id]))}</p>${sheetBtns([['qGo',t('okB')]])}`);
else if(x.k==='c7'){S.c7=x.id;$('#toast').classList.remove('on');const B=g==='b',nx=c7Next(x.id);
 openSheet(`<div class="c7s"><div class="c7i" aria-hidden="true">✓</div><h3>${t('c7T')}</h3><div class="c7b" aria-hidden="true">${'<i></i>'.repeat(7)}</div>
 <div class="c7q">${esc(B?tf('c7B',{x:hIn(x.id)}):tf('c7G',{n:hNom(x.id)}))}</div>
 <div class="c7o"><div class="c7r"><button class="btn c7y" data-a="c7Y">✓ ${t('c7Y')}</button><small>${t('c7Ya')}${nx.ok?esc(tf('c7Yn',{x:nx.name})):''}</small></div>
 <div class="c7r"><button class="btn c7x" data-a="qGo">${t('c7N')}</button><small>${t(B?'c7NB':'c7NG')}</small></div></div>
 <p class="c7n">${t('c7F')}</p></div>`)}}
/* what can start after this habit is confirmed: try the confirmation, look, undo */
function c7Next(id){const o=hbl().find(z=>z.id===id),g=hG(id);if(!o)return{};o.ev=o.ev||{};const had=o.ev[dk()];o.ev[dk()]='ct';
 const V=hView(g,null,dk());if(had===undefined)delete o.ev[dk()];else o.ev[dk()]=had;
 if(V.next&&V.nextOk)return{ok:true,name:t('hb_'+V.next)};
 if(V.next&&V.rec&&V.rec.length)return{rec:hName(V.rec[0].id)};return{}}
function c7Yes(){const id=S.c7,o=hbl().find(z=>z.id===id),g=hG(id);if(!o)return;o.ev=o.ev||{};o.ev[dk()]='ct';store();
const V=hView(g,null,dk()),B=g==='b',box=V.next&&V.nextOk?tf('ctdNx',{x:t('hb_'+V.next)}):V.next&&V.rec&&V.rec.length?tf(B?'ctdRB':'ctdRG',{x:hName(V.rec[0].id)}):'';
openSheet(`<div class="c7s"><div class="c7i" aria-hidden="true">✓</div><h3>${esc(tf(B?'ctdTB':'ctdTG',{x:hName(id)}))}</h3><p class="msg">${t('ctdM')}</p>${box?`<div class="c7nx">${esc(box)}</div>`:''}${sheetBtns([['qGo',t('cont')]])}</div>`)}
/* after Save: the 5-part ring, one line, and the time it was saved */
function sealView(){const e=TD()[dk()],D=asDraft(e),segs=PR.map(k=>segOf(D.p[k])),due=dueK(D),n=due.filter(k=>D.p[k].prayed).length,full=!due.length;
let tm='';try{tm=new Date(e.savedAt).toLocaleTimeString(pLoc(),{hour:'numeric',minute:'2-digit'})}catch(_){}
return`<div class="seal">${ring5(segs,132,13,full?`<b>${t('restShort')}</b>`:`<b>${n}/${due.length}</b>`,'big anim')}<h2>${t('svT')}</h2><p class="dua ok">${t('svLine')}</p>${tm?`<p class="svat">${esc(tf('savedAt',{t:tm}))}</p>`:''}</div>`}
/* before 8:30 PM */
function lockCd(){const now=new Date(),o=new Date(now);o.setHours(20,30,0,0);const ms=Math.max(0,o-now),h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);
return`${pRing(1-ms/(20.5*36e5),124,10,`<b>${h}:${String(m).padStart(2,'0')}</b>`)}<h3>${t('lockT')}</h3><p>${t('lockS')}</p>`}
/*E28*/ /* before 8:30 PM: the Earth turning slowly (day side to a small far sun) in deep-blue space, two messages, then the countdown */
const EARTH=(()=>{let q=7;const r=()=>(q=(q*9301+49297)%233280)/233280;let st='';
for(let i=0;i<70;i++){const x=r()*340,y=r()*210,rr=.4+r()*.8,o=.3+r()*.6;if(Math.hypot(x-176,y-112)<96||Math.hypot(x-40,y-38)<34)continue;st+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(2)}" opacity="${o.toFixed(2)}"${i%4?'':' class="tw"'}/>`}
const LD=['M10 62c8-16 30-20 40-10s26 2 28 18-14 26-6 40-10 22-26 16-16-22-28-26-16-18-8-38z','M92 40c14-8 34-6 42 8s-4 22-16 24-30-6-32-16 0-12 6-16z','M108 108c16-6 36 0 44 16s-8 36-24 36-26-14-28-26 0-22 8-26z','M168 48c18-10 46-8 58 8s6 32-12 34-18 14-36 6-20-36-10-48z','M190 124c10-8 28-6 34 8s-8 24-20 22-20-18-14-30z','M46 140c8-6 20-4 24 6s-8 16-16 14-12-14-8-20z'];
const land=[-240,0,240].map(o=>`<g transform="translate(${o+40} 40)">${LD.map((d,i)=>`<path d="${d}" fill="${i%2?'#065f46':'#10b981'}"/>`).join('')}</g>`).join('');
return`<svg viewBox="0 0 340 210" aria-hidden="true"><defs><clipPath id="lke-c"><circle cx="176" cy="112" r="70"/></clipPath>
<radialGradient id="lke-o" cx="30%" cy="35%" r="80%"><stop offset="0" stop-color="#60a5fa"/><stop offset=".5" stop-color="#2563eb"/><stop offset="1" stop-color="#1e3a8a"/></radialGradient>
<linearGradient id="lke-n" x1="0" y1="0" x2="1" y2=".55"><stop offset="0" stop-color="#020617" stop-opacity="0"/><stop offset=".48" stop-color="#020617" stop-opacity="0"/><stop offset=".66" stop-color="#020617" stop-opacity=".66"/><stop offset="1" stop-color="#020617" stop-opacity=".8"/></linearGradient>
<radialGradient id="lke-s" cx="50%" cy="50%" r="50%"><stop offset=".72" stop-color="#020617" stop-opacity="0"/><stop offset="1" stop-color="#020617" stop-opacity=".45"/></radialGradient>
<radialGradient id="lke-h" cx="32%" cy="30%" r="55%"><stop offset="0" stop-color="#ffffff" stop-opacity=".3"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
<radialGradient id="lke-a" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#60a5fa" stop-opacity="0"/><stop offset=".9" stop-color="#60a5fa" stop-opacity=".35"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/></radialGradient>
<radialGradient id="lke-g"><stop offset="0" stop-color="#f59e0b" stop-opacity=".55"/><stop offset=".45" stop-color="#f59e0b" stop-opacity=".18"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient></defs>
<g class="lke-st">${st}</g><circle cx="40" cy="38" r="30" fill="url(#lke-g)"/><circle cx="40" cy="38" r="10" fill="#f59e0b"/><circle cx="37" cy="35" r="4" fill="#fef3c7" opacity=".7"/>
<circle cx="176" cy="112" r="88" fill="url(#lke-a)"/><circle cx="176" cy="112" r="70" fill="url(#lke-o)"/><g clip-path="url(#lke-c)"><g class="lke-spin">${land}</g></g>
<circle cx="176" cy="112" r="70" fill="url(#lke-h)"/><circle cx="176" cy="112" r="70" fill="url(#lke-s)"/><rect x="106" y="42" width="140" height="140" fill="url(#lke-n)" clip-path="url(#lke-c)"/>
<circle cx="176" cy="112" r="70" fill="none" stroke="#93c5fd" stroke-opacity=".45" stroke-width="1"/></svg>`})();
const LKI={ap:'<svg viewBox="0 0 24 24" fill="none" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',
 in:'<svg viewBox="0 0 24 24" fill="none" stroke="#93c5fd" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="#93c5fd"/></svg>'};
function lockView(){return`<div class="lkp"><div class="lke">${EARTH}<div class="lke-m"><div class="lke-b"><h3>${LKI.ap}Autopilot Living</h3><p>${t('lkAP')}</p></div><div class="lke-b"><h3>${LKI.in}Intentional Living</h3><p>${t('lkIN')}</p></div></div></div><div class="lkc" id="lockcd" role="status">${lockCd()}</div></div>`}
/* ---- the "How tracking works" guide ---- */
function mgSec(k){const M=MG[DB.settings.lang]||MG.en,P_=x=>`<p>${x}</p>`,H=x=>`<h4>${x}</h4>`,mh=x=>`<p class="mh">${x}</p>`,
flow=a=>`<div class="mflow">${a.map((x,i)=>(i?'<span class="fa" aria-hidden="true">→</span>':'')+`<span class="fb${/^Pause/.test(x)||x==='Pause'?' fp':''}">${esc(x)}</span>`).join('')}</div>`,
steps=a=>`<ol class="msteps">${a.map(([h,d],i)=>`<li><span class="sn" aria-hidden="true">${i+1}</span><div><b>${h}</b><p>${d}</p></div></li>`).join('')}</ol>`,
note=x=>`<p class="mnote">${x.replace(/^([^:]+:)/,'<b>$1</b>')}</p>`;
const sec={
aim:H(M.aimH)+P_(M.ap)+flow(['Stimulus','Response'])+P_(M.in)+flow(['Stimulus','Pause','Response'])+P_(M.aimE),
pause:H(M.pzH)+P_(M.pz1)+P_(M.pz2)+verseHTML(HV)+P_(M.pz3)+P_(M.pz4)+mh(M.f1h)+P_(M.f1)+mh(M.f2h)+P_(M.f2),
why:H(M.whyH)+P_(M.w1)+P_(M.w2)+P_(M.w3)+P_(M.w4),
stages:H(M.stH)+P_(M.st1),
s1:H(t('h1'))+P_(M.p1)+P_(M.p2)+`<ol class="mq">${M.p2l.map(x=>`<li>${x}</li>`).join('')}</ol>`+P_(M.p3)+P_(M.p4)+note(M.note),
s2:H(t('h2'))+P_(M.b1)+verseHTML(V2945)+P_(M.b2)+P_(M.b3)+mh(M.bkH)+P_(M.bk1)+P_(M.bk2)+P_(M.bsI)+steps(M.bs)+mh(M.whichH)+P_(M.bw)+P_(t('lbN'))+mh(M.dayH)+P_(M.bd)
 +`<ul class="mopt"><li><i class="g"></i>${t('oG')}</li><li><i class="y"></i>${t('oY')}</li><li><i class="r"></i>${t('oR')}</li><li><i class="z"></i>${t('oZ')}</li></ul>`+P_(t('bdM'))+P_(M.dNext)+mh(M.nxH)+P_(M.bn)+note(M.note),
s3:H(t('h3'))+P_(M.g1)+verseHTML(V7513)+mh(M.gkH)+P_(M.gk1)+P_(M.gk2)+P_(M.gsI)+steps(M.gs)+mh(M.whichH)+P_(M.gw)+(k==='all'?'':P_(t('lbNG')))+mh(M.dayH)+P_(M.gd+' '+M.dNext)+mh(M.nxH)+P_(M.gn)};
return k==='all'?['aim','pause','why','stages','s1','s2','s3'].map(x=>`<section class="mgs">${sec[x]}</section>`).join(''):sec[k]}
/* card guide (ML): full-screen frame; it posts {srmGuide:'close'|'done'} back */
function openGuide(k){k=k||'main';closeGuide();const first=gdn(k)?'0':'1',w=document.createElement('div');w.id='gframe';w.innerHTML=`<iframe data-k="${k}" data-first="${first}" src="${window.GUIDE_SRC||(DB.settings.lang==='ml'?'guide-ml.html':'guide-en.html')}#k=${k}&first=${first}" title="${esc(t('mgB'))}"></iframe>`;if(window.GUIDE_HTML){const f=w.firstChild,G=window.GUIDE_HTML;f.removeAttribute('src');f.srcdoc=typeof G==='string'?G:(G[DB.settings.lang]||G.ml)}document.body.appendChild(w);document.body.classList.add('gopen')}
window.srmGuideDone=k=>{const p=P();p.gd=Object.assign({},p.gd,{[k]:1});store();closeGuide();if(S.tab==='track'){const v=$('#view');v.classList.add('inplace');vTrack()}};window.closeGuide=closeGuide;
function closeGuide(){const w=$('#gframe');if(w)w.remove();document.body.classList.remove('gopen')}
addEventListener('message',e=>{const fr=$('#gframe iframe');if(!fr||e.source!==fr.contentWindow||!e.data||!e.data.srmGuide)return;const k=fr.dataset.k;if(e.data.srmGuide==='done'&&fr.dataset.first==='1')srmGuideDone(k);else closeGuide()});
function mGuide(){if(true){openGuide('main');return}openSheet(`<div class="mgtop"><h3>${t('mgB')}</h3><button class="mgx" data-a="close" aria-label="${t('close')}">✕</button></div><div class="mgw">${mgSec('all')}</div>${sheetBtns([['close',t('mgOk')]])}`);
const s=$('#sheet');s.dataset.k='mg';s.classList.add('mgsheet')}
/* ---------- the Insight window: yesterday ---------- */
function winHTML(){const yk=yest(),e=TD()[yk],td=TD(),open=s2Open();
let h=`<div class="wh"><h3>${t('wT')}</h3><p class="muted">${fD(yk,{weekday:'long',day:'numeric',month:'long'})}</p></div>`;
const go=sheetBtns([['close',t('wGo')]]),card=(hd,body,cls='')=>`<div class="glass card iw ${cls}">${hd?`<p class="iw-h">${hd}</p>`:''}${body}</div>`;
const HL=hbl().filter(o=>o.since<yk);
if(!e||!e.prayers){const run7=!open||HL.some(o=>{const s=hState(o,dk(addD(new Date(yk+'T00:00:00'),-1)));return s.st!=='ct'});
 return h+card('',`<p class="iw-t">${t('wUn')}</p>${run7?`<p class="iw-t">${t('wUn2')}</p>`:''}`)+go}
const D=asDraft(e),due=dueK(D),pf=due.filter(k=>D.p[k].prayed),ms=due.filter(k=>!D.p[k].prayed),en=DB.settings.lang!=='ml',nm=a=>lst(a.map(PN)),pl=(k,a,o)=>tf(en&&a.length>1?k+'P':k,o);
let pr='',okAll=fullDay(e);
if(ms.length)pr=`<p class="iw-t">${ms.length===due.length&&due.length>1?tf('iMissAll',{n:due.length}):pl('iMiss',ms,{l:nm(ms)})}</p>${verseHTML(V4103)}<p class="iw-t">${t('iMissImp')}</p>`;
else if(due.length){const bm=pf.filter(k=>D.p[k].motive!=='purpose'),bn=pf.filter(k=>D.p[k].manner!==true);
 pr=!bm.length&&!bn.length?`<p class="iw-t">${tf('iPrOk',{n:due.length})}</p><p class="iw-pur">${t('iPrMot')}</p>`
  :`<p class="iw-t">${tf('iPrDone',{n:due.length})}</p><ul class="iw-l">${bn.length?`<li>${pl('iMan',bn,{l:nm(bn)})}</li>`:''}${bm.length?`<li>${motL(bm,nm)}</li>`:''}</ul><p class="iw-end">${t('iPrFix')}</p>`}
else pr=`<p class="iw-t">${t('rToday')}</p>`;
if(!open){const n=Math.min(7,pRun(yk));pr+=`<p class="iw-s1">${fullDay(e)?tf('iS1ok',{n,m:7-n}):t('iS1re')}</p>`}
h+=card(`${svg('track')}${t('h1')}`,pr,(fullDay(e)?'ok':'fx')+' s-p');
if(!open)h+=card('',`<p class="iw-t">${LOCKI} ${t('iLock')}</p>`,'lk');
else['b','g'].forEach(g=>{const cardS=(x,y,z='')=>card(x,y,z+' s-'+g);const L=HL.filter(o=>hG(o.id)===g).sort(hSort),B=g==='b',hd=`${svg(B?'target':'spark')}${t(B?'h2':'h3')}`;
 if(!L.length){if(!hbl().some(o=>hG(o.id)===g))h+=cardS(hd,`<p class="iw-t">${t('iFirst2')}</p>`);return}
 const before=dk(addD(new Date(yk+'T00:00:00'),-1)),chips=[],ct=[],yI=[],rI=[],lI=[];
 L.forEach(o=>{const s0=hState(o,before),v=e.hb?e.hb[o.id]:undefined;
  if(s0.st==='ct'){if(v==='x')lI.push(o.id);else ct.push(hName(o.id));return}
  const c=v==='g'?'g':v==='z'?'z':v==='y'?'y':v==='r'?'r':'n';chips.push([c,o.id]);
  if(c==='y')yI.push(o.id);else if(c==='r')rI.push(o.id)});
 const chip=(c,id)=>`<span class="ichip ${c}"><i aria-hidden="true"></i>${esc(hName(id))}</span>`,row=a=>a.length?`<div class="ichips">${a.join('')}</div>`:'';
 const yel=yI.length?[tfM('iBy',yI)]:[],red=rI.length?[tfM(B?'iBr':'iGno',rI)]:[],lap=lI.length?[tfM(B?'iLpB':'iLpG',lI)]:[];
 const allG=!yel.length&&!red.length&&!lap.length&&!chips.some(([c])=>c==='n');if(!allG)okAll=false;
 const ofC=k=>chips.filter(([c])=>c===k).map(([c,id])=>chip(c,id)),blk=x=>`<div class="iblk">${x}</div>`,P=m=>m.map(x=>`<p class="iw-t">${esc(x)}</p>`).join('');
 const G=(ct.length?`<p class="ict">✓ ${esc(tf(B?'iCtB':'iCtG',{l:lst(ct)}))}</p>`:'')+row([...ofC('g'),...ofC('z')])+(allG&&chips.some(([c])=>c==='g')?P([t(B?'iBall':'iGall')]):'');
 const parts=[G,yel.length?row(ofC('y'))+P(yel):'',red.length?row(ofC('r'))+P(red):'',lap.length?row(lI.map(id=>chip('r',id)))+P(lap):'',ofC('n').length?row(ofC('n')):''].filter(Boolean);
 h+=cardS(hd,parts.map(blk).join(''),allG?'ok':'fx')});
h+=card(`${svg('insights')}${t('hEv')}`,`<p class="iw-t">${t(okAll?'iOkAll':'iFixAll')}</p>`,okAll?'ok':'fx');
return h+go}

/* ---------- v6 Progress: tracking consistency · daily prayers · ② · ③ (status, day by day, week by week) · 13:11 · PDF ---------- */
/* a habit's value on a day, as one colour: g green (stayed away / kept) · y delayed · r no Pause / not kept / lapse ·
   n not tracked · '' before it started (or a day still to come) */
function hCell(o,k,end){if(k<=o.since||k>end)return'';const e=TD()[k];if(!e)return'n';const v=e.hb?e.hb[o.id]:undefined;
return v==='g'||v==='k'?'g':v==='z'?'z':v==='y'?'y':v==='r'||v==='x'?'r':'n'}
/* shares of green / yellow / red / not tracked over every habit-day in [a, b] (a habit counts from the day after it was chosen) */
function hShare(L,a,b,end){const c={g:0,z:0,y:0,r:0,n:0};let N=0;for(let k=a;k<=b;k=nextK(k))L.forEach(o=>{const v=hCell(o,k,end);if(!v)return;c[v]++;N++});
return N?{g:Math.round(c.g/N*100),z:Math.round(c.z/N*100),p:Math.round((c.g+c.z)/N*100),y:Math.round(c.y/N*100),r:Math.round(c.r/N*100),n:Math.round(c.n/N*100),N}:null}
function hStatusRow(o,end){const s=hState(o,end),B=hG(o.id)==='b',nm=esc(hName(o.id));
if(s.st==='new')return`<div class="hr h-nw"><span class="hi" aria-hidden="true">•</span><div><b>${nm}</b><small class="st">${t('tmrS')}</small></div></div>`;
if(s.st==='ct')return`<div class="hr h-ct"><span class="hi" aria-hidden="true">✓</span><div><b>${nm}</b><small class="st">${ctD(B,dDiff(s.ct,end))}</small>${s.unk?`<small class="unk">${esc(tf('unk',{n:s.unk}))}</small>`:''}</div></div>`;
const rc=s.st==='rc';
return`<div class="hr ${rc?'h-rc':'h-tr'}"><span class="hi hrg" style="--p:${Math.round(s.run/7*100)}" data-n="${s.run}" aria-hidden="true"></span><div><b>${nm}</b><small class="st">${rc?tf('rcDays',{n:dDiff(s.lap,end)}):tf('trDays',{n:s.run})}</small></div></div>`}
const ctD=(B,n)=>n<1?t(B?'ctTodB':'ctTodG'):tf(B?'ctDaysB':'ctDaysG',{n});
function hbCard(g){const end=endRef(),B=g==='b',L=hbl().filter(o=>hG(o.id)===g).sort(hSort);
let rows=L.map(o=>hStatusRow(o,end)).join(''),nx='';
const V=hView(g,null);if(V.next&&!V.nextOk){const r=V.rec[0],y=r?hName(r.id):V.block?hName(V.block.id):'';if(y)nx=`<div class="hr h-lk"><span class="hi hlk" aria-hidden="true">${LOCKI}</span><span><b>${esc(t('hb_'+V.next))}</b><small>${esc(tf(r?(B?'lkRB':'lkRG'):(B?'lkB':'lkG'),{x:'',y}).replace(/^:\s*/,'').replace(/^[a-z]/,c=>c.toUpperCase()))}</small></span></div>`}
if(!L.length)rows=`<p class="tnone">${t('firstH')}</p>`;
const lg=B?[['g','lgBg'],['y','lgBy'],['r','lgBr'],['z','lgBz'],['n','tcL2']]:[['g','lgGg'],['r','lgGr'],['n','tcL2']],LG=`<div class="hlg">${lg.map(([c,k])=>`<span><i class="${c}"></i>${t(k)}</span>`).join('')}</div>`;
const hv=(DB.settings.hv&&DB.settings.hv[g])||'d';
return`<div class="glass card pcard psg sg-${g} hbc hv-${hv}" data-g="${g}">${ch(B?'target':'spark',t(B?'h2':'h3'))}
<div class="hl">${rows}${nx}</div>
${L.length?`<div class="hsw" role="tablist"><button role="tab" data-a="hv" data-g="${g}" data-v="d" class="${hv==='d'?'on':''}">${t('ddT')}</button><button role="tab" data-a="hv" data-g="${g}" data-v="w" class="${hv==='w'?'on':''}">${t('wwT')}</button></div>
<div class="hvd"><p class="ddl"><span class="ddw" data-g="${g}"></span></p><div class="hgrid" data-g="${g}"></div><div class="wn"></div></div>
<div class="hvw"><div class="tot" data-g="${g}"></div></div>${LG}`:''}</div>`}
function vProgress(){S.wk=0;S.ww={b:0,g:0};const td=TD(),tot=Object.keys(td).length;
let h=`<div class="glass card pcard psg sg-t tcard">${ch('repeat',t('tcT'))}<div class="tcb"></div>
<div class="tlg"><span><i class="t"></i>${t('tcL1')}</span><span><i class="u"></i>${t('tcL2')}</span><span><i class="n"></i>${t('tcL3')}</span></div>
<div class="tst"><span>${tf('tcRun',{s:streak()})}</span><span>${tf('tcAll',{a:tot})}</span></div><div class="wn"></div></div>`;
const open=s2Open(),run=open?pRunN(endRef()):pRun(endRef());
h+=`<div class="glass card pcard psg sg-p">${ch('track',t('pDaily'))}<p class="psub">${t('pSub')}</p>
<div class="lgd"><span><i class="sw s1"></i>${t('lgPr')}</span><span><i class="sw s2"></i>${t('lgMa')}</span><span><i class="sw s3"></i>${t('lgMo')}</span>${P().gender==='female'?`<span><i class="sw rest"></i>${t('restShort')}</span>`:''}</div>
<div class="cx"><svg class="yax" width="24" height="${BH+40}">${[0,1,2,3,4,5].map(v=>`<text class="yl" x="18" y="${byv(v)}" dy=".35em">${v}</text>`).join('')}</svg><div class="sc" data-ch="bars"></div></div><div class="wn"></div>
<p class="prun">${tf('pRun',{n:open?run:`${Math.min(7,run)} / 7`})}</p></div>`;
if(!open)h+=`<div class="glass card pcard psg sg-b plock"><span class="plk" aria-hidden="true">${LOCKI}</span><b>${t('h2')}<br>${t('h3')}</b><p>${tf('pLockM',{n:7-s1Run()})}</p></div>`;
else h+=hbCard('b')+hbCard('g');
h+=`<div class="glass card pcard pv">${verseHTML(V1311)}</div>`;
if(tot)h+=`<button class="btn pri wide pdfb" data-a="pdf">${svg('doc')}<span>${t('pdfT')}</span></button>`;
$('#view').innerHTML=h;
$$('#view .cx,#view .hgrid').forEach(cx=>{let x0=null;cx.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
cx.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)<50)return;stepWk(dx>0?1:-1)},{passive:true})});
drawCharts()}
/* the parts of Progress that follow the week shown (S.wk) and the 7-week window (S.ww) */
function drawHb(){if(S.tab!=='progress')return;const end=endRef(),days=wkDays(),today=dk(),loc=pLoc();
$$('#view .hbc').forEach(cd=>{const g=cd.dataset.g,L=hbl().filter(o=>hG(o.id)===g).sort(hSort);if(!L.length)return;
 const grid=$('.hgrid',cd),start=nextK(L.map(o=>o.since).sort()[0]),ndays=Math.max(0,dDiff(start,end)+1);
 const ddw=$('.ddw',cd);if(ddw)ddw.textContent=(S.wk||0)?`${fD(days[0].k,{day:'numeric',month:'short'})} – ${fD(days[6].k,{day:'numeric',month:'short'})}`:`${ndays>=7?tf('ddN',{n:7}):tf('ddN',{n:Math.max(1,ndays)})}`;
 grid.innerHTML=`<span></span>${days.map(o=>`<span class="dx${o.k===today?' now':''}"><b>${o.d.getDate()}</b>${o.d.toLocaleDateString(loc,{weekday:DB.settings.lang==='ml'?'narrow':'short'})}</span>`).join('')}`+
  L.map(o=>`<span class="nm">${esc(hName(o.id))}</span>${days.map(d=>{const c=hCell(o,d.k,end);return`<i class="${c||'e'}">${c==='n'?'–':''}</i>`}).join('')}`).join('');
 /* week by week */
 const tb=$('.tot',cd),B=g==='b';if(!tb)return;
 const wkC=Math.floor(ndays/7),slots=Math.max(7,Math.ceil(ndays/7)),mxo=slots-7,pg=Math.max(0,Math.min((S.ww&&S.ww[g])||0,mxo)),last=slots-pg,first=last-7;
 const A=ndays>=7?hShare(L,start,dk(addD(new Date(start+'T00:00:00'),6)),end):null,Bn=ndays>=14?hShare(L,dk(addD(new Date(end+'T00:00:00'),-6)),end,end):null;
 const box=(v,lab,sub)=>`<div><small>${lab}</small><b class="${v?'':'gy'}">${v?v.p+'%':'–'}</b><small class="ts">${sub}</small></div>`;
 const msg=ndays<7?`<p class="tdf gy">${tf('tot1',{n:7-ndays})}</p>`:ndays<14?`<p class="tdf gy">${tf('tot2',{n:14-ndays})}</p>`:
  `<p class="tdf ${Bn.p>A.p?'up':Bn.p<A.p?'dn':''}">${Bn.p>A.p?tf('totUp',{n:Bn.p-A.p}):Bn.p<A.p?tf('totDn',{n:A.p-Bn.p}):t('totEq')}</p>`;
 let bars='';for(let i=first;i<last;i++){const a=dk(addD(new Date(start+'T00:00:00'),i*7)),b=dk(addD(new Date(a+'T00:00:00'),6)),done=i<wkC,v=done?hShare(L,a,b,end):null;
  const seg=v?`<span style="height:${v.g}%" class="g"></span>${B?`<span style="height:${v.y}%" class="y"></span>`:''}<span style="height:${B?v.r:v.r+v.y}%" class="r"></span>${B?`<span style="height:${v.z}%" class="z"></span>`:''}<span style="height:${v.n}%" class="n"></span>`:'<span style="height:100%" class="e"></span>';
  bars+=`<div class="vc"><div class="vbar">${seg}</div><small><b>${i+1}</b></small></div>`}
 const nav=`<div class="wrow hwr${mxo?'':' off'}"><button class="wb" data-a="ww" data-g="${g}" data-v="p"${pg>=mxo?' disabled':''} aria-label="${t('prevWk')}">‹</button><div class="wsl"><input type="range" class="wwR" data-g="${g}" min="0" max="${mxo||1}" step="1" value="${mxo?mxo-pg:1}" style="--p:${mxo?(mxo-pg)/mxo*100:100}%" aria-label="${tf('wkN',{n:first+1})} – ${last}"${mxo?'':' disabled'}><div class="wsl-l"><span>${tf('wkN',{n:first+1})}</span><span>${tf('wkN',{n:last})}</span></div></div><button class="wb" data-a="ww" data-g="${g}" data-v="n"${pg?'':' disabled'} aria-label="${t('nextWk')}">›</button></div>`;
 const lg=B?[['g','lgBg'],['y','lgBy'],['r','lgBr'],['z','lgBz'],['n','tcL2']]:[['g','lgGg'],['r','lgGr'],['n','tcL2']];
 tb.className='tot'+(Bn&&A&&Bn.p<A.p?' dn':'');
 tb.innerHTML=`<div class="tv">${box(A,t('totA'),t('totA2'))}<span class="ar" aria-hidden="true">→</span>${box(Bn,t('totB'),t('totB2'))}</div>${msg}
<div class="vb">${bars}</div><p class="vax">${tf('wkN',{n:''}).trim()}</p>${nav}`})}
/* ---------- v6 PDF: the same picture as Progress, for the chosen dates (one A4 page) ---------- */
function buildReport(a,b){const D=iRange(new Date(a+'T00:00:00'),new Date(b+'T00:00:00')),c=D.nd,G=rGraphs(D,a,b),td=TD(),open=s2Open();
const days=[];for(let k=a;k<=b;k=nextK(k))days.push(k);const N=31,pad=n=>'<span></span>'.repeat(Math.max(0,n));
let hb='';if(open)['b','g'].forEach(g=>{const L=hbl().filter(o=>hG(o.id)===g&&o.since<b).sort(hSort);if(!L.length)return;const B=g==='b';
 let m=`<div class="mg hmg"><span></span>${days.map((k,j)=>`<span class="mo">${j===0||k.endsWith('-01')?fD(k,{month:'short'}):''}</span>`).join('')}${pad(N-days.length+4)}`;
 L.forEach(o=>{m+=`<span class="pl">${esc(hName(o.id))}</span>${days.map(k=>{const v=hCell(o,k,b);return`<i class="g-${{g:'c',z:'z',y:'p',r:'x',n:'u'}[v]||'e'}"></i>`}).join('')}${pad(N-days.length+4)}`});
 m+=`<span></span>${days.map(k=>`<span class="dn">${+k.slice(8)}</span>`).join('')}${pad(N-days.length+4)}</div>`;
 const st=L.map(o=>{const s=hState(o,b);return`<span class="hsr">${esc(hName(o.id))}: ${s.st==='ct'?ctD(B,dDiff(s.ct,b)):s.st==='rc'?tf('rcDays',{n:dDiff(s.lap,b)}):s.st==='new'?t('tmrS'):tf('trDays',{n:s.run})}</span>`}).join(' · ');
 const sh=hShare(L,a,b,b),lg=B?[['c','pBg',sh&&sh.g],['p','pBy',sh&&sh.y],['x','pBr',sh&&sh.r],['z','pBz',sh&&sh.z],['u','pN',sh&&sh.n]]:[['c','pGg',sh&&sh.g],['x','pGr',sh&&(sh.r+sh.y)],['u','pN',sh&&sh.n]];
 hb+=`<section class="map"><h3>${t(B?'h2':'h3')}</h3><p class="rsub">${st}</p>${m}<span class="lgd">${lg.map(([k,l,n])=>`<span><i class="g-${k}"></i>${t(l)} <b>${n||0}%</b></span>`).join('')}</span></section>`});
return`<header class="rh"><img src="icon-192.png" alt=""><div><h1>Self Regulation Mastery</h1><p>${t('rpTitle')}</p></div></header>
<dl class="meta"><dt>${t('rpName')}</dt><dd>${esc(P().name)}</dd><dt>${t('rpPeriod')}</dt><dd>${fmtD(a)} – ${fmtD(b)}</dd><dt>${t('rpMade')}</dt><dd>${fmtD(dk())}</dd></dl>
<p class="head">${tf('trkOf',{a:D.days,b:c})}</p>
${!c?`<p class="rl"><span>${t('pdfNone')}</span></p>`:`<h2>${t('pDaily')}</h2>${G.map}<p class="rsub">${tf('pRun',{n:open?pRunN(b):`${Math.min(7,pRun(b))} / 7`})}</p>${open?hb:`<p class="rsub">${LOCKI} ${t('iLock')}</p>`}`}
`}
/* v6 How to use: 6 steps */
function guide(i){const GI=['user','clock','track','lock','insights','cal'],GN6=GI.length;gI=Math.max(0,Math.min(GN6-1,i));const s=$('#sheet');
 if(s.dataset.k!=='guide'||!s.classList.contains('on')||!$('.gstack',s)){openSheet(`<div class="gtop"><h3>${t('guide')}</h3><span class="gcount" aria-live="polite"></span></div>
<div class="gstack">${GI.map((ic,j)=>`<div class="gcard" data-g="${j}"><span class="gic">${svg(ic)}</span><h4>${t('g'+(j+1)+'h')}</h4><p>${t('g'+(j+1)+'p')}</p></div>`).join('')}</div>
<div class="gdots" aria-hidden="true">${GI.map(()=>'<i></i>').join('')}</div>
<div class="gnav"><button class="btn ghost" data-a="gGo" data-v="-1">${t('gBack')}</button><button class="btn pri" data-a="gGo" data-v="1"></button></div>`);s.dataset.k='guide';
  const st=$('.gstack',s);let x0=null;st.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)guide(gI+(dx<0?1:-1))})}
 $$('.gcard',s).forEach((c,j)=>{c.classList.toggle('on',j===gI);c.setAttribute('aria-hidden',j!==gI)});
 $$('.gdots i',s).forEach((d,j)=>d.classList.toggle('on',j===gI));
 $('.gcount',s).textContent=`${gI+1} / ${GN6}`;$('.gcount',s).setAttribute('aria-label',tf('gStep',{n:gI+1,t:GN6}));
 const bk=$('[data-v="-1"]',s),nx=$('[data-v="1"]',s);bk.disabled=gI===0;nx.textContent=gI===GN6-1?t('gDone'):t('gNext');nx.dataset.last=gI===GN6-1?'1':''}
/* ---------- v6 events ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,g=b.dataset.g;
switch(a){
case'mg':mGuide();break;
case'gopen':openGuide(b.dataset.v);break;
case'tg':{const c=$(`.clp[data-c="${b.dataset.c}"]`,b.parentElement)||$(`.clp[data-c="${b.dataset.c}"]`);if(!c)break;const op=c.classList.contains('shut');c.classList.toggle('shut',!op);b.setAttribute('aria-expanded',op);b.classList.toggle('open',op);
 if(b.dataset.c.startsWith('g-')){const st=b.closest('.stp');if(st){st.classList.toggle('rd',op);(op?b:st).scrollIntoView({block:'start',behavior:'smooth'})}}break}
case'gdone':{const gb=$(`.gl[data-c="${b.dataset.c}"]`);if(gb&&gb.classList.contains('open'))gb.click();break}
case'hbA':{if(saved()||!['g','y','r','z'].includes(v))break;const D=draft();D.hb[b.dataset.id]=v;S.hx=null;store();hRedraw(1);break}
case'hx':{S.hx=b.dataset.k;hRedraw();break}
case'pj':{goStep(b.dataset.p,0);break}
case'hbC':{if(saved()||!['k','x'].includes(v))break;const D=draft();D.ck[g]=v;if(v==='k'){D.lx[g]=[];S.hx=null}else S.hx='ct-'+g;store();hRedraw(v==='k'?1:0);break}
case'hbL':{if(saved())break;const D=draft(),id=b.dataset.id,L0=D.lx[g]||(D.lx[g]=[]);D.lx[g]=L0.includes(id)?L0.filter(x=>x!==id):[...L0,id];store();hRedraw();break}
case'pkO':S.pko=S.pko||{};S.pko[g]=true;hRedraw();break;
case'pkS':S.pk=S.pk||{};S.pk[g]=v;hRedraw();break;
case'pkGo':pkGo(g);break;
case'pkNo':{S.pk=S.pk||{};S.pk[g]=null;S.pko=S.pko||{};S.pko[g]=false;S.pkd=S.pkd||{};S.pkd[g]=false;hRedraw();break}
case'pkAny':confirmSheet(tf('stT',{x:hName(S.pkId)}),t('stM'),t('stY'),'pkYes');break;
case'pkYes':{const D=draft(),id=S.pkId;closeSheet();if(saved()||!id||D.sel.includes(id))break;D.sel.push(id);const gg=hG(id);S.pk=S.pk||{};S.pk[gg]=null;S.pko=S.pko||{};S.pko[gg]=false;store();hRedraw();break}
case'qGo':closeSheet();setTimeout(qNext,380);break;
case'c7Y':c7Yes();break;
case'p7Y':{const p=P();p.pev=p.pev||{};p.pev[dk()]='ct';store();openSheet(`<div class="c7s"><div class="c7i" aria-hidden="true">✓</div><h3>${esc(t('ctdTP'))}</h3><p class="msg">${t('ctdM')}</p>${sheetBtns([['qGo',t('cont')]])}</div>`);break}
case'p1A':{if(saved()||!['y','n','r'].includes(v)||(v==='r'&&P().gender!=='female'))break;const D=draft(),was=p1Done(D);if(D.p1===v)break;D.p1=v;D.p1r=[];D.p1b=null;p1Apply(D);store();p1After(was);break}
case'p1R':{if(saved()||P().gender!=='female')break;const D=draft();if(D.p1!=='r')break;const was=p1Done(D);
 if(v==='all')D.p1r=D.p1r.length===5?[]:PR.slice();else if(PR.includes(v))D.p1r=D.p1r.includes(v)?D.p1r.filter(k=>k!==v):PR.filter(k=>k===v||D.p1r.includes(k));else break;
 if(!D.p1r.length||D.p1r.length===5)D.p1b=null;p1Apply(D);store();p1After(was);break}
case'p1B':{if(saved()||!['y','n'].includes(v))break;const D=draft();if(D.p1!=='r'||!D.p1r.length||D.p1r.length===5)break;const was=p1Done(D);D.p1b=v;p1Apply(D);store();p1After(was);break}
case'cfY':doSave();break;
case'ww':{S.ww=S.ww||{};S.ww[g]=Math.max(0,((S.ww[g])||0)+(v==='p'?1:-1));drawHb();break}
case'hv':{DB.settings.hv=DB.settings.hv||{};DB.settings.hv[g]=v;store();const cd=b.closest('.hbc');cd.classList.remove('hv-d','hv-w');cd.classList.add('hv-'+v);$$('.hsw button',cd).forEach(x=>x.classList.toggle('on',x.dataset.v===v));break}}});

/* ---------- Events ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
switch(a){
case'lang':DB.settings.lang=v;store();redraw();break;
case'cp':{const f=$('#cpForm');f.classList.toggle('open');if(f.classList.contains('open'))setTimeout(()=>$('#pname').focus(),350);break}
case'create':createProfile();break;
case'cpCancel':{$('#cpForm').classList.remove('open');$('#pname').value='';$('#pgender').value='';$('#cpErr').textContent='';$('#welcome [data-a=cp]').focus();break}
case'login':login(b.dataset.id);break;
case'tab':go(v);break;
case'iaR':introReplay(b);break;

case'ans':{if(saved())break;const D=draft(),k=b.dataset.p,x=D.p[k],f=b.dataset.f;if(!x)break;const was=stepDone(S.st,D);
 if(f==='prayed'){if(v==='r'){if(P().gender!=='female')break;x.prayed=false;x.rest=true;x.motive=null;x.manner=null;delete x.jx}
  else{delete x.rest;x.prayed=v==='1';if(!x.prayed){x.motive=null;x.manner=null;delete x.jx}}}
 else{if(x.prayed!==true)break;if(f==='motive'){if(!MOT.includes(v))break;x.motive=v}else{x.manner=v==='1';if(!x.manner)delete x.jx}}
 store();afterAns(was,b);break}
case'jx':{if(saved())break;const x=draft().p[b.dataset.p];if(!x||x.prayed!==true||x.manner!==true||P().gender!=='male')break;if(x.jx)delete x.jx;else x.jx=true;store();afterAns(true);break}
case'lq':{if(saved()||b.dataset.f!=='impact'||!IMP.includes(v)||anyNo(draft()))break;const D=draft(),was=stepDone(S.st,D);D[b.dataset.f]=v;store();afterAns(was,b);break}
case'chgE':{if(saved())break;const D=draft(),id=b.dataset.id;if(!chgDue().includes(id))break;D.chg[id]=v==='1';store();patchStep(D);break}
case'chgS':{if(saved())break;const D=draft(),id=b.dataset.id,O=chgOpen(D);if(!CH.includes(id)||D.sel.includes(id)||id!==O.next||O.wait)break;   // v5.4.0: once chosen it stays; only the open one can be chosen
 S.chgOn=id;confirmSheet(tf('chgOnT',{x:chN(id)}),t('chgOnM'),t('chgOnB'),'chgOnY');break}
case'chgOnY':{const D=draft(),id=S.chgOn,O=chgOpen(D);closeSheet();if(saved()||id!==O.next||O.wait)break;D.sel=CH.filter(x=>x===id||D.sel.includes(x));store();const y=$('#view').scrollTop;vTrack();$('#view').scrollTop=y;break}
case'chgOffY':{const D=draft(),id=S.chgOff;D.sel=D.sel.filter(x=>x!==id);store();closeSheet();const y=$('#view').scrollTop;vTrack();$('#view').scrollTop=y;break}
case'dec':{if(saved()||!['prayer','wrong','good'].includes(v))break;const D=draft();if(v==='prayer'&&anyNo(D))break;D.dec=D.dec.includes(v)?D.dec.filter(x=>x!==v):[...D.dec,v];store();afterAns(true);break}
case'stGo':{if(saved())break;const D=draft(),L0=STEPS(D);if(!L0.includes(v))break;const dir=L0.indexOf(v)>=L0.indexOf(S.st)?1:-1;goStep(v,dir);break}
case'stNext':{if($('#view .stp.glock')||(S.st==='start'&&gML()&&!gdn('main')))break;const D=draft(),L0=STEPS(D),i=L0.indexOf(S.st);goStep(L0[Math.min(L0.length-1,i+1)],1);break}
case'stPrev':{const D=draft(),L0=STEPS(D),i=L0.indexOf(S.st);goStep(L0[Math.max(0,i-1)],-1);break}
case'win':openWin();break;
case'save':openSheet(`<h3>${t('saveT')}</h3>${daySum(draft())}<p class="msg">${t('saveM')}</p><div class="btns"><button class="btn pri" data-a="saveYes">${t('save')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);break;
case'saveYes':{const D=draft();if(cfNeed(D)){openSheet(`<h3>${t('saveT')}</h3><p class="msg">${t('cfM')}</p>${sheetBtns([['cfY',t('cfY')],['close',t('cfN'),'ghost']])}`);break}doSave();break}
case'close':closeSheet();break;
case'guide':guide(0);break;
case'gGo':if(v==='1'&&b.dataset.last)closeSheet();else guide(gI+(+v));break;
case'wk':stepWk(+v);break;
case'sw':showWelcome();break;
case'editN':editSheet();break;
case'editSave':{const n=$('#nn').value.trim().replace(/\s+/g,' '),e=$('#nerr');e.textContent=!n?t('eName'):dupe(n,S.pid)?t('eDup'):'';if(e.textContent)break;P().name=n;store();closeSheet();go('profile',false);break}
case'dDel':confirmSheet(t('dDel'),t('clrQ'),t('clrB'),'clrYes',true);break;
case'clrYes':DB.trackingData[S.pid]={};delete DB.drafts[S.pid];store();closeSheet();go('profile',false);break;
case'del':confirmSheet(t('del'),t('delQ'),t('delB'),'delYes',true);break;
case'delYes':{const id=S.pid;delete DB.profiles[id];delete DB.trackingData[id];delete DB.drafts[id];store();showWelcome();break}
case'theme':DB.settings.theme=v;store();applyTheme();break;
case'pdf':pdfSheet();break;
case'lbE':{const id=v,cur=(P().hlb||{})[id]||'';S.lbId=id;S.noLb=true;const base=hName(id);S.noLb=false;openSheet(`<h3>${t('lbT')}</h3><p class="msg">${esc(base)}</p><label class="lbl" for="lbIn">${t('lbL')}</label><input class="lbi" id="lbIn" maxlength="25" autocomplete="off" value="${esc(cur)}" placeholder="${esc(t('lbPh'))}"><div class="btns"><button class="btn pri" data-a="lbS">${t('lbSave')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);break}
case'lbS':{const el=$('#lbIn'),id=S.lbId;if(!el||!id)break;const lb=el.value.trim().slice(0,25),p=P();p.hlb=p.hlb||{};if(lb)p.hlb[id]=lb;else delete p.hlb[id];store();closeSheet();if(S.tab==='track')vTrack();else if(S.tab==='progress')vProgress();break}   /* from Progress: this profile's report */
case'pdfGo':pdfGo();break;
case'pdfMode':pdfMode(v);break;
case'exp':doExport();break;
case'impPick':{const f=$('#impF');f.value='';f.click();break}
case'impP':impAsk(b.dataset.id);break;
case'impGo':{if(!pendImp||!pendImp.pick)break;const r=mergeInto(pendImp);pendImp=null;closeSheet();go(S.tab,false);toast(tf('impDone',{d:r.nd,u:r.up}));break}}});
document.addEventListener('input',e=>{if(!e.target.classList||!e.target.classList.contains('wkR'))return;$('#view').classList.add('drag');const w=maxWk()-(+e.target.value);if(w!==(S.wk||0)){S.wk=w;S.sel=null;drawCharts()}else updNav()});
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('wkR'))$('#view').classList.remove('drag')});
document.addEventListener('input',e=>{const r=e.target;if(!r.classList||!r.classList.contains('wwR'))return;r.style.setProperty('--p',(+r.value)/(+r.max)*100+'%')});
document.addEventListener('change',e=>{const r=e.target;if(!r.classList||!r.classList.contains('wwR'))return;const g=r.dataset.g;S.ww=S.ww||{};S.ww[g]=(+r.max)-(+r.value);drawHb()});
$('#scrim').addEventListener('click',()=>closeSheet());
$('#impF').addEventListener('change',e=>importFile(e.target.files&&e.target.files[0]));
document.addEventListener('change',e=>{const id=e.target.id;if(id==='pdfA'||id==='pdfB')$('#pdfE').textContent=''});
/* presentation: app bar gains a hairline once content scrolls under it */

document.addEventListener('keydown',e=>{if(e.target.matches&&e.target.matches('[data-a=pex]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();return}if(!sheetOpen)return;if(e.key==='Escape')return closeSheet();
if(e.key==='Tab'){const f=$$('input,button',$('#sheet')).filter(x=>!x.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
window.addEventListener('popstate',e=>{if(sheetOpen){closeSheet(true);return}if(S.pid)go((e.state&&e.state.tab)||'track',false)});
/* Re-evaluate the 8:30 PM – midnight window while the app stays open */
let was=isOpen(),wasD=dk();
const tick=()=>{if(!S.pid||S.tab!=='track')return;const o=isOpen(),d=dk();if(o!==was||d!==wasD){was=o;wasD=d;S.st=null;closeSheet(true);vTrack()}else if(!o&&!sheetOpen){const c=$('#lockcd');if(c)c.innerHTML=lockCd();else vTrack()}};   // before 8:30 PM the countdown moves on
setInterval(tick,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
/* If the data changes in another tab (another app tab, or seed.html), reload so this tab never overwrites it with an old copy */
window.addEventListener('storage',e=>{if(e.key===K||e.key===null)location.reload()});
/* ---------- Boot ---------- */
history.replaceState({tab:'track'},'');
applyTheme();lang();plist();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
setTimeout(()=>{$('#splash').classList.add('out');if(!S.pid)$('#welcome').hidden=false;setTimeout(()=>$('#splash').remove(),700)},1800);

/* ===== v6.0.16 design layer: each part of the app has its own colour family (COLOR.html only) and a moving band ===== */
const secOf=st=>PR.includes(st)||st==='p1'?'prayer':st==='bad'?'bad':st==='good'?'good':'guide';
function setSec(k){document.body.dataset.sec=k}
const SKY_T=[0,.5,.68,.86,1],skyPt=t=>[20+300*t,116*(1-t)*(1-t)+2*t*(1-t)*(-64)+116*t*t];
/* the day as one sky: Subh on the left, Isha on the right; each prayer's dot carries its answer colour; i = the prayer being asked (-1: none) */
function skyArc(D,i){const mk=PR.map((q,j)=>{const[x,y]=skyPt(SKY_T[j]);return`<circle class="sbm ${segOf(D.p[q])}${j===i?' cur':''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${j===i?7:5.5}"/>`}).join('');
 const sun=i>=0?(([x,y])=>`<circle class="sbsun${i>=4?' moon':''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12"/>`)(skyPt(SKY_T[i])):'';
 const lb=PR.map((q,j)=>{const[x,y]=skyPt(SKY_T[j]);return`<text x="${x.toFixed(1)}" y="${(y+(j===1?24:20)).toFixed(1)}" text-anchor="${j===0?'start':j===4?'end':'middle'}" class="sbl${j>=3?' dk':''}">${PN(q)}</text>`}).join('');
 return`<svg viewBox="0 0 340 146" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="sbg${i}" x1="0" x2="1"><stop offset="0" stop-color="#fef3c7"/><stop offset=".35" stop-color="#dbeafe"/><stop offset=".7" stop-color="#93c5fd"/><stop offset=".88" stop-color="#1e3a8a"/><stop offset="1" stop-color="#172554"/></linearGradient></defs><rect width="340" height="146" rx="18" fill="url(#sbg${i})"/><path d="M20 116 Q170 -64 320 116" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="2" stroke-dasharray="4 5"/>${mk}${sun}${i<0?lb:''}</svg>`}
function secBand(st,D){const k=secOf(st);if(st==='start')return`<div class="secband sb-day"><p class="sbt">${t('sbDay')}</p>${skyArc(D,-1)}</div>`;if(k==='guide')return'';
 if(k==='prayer'){const i=PR.indexOf(st),x=D.p[st],done=x&&x.prayed===true&&x.motive&&x.manner!==null;
  /* E14 (v6.0.17): no echo pill under the sky — the result already shows as the coloured dot on the arc; the pill pushed the page down and back up on auto-advance */
  return`<div class="secband sb-prayer" aria-hidden="true">${skyArc(D,i)}</div>`}
 if(k==='bad')return`<div class="secband sb-bad" aria-hidden="true"><svg viewBox="0 0 340 90"><circle class="pr1" cx="170" cy="45" r="22"/><circle class="pr2" cx="170" cy="45" r="22"/><rect x="160" y="32" width="7" height="26" rx="2"/><rect x="173" y="32" width="7" height="26" rx="2"/></svg></div>`;
 return`<div class="secband sb-good" aria-hidden="true"><svg viewBox="0 0 340 90"><path class="stem" d="M170 86 V36"/><ellipse class="lf l1" cx="154" cy="52" rx="16" ry="7" transform="rotate(-30 154 52)"/><ellipse class="lf l2" cx="186" cy="42" rx="16" ry="7" transform="rotate(30 186 42)"/></svg></div>`}
{const _vT=vTrack;vTrack=function(){_vT.apply(this,arguments);setSec(S.st?secOf(S.st):'guide')};
 const _vP=vProgress;vProgress=function(){_vP.apply(this,arguments);setSec('progress')};
 const _vF=vProfile;vProfile=function(){_vF.apply(this,arguments);setSec('profile')}}

{const _aa=afterAns;afterAns=function(){const r=_aa.apply(this,arguments);try{if(PR.includes(S.st)){const D=draft(),old=$('#view .secband');if(old){const w=document.createElement('div');w.innerHTML=secBand(S.st,D);const nb=w.querySelector('.secband'),ne=w.querySelector('.echo'),oe=$('#view .echo');if(nb){nb.style.animation='none';old.replaceWith(nb)}if(oe)oe.remove();if(ne)$('#view .secband').after(ne)}}}catch(e){}return r}}

/* numbers count up once when a page or the Insight sheet opens */
function countUp(root){if(!root||matchMedia('(prefers-reduced-motion: reduce)').matches)return;root.querySelectorAll('b').forEach(b=>{const m=b.textContent.trim();if(!/^\d{1,3}$/.test(m)||+m<2)return;const n=+m;let v=0;b.textContent='0';const st=performance.now(),d=Math.min(900,240+n*60);(function f(now){const p=Math.min(1,(now-st)/d);b.textContent=String(Math.round(n*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})(st)})}
{const _vP2=vProgress;vProgress=function(){_vP2.apply(this,arguments);countUp($('#view'))}}
