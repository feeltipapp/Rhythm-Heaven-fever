/* ============================================================
 *  Column 2 (Set 2)
 *  Fork Lifter / Tambourine / Board Meeting / Monkey Watch + Remix 2
 * ============================================================ */

function nameCol2(idx: number): string {
    if (idx == 0) {
        return "FORK"
    }
    if (idx == 1) {
        return "TAMBOURINE"
    }
    if (idx == 2) {
        return "BOARD"
    }
    if (idx == 3) {
        return "MONKEY WATCH"
    }
    return "REMIX 2"
}

function iconCol2(idx: number) {
    if (idx == 0) {
        showPattern("#.#.#", "#.#.#", "#####", "..#..", "..#..")
    } else if (idx == 1) {
        showPattern(".###.", "#...#", "#...#", "#...#", ".###.")
    } else if (idx == 2) {
        showPattern("#####", "#...#", "#.#.#", "#...#", "#####")
    } else if (idx == 3) {
        showPattern(".###.", "#.#.#", "#####", "#.#.#", ".###.")
    } else {
        showPattern("..#..", ".#.#.", "#####", ".###.", ".#.#.")
    }
}

function playCol2(idx: number): number {
    if (idx == 0) {
        return forkLifter()
    }
    if (idx == 1) {
        return tambourine()
    }
    if (idx == 2) {
        return boardMeeting()
    }
    if (idx == 3) {
        return monkeyWatch()
    }
    return remix2()
}

function drawCol2(idx: number, s: number, base: number) {
    if (idx == 0) {
        forkDraw(s)
    } else if (idx == 1) {
        tambDraw(s)
    } else if (idx == 2) {
        boardDraw(s)
    } else if (idx == 3) {
        watchDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Fork Lifter (130 BPM) ----------
 * Peas are flicked from across the table and take three beats to reach
 * the fork. Skewer (A) as each one arrives; there are single peas,
 * runs of eighth notes, triple stabs and one mini hamburger. */
function forkLifter(): number {
    beginPlay(60000 / 130 / 2)
    let base = countIn(2)
    let arr = [8, 12, 16, 20, 24, 25, 26, 27, 32, 36, 40, 41, 42, 50, 54, 58]
    let i = 0
    while (i < arr.length) {
        let a = base + arr[i]
        cueNote(a - 6, TOSS, 30)
        if (a == base + 50) {
            cueNote(a - 3, HUM, 60)      // the burger is heavier
        }
        note(a, 1, 0)
        i += 1
    }
    return runScene(base, base + 62)
}

function forkDraw(s: number) {
    px(0, 3)
    px(1, 2)
    approach(s, 1, 6)
}

/* ---------- Tambourine (149 BPM) ----------
 * Simon says with the monkey: seven notes per phrase, either seven
 * shakes (A) or four shakes and three smacks (A+B). */
function tambourine(): number {
    beginPlay(60000 / 149 / 2)
    let base = countIn(2)
    let i = 0
    while (i < 4) {
        let st = base + i * 20
        let second = i % 2
        // the monkey plays
        let k = 0
        while (k < 7) {
            let off = k
            if (second == 1 && k >= 4) {
                off = 4 + (k - 4) * 2
            }
            cueNote(st + off, 660, 35)
            k += 1
        }
        cueNote(st + 10, OOK, 70)        // "your turn"
        // you answer
        k = 0
        while (k < 7) {
            let off2 = k
            let mask = 1
            if (second == 1 && k >= 4) {
                off2 = 4 + (k - 4) * 2
                mask = 3
            }
            note(st + 11 + off2, mask, 0)
            k += 1
        }
        i += 1
    }
    return runScene(base, base + 86)
}

function tambDraw(s: number) {
    // the monkey on the right, the tambourine you hold on the left
    px(4, 1)
    px(4, 3)
    px(3, 2)
    px(0, 2)
    approach(s, 2, 4)
}

/* ---------- Board Meeting (170 BPM) ----------
 * Plan A: four executives stop one after another -- yours is the last.
 * Plan B: the assistant counts "one, two, three" and everybody stops
 * together a beat later. Stop with A. */
function boardMeeting(): number {
    beginPlay(60000 / 170 / 4)
    let base = countIn(4)
    let r = 0
    while (r < 4) {
        let st = base + (4 + r * 5) * 4
        cueNote(st, VOICE1, 30)
        cueNote(st + 4, VOICE2, 30)
        cueNote(st + 8, VOICE1, 30)
        note(st + 12, 1, 0)
        r += 1
    }
    let b = base + 24 * 4
    cueNote(b, VOICE1, 40)
    cueNote(b + 4, VOICE2, 40)
    cueNote(b + 8, VOICE3, 55)
    note(b + 12, 1, 0)
    let b2 = base + 31 * 4
    cueNote(b2, VOICE1, 40)
    cueNote(b2 + 4, VOICE2, 40)
    cueNote(b2 + 8, VOICE3, 55)
    note(b2 + 12, 1, 0)
    return runScene(base, base + 40 * 4)
}

function boardDraw(s: number) {
    dots(4, 4)
    dial(s)
    approach(s, 1, 6)
}

/* ---------- Monkey Watch (160 BPM) ----------
 * Yellow monkeys pop out every other beat; the purple pair is cued by
 * "ooki oo ki ki" and has to be slapped on the two offbeats. */
function monkeyWatch(): number {
    beginPlay(60000 / 160 / 2)
    let base = countIn(2)
    let beats = [2, 4, 6, 8, 10, 12, 14]
    let i = 0
    while (i < beats.length) {
        cueNote(base + beats[i] * 2, OOK, 35)
        note(base + beats[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 32, OOK, 60)
    cueNote(base + 33, VOICE3, 45)
    note(base + 35, 1, 0)
    note(base + 37, 1, 0)
    i = 0
    let beats2 = [20, 22, 24]
    while (i < beats2.length) {
        cueNote(base + beats2[i] * 2, OOK, 35)
        note(base + beats2[i] * 2, 1, 0)
        i += 1
    }
    cueNote(base + 52, OOK, 60)
    cueNote(base + 53, VOICE3, 45)
    note(base + 55, 1, 0)
    note(base + 57, 1, 0)
    i = 0
    let beats3 = [30, 32, 34]
    while (i < beats3.length) {
        cueNote(base + beats3[i] * 2, OOK, 35)
        note(base + beats3[i] * 2, 1, 0)
        i += 1
    }
    return runScene(base, base + 72)
}

function watchDraw(s: number) {
    px(1, 0)
    px(2, 0)
    px(3, 0)
    px(0, 1)
    px(4, 1)
    px(0, 3)
    px(4, 3)
    px(1, 4)
    px(2, 4)
    px(3, 4)
    let p = s % 8
    if (p == 0) {
        px(2, 1)
    } else if (p == 1) {
        px(3, 1)
    } else if (p == 2) {
        px(3, 2)
    } else if (p == 3) {
        px(3, 3)
    } else if (p == 4) {
        px(2, 3)
    } else if (p == 5) {
        px(1, 3)
    } else if (p == 6) {
        px(1, 2)
    } else {
        px(1, 1)
    }
    let h = nextHit(s)
    if (h >= 0 && h - s <= 2) {
        px(2, 0)
    }
}

/* ---------- Remix 2 (151 BPM) ----------
 * Original order: Monkey Watch, Fork Lifter, Board Meeting, Tambourine... */
function remix2(): number {
    let segs = [K_WATCH, K_FORK, K_BOARD, K_WATCH, K_BOARD, K_TAMB, K_WATCH, K_FORK, K_BOARD, K_TAMB, K_BOARD, K_WATCH, K_FORK]
    return runRemix(151, segs, 2)
}
