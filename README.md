# Rhythm Heaven Fever — micro:bit

A playable demake of *Rhythm Heaven Fever* (Wii, 2011) for the BBC micro:bit,
written in MakeCode TypeScript. All ten columns of the original are here — four
minigames and one Remix each, 50 games in total — drawn on the 5×5 LED matrix,
with the speaker for the rhythm and A / B as the only controller.

## Open it

- **Play it right now:** <https://makecode.microbit.org/_JYPgfxf4H96E> — opens the
  published project with the simulator already running.
- Quickest from the sources: <https://makecode.microbit.org/#github:feeltipapp/Rhythm-Heaven-fever>
  (Import → Import from GitHub, then the repo name).
- Or open <https://makecode.microbit.org/> and import `rhythm-heaven-fever.mkcd`.
- On hardware: press **Download** in MakeCode and drop the `.hex` onto the
  micro:bit's drive.

## Controls

| Where | A | B | A+B | Shake |
| --- | --- | --- | --- | --- |
| Column picker | next column | open the column | also opens | — |
| Game picker | next game | **play** | back to columns | back to columns |
| In a game | ordinary hit | heavy hit / hold | heavy hit / hold | — |

A and B are all you need: **A to look around, B to go.** There is no A+B chord
to learn, and nothing scrolls in the menus — every screen is drawn at once.

## What you see while playing

One screen for all 50 games, so you only learn it once:

```
row 0   #####   progress through the song
row 1   .  .    A lane: one dot slides in from the right
row 2   ..o..   the beat, right in the middle
row 3   ████    B lane: a two-pixel tall bar slides in
row 4   ████    (the same bar, second row)
col 0   #       the hit line — press when the note lands on it
```

- A **single dot** means press **A**. A **two-pixel tall bar** means press **B**
  (or A+B, if that is easier on the device you are holding).
- The hit line is drawn on the left edge. It flashes for a moment when your
  press is on time, and a short tone confirms it.
- Pressing the wrong button still counts a little, so a beginner hears the
  rhythm instead of a zero.
- During a hold, the middle row fills up and shrinks: **let go when it empties.**
- Every note has a cue tone a moment before it lands, so a chart can be played
  by ear as well as by eye.

## Ranks

Each press is graded by how close it is to the note, and holds are graded on
both the grab and the release:

| Error | Credit |
| --- | --- |
| ±90 ms | clean |
| ±160 ms | early / late |
| ±240 ms | scrapes in |
| beyond | miss |

Stray presses cost 2% each, up to 15%. The chart then scores 0–100:
**Superb** at 90+, **OK** at 70+, otherwise **Try Again**. The four count-in
beats before every song are your tempo reference.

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

## Changing a chart

Charts are plain strings in `col1.ts` … `col10.ts`, one character per grid step:

| Character | Meaning |
| --- | --- |
| `.` | rest |
| `a` | A tap (single dot) |
| `h` | heavy tap (B or A+B, two-pixel bar) |
| `H` … `r` | hold from `H` to the matching `r`, graded on grab and release |
| `c` | cue tone on its own |

Each chart is played with `playChart(hits, cues, units, stepsPerBeat, voice)`,
where `units` is the length of one step in milliseconds (give two entries for
the songs that change tempo) and `voice` picks the cue pitch. Adding a note is
as simple as putting an `a` in the string.

## Hardware

Works on the original micro:bit and on the V2. The V2's speaker plays the cues
directly; on a V1 plug headphones or a buzzer into pin 0, the pin `music` uses
by default.
