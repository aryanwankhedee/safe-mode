/* =====================================================================
   STORY FILE  ·  edit this file to write new storylines.
   You never need to touch engine.js or styles.css to add content.
   Full guide: HOW-TO-WRITE-STORIES.md

   QUICK REFERENCE
   ---------------------------------------------------------------------
   meta       Game title, subtitle, and which messages are already in the
              inbox when chapter 1 starts (prefill).
   stats      Meters shown in the taskbar. Choices change them.
   clues      Things the player can click in a message to inspect.
              In any message text, write  [[clueId|text to show]]
   messages   Every email ("mail") and text ("sms") in the game.
   chapters   Title cards. Each one names the scene it starts with.
   scenes     The story graph. A scene delivers messages, then asks the
              player to decide (choices). A scene with "ending" ends
              the chapter.

   Text tricks:  {name} = the player's name   ·   \n = new line
   Debugging:    open index.html?scene=SCENE_ID to jump straight there.
   ===================================================================== */

window.STORY = {

  meta: {
    id: "safe-mode-demo",              // change when you start a new story (resets saved progress)
    title: "SAFE MODE",
    subtitle: "A cyber-safety story where every click has a consequence",
    defaultName: "Aarav",
    prefill: ["mail_prof", "mail_newsletter", "sms_mom"],
  },

  stats: {
    security: { label: "Security", start: 50, min: 0, max: 100, icon: "shield" },
    savings:  { label: "Savings",  start: 25000, min: 0, prefix: "₹", icon: "coin" },
    trust:    { label: "Family trust", start: 50, min: 0, max: 100, icon: "heart" },
  },

  clues: {
    sender_number: {
      title: "Who sent this?",
      text: "Real bank SMS come from a short sender ID like AD-BNBANK. This one is a normal 10-digit mobile number that anyone can buy a SIM for.",
    },
    fake_link: {
      title: "Look at the link",
      text: "BNB's real website is bnbbank.co.in. This link ends in .in.net, a cheap domain anyone can register. Read the part just before the first single slash.",
    },
    urgency: {
      title: "Why the rush?",
      text: "Panic is the scammer's main tool. Banks give weeks of notice for KYC and never block an account by SMS the same evening.",
    },
    otp_purpose: {
      title: "What is this OTP for?",
      text: "Read it slowly. The code approves a PAYMENT of ₹14,999, not a KYC update. An OTP is the key to your money.",
    },
    bank_warning: {
      title: "The bank already told you",
      text: "Look at the line in the OTP text itself: banks never ask you to share an OTP, with anyone, ever.",
    },

    /* Chapter 2 */
    free_email: {
      title: "A company using Gmail?",
      text: "Real companies hire from their own domain, like careers@company.com. A recruiter writing from a free @gmail.com address can be anyone.",
    },
    pay_to_work: {
      title: "You pay them?",
      text: "A real employer pays you. Any 'registration', 'training' or 'security deposit' fee before you start is the scam, however small or 'refundable'.",
    },
    no_interview: {
      title: "Hired without an interview",
      text: "Nobody gets a ₹25,000/month offer without a single interview or test. 'Shortlisted from your profile' is what they tell everyone.",
    },
    double_ext: {
      title: "Look at the file name",
      text: "The file ends in .pdf.exe. It's a program pretending to be a PDF. Opening it runs it on your laptop.",
    },
    fake_deadline: {
      title: "Only 2 seats left?",
      text: "Fake scarcity again. A deadline measured in hours is meant to stop you from asking anyone for advice.",
    },

    /* Chapter 3 */
    phish_domain: {
      title: "Check the sender's domain",
      text: "Snapgram sends email from snapgram.com. This came from snapgram-appeals.help, a lookalike domain bought to fool you.",
    },
    copyright_threat: {
      title: "Deleted in 24 hours?",
      text: "'Copyright strike, appeal now or lose your account' is one of the most common phishing scripts aimed at creators and students.",
    },
    code_is_yours: {
      title: "Whose code is this?",
      text: "The SMS says someone is trying to log in to YOUR account. A login code can't be 'sent to the wrong number'. It goes to the account owner.",
    },
    friend_odd: {
      title: "Does this sound like Riya?",
      text: "A friend's account asking for a code, in a hurry, at night. Accounts get hacked and then used to hack their friends. Call the real person.",
    },
    real_domain: {
      title: "This one is genuine",
      text: "From security@snapgram.com, no link to click, and it tells you to open the app yourself. That's what a real alert looks like.",
    },
  },

  /* app: "mail" or "sms".  For sms, messages from the same "from" are grouped
     into one conversation.  Use [[clueId|text]] to make something inspectable. */
  messages: {
    mail_prof: {
      app: "mail", time: "4:10 PM",
      from: "Prof. Iyer", address: "iyer.cs@college.ac.in",
      subject: "Reminder: DBMS assignment due at midnight",
      body: "Hi all,\n\nA reminder that Assignment 3 is due on the portal tonight at 11:59 PM. Late submissions will lose marks.\n\nRegards,\nProf. Iyer",
    },
    mail_newsletter: {
      app: "mail", time: "5:32 PM",
      from: "Campus Fest Team", address: "fest@college.ac.in",
      subject: "Volunteers needed for Tech Fest 🎉",
      body: "Hey {name}!\n\nWe need volunteers for registration desks this weekend. Free T-shirt and food coupons. Reply if you are in!",
    },
    sms_mom: {
      app: "sms", time: "6:05 PM",
      from: "Mom",
      body: "Did you eat? Call when free. Mausi was asking about you ❤️",
    },

    sms_kyc: {
      app: "sms", time: "7:42 PM",
      from: "[[sender_number|+91 83402 17765]]",
      body: "Dear Customer, your BNB Bank A/C will be [[urgency|BLOCKED today at 9:30 PM]] due to pending PAN-KYC. Update immediately: [[fake_link|http://bnb-kyc-update.in.net/verify]]\nFor help call 8340217765. -BNB",
    },
    sms_otp: {
      app: "sms", time: "7:46 PM",
      from: "AD-BNBANK",
      body: "482913 is your OTP for a [[otp_purpose|transaction of Rs 14,999.00 at QUIKPAY*WALLET]]. Valid 5 mins. [[bank_warning|Do NOT share this OTP with anyone. BNB never asks for OTP.]]",
    },
    sms_agent: {
      app: "sms", time: "7:46 PM",
      from: "[[sender_number|+91 83402 17765]]",
      body: "Sir/Madam your KYC is almost done ✅ pls share the 6 digit code you just received to complete verification. Fast pls otherwise account will block.",
    },
    mail_cousin: {
      app: "mail", time: "8:15 PM",
      from: "Ananya (cousin)", address: "ananya.k22@mailbox.in",
      subject: "FW: is this real??",
      body: "hey {name}, Mausi got this msg and she's about to click it 😬 you're the 'computer person' in the family. is it real??\n\n---------- Forwarded message ----------\nFrom: [[sender_number|+91 83402 17765]]\nDear Customer, your BNB Bank A/C will be [[urgency|BLOCKED today at 9:30 PM]] due to pending PAN-KYC. Update immediately: [[fake_link|http://bnb-kyc-update.in.net/verify]]",
    },

    /* ---- Chapter 2: the internship ---- */
    mail_offer: {
      app: "mail", time: "11:20 AM",
      from: "TalentHunt HR Team", address: "[[free_email|talenthunt.hr.desk@gmail.com]]",
      subject: "🎉 Selected: Remote Data Intern at a Top MNC · ₹25,000/month",
      body: "Dear {name},\n\nCongratulations! Your profile has been [[no_interview|shortlisted and SELECTED directly, no interview required]], for a 3-month Work From Home Data Entry Internship with a leading MNC.\n\nStipend: ₹25,000 per month\nWorking hours: flexible, 2 hrs/day\n\nTo confirm your seat, pay a one-time [[pay_to_work|refundable registration & training fee of ₹1,999]] to UPI: talenthunt.hr@okpay\n\nYour offer letter is attached: [[double_ext|Offer_Letter_2026.pdf.exe]]\n\nRegards,\nHR Team, TalentHunt Placements",
    },
    sms_hr_rush: {
      app: "sms", time: "11:48 AM",
      from: "TalentHunt HR",
      body: "Hi {name}, this is Priya from TalentHunt. [[fake_deadline|Only 2 seats left]], pay ₹1,999 before 1 PM or your offer goes to next candidate. Don't miss this chance!!",
    },
    sms_hr_more: {
      app: "sms", time: "12:30 PM",
      from: "TalentHunt HR",
      body: "Payment received ✅ Welcome aboard! Final step: pay ₹4,999 [[pay_to_work|security deposit for company laptop]] (refundable with 1st salary). Pay in 30 mins to lock your joining date.",
    },
    mail_placement: {
      app: "mail", time: "12:55 PM",
      from: "Training & Placement Cell", address: "placements@college.ac.in",
      subject: "Re: Is this internship offer genuine?",
      body: "Hi {name},\n\nThank you for checking with us. This is a known fraud. 'TalentHunt' is not a registered recruiter and three students reported the same email this month.\n\nPlease never pay any fee for a job or internship. We have reported the UPI ID to the bank and to cybercrime.gov.in.\n\nGenuine openings are always listed on the placement portal.\n\nPlacement Cell",
    },

    /* ---- Chapter 3: the account ---- */
    mail_copyright: {
      app: "mail", time: "10:05 PM",
      from: "Snapgram Support", address: "[[phish_domain|no-reply@snapgram-appeals.help]]",
      subject: "⚠ Copyright violation on your account",
      body: "Hello,\n\nYour recent post was reported for copyright infringement. [[copyright_threat|Your account will be permanently deleted in 24 hours]] unless you file an appeal.\n\nIf you believe this is a mistake, log in below to verify your identity:\n\n▶ APPEAL NOW: snapgram-appeals.help/login\n\nSnapgram Trust & Safety Team",
    },
    sms_login_code: {
      app: "sms", time: "10:21 PM",
      from: "SNAPGM",
      body: "551204 is your Snapgram login code. [[code_is_yours|Someone is trying to log in to your account.]] Do not share this code.",
    },
    sms_riya: {
      app: "sms", time: "10:21 PM",
      from: "Riya ✨",
      body: "[[friend_odd|heyy sorry sorry!! I accidentally put ur number for my login code 🙈 can u send me the 6 digit code u just got?? urgent pls]]",
    },
    mail_real_alert: {
      app: "mail", time: "10:34 PM",
      from: "Snapgram", address: "[[real_domain|security@snapgram.com]]",
      subject: "We blocked a login attempt",
      body: "Hi {name},\n\nWe blocked a login attempt on your account from a new device (Chrome on Windows, Noida).\n\nIf this wasn't you, open the Snapgram app yourself and go to Settings → Security. We won't ask for your password or codes by email.\n\nSnapgram Security",
    },
  },

  chapters: [
    {
      id: "ch1",
      number: "01",
      title: "The KYC Panic",
      time: "Tuesday · 7:42 PM",
      intro: "Hostel room. An assignment is due at midnight. Your phone is charging across the room, so every text is syncing to your laptop.",
      start: "kyc_sms",
    },
    {
      id: "ch2",
      number: "02",
      title: "The Dream Internship",
      time: "Wednesday · 11:20 AM",
      intro: "Placement season. Everyone in your group seems to have an offer except you. Then your inbox lights up.",
      start: "job_offer",
    },
    {
      id: "ch3",
      number: "03",
      title: "Account Takeover",
      time: "Friday · 10:05 PM",
      intro: "Your reel from the fest got 40,000 views. It's the most attention your account has ever had, and the wrong people have noticed.",
      start: "copyright_mail",
    },
  ],

  /* SCENE FIELDS
     title        name shown on the end-of-chapter flowchart
     time         clock shown in the taskbar
     narration    optional line shown at the bottom of the screen
     deliver      message ids that arrive in this scene (with a notification)
     decisionOn   which message shows the choice buttons
     timer        optional: seconds the player has once they open that message
     onTimeout    id of the choice made automatically when time runs out
     choices      see below
     ending       makes this scene an ending (see the endings below)

     CHOICE FIELDS
     id, text     a unique id and the button label
     next         scene id to go to
     needs        clue ids the player must inspect before this unlocks
     needsFlag    a flag that must be set earlier for this choice to show
     reply        text that appears as a message the player sent
     result       consequence text shown after choosing
     effects      { security: -20, savings: -14999, trust: +10 }
     setFlags     ["flagName"]  remember something for later scenes
     hidden       true = never shown as a button (used for onTimeout)   */
  scenes: {

    kyc_sms: {
      title: "The warning",
      time: "7:42 PM",
      narration: "Your laptop pings. A text from an unknown number.",
      deliver: ["sms_kyc"],
      decisionOn: "sms_kyc",
      timer: 30,
      onTimeout: "panic",
      choices: [
        {
          id: "tap", text: "Tap the link and update the KYC before it's too late",
          result: "The page looks exactly like BNB's site. You type in your card number, expiry date and phone number.",
          effects: { security: -25 }, next: "otp_trap",
        },
        {
          id: "call", text: "Call the number in the SMS to ask for help",
          result: "A calm 'bank officer' answers and says he can finish the KYC for you. He just needs to send you a code.",
          effects: { security: -15 }, setFlags: ["called"], next: "otp_trap",
        },
        {
          id: "delete", text: "Delete it. Banks don't text like that.",
          result: "Gone. Your gut said something was off, and your gut was right.",
          effects: { security: 5 }, next: "cousin_mail",
        },
        {
          id: "report", text: "Report it on Sanchar Saathi (Chakshu) and block the number",
          needs: ["sender_number", "fake_link"],
          result: "Reported in two minutes. The number gets flagged, which helps the next person it targets.",
          effects: { security: 15 }, setFlags: ["reported"], next: "cousin_mail",
        },
        {
          id: "panic", hidden: true, text: "Ran out of time",
          result: "9:30 PM feels like it's already here. You tap the link without reading it and fill in the form.",
          effects: { security: -25 }, next: "otp_trap",
        },
      ],
    },

    otp_trap: {
      title: "The code",
      time: "7:46 PM",
      narration: "Two texts arrive at the same moment.",
      deliver: ["sms_otp", "sms_agent"],
      decisionOn: "sms_agent",
      timer: 25,
      onTimeout: "froze",
      choices: [
        {
          id: "share", text: "Send the code so the account isn't blocked",
          reply: "482913",
          result: "'Thank you sir, KYC done ✅'. Then your phone buzzes: Rs 14,999.00 debited.",
          effects: { savings: -14999, security: -30 }, next: "ending_lost",
        },
        {
          id: "question", text: "Ask why a KYC update needs a payment code",
          needs: ["otp_purpose"],
          reply: "Why does this OTP say payment of Rs 14,999? KYC doesn't need payment.",
          result: "No answer. The 'officer' goes silent the moment you ask a real question.",
          effects: { security: 10 }, next: "ending_close",
        },
        {
          id: "block", text: "Block the number and call the helpline printed on your debit card",
          needs: ["bank_warning"],
          result: "The real bank blocks your card within minutes. Your card details leaked, but no money left your account.",
          effects: { security: 20 }, setFlags: ["card_blocked"], next: "ending_close",
        },
        {
          id: "froze", hidden: true, text: "Didn't reply",
          result: "You stare at the screen and never reply. After a few minutes the scammer moves on to the next number on their list.",
          effects: { security: 5 }, next: "ending_close",
        },
      ],
    },

    cousin_mail: {
      title: "Family alert",
      time: "8:15 PM",
      narration: "New email. Someone in the family needs you.",
      deliver: ["mail_cousin"],
      decisionOn: "mail_cousin",
      choices: [
        {
          id: "explain", text: "Explain the red flags and tell her to report it",
          needs: ["sender_number", "fake_link", "urgency"],
          reply: "It's a scam! 1) Banks never text from a normal mobile number. 2) The link isn't BNB's real site. 3) They rush you on purpose. Tell Mausi not to click, and report it on Sanchar Saathi. If anyone loses money, call 1930 right away.",
          result: "Ananya calls Mausi straight away. Mausi deletes the message and forwards your three red flags to her colony group.",
          effects: { trust: 25, security: 5 }, next: "ending_guardian",
        },
        {
          id: "call_mausi", text: "Call Mausi yourself, right now",
          result: "Mausi is on the payment page when you call. You talk her out of it with one minute to spare.",
          effects: { trust: 15 }, next: "ending_guardian",
        },
        {
          id: "lol", text: "Reply: \"just ignore it lol\"",
          reply: "just ignore it lol",
          result: "Ananya says okay. Nobody explains it to Mausi, and she clicks the link the next morning.",
          effects: { trust: -15 }, next: "ending_alone",
        },
      ],
    },

    /* ENDINGS
       title, grade ("BEST" | "GOOD" | "MIXED" | "BAD"), text,
       extra: [{ ifFlag, text }]  lines that appear only if a flag is set
       lessons: what the player should take away
       nextChapter: optional chapter id to continue to */
    ending_lost: {
      title: "₹14,999 gone",
      ending: {
        grade: "BAD",
        text: "The code you shared approved a payment, not a KYC update. The money moved through three wallets within minutes.",
        extra: [{ ifFlag: "called", text: "The voice on the phone made it feel official. Scammers sound calm on purpose." }],
        lessons: [
          "An OTP approves money leaving your account. Never share one, with anyone.",
          "Lost money? Call 1930 (National Cyber Crime Helpline) right away. The first hour matters most.",
          "File a complaint at cybercrime.gov.in and tell your bank to freeze the card.",
        ],
        nextChapter: "ch2",
      },
    },
    ending_close: {
      title: "Close call",
      ending: {
        grade: "MIXED",
        text: "Your money is safe, but your card details are now on a scammer's list.",
        extra: [{ ifFlag: "card_blocked", text: "Because you blocked the card through the real helpline, the leaked details are already useless." }],
        lessons: [
          "Read every OTP SMS fully. It tells you what the code is really for.",
          "Only call the number printed on your card or on the bank's official website.",
          "If you typed card details into a fake site, block the card at once.",
        ],
        nextChapter: "ch2",
      },
    },
    ending_alone: {
      title: "Safe, but alone",
      ending: {
        grade: "MIXED",
        text: "You spotted the scam. Your family didn't. Mausi lost ₹8,000 the next morning.",
        lessons: [
          "Scams spread through families. Older relatives are often the main target.",
          "Spotting a scam is half the job. Explaining it is the other half.",
        ],
        nextChapter: "ch2",
      },
    },
    ending_guardian: {
      title: "Family firewall",
      ending: {
        grade: "BEST",
        text: "Nobody in your family lost a rupee tonight. You even submitted the assignment on time.",
        extra: [{ ifFlag: "reported", text: "Your report on Chakshu added the number to a national block list." }],
        lessons: [
          "Check the sender, check the link, and notice when you're being rushed.",
          "Report fraud messages at sancharsaathi.gov.in (Chakshu).",
          "Share what you know. One explained red flag protects a whole WhatsApp group.",
        ],
        nextChapter: "ch2",
      },
    },

    /* ==================== CHAPTER 2 ==================== */
    job_offer: {
      title: "The offer",
      time: "11:20 AM",
      narration: "An email with a 🎉 in the subject line.",
      deliver: ["mail_offer"],
      decisionOn: "mail_offer",
      choices: [
        {
          id: "pay", text: "Pay the ₹1,999. It's refundable, and ₹25,000 a month!",
          result: "You scan the UPI ID and pay. A reply comes almost instantly.",
          effects: { savings: -1999, security: -10 }, setFlags: ["paid_fee"], next: "more_money",
        },
        {
          id: "open", text: "Download and open the offer letter first",
          result: "You double-click it. Nothing opens. The fan spins up for a second, then the laptop goes quiet. Weird.",
          effects: { security: -25 }, setFlags: ["malware"], next: "hr_rush",
        },
        {
          id: "ask", text: "Reply asking when the interview will be",
          reply: "Hi, thanks for the offer! When is the interview round? And which company is it?",
          result: "No answer by email. Instead, a text arrives on your phone.",
          next: "hr_rush",
        },
        {
          id: "check", text: "Forward it to the college placement cell and ask if it's real",
          needs: ["free_email", "pay_to_work"],
          reply: "Hi, I got this offer. The recruiter uses a Gmail address and wants a ₹1,999 fee. Is this genuine?",
          result: "You forward it with a short note. The placement cell replies within the hour.",
          effects: { security: 15 }, setFlags: ["asked_cell"], next: "cell_reply",
        },
      ],
    },

    hr_rush: {
      title: "The pressure",
      time: "11:48 AM",
      narration: "Your phone buzzes. They have your number too.",
      deliver: ["sms_hr_rush"],
      decisionOn: "sms_hr_rush",
      timer: 30,
      onTimeout: "rush_pay",
      choices: [
        {
          id: "pay2", text: "Pay now before someone else takes the seat",
          reply: "Paid ₹1,999. Please confirm my seat.",
          result: "Payment sent. 'Priya' sends a thumbs up.",
          effects: { savings: -1999, security: -10 }, setFlags: ["paid_fee"], next: "more_money",
        },
        {
          id: "cell", text: "Ask the placement cell before paying anything",
          needs: ["pay_to_work"],
          result: "You send the email and the SMS to the placement cell. Let the seat go if it's real; it isn't.",
          effects: { security: 15 }, setFlags: ["asked_cell"], next: "cell_reply",
        },
        {
          id: "ignore", text: "Ignore them. If it's real, they'll call properly.",
          result: "You mute the number. 'Priya' texts twice more, then stops.",
          effects: { security: 5 }, next: "ch2_walked",
        },
        {
          id: "rush_pay", hidden: true, text: "Paid under pressure",
          result: "The 1 PM deadline won. You paid the ₹1,999 without thinking it through.",
          effects: { savings: -1999, security: -10 }, setFlags: ["paid_fee"], next: "more_money",
        },
      ],
    },

    more_money: {
      title: "The second ask",
      time: "12:30 PM",
      narration: "There is always a second ask.",
      deliver: ["sms_hr_more"],
      decisionOn: "sms_hr_more",
      timer: 25,
      onTimeout: "stall",
      choices: [
        {
          id: "pay_more", text: "Pay the ₹4,999 deposit. You've already paid, so it must be real.",
          reply: "Done, paid 4,999.",
          result: "The number stops replying. The UPI ID is gone by evening.",
          effects: { savings: -4999, security: -15 }, next: "ch2_scammed",
        },
        {
          id: "stop", text: "Stop. Report the UPI ID on cybercrime.gov.in and call 1930.",
          result: "You file the complaint with screenshots of every message. The ₹1,999 is probably gone, but you stopped the bleeding.",
          effects: { security: 15 }, next: "ch2_fee",
        },
        {
          id: "stall", hidden: true, text: "Didn't pay in time",
          result: "You hesitated, and the deadline passed. The 'offer' was never real, so nothing happens. Except the ₹1,999 is gone.",
          next: "ch2_fee",
        },
      ],
    },

    cell_reply: {
      title: "Asking for help",
      time: "12:55 PM",
      narration: "The placement cell replied.",
      deliver: ["mail_placement"],
      decisionOn: "mail_placement",
      choices: [
        {
          id: "warn_batch", text: "Post a warning in the batch WhatsApp group",
          result: "Two classmates reply: they got the same email and were about to pay.",
          effects: { trust: 10, security: 5 }, setFlags: ["warned_batch"], next: "ch2_verified",
        },
        {
          id: "done", text: "Delete the offer and get back to studying",
          result: "Bullet dodged. You go back to your notes.",
          next: "ch2_verified",
        },
      ],
    },

    ch2_scammed: {
      title: "₹6,998 for nothing",
      ending: {
        grade: "BAD",
        text: "There was no company, no laptop and no stipend. The sunk cost of the first payment made the second one feel safe.",
        extra: [{ ifFlag: "malware", text: "And the 'offer letter' you opened is still running quietly on your laptop." }],
        lessons: [
          "A real job never asks you to pay. Not a registration fee, not a deposit.",
          "'You've already paid' is the trap. Stop at the first ask.",
          "Report the UPI ID at cybercrime.gov.in and call 1930 quickly: money can sometimes be frozen.",
        ],
        nextChapter: "ch3",
      },
    },
    ch2_fee: {
      title: "Cut your losses",
      ending: {
        grade: "MIXED",
        text: "You lost ₹1,999, but you refused the second ask and reported it. The UPI ID was frozen two days later.",
        extra: [{ ifFlag: "malware", text: "The 'offer letter' you opened is still running quietly on your laptop." }],
        lessons: [
          "Any fee to get a job is a red flag, even a 'refundable' one.",
          "Reporting fast with screenshots helps police freeze the scammer's account.",
        ],
        nextChapter: "ch3",
      },
    },
    ch2_walked: {
      title: "Walked away",
      ending: {
        grade: "GOOD",
        text: "You didn't pay a rupee. You never found out who they were, and they moved on to the next student.",
        extra: [{ ifFlag: "malware", text: "But the 'offer letter' you opened is still running quietly on your laptop." }],
        lessons: [
          "Ignoring a scam keeps you safe. Reporting it keeps others safe too.",
          "Check offers with your placement cell or on the company's own careers page.",
        ],
        nextChapter: "ch3",
      },
    },
    ch2_verified: {
      title: "Checked first",
      ending: {
        grade: "BEST",
        text: "You spotted the red flags and asked someone who knew. Zero rupees lost.",
        extra: [
          { ifFlag: "warned_batch", text: "Your message saved two classmates ₹1,999 each." },
          { ifFlag: "malware", text: "One problem: the 'offer letter' you opened earlier is still on your laptop." },
        ],
        lessons: [
          "Real recruiters use company email domains and hold interviews.",
          "Files ending in .exe, .apk or .scr are programs, whatever the name says.",
          "Your college placement cell is a free scam checker. Use it.",
        ],
        nextChapter: "ch3",
      },
    },

    /* ==================== CHAPTER 3 ==================== */
    copyright_mail: {
      title: "Copyright strike",
      time: "10:05 PM",
      narration: "An email from 'Snapgram Support'.",
      deliver: ["mail_copyright"],
      decisionOn: "mail_copyright",
      timer: 35,
      onTimeout: "panic_login",
      choices: [
        {
          id: "appeal", text: "Click APPEAL NOW and log in to save the account",
          result: "The login page looks perfect. You type your username and password. It says 'Appeal submitted ✓'.",
          effects: { security: -25 }, setFlags: ["gave_password"], next: "friend_code",
        },
        {
          id: "app_check", text: "Ignore the link. Open the Snapgram app and check your notifications.",
          result: "The app shows no copyright warning at all. You close the email.",
          effects: { security: 10 }, next: "friend_code",
        },
        {
          id: "report_phish", text: "Report the email as phishing and delete it",
          needs: ["phish_domain", "copyright_threat"],
          result: "Reported. Your mail app will now filter emails from that domain.",
          effects: { security: 15 }, setFlags: ["reported_phish"], next: "friend_code",
        },
        {
          id: "panic_login", hidden: true, text: "Logged in under pressure",
          result: "Losing the account with your fest reel felt unbearable. You clicked and logged in.",
          effects: { security: -25 }, setFlags: ["gave_password"], next: "friend_code",
        },
      ],
    },

    friend_code: {
      title: "A friend in need?",
      time: "10:21 PM",
      narration: "Two texts at once. One of them is from Riya.",
      deliver: ["sms_login_code", "sms_riya"],
      decisionOn: "sms_riya",
      timer: 25,
      onTimeout: "no_reply",
      choices: [
        {
          id: "send", text: "Send Riya the code. She's your friend.",
          reply: "551204",
          result: "'thanks bestie 💕'. A minute later you're logged out of your own account.",
          effects: { security: -35, trust: -10 }, next: "ch3_hacked",
        },
        {
          id: "call_riya", text: "Call Riya on her actual number before doing anything",
          needs: ["friend_odd"],
          result: "Riya picks up, confused. She's at dinner with family. Her account was hacked yesterday and she didn't know.",
          effects: { security: 15, trust: 10 }, setFlags: ["called_riya"], next: "real_alert",
        },
        {
          id: "no_send", text: "Don't send anything",
          needs: ["code_is_yours"],
          result: "You leave it on read. The code expires in a few minutes.",
          effects: { security: 10 }, next: "real_alert",
        },
        {
          id: "no_reply", hidden: true, text: "Didn't reply",
          result: "You didn't answer in time. The code expired. Sometimes doing nothing is the safest move.",
          effects: { security: 5 }, next: "real_alert",
        },
      ],
    },

    real_alert: {
      title: "The real alert",
      time: "10:34 PM",
      narration: "Another email from Snapgram. Is this one fake too?",
      deliver: ["mail_real_alert"],
      decisionOn: "mail_real_alert",
      choices: [
        {
          id: "lockdown", text: "In the app: new unique password, turn on 2-step verification, log out other devices",
          needs: ["real_domain"],
          result: "Done in four minutes. Whoever had your password is kicked out for good.",
          effects: { security: 25 }, next: "ch3_fortress",
        },
        {
          id: "reuse", text: "Quickly change the password to the one you use everywhere else",
          result: "Changed. It's the same password as your email and your college portal.",
          effects: { security: -10 }, next: [{ ifFlag: "malware", go: "ch3_hacked" }, { go: "ch3_shaky" }],
        },
        {
          id: "delete_real", text: "Delete it. It's probably another phishing email.",
          result: "You delete it. Being suspicious of everything feels safe.",
          next: [{ ifFlag: "gave_password", go: "ch3_hacked" }, { ifFlag: "malware", go: "ch3_hacked" }, { go: "ch3_shaky" }],
        },
      ],
    },

    ch3_hacked: {
      title: "Locked out",
      ending: {
        grade: "BAD",
        text: "By morning, your account is posting crypto 'giveaways' and messaging your followers for their login codes. Just like Riya's did.",
        extra: [
          { ifFlag: "malware", text: "The fake offer letter from Wednesday was a password stealer. It handed over everything you typed." },
          { ifFlag: "gave_password", text: "The fake appeal page had your password. The login code was the last piece they needed." },
        ],
        lessons: [
          "A login code is the last lock on your account. Never send it to anyone, even a friend.",
          "When a friend asks for something odd, call them on their real number.",
          "Use the app's 'hacked account' recovery and warn your followers from another account.",
        ],
      },
    },
    ch3_shaky: {
      title: "Still standing, barely",
      ending: {
        grade: "MIXED",
        text: "Your account survived the night, but you're one leaked password away from losing it.",
        lessons: [
          "Reusing a password means one leak unlocks everything.",
          "2-step verification stops most account takeovers, even when the password leaks.",
          "Real alerts tell you to open the app yourself. Fake ones give you a link.",
        ],
      },
    },
    ch3_fortress: {
      title: "Fortress",
      ending: {
        grade: "BEST",
        text: "New password, 2-step verification on, every other session logged out. Your account is safer than it has ever been.",
        extra: [
          { ifFlag: "called_riya", text: "Riya recovered her account the next day with your help." },
          { ifFlag: "malware", text: "The password-stealing 'offer letter' from Wednesday got nothing useful: the new password lives behind 2-step verification." },
        ],
        lessons: [
          "Not every alert is fake. Check the sender's domain and whether it asks you to click.",
          "Turn on 2-step verification on email, social media and banking apps.",
          "Use a different password for every important account (a password manager helps).",
        ],
      },
    },
  },
};
