/* ============================================================
 *  Column 7 (Set 7)
 *  Tap Troupe / Shrimp Shuffle / Cheer Readers / Karate Man + Remix 7
 * ============================================================ */

function nameCol7(idx: number): string {
    if (idx == 0) {
        return "TAP TROUPE"
    }
    if (idx == 1) {
        return "SHRIMP"
    }
    if (idx == 2) {
        return "CHEER"
    }
    if (idx == 3) {
        return "KARATE MAN"
    }
    return "REMIX 7"
}

function iconCol7(idx: number) {
    if (idx == 0) {
        showPattern(".....", "#####", "#...#", "#####", ".#.#.")
    } else if (idx == 1) {
        showPattern("....#", "#.#.#", ".#.#.", "#.#.#", ".#.#.")
    } else if (idx == 2) {
        showPattern("#...#", "#...#", "#####", ".#.#.", ".#.#.")
    } else if (idx == 3) {
        showPattern("..#..", ".###.", "#.#.#", "..#..", ".###.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol7(idx: number): number {
    if (idx == 0) {
        return tapTroupe()
    }
    if (idx == 1) {
        return shrimpShuffle()
    }
    if (idx == 2) {
        return cheerReaders()
    }
    if (idx == 3) {
        return karateMan()
    }
    return remix7()
}

function drawCol7(idx: number, s: number, base: number) {
    if (idx == 0) {
        tapDraw(s)
    } else if (idx == 1) {
        shrimpDraw(s)
    } else if (idx == 2) {
        cheerDraw(s)
    } else if (idx == 3) {
        karateDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Tap Troupe (120 BPM) ----------
 * Tap on every beat; after "re-a-dy!" the troupe goes to an alternate
 * rhythm, and the last "tap" of "tap, tap, tap!" always lands on the
 * beat again. */
function tapTroupe(): number {
    beginPlay(60000 / 120 / 2)
    let base = countIn(2)
    let i = 0
    while (i < 8) {
        note(base + (2 + i) * 2, 1, 0)
        i += 1
    }
    cueNote(base + 10 * 2, VOICE1, 45)     // "re-a-dy!"
    note(base + 11 * 2, 1, 0)
    note(base + 11 * 2 + 1, 1, 0)
    cueNote(base + 12 * 2, VOICE3, 45)     // "tap, tap, tap!"
    note(base + 13 * 2, 1, 0)
    i = 0
    while (i < 6) {
        note(base + (14 + i) * 2, 1, 0)
        i += 1
    }
    return runScene(base, base + 22 * 2)
}

function tapDraw(s: number) {
    px(0, 3)
    px(2, 3)
    px(4, 3)
    approach(s, 1, 4)
}

/* ---------- Shrimp Shuffle (120 BPM) ----------
 * "1, 2, 3" is a hop forward, "A, B, C" leaps back on the third hit
 * (A+B), and the "ooh-wah-ah... hmm" cue means wait a beat. */
function shrimpShuffle(): number {
    beginPlay(60000 / 120)
    let base = countIn(1)
    note(base + 2, 1, 0)
    note(base + 3, 1, 0)
    note(base + 4, 1, 0)
    cueNote(base + 7, VOICE1, 35)
    cueNote(base + 8, VOICE2, 35)
    note(base + 9, 1, 0)
    cueNote(base + 9, VOICE3, 45)
    note(base + 10, 1, 0)
    note(base + 11, 3, 0)
    cueNote(base + 14, THUD, 60)           // "hmm!"
    note(base + 16, 1, 0)
    note(base + 17, 1, 0)
    note(base + 18, 1, 0)
    note(base + 21, 1, 0)
    note(base + 22, 1, 0)
    note(base + 23, 1, 0)
    return runScene(base, base + 26)
}

function shrimpDraw(s: number) {
    px(0, 3)
    px(2, 3)
    px(4, 3)
    approach(s, 1, 3)
}

/* ---------- Cheer Readers (120 BPM) ----------
 * Flip the book with A on the last word of every cheer; hold A+B on
 * "it's" and open the book on "on!". */
function cheerReaders(): number {
    beginPlay(60000 / 120)
    let base = countIn(1)
    cueNote(base + 1, VOICE1, 35)
    cueNote(base + 2, VOICE2, 35)
    cueNote(base + 3, VOICE3, 45)
    note(base + 4, 1, 0)
    cueNote(base + 5, VOICE1, 30)
    cueNote(base + 7, THUD, 55)            // "bah-BOOM!"
    note(base + 8, 1, 0)
    cueNote(base + 10, VOICE2, 45)         // "OK, it's on!"
    note(base + 11, 3, 1)
    cueNote(base + 14, VOICE1, 40)
    note(base + 15, 1, 0)
    cueNote(base + 18, VOICE3, 45)
    note(base + 19, 1, 0)
    return runScene(base, base + 22)
}

function cheerDraw(s: number) {
    px(1, 3)
    px(2, 2)
    px(3, 3)
    px(4, 2)
    approach(s, 1, 3)
}

/* ---------- Karate Man (130 BPM) ----------
 * Punch the pots with A, three in a row on "hit 3!", the offbeat "!!"
 * pot, and the big combo: hold A+B on "pa" and let go on "POW". */
function karateMan(): number {
    beginPlay(60000 / 130 / 2)
    let base = countIn(2)
    cueNote(base + 2 * 2, TOSS, 30)
    note(base + 3 * 2, 1, 0)
    cueNote(base + 5 * 2, TOSS, 30)
    note(base + 6 * 2, 1, 0)
    cueNote(base + 8 * 2, TOSS, 30)
    note(base + 9 * 2, 1, 0)
    cueNote(base + 11 * 2, VOICE3, 45)     // "hit 3!"
    note(base + 12 * 2, 1, 0)
    note(base + 13 * 2, 1, 0)
    note(base + 14 * 2, 1, 0)
    cueNote(base + 16 * 2, TOSS, 30)       // the "!!" offbeat pot
    note(base + 17 * 2 + 1, 1, 0)
    cueNote(base + 19 * 2, DING, 45)       // lightbulb
    note(base + 20 * 2, 1, 0)
    cueNote(base + 21 * 2, VOICE1, 45)     // "pa-chi-pa-chi-ka-POW!"
    note(base + 22 * 2, 3, 2)
    note(base + 25 * 2, 1, 0)
    note(base + 26 * 2, 1, 0)
    return runScene(base, base + 28 * 2)
}

function karateDraw(s: number) {
    blk(0, 2)
    px(1, 0)
    approach(s, 2, 4)
}

/* ---------- Remix 7 (130 BPM) ----------
 * Original order: Cheer Readers, Karate Man, Cheer Readers, Karate Man,
 * Shrimp Shuffle, Karate Man, Shrimp Shuffle, ... */
function remix7(): number {
    let segs = [K_CHEER, K_KARATE, K_CHEER, K_KARATE, K_SHRIMP, K_KARATE, K_SHRIMP, K_CHEER, K_KARATE, K_CHEER, K_KARATE, K_TAP, K_CHEER, K_TAP, K_CHEER, K_KARATE, K_TAP, K_CHEER]
    return runRemix(130, segs, 2)
}
