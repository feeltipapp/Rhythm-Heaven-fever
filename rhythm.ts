/* ============================================================
 *  Rhythm Heaven Fever - micro:bit demake
 *  rhythm.ts - shared engine
 *
 *  Button capture, beat clock, LED/tone helpers, cue lists,
 *  target lists and the Superb / OK / Try Again grading.
 *
 *  Written for MakeCode Static TypeScript (pxt-microbit):
 *  plain functions, number arrays, no Set/Map, no regexp,
 *  no async/await, no try/catch.
 * ============================================================ */

// ---------- sound palette ----------
const TICK = 1047      // count-in tick
const TOCK = 784
const VOICE1 = 880     // "one"
const VOICE2 = 988     // "two"
const VOICE3 = 1175    // "hoi!"
const TOSS = 660
const THUD = 196       // bounce / stomp / clap
const OOK = 587        // monkey
const BOT_LOW = 233    // grey screwbot
const BOT_HIGH = 1319  // white screwbot
const DING = 1568
const HUM = 330

// ---------- recorded button events ----------
let evT: number[] = []
let evC: number[] = []     // 1 = A down, 2 = B down, 3 = A up, 4 = B up
let evDone: number[] = []

// ---------- presses after A+B merging ----------
let prT: number[] = []
let prM: number[] = []     // 1 = A, 2 = B, 3 = A+B
let prUsed: number[] = []
let clsPos = 0

// ---------- things the player has to hit ----------
let tgT: number[] = []
let tgM: number[] = []
let tgHold: number[] = []

// absolute grid step of every target, ascending (for the animations)
let hitSteps: number[] = []

// ---------- cue tones scheduled on the step grid ----------
let cStep: number[] = []
let cFreq: number[] = []
let cMs: number[] = []

// ---------- clock ----------
let origin = 0
let unitMs = 250
let playing = false

// which entry of the menu is running (column * 5 + index)
let curGame = 0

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
    if (playing && code == 1) {
        music.playTone(523, 18)   // light tap feedback on every press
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
    clsPos = 0
}

/* Turn raw A/B events into presses, merging an A and a B that land
 * within 50 ms into a single A+B press. Only events older than the
 * caller's limit are classified, so a merge decision always has both
 * halves of the pair recorded already. */
function classifyPressed(limit: number) {
    while (clsPos < evT.length && evT[clsPos] <= limit) {
        let i = clsPos
        let c = evC[i]
        if ((c == 1 || c == 2) && evDone[i] == 0) {
            let other = 3 - c
            let j = i + 1
            let pair = -1
            while (j < evT.length && evT[j] - evT[i] <= 50) {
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

/* unit = one grid step in ms (a beat, half beat or quarter beat). */
function beginPlay(unit: number) {
    resetInput()
    resetCues()
    tgT = []
    tgM = []
    tgHold = []
    hitSteps = []
    unitMs = unit
    origin = input.runningTime() + 900
    playing = true
}

/* Move the grid origin, keeping the recorded input (tempo changes). */
function rebase(unit: number) {
    unitMs = unit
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

function waitStep(step: number) {
    waitTo(at(step))
}

/* Four count-in beats on the current grid; returns the first step after it. */
function countIn(unitsPerBeat: number): number {
    clr()
    let total = unitsPerBeat * 4
    let s = 0
    while (s < total) {
        waitStep(s)
        if (s % unitsPerBeat == 0) {
            music.playTone(TICK, 30)
            px(s / unitsPerBeat + 1, 2)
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

/* 2x2 block whose top-left corner is (x, y). */
function blk(x: number, y: number) {
    px(x, y)
    px(x + 1, y)
    px(x, y + 1)
    px(x + 1, y + 1)
}

function ublk(x: number, y: number) {
    upx(x, y)
    upx(x + 1, y)
    upx(x, y + 1)
    upx(x + 1, y + 1)
}

/* Row of dots, used for marching lines and progress bars. */
function dots(y: number, n: number) {
    let i = 0
    while (i < n) {
        px(i, y)
        i += 1
    }
}

function toneAt(freq: number, ms: number) {
    music.playTone(freq, ms)
}

// ============================================================
//  cues
// ============================================================

function resetCues() {
    cStep = []
    cFreq = []
    cMs = []
}

function cue(step: number, freq: number, ms: number) {
    cStep.push(step)
    cFreq.push(freq)
    cMs.push(ms)
}

function playCuesAt(step: number) {
    let i = 0
    while (i < cStep.length) {
        if (cStep[i] == step) {
            music.playTone(cFreq[i], cMs[i])
        }
        i += 1
    }
}

// ============================================================
//  targets
// ============================================================

function tap(t: number, mask: number) {
    tgT.push(t)
    tgM.push(mask)
    tgHold.push(0)
}

function hold(t: number, durMs: number) {
    tgT.push(t)
    tgM.push(3)
    tgHold.push(durMs)
}

/* One chart entry: hit (or hold) at a grid step, plus its cue tone.
 * mask: 0 = cue only, 1 = A, 2 = B, 3 = A+B.
 * holdSteps is the length of an A+B hold, in grid steps. */
function note(step: number, mask: number, holdSteps: number) {
    if (mask == 1 || mask == 2) {
        tap(at(step), mask)
        hitSteps.push(step)
    } else if (mask == 3) {
        if (holdSteps > 0) {
            hold(at(step), Math.round(holdSteps * unitMs))
        } else {
            tap(at(step), 3)
        }
        hitSteps.push(step)
    }
}

/* Cue-only entry (a voice, a toss, a bounce). */
function cueNote(step: number, freq: number, ms: number) {
    cue(step, freq, ms)
}

// ============================================================
//  animation helpers
// ============================================================

function nextHit(s: number): number {
    let i = 0
    while (i < hitSteps.length) {
        if (hitSteps[i] >= s) {
            return hitSteps[i]
        }
        i += 1
    }
    return -1
}

function prevHit(s: number): number {
    let i = hitSteps.length - 1
    while (i >= 0) {
        if (hitSteps[i] <= s) {
            return hitSteps[i]
        }
        i -= 1
    }
    return -1
}

/* Something travelling from the right edge to x=1 over `span` steps. */
function approach(s: number, y: number, span: number) {
    let h = nextHit(s)
    if (h < 0) {
        return
    }
    let k = h - s
    if (k > span) {
        return
    }
    let x = 4
    let q = k * 4 / span
    if (q <= 3) {
        x = 3
    }
    if (q <= 2) {
        x = 2
    }
    if (q <= 1) {
        x = 1
    }
    px(x, y)
}

/* Same, but coming from the left edge and arriving at x=3. */
function approachLeft(s: number, y: number, span: number) {
    let h = nextHit(s)
    if (h < 0) {
        return
    }
    let k = h - s
    if (k > span) {
        return
    }
    let x = 0
    let q = k * 4 / span
    if (q <= 3) {
        x = 1
    }
    if (q <= 2) {
        x = 2
    }
    if (q <= 1) {
        x = 3
    }
    px(x, y)
}

/* Two lanes: A on row 1, A+B on row 3. */
function lanes(s: number, span: number) {
    let i = 0
    while (i < hitSteps.length) {
        let h = hitSteps[i] - s
        if (h >= 0 && h <= span) {
            let x = 4
            let q = h * 4 / span
            if (q <= 3) {
                x = 3
            }
            if (q <= 2) {
                x = 2
            }
            if (q <= 1) {
                x = 1
            }
            px(x, 2)
        }
        i += 1
    }
}

/* A dial hand walking around the centre, clockwise from the top. */
function dial(s: number) {
    let p = s % 4
    px(2, 2)
    if (p == 0) {
        px(2, 0)
    } else if (p == 1) {
        px(4, 2)
    } else if (p == 2) {
        px(2, 4)
    } else {
        px(0, 2)
    }
}

// ============================================================
//  grading
// ============================================================

function accPoints(err: number): number {
    let a = Math.abs(err)
    if (a <= 55) {
        return 1
    }
    if (a <= 110) {
        return 0.65
    }
    if (a <= 180) {
        return 0.25
    }
    return 0
}

/* Closest unused press with the wanted mask, within 220 ms. */
function grabIndex(t: number, mask: number): number {
    let best = -1
    let bestD = 100000
    let i = 0
    while (i < prT.length) {
        if (prUsed[i] == 0 && prM[i] == mask) {
            let d = Math.abs(prT[i] - t)
            if (d < bestD) {
                bestD = d
                best = i
            }
        }
        i += 1
    }
    if (best >= 0 && bestD <= 220) {
        prUsed[best] = 1
        return best
    }
    return -1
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

/* Scores every target against the recorded presses. 0 - 100. */
function finishPlay(): number {
    classifyPressed(2000000000)
    let n = tgT.length
    let sum = 0
    let i = 0
    while (i < n) {
        if (tgHold[i] > 0) {
            let idx = grabIndex(tgT[i], 3)
            if (idx >= 0) {
                let rel = releaseAfter(prT[idx] + 40)
                if (rel > 0) {
                    let grabPts = accPoints(prT[idx] - tgT[i])
                    let relPts = accPoints(rel - (tgT[i] + tgHold[i]))
                    sum = sum + grabPts * 0.5 + relPts * 0.5
                } else {
                    sum = sum + accPoints(prT[idx] - tgT[i]) * 0.35
                }
            }
        } else {
            let idx2 = grabIndex(tgT[i], tgM[i])
            if (idx2 >= 0) {
                sum = sum + accPoints(prT[idx2] - tgT[i])
            }
        }
        i += 1
    }
    let extras = 0
    i = 0
    while (i < prT.length) {
        if (prUsed[i] == 0) {
            extras += 1
        }
        i += 1
    }
    let acc = 0
    if (n > 0) {
        acc = sum / n
    }
    acc = acc - extras * 0.05
    if (acc < 0) {
        acc = 0
    }
    if (acc > 1) {
        acc = 1
    }
    return Math.round(acc * 100)
}

/* Runs the drawing loop of a chart and grades it. */
function runScene(base: number, last: number): number {
    playSteps(base, last)
    playing = false
    waitTo(at(last) + 250)
    return finishPlay()
}

/* Just the clock + drawing loop, for charts that change tempo. */
function playSteps(base: number, last: number) {
    let s = base
    while (s < last) {
        waitStep(s)
        playCuesAt(s)
        clr()
        drawScene(s, base)
        s += 1
    }
}
