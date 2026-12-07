# LEXICO CHAIN

A word-chain duel against the rain. Pure vanilla JS, one page, zero dependencies,
zero network — open `index.html` in any desktop browser and play.

## The twist

Letters **rain from the sky** into your tray. Build words from your tiles — but
every word must start with the **last letter of your previous word**:

```
SNAKES → SAFE → EMBER → RUST → TIGER → ...
```

Each link in the chain multiplies your score (×1.0 up to ×4.0). Golden tiles are
worth +25 each. Three strikes (tray overflow or a lost letter) end the run early;
the clock (3:30) ends it otherwise.

## How to play

1. Open `index.html` (Chrome / Firefox / any modern browser). No install, no server.
2. Read the how-to-play panel on the start screen, then click START THE RAIN.
3. Letters drop into your tray. When the tray hits 12 tiles, a landing letter
   becomes a strike — so type fast.
4. Type a word (3–8 letters, each tile used once, must be in the embedded
   dictionary) and press Enter. It must chain off your previous word's last letter.
5. Live tile highlighting shows exactly which tiles a valid word would consume
   before you submit. Invalid words shake and cost nothing.

## Scoring

`length × 10 × chain multiplier + 25 per golden tile`

- chain multiplier: ×1.0 first word, +0.5 each link, capped at ×4.0
- golden tiles glow; they are consumed last (plain copies first)

## Files

- `index.html` — the whole game (UI, animations, how-to-play panel)
- `game.js` — pure game logic (no DOM; also loads under Node)
- `words.js` — embedded dictionary, 6,978 common English words (3–8 letters, ~67 KB)
- `test.js` — logic unit tests: `node test.js`

## Test

```
node test.js
```

Covers tile-forming, chain validation, scoring, golden-tile consumption, and
dictionary sanity (size, alphabet coverage, format).


## Badges

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/forcegtw/word-game-lex/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/forcegtw/word-game-lex/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
