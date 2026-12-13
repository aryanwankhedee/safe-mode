# Story Writing Guide

Everything players read lives in [`game/story.js`](../game/story.js). You can add a chapter, rewrite a scene or change scoring without touching `engine.js` or `styles.css`.

The file sets one object, `window.STORY`, with these parts:

```js
window.STORY = {
  meta:     { ... },   // title, default player name, starting inbox
  stats:    { ... },   // the hidden Security meter
  clues:    { ... },   // optional clue notes (unused in the current story)
  messages: { ... },   // every text and email, by id
  chapters: [ ... ],   // the chapter list and where each starts
  scenes:   { ... },   // decisions and endings
};
```

---

## `meta`

| Field | Meaning |
|-------|---------|
| `id` | Save key. **Changing it resets everyone's saved progress.** |
| `title`, `subtitle` | Shown on the title screen. |
| `defaultName` | Player name used if they don't type one. |
| `prefill` | Message ids already in the inbox when the game starts (old chat history). |

## `stats`

```js
security: { label: "Security", start: 50, min: 0, max: 100, icon: "shield", hidden: true }
```

`hidden: true` keeps the score off screen.

---

## `messages`

Each message has an id and these fields:

| Field | Meaning |
|-------|---------|
| `app` | `"sms"` (Messages) or `"mail"` (Mail). |
| `from` | Sender name, or the chat/group name for texts. |
| `address` | Email address (mail only). |
| `subject` | Email subject (mail only). |
| `time` | Timestamp shown, e.g. `"Thu 8:15 PM"`. |
| `body` | The text. Use `{name}` for the player's name and `\n` for a new line. |
| `mine: true` | Shown as sent by the player. |
| `read: true` | Already read (no unread badge). |
| `attach` | An attachment (see below). |

**Attachments** (`attach.kind`):

- `"pdf"`: a document with `label`, `pages`, `letterhead`, `title`, `lines`, `sign`, `stamp`.
- `"qr"`: a UPI QR code with `label`, `seed` and `lines`.
- `"voice"`: a voice note with `audio` (a file in `game/audio/`) and `length`.

---

## `chapters`

```js
{ id: "ch1", number: "01", title: "Going Viral", resetStats: true, day: "Sat",
  time: "Saturday · 9:15 PM", intro: "Your dance reel ...", start: "l1_dm" }
```

`resetStats: true` puts Security back to its start value. `start` is the first scene id.

---

## `scenes`

A **decision scene**:

| Field | Meaning |
|-------|---------|
| `title`, `time` | Shown at the top of the decision. |
| `narration` | A short line setting up the moment. |
| `background` | Message ids added quietly (unread, no pop-up). |
| `deliver` | Message ids that arrive with a notification. |
| `decisionOn` | The message the player is replying to. |
| `timer` | Optional countdown for the decision. |
| `choices` | The options (below). |

Each **choice**:

| Field | Meaning |
|-------|---------|
| `id` | Unique within the scene (used for the flowchart). |
| `text` | The option button. |
| `reply` | What the player sends. |
| `response` | What comes back: a string, `{ from, body }`, or a list of either. |
| `result` | The short consequence pop-up. |
| `effects` | Score change, e.g. `{ security: -10 }`. |
| `next` | The next scene id, or a list of conditions (below). |
| `card` | A profile card shown in the pop-up (avatar, name, handle, stats, bio, lines). |
| `preview` | A call screen shown in the pop-up, with optional `audio`. |
| `setFlags` | Flags to remember, e.g. `["paid"]`. |
| `needsFlag` | Only show this choice if the flag is set. |

**Branching with `next`:**

```js
next: [
  { ifFlag: "paid", go: "l2_lesson" },
  { ifStat: { security: 80 }, go: "l2_good" },
  { go: "l2_bad" },
]
```

The first line that matches wins. The helper `byScore(good, close, lesson, bad)` at the top of `story.js` builds the standard score-based ending list.

An **ending scene**:

```js
l1_good: {
  title: "Creator, Not Target",
  ending: {
    grade: "BEST",            // BEST, ACCEPTABLE or BAD
    text: "You kept your money ...",
    lessons: ["Brands pay creators, never the other way round.", "..."],
    nextChapter: "ch2",
  },
},
```

---

## Testing your changes

- Open `game/index.html?scene=SCENE_ID` to jump straight to any scene.
- If `story.js` points to a scene or message that doesn't exist, a **red bar** appears at the top of the game listing the broken links.
- Number keys **1–9** pick a choice and **Esc** closes pop-ups, which makes testing faster.
