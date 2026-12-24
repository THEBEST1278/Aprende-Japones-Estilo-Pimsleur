# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday polite Japanese (です / ます), Tokyo speech.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Japanese, note in Spanish, parts)`. Japanese inside a
  note is said by the Japanese voice.
- **Gender:** in the Spanish, `{m|f}` changes with the learner, `{>m|f}` with the person they talk to. In the
  Japanese only the names change.
- **Romaji** is not typed by hand: `python tools/make_romaji.py` writes it to `app/romaji.js` (Hepburn, with
  macrons for long vowels). Fix a wrong reading in the `FIX` table of `tools/ja.py`.
- **Check your work:** `node tools/check_course.js` catches duplicates, phrases without romaji, and words
  without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
