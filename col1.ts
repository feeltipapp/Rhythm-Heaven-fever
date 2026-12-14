/* ============================================================
 *  Column 1 (Set 1)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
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

/* ---------- Hole in One ---------- */
const H1_0: string[] = [
    "....a...a...a...a...a...a...a...a.."
]
const C1_0: string[] = [
    "..cc..cc..cc.ccc..cc.ccc..cc..cc..."
]
function golf(): number {
    return playChart(H1_0, C1_0, [522], 1, 0)
}

/* ---------- Screwbot Factory ---------- */
const H1_1: string[] = [
    "....H..r..H..r..H.r...H..r..H.r...H.r.."
]
const C1_1: string[] = [
    "..c.....c.....cc....c.....cc....cc....."
]
function screwbot(): number {
    return playChart(H1_1, C1_1, [571], 1, 2)
}

/* ---------- See-Saw ---------- */
const H1_2: string[] = [
    "..a.a.aaaa.a.aaa..",
    ".aaaaaa..",
]
const C1_2: string[] = [
    "c.c.c.cccc.c.cc...",
    "cccccc...",
]
function seesaw(): number {
    return playChart(H1_2, C1_2, [500, 429], 1, 4)
}

/* ---------- Double Date ---------- */
const H1_3: string[] = [
    "........a...a...a...a...a...a...a...a...a.."
]
const C1_3: string[] = [
    "......c...c.c.c...c.c.c...c.c.c.c.c...c...."
]
function dateGame(): number {
    return playChart(H1_3, C1_3, [400], 2, 4)
}

/* ---------- Remix 1 ---------- */
const H1_4: string[] = [
    "....a.......H.r.....a.......a.......H.r.....a.......H.r." +
    "....a.......a.......a.......a.......a.......a.......a..." +
    "....a.......a.......a.......a.......a.."
]
const C1_4: string[] = [
    "..c.......c.......c.....c.........c.......c.......c....." +
    "..c.......c.....c.........c.....c.........c.......c....." +
    "..c.....c.........c.......c.......c...."
]
function remix1(): number {
    return playChart(H1_4, C1_4, [231], 2, 4)
}

