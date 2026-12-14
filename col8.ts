/* ============================================================
 *  Column 8 (Set 8)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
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

/* ---------- Samurai Slice 2 ---------- */
const H8_0: string[] = [
    "......a...a...a...a...a....H..r.a...a...a....H..r.a...a." +
    "..a.."
]
const C8_0: string[] = [
    ".....c...c...c...c...c...c.....c...c...c...c.....c...c.." +
    ".c..."
]
function samuraiSlice2(): number {
    return playChart(H8_0, C8_0, [194], 2, 4)
}

/* ---------- Working Dough 2 ---------- */
const H8_1: string[] = [
    "..aa..h...aaaa....ha.h..aaaa...ah.h.."
]
const C8_1: string[] = [
    ".c...c...c.......c.....c......c......"
]
function workingDough2(): number {
    return playChart(H8_1, C8_1, [222], 2, 4)
}

/* ---------- Built to Scale 2 ---------- */
const H8_2: string[] = [
    ".a.aa.h..........a.aa.h..........a.aa.h....."
]
const C8_2: string[] = [
    "c...............c...............c..........."
]
function builtToScale2(): number {
    return playChart(H8_2, C8_2, [200], 2, 4)
}

/* ---------- Double Date 2 ---------- */
const H8_3: string[] = [
    "........a..a..a..a..a..a..a..a..a..a..a.."
]
const C8_3: string[] = [
    "......cc.c..ccccc.c..ccccc.c..cc.c..c...."
]
function doubleDate2(): number {
    return playChart(H8_3, C8_3, [353], 2, 4)
}

/* ---------- Remix 8 ---------- */
const H8_4: string[] = [
    "....a.....a.h.....a.h.h.......a.....a.......a.....a.h..." +
    "....a.....a...a...a.h.......a.....a.h.h.....a.........a." +
    "....a.......a.....a.h.h...a...a.......a.....a.....a.h.."
]
const C8_4: string[] = [
    "..c.....c.......c.......c.c.c...c.........c.....c......." +
    "..c.....c...c...c.........c.....c.........c.....c.c.c..." +
    "c.........c.....c.......c...c...c.c.c...c.......c......"
]
function remix8(): number {
    return playChart(H8_4, C8_4, [214], 2, 2)
}

