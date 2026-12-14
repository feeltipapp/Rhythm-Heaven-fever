/* ============================================================
 *  Column 4 (Set 4)
 *  Ringside / Packing Pests / Micro-Row / Samurai Slice + Remix 4
 * ============================================================ */

function nameCol4(idx: number): string {
    if (idx == 0) {
        return "RINGSIDE"
    }
    if (idx == 1) {
        return "PESTS"
    }
    if (idx == 2) {
        return "MICRO-ROW"
    }
    if (idx == 3) {
        return "SLICE"
    }
    return "REMIX 4"
}

function iconCol4(idx: number) {
    if (idx == 0) {
        showPattern(".###.", "#####", "#.#.#", "#####", ".#.#.")
    } else if (idx == 1) {
        showPattern("#...#", ".#.#.", "..#..", ".#.#.", "#...#")
    } else if (idx == 2) {
        showPattern(".#.#.", "#.#.#", ".#.#.", "#.#.#", ".#.#.")
    } else if (idx == 3) {
        showPattern("....#", "...#.", "..#..", ".#...", "#....")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol4(idx: number): number {
    if (idx == 0) {
        return ringside()
    }
    if (idx == 1) {
        return packingPests()
    }
    if (idx == 2) {
        return microRow()
    }
    if (idx == 3) {
        return samuraiSlice()
    }
    return remix4()
}

function drawCol4(idx: number, s: number, base: number) {
    if (idx == 0) {
        ringDraw(s)
    } else if (idx == 1) {
        pestsDraw(s)
    } else if (idx == 2) {
        microDraw(s)
    } else if (idx == 3) {
        sliceDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Ringside (125 BPM) ----------
 * Answer the reporter with A, flex twice (the first on the offbeat) on
 * "woah, you go, big guy", and pose with A+B for the photographers. */
function ringside(): number {
    beginPlay(60000 / 125 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 3) {
        cueNote(base + b * 2, VOICE2, 45)
        note(base + (b + 1) * 2, 1, 0)
        cueNote(base + (b + 3) * 2, VOICE1, 45)
        note(base + (b + 4) * 2, 1, 0)
        note(base + (b + 4) * 2 + 1, 1, 0)
        cueNote(base + (b + 6) * 2, DING, 45)
        note(base + (b + 7) * 2, 3, 0)
        b += 9
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function ringDraw(s: number) {
    blk(0, 2)
    px(2, 0)
    lanes(s, 4)
}

/* ---------- Packing Pests (140 BPM) ----------
 * Catch the candy with A+B on the beat, slap the spiders away with A
 * on the offbeat. "Double up" throws one candy and two spiders. */
function packingPests(): number {
    beginPlay(60000 / 140 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 4) {
        cueNote(base + b * 2, DING, 40)
        note(base + (b + 1) * 2, 3, 0)
        cueNote(base + (b + 1) * 2 + 1, VOICE3, 30)
        note(base + (b + 2) * 2 + 1, 1, 0)
        b += 4
        i += 1
    }
    cueNote(base + b * 2, DING, 60)
    note(base + (b + 1) * 2, 3, 0)
    note(base + (b + 1) * 2 + 1, 1, 0)
    note(base + (b + 2) * 2 + 1, 1, 0)
    b += 5
    i = 0
    while (i < 2) {
        cueNote(base + b * 2, DING, 40)
        note(base + (b + 1) * 2, 3, 0)
        cueNote(base + (b + 1) * 2 + 1, VOICE3, 30)
        note(base + (b + 2) * 2 + 1, 1, 0)
        b += 4
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function pestsDraw(s: number) {
    px(0, 2)
    px(1, 3)
    px(4, 0)
    lanes(s, 4)
}

/* ---------- Micro-Row (130 BPM) ----------
 * Swim with the crowd every other beat; the bell cue means three
 * strokes in a row. */
function microRow(): number {
    beginPlay(60000 / 130 / 2)
    let base = countIn(2)
    let beats = [2, 4, 6, 8]
    let i = 0
    while (i < beats.length) {
        cueNote(base + beats[i] * 2, TOCK, 30)
        note(base + beats[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 20, DING, 45)
    note(base + 22, 1, 0)
    note(base + 24, 1, 0)
    note(base + 26, 1, 0)
    i = 0
    let beats2 = [15, 17, 19]
    while (i < beats2.length) {
        cueNote(base + beats2[i] * 2, TOCK, 30)
        note(base + beats2[i] * 2, 1, 0)
        i += 1
    }
    return runScene(base, base + 42)
}

function microDraw(s: number) {
    px(0, 2)
    px(2, 2)
    px(4, 2)
    approach(s, 1, 4)
}

/* ---------- Samurai Slice (140 BPM) ----------
 * Slice single spirits with A; hold A+B for the whirlwind that clears a
 * whole group. */
function samuraiSlice(): number {
    beginPlay(60000 / 140 / 2)
    let base = countIn(2)
    let beats = [3, 6, 9]
    let i = 0
    while (i < beats.length) {
        cueNote(base + beats[i] * 2 - 1, TOSS, 30)
        note(base + beats[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 22, TOSS, 45)
    note(base + 24, 3, 3)
    i = 0
    let beats2 = [16, 18]
    while (i < beats2.length) {
        cueNote(base + beats2[i] * 2 - 1, TOSS, 30)
        note(base + beats2[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 41, TOSS, 45)
    note(base + 43, 3, 3)
    return runScene(base, base + 50)
}

function sliceDraw(s: number) {
    blk(0, 2)
    px(1, 0)
    approach(s, 2, 4)
}

/* ---------- Remix 4 (140 BPM) ----------
 * Original order: Samurai Slice, Ringside, Samurai Slice, Ringside,
 * Micro-Row, Packing Pests, ... */
function remix4(): number {
    let segs = [K_SLICE, K_RING, K_SLICE, K_RING, K_MICRO, K_PESTS, K_RING, K_PESTS, K_SLICE, K_RING, K_SLICE, K_RING, K_SLICE, K_RING, K_SLICE, K_MICRO, K_SLICE, K_RING, K_PESTS, K_RING, K_PESTS, K_SLICE]
    return runRemix(140, segs, 2)
}
