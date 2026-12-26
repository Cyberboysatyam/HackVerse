# HackVerse Academy

[Open the academy](https://cyberboysatyam.github.io/HackVerse/) · [Story mode](https://cyberboysatyam.github.io/HackVerse/#story) · [Practice labs](https://cyberboysatyam.github.io/HackVerse/#rooms) · [Weekly challenge](https://cyberboysatyam.github.io/HackVerse/#arena/weekly)

Explore a fictional company's operations from IT intern to CISO. A ten-chapter campaign connects short lessons, interactive decisions and a simulated terminal.

## Start playing

Open **First shift**. Enter `help` in the practice terminal, inspect the training files and submit your first flag. The terminal only reads fictional text records and has no real shell. Choose English, Hindi or Hinglish in a room for the briefing or a short translated summary. Exercises are in English.

- 52 practice rooms across 10 learning paths, including 5 capture-the-flag cases and 6 guided simulators.
- Daily and weekly objectives, avatar rewards, revision cards, interview practice and same-device two-player duels and asynchronous link duels across devices.
- Local learning analytics, downloadable portfolios and printable self-study certificates. To save a certificate as PDF, open the downloaded HTML file and use Print.
- Create and share practice rooms from Lab Studio. Shared links contain the entire question and answer. Profile links contain snapshots of the displayed profile and progress. Use fictional names and cases.
- Public community threads use GitHub Issues. Posting a tournament score requires reviewing and submitting an issue on GitHub. The scoreboard reads the 100 latest repository issues on request. Results are self-reported. Tournament weeks use Monday UTC. The GitHub API may rate-limit requests.

## Storage and privacy

Progress is saved on this browser. Switching local learners provides separate records without passwords or access controls. A browser reset or clearing site data can erase all records. Use Settings → Download backup for the current learner before changing devices. Import replaces the active learner. Keep notes and backups private. Previously saved HackVerse progress uses the same storage key on this GitHub Pages origin.

The built-in guide works without a model. Optional English AI questions, quizzes, flashcards and screenshot explanations require an already available browser LanguageModel implementation with appropriate input support. No external AI endpoint or API key is configured. Voice playback depends on browser and system voices. Only attach fictional training material. Verify AI suggestions against the lessons.

The site is static. No paid services, live containers, native APK, external identity service, cloud database or real-time matchmaking are included. All grading happens in the browser. The app is intended for personal practice.

## Run and test

Use a recent Node.js version to run the logic checks.

```sh
node test.cjs
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/ in a browser. The tests use a minimal DOM harness. The site requires no dependency installation. GitHub Pages publishes the root of main. Bump the cache version in sw.js whenever static assets change. The service worker caches core lessons after the first successful load. On supported browsers use Install app or Add to Home screen.

## Files

| File | Purpose |
| --- | --- |
| index.html, styles.css, academy.css | Layout, responsive styles, campaign map |
| content.js, courses.js | Original training data, expanded tracks and translations |
| app.js | Navigation, lab engine, revision scheduler, competitions, portfolio and local tools |
| sw.js, manifest.webmanifest | Offline cache and install metadata |
| icons.js, LICENSE-lucide.txt | Local Lucide icons and license |
| city.webp, icon192.png, icon512.png | Campaign art and application icons |
| test.cjs | Content and logic checks |
