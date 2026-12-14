/* ============================================================
 *  Column 3 (Set 3)
 *  Working Dough / Built to Scale / Air Rally / Figure Fighter + Remix 3
 * ============================================================ */

function nameCol3(idx: number): string {
    if (idx == 0) {
        return "DOUGH"
    }
    if (idx == 1) {
        return "BUILT TO SCALE"
    }
    if (idx == 2) {
        return "AIR RALLY"
    }
    if (idx == 3) {
        return "FIGHTER"
    }
    return "REMIX 3"
}

function iconCol3(idx: number) {
    if (idx == 0) {
        showPattern(".###.", "#...#", "#####", "#.#.#", ".#.#.")
    } else if (idx == 1) {
        showPattern(".....", ".#.#.", "#####", ".#.#.", "..#..")
    } else if (idx == 2) {
        showPattern("..#..", "#####", ".###.", "..#..", "#...#")
    } else if (idx == 3) {
        showPattern(".###.", "#####", ".#.#.", "#####", ".#.#.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol3(idx: number): number {
    if (idx == 0) {
        return workingDough()
    }
    if (idx == 1) {
        return builtToScale()
    }
    if (idx == 2) {
        return airRally()
    }
    if (idx == 3) {
        return figureFighter()
    }
    return remix3()
}

function drawCol3(idx: number, s: number, base: number) {
    if (idx == 0) {
        doughDraw(s)
    } else if (idx == 1) {
        scaleDraw(s)
    } else if (idx == 2) {
        rallyDraw(s)
    } else if (idx == 3) {
        fighterDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Working Dough (125 BPM) ----------
 * Simon says with fuel orbs: small orbs (A) and big brown orbs (A+B),
 * in phrases of four to seven. */
function workingDough(): number {
    beginPlay(60000 / 125 / 2)
    let base = countIn(2)
    let offs = [0, 2, 4, 6, 0, 2, 4, 6, 8, 0, 1, 2, 3, 4, 5, 0, 2, 4, 6, 8, 10, 12]
    let masks = [1, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 3, 3]
    let ends = [4, 9, 15, 22]
    let roundStart = [0, 20, 40, 60]
    let r = 0
    let i = 0
    while (r < 4) {
        i = r == 0 ? 0 : ends[r - 1]
        while (i < ends[r]) {
            let st = base + roundStart[r] + offs[i]
            if (masks[i] == 3) {
                cueNote(st - 1, THUD, 45)
            } else {
                cueNote(st - 1, HUM, 30)
            }
            note(st, masks[i], 0)
            i += 1
        }
        r += 1
    }
    return runScene(base, base + 78)
}

function doughDraw(s: number) {
    px(0, 3)
    px(1, 3)
    px(3, 1)
    px(4, 1)
    approach(s, 2, 4)
}

/* ---------- Built to Scale (tempo changes) ----------
 * Take the peg with A, then launch it into the plates with A+B. Pegs
 * come in from the right (two takes) or the left (one take). */
function btsSet(st: number, fromLeft: number) {
    cueNote(st, HUM, 40)
    if (fromLeft == 1) {
        note(st + 2, 1, 0)
        note(st + 4, 3, 0)
    } else {
        note(st + 2, 1, 0)
        note(st + 3, 1, 0)
        note(st + 5, 3, 0)
    }
}

function builtToScale(): number {
    beginPlay(60000 / 140 / 2)
    let base = countIn(2)
    btsSet(base, 0)
    btsSet(base + 8 * 2, 1)
    btsSet(base + 16 * 2, 0)
    playSteps(base, base + 24 * 2)
    // the factory slows right down
    resetCues()
    hitSteps = []
    rebase(60000 / 100 / 2)
    btsSet(0, 1)
    btsSet(8 * 2, 0)
    playSteps(0, 24 * 2)
    playing = false
    waitTo(at(25 * 2) + 250)
    return finishPlay()
}

function scaleDraw(s: number) {
    px(0, 4)
    px(1, 4)
    px(2, 4)
    px(3, 4)
    px(4, 4)
    approach(s, 2, 5)
    px(2, 1)
}

/* ---------- Air Rally (115 BPM) ----------
 * Keep the rally going: swing A every other beat, and after the cat's
 * "bah-bom bom bom" wait three beats for the return. */
function airRally(): number {
    beginPlay(60000 / 115)
    let base = countIn(1)
    let i = 0
    while (i < 8) {
        cueNote(base + 2 + i * 2, TOCK, 30)
        note(base + 3 + i * 2, 1, 0)
        i += 1
    }
    cueNote(base + 20, THUD, 45)
    cueNote(base + 21, THUD, 55)
    cueNote(base + 22, THUD, 65)
    note(base + 25, 1, 0)
    i = 0
    while (i < 4) {
        cueNote(base + 27 + i * 2, TOCK, 30)
        note(base + 28 + i * 2, 1, 0)
        i += 1
    }
    return runScene(base, base + 38)
}

function rallyDraw(s: number) {
    px(0, 3)
    px(4, 3)
    approach(s, 2, 4)
}

/* ---------- Figure Fighter (140 BPM) ----------
 * Pump the doll (A) on each punch: a jab, a "one-two", or a fast
 * "go go go". */
function figureFighter(): number {
    beginPlay(60000 / 140 / 2)
    let base = countIn(2)
    let s = base
    let i = 0
    while (i < 3) {
        cueNote(s, VOICE1, 35)
        note(s + 2, 1, 0)
        s += 6
        i += 1
    }
    cueNote(s, VOICE1, 35)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    s += 10
    cueNote(s, VOICE1, 35)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    note(s + 4, 1, 0)
    s += 12
    cueNote(s, VOICE1, 35)
    note(s + 2, 1, 0)
    s += 6
    cueNote(s, VOICE1, 35)
    note(s + 2, 1, 0)
    note(s + 3, 1, 0)
    s += 8
    cueNote(s, VOICE1, 35)
    note(s + 2, 1, 0)
    s += 8
    return runScene(base, s)
}

function fighterDraw(s: number) {
    blk(0, 2)
    px(2, 1)
    px(4, 2)
    approach(s, 2, 4)
}

/* ---------- Remix 3 (130 BPM) ----------
 * Original order: Working Dough, Figure Fighter, Built to Scale... */
function remix3(): number {
    let segs = [K_DOUGH, K_FIGHT, K_SCALE, K_DOUGH, K_FIGHT, K_SCALE, K_FIGHT, K_RALLY, K_FIGHT, K_RALLY, K_FIGHT, K_RALLY, K_FIGHT, K_RALLY, K_DOUGH, K_SCALE, K_DOUGH, K_FIGHT, K_SCALE, K_FIGHT, K_RALLY, K_FIGHT, K_RALLY, K_FIGHT, K_RALLY, K_DOUGH, K_FIGHT, K_SCALE]
    return runRemix(130, segs, 2)
}
