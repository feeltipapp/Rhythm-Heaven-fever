/* ============================================================
 *  Rhythm Heaven Fever - micro:bit demake
 *  rhythm.ts - shared engine
 *
 *  One screen for all 50 games, so a player learns it once:
 *
 *    row 0   progress through the song (fills left to right)
 *    row 1   A lane     - a single dot slides in, hit when it lands
 *    row 2   beat pulse (centre pixel) / release bar for holds
 *    row 3   B lane  \
 *    row 4   B lane  /  a 2-pixel tall bar = press B (or A+B)
 *    col 0   the hit line, always lit; it flashes when you are on time
 *
 *  Every note gets a cue tone a moment before it lands, so the
 *  chart can be played by ear as well as by eye.
 *
 *  Written for MakeCode Static TypeScript (pxt-microbit):
 *  plain functions, number arrays, no Set/Map, no regexp,
 *  no async/await, no try/catch.
 * ============================================================ */

// ---------- tones ----------
const TICK = 1047      // count-in
const DING = 1568      // hit / release
const CLICK = 262      // your own press
const OK_TONE = 1319
const MISS_TONE = 165
const HEAVY_CUE = 330
const VOICES: number[] = [880, 988, 1175, 784, 659]

// ---------- grading windows (ms) ----------
const WIN_CLEAN = 90      // musical
const WIN_OK = 160        // early / late
const WIN_LOOSE = 240     // scrapes in
const MATCH_WIN = 240     // how far a press may be from a note

// ---------- recorded button events ----------
let evT: number[] = []
let evC: number[] = []     // 1 = A down, 2 = B down, 3 = A up, 4 = B up
let evDone: number[] = []

// ---------- presses after A+B merging ----------
let prT: number[] = []
let prM: number[] = []     // 1 = A, 2 = B, 3 = A+B
let prUsed: number[] = []
let prSeen = 0
let clsPos = 0

// ---------- notes to play ----------
let tgT: number[] = []
let tgM: number[] = []     // 1 = A tap, 3 = heavy tap
let tgHold: number[] = []  // hold length in ms, 0 = tap
let tgDone: number[] = []  // 0 waiting, 1 hit, 2 missed
let tgErr: number[] = []   // press time - note time
let tgRel: number[] = []   // release time of a hold
let tgPress: number[] = []
let tgWeak: number[] = []  // 1 = hit with the wrong button, partial credit

// ---------- cue tones ----------
let cT: number[] = []
let cF: number[] = []
let cMs: number[] = []
let cDone: number[] = []

// ---------- clock ----------
let origin = 0
let unitMs = 250
let beatMs = 250
let leadMs = 620
let playing = false
let chartStart = 0
let chartTotal = 0
let flashEnd = 0

// ============================================================
//  input
// ============================================================

function installInput() {
    input.onButtonPressed(Button.A, function () {
        rawDown(1)
    })
    input.onButtonPressed(Button.B, function () {
        rawDown(2)
    })
    control.onEvent(EventBusSource.MICROBIT_ID_BUTTON_A, EventBusValue.MICROBIT_BUTTON_EVT_UP, function () {
        rawUp(3)
    })
    control.onEvent(EventBusSource.MICROBIT_ID_BUTTON_B, EventBusValue.MICROBIT_BUTTON_EVT_UP, function () {
        rawUp(4)
    })
}

function rawDown(code: number) {
    evT.push(input.runningTime())
    evC.push(code)
    evDone.push(0)
    if (playing) {
        if (code == 1) {
            music.playTone(CLICK, 8)
        } else {
            music.playTone(CLICK - 80, 8)
        }
    }
}

function rawUp(code: number) {
    evT.push(input.runningTime())
    evC.push(code)
    evDone.push(0)
}

function resetInput() {
    evT = []
    evC = []
    evDone = []
    prT = []
    prM = []
    prUsed = []
    prSeen = 0
    clsPos = 0
}

/* Turn raw A/B events into presses, merging an A and a B that land
 * within 60 ms into one A+B press. Only events older than the caller's
 * limit are classified, so both halves of a pair are always recorded. */
function classifyPressed(limit: number) {
    while (clsPos < evT.length && evT[clsPos] <= limit) {
        let i = clsPos
        let c = evC[i]
        if ((c == 1 || c == 2) && evDone[i] == 0) {
            let other = 3 - c
            let j = i + 1
            let pair = -1
            while (j < evT.length && evT[j] - evT[i] <= 60) {
                if (evC[j] == other && evDone[j] == 0) {
                    pair = j
                    break
                }
                j += 1
            }
            prT.push(evT[i])
            if (pair >= 0) {
                prM.push(3)
                evDone[pair] = 1
            } else {
                prM.push(c)
            }
            prUsed.push(0)
        }
        clsPos = i + 1
    }
}

// ============================================================
//  clock and the step grid
// ============================================================

/* unit = one grid step in ms. */
function beginPlay(unit: number) {
    resetInput()
    resetCues()
    tgT = []
    tgM = []
    tgHold = []
    tgDone = []
    tgErr = []
    tgRel = []
    tgPress = []
    tgWeak = []
    unitMs = unit
    setLead(unit)
    origin = input.runningTime() + 700
    playing = true
    flashEnd = 0
}

function setLead(unit: number) {
    leadMs = Math.round(unit * 4)
    if (leadMs < 400) {
        leadMs = 400
    }
    if (leadMs > 900) {
        leadMs = 900
    }
}

/* Move the grid origin, keeping the recorded input (tempo changes). */
function rebase(unit: number) {
    unitMs = unit
    setLead(unit)
    origin = input.runningTime() + 250
}

function at(step: number): number {
    return origin + Math.round(step * unitMs)
}

function waitTo(t: number) {
    while (input.runningTime() < t) {
        basic.pause(1)
    }
}

/* Four count-in beats on the current grid, big digits 4 3 2 1.
 * Returns the first step after the count-in. */
function countIn(spb: number): number {
    let total = spb * 4
    let s = 0
    let shown = -1
    while (s < total) {
        waitTo(at(s))
        if (s % spb == 0) {
            let n = 4 - s / spb
            if (n != shown) {
                shown = n
                clr()
                drawDigit(1, 0, n)
                music.playTone(TICK, 45)
            }
        }
        s += 1
    }
    return total
}

// ============================================================
//  LEDs
// ============================================================

function clr() {
    basic.clearScreen()
}

function px(x: number, y: number) {
    if (x >= 0 && x < 5 && y >= 0 && y < 5) {
        led.plot(x, y)
    }
}

function upx(x: number, y: number) {
    if (x >= 0 && x < 5 && y >= 0 && y < 5) {
        led.unplot(x, y)
    }
}

/* Row of dots, used for progress and the hold bar. */
function dots(y: number, n: number) {
    let i = 0
    while (i < n && i < 5) {
        px(i, y)
        i += 1
    }
}

/* ---------- 3x5 digits, so nothing has to scroll ---------- */

const FONT5: string[] = [
    "###", "#.#", "#.#", "#.#", "###",   // 0
    ".#.", "##.", ".#.", ".#.", "###",   // 1
    "###", "..#", "###", "#..", "###",   // 2
    "###", "..#", "###", "..#", "###",   // 3
    "#.#", "#.#", "###", "..#", "..#",   // 4
    "###", "#..", "###", "..#", "###",   // 5
    "###", "#..", "###", "#.#", "###",   // 6
    "###", "..#", "..#", "..#", "..#",   // 7
    "###", "#.#", "###", "#.#", "###",   // 8
    "###", "#.#", "###", "..#", "###",   // 9
    ".#.", "#.#", "###", "#.#", "#.#",   // 10 = A
    "##.", "#.#", "##.", "#.#", "##."    // 11 = B
]

function drawRowAt(x0: number, y: number, r: string) {
    let i = 0
    while (i < 3 && i < r.length) {
        if (r.charAt(i) == "#") {
            px(x0 + i, y)
        }
        i += 1
    }
}

function drawDigit(x0: number, y0: number, d: number) {
    let y = 0
    while (y < 5) {
        drawRowAt(x0, y0 + y, FONT5[d * 5 + y])
        y += 1
    }
}

/* 1..10 across five columns; 10 is a narrow 1 next to a 0. */
function drawNumber(x0: number, n: number) {
    if (n < 10) {
        drawDigit(x0, 0, n)
    } else {
        px(x0, 0)
        px(x0, 1)
        px(x0, 2)
        px(x0, 3)
        px(x0, 4)
        drawDigit(x0 + 1, 0, 0)
    }
}

// ============================================================
//  cues
// ============================================================

function resetCues() {
    cT = []
    cF = []
    cMs = []
    cDone = []
}

function addCue(step: number, freq: number, ms: number, unit: number) {
    cT.push(origin + Math.round(step * unit))
    cF.push(freq)
    cMs.push(ms)
    cDone.push(0)
}

function playCues(now: number) {
    let i = 0
    while (i < cT.length) {
        if (cDone[i] == 0 && cT[i] <= now) {
            cDone[i] = 1
            if (now - cT[i] < 150) {
                music.playTone(cF[i], cMs[i])
            }
        }
        i += 1
    }
}

// ============================================================
//  charts: a string of steps, one character per grid step
//
//    .  nothing        a  A tap        h  heavy tap (B / A+B)
//    H  hold start     r  hold release c  cue tone only
// ============================================================

function addTap(t: number, mask: number) {
    tgT.push(t)
    tgM.push(mask)
    tgHold.push(0)
    tgDone.push(0)
    tgErr.push(0)
    tgRel.push(0)
    tgPress.push(0)
    tgWeak.push(0)
}

function addHold(t: number, ms: number) {
    tgT.push(t)
    tgM.push(3)
    tgHold.push(ms)
    tgDone.push(0)
    tgErr.push(0)
    tgRel.push(0)
    tgPress.push(0)
    tgWeak.push(0)
}

function hasCueBefore(cues: string, step: number): boolean {
    let i = step - 4
    while (i < step) {
        if (i >= 0 && i < cues.length && cues.charAt(i) == "c") {
            return true
        }
        i += 1
    }
    return false
}

function buildPart(hits: string, cues: string, base: number, unit: number, voice: number) {
    // the cue track the chart came with
    let i = 0
    while (i < cues.length) {
        if (cues.charAt(i) == "c") {
            addCue(base + i, VOICES[voice], 30, unit)
        }
        i += 1
    }
    // notes, plus a warning tone for any note that had none
    i = 0
    while (i < hits.length) {
        let ch = hits.charAt(i)
        let heavy = 0
        if (ch == "a") {
            addTap(at(base + i), 1)
        } else if (ch == "h") {
            addTap(at(base + i), 3)
            heavy = 1
        } else if (ch == "H") {
            let j = i + 1
            while (j < hits.length && hits.charAt(j) != "r") {
                j += 1
            }
            if (j < hits.length) {
                addHold(at(base + i), (j - i) * unit)
                addCue(base + j, DING, 40, unit)
            } else {
                addTap(at(base + i), 3)
            }
            heavy = 1
        }
        if (ch == "a" || ch == "h" || ch == "H") {
            if (!hasCueBefore(cues, i)) {
                let p = i - 2
                if (p < 0) {
                    p = i - 1
                }
                if (p >= 0 && p < cues.length && cues.charAt(p) != "c") {
                    if (heavy == 1) {
                        addCue(base + p, HEAVY_CUE, 30, unit)
                    } else {
                        addCue(base + p, VOICES[voice], 25, unit)
                    }
                }
            }
        }
        i += 1
    }
}

/* Plays a chart and grades it.
 * hits/cues: one string per part, units: ms per step, spb: steps per beat. */
function playChart(hits: string[], cues: string[], units: number[], spb: number, voice: number): number {
    beginPlay(units[0])
    beatMs = Math.round(spb * units[0])
    let base = countIn(spb)
    let total = 0
    let p = 0
    while (p < units.length) {
        total = total + hits[p].length * units[p]
        p += 1
    }
    chartStart = at(base)
    chartTotal = total
    p = 0
    let start = base
    while (p < units.length) {
        if (p > 0) {
            resetCues()
            rebase(units[p])
            beatMs = Math.round(spb * units[p])
            start = 0
        }
        buildPart(hits[p], cues[p], start, units[p], voice)
        playSteps(start, start + hits[p].length)
        p += 1
    }
    playing = false
    waitTo(input.runningTime() + 350)
    return finishPlay()
}

/* ============================================================
 *  live judging
 * ============================================================ */

function maskOk(want: number, got: number): boolean {
    if (want == 1) {
        return got == 1
    }
    return got == 3 || got == 2
}

/* The wrong button still counts a little, so a beginner who only ever
 * taps A hears the rhythm and gets credit for it. */
function maskClose(want: number, got: number): boolean {
    if (want == 1) {
        return got != 1
    }
    return got == 1
}

function accPoints(err: number): number {
    let a = Math.abs(err)
    if (a <= WIN_CLEAN) {
        return 1
    }
    if (a <= WIN_OK) {
        return 0.6
    }
    if (a <= WIN_LOOSE) {
        return 0.25
    }
    return 0
}

function hitTone(err: number) {
    let a = Math.abs(err)
    if (a <= WIN_CLEAN) {
        music.playTone(DING, 25)
    } else if (a <= WIN_OK) {
        music.playTone(OK_TONE, 20)
    } else {
        music.playTone(MISS_TONE, 30)
    }
}

function releaseAfter(t: number): number {
    let i = 0
    while (i < evT.length) {
        if (evT[i] > t && (evC[i] == 3 || evC[i] == 4)) {
            return evT[i]
        }
        i += 1
    }
    return -1
}

function judgeLive(now: number) {
    classifyPressed(now - 60)
    while (prSeen < prT.length) {
        let i = prSeen
        prSeen += 1
        let m = prM[i]
        if (m == 2) {
            m = 3      // B on its own is a heavy hit
        }
        /* best = closest note this press could be for; a press on the
         * right button at the same distance always wins over a wrong one. */
        let best = -1
        let bd = 100000
        let weak = 0
        let j = 0
        while (j < tgT.length) {
            if (tgDone[j] == 0) {
                let exact = maskOk(tgM[j], m)
                let close = maskClose(tgM[j], m)
                if (exact || close) {
                    let d = Math.abs(prT[i] - tgT[j])
                    let wk = exact ? 0 : 1
                    if (d < bd || (d == bd && wk < weak)) {
                        bd = d
                        best = j
                        weak = wk
                    }
                }
            }
            j += 1
        }
        if (best >= 0 && bd <= MATCH_WIN) {
            tgDone[best] = 1
            tgErr[best] = prT[i] - tgT[best]
            tgPress[best] = prT[i]
            tgWeak[best] = weak
            prUsed[i] = 1
            flashEnd = now + 80
            hitTone(bd)
        }
    }
    // anything whose window has closed is a miss
    let k = 0
    while (k < tgT.length) {
        if (tgDone[k] == 0 && now > tgT[k] + MATCH_WIN) {
            tgDone[k] = 2
        }
        k += 1
    }
    // pick up releases of holds
    k = 0
    while (k < tgT.length) {
        if (tgHold[k] > 0 && tgDone[k] == 1 && tgRel[k] == 0) {
            let r = releaseAfter(tgPress[k] + 40)
            if (r > 0) {
                tgRel[k] = r
            }
        }
        k += 1
    }
}

function finishPlay(): number {
    judgeLive(input.runningTime())
    let n = tgT.length
    let sum = 0
    let i = 0
    while (i < n) {
        if (tgDone[i] == 1) {
            let g = accPoints(tgErr[i])
            if (tgWeak[i] == 1) {
                g = g * 0.4
            }
            if (tgHold[i] > 0) {
                let rel = tgRel[i]
                if (rel <= 0) {
                    rel = releaseAfter(tgPress[i] + 40)
                }
                let rp = 0
                if (rel > 0) {
                    rp = accPoints(rel - (tgT[i] + tgHold[i]))
                }
                sum = sum + g * 0.5 + rp * 0.5
            } else {
                sum = sum + g
            }
        }
        i += 1
    }
    let extra = 0
    i = 0
    while (i < prT.length) {
        if (prUsed[i] == 0) {
            extra += 1
        }
        i += 1
    }
    let acc = 0
    if (n > 0) {
        acc = sum / n
    }
    let pen = extra * 0.02
    if (pen > 0.15) {
        pen = 0.15
    }
    acc = acc - pen
    if (acc < 0) {
        acc = 0
    }
    if (acc > 1) {
        acc = 1
    }
    return Math.round(acc * 100)
}

// ============================================================
//  the one play screen
// ============================================================

function drawField(now: number) {
    // progress through the song
    let prog = 0
    if (chartTotal > 0) {
        prog = Math.round(5 * (now - chartStart) / chartTotal)
    }
    if (prog < 0) {
        prog = 0
    }
    if (prog > 5) {
        prog = 5
    }
    dots(0, prog)

    // the hit line
    px(0, 1)
    px(0, 3)
    px(0, 4)

    // notes on their way in
    let i = 0
    while (i < tgT.length) {
        if (tgDone[i] == 0) {
            let rem = tgT[i] - now
            if (rem <= leadMs && rem > -40) {
                let x = Math.round(4 * rem / leadMs)
                if (x < 0) {
                    x = 0
                }
                if (x > 4) {
                    x = 4
                }
                if (tgM[i] == 1) {
                    px(x, 1)
                } else {
                    px(x, 3)
                    px(x, 4)
                }
            }
        }
        i += 1
    }

    // hold: the bar shrinks until it is time to let go
    let holding = 0
    i = 0
    while (i < tgT.length) {
        if (tgHold[i] > 0 && tgDone[i] == 1) {
            let end = tgT[i] + tgHold[i]
            let stop = end
            if (tgRel[i] > 0 && tgRel[i] < stop) {
                stop = tgRel[i]
            }
            if (now < stop) {
                let left = Math.round(4 * (end - now) / tgHold[i])
                if (left > 4) {
                    left = 4
                }
                if (left < 0) {
                    left = 0
                }
                dots(2, left)
                holding = 1
            }
        }
        i += 1
    }

    // the beat, right in the middle of the screen
    if (holding == 0) {
        let b = now % beatMs
        if (b < 110) {
            px(2, 2)
        }
    }

    // on time: the whole hit line lights up
    if (now < flashEnd) {
        px(0, 0)
        px(0, 2)
    }
}

/* The clock + drawing loop of one part of a chart. */
function playSteps(base: number, last: number) {
    while ((input.runningTime() - origin) / unitMs < last) {
        let now = input.runningTime()
        playCues(now)
        judgeLive(now)
        clr()
        drawField(now)
        basic.pause(16)
    }
}
