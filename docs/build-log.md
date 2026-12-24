# Build log

Made with Claude Code. Each stage has its own commit.

## 1. Choosing what to teach

The goal was a beginner's guide for a trip: greetings, directions, trains, bathrooms, menus, convenience stores, restaurants and ski resorts. Numbers, everyday essentials and emergencies were added because the other topics lean on them.

Each lesson separates what you say, what you will hear, and what you need to read. Hearing a cashier's question and producing a phrase are different skills, so they are practised differently.

## 2. Content before code

All Japanese sits in `content.js` as plain lines of text, so phrases can be corrected without touching the game. `check.html` catches missing readings, duplicates and mismatched pieces.

## 3. The game

- **Look:** a station name board with the previous and next stop. It is quiet, and it is something a traveller will really see.
- **No framework or build step:** the files in the repo are the files the browser runs.
- **Conversations:** wrong replies explain what you would have said, since those mistakes teach the most.
- **Writing:** checks shape and stroke count. Real stroke-order checking needs an outside data set and was left out.

## 4. Testing

A script played a full quiz in all 11 lessons and every conversation, at phone width, choosing random answers. It looked for page errors, dead ends and sideways scrolling, and found none. The writing check was tried with a scribble, which it rejected, and with simple characters, which it accepted.

Fixed along the way:

- The coloured band on the name board matched the background, so the board looked cut in half.
- Long vowels such as ū were drawn in a mismatched font. The Latin text now uses Overpass, which has them.

Not tested: real phones, or the more complex characters drawn by hand.
