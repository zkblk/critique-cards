# Critique Cards

88 questions to ask before you accept a design. Yours, a teammate's or an AI's.

A small, free web app: a deck of open questions for design critique. Draw a card, read it aloud, let the author answer. Keep the questions that opened something up and take them with you as notes, or as a prompt for your AI assistant.

## Who it is for

- Designers reviewing their own or each other's work.
- Engineers and product people who have to judge a design without design training.
- Anyone about to ship something a model made. AI hands you a finished-looking design in a minute, and nobody asks it why.

## When to use it

| Stage | The work looks like | Suits in the deck |
| --- | --- | --- |
| Framing | A brief, no design yet | Purpose, People, Evidence, Reflection |
| Exploring | Sketches, concepts, first AI drafts | Purpose, People, Landscape, Clarity, Emotion, Reflection, AI |
| Refining | Detailed design or a prototype | Evidence, Clarity, Behaviour, Emotion, Time, Responsibility, Reflection, AI |
| Shipping | Before handoff or release, and after | Evidence, Behaviour, Time, Responsibility, Reflection, AI |

## How to play

1. Pick where the work is. The deck narrows to the questions that fit.
2. Tap the deck to turn over a random card.
3. Read it aloud. The author answers. Two minutes per card is plenty.
4. Keep or pass. Swipe right or left, use the buttons, or the arrow keys.
5. Open Kept. Copy the list, or copy it as an AI prompt.

Alone, three cards before you call something done is a good habit.

## The deck

11 suits, 8 questions each. The full list is in [docs/questions.md](docs/questions.md). The data lives in `cards.js`.

## Run it locally

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Put it on GitHub Pages

1. Push this folder to a public repository.
2. In the repository open Settings, Pages.
3. Source: Deploy from a branch. Branch: `main`, folder `/ (root)`.

## Files

- `index.html`: page and the two sheets (About, Kept)
- `styles.css`: mesh gradient, film grain, card, flip, shine
- `cards.js`: stages, suits and all questions
- `app.js`: drawing, swiping, keeping, copying
- `docs/questions.md`: the deck as a readable list

## Credits

Made in Gothenburg by [zkblk](https://zkblk.xyz).

Inspired by Design Critique Cards by David de Léon. His Design Feedback Handbook is the book to read on giving and receiving design feedback. All questions in this deck are written for this project.

## License

Code: MIT. Questions: CC BY 4.0. See [LICENSE](LICENSE).
