# How the Game Works

SAFE MODE is a static web page: plain HTML, CSS and JavaScript with no framework, no build step and no server. It can be opened straight from disk or hosted anywhere that serves static files (it's on GitHub Pages).

## Files

| File | Role |
|------|------|
| `game/index.html` | Draws the laptop frame and loads the fonts, `story.js` and `engine.js`. |
| `game/story.js` | All content as data (`window.STORY`). See the [Story Writing Guide](STORY_GUIDE.md). |
| `game/engine.js` | Reads `window.STORY` and runs the game. |
| `game/styles.css` | Pixel-art look, using the Sweetie 16 palette and the Press Start 2P and VT323 fonts. |
| `game/audio/` | Call tones and the chapter 3 voice note. |

## Inside `engine.js`

The engine is one self-contained script, split into numbered sections:

1. **Helpers**: DOM shortcuts, HTML escaping, safe `localStorage` access.
2. **Pixel sprites**: icons drawn from 16×16 text grids and turned into images, so there are no image files.
3. **Sound**: small square-wave beeps made with the Web Audio API, with a mute option.
4. **Saved progress**: endings found and choices made, stored in `localStorage` under the story's `meta.id`.
5. **Game state**: player name, stats, flags, inbox and sent messages.
6. **Text formatting**: `{name}` and `\n`.
7–8. **Screens, boot and title screen.**
9. **Chapter cards**: the intro card before each chapter.
10. **Desktop**: the taskbar and the Mail and Messages windows.
11. **Clues**: optional clue notes.
12. **Scenes, decisions and timer**: delivers messages, shows choices, applies effects and picks the next scene.
13. **Pop-ups**: consequence pop-ups, profile cards, call screens and documents.
14. **Endings and flowchart**: the ending screen, lessons, and a map of every path taken and ending still locked.
15. **Keyboard**: 1–9 to choose and Esc to close.
16. **Story checker**: checks `story.js` for broken links and shows a red bar if any are found.
17. **Start**: boots the title screen, or jumps to a scene with `?scene=`.

## Privacy

The game sends nothing anywhere. There is no login, analytics or backend. The only things stored are the player's progress and name, in their own browser's `localStorage`. Clearing site data resets it.
