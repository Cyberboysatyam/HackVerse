# HackVerse

[Open the academy](https://cyberboysatyam.github.io/HackVerse/) · [Try the first lab](https://cyberboysatyam.github.io/HackVerse/#lab/linux)

HackVerse is a browser-based cybersecurity practice site with 12 short labs across Cyber Foundations, Web Security, Blue Team Operations and Digital Forensics. Five rooms include a capture-the-flag exercise.

## Try a room

Open **Linux: First Terminal** and enter `help` to see the simulated commands. Inspect the fictional files, follow the clues and submit your first flag. The terminal has no shell or network access.

## Run locally

Clone the repo, then run the following from the project root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/ in a browser. No build or API keys are required.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Layout, navigation and dialogs |
| `styles.css` | Responsive dashboard and lab styling |
| `content.js` | Lessons, exercises and simulated files |
| `app.js` | Navigation, terminal, grading, mentor and progress |
| `.nojekyll` | Serve the static files directly on GitHub Pages |

## Practice data

Your display name, saved labs and progress stay in the current browser. You can export a progress summary from Settings. The leaderboard uses fictional competitors and the mentor provides built-in lesson hints. Answers are included in the client-side source, so these exercises are designed for self-study.

GitHub Pages serves the root of the main branch.
