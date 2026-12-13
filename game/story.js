/* =====================================================================
   STORY FILE  ·  edit this file to write new storylines.
   You never need to touch engine.js or styles.css to add content.
   (Earlier versions: backup-original/ and backup-v2/.)

   HOW THIS VERSION WORKS
   ---------------------------------------------------------------------
   Three levels (chapters). Each level is a fixed chain of 4 or 5
   decisions. Every option changes ONE hidden meter: Security. Each level
   starts at Security 50 (resetStats: true). After the last decision,
   the final Security score picks the ending:
       80-100 good · 55-79 mid · 30-54 mid · 0-29 bad
   The score is never shown to the player (hidden: true).

   SCENE FIELDS
   ---------------------------------------------------------------------
   background  Everyday mails/texts added quietly when the scene starts.
               They show up as unread, with no pop-up notification.
   deliver     Story messages. Each one arrives with a notification.
   decisionOn  The message the player answers.

   CHOICE FIELDS
   ---------------------------------------------------------------------
   text      The option button.
   reply     What the player sends (shown as their own bubble / reply).
   response  What comes back, shown in the chat or as a "Re:" email.
             A string, { from, body } for someone else, or a list.
   result    The short consequence popup.
   effects   { security: +/-N }

   Text tricks:  {name} = the player's name   ·   \n = new line
   Debugging:    open index.html?scene=SCENE_ID to jump straight there.
   ===================================================================== */

/* Sends the player to the right ending once the last choice is made.
   The first line whose score is reached wins. */
function byScore(good, closeCall, lesson, bad) {
  return [
    { ifStat: { security: 80 }, go: good },
    { ifStat: { security: 55 }, go: closeCall },
    { ifStat: { security: 30 }, go: lesson },
    { go: bad },
  ];
}

window.STORY = {

  meta: {
    id: "safe-mode-v5",                // changing this resets saved progress
    title: "SAFE MODE",
    subtitle: "A cyber-safety story where every click has a consequence",
    defaultName: "Aarav",
    prefill: ["mail_orient", "fp_fam_1", "fp_fam_2", "fp_fam_3", "sms_papa_fees", "mail_assign3", "sms_bank", "mail_hackathon", "fp_papa_1", "fp_papa_2", "fp_papa_3", "fp_didi_1", "fp_didi_2", "fp_didi_3", "fp_sk_1", "fp_sk_2", "fp_mom_1", "fp_mom_2", "sms_crew_old", "mail_mess", "mail_scholar", "fp_crew_1", "fp_crew_2", "fp_crew_3", "sms_lathika_notes", "fp_lat_1", "fp_lat_2", "sms_skandy_charger", "fp_sk_3", "fp_sk_4", "mail_prof", "sms_mom_hi"],
  },

  stats: {
    security: { label: "Security", start: 50, min: 0, max: 100, icon: "shield", hidden: true },
  },

  clues: {},

  /* ================================================================
     MESSAGES
     ================================================================ */
  messages: {
    /* ---- filler chat history (everyday texts, incl. the player's own) ---- */
    fp_fam_1: { app: "sms", time: "Mon 7:05 AM", read: true, from: "Family 🏠 (group)", body: "Papa: Forwarded as received: drinking warm water at 7 AM cures 100 diseases 🙏" },
    fp_fam_2: { app: "sms", time: "Mon 7:20 AM", read: true, from: "Family 🏠 (group)", body: "Didi: Papa this is fake 🙄" },
    fp_fam_3: { app: "sms", time: "Mon 7:24 AM", read: true, from: "Family 🏠 (group)", body: "😂😂", mine: true },
    fp_papa_1: { app: "sms", time: "Mon 1:24 PM", read: true, from: "Papa", body: "Thank you Papa 🙏 will study properly", mine: true },
    fp_papa_2: { app: "sms", time: "Mon 1:30 PM", read: true, from: "Papa", body: "And call your Nani on Sunday. She was asking." },
    fp_papa_3: { app: "sms", time: "Mon 1:31 PM", read: true, from: "Papa", body: "ok will do", mine: true },
    fp_didi_1: { app: "sms", time: "Tue 7:02 PM", read: true, from: "Didi", body: "Mom says ur not picking up her calls 👀" },
    fp_didi_2: { app: "sms", time: "Tue 7:10 PM", read: true, from: "Didi", body: "was in lab!! will call her", mine: true },
    fp_didi_3: { app: "sms", time: "Tue 7:11 PM", read: true, from: "Didi", body: "call her today or she'll call me 10 times" },
    fp_sk_1: { app: "sms", time: "Wed 10:15 PM", read: true, from: "Skandy (roommate)", body: "who finished my bournvita" },
    fp_sk_2: { app: "sms", time: "Wed 10:16 PM", read: true, from: "Skandy (roommate)", body: "not me bro, ask rulon", mine: true },
    fp_mom_1: { app: "sms", time: "Thu 8:15 PM", read: true, from: "Mom", body: "Fest is tomorrow na? Send video 😊" },
    fp_mom_2: { app: "sms", time: "Thu 8:20 PM", read: true, from: "Mom", body: "yes ma will send 💃", mine: true },
    fp_crew_1: { app: "sms", time: "Thu 9:12 PM", read: true, from: "Dance Crew 💃 (group)", body: "I'll be there 6:55 😤", mine: true },
    fp_crew_2: { app: "sms", time: "Thu 9:13 PM", read: true, from: "Dance Crew 💃 (group)", body: "Rulon: {name} bring the speaker pls" },
    fp_crew_3: { app: "sms", time: "Thu 9:14 PM", read: true, from: "Dance Crew 💃 (group)", body: "ok ok 🫡", mine: true },
    fp_lat_1: { app: "sms", time: "Fri 5:52 PM", read: true, from: "Lathika (class)", body: "sent on drive! unit 3 is incomplete tho", mine: true },
    fp_lat_2: { app: "sms", time: "Fri 5:53 PM", read: true, from: "Lathika (class)", body: "ur a lifesaver 🙏" },
    fp_sk_3: { app: "sms", time: "Fri 11:04 PM", read: true, from: "Skandy (roommate)", body: "it's on ur bed already 🙄", mine: true },
    fp_sk_4: { app: "sms", time: "Fri 11:05 PM", read: true, from: "Skandy (roommate)", body: "oh. ok thanks" },
    f1_mom_1: { app: "sms", time: "6:20 PM", read: true, from: "Mom", body: "ate ma, mess had rajma today", mine: true },
    f1_mom_2: { app: "sms", time: "6:22 PM", read: true, from: "Mom", body: "Good. Send the fest photos na" },
    f1_didi_1: { app: "sms", time: "7:40 PM", read: true, from: "Didi", body: "UR REEL IS ON MY EXPLORE PAGE 😭😭" },
    f1_didi_2: { app: "sms", time: "7:41 PM", read: true, from: "Didi", body: "DIDI DON'T SHARE IT", mine: true },
    f1_didi_3: { app: "sms", time: "7:42 PM", read: true, from: "Didi", body: "already sent it to the family group 😇" },
    f1_fam_1: { app: "sms", time: "7:55 PM", read: true, from: "Family 🏠 (group)", body: "Nani: Beta you dance so nicely ❤️❤️ God bless" },
    f1_fam_2: { app: "sms", time: "7:58 PM", read: true, from: "Family 🏠 (group)", body: "thank you Nani 🥹", mine: true },
    f1_crew_1: { app: "sms", time: "8:41 PM", read: true, from: "Dance Crew 💃 (group)", body: "LETS GOOO 🔥🔥", mine: true },
    f1_crew_2: { app: "sms", time: "8:44 PM", read: true, from: "Dance Crew 💃 (group)", body: "won't forget 🫡", mine: true },
    f1_sk_1: { app: "sms", time: "8:57 PM", read: true, from: "Skandy (roommate)", body: "yes. ur turn to make it", mine: true },
    f1_sk_2: { app: "sms", time: "8:58 PM", read: true, from: "Skandy (roommate)", body: "deal 🍜" },
    f2_fam_1: { app: "sms", time: "Mon 8:02 AM", read: true, from: "Family 🏠 (group)", body: "Nani: 🌅 Good morning! Have a blessed week 🙏🌸" },
    f2_fam_2: { app: "sms", time: "Mon 8:10 AM", read: true, from: "Family 🏠 (group)", body: "Good morning Nani ❤️", mine: true },
    f2_sk_1: { app: "sms", time: "Mon 11:20 PM", read: true, from: "Skandy (roommate)", body: "bro did the wifi password change?" },
    f2_sk_2: { app: "sms", time: "Mon 11:22 PM", read: true, from: "Skandy (roommate)", body: "ya warden changed it, it's on the notice board", mine: true },
    f2_wing_1: { app: "sms", time: "Tue 5:10 PM", read: true, from: "Hostel Wing B (group)", body: "Arjun: football at 6, who's in?" },
    f2_wing_2: { app: "sms", time: "Tue 5:12 PM", read: true, from: "Hostel Wing B (group)", body: "me ⚽", mine: true },
    f2_didi_1: { app: "sms", time: "Tue 6:00 PM", read: true, from: "Didi", body: "how's the internship hunt going?" },
    f2_didi_2: { app: "sms", time: "Tue 6:05 PM", read: true, from: "Didi", body: "31 applications. 0 replies 💀", mine: true },
    f2_didi_3: { app: "sms", time: "Tue 6:06 PM", read: true, from: "Didi", body: "it'll happen. I got mine in April only, don't panic" },
    f2_papa_1: { app: "sms", time: "Tue 9:40 PM", read: true, from: "Papa", body: "called u, u didn't pick up 😅", mine: true },
    f2_papa_2: { app: "sms", time: "Tue 9:52 PM", read: true, from: "Papa", body: "Was at Sharma uncle's. Will call tomorrow." },
    f2_dl_1: { app: "sms", time: "9:30 AM", read: true, from: "DL Project Group", body: "Nayan: final ppt uploaded, pls check slide 7" },
    f2_dl_2: { app: "sms", time: "9:41 AM", read: true, from: "DL Project Group", body: "checked, fixed the chart labels ✅", mine: true },
    f2_dl_3: { app: "sms", time: "10:50 AM", read: true, from: "DL Project Group", body: "LETS GOOO 🥳", mine: true },
    f2_wan_1: { app: "sms", time: "11:07 AM", read: true, from: "Wanky", body: "CONGRATS BROOO 🎉 yes and the treat is on u", mine: true },
    f2_wan_2: { app: "sms", time: "11:08 AM", read: true, from: "Wanky", body: "ya ya 8 pm, Truffles 🍔" },
    f2_mom_1: { app: "sms", time: "11:14 AM", read: true, from: "Mom", body: "Ma pls 😭 I'm trying", mine: true },
    f2_mom_2: { app: "sms", time: "11:15 AM", read: true, from: "Mom", body: "Ok ok. Did you eat breakfast at least?" },
    f3_du_1: { app: "sms", time: "Mon 6:20 PM", read: true, from: "Dushy 🏏", body: "8 is too early bro. 9?", mine: true },
    f3_du_2: { app: "sms", time: "Mon 6:21 PM", read: true, from: "Dushy 🏏", body: "fine 9. bring ur charger mine is dead" },
    f3_du_3: { app: "sms", time: "Tue 9:14 AM", read: true, from: "Dushy 🏏", body: "where r u?? i'm on the 2nd floor" },
    f3_du_4: { app: "sms", time: "Tue 9:16 AM", read: true, from: "Dushy 🏏", body: "2 min, parking my cycle", mine: true },
    f3_du_5: { app: "sms", time: "Wed 9:30 PM", read: true, from: "Dushy 🏏", body: "going home tmrw for the long weekend, mummy's making biryani 😋" },
    f3_du_6: { app: "sms", time: "Wed 9:33 PM", read: true, from: "Dushy 🏏", body: "save me some", mine: true },
    f3_du_7: { app: "sms", time: "Wed 9:34 PM", read: true, from: "Dushy 🏏", body: "no promises 😂" },
    f3_dl_1: { app: "sms", time: "Thu 4:25 PM", read: true, from: "DL Project Group", body: "doing it tonight, will upload by 11", mine: true },
    f3_mom_1: { app: "sms", time: "6:10 PM", read: true, from: "Mom", body: "Exam timetable came?" },
    f3_mom_2: { app: "sms", time: "6:15 PM", read: true, from: "Mom", body: "ya, starts on the 8th", mine: true },
    f3_papa_1: { app: "sms", time: "8:00 PM", read: true, from: "Papa", body: "Did you call Nani?" },
    f3_papa_2: { app: "sms", time: "8:10 PM", read: true, from: "Papa", body: "yes on sunday! she gave me a 1 hour lecture 😂", mine: true },
    f3_sk_1: { app: "sms", time: "9:40 PM", read: true, from: "Skandy (roommate)", body: "maggi?" },
    f3_sk_2: { app: "sms", time: "9:41 PM", read: true, from: "Skandy (roommate)", body: "not today bro, early class", mine: true },
    f3_wing_1: { app: "sms", time: "10:33 PM", read: true, from: "Hostel Wing B (group)", body: "wasn't me 👀", mine: true },
    f3_wing_2: { app: "sms", time: "10:34 PM", read: true, from: "Hostel Wing B (group)", body: "Skandy: it was rulon himself last night 😂" },
    f3_mom_3: { app: "sms", time: "10:52 PM", read: true, from: "Mom", body: "ok ma good night ❤️", mine: true },
    /* ---- older messages, already read (they just fill the inbox) ---- */
    mail_orient: {
      app: "mail", time: "Mon 9:00 AM", read: true,
      from: "Dean of Students", address: "dean.students@college.ac.in",
      subject: "Welcome back: Semester 5 orientation",
      body: "Dear students,\n\nWelcome back! Orientation for Semester 5 is on Tuesday at 10 AM in the main auditorium. Timetables are on the student portal.\n\nDean of Students",
    },
    sms_papa_fees: {
      app: "sms", time: "Mon 1:20 PM", read: true,
      from: "Papa",
      body: "Fees paid for this sem. Study well and don't waste money on outside food.",
    },
    mail_assign3: {
      app: "mail", time: "Tue 11:30 AM", read: true,
      from: "Prof. Iyer", address: "iyer.cs@college.ac.in",
      subject: "Assignment 3 released",
      body: "Hi all,\n\nAssignment 3 (normalisation and indexing) is now on the portal. Work in pairs if you like, but submit individually.\n\nCheers,\nProf. Iyer",
    },
    sms_bank: {
      app: "sms", time: "Wed 1:42 PM", read: true,
      from: "Bank Alerts",
      body: "A/c XX4417 debited ₹120.00 via UPI to CAMPUS CANTEEN. Avl bal ₹3,212.40",
    },
    mail_hackathon: {
      app: "mail", time: "Wed 6:15 PM", read: true,
      from: "Coding Club", address: "codingclub@college.ac.in",
      subject: "HackCampus 2026: registrations open 🚀",
      body: "Hey coders!\n\nHackCampus is back. 24 hours, teams of up to 4, free food. Register on the club page before Sunday.\n\nCoding Club",
    },
    sms_crew_old: {
      app: "sms", time: "Thu 9:10 PM", read: true,
      from: "Dance Crew 💃 (group)",
      body: "Lathika: final practice tmrw 7 AM sharp!! nobody be late 😤",
    },
    mail_mess: {
      app: "mail", time: "Thu 8:00 AM", read: true,
      from: "Hostel Office", address: "hostel@college.ac.in",
      subject: "Mess menu for this week",
      body: "Dear residents,\n\nThis week's mess menu is on the hostel notice board. Sunday special: paneer butter masala.\n\nHostel Office",
    },
    mail_scholar: {
      app: "mail", time: "Thu 3:30 PM", read: true,
      from: "Scholarship Cell", address: "scholarships@college.ac.in",
      subject: "Merit scholarship: last date 30th",
      body: "Dear students,\n\nForms for the merit scholarship are on the portal. Submit them with your mark sheets by the 30th.\n\nScholarship Cell",
    },
    sms_lathika_notes: {
      app: "sms", time: "Fri 5:40 PM", read: true,
      from: "Lathika (class)",
      body: "can u send the DBMS notes pls 🙏",
    },
    sms_skandy_charger: {
      app: "sms", time: "Fri 11:02 PM", read: true,
      from: "Skandy (roommate)",
      body: "bro return my charger before u sleep",
    },
    mail_cert: {
      app: "mail", time: "Mon 4:00 PM", read: true,
      from: "Cultural Committee", address: "culturals@college.ac.in",
      subject: "Fest participation certificates",
      body: "Hi all,\n\nParticipation certificates for the fest are ready. Collect them from the student activity centre this week.\n\nCultural Committee",
    },
    sms_papa_call: {
      app: "sms", time: "Tue 8:30 PM", read: true,
      from: "Papa",
      body: "Call me when free. Nothing urgent.",
    },
    mail_library_fine: {
      app: "mail", time: "Wed 10:00 AM", read: true,
      from: "Central Library", address: "library@college.ac.in",
      subject: "Book returned, thank you",
      body: "Dear student,\n\n\"Database System Concepts\" has been returned. No fine is due.\n\nCentral Library",
    },
    sms_nayan: {
      app: "sms", time: "Thu 4:20 PM", read: true,
      from: "DL Project Group",
      body: "Nayan: guys did anyone finish the DL case study part? due friday",
    },

    /* ---- already in the inbox ---- */
    mail_prof: {
      app: "mail", time: "Fri 4:10 PM",
      from: "Prof. Iyer", address: "iyer.cs@college.ac.in",
      subject: "Reminder: DBMS assignment due Monday",
      body: "Hi all,\n\nA reminder that Assignment 3 is due on the portal on Monday at 11:59 PM. Late submissions lose 10% per day.\n\nCheers,\nProf. Iyer",
    },
    sms_mom_hi: {
      app: "sms", time: "6:05 PM",
      from: "Mom",
      body: "Did you eat? Call when free ❤️",
    },

    /* ---- Level 1 everyday messages (no notification) ---- */
    mail_cult: {
      app: "mail", time: "1:30 PM",
      from: "Cultural Committee", address: "culturals@college.ac.in",
      subject: "Fest photos are up! Good work, team 🎉",
      body: "Hi everyone,\n\nThank you for making this year's fest the biggest one yet. Good work, team! The official photos and videos are now on the college drive.\n\nFeedback forms close on Monday.\n\nCultural Committee",
    },
    mail_library: {
      app: "mail", time: "10:02 AM",
      from: "Central Library", address: "library@college.ac.in",
      subject: "Book due in 2 days",
      body: "Dear student,\n\n\"Database System Concepts\" is due on Monday. Renew it on the library portal to avoid a fine.\n\nCentral Library",
    },
    sms_crew_1: {
      app: "sms", time: "8:40 PM",
      from: "Dance Crew 💃 (group)",
      body: "Lathika: GOOD WORK TEAM 🔥🔥 our reel crossed 1 lakh 😭",
    },
    sms_crew_2: {
      app: "sms", time: "8:42 PM",
      from: "Dance Crew 💃 (group)",
      body: "Rulon: {name} ur literally famous now. practice monday 6pm don't forget",
    },
    sms_dev: {
      app: "sms", time: "8:55 PM",
      from: "Skandy (roommate)",
      body: "bro ur famous now 😂 maggi at 11?",
    },

    /* ---- Level 1: Going Viral ---- */
    dm_glowup: {
      app: "sms", time: "9:15 PM",
      from: "@glowupindia.collabs (Snapgram DM)",
      body: "Hiii dear 💕 We LOVE ur content!! You are SELECTED as Brand Ambassador for GlowUp Skincare 🌸 Free products worth ₹5,000 + ₹15,000 per reel. Please confirm if you are interested!!",
    },
    dm_terms: {
      app: "sms", time: "9:31 PM",
      from: "@glowupindia.collabs (Snapgram DM)",
      body: "Congrats dear 🥳 Next steps:\n1) ₹1,499 product kit + shipping fee (100% refundable with your 1st payout)\n2) Aadhaar photo + address for the contract",
    },
    dm_deadline: {
      app: "sms", time: "9:52 PM",
      from: "@glowupindia.collabs (Snapgram DM)",
      body: "Dear only YOU are left from ur college 😭 Slot expires in 1 hour. Just verify ur Snapgram on glowup-creators.site to lock it, it has \"Log in with Snapgram\" so it's 100% safe!!",
    },
    sms_meher: {
      app: "sms", time: "10:20 PM",
      from: "Lathika (class)",
      body: "did glowup dm u too?? they want 1499 but it's refundable right? should i pay? 😭",
    },

    /* ---- Level 2 everyday messages (no notification) ---- */
    mail_placement: {
      app: "mail", time: "9:00 AM",
      from: "Placement Cell", address: "placements@college.ac.in",
      subject: "Resume workshop: Friday, 3 PM",
      body: "Dear students,\n\nThe Placement Cell is running a resume and LinkedIn workshop this Friday at 3 PM in Seminar Hall 2. Bring a printed copy of your resume.\n\nRegards,\nPlacement Cell",
    },
    mail_prof_marks: {
      app: "mail", time: "10:15 AM",
      from: "Prof. Iyer", address: "iyer.cs@college.ac.in",
      subject: "Assignment 3 marks uploaded",
      body: "Hi all,\n\nMarks for Assignment 3 are on the portal. Good work overall, most of you did well on the normalisation question.\n\nCheers,\nProf. Iyer",
    },
    sms_dl_group: {
      app: "sms", time: "10:48 AM",
      from: "DL Project Group",
      body: "Nayan: good work team!! ppt submitted ✅ ma'am said our case study was the best one 🥹",
    },
    sms_wanky: {
      app: "sms", time: "11:05 AM",
      from: "Wanky",
      body: "BROOO got the Zeptoz PM intern 🎉🎉 treat tonight?",
    },
    sms_mom_intern: {
      app: "sms", time: "11:12 AM",
      from: "Mom",
      body: "Any news on the internship? Mrs. Sharma's son got one.",
    },

    /* ---- Level 2: Offer Season ---- */
    mail_finlytics: {
      app: "mail", time: "11:20 AM",
      from: "Talent Acquisition, Finlytics", address: "careers@finlytics-hr.in",
      subject: "Shortlisted: Data Analyst Intern, Summer 2027",
      body: "Dear {name},\n\nYour Internshala profile has been shortlisted for the Data Analyst Intern role at Finlytics Technologies, Bengaluru.\n\nStipend: ₹35,000/month, hybrid.\n\nNext step: a 15-minute HR screening with Mr. Harsh Nair on Telegram (@Finlytics_HR_Harsh). Slots close today at 6 PM.\n\nRegards,\nTalent Acquisition Team\nFinlytics Technologies Pvt. Ltd.",
    },
    tg_offer: {
      app: "sms", time: "1:05 PM",
      from: "Harsh | Finlytics HR (Telegram)",
      attach: {
        kind: "pdf", label: "Offer_Letter_Finlytics.pdf", file: "Offer_Letter_Finlytics.pdf",
        letterhead: "FINLYTICS TECHNOLOGIES PVT. LTD. · Bengaluru",
        title: "Internship Offer Letter",
        lines: [
          "Dear {name},",
          "We are pleased to offer you the position of Data Analyst Intern for Summer 2027.",
          "Stipend: ₹35,000 per month · Mode: Hybrid · Duration: 8 weeks",
          "Joining is subject to (a) onboarding documents (Aadhaar, PAN, bank details, selfie) and (b) a refundable asset deposit of ₹4,999 payable to our IT vendor, TechServe Solutions.",
          "Please confirm within 30 minutes of receiving this letter.",
        ],
        sign: "Harsh Nair\nTalent Acquisition, Finlytics Technologies",
      },
      body: "Congratulations, you're selected! 🎉 Offer letter attached.\n\nTo ship your laptop and ID card, pay a refundable asset deposit of ₹4,999 to our IT vendor TechServe Solutions. Also fill the onboarding form: Aadhaar, PAN, bank account and a selfie.\n\nOffer valid for 30 minutes.",
    },
    tg_group_1: {
      app: "sms", time: "2:40 PM",
      from: "Finlytics Intern Batch '27 (Telegram, 38 members)",
      body: "Rohit: deposit paid ✅ laptop shipped!!",
    },
    tg_group_2: {
      app: "sms", time: "2:41 PM",
      from: "Finlytics Intern Batch '27 (Telegram, 38 members)",
      body: "Sneha: BGV done, ₹2,500, got my joining kit 🙏",
    },
    tg_group_3: {
      app: "sms", time: "2:42 PM",
      from: "Finlytics Intern Batch '27 (Telegram, 38 members)",
      body: "Harsh (admin): @{name} please complete background verification (₹2,500) in 10 minutes or your seat goes to the waitlist.",
    },
    tg_threat: {
      app: "sms", time: "6:15 PM",
      from: "Harsh | Finlytics HR (Telegram)",
      body: "You accepted the offer by replying. Withdrawing now means a ₹10,000 penalty under clause 7. Pay a ₹1,000 cancellation fee to close your file, otherwise your details go to our legal team.",
    },

    /* ---- Level 3 everyday messages (no notification) ---- */
    ish_old_1: {
      app: "sms", time: "Mon 6:12 PM", read: true,
      from: "Dushy 🏏",
      body: "dude did u see the match?? kohli broke my heart again 😭",
    },
    ish_old_2: {
      app: "sms", time: "Mon 6:13 PM", read: true,
      from: "Dushy 🏏",
      body: "also library at 8 tmrw? lets do the DL assignment together",
    },
    mail_exam: {
      app: "mail", time: "5:30 PM",
      from: "Exam Cell", address: "exams@college.ac.in",
      subject: "Mid-semester timetable released",
      body: "Dear students,\n\nThe mid-semester exam timetable is now on the student portal. Exams begin on the 8th. Carry your ID card to every exam.\n\nExam Cell",
    },
    sms_wing: {
      app: "sms", time: "10:31 PM",
      from: "Hostel Wing B (group)",
      body: "Rulon: whoever took my maggi from the pantry i WILL find u 😤",
    },
    sms_mom_night: {
      app: "sms", time: "10:50 PM",
      from: "Mom",
      body: "Sleep early. Don't stay on the phone till 2 AM.",
    },

    /* ---- Level 3: Papa's in the Hospital ---- */
    ish_now_1: {
      app: "sms", time: "11:48 PM",
      from: "Dushy 🏏",
      body: "Bro are you awake? Emergency.",
    },
    ish_now_2: {
      app: "sms", time: "11:48 PM",
      from: "Dushy 🏏",
      body: "I'm at Manipal Hospital with Papa, he had chest pain. They want ₹4,800 advance before admitting him. My UPI daily limit is over 😭 Please pay on this QR, I'll return first thing tomorrow.",
    },
    ish_qr: {
      app: "sms", time: "11:49 PM",
      from: "Dushy 🏏",
      attach: { kind: "qr", label: "QR code", seed: 11, lines: ["Scan & pay with any UPI app"] },
      body: "Scan & pay ₹4,800",
    },
    ish_cant_talk: {
      app: "sms", time: "11:53 PM",
      from: "Dushy 🏏",
      body: "Can't talk bro, I'm in the ICU area, phones not allowed. Now they're saying ₹3,200 more for medicines 😭 please just send",
    },
    ish_voice: {
      app: "sms", time: "11:56 PM",
      from: "Dushy 🏏",
      attach: { kind: "voice", audio: "audio/dushy_voice.mp3", length: "0:06" },
      body: "🎤 Voice note (0:06)",
    },
    ish_code_ask: {
      app: "sms", time: "12:01 AM",
      from: "Dushy 🏏",
      body: "Bro one small thing, I'm getting logged out of WhatsApp. I sent a 6-digit code to your number by mistake, just forward it pls 🙏",
    },
    sms_wa_code: {
      app: "sms", time: "12:01 AM",
      from: "WhatsApp",
      body: "Your WhatsApp code is 381-204. Don't share this code with anyone.",
    },
    sms_tara: {
      app: "sms", time: "12:06 AM",
      from: "Tara (Dushy's sister)",
      body: "WHAT?? Dushy is asleep on the sofa next to me 😳 Papa is literally watching TV. His WhatsApp logged out an hour ago, he thought it was a glitch.",
    },
    /* used when the player never contacted Tara: she starts the chat herself */
    sms_tara_cold_1: {
      app: "sms", time: "12:05 AM",
      from: "Tara (Dushy's sister)",
      body: "{name} omg did you get a message from Dushy??",
    },
    sms_tara_cold_2: {
      app: "sms", time: "12:05 AM",
      from: "Tara (Dushy's sister)",
      body: "its someone else texting from his phone number, he got logged out of his whatsapp an hour ago. dont send anything!!",
    },
    sms_tara_cold_3: {
      app: "sms", time: "12:06 AM",
      from: "Tara (Dushy's sister)",
      body: "papa is coming with us to file an FIR",
    },
  },

  /* ================================================================
     CHAPTERS
     ================================================================ */
  chapters: [
    {
      id: "ch1", number: "01", title: "Going Viral", resetStats: true, day: "Sat",
      time: "Saturday · 9:15 PM",
      intro: "Your dance reel from the college fest crossed 1.2 lakh views overnight. You went from 800 to 6,400 followers, and your DMs have never been this busy.",
      start: "l1_dm",
    },
    {
      id: "ch2", number: "02", title: "Offer Season", resetStats: true, day: "Wed",
      time: "Wednesday · 11:20 AM",
      intro: "Summer internship season. Four friends in your group have offers, and LinkedIn is all \"Happy to share...\" posts. You've applied to 31 places and heard back from none.",
      start: "l2_email",
    },
    {
      id: "ch3", number: "03", title: "Papa's in the Hospital", resetStats: true, day: "Thu",
      time: "Thursday · 11:48 PM",
      intro: "You're half asleep. Your best friend Dushy has been on your WhatsApp every day since first year. His name lights up your screen.",
      start: "l3_qr",
    },
  ],

  /* ================================================================
     SCENES
     ================================================================ */
  scenes: {

    /* ==================== LEVEL 1 ==================== */
    l1_dm: {
      title: "The DM", time: "9:15 PM",
      narration: "A new DM from a brand you've heard of.",
      background: ["mail_library", "mail_cult", "f1_mom_1", "f1_mom_2", "f1_didi_1", "f1_didi_2", "f1_didi_3", "f1_fam_1", "f1_fam_2", "sms_crew_1", "f1_crew_1", "sms_crew_2", "f1_crew_2", "sms_dev", "f1_sk_1", "f1_sk_2"],
      deliver: ["dm_glowup"], decisionOn: "dm_glowup",
      choices: [
        {
          id: "deliverables", text: "Reply asking which reel they liked and what the deliverables would be",
          reply: "Hi! Which reel did you like? And what would the deliverables be?",
          response: "Ur fest dance reel!! 😍 2 reels + 3 stories per month dear",
          result: "They answer within a minute, and the answer makes sense.",
          effects: { security: -5 }, next: "l1_terms",
        },
        {
          id: "official", text: "Find GlowUp's official page and message them to check",
          response: { from: "@glowup.official ✔ (Snapgram DM)", mine: true, body: "Hi! I got a DM from @glowupindia.collabs offering me a brand ambassador deal. Is that account yours?" },
          result: "You message @glowup.official. No reply yet. It's a Saturday night.",
          effects: { security: 15 }, next: "l1_terms",
        },
        {
          id: "profile", text: "Check their profile first",
          card: {
            avatar: "🌸", name: "GlowUp India Collabs", handle: "@glowupindia.collabs",
            stats: [["214", "posts"], ["18.2k", "followers"], ["37", "following"]],
            bio: "Official collab page 💕 Skincare for every Indian skin ✨ DM for brand ambassador program",
            lines: ["💬 @sneha.dances: got my payout, thank u GlowUp 💸", "💬 @rahul_vibes: legit!! received ₹15k 🙏", "💬 @creator.ankita: best brand to work with 😍"],
          },
          reply: "Interested!",
          response: "Yayyy 🥳 sending details now dear!!",
          result: "18k followers, tagged posts, and creators commenting \"got my payout, thank u GlowUp 💸\". It looks fine, so you reply.",
          effects: { security: -10 }, next: "l1_terms",
        },
      ],
    },

    l1_terms: {
      title: "The terms", time: "9:31 PM",
      deliver: ["dm_terms"], decisionOn: "dm_terms",
      choices: [
        {
          id: "from_payout", text: "Ask them to cut the ₹1,499 from your first payout instead",
          reply: "Can you cut the ₹1,499 from my first payout instead?",
          response: "Sure dear, special case 😊 just send Aadhaar + PAN for the contract",
          result: "That sounds fair, so you send them photos of your Aadhaar and PAN.",
          effects: { security: -10 }, next: "l1_deadline",
        },
        {
          id: "contract", text: "Ask for a signed contract PDF before paying anything",
          reply: "Can you send a signed contract first?",
          response: {
            body: "Here dear, signed & stamped ✅",
            attach: {
              kind: "pdf", label: "GlowUp_Ambassador_Agreement.pdf", file: "GlowUp_Ambassador_Agreement.pdf", pages: "2 pages",
              letterhead: "GlowUp Skincare Pvt. Ltd. · GSTIN 27AAJCG4417M1Z9",
              title: "Brand Ambassador Agreement",
              lines: [
                "This agreement is between GlowUp Skincare Pvt. Ltd. and {name} (\"the Ambassador\").",
                "1. The Ambassador will post 2 reels and 3 stories per month tagging @glowupindia.collabs.",
                "2. Payment: ₹15,000 per reel, paid within 30 days of posting.",
                "3. A product kit and shipping fee of ₹1,499 is payable before onboarding. It is refunded with the first payout.",
                "4. The Ambassador will share Aadhaar and address proof for verification.",
              ],
              sign: "Authorised Signatory\nGlowUp Skincare Pvt. Ltd.",
              stamp: "APPROVED",
            },
          },
          result: "It has a logo, a GST number, a signature and a stamp.",
          effects: { security: -5 }, next: "l1_deadline",
        },
        {
          id: "no_pay", text: "Tell them you don't pay for collaborations, and stop replying",
          reply: "I don't pay for collaborations. Thanks.",
          response: "Dear this is standard for ALL our ambassadors 🙄 ur losing a big opportunity",
          result: "It feels rude, and you might be losing a real deal.",
          effects: { security: 15 }, next: "l1_deadline",
        },
      ],
    },

    l1_deadline: {
      title: "The deadline", time: "9:52 PM",
      deliver: ["dm_deadline"], decisionOn: "dm_deadline",
      choices: [
        {
          id: "peek", text: "Open the link but don't type anything, just to see what it is",
          preview: {
            kind: "web", url: "glowup-creators.site/verify", theme: "snap",
            brand: "Snapgram", title: "Verify your creator slot",
            lines: ["GlowUp × Snapgram Creator Program", "Log in to confirm your Brand Ambassador slot."],
            fields: [["Phone number, username or email", ""], ["Password", ""]],
            buttons: ["Log in with Snapgram"],
            foot: ["Don't have an account? Sign up"],
          },
          result: "You close the tab without typing anything.",
          effects: { security: -5 }, next: "l1_meher",
        },
        {
          id: "login", text: "Use \"Log in with Snapgram\". That's the official login, not their own form",
          preview: {
            kind: "web", url: "glowup-creators.site/verify/code", theme: "snap",
            brand: "Snapgram", title: "Enter your login code",
            lines: ["We sent a 6-digit code to your phone. Enter it to finish verifying."],
            fields: [["Login code", "552 913"]],
            buttons: ["Confirm"],
          },
          response: [
            { from: "Snapgram", body: "552 913 is your Snapgram login code. Don't share it with anyone." },
            { from: "Snapgram", body: "Your Snapgram password was just changed. If this wasn't you, secure your account." },
          ],
          result: "You type in the code from your phone. Ten seconds later you're logged out of Snapgram.",
          effects: { security: -25 }, next: "l1_meher",
        },
        {
          id: "expire", text: "Let the slot expire. If it's real, they'll come back",
          response: [
            { time: "9:58 PM", body: "Dear?? 🥺" },
            { time: "10:07 PM", body: "LAST CHANCE ⏰⏰" },
            { time: "10:15 PM", body: "Ok slot given to someone else 🙂" },
          ],
          result: "Three \"last chance\" messages, then silence.",
          effects: { security: 10 }, next: "l1_meher",
        },
      ],
    },

    l1_meher: {
      title: "Lathika asks", time: "10:20 PM",
      narration: "Your classmate Lathika is texting.",
      deliver: ["sms_meher"], decisionOn: "sms_meher",
      choices: [
        {
          id: "if_payout", text: "Tell her to pay only if they agree to take it from the first payout",
          reply: "pay only if they take it from the first payout",
          response: "ok asking them now 🙏",
          result: "Later that night, Lathika sends them her Aadhaar and PAN to \"get the special case\".",
          effects: { security: -10 }, next: byScore("l1_good", "l1_close", "l1_lesson", "l1_bad"),
        },
        {
          id: "let_go", text: "Say you weren't sure about it and let it go yourself",
          reply: "wasn't sure about it tbh, i let it go",
          response: "hmm ok i'll wait then",
          result: "Lathika decides to wait too.",
          effects: { security: 5 }, next: byScore("l1_good", "l1_close", "l1_lesson", "l1_bad"),
        },
        {
          id: "screenshot", text: "Send her a screenshot of their DM to you",
          reply: "📷 [screenshot]\nlook, they sent me the exact same message",
          response: "WAIT it's literally word for word the same 😭 reporting them rn",
          result: "Lathika reports the account.",
          effects: { security: 15 }, next: byScore("l1_good", "l1_close", "l1_lesson", "l1_bad"),
        },
      ],
    },

    l1_good: {
      title: "Creator, Not Target",
      ending: {
        grade: "BEST",
        text: "You kept your money, your account and your followers safe, and Lathika knows what a copy-paste offer looks like.",
        lessons: [
          "Brands pay creators, never the other way round.",
          "Followers and comments can be bought. Check with the brand's official page.",
          "Never log in through a link someone sends you.",
        ],
        nextChapter: "ch2",
      },
    },
    l1_close: {
      title: "Close Call",
      ending: {
        grade: "ACCEPTABLE",
        text: "You slipped once, but caught yourself before real damage. Next time, check the brand before you reply.",
        lessons: [
          "A brand's real page is the only place to confirm an offer.",
          "Any fee before a payout is the scam, however small.",
        ],
        nextChapter: "ch2",
      },
    },
    l1_lesson: {
      title: "The ₹1,499 Lesson",
      ending: {
        grade: "ACCEPTABLE",
        text: "The scammer got something from you: your Aadhaar, your trust, or your friend's money.",
        lessons: [
          "Never send ID documents in a DM.",
          "Report at cybercrime.gov.in, or call 1930 if money was involved.",
        ],
        nextChapter: "ch2",
      },
    },
    l1_bad: {
      title: "Fully Played",
      ending: {
        grade: "BAD",
        text: "You gave the scammer what they asked for. They may now have your documents or your Snapgram, and they're using it to reach your 6,400 followers.",
        lessons: [
          "A login code is the key to your account. Never type it into a link from a DM.",
          "Recover through Snapgram's official help page and warn followers from another account.",
          "Report at cybercrime.gov.in.",
        ],
        nextChapter: "ch2",
      },
    },

    /* ==================== LEVEL 2 ==================== */
    l2_email: {
      title: "The email", time: "11:20 AM",
      narration: "An email with \"Shortlisted\" in the subject line.",
      background: ["mail_cert", "f2_fam_1", "f2_fam_2", "f2_sk_1", "f2_sk_2", "f2_wing_1", "f2_wing_2", "f2_didi_1", "f2_didi_2", "f2_didi_3", "sms_papa_call", "mail_placement", "mail_prof_marks", "f2_papa_1", "f2_papa_2", "f2_dl_1", "f2_dl_2", "sms_dl_group", "f2_dl_3", "sms_wanky", "f2_wan_1", "f2_wan_2", "sms_mom_intern", "f2_mom_1", "f2_mom_2"],
      deliver: ["mail_finlytics"], decisionOn: "mail_finlytics",
      choices: [
        {
          id: "linkedin", text: "Check LinkedIn first",
          card: {
            kind: "linkedin", label: "SCREENSHOT · LINKEDIN", avatar: "👤", name: "Harsh Nair", handle: "Talent Acquisition at Finlytics Technologies · Bengaluru",
            stats: [["500+", "connections"], ["800", "employees at Finlytics"]],
            lines: ["🎉 Hiring now: Data Analyst Interns, Summer 2027", "Finlytics Technologies · Financial Services · Bengaluru"],
          },
          result: "Finlytics is real, with 800 employees, and there's a Harsh Nair in Talent Acquisition. You book the screening on Telegram.",
          effects: { security: -10 }, next: "l2_offer",
        },
        {
          id: "call_first", text: "Reply asking for a quick phone call before you move to Telegram",
          reply: "Hi, could we do a quick phone call before moving to Telegram?\n\nThanks,\n{name}",
          response: "Dear {name},\n\nSure! Mr. Harsh will call you in 10 minutes.\n\nRegards,\nTalent Acquisition Team",
          preview: { kind: "call", label: "📞 INCOMING CALL · 11:34 AM", who: "+91 98452 61730", number: "Mobile · Bengaluru", audio: "audio/harsh_call.mp3" },
          result: "The call came from a personal mobile number.",
          effects: { security: 5 }, next: "l2_offer",
        },
        {
          id: "official_email", text: "Find the careers email on finlytics.com and ask them to confirm",
          response: { app: "mail", from: "Finlytics Careers", address: "careers@finlytics.com", mine: true, subject: "Is this internship offer genuine?",
            body: "Hello,\n\nI received an email from careers@finlytics-hr.in shortlisting me for a Data Analyst Intern role, with an interview on Telegram. Could you confirm whether this is from Finlytics?\n\nThanks,\n{name}" },
          preview: {
            kind: "web", url: "finlytics.com/careers", brand: "Finlytics", title: "Careers at Finlytics",
            lines: ["Open roles: Backend Engineer · Product Analyst · Risk Associate", "Summer 2027 internships: applications open in January.", "Questions about a role? Write to careers@finlytics.com"],
          },
          result: "The address on the real site is different from the one that emailed you. You write to it. No reply for a day, and meanwhile Harsh keeps messaging on Telegram.",
          effects: { security: 10 }, next: "l2_offer",
        },
      ],
    },

    l2_offer: {
      title: "The offer", time: "1:05 PM",
      narration: "Harsh asks three quick questions on Telegram, then...",
      deliver: ["tg_offer"], decisionOn: "tg_offer",
      choices: [
        {
          id: "invoice", text: "Ask for the vendor's GST invoice before paying",
          reply: "Can you send the vendor's GST invoice first?",
          response: {
            body: "Invoice attached ✅ Please complete payment now.",
            attach: {
              kind: "pdf", label: "TechServe_Invoice_TS-2291.pdf", file: "TechServe_Invoice_TS-2291.pdf",
              letterhead: "TechServe Solutions · IT Asset Services · GSTIN 29ABHFT2291K1Z4",
              title: "Tax Invoice TS-2291",
              lines: ["Bill to: {name} (Finlytics Intern Batch '27)"],
              table: [["Laptop + ID card asset deposit (refundable)", "₹4,236.44"], ["GST @ 18%", "₹762.56"], ["Total", "₹4,999.00"]],
              sign: "Pay via UPI: techserve.sol@okicici",
            },
          },
          preview: { kind: "upi", amount: "4,999", to: "TechServe Solutions", upi: "techserve.sol@okicici", time: "1:09 PM" },
          result: "The invoice looks proper, so you pay the ₹4,999.",
          effects: { security: -15 }, next: "l2_group",
        },
        {
          id: "form_first", text: "Fill the onboarding form now, and pay the deposit once the laptop arrives",
          reply: "Form done! I'll pay the deposit once the laptop arrives.",
          response: "Received ✅ Thank you {name}!",
          preview: {
            kind: "web", url: "forms.finlytics-hr.in/onboarding", brand: "Finlytics Intern Onboarding",
            fields: [["Aadhaar number", "XXXX XXXX 7731"], ["PAN", "XXXXX4417X"], ["Bank account + IFSC", "XXXXXXXX4417 · XXXX0001234"], ["Selfie", "📷 selfie.jpg uploaded"]],
            buttons: ["Submitted ✓"],
          },
          result: "Your Aadhaar, PAN, bank details and selfie are now with Harsh.",
          effects: { security: -10 }, next: "l2_group",
        },
        {
          id: "own_laptop", text: "Say you'll use your own laptop, so you don't need the deposit",
          reply: "I'll use my own laptop, so I don't need the deposit.",
          response: "Deposit is mandatory for all interns as per policy.",
          result: "That's odd for a laptop you don't even want.",
          effects: { security: 10 }, next: "l2_group",
        },
      ],
    },

    l2_group: {
      title: "The batch group", time: "2:42 PM",
      narration: "You've been added to a Telegram group.",
      deliver: ["tg_group_1", "tg_group_2", "tg_group_3"], decisionOn: "tg_group_3",
      choices: [
        {
          id: "dm_members", text: "DM a few members privately to ask if they really got their laptops",
          response: [
            { from: "Rohit (Telegram)", mine: true, body: "hey, did u actually get the laptop?" },
            { from: "Sneha (Telegram)", mine: true, body: "hi! did u really get ur joining kit?" },
            { from: "Rohit (Telegram)", body: "yes bro all genuine 👍" },
            { from: "Sneha (Telegram)", body: "yes all genuine 👍" },
          ],
          result: "Both reply within two seconds, with the same words.",
          effects: { security: 0 }, next: "l2_threat",
        },
        {
          id: "pay_bgv", text: "Pay the BGV. Background checks are normal for real jobs too",
          response: "Harsh (admin): Payment received ✅ Next step: PF registration ₹1,500",
          preview: { kind: "upi", amount: "2,500", to: "VerifyPro Services", upi: "verifypro22@ybl", time: "2:44 PM" },
          result: "₹2,500 gone, and there's already a next fee.",
          effects: { security: -20 }, next: "l2_threat",
        },
        {
          id: "ask_senior", text: "Message a senior who interned at a fintech and ask if they paid for their BGV",
          response: [
            { from: "Harshit (senior)", mine: true, body: "hey Harshit, quick q. did u have to pay for ur BGV at ur fintech internship?" },
            { from: "Harshit (senior)", body: "Never. The company pays for that. Sounds like a scam tbh" },
          ],
          result: "Your senior has never heard of an intern paying for a background check.",
          effects: { security: 10 }, next: "l2_threat",
        },
      ],
    },

    l2_threat: {
      title: "The threat", time: "6:15 PM",
      deliver: ["tg_threat"], decisionOn: "tg_threat",
      choices: [
        {
          id: "withdraw", text: "Reply politely that you're withdrawing, and ask them to delete your documents",
          reply: "I'm withdrawing. Please delete any documents you have of mine.",
          response: {
            body: "This is your final warning.",
            attach: {
              kind: "pdf", label: "LEGAL_NOTICE_Finlytics.pdf", file: "LEGAL_NOTICE_Finlytics.pdf",
              letterhead: "Adv. R. K. Malhotra & Associates",
              title: "LEGAL NOTICE",
              lines: ["To: {name}", "You accepted an internship offer from Finlytics Technologies and are now in breach of clause 7.", "You are liable for a penalty of ₹10,000. Pay ₹1,000 within 24 hours to settle, failing which an FIR will be filed and your college will be informed."],
              stamp: "FINAL NOTICE",
            },
          },
          result: "They reply with a legal notice.",
          effects: { security: -5 }, next: byScore("l2_good", "l2_close", "l2_lesson", "l2_bad"),
        },
        {
          id: "pay_fee", text: "Pay the ₹1,000. It's cheaper than any legal trouble",
          response: [
            "Received. Your file is closed ✅",
            { time: "Next Wed", body: "Final notice. Pay ₹5,000 or we file an FIR." },
          ],
          preview: { kind: "upi", amount: "1,000", to: "Legal Desk Services", upi: "legaldesk.in@axl", time: "6:19 PM" },
          result: "A week later, another message arrives.",
          effects: { security: -20 }, next: byScore("l2_good", "l2_close", "l2_lesson", "l2_bad"),
        },
        {
          id: "report", text: "Stop replying and report the number and domain on cybercrime.gov.in",
          preview: {
            kind: "web", url: "cybercrime.gov.in/acknowledgement", theme: "gov", brand: "National Cyber Crime Reporting Portal",
            title: "Complaint submitted",
            lines: ["Acknowledgement No: 31211250041877", "Category: Online job / internship fraud", "Suspect: +91 Telegram @Finlytics_HR_Harsh · finlytics-hr.in", "You will receive updates by SMS and email."],
          },
          result: "The threats keep coming for two days, then stop.",
          effects: { security: 15 }, next: byScore("l2_good", "l2_close", "l2_lesson", "l2_bad"),
        },
      ],
    },

    l2_good: {
      title: "Offer Declined, Scam Exposed",
      ending: {
        grade: "BEST",
        text: "No money lost, no documents shared, and the fake recruiter is on a report list.",
        lessons: [
          "A real employer never charges a deposit, a verification fee or a penalty.",
          "Confirm an offer through the company's own website, not the person who sent it.",
          "LinkedIn profiles, invoices and busy group chats can all be faked.",
        ],
        nextChapter: "ch3",
      },
    },
    l2_close: {
      title: "Close Escape",
      ending: {
        grade: "ACCEPTABLE",
        text: "You didn't fall all the way, but you gave the scammer more chances than you needed to.",
        lessons: [
          "If you shared documents, lock your Aadhaar biometrics on mAadhaar.",
          "Check the sender's domain against the company's real website.",
        ],
        nextChapter: "ch3",
      },
    },
    l2_lesson: {
      title: "The ₹4,999 Lesson",
      ending: {
        grade: "ACCEPTABLE",
        text: "You lost money or documents before you stopped.",
        lessons: [
          "Call 1930 within the hour and report at cybercrime.gov.in.",
          "A second fee proves the first one was a scam.",
        ],
        nextChapter: "ch3",
      },
    },
    l2_bad: {
      title: "The Fee Ladder",
      ending: {
        grade: "BAD",
        text: "Deposit, verification, penalty. Each fee was \"the last one\". The scammer has your money and your documents.",
        lessons: [
          "Stop at the first fee. Real jobs pay you.",
          "\"Legal action\" threats on Telegram are fake. No court works that way.",
          "Report at cybercrime.gov.in and call 1930.",
        ],
        nextChapter: "ch3",
      },
    },

    /* ==================== LEVEL 3 ==================== */
    l3_qr: {
      title: "The QR", time: "11:48 PM",
      narration: "Your best friend is texting. It's almost midnight.",
      background: ["ish_old_1", "ish_old_2", "mail_library_fine", "f3_du_1", "f3_du_2", "f3_du_3", "f3_du_4", "f3_du_5", "f3_du_6", "f3_du_7", "sms_nayan", "mail_exam", "f3_dl_1", "f3_mom_1", "f3_mom_2", "f3_papa_1", "f3_papa_2", "f3_sk_1", "f3_sk_2", "sms_wing", "f3_wing_1", "f3_wing_2", "sms_mom_night", "f3_mom_3"],
      deliver: ["ish_now_1", "ish_now_2", "ish_qr"], decisionOn: "ish_qr",
      choices: [
        {
          id: "call", text: "Call him",
          response: { mine: true, call: true, body: "📞 Voice call · Declined" },
          preview: { kind: "call", label: "📞 CALLING", avatar: "🏏", who: "Dushy", number: "WhatsApp voice call", audio: "audio/call_declined_short.mp3" },
          result: "Declined.",
          effects: { security: 5 }, next: "l3_cant_talk",
        },
        {
          id: "pay_bill", text: "Pay, and ask him to send a photo of the hospital bill afterwards",
          reply: "Paid. Send me a photo of the bill later?",
          response: "Ya bro will send 🙏",
          preview: { kind: "upi", amount: "4,800", to: "RAKESH KUMAR", upi: "rkumar7781@ybl", time: "11:50 PM" },
          result: "₹4,800 sent.",
          effects: { security: -20 }, next: "l3_cant_talk",
        },
        {
          id: "which_hospital", text: "Reply \"Which hospital? I'll come there.\"",
          reply: "Which hospital? I'll come there.",
          response: "Manipal Old Airport Road, but visitors not allowed after 10",
          result: "He has an answer ready.",
          effects: { security: 0 }, next: "l3_cant_talk",
        },
      ],
    },

    l3_cant_talk: {
      title: "Can't talk", time: "11:53 PM",
      deliver: ["ish_cant_talk"], decisionOn: "ish_cant_talk",
      choices: [
        {
          id: "voice", text: "\"Okay, send me a quick voice note so I know it's you.\"",
          reply: "Okay, send me a quick voice note so I know it's you.",
          response: "Sending.",
          result: "He agrees straight away.",
          effects: { security: 0 }, next: "l3_voice",
        },
        {
          id: "cat", text: "\"What did we name the hostel cat?\"",
          reply: "What did we name the hostel cat?",
          response: "Bro seriously?? Papa is in the ICU and you're quizzing me?? 😡",
          result: "He doesn't answer the question.",
          effects: { security: 5 }, next: "l3_voice",
        },
        {
          id: "send_more", text: "Send the ₹3,200. The details are too specific to be fake",
          reply: "Sent ₹3,200",
          response: "thank u bro 🙏🙏",
          preview: { kind: "upi", amount: "3,200", to: "RAKESH KUMAR", upi: "rkumar7781@ybl", time: "11:55 PM" },
          result: "₹3,200 sent.",
          effects: { security: -20 }, next: "l3_voice",
        },
      ],
    },

    l3_voice: {
      title: "The voice note", time: "11:56 PM",
      narration: "A voice note arrives.",
      deliver: ["ish_voice"], decisionOn: "ish_voice",
      choices: [
        {
          id: "pay_voice", text: "That's definitely his voice. Pay",
          reply: "Paid. Hope Papa's ok 🙏",
          response: "Thanks bro you're a lifesaver 🙏",
          preview: { kind: "upi", amount: "3,200", to: "RAKESH KUMAR", upi: "rkumar7781@ybl", time: "11:58 PM" },
          result: "You pay. The voice sounded exactly like him.",
          effects: { security: -20 }, next: "l3_code",
        },
        {
          id: "pay_half", text: "Pay half now, and the rest once he can talk",
          reply: "Sent half. Rest once you can talk.",
          response: "Thanks bro 🙏",
          preview: { kind: "upi", amount: "1,600", to: "RAKESH KUMAR", upi: "rkumar7781@ybl", time: "11:58 PM" },
          result: "Half the money is gone.",
          effects: { security: -10 }, next: "l3_code",
        },
        {
          id: "call_tara", text: "Call his sister Tara, even though it's midnight and she'll be annoyed",
          response: [
            { from: "Tara (Dushy's sister)", mine: true, call: true, body: "📞 Voice call · No answer" },
            { from: "Tara (Dushy's sister)", mine: true, body: "Tara sorry it's so late. Dushy just texted me that your Papa had an accident and is in the ICU at Manipal 😟 He needs money for the hospital bills, sent me a QR and a voice note. He says he can't talk because phones aren't allowed in the ICU. Is Papa ok?? Are you guys at the hospital? Please call me back, I want to help" },
          ],
          setFlags: ["called_tara"],
          preview: { kind: "call", label: "📞 CALLING", avatar: "👩", who: "Tara (Dushy's sister)", number: "Mobile", audio: "audio/call_no_answer_short.mp3" },
          result: "No answer. You leave a message.",
          effects: { security: 15 }, next: "l3_code",
        },
      ],
    },

    l3_code: {
      title: "The code", time: "12:01 AM",
      deliver: ["ish_code_ask", "sms_wa_code"], decisionOn: "ish_code_ask",
      choices: [
        {
          id: "forward", text: "Forward it. It's a WhatsApp code, not a bank OTP, so no money can move",
          reply: "381-204",
          response: { from: "WhatsApp", time: "12:03 AM", body: "Your phone number is no longer registered with WhatsApp on this phone. This may be because you registered it on another phone." },
          result: "A minute later, your WhatsApp logs out.",
          effects: { security: -25 }, next: [{ ifFlag: "called_tara", go: "l3_truth" }, { go: "l3_tara_texts" }],
        },
        {
          id: "why_me", text: "Ask him why his code came to your number",
          reply: "Why did your code come to my number?",
          response: "I put ur number as backup bro, hurry",
          result: "That isn't how WhatsApp codes work.",
          effects: { security: 0 }, next: [{ ifFlag: "called_tara", go: "l3_truth" }, { go: "l3_tara_texts" }],
        },
        {
          id: "call_mom", text: "Don't reply, and call his mom's number instead",
          response: { from: "Dushy's Mom", mine: true, call: true, body: "📞 Voice call · No answer" },
          preview: { kind: "call", label: "📞 CALLING", avatar: "👩", who: "Dushy's Mom", number: "Mobile", audio: "audio/call_no_answer_short.mp3" },
          result: "No answer.",
          effects: { security: 15 }, next: [{ ifFlag: "called_tara", go: "l3_truth" }, { go: "l3_tara_texts" }],
        },
      ],
    },

    l3_truth: {
      title: "The truth", time: "12:06 AM",
      narration: "Tara finally gets back to you.",
      deliver: ["sms_tara"], decisionOn: "sms_tara",
      choices: [
        {
          id: "leave_it", text: "Let Tara and Dushy deal with it. It's his account",
          reply: "ok, let him sort it out tomorrow",
          response: "ok… i'll tell him in the morning",
          result: "You go back to sleep.",
          effects: { security: -5 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
        {
          id: "warn_group", text: "Post in the friends group that Dushy's WhatsApp is hacked, then help him get it back",
          reply: "Wake him up! I'll warn the group.",
          response: "waking him up rn!!",
          result: "Dushy re-registers WhatsApp with his SIM and turns on two-step verification.",
          effects: { security: 15 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
        {
          id: "report_upi", text: "Report the UPI ID on the QR to 1930",
          reply: "I'm reporting the UPI ID to 1930 now.",
          response: "omg thank you 🙏",
          preview: { kind: "call", label: "📞 CALL ENDED · 4:12", avatar: "🛡", who: "1930", number: "National Cyber Crime Helpline" },
          result: "You report the UPI ID and get a complaint number.",
          effects: { security: 10 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
      ],
    },

    l3_tara_texts: {
      title: "The truth", time: "12:06 AM",
      narration: "Dushy's sister Tara is texting you.",
      deliver: ["sms_tara_cold_1", "sms_tara_cold_2", "sms_tara_cold_3"], decisionOn: "sms_tara_cold_3",
      choices: [
        {
          id: "leave_it", text: "Let Tara and her family deal with it. It's his account",
          reply: "oh ok, you guys handle it then",
          response: "ok…",
          result: "You go back to sleep.",
          effects: { security: -5 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
        {
          id: "warn_group", text: "Post in the friends group that Dushy's WhatsApp is hacked, then help him get it back",
          reply: "Yes he's been asking me for money! I'll warn the group. Get him to re-register WhatsApp with his SIM",
          response: "doing it rn!!",
          result: "Dushy re-registers WhatsApp with his SIM and turns on two-step verification.",
          effects: { security: 15 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
        {
          id: "report_upi", text: "Report the UPI ID on the QR to 1930, and send it to Tara for the FIR",
          reply: "He sent me a QR for money. I'm reporting the UPI ID to 1930 now, sending it to you for the FIR.",
          response: "omg thank you 🙏",
          preview: { kind: "call", label: "📞 CALL ENDED · 4:12", avatar: "🛡", who: "1930", number: "National Cyber Crime Helpline" },
          result: "You report the UPI ID and get a complaint number. Tara adds it to the FIR.",
          effects: { security: 10 }, next: byScore("l3_good", "l3_close", "l3_lesson", "l3_bad"),
        },
      ],
    },

    l3_good: {
      title: "Real Friend, Real Check",
      ending: {
        grade: "BEST",
        text: "Nobody paid. Dushy had his account back by 1 AM, and the whole group knew before the scammer reached them.",
        lessons: [
          "A familiar name is not proof of a familiar person. Check through someone else, like their family.",
          "A WhatsApp code is your account, even though it isn't a bank OTP.",
          "Turn on WhatsApp two-step verification.",
        ],
      },
    },
    l3_close: {
      title: "Safe, But Shaken",
      ending: {
        grade: "ACCEPTABLE",
        text: "You avoided the worst, but the scammer got further with you than they should have. The voice note was an AI clone made from Dushy's reels.",
        lessons: [
          "A familiar voice can be cloned from a few seconds of video.",
          "Scanning a QR always sends money. Read who you're paying before entering your PIN.",
        ],
      },
    },
    l3_lesson: {
      title: "The ₹4,800 Lesson",
      ending: {
        grade: "ACCEPTABLE",
        text: "You sent money to a stranger using your best friend's name. The voice note was an AI clone made from Dushy's reels.",
        lessons: [
          "Report it to 1930 fast so the bank has a chance to freeze it.",
          "Warn your shared friends right away. The scammer is messaging them too.",
        ],
      },
    },
    l3_bad: {
      title: "Chain Reaction",
      ending: {
        grade: "BAD",
        text: "Your money is gone and your WhatsApp may be theirs too. The voice note was an AI clone made from Dushy's reels. At 12:10 AM your mom gets: \"Mom urgent, pay this QR, will explain later.\"",
        lessons: [
          "Never forward a WhatsApp code. It moves your account to someone else's phone.",
          "Recover by re-registering WhatsApp with your own SIM and turning on two-step verification.",
          "Call 1930 and report at cybercrime.gov.in.",
        ],
      },
    },
  },
};
