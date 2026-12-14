/* ============================================================
 *  rhythm.ts companion: remix charts
 *
 *  Every Remix is a medley of the games from its own column, in the
 *  order the original remix uses. Each segment lasts four beats and
 *  contributes that game's characteristic cue + input.
 * ============================================================ */

// game kinds used by the remix motifs
const K_GOLF = 0
const K_SCREW = 1
const K_DATE = 2
const K_SEESAW = 3
const K_FORK = 4
const K_TAMB = 5
const K_BOARD = 6
const K_WATCH = 7
const K_DOUGH = 8
const K_SCALE = 9
const K_RALLY = 10
const K_FIGHT = 11
const K_RING = 12
const K_PESTS = 13
const K_MICRO = 14
const K_SLICE = 15
const K_CATCH = 16
const K_FLIP = 17
const K_MATCH = 18
const K_FLOCK = 19
const K_LAUNCH = 20
const K_DONK = 21
const K_BOSSA = 22
const K_RAP = 23
const K_TAP = 24
const K_SHRIMP = 25
const K_CHEER = 26
const K_KARATE = 27
const K_TEST = 28
const K_NIGHT = 29

let segList: number[] = []
let segBase = 0
let segU = 2

/* One four-beat segment of a game's rhythm. st is its first step. */
function motif(kind: number, st: number, u: number) {
    let h = u / 2
    if (kind == K_GOLF) {
        cueNote(st + 1 * u, VOICE2, 40)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_SCREW) {
        cueNote(st + 1 * u, BOT_LOW, 55)
        note(st + 2 * u, 3, 1 * u)
    } else if (kind == K_DATE) {
        cueNote(st + 1 * u, THUD, 35)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_SEESAW) {
        cueNote(st, THUD, 45)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_FORK) {
        cueNote(st, TOSS, 30)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_TAMB) {
        note(st, 1, 0)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 3, 0)
        note(st + 3 * u, 3, 0)
    } else if (kind == K_BOARD) {
        cueNote(st + 1 * u, VOICE3, 40)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_WATCH) {
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 2 * u + h, 1, 0)
    } else if (kind == K_DOUGH) {
        cueNote(st, HUM, 35)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 3, 0)
    } else if (kind == K_SCALE) {
        cueNote(st, HUM, 35)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 3, 0)
        note(st + 3 * u, 3, 0)
    } else if (kind == K_RALLY) {
        note(st + 1 * u, 1, 0)
        note(st + 3 * u, 1, 0)
    } else if (kind == K_FIGHT) {
        cueNote(st + 1 * u, VOICE1, 35)
        note(st + 2 * u, 1, 0)
        note(st + 2 * u + h, 1, 0)
    } else if (kind == K_RING) {
        cueNote(st, VOICE2, 35)
        note(st + 2 * u, 1, 0)
        note(st + 3 * u, 3, 0)
    } else if (kind == K_PESTS) {
        cueNote(st + 1 * u, DING, 30)
        note(st + 2 * u, 3, 0)
        note(st + 2 * u + h, 1, 0)
    } else if (kind == K_MICRO) {
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 3 * u, 1, 0)
    } else if (kind == K_SLICE) {
        cueNote(st + 1 * u, TOSS, 30)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_CATCH) {
        cueNote(st, THUD, 30)
        cueNote(st + 1 * u, THUD, 30)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_FLIP) {
        note(st, 1, 0)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_MATCH) {
        cueNote(st, TOSS, 35)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_FLOCK) {
        note(st, 1, 0)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 3, 1 * u)
    } else if (kind == K_LAUNCH) {
        cueNote(st, DING, 35)
        cueNote(st + 1 * u, DING, 35)
        cueNote(st + 2 * u, DING, 35)
        note(st + 3 * u, 1, 0)
    } else if (kind == K_DONK) {
        note(st, 1, 0)
        note(st + h, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 2 * u + h, 1, 0)
    } else if (kind == K_BOSSA) {
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 2 * u + h, 1, 0)
    } else if (kind == K_RAP) {
        cueNote(st, OOK, 40)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_TAP) {
        note(st, 1, 0)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 3 * u, 1, 0)
    } else if (kind == K_SHRIMP) {
        note(st, 1, 0)
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 3, 0)
    } else if (kind == K_CHEER) {
        cueNote(st + 1 * u, VOICE3, 35)
        note(st + 2 * u, 1, 0)
    } else if (kind == K_KARATE) {
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 3 * u, 1, 0)
    } else if (kind == K_TEST) {
        cueNote(st, TICK, 30)
        cueNote(st + 1 * u, TICK, 30)
        cueNote(st + 2 * u, TICK, 30)
        note(st + 3 * u, 1, 0)
    } else {
        note(st + 1 * u, 1, 0)
        note(st + 2 * u, 1, 0)
        note(st + 3 * u, 1, 0)
    }
}

/* Plays a whole remix chart and grades it. */
function runRemix(bpm: number, segs: number[], u: number): number {
    beginPlay(60000 / bpm / u)
    let base = countIn(u)
    segList = segs
    segBase = base
    segU = u
    let i = 0
    while (i < segs.length) {
        motif(segs[i], base + i * 4 * u, u)
        i += 1
    }
    return runScene(base, base + segs.length * 4 * u)
}

/* Remix visual: progress bar, the active game's mark, incoming hit. */
function drawRemix(s: number) {
    let seg = Math.floor((s - segBase) / (4 * segU))
    if (seg < 0) {
        seg = 0
    }
    if (seg > segList.length - 1) {
        seg = segList.length - 1
    }
    let p = Math.floor((seg + 1) * 5 / segList.length)
    dots(0, p)
    let k = segList[seg] % 4
    px(k + 1, 4)
    approach(s, 2, 2 * segU)
}
