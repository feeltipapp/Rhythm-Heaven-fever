/* ============================================================
 *  Column 8 (Set 8)
 *  Samurai Slice 2 / Working Dough 2 / Built to Scale 2 / Double Date 2
 *  + Remix 8
 *
 *  The second versions keep the original mechanics and add speed,
 *  offbeats and longer runs, as in Rhythm Heaven Fever.
 * ============================================================ */

function nameCol8(idx: number): string {
    if (idx == 0) {
        return "SLICE 2"
    }
    if (idx == 1) {
        return "DOUGH 2"
    }
    if (idx == 2) {
        return "SCALE 2"
    }
    if (idx == 3) {
        return "DATE 2"
    }
    return "REMIX 8"
}

function iconCol8(idx: number) {
    if (idx == 0) {
        showPattern("....#", "...#.", "..#..", ".#...", "#####")
    } else if (idx == 1) {
        showPattern(".###.", "#...#", "#####", "#.#.#", "#.#.#")
    } else if (idx == 2) {
        showPattern("#...#", ".#.#.", "..#..", ".#.#.", "#...#")
    } else if (idx == 3) {
        showPattern(".#.#.", "#####", "#####", ".#.#.", "#.#.#")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol8(idx: number): number {
    if (idx == 0) {
        return samuraiSlice2()
    }
    if (idx == 1) {
        return workingDough2()
    }
    if (idx == 2) {
        return builtToScale2()
    }
    if (idx == 3) {
        return doubleDate2()
    }
    return remix8()
}

function drawCol8(idx: number, s: number, base: number) {
    if (idx == 0) {
        slice2Draw(s)
    } else if (idx == 1) {
        dough2Draw(s)
    } else if (idx == 2) {
        scale2Draw(s)
    } else if (idx == 3) {
        date2Draw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Samurai Slice 2 (155 BPM) ----------
 * More spirits, faster, and bigger groups for the whirlwind. */
function samuraiSlice2(): number {
    beginPlay(60000 / 155 / 2)
    let base = countIn(2)
    let beats = [3, 5, 7, 9, 11]
    let i = 0
    while (i < beats.length) {
        cueNote(base + beats[i] * 2 - 1, TOSS, 25)
        note(base + beats[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 25, TOSS, 45)
    note(base + 27, 3, 3)
    i = 0
    let beats2 = [16, 18, 20]
    while (i < beats2.length) {
        cueNote(base + beats2[i] * 2 - 1, TOSS, 25)
        note(base + beats2[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 43, TOSS, 45)
    note(base + 45, 3, 3)
    i = 0
    let beats3 = [25, 27, 29]
    while (i < beats3.length) {
        cueNote(base + beats3[i] * 2 - 1, TOSS, 25)
        note(base + beats3[i] * 2, 1, 0)
        i += 1
    }
    return runScene(base, base + 62)
}

function slice2Draw(s: number) {
    blk(0, 2)
    px(1, 0)
    approach(s, 1, 3)
    approach(s, 2, 3)
}

/* ---------- Working Dough 2 (135 BPM) ----------
 * Same orbs, shorter phrases, but almost every phrase has an offbeat. */
function workingDough2(): number {
    beginPlay(60000 / 135 / 2)
    let base = countIn(2)
    // phrase 1: small, small (offbeat), big
    cueNote(base + 1, HUM, 30)
    note(base + 2, 1, 0)
    note(base + 3, 1, 0)
    cueNote(base + 5, THUD, 40)
    note(base + 6, 3, 0)
    // phrase 2: small, small, small (offbeat), small
    cueNote(base + 9, HUM, 30)
    note(base + 10, 1, 0)
    note(base + 11, 1, 0)
    note(base + 12, 1, 0)
    note(base + 13, 1, 0)
    // phrase 3: big (offbeat), small, big
    cueNote(base + 17, THUD, 40)
    note(base + 18, 3, 0)
    note(base + 19, 1, 0)
    note(base + 21, 3, 0)
    // phrase 4: four small with an offbeat
    cueNote(base + 23, HUM, 30)
    note(base + 24, 1, 0)
    note(base + 25, 1, 0)
    note(base + 26, 1, 0)
    note(base + 27, 1, 0)
    // phrase 5: small, big, big (offbeat)
    cueNote(base + 30, HUM, 30)
    note(base + 31, 1, 0)
    note(base + 32, 3, 0)
    note(base + 34, 3, 0)
    return runScene(base, base + 38)
}

function dough2Draw(s: number) {
    px(0, 3)
    px(1, 3)
    px(3, 1)
    px(1, 0)
    approach(s, 2, 3)
}

/* ---------- Built to Scale 2 (150 BPM) ----------
 * Three widgets a set now, and the first peg of a set comes in on the
 * offbeat. */
function bts2Set(st: number) {
    cueNote(st, HUM, 35)
    note(st + 1, 1, 0)
    note(st + 3, 1, 0)
    note(st + 4, 1, 0)
    note(st + 6, 3, 0)
}

function builtToScale2(): number {
    beginPlay(60000 / 150 / 2)
    let base = countIn(2)
    bts2Set(base)
    bts2Set(base + 8 * 2)
    bts2Set(base + 16 * 2)
    return runScene(base, base + 26 * 2)
}

function scale2Draw(s: number) {
    px(0, 4)
    px(1, 4)
    px(2, 4)
    px(3, 4)
    px(4, 4)
    approach(s, 2, 4)
}

/* ---------- Double Date 2 (85 BPM) ----------
 * More balls, and half of them land on the offbeat. */
function doubleDate2(): number {
    beginPlay(60000 / 85 / 2)
    let base = countIn(2)
    let arr = [8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38]
    let kind = [0, 1, 0, 1, 2, 0, 1, 2, 0, 1, 0]
    let i = 0
    while (i < arr.length) {
        let a = base + arr[i]
        if (kind[i] == 0) {
            cueNote(a - 2, THUD, 30)
        } else if (kind[i] == 1) {
            cueNote(a - 4, THUD, 25)
            cueNote(a - 2, THUD, 25)
        } else {
            cueNote(a - 6, THUD, 25)
            cueNote(a - 4, THUD, 25)
            cueNote(a - 2, THUD, 25)
        }
        note(a, 1, 0)
        i += 1
    }
    return runScene(base, base + 42)
}

function date2Draw(s: number) {
    blk(0, 3)
    px(4, 0)
    approach(s, 2, 4)
}

/* ---------- Remix 8 (140 BPM) ----------
 * Order of games in the original: Double Date, Working Dough, Built to
 * Scale, Launch Party, Exhibition Match, ... */
function remix8(): number {
    let segs = [K_DATE, K_DOUGH, K_SCALE, K_LAUNCH, K_MATCH, K_DATE, K_DOUGH, K_DATE, K_RALLY, K_DOUGH, K_SLICE, K_SCALE, K_DATE, K_LAUNCH, K_MATCH, K_SLICE, K_SCALE, K_RALLY, K_LAUNCH, K_MATCH, K_DOUGH]
    return runRemix(140, segs, 2)
}
