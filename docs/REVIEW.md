# Checking the Japanese (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the Japanese is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-Japanese-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would people in Japan actually say it this way?** The course teaches everyday polite Japanese (です / ます).
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The romaji** in [app/romaji.js](../app/romaji.js): the reading of every kanji, long vowels (*ō*, *ū*), the
   small っ, and particles written as said (*wa*, *e*, *o*).
4. **The computer voice.** Listen in the app: if a voice reads a kanji wrong or puts a word's pitch in the wrong
   place, note it. Your recording (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `python tools/make_romaji.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`. A wrong reading is fixed in the `FIX` table of `tools/ja.py`, a wrong pitch in
its `PITCH_FIX` table.

Also worth a look: the kana in [app/letters.js](../app/letters.js) and how each sound is compared with Spanish,
the pitch page and the sound pairs in [app/tones.js](../app/tones.js), the new sentences in
[app/drills.js](../app/drills.js), the kanji stories in [app/etymology.js](../app/etymology.js), the songs in
[app/songs.js](../app/songs.js) and the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `bill` | お会計をお願いします: or お勘定 / just すみません and a gesture? |
| `eat-here` | 店内でお願いします: what people say at the counter? Or こちらで食べます? |
| `bag` | 袋は要りますか？: what cashiers actually ask? (袋はご利用ですか？) |
| `wifi`, `wifi-password` | Wi-Fi, said *waifai*: fine? |
| `thirsty` | のどがかわきました: natural, or のどがかわいた in speech? |
| `bored` | 退屈です: natural for "estoy aburrido", or つまらない? |
| `is-there` | 田中さんはいらっしゃいますか？ on the phone: right level of politeness? |
| `late` | 遅れてすみません: natural? |
| `numbers` (new sentences) | 二十歳です: the voices say *nijussai* or *hatachi*? Which should learners hear? |
| `pitch` | The pitch pairs: 箸 / 橋 / 端, 柿 / 牡蠣, 酒 / 鮭, 着る / 切る, 帰る / 変える: are the patterns right in Tokyo speech? |
| `psalm` | Psalm 23:1–2 from the Meiji translation (1887), in modern kana: please check against your Bible. |
