# Japanese travel practice

A calm, beginner-level game for learning the Japanese you need on a trip. Each lesson is a stop on a train line.

## What it teaches

| Stop | You learn to |
|---|---|
| Greetings | Say hello, thank you, goodbye and introduce yourself |
| Everyday essentials | Say excuse me, ask for a repeat, read "no entry" and push/pull |
| Numbers and money | Ask prices, count, pay, read price tags |
| Asking directions | Ask where something is and follow the answer |
| Trains and stations | Buy tickets, find exits and platforms, tell train types apart |
| Bathrooms | Ask for one, pick the right door, work the controls |
| At a restaurant | Get a table, order, mention allergies, pay |
| Reading a menu | Recognise ingredients, cooking styles and drinks |
| Convenience stores | Answer the questions a cashier asks |
| Ski resorts | Buy passes, rent gear, read piste signs, get help |
| Emergencies and health | Get help, describe pain, report lost items |

It also has hiragana and katakana charts with quizzes, writing practice, and a searchable phrasebook.

## Run it

There is nothing to install or build. The game itself is `index.html`, `style.css`, `content.js` and `app.js`.

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8347 --bind 127.0.0.1
```

Then open <http://localhost:8347>. The fonts come from Google Fonts, so the first load needs a connection. Without one, the page falls back to your system's fonts.

## How it works

| File | Job |
|---|---|
| `content.js` | Every phrase, sign, conversation, kana row and stroke count |
| `app.js` | Lessons, quizzes, conversations, writing check, saved progress |
| `style.css` | The station-sign look, in light and dark |
| `check.html` | Looks for typing slips in `content.js` |

**Quizzes.** A round has up to 12 items, chosen from the ones you are due to review or know least. Question types are meaning, how to say it, reading, listening and putting a phrase in order. Missed items return at the end of the round.

**Review.** Each item has a level from 0 to 5. A right answer raises it, a wrong one lowers it. Higher levels wait longer before review: 1, 3, 7, then 14 days.

**Audio.** Speech uses a Japanese voice from your browser or operating system. If there is none, listening questions are left out.

**Writing.** The page compares your drawing with a printed character. It measures how much of the shape you covered and how far your lines strayed, then compares the number of strokes. It does not check stroke order or direction.

**Progress.** Saved in your browser's local storage. When the page is hosted as a Claude artifact, progress is also saved to the viewer's account there.

## Add a phrase

Add a line to a lesson in `content.js`:

```
切符 売り場 は どこ ですか。;きっぷうりばはどこですか;Kippu uriba wa doko desu_ka;Where is the ticket office?;
```

The fields are Japanese, kana reading, romaji, English and an optional note. Spaces mark the tiles for the word-order exercise, so the Japanese and romaji need the same number of pieces. Use `_` for a space inside one piece, and start the line with `<` for something staff say to you. Then open `check.html`.

## Build log

See [docs/build-log.md](docs/build-log.md) for how it was made and why.

## Known limits

- The Japanese was written with an AI assistant and has not been reviewed by a native speaker.
- Computer voices can misread a word or flatten its pitch.
