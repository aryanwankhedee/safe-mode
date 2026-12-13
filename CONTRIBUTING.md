# Contributing

Ideas, fixes and new storylines are welcome.

## Ways to help

- **Report a bug or a confusing moment:** open an issue and say which chapter and scene it happened in (the scene id is handy, see below).
- **Suggest a scam to cover:** open an issue describing the scam, who it targets, and what the safe move is.
- **Write a new storyline:** all content lives in [`game/story.js`](game/story.js). Read the [Story Writing Guide](docs/STORY_GUIDE.md) first.

## Making a change

1. Fork the repository and create a branch.
2. Edit the files in `game/`. There is no build step: open `game/index.html` in a browser to test.
3. Use `game/index.html?scene=SCENE_ID` to jump to the scene you changed, and check there's no red "broken links" bar at the top.
4. Open a pull request describing what you changed and why.

## Writing guidelines

- Keep scams realistic and India-specific (UPI, WhatsApp, Telegram, Aadhaar, 1930, cybercrime.gov.in).
- Make the tempting "careful" choice genuinely tempting. The game teaches that surface checks can be faked.
- Every ending should leave the player with a concrete next step.
- Don't use real brands, companies or people. Use made-up names like the existing ones (GlowUp, Snapgram, Finlytics).
- Leave `archive/` as it is. It's a record of earlier versions.
