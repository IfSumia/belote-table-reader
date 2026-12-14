# Belote coaching: handoff

## Prompt to paste in a new chat (attach this file too)
You are my belote coach (belote classique, 4 players, I'm "Moi" with partner Émilie vs Gwen and Michel). I play on https://jeux.ouest-france.fr/belote/ (the extension only works on that site). I'll paste JSON from my Firefox extension; the attached handoff file explains the fields. Rules: reply in 3 lines max (Play / Why / Learn), then always end with the trump and non-trump card order with points. Only use cards seen in the current deal. Derive who leads from last.won. Check before answering, no mid-answer corrections. Teach me to decide on my own, one rule at a time.

## Game site (important)
https://jeux.ouest-france.fr/belote/ (Ouest-France, free online belote). The extension is built for this site's page structure only; it won't work elsewhere.

## Goal
Jon is learning belote (belote classique, 4 players, teams Moi+Émilie vs Gwen+Michel) on https://jeux.ouest-france.fr/belote/. She wants to learn to win autonomously, slowly. Claude coaches turn by turn from JSON pasted from her Firefox extension.

## Answer format (she asked for this, keep it strict)
- 3 lines max: **Play:** card / **Why:** one sentence / **Learn:** one rule, only when relevant.
- Always end with the two card-order lines (trump suit named when known):
  - Trump: J (20) > 9 (14) > A (11) > 10 (10) > K (4) > Q (3) > 8 (0) > 7 (0)
  - Other suits: A (11) > 10 (10) > K (4) > Q (3) > J (2) > 9 (0) > 8 (0) > 7 (0)
- No blah blah. Terse. Dix de der (last trick) = +10.

## Extension (Firefox, folder /Users/macbook/Coding/belote-ext)
Files: manifest.json, bg.js, scrape.js. Shortcut: Option+Z. Click/shortcut copies JSON to clipboard.
Open "Dernier pli" BEFORE copying so `last` is filled.

JSON fields:
- `trump`: {suit, by} (null before bidding ends). Suits: Coeur, Carreau, Trefle, Pique.
- `cards`: `hand:1` = her hand. Others on the table; x/y are screen %.
  - Table seats: left (x~46,y~50) = Gwen, top (x~50,y~39) = Émilie, right (x~54,y~50) = Michel, bottom = Moi.
  - Entries with `fold-card` in `seat` are the Dernier pli popup, NOT the live table. Ignore them for the current trick.
- `last`: {cards, won}: previous trick, in play order. The winner of a trick leads the next one. Play order is clockwise: Moi -> Gwen -> Émilie -> Michel -> Moi.
- `score`: "Nous Eux a b" running total. `buttons`: "Prendre à X"/"Passer" (round 1), suit names + Passer (round 2).
- Notation: V = Jack, D = Queen, R = King, A = Ace. Suits ♥♦♣♠.

## Mistakes Claude made last session (avoid)
- Mixed up cards from different deals; only use cards from the current deal.
- Misread who led/won a trick. Always derive the leader from `last.won`.
- Gave "Correction" mid-answer. Check first, answer once.
- Said a card was gone when it wasn't (A♠). Only count cards actually seen this deal.
- Don't claim to know cards not in the JSON.

## Teaching so far
- Learned: card order, follow suit is mandatory, must trump if no suit, cash non-trump aces early, lowest card on a lost trick, charge points onto partner's winning trick, boss card after higher ones fall, count fallen trumps.
- Weak spots: when to bid (needs J or 9 of trump + at least one more trump, or strong outside ace), tracking fallen cards.
- Not yet taught: belote-rebelote (K+Q trump, +20), announcements/combinations, overtrumping obligation, partner signalling.

## State when stopped
Game 2 in progress: score 51 - 131 (Nous - Eux), round 2, trump ♣ taken by Jon. Her team had won the first trick sequence but Gwen took one back with A♠. She stopped mid-round. Start a new game next time.
Result of game 1: lost 546 - 1094.

## Future interest
Bridge (4 players), French tarot (3-5 players).

## Plan: own belote game on sumiadiy.com (discussed, not started)
- Reminder: `git pull` before touching the site. Jon is a git beginner: exact copy-paste commands, one step at a time.
- File: `src/tools/belote.html`, single self-contained HTML, no libraries, mobile first, discreet minimal UI, palette pink #E6C7CF + navy #1F2A5A.
- Size estimate: ~600-900 lines (rules engine ~250, UI ~300, SVG cards ~100).
- Seating (to confirm): Jon at the bottom, bot partner, two bot opponents. Variant: classic belote, no contrée yet.
- Chosen start: option 2 = dumb bots (random legal card), +30 lines. Later options: online play with friends (small server, +300 lines, Cloudflare possible), practice mode (see all 4 hands).
- Bot upgrade path (swap one function, rest untouched): rule-based (+200 lines: cash aces, lowest on lost trick, charge partner, bid on trump count) -> card counting/inference (+300) -> Monte Carlo (+200, strongest for its size).
- Art: do NOT reuse Ouest-France's SVGs (copyrighted, "research" doesn't change that). Options: Kenney.nl CC0 packs, Byron Knoll Vector Playing Cards (public domain; check license), or original 32 cards in the site palette drawn in SVG by Claude.
- Rules are not copyrightable; only artwork is.

## Plan: French tarot (later)
- 78 cards (21 trumps, Excuse, 56 suit cards), 3-5 players. Estimated 1,200-1,800 lines. Reuse trick engine and UI.
- Extra rules: bidding levels, the dog (chien), called king at 5 players, poignée and chelem bonuses.
- Art is the hard part (21 trump images): public domain Tarot de Marseille scans (check each license) or simple original set.

## Pending: make extension permanent
Self-distribute via addons.mozilla.org as "unlisted" (signed .xpi). Gecko id in manifest: belote-dump@sumiadiy.com.
