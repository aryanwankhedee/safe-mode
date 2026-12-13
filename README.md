# SAFE MODE 🛡️

**A cyber-safety story game where every click has a consequence.**

SAFE MODE is a browser-based interactive story game that teaches young Indians how to spot and survive the scams that actually reach them: fake brand deals, fake internship offers and hijacked friends' accounts. You play a hostel student on a simulated laptop with working **Mail** and **Messages** apps. Scam messages arrive mixed in with ordinary texts from Mom, Didi, your roommate and your dance crew, and you decide how to reply.

> Built as a Digital Literacy group project at **IIM Bangalore** (Group 4, 2026).

---

## ▶️ Play it

**👉 [Play SAFE MODE online](https://nayrawankhede.github.io/safe-mode/)**

No install, no sign-up, no data collection. It runs entirely in the browser, on a phone or a laptop.

To run it offline, download or clone this repository and open [`game/index.html`](game/index.html) in any modern browser.

A full run of all three chapters takes about **15 minutes**.

---

## 📖 The story

Three chapters, each a chain of 4 to 5 decisions:

| # | Chapter | The scam |
|---|---------|----------|
| 01 | **Going Viral** | Your fest dance reel blows up. A "brand" DMs you a collab that needs a ₹1,499 fee and a login code. |
| 02 | **Offer Season** | An internship offer moves you to Telegram and climbs a fee ladder (deposit, background check) ending in a fake legal notice. |
| 03 | **Papa's in the Hospital** | Your best friend's hijacked WhatsApp sends a UPI QR, an AI-cloned voice note and a request for a WhatsApp code. |

### What makes it different

- **The "careful" choice is often the trap.** Checking the profile, the LinkedIn page, or asking for a contract or a GST invoice can still lower your score, because all of that can be faked. Only checks through a channel the scammer doesn't control actually work.
- **A real AI voice-clone moment.** Chapter 3 plays a voice note cloned from the friend's reels.
- **Hidden Security meter.** Every choice moves a hidden score (starting at 50 each chapter). The final score picks one of **12 graded endings**, from a clean escape to being fully played.
- **Flowchart of your path.** After each ending you can see the paths you took and the endings still locked, which makes it worth replaying.
- **India-specific takeaways** on every ending: call **1930**, report on **cybercrime.gov.in**, lock Aadhaar biometrics with **mAadhaar**, and turn on **WhatsApp two-step verification**.

---

## 🎯 Who it's for

- **Primary:** college students aged 18 to 22 who live on Instagram, WhatsApp, Telegram and LinkedIn, pay by UPI, and are chasing internships, growing a following and managing their own money for the first time.
- **Secondary:** school students (15 to 17) and young professionals (23 to 25).

Read the full [concept note](docs/concept-note/SAFE_MODE_Concept_Note.pdf) for the reasoning behind the design.

---

## 🗂️ Repository structure

```
safe-mode/
├── index.html              # Redirects to game/ (so GitHub Pages works from the root)
├── game/                   # The playable game
│   ├── index.html          # Entry point (called safemode_final.html in the working folder)
│   ├── story.js            # ALL story content: messages, chapters, scenes, choices, endings
│   ├── engine.js           # Runs the story: laptop UI, Mail/Messages apps, scoring, flowchart
│   ├── styles.css          # Pixel-art laptop styling
│   └── audio/              # Call sounds and the voice-note clip
├── docs/
│   ├── FACILITATOR_GUIDE.md  # Running a class session: plan, answer key, discussion questions
│   ├── STORY_GUIDE.md      # Full reference for writing storylines in story.js
│   ├── ARCHITECTURE.md     # How the engine works
│   └── concept-note/       # Project concept note (PDF and DOCX)
├── CHANGELOG.md            # Version history
├── CONTRIBUTING.md         # How to suggest scams, report bugs or add stories
├── LICENSE                 # MIT License
└── archive/                # Earlier versions of the game, kept for reference
    ├── backup-original/
    ├── backup-v2/ … backup-v6/
```

The game is plain HTML, CSS and JavaScript with no build step and no dependencies (fonts load from Google Fonts: *Press Start 2P* and *VT323*).

---

## 📚 Documentation

| Document | For |
|----------|-----|
| [Facilitator Guide](docs/FACILITATOR_GUIDE.md) | Teachers and trainers running SAFE MODE as a 40-minute session (contains spoilers) |
| [Story Writing Guide](docs/STORY_GUIDE.md) | Writing or editing chapters, scenes, messages and endings |
| [How the Game Works](docs/ARCHITECTURE.md) | Developers who want to understand or change the engine |
| [Concept Note](docs/concept-note/SAFE_MODE_Concept_Note.pdf) | The problem, audience and design rationale |
| [Changelog](CHANGELOG.md) | What changed between versions |
| [Contributing](CONTRIBUTING.md) | Suggesting scams, reporting bugs and adding stories |

---

## ✍️ Editing or adding storylines

All content lives in [`game/story.js`](game/story.js). You never need to touch `engine.js` or `styles.css` to add a storyline. The [Story Writing Guide](docs/STORY_GUIDE.md) documents every field. In short:

**Scenes**

| Field | What it does |
|-------|--------------|
| `background` | Everyday mails and texts added quietly when the scene starts (unread, no pop-up). |
| `deliver` | Story messages, each arriving with a notification. |
| `decisionOn` | The message the player answers. |

**Choices**

| Field | What it does |
|-------|--------------|
| `text` | The option button. |
| `reply` | What the player sends (shown as their own bubble or reply). |
| `response` | What comes back: a string, `{ from, body }`, or a list. |
| `result` | The short consequence pop-up. |
| `effects` | Score change, e.g. `{ security: -10 }`. |

**Endings** are picked by the final Security score: 80–100 good · 55–79 close call · 30–54 lesson · 0–29 bad.

**Text tricks:** `{name}` inserts the player's name, `\n` starts a new line.

**Debugging:** a red bar at the top of the game lists any broken links in `story.js`. Open `game/index.html?scene=SCENE_ID` to jump straight to a scene (for example `?scene=l3_qr`).

**Saved progress:** progress is kept in the browser's `localStorage`. Changing `meta.id` in `story.js` resets everyone's saved progress.

---

## 📄 License

Released under the [MIT License](LICENSE). You're free to use, share and adapt SAFE MODE, including for teaching, as long as the license notice is kept.

---

## 👥 Credits

Digital Literacy course, IIM Bangalore · Group 4.

If you or someone you know has lost money to a cyber fraud in India, call **1930** right away or report it at **[cybercrime.gov.in](https://cybercrime.gov.in)**.
