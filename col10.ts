/* ============================================================
 *  Column 10 (Set 10) - the last set
 *  Figure Fighter 2 / Micro-Row 2 / Packing Pests 2 / Karate Man 2
 *  + Remix 10
 * ============================================================ */

function nameCol10(idx: number): string {
    if (idx == 0) {
        return "FIGHT 2"
    }
    if (idx == 1) {
        return "MICRO 2"
    }
    if (idx == 2) {
        return "PESTS 2"
    }
    if (idx == 3) {
        return "KARATE 2"
    }
    return "REMIX 10"
}

function iconCol10(idx: number) {
    if (idx == 0) {
        showPattern("..#..", "#####", "#.#.#", "#####", "#.#.#")
    } else if (idx == 1) {
        showPattern("#.#.#", ".#.#.", "#.#.#", ".#.#.", "#.#.#")
    } else if (idx == 2) {
        showPattern("#...#", "#.#.#", "..#..", "#.#.#", "#...#")
    } else if (idx == 3) {
        showPattern("..#..", ".###.", "#####", "..#..", ".###.")
    } else {
        showPattern("#####", "#.#.#", "#.#.#", "#.#.#", "#####")
    }
}

function playCol10(idx: number): number {
    if (idx == 0) {
        return figureFighter2()
    }
    if (idx == 1) {
        return microRow2()
    }
    if (idx == 2) {
        return packingPests2()
    }
    if (idx == 3) {
        return karateMan2()
    }
    return remix10()
}

function drawCol10(idx: number, s: number, base: number) {
    if (idx == 0) {
        fighter2Draw(s)
    } else if (idx == 1) {
        micro2Draw(s)
    } else if (idx == 2) {
        pests2Draw(s)
    } else if (idx == 3) {
        karate2Draw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Figure Fighter 2 (150 BPM) ----------
 * The champ's workout: longer combos, a fast one-two and an offbeat jab. */
function figureFighter2(): number {
    beginPlay(60000 / 150 / 2)
    let base = countIn(2)
    let s = base
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    s += 6
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    s += 8
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    s += 8
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    note(s + 4, 1, 0)
    s += 10
    cueNote(s, VOICE1, 30)          // offbeat jab
    note(s + 3, 1, 0)
    s += 8
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    s += 8
    cueNote(s, VOICE1, 30)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    note(s + 4, 1, 0)
    s += 8
    return runScene(base, s)
}

function fighter2Draw(s: number) {
    blk(0, 2)
    px(2, 1)
    px(4, 2)
    px(4, 0)
    approach(s, 2, 3)
}

/* ---------- Micro-Row 2 (140 BPM) ----------
 * A new double stroke joins the single strokes and the triple. */
function microRow2(): number {
    beginPlay(60000 / 140 / 2)
    let base = countIn(2)
    note(base + 4, 1, 0)
    note(base + 8, 1, 0)
    cueNote(base + 12, DING, 40)          // "fwoop-fwoop!"
    note(base + 14, 1, 0)
    note(base + 15, 1, 0)
    note(base + 20, 1, 0)
    cueNote(base + 24, DING, 40)
    note(base + 26, 1, 0)
    note(base + 28, 1, 0)
    note(base + 30, 1, 0)
    note(base + 34, 1, 0)
    cueNote(base + 38, DING, 40)
    note(base + 40, 1, 0)
    note(base + 41, 1, 0)
    note(base + 46, 1, 0)
    return runScene(base, base + 50)
}

function micro2Draw(s: number) {
    px(0, 2)
    px(2, 2)
    px(4, 2)
    px(1, 0)
    approach(s, 1, 3)
}

/* ---------- Packing Pests 2 (150 BPM) ----------
 * The syncopated shift: candy lands on the offbeat, the spider on the
 * beat, and the "!" cue swaps them over. */
function packingPests2(): number {
    beginPlay(60000 / 150 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 4) {
        cueNote(base + b * 2, DING, 30)
        note(base + b * 2 + 1, 3, 0)
        note(base + (b + 1) * 2, 1, 0)
        b += 3
        i += 1
    }
    cueNote(base + b * 2, DING, 60)       // "!" cue
    note(base + b * 2 + 1, 3, 0)
    note(base + (b + 1) * 2, 1, 0)
    note(base + (b + 2) * 2, 1, 0)
    b += 4
    i = 0
    while (i < 3) {
        cueNote(base + b * 2, DING, 30)
        note(base + b * 2 + 1, 3, 0)
        note(base + (b + 1) * 2, 1, 0)
        b += 3
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function pests2Draw(s: number) {
    px(0, 2)
    px(1, 3)
    px(4, 0)
    lanes(s, 4)
}

/* ---------- Karate Man 2 (120 BPM) ----------
 * Slower than the first, with more offbeat pots and a longer pause
 * before the barrel combo. */
function karateMan2(): number {
    beginPlay(60000 / 120 / 2)
    let base = countIn(2)
    cueNote(base + 2 * 2, TOSS, 30)
    note(base + 3 * 2, 1, 0)
    cueNote(base + 5 * 2, TOSS, 30)
    note(base + 6 * 2 + 1, 1, 0)
    cueNote(base + 8 * 2, TOSS, 30)
    note(base + 9 * 2, 1, 0)
    cueNote(base + 11 * 2, VOICE3, 45)
    note(base + 12 * 2, 1, 0)
    note(base + 13 * 2, 1, 0)
    note(base + 14 * 2, 1, 0)
    cueNote(base + 17 * 2, TOSS, 30)
    note(base + 18 * 2 + 1, 1, 0)
    cueNote(base + 21 * 2, DING, 45)
    note(base + 22 * 2, 1, 0)
    cueNote(base + 25 * 2, VOICE1, 45)
    note(base + 26 * 2, 3, 2)
    note(base + 29 * 2, 1, 0)
    cueNote(base + 31 * 2, TOSS, 30)
    note(base + 32 * 2, 1, 0)
    note(base + 33 * 2 + 1, 1, 0)
    return runScene(base, base + 35 * 2)
}

function karate2Draw(s: number) {
    blk(0, 2)
    px(1, 0)
    px(4, 4)
    approach(s, 2, 3)
}

/* ---------- Remix 10 (160 BPM) ----------
 * The final remix: thirty-one segments that walk through the whole game,
 * in the original order (Packing Pests, Shrimp Shuffle, Board Meeting,
 * Micro-Row, Double Date, Donk-Donk ... and a Rhythm Test and a Night
 * Walk in the middle). */
function remix10(): number {
    let segs = [K_PESTS, K_SHRIMP, K_BOARD, K_MICRO, K_DATE, K_DONK, K_FORK, K_RALLY, K_CHEER, K_FIGHT, K_SLICE, K_FLOCK, K_SCALE, K_SCREW, K_BOSSA, K_GOLF, K_SEESAW, K_WATCH, K_CATCH, K_MATCH, K_LAUNCH, K_RAP, K_TAMB, K_TAP, K_FLIP, K_KARATE, K_TEST, K_RING, K_DOUGH, K_NIGHT, K_PESTS]
    return runRemix(160, segs, 2)
}
