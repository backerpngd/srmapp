# Self Regulation Mastery (PWA)
Deploy: push this folder's contents to a GitHub repo -> Settings > Pages > Deploy from branch (root).
Open `https://<user>.github.io/<repo>/` on the phone, then Install / Add to Home Screen.
Update: change `VERSION` in sw.js on every release.
Time window: `ENFORCE_TIME_WINDOW` at the top of js/app.js — `true` = Track opens only 9:00 PM – 11:59 PM (release); `false` = always open (testing build).
Icons: `icon-192.png` / `icon-512.png` (rounded corners, used by the manifest, favicon, splash and login logo) and `apple-touch-icon.png` (square, 180 px — iPhone/iPad add their own rounded mask and would paint transparent corners black).
Quran verses: `HV` (59:18, no longer shown since v5.3.0) and `VERSE` (Wrongdoing step, 29:45) near the top of js/app.js; `V4103` (Yesterday window, missed prayer) and `V1311` (Progress positive-change card) with the v5.1.0 texts.

## What's new in v6.0.17
- English: the whole guide (guide-en.html, same 30 pages as Malayalam) and the app strings rewritten in polished international English; EN mode uses the same paged guide and "read first" gate.
- E29 one-click prayer: after 7 complete days the app asks "Is your prayer steady?". Yes -> one question a night for all five prayers (Yes / No / Exempt for women: all, or chosen prayers + one question for the rest). No -> the five detailed screens open blank; a shortfall moves prayer to recovering (0 / 7, detailed), current habits continue, new list habits wait until 7 complete days and a new "Yes". Untracked day while steady is not a lapse. Same five records are saved, so Progress, PDF and Insight are unchanged. Guide ① has a new page "After 7 days".
- E26 guide loop: the fourth node has the same border style as the others. E27 Progress ② / ③: day / week toggle in the stage gradient. E28 lock screen: turning Earth, the two messages (Autopilot / Intentional Living) and the countdown, all on one screen.
- Seed: profiles T (prayer steady, one click) and S (prayer recovering, list habits locked).

## What's new in v6.0.14
- Guide (Tracking method, and the same sections opened inside a step): main headings stand out — soft accent band, strong left edge, 18 px bold. Sub-headings unchanged.

## What's new in v6.0.13
- Autopilot sentence: "സാമൂഹിക സമ്മർദ്ദം കാരണം ചെയ്യുന്ന പ്രവൃത്തികളും".

## What's new in v6.0.12
- Guide (Tracking method) → Autopilot: "സാമൂഹിക സമ്മർദ്ദം കാരണം ചെയ്യുന്ന പ്രവൃത്തികളും" / "actions done under social pressure" (matches the prayer motive "social pressure").

## What's new in v6.0.11
- Stage ② colour order everywhere: stayed fully away → delayed → no Pause → no urge → not tracked (Progress legends, week bars bottom-up, PDF legend). PDF label in noun form: "പ്രേരണ ഉണ്ടാകാത്തത്".

## What's new in v6.0.10
- Tracking consistency now shares the one week position with Daily prayers and the day-by-day habit grids: moving any bar moves all.

## What's new in v6.0.9
- Tracking consistency nav: the same slider style as the other cards (dim when there is nowhere to move); the card keeps its original look — earlier weeks only change the sentence to "Tracked n of these 7 days" (no date prefix, no jump).

## What's new in v6.0.8
- Progress → Tracking consistency: week navigation (‹ slider ›) like the other cards; any earlier week shows its dates and "28 Nov – 4 Dec: tracked n of 7 days". The streak and total stay as they are.

## What's new in v6.0.7
- Tracking window: 8:30 PM – 11:59 PM (all texts, countdown, Insight).
- Stage ②: fourth answer "No urge today" (counts like green in the 7-day run; light green in Progress/PDF; included in %). Caption with the rule for several urges (all held 🟢 · some 🟡 · none 🔴). Guide updated.
- Yellow Insight message is general ("held back in part").
- Stages ② ③: one card at a time — answered cards fold to one line (name · answer · ✎); the next opens after the one before.
- Prayer strip (5 dots, colour by answer; click to open a prayer). Save sheet shows the day in one look before locking.
- After stage 1, rest (exempt) days neither count nor break "days in a row with complete prayer" (Progress, PDF). Stage 1 stays strict.
- Texts: "ഇവിടെ ക്ലിക്ക് ചെയ്യുക"; "Understood, continue tracking"; "ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം / a purposeful life"; "ലിസ്റ്റിലെ അടുത്ത ശീലം" (lapse texts, guide ② ③); Think step in ②: "നഷ്ടപ്പെടുന്ന നന്മകളും".
- Fix: backup import now keeps habit data (day answers, chosen habits, confirmations, labels).
- Fix: 7-day sheet now shows the next habit that can start ("Next, you can start …").

## What's new in v6.0.6
- "Tracking method" button: solid blue (primary style) in light and dark.
- Stage ②/③ in Track: the next locked habit shows as one row in the same style as Progress (🔒 name + condition); the dim list of later habits is removed.

## What's new in v6.0.5
- 7-day confirmation redesigned: ✓ icon, 7-bar strip, question box, real Yes (green) / No (amber) buttons with a caption under each, footer note.
- After "Yes": shows whether the next habit can start (with its name) or is blocked by a habit in recovery.
- "Saved" toast hidden while the 7-day sheet is open.
- seed.html: 6 profiles — X, Y, Z (as before), W (7-day question today, both groups), V (7-day + recovery block + Other habits with labels + exempt days), U (stages just opened, no habits yet).

## What's new in v6.0.4
- "Other" habits are named "Other bad habit n" / "Other good habit n" (ML: "മറ്റൊരു തെറ്റായ / നല്ല ശീലം n"), with a general list description and a separate card description once added; the picker has a Cancel button.
- Controlled check: [Kept] [Lapsed] and "Which ones lapsed?". EN uses "click" instead of "tap".
- Guide: 75:13 right after the first paragraph of ③ (lead-in line removed); "Understood" closes the guide; the usage guide ends with "Understood" again (fixed a key clash).
- Insight button "Start today's tracking"; a clearer "Tracking method" button.

## What's new in v6.0.3
- Insight ② ③: green first (under control + green chips), then each yellow / red chip row right above its own message.
- Progress: thick accent border on top of each card; habit rows with clear borders; the locked next habit shown as a matching row with a lock circle; stronger prayer-run line and guide links; clearer box borders throughout.
- "Spending time" description updated (no news / debates; sleep, rest, entertainment, aimless outings and trips, idle company).

## What's new in v6.0.2
- Insight texts: clearer, conversational, no repeated words ("…എന്നതിൽ" for names with "ശീലം", prayer name first in the motive line, shorter red / not-kept messages).
- Progress: one blue for all cards with a thick bottom border; stronger day / week switch; week-by-week slider like the day slider, never paging past week 1; clearer verse card; primary PDF button.
- Track: the step ring is centred on every screen, the start screen included. Profile: row chevrons centred.

## What's new in v6.0.1
- "Other" habits can carry an optional private label (✎ to change); labels go into the PDF only if ticked.
- Insight and lapse sheets: habits with the same result share one message.
- "Tracking method" box at the bottom of Track and the lock screen; step ring centred with the count inside.
- Step guide opens in reading mode ("Got it, continue tracking"); two arrow flows removed; 75:13 in the good-habits guide; no verses in the PDF.
- "Under control for n days" wording; Progress cards with header bands; ② ③ cards with a By day / By week switch, one legend, one navigation row; PDF legends as nouns.

## What's new in v6.0.0
- Track in three stages: ① Prayer → after 7 days in a row of complete prayer, ② Staying away from wrongdoing and ③ Building good habits open together.
- Habits one at a time from a fixed list (plus "Other"): training (7 green days) → "under control" / "established" → a lapse moves it to recovery.
- Exempt is now per prayer (Yes / No / Exempt); the old exempt-period questions are gone. Habits are tracked on exempt days too.
- New "How tracking works" guide, Insight messages per habit, Progress habit cards (status, day grid, week-by-week bars), and the PDF in the same form.
- seed.html makes three v6 test profiles (X: habits in every state, Y: 11 weeks of history, Z: stage ① only).

## What's new in v5.4.0

- **One positive change at a time.** At first only “1. Mobile” is shown. The next change opens 7 days after the last one was chosen; changes not yet open are hidden. A countdown line says when the next one opens (“in {d} days” / “tomorrow”). A guide card with Quran 13:11 appears the first time and whenever an open change is waiting. When all 10 are chosen, an Alhamdulillah line is shown.
- **Choosing is permanent.** Tapping an open change asks for confirmation (“Once chosen, it stays… cannot be removed later”). There is no unselect.
- **Wording.** “പടി / steps” became “മാറ്റം / changes”; the new badge says “പുതിയത് / New”. Insight assessments say “പരമാവധി” (as far as possible) and use “സാധ്യമാകുന്നത്ര” in the closing line; change names are numbered (“4. ഭക്ഷണം”).
- **Simpler Progress card.** Each chosen change shows its numbered name coloured by its last-7-days state (green kept every day · yellow some missed · red never kept · grey not checked yet) and its daily boxes for the week shown (swipe / ‹ ›). One summary below: steady ones, each slipping one with its count, ones not started; then 13:11 if any slip. An untracked day counts as not kept. Counts, legend and per-row messages were removed.
- **Seed.** X, Y and Z each show green, yellow and red: X has 5. Exercise open and waiting; Y's next change opens in 3 days; Z's in 6 days (4. Food chosen yesterday, grey). A new profile shows the first-time state.

## What's new in v5.3.8
- Progress, 10 changes card: the count reads "കഴിഞ്ഞ 7-ൽ 5" / "5 of last 7", so it is clear that it is the last 7 days (it stays the same while older weeks are viewed).

## What's new in v5.3.7
- Wording: "സ്രഷ്ടാവിന്റെ നിർദ്ദേശങ്ങൾ പരമാവധി പാലിച്ചുള്ള ജീവിതമാണ് ലക്ഷ്യാധിഷ്ഠിതമായ ജീവിതം" / "…as far as possible…" (Insight assessment and PDF).
- 10 changes: 6. Finance, 7. Study (swapped). Study: "ജീവിത മാർഗദർശനമായ ഖുർആൻ പഠനവും ബൗദ്ധിക വികാസത്തിനാവശ്യമായ മറ്റ് വായനകളും."
- Progress, "10 changes" card: each step's daily boxes follow the week shown (swipe or ‹ ›, as in the other charts) with dates below; "7-ൽ x" always counts the last 7 days; 7 of 7 → "അൽഹംദുലില്ലാഹ്, 7 ദിവസം തുടർച്ചയായി. ഇതേപോലെ തുടരുക."; 13:11 only when any chosen step was not kept in the last 7 days.

## What's new in v5.3.6
- "ഗുണകരമായ മാറ്റം" → "ഗുണകരമായ 10 മാറ്റങ്ങൾ" / "10 Positive Changes" (Track step, Progress card, PDF).
- Mobile is now step 1 and Sleep step 2 — the habit that most keeps people on autopilot today, and the animation's own example. The other steps keep their places.
- The steps are numbered (1–10) everywhere they are named: the list, the daily check, the chips and the Progress card.
- Seed: X and Y start with Mobile; Z's Insight suggests “Mobile” first.

## What's new in v5.3.5
- Before 9 PM the Track tab is a fixed frame of two parts: the intro animation, playing in a loop (a 3½ s rest on the prayer card between rounds), and below it the countdown ring showing only h:mm, with "Track opens at 8:30 PM · in 2 h 15 min". The free space is spread evenly between header and nav on every phone size. The chosen positive-change chips are no longer shown here. The countdown updates without restarting the animation.
- After 9 PM the start screen still plays the animation once; tap to replay.
- TEST builds only: open `index.html?lock` to see the before-8:30 PM screen at any time.

## What's new in v5.3.4
- Intro animation: "Thinking…" under the Pause is now bold and in the heading colour, so it stands out.

## What's new in v5.3.3
- Intro animation re-laid: each picture now has its label box above it and a short caption below — Autopilot: [Stimulus] phone "Notification" ➜ [Response] phone "Scrolling"; Intentional: [Stimulus] "Notification" ➜ [Pause] (breathing) "Thinking…" ➜ [Response] phone with ✕ "No scrolling". The top formula rows, lightbulb, book and the two branches are gone. About 14½ s.
- Motive option "ശീലം" → "കേവല ശീലം" / "Habit" → "Mere habit".

## What's new in v5.3.2
- Intro animation slower (about 16½ s) so each step can be taken in; the feed scrolls longer, the Pause breathes longer.
- Save is now on the positive-change screen: [Save today] replaces [Next]; the separate save screen is gone (7 steps after Start).
- Assessment tail: "പോരായ്മ തിരുത്താൻ ശ്രമിക്കുക." / "Try to correct the shortfall."

## What's new in v5.3.1
- Intro animation: the formulas are now boxes — [Stimulus] ➜ [Response] and [Stimulus] ➜ [Pause] ➜ [Response] — that light up one by one with the pictures. Autopilot: the feed scrolls without stopping, with a thumb flicking. Intentional: a bigger breath at the Pause with two ripples, a lightbulb that lights up and "Thinking…" below it, then the two ways. Prayer card: bold "നമസ്കാരം / Prayer" and "Five key daily Pauses that secure Intentional Living instead of Autopilot Living". About 13 s.
- English polished (53 texts; "Congratulations!" and "Rest" used everywhere). The motive in English is now "The Creator's acceptance" (Malayalam unchanged: സ്രഷ്ടാവിന്റെ അംഗീകാരം).

## What's new in v5.3.0 — Daily Life Tracker
- **Autopilot Living → Intentional Living.** The Track start screen opens with a short animation (about 12 s): Stimulus → Response (a notification, then endless scrolling), Stimulus → Pause → Response (the pause, scrolling crossed out, a book), then prayer as the day's 5 Pauses. It plays every time Track opens after 8:30 PM until the day is saved; it waits while the Insight window is open; tap to replay; reduced motion shows the three scenes still. The 59:18 card is gone.
- **Prayer questions in a new order:** prayed? → on time and in the right way → motive last: Habit / Social pressure / The Creator's approval, with one line: punctuality and the right motive in prayer are the foundation of a purpose-driven life. (Stored values unchanged.)
- **Wrongdoing** has a new definition (any word or deed that deviates from the Creator's guidance). On a day a prayer was missed the question stands disabled with a note that it does not apply.
- **Positive change is always asked**, also on a missed-prayer day; its answers are Kept / No. The hadith under the first-time guide is removed.
- **The "Mindful of the Creator" question is removed** (Track, Progress chart, PDF, seal).
- **Insight window:** prayer card wording follows the new motive; positive-change chips always shown; the assessment compares wrongdoing first, positive change second (6 messages; "Next step" when no step is being checked yet). A missed-prayer day: verse 4:103 and the chips, no assessment.
- **Progress / PDF:** daily prayer bars and legend in the new order (Performed · Right way · The Creator's approval); legend Kept / No. Fixed: the PDF's positive-change sentence used the same text key as the consistency sentence.
- Login: "Daily Life Tracker"; Track header: "Record today's life".

## What's new in v5.2.0
- Positive change: 10 steps (Sleep, Mobile, Hygiene, Food, Exercise, Learning, Finance, Speech, Service, Environment), chosen one by one in Track and kept until removed (removing a started step asks first). A chosen step is checked ✓ / ✕ every day from the next day.
- Track: prayers → wrongdoing (new definition: falling short in responsibility) → positive change → mindful of the Creator → save. The "good" question and the whole decision system are gone.
- Insight window: prayer (congratulations / what to correct / 4:103 if a prayer was missed — then nothing else), the chosen steps as chips (green steady · amber a lapse in 7 days · red never kept · grey not checked yet), and an assessment that compares wrongdoing, the steps and remembrance of the Creator.
- Before 9 PM: the chosen steps as chips. Progress: a Positive change card (last 7 days, "n of 7", encouragement at 7 of 7, 13:11 when there was a lapse) in place of the Good chart; the Decisions card is gone. PDF: Positive change in place of Good.

## What's new in v5.1.8
- Insight window: no stray English "and" in the Malayalam sentence; "An important thing" shortened; no closing line under "To correct".

## What's new in v5.1.7
- Insight window: what went well is one flowing sentence ("Yesterday … , … , likewise … , most importantly …"), then one "make sure all of this was honest", then "An important thing" (purpose of life carried into other duties — think about it).
- Decisions shown later (Insight window, lock screen, day seal) carry no "today / tomorrow" word: the heading names the day.
- Day seal: ring, "Today is recorded", one line (all in very good form, alhamdulillah — or may Allah bless you to put right from tomorrow), and tomorrow's decisions. Nothing else.

## What's new in v5.1.6
- Insight window: three parts only — what went well (in sentences, then a line on honesty and, when every prayer was for the purpose of life, a reminder to carry that purpose into life's other duties), what to correct (one sentence each, ending "These are what to correct"), and yesterday's decisions. The 7-day / so-far figures and "Well done" moved out (Progress has them).
- The last Track step is "Tomorrow's decision" only (the list of every answer is gone). On a day a prayer was missed, 4:103 stands above and the prayer decision is ticked and cannot be unticked.
- Day seal, short: ring, what went well / what to correct as chips, yesterday's decisions with ✓ / ✕, tomorrow's decisions.
- Wrongdoing / good / mindfulness answers read "Well" (പരമാവധി) instead of "Fully" everywhere; texts follow.

## What's new in v5.1.5
- Track: the 8 question steps share one frame of the same size — content centred, Next always in the same place, no entry animation replayed on a step change, so steps no longer jump.
- Prayer step: motive / manner (and the jama'ah switch) keep their place; they are faint when not asked instead of collapsing.
- Next: filled where it is the way on (jama'ah choice, a step opened again), outlined where the answer already moves on, faint until answered.
- Progress rings read "kept" (പാലിച്ചത്) on both.
- Review alone explains why the life questions were not asked; the day seal no longer repeats it.
- Day seal: a decision that cannot be assessed says why — prayer missed (prayer is the foundation) or the prayer was exempt.
- Full rest day: the first decision is labelled "Even without prayer: mindful of the Creator".

## What's new in v5.1.4
- Life charts: a day with a missed prayer is a grey-blue dot on its own fourth row, "Prayer missed", under Barely (replaces the vertical bar).

## What's new in v5.1.3
- Progress is shorter: the prayer calendar and the Today card are gone (the day seal already shows today).
- Decisions card: two rings (last 7 days, so far) and a week grid by area — kept, not kept, awaiting result, no decision.

## What's new in v5.1.2
- A decision is made in its "tomorrow" form (with today's line above it) and shown the next day in its "today" form, under "Yesterday you decided:" (lock screen, 8:30 PM window, day seal).

## What's new in v5.1.1
- Smooth Track: answers change in place, questions open and close softly, steps slide (top bar stays).

## What's new in v5.1.0
- Track is a calm step-by-step flow: one prayer at a time, then wrongdoing, good and mindfulness of the Creator, a review with tomorrow's decisions, and a day seal.
- From 9 PM a short look at yesterday (and last night's decisions) opens first; before 8:30 PM Track shows a countdown and the decisions.
- Women answer each prayer Yes / No / Rest (the old rest-period card is gone; old data is converted).
- Days that were not saved are "not tracked": never counted as missed, only mentioned.
- Progress adds Tracking consistency, Decisions (with 13:11) and a prayer calendar; the PDF button is here. The Insights tab is removed.

## Test data (developer only)
Open `seed.html` in the same browser as the app (e.g. `https://<user>.github.io/<repo>/seed.html`). It is not linked from the app; it only changes test profiles in the browser that opens it.
- **Seed test data** adds test profiles X (female, 35 days), Y (male, 20 days) and Z (female, 3 days, rest period still running). Today stays empty.
- **Clear seeded data** removes only the test profiles. Your own profiles are never touched.
Reload the app after seeding or clearing.
