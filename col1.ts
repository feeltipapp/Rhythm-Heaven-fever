/* ============================================================
 *  Column 1 (Set 1)
 *  Hole in One / Screwbot Factory / See-Saw / Double Date + Remix 1
 * ============================================================ */

function nameCol1(idx: number): string {
    if (idx == 0) {
        return "GOLF"
    }
    if (idx == 1) {
        return "SCREWBOT"
    }
    if (idx == 2) {
        return "SEE-SAW"
    }
    if (idx == 3) {
        return "DATE"
    }
    return "REMIX 1"
}

function iconCol1(idx: number) {
    if (idx == 0) {
        showPattern("..###", "..#..", "..#..", "..#..", "..#..")
    } else if (idx == 1) {
        showPattern("#...#", ".#.#.", "#####", ".#.#.", "..#..")
    } else if (idx == 2) {
        showPattern(".....", ".#.#.", ".....", "#####", "..#..")
    } else if (idx == 3) {
        showPattern(".#.#.", "#####", "#####", ".#.#.", "..#..")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol1(idx: number): number {
    if (idx == 0) {
        return golf()
    }
    if (idx == 1) {
        return screwbot()
    }
    if (idx == 2) {
        return seesaw()
    }
    if (idx == 3) {
        return dateGame()
    }
    return remix1()
}

function drawCol1(idx: number, s: number, base: number) {
    if (idx == 0) {
        golfDraw(s)
    } else if (idx == 1) {
        screwDraw(s)
    } else if (idx == 2) {
        seesawDraw(s)
    } else if (idx == 3) {
        dateDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Hole in One (115 BPM) ----------
 * Monkey throws on a two-beat cue, Mandrill on a three-beat count;
 * swing (A) on the beat the ball arrives. */
function golf(): number {
    beginPlay(60000 / 115)
    let base = countIn(1)
    let hits = [4, 8, 12, 16, 20, 24, 28, 32]
    let hard = [0, 0, 0, 1, 0, 1, 0, 0]
    let i = 0
    while (i < hits.length) {
        let h = base + hits[i]
        if (hard[i] == 1) {
            cueNote(h - 3, VOICE1, 40)
            cueNote(h - 2, VOICE2, 40)
            cueNote(h - 1, VOICE3, 55)
        } else {
            cueNote(h - 2, VOICE1, 40)
            cueNote(h - 1, VOICE2, 40)
        }
        note(h, 1, 0)
        i += 1
    }
    return runScene(base, base + 36)
}

function golfDraw(s: number) {
    dots(4, 5)
    blk(0, 2)
    px(1, 1)
    approach(s, 2, 3)
}

/* ---------- Screwbot Factory (105 BPM) ----------
 * Drop the claw (hold A+B) as the robot arrives and let go after the
 * robot's screw count: grey bots 3 beats, white bots 2 beats. */
function screwbot(): number {
    beginPlay(60000 / 105)
    let base = countIn(1)
    let grabs = [4, 10, 16, 22, 28, 34]
    let holdLen = [3, 3, 2, 3, 2, 2]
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
    return runScene(base, base + 40)
}

function screwDraw(s: number) {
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

/* ---------- See-Saw (120 BPM, 140 BPM finish) ----------
 * See lands on the far end, you are launched, and you stomp (A) the
 * moment you come back down: two beats for a high jump, one for a low one. */
function seesaw(): number {
    beginPlay(60000 / 120)
    let base = countIn(1)
    let airs = [2, 2, 2, 1, 1, 1, 2, 2, 1, 1]
    let s = base
    let i = 0
    while (i < airs.length) {
        cueNote(s, THUD, 50)
        note(s + airs[i], 1, 0)
        s += airs[i]
        i += 1
    }
    let end1 = s
    s = base
    while (s < end1) {
        waitStep(s)
        playCuesAt(s)
        clr()
        seesawDraw(s)
        s += 1
    }
    // the fast half of the song
    resetCues()
    hitSteps = []
    rebase(60000 / 140)
    let f = 0
    while (f < 6) {
        cueNote(f, THUD, 45)
        note(f + 1, 1, 0)
        f += 1
    }
    let y = 0
    while (y < 6) {
        waitStep(y)
        playCuesAt(y)
        clr()
        seesawDraw(y)
        y += 1
    }
    playing = false
    waitTo(at(7) + 250)
    return finishPlay()
}

function seesawDraw(s: number) {
    dots(4, 5)
    let h = prevHit(s)
    if (h >= 0 && s - h < 2) {
        blk(3, 2)
        blk(1, 0)
    } else {
        blk(3, 0)
        px(1, 3)
    }
}

/* ---------- Double Date (75 BPM) ----------
 * Kick (A) when the ball arrives: footballs bounce three times, slowly,
 * basketballs twice, soccer balls once. */
function dateGame(): number {
    beginPlay(60000 / 75 / 2)
    let base = countIn(2)
    let arr = [8, 12, 16, 20, 24, 28, 32, 36, 40]
    let kind = [0, 0, 1, 0, 2, 0, 1, 2, 0]
    let i = 0
    while (i < arr.length) {
        let a = base + arr[i]
        if (kind[i] == 0) {
            cueNote(a - 2, THUD, 35)
        } else if (kind[i] == 1) {
            cueNote(a - 4, THUD, 30)
            cueNote(a - 2, THUD, 30)
        } else {
            cueNote(a - 6, THUD, 25)
            cueNote(a - 4, THUD, 25)
            cueNote(a - 2, THUD, 25)
        }
        note(a, 1, 0)
        i += 1
    }
    return runScene(base, base + 44)
}

function dateDraw(s: number) {
    blk(0, 3)
    px(3, 0)
    px(4, 0)
    approach(s, 2, 6)
}

/* ---------- Remix 1 (130 BPM) ----------
 * Original order: Hole in One, Screwbot, Double Date, See-Saw, ... */
function remix1(): number {
    let segs = [K_GOLF, K_SCREW, K_DATE, K_SEESAW, K_SCREW, K_GOLF, K_SCREW, K_DATE, K_GOLF, K_SEESAW, K_DATE, K_SEESAW, K_DATE, K_GOLF, K_DATE, K_SEESAW, K_DATE, K_GOLF, K_DATE]
    return runRemix(130, segs, 2)
}
