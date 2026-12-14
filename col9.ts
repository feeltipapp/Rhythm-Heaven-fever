/* ============================================================
 *  Column 9 (Set 9)
 *  Love Rap 2 / Cheer Readers 2 / Hole in One 2 / Screwbot Factory 2
 *  + Remix 9
 * ============================================================ */

function nameCol9(idx: number): string {
    if (idx == 0) {
        return "LOVE RAP 2"
    }
    if (idx == 1) {
        return "CHEER 2"
    }
    if (idx == 2) {
        return "GOLF 2"
    }
    if (idx == 3) {
        return "SCREW 2"
    }
    return "REMIX 9"
}

function iconCol9(idx: number) {
    if (idx == 0) {
        showPattern("..#..", ".###.", "#####", "..#..", ".###.")
    } else if (idx == 1) {
        showPattern("#...#", "#####", "#...#", "#####", ".#.#.")
    } else if (idx == 2) {
        showPattern("..###", "..#..", "..#..", "..#.#", ".##..")
    } else if (idx == 3) {
        showPattern("#...#", "#####", ".#.#.", "#####", "..#..")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol9(idx: number): number {
    if (idx == 0) {
        return loveRap2()
    }
    if (idx == 1) {
        return cheerReaders2()
    }
    if (idx == 2) {
        return holeInOne2()
    }
    if (idx == 3) {
        return screwbot2()
    }
    return remix9()
}

function drawCol9(idx: number, s: number, base: number) {
    if (idx == 0) {
        rap2Draw(s)
    } else if (idx == 1) {
        cheer2Draw(s)
    } else if (idx == 2) {
        golf2Draw(s)
    } else if (idx == 3) {
        screw2Draw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Love Rap 2 (115 BPM) ----------
 * More phrases, thrown at you faster than the first Love Rap. */
function loveRap2(): number {
    beginPlay(60000 / 115 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 6) {
        cueNote(base + b * 2, VOICE1, 40)
        cueNote(base + b * 2 + 1, VOICE2, 30)
        note(base + (b + 2) * 2, 1, 0)
        b += 4
        i += 1
    }
    cueNote(base + b * 2, VOICE1, 40)
    cueNote(base + b * 2 + 1, VOICE2, 40)
    cueNote(base + (b + 1) * 2, VOICE1, 40)
    note(base + (b + 3) * 2, 1, 0)
    b += 5
    cueNote(base + b * 2, VOICE2, 30)
    note(base + b * 2 + 2, 1, 0)
    b += 4
    i = 0
    while (i < 2) {
        cueNote(base + b * 2, VOICE1, 40)
        cueNote(base + b * 2 + 1, VOICE2, 30)
        note(base + (b + 2) * 2, 1, 0)
        b += 4
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function rap2Draw(s: number) {
    px(4, 3)
    px(4, 1)
    px(3, 2)
    px(0, 2)
    approach(s, 2, 3)
}

/* ---------- Cheer Readers 2 (135 BPM) ----------
 * The museum cheer: six flips, then the hold-and-open, then two more. */
function cheerReaders2(): number {
    beginPlay(60000 / 135)
    let base = countIn(1)
    cueNote(base + 1, VOICE1, 30)
    cueNote(base + 2, VOICE2, 30)
    cueNote(base + 3, VOICE3, 40)
    note(base + 4, 1, 0)
    cueNote(base + 5, VOICE1, 30)
    note(base + 6, 1, 0)
    cueNote(base + 7, VOICE2, 30)
    note(base + 8, 1, 0)
    cueNote(base + 9, VOICE3, 40)
    note(base + 10, 1, 0)
    cueNote(base + 11, THUD, 50)
    note(base + 12, 1, 0)
    cueNote(base + 14, VOICE2, 40)
    note(base + 15, 1, 0)
    cueNote(base + 17, VOICE2, 45)         // "OK, it's on!"
    note(base + 18, 3, 1)
    cueNote(base + 21, VOICE1, 35)
    note(base + 22, 1, 0)
    cueNote(base + 24, VOICE3, 40)
    note(base + 25, 1, 0)
    return runScene(base, base + 28)
}

function cheer2Draw(s: number) {
    px(1, 3)
    px(2, 2)
    px(3, 3)
    px(4, 2)
    px(0, 1)
    approach(s, 1, 3)
}

/* ---------- Hole in One 2 (130 BPM) ----------
 * Faster balls, runs of consecutive shots, and Mandrill throws that
 * arrive on the offbeat. */
function holeInOne2(): number {
    beginPlay(60000 / 130 / 2)
    let base = countIn(2)
    let hits = [6, 10, 14, 22, 26, 35, 39, 46, 50]
    let hard = [0, 0, 1, 0, 1, 1, 1, 0, 1]
    let i = 0
    while (i < hits.length) {
        let h = base + hits[i]
        if (hard[i] == 1) {
            cueNote(h - 4, VOICE1, 35)
            cueNote(h - 2, VOICE2, 35)
            cueNote(h - 1, VOICE3, 50)
        } else {
            cueNote(h - 4, VOICE1, 35)
            cueNote(h - 2, VOICE2, 35)
        }
        note(h, 1, 0)
        i += 1
    }
    return runScene(base, base + 54)
}

function golf2Draw(s: number) {
    dots(4, 5)
    blk(0, 2)
    px(1, 1)
    approach(s, 2, 5)
}

/* ---------- Screwbot Factory 2 (110 BPM) ----------
 * The second facility: more robots, and the lights keep cutting out, so
 * the cue tones matter more than the screen. */
function screwbot2(): number {
    beginPlay(60000 / 110)
    let base = countIn(1)
    let grabs = [4, 10, 16, 22, 28, 34, 40]
    let holdLen = [3, 2, 3, 3, 2, 3, 2]
    let i = 0
    while (i < grabs.length) {
        let g = base + grabs[i]
        if (holdLen[i] == 3) {
            cueNote(g - 2, BOT_LOW, 70)
        } else {
            cueNote(g - 2, BOT_HIGH, 35)
            cueNote(g - 1, BOT_HIGH, 35)
        }
        note(g, 3, holdLen[i])
        i += 1
    }
    return runScene(base, base + 46)
}

function screw2Draw(s: number) {
    dots(4, 5)
    approach(s, 3, 5)
    let i = 0
    while (i < hitSteps.length && i < tgHold.length) {
        let hs = Math.round(tgHold[i] / unitMs)
        if (hs > 0 && s >= hitSteps[i] && s - hitSteps[i] <= hs) {
            let left = hs - (s - hitSteps[i])
            let k = 0
            while (k < left) {
                px(4, 3 - k)
                k += 1
            }
            px(2, 2)
            px(3, 2)
        }
        i += 1
    }
}

/* ---------- Remix 9 (150 BPM) ----------
 * Original order: Cheer Readers, Love Rap, Karate Man, Fork Lifter,
 * Screwbot Factory, ... */
function remix9(): number {
    let segs = [K_CHEER, K_RAP, K_KARATE, K_FORK, K_SCREW, K_FORK, K_SCREW, K_BOARD, K_TAMB, K_FORK, K_SCREW, K_FORK, K_GOLF, K_BOARD, K_SCREW, K_CHEER, K_BOARD, K_KARATE, K_CHEER, K_BOARD, K_KARATE, K_RAP, K_RING, K_RAP, K_KARATE]
    return runRemix(150, segs, 2)
}
