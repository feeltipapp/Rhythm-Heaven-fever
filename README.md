# Rhythm Heaven Fever — micro:bit

A playable demake of *Rhythm Heaven Fever* (Wii, 2011) for the BBC micro:bit,
written in MakeCode Static TypeScript. All ten columns of the original game are
adapted — four minigames and one Remix per column — using the 5×5 LED matrix for
the visuals, the speaker/buzzer for the rhythm cues, and the A / B / A+B buttons
as the only controller.

Everything is one MakeCode project. The quickest way in is the GitHub import:
open <https://makecode.microbit.org/#github:feeltipapp/Rhythm-Heaven-fever>
(or **Import → Import from GitHub** and give the repo), sign in with GitHub if
it asks, and the whole project loads ready to build.

From the command line, with the PXT CLI: `pxt target microbit`, then
`pxt install`, then `pxt build` to produce `built/binary.hex`.

### Hardware

Works on the original micro:bit and on the V2. The V2's built-in speaker plays
the cues directly; on a V1, plug headphones or a buzzer into pin 0 (that is the
pin `music` uses by default).

## Controls

| Screen | A | B | A+B | Shake |
| --- | --- | --- | --- | --- |
| Column picker | next column | previous column | enter column | — |
| Game picker | next game | previous game | **play** | back to columns |
| In a game | hit (or shake the tambourine, pump, flip…) | — | heavy hit / hold / pose | — |

In a game, a short low click plays under every press so you can hear your own
timing. Each minigame opens with a four-beat count-in (four LEDs filling in) at
its own tempo, exactly like the original's count-in.

## Ranks

Every target is graded by how close the press (or the release, for holds) is to
the beat: ±55 ms is clean, ±110 ms is early/late, ±180 ms still counts, anything
else is a miss; stray presses cost a little too. The chart is then scored 0–100:

| Score | Rank |
| --- | --- |
| 90–100 | **Superb** |
| 70–89 | **OK** |
| below 70 | **Try Again** |

## Columns

| Column | Minigames | Remix |
| --- | --- | --- |
| 1 | Hole in One, Screwbot Factory, See-Saw, Double Date | Remix 1 |
| 2 | Fork Lifter, Tambourine, Board Meeting, Monkey Watch | Remix 2 |
| 3 | Working Dough, Built to Scale, Air Rally, Figure Fighter | Remix 3 |
| 4 | Ringside, Packing Pests, Micro-Row, Samurai Slice | Remix 4 |
| 5 | Catch of the Day, Flipper-Flop, Exhibition Match, Flock Step | Remix 5 |
| 6 | Launch Party, Donk-Donk, Bossa Nova, Love Rap | Remix 6 |
| 7 | Tap Troupe, Shrimp Shuffle, Cheer Readers, Karate Man | Remix 7 |
| 8 | Samurai Slice 2, Working Dough 2, Built to Scale 2, Double Date 2 | Remix 8 |
| 9 | Love Rap 2, Cheer Readers 2, Hole in One 2, Screwbot Factory 2 | Remix 9 |
| 10 | Figure Fighter 2, Micro-Row 2, Packing Pests 2, Karate Man 2 | Remix 10 |

The ten columns were added one commit at a time, Column 1 first, so the history
reads like the game's own unlock order. Each commit adds a `colN.ts`, bumps
`COLS` in `screens.ts` and adds that column to its dispatch chain.

### Column 1 — Set 1

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Hole in One | 115 BPM | Monkey's two-beat cue, Mandrill's four-beat cue, swing on the ball | Ball rolls in from the right; press **A** as it reaches the golfer. Cue notes: "one, two" / "one, two, hoi!" |
| Screwbot Factory | 105 BPM | Grab with the claw, screw grey bots 3 beats and white bots 2 | Hold **A+B** as the robot arrives, release after the dots run out (3 grey, 2 white). Cue: low thud (grey) or high double beep (white) |
| See-Saw | 120 → 140 BPM | Jump, land and launch your partner; inner/outer jumps take 1 or 2 beats | Press **A** on the landing; the partner's stomp is the cue. Tempo jumps to 140 for the fast half |
| Double Date | 75 BPM | Kick balls away: footballs bounce 3×, basketballs 2×, soccer 1× | Press **A** as the ball reaches you; count the bounce thuds |
| Remix 1 | 130 BPM | Tropical medley of Set 1 | Same four mechanics, in the original game order |

### Column 2 — Set 2

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Fork Lifter | 130 BPM | Peas are flicked from across the table and take three beats to arrive | Skewer with **A** as the pea lands on the fork; singles, eighth-note runs, triple stabs and one hamburger |
| Tambourine | 149 BPM | Simon says: the monkey plays seven notes, you copy them | Shake = **A**, smack = **A+B**; phrases are seven shakes or four shakes and three smacks |
| Board Meeting | 170 BPM | Plan A stops one executive at a time, Plan B stops everyone together after "one, two, three" | Stop the spinning chair with **A** as your turn comes, or a beat after the assistant's count |
| Monkey Watch | 160 BPM | Yellow monkeys on every other beat, the purple pair on two offbeats | **A** for the high-five; the "ooki oo ki ki" cue means two offbeat slaps |
| Remix 2 | 151 BPM | Hard-rock medley of Set 2 | Same four mechanics, in the original game order |

### Column 3 — Set 3

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Working Dough | 125 BPM | Simon says with fuel orbs: small orbs, big brown orbs, phrases of 4–7 | **A** for a small orb, **A+B** for a big one, copying the coworker |
| Built to Scale | 140 → 100 BPM | Take the peg, then launch it into the rolling plates | Take with **A** (twice from the right, once from the left), launch with **A+B**; the factory slows down mid-song |
| Air Rally | 115 BPM | Rally the birdie back every other beat; the cat's "bah-bom bom bom" means wait three beats | Swing **A**; the three-note signal sets up a longer return |
| Figure Fighter | 140 BPM | Pump the doll on each punch: jab, "one-two", "go go go" | **A** on every punch; combos add the offbeat and a third hit |
| Remix 3 | 130 BPM | Kitchen-themed medley of Set 3 | Same four mechanics, in the original game order |

### Column 4 — Set 4

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Ringside | 125 BPM | Answer the reporter, flex twice, pose for the photographers | **A** to nod, **A A** to flex (first hit on the offbeat), **A+B** to pose |
| Packing Pests | 140 BPM | Catch candy, slap spiders away; "double up" throws one candy and two spiders | **A+B** catches the candy on the beat, **A** slaps the spider on the offbeat |
| Micro-Row | 130 BPM | Keep the beat with the other microbes; a bell cue means three strokes | **A** every other beat, three in a row after the cue |
| Samurai Slice | 140 BPM | Slice one spirit with a swing, clear a group with a whirlwind | **A** for singles, hold **A+B** for the whirlwind |
| Remix 4 | 140 BPM | Traditional-Japanese medley of Set 4 | Same four mechanics, in the original game order |

### Column 5 — Set 5

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Catch of the Day | 110 BPM | Three fish with different nibble patterns before they bite | Strike with **A** on the bite: two nibbles (orange), three nibbles and a pause (yellow), four licks and an offbeat bite (blue) |
| Flipper-Flop | 120 BPM | March with the team, then roll on the captain's count | **A** every beat; the roll count is **A+B** presses |
| Exhibition Match | 110 BPM | The pitch disappears behind the curtain for five beats | Swing **A** five beats after the throw |
| Flock Step | 120 BPM | March, then flap over the gap after the "tweet … squawk" cue | **A** to step, hold **A+B** for one beat to jump |
| Remix 5 | 125 BPM | Prehistoric medley of Set 5 | Same four mechanics, in the original game order |

### Column 6 — Set 6

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Launch Party | 120 BPM | Four rockets with four different countdowns | **A** at zero: red counts 3 beats, the popper and bell count fast, the bowling pin makes you wait |
| Donk-Donk | 125 BPM | Two tuning-fork rhythms: "donk-donk" and "deet-deet-daah" | **A** on the beat then the offbeat, or three hits for the second rhythm |
| Bossa Nova | 110 BPM | Bump a cube, then a two-ball string on the other side | **A** on the beat; the right side adds the offbeat |
| Love Rap | 110 BPM | Copy MC Adore's phrase back at her | **A** one beat after each phrase |
| Remix 6 | 130 BPM | Carnival medley of Set 6 | Same four mechanics, in the original game order |

### Column 7 — Set 7

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Tap Troupe | 120 BPM | Tap on the beat, then an alternate rhythm after "re-a-dy!" | **A** to tap; the third tap of "tap, tap, tap!" lands back on the beat |
| Shrimp Shuffle | 120 BPM | "1, 2, 3" hops, "A, B, C" leaps back | **A** on each count, **A+B** on "C"; the "hmm!" cue means wait a beat |
| Cheer Readers | 120 BPM | Flip the book on the last word of each cheer | **A** on the last word, hold **A+B** on "it's" and open on "on!" |
| Karate Man | 130 BPM | Punch pots, "hit 3!", the offbeat "!!" pot, and the barrel combo | **A** per pot, hold **A+B** from "pa" and release on "POW" |
| Remix 7 | 130 BPM | Space medley of Set 7 | Same four mechanics, in the original game order |

### Column 8 — Set 8

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Samurai Slice 2 | 155 BPM | The second version: more spirits, faster, bigger groups | **A** for singles, hold **A+B** for the whirlwind; three group attacks |
| Working Dough 2 | 135 BPM | Shorter phrases, but offbeats in almost every one | **A** / **A+B** orb by orb, with the extra hit between beats |
| Built to Scale 2 | 150 BPM | Three widgets a set, first peg on the offbeat | **A** takes, **A+B** launches, three pegs per set |
| Double Date 2 | 85 BPM | More balls, half of them on the offbeat | **A** as each ball lands, from the bounce cues |
| Remix 8 | 140 BPM | Medley of Set 8 and the earlier games it calls back to | Same mechanics, in the original game order |

### Column 9 — Set 9

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Love Rap 2 | 115 BPM | More commands, faster delivery | **A** right after each phrase, including the short "fo' sho'" |
| Cheer Readers 2 | 135 BPM | The museum cheer, with more flips | **A** per flip, hold **A+B** for the book-open |
| Hole in One 2 | 130 BPM | Faster balls, runs of shots, offbeat Mandrill throws | **A** on the ball; the faster shots come one beat apart |
| Screwbot Factory 2 | 110 BPM | More robots, lights cutting out | Same **A+B** hold and release, more robots; the cue tones carry you when the screen dims |
| Remix 9 | 150 BPM | Medley that calls back to Sets 2, 4, 7 and 9 | Same mechanics, in the original game order |

### Column 10 — Set 10

| Game | Tempo | Original mechanic | On the micro:bit |
| --- | --- | --- | --- |
| Figure Fighter 2 | 150 BPM | The champ's workout: longer combos, a fast one-two | **A** on every punch, including the offbeat jab |
| Micro-Row 2 | 140 BPM | A new double stroke joins the single and triple strokes | **A** on the beat and the offbeat after the "fwoop-fwoop" cue |
| Packing Pests 2 | 150 BPM | Syncopated shift: candy on the offbeat, spider on the beat | **A+B** for the candy, **A** for the spider, with the "!" cue for the double |
| Karate Man 2 | 120 BPM | Slower, longer, more offbeat pots | **A** per pot, hold **A+B** from "pa" to "POW" |
| Remix 10 | 160 BPM | The final remix: every game in the original 31-segment order | Same mechanics, straight through — the last test |

## Files

| File | What is in it |
| --- | --- |
| `rhythm.ts` | Engine: button capture with A+B merging, beat grid, LED/tone helpers, cue lists, targets, grading, `runScene()` |
| `remix.ts` | One four-beat motif per game plus the remix runner, so each Remix reuses its column's mechanics in the original order |
| `screens.ts` | Boot, column/game menu, rank screen, dispatch to the column files |
| `col1.ts` … `col10.ts` | One file per column: that column's four minigames and its Remix |
| `main.ts` | Entry point (keep it last in `pxt.json`'s `files`, so the engine's globals initialise first) |

Static TypeScript only: no `Set`/`Map`, no regexp, no `async/await`, no
`try/catch`. Charts are generated on the fly inside the game loop, so only the
target lists and a few cue tables are held in RAM.

## Research

The column line-up, the mechanics and the remix game orders were verified against
the *Rhythm Heaven Fever* wiki (per-game gameplay and controls) and the
GameFAQs guide by Bazzoka_Kirby (per-game "Order of Games" for Remix 1–10).
Tempos are the published BPM for each game where available.

Sources:

- <https://rhythmheaven.fandom.com/wiki/Rhythm_Heaven_Fever>
- <https://gamefaqs.gamespot.com/wii/609557-rhythm-heaven-fever/faqs/63962>
- <https://makecode.microbit.org/reference/music/play-tone>

*Rhythm Heaven Fever* is © Nintendo / TNX. This is a fan-made rhythm exercise
built for the micro:bit, not a port and not affiliated with Nintendo.
