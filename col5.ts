/* ============================================================
 *  Column 5 (Set 5)
 *  Catch of the Day / Flipper-Flop / Exhibition Match / Flock Step + Remix 5
 * ============================================================ */

function nameCol5(idx: number): string {
    if (idx == 0) {
        return "CATCH"
    }
    if (idx == 1) {
        return "FLIPPER-FLOP"
    }
    if (idx == 2) {
        return "BATTER"
    }
    if (idx == 3) {
        return "FLOCK STEP"
    }
    return "REMIX 5"
}

function iconCol5(idx: number) {
    if (idx == 0) {
        showPattern("....#", ".###.", "#.#.#", ".###.", ".....")
    } else if (idx == 1) {
        showPattern(".....", ".###.", "#####", ".#.#.", ".....")
    } else if (idx == 2) {
        showPattern(".....", ".#...", "###..", ".#...", "#####")
    } else if (idx == 3) {
        showPattern(".#.#.", "#.#..", ".#.#.", "#.#..", ".#.#.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol5(idx: number): number {
    if (idx == 0) {
        return catchOfDay()
    }
    if (idx == 1) {
        return flipperFlop()
    }
    if (idx == 2) {
        return exhibitionMatch()
    }
    if (idx == 3) {
        return flockStep()
    }
    return remix5()
}

function drawCol5(idx: number, s: number, base: number) {
    if (idx == 0) {
        catchDraw(s)
    } else if (idx == 1) {
        flipDraw(s)
    } else if (idx == 2) {
        matchDraw(s)
    } else if (idx == 3) {
        flockDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Catch of the Day (110 BPM) ----------
 * Quicknibble takes two nibbles then bites; Pausegill takes three fast
 * nibbles, waits a beat, then bites; Threefish licks four times, waits
 * three beats and bites on the offbeat. Strike (A) on the bite. */
function catchOfDay(): number {
    beginPlay(60000 / 110 / 2)
    let base = countIn(2)
    // quick nibbler
    let b = 3
    cueNote(base + b * 2, THUD, 30)
    cueNote(base + (b + 1) * 2, THUD, 30)
    note(base + (b + 2) * 2, 1, 0)
    // pausegill
    b = 8
    cueNote(base + b * 2, TOCK, 25)
    cueNote(base + b * 2 + 1, TOCK, 25)
    cueNote(base + (b + 1) * 2, TOCK, 25)
    note(base + (b + 3) * 2, 1, 0)
    // quick nibbler
    b = 13
    cueNote(base + b * 2, THUD, 30)
    cueNote(base + (b + 1) * 2, THUD, 30)
    note(base + (b + 2) * 2, 1, 0)
    // threefish
    b = 18
    cueNote(base + b * 2, DING, 20)
    cueNote(base + b * 2 + 1, DING, 20)
    cueNote(base + (b + 1) * 2, DING, 20)
    cueNote(base + (b + 1) * 2 + 1, DING, 20)
    note(base + (b + 4) * 2 + 1, 1, 0)
    // quick nibbler
    b = 25
    cueNote(base + b * 2, THUD, 30)
    cueNote(base + (b + 1) * 2, THUD, 30)
    note(base + (b + 2) * 2, 1, 0)
    // pausegill
    b = 30
    cueNote(base + b * 2, TOCK, 25)
    cueNote(base + b * 2 + 1, TOCK, 25)
    cueNote(base + (b + 1) * 2, TOCK, 25)
    note(base + (b + 3) * 2, 1, 0)
    return runScene(base, base + 38 * 2)
}

function catchDraw(s: number) {
    dots(4, 3)
    px(0, 3)
    approach(s, 2, 5)
}

/* ---------- Flipper-Flop (120 BPM) ----------
 * March with the team (A every beat); the "dink dink dink" cue adds an
 * offbeat, and the captain's roll count is done with A+B. */
function flipperFlop(): number {
    beginPlay(60000 / 120)
    let base = countIn(1)
    let i = 0
    while (i < 8) {
        note(base + 2 + i, 1, 0)
        i += 1
    }
    note(base + 12, 1, 0)
    note(base + 13, 1, 0)
    note(base + 14, 1, 0)
    cueNote(base + 15, VOICE1, 45)
    note(base + 16, 3, 0)
    note(base + 17, 3, 0)
    note(base + 18, 3, 0)
    i = 0
    while (i < 8) {
        note(base + 20 + i, 1, 0)
        i += 1
    }
    return runScene(base, base + 30)
}

function flipDraw(s: number) {
    px(0, 3)
    px(1, 3)
    px(3, 3)
    px(4, 3)
    approach(s, 2, 3)
}

/* ---------- Exhibition Match (110 BPM) ----------
 * The pitcher winds up, the ball hides behind the curtain for five
 * beats, then you swing (A). */
function exhibitionMatch(): number {
    beginPlay(60000 / 110)
    let base = countIn(1)
    let i = 0
    while (i < 5) {
        cueNote(base + 2 + i * 7, TOSS, 40)
        note(base + 7 + i * 7, 1, 0)
        i += 1
    }
    return runScene(base, base + 36)
}

function matchDraw(s: number) {
    px(0, 3)
    px(1, 2)
    px(4, 1)
    approach(s, 2, 5)
}

/* ---------- Flock Step (120 BPM) ----------
 * March with the flock, and when the "tweet ... squawk" cue comes, hold
 * A+B for a beat and let go to flap over the gap. */
function flockStep(): number {
    beginPlay(60000 / 120)
    let base = countIn(1)
    let i = 0
    while (i < 6) {
        note(base + 2 + i, 1, 0)
        i += 1
    }
    cueNote(base + 9, VOICE1, 45)
    cueNote(base + 10, VOICE3, 60)
    note(base + 11, 3, 1)
    i = 0
    while (i < 6) {
        note(base + 13 + i, 1, 0)
        i += 1
    }
    cueNote(base + 20, VOICE1, 45)
    cueNote(base + 21, VOICE3, 60)
    note(base + 22, 3, 1)
    i = 0
    while (i < 4) {
        note(base + 24 + i, 1, 0)
        i += 1
    }
    return runScene(base, base + 31)
}

function flockDraw(s: number) {
    dots(4, 5)
    px(0, 2)
    px(1, 2)
    px(3, 2)
    px(4, 2)
    approach(s, 2, 3)
}

/* ---------- Remix 5 (125 BPM) ----------
 * Original order: Catch of the Day, Exhibition Match, Catch of the Day,
 * Flock Step, ... */
function remix5(): number {
    let segs = [K_CATCH, K_MATCH, K_CATCH, K_FLOCK, K_CATCH, K_MATCH, K_FLIP, K_FLOCK, K_MATCH, K_CATCH, K_FLIP, K_FLOCK, K_CATCH]
    return runRemix(125, segs, 2)
}
