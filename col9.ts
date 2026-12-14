/* ============================================================
 *  Column 9 (Set 9)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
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

/* ---------- Love Rap 2 ---------- */
const H9_0: string[] = [
    "........a.......a.......a.......a.......a.......a......." +
    "..a.....a.........a.......a.."
]
const C9_0: string[] = [
    "....cc......cc......cc......cc......cc......cc......ccc." +
    "......c.......cc......cc....."
]
function loveRap2(): number {
    return playChart(H9_0, C9_0, [261], 2, 0)
}

/* ---------- Cheer Readers 2 ---------- */
const H9_1: string[] = [
    "....a.a.a.a.a..a..Hr..a..a.."
]
const C9_1: string[] = [
    ".ccc.c.c.c.c..c..c...c..c..."
]
function cheerReaders2(): number {
    return playChart(H9_1, C9_1, [444], 1, 1)
}

/* ---------- Hole in One 2 ---------- */
const H9_2: string[] = [
    "......a...a...a.......a...a........a...a......a...a.."
]
const C9_2: string[] = [
    "..c.c.c.c.c.cc....c.c.c.cc.....c.ccc.cc...c.c.c.cc..."
]
function holeInOne2(): number {
    return playChart(H9_2, C9_2, [231], 2, 0)
}

/* ---------- Screwbot Factory 2 ---------- */
const H9_3: string[] = [
    "....H..r..H.r...H..r..H..r..H.r...H..r..H.r.."
]
const C9_3: string[] = [
    "..c.....cc....c.....c.....cc....c.....cc....."
]
function screwbot2(): number {
    return playChart(H9_3, C9_3, [545], 1, 2)
}

/* ---------- Remix 9 ---------- */
const H9_4: string[] = [
    "....a.......a.....a.a.a.....a.......H.r.....a.......H.r." +
    "....a...a.a.h.h.....a.......H.r.....a.......a.......a..." +
    "....H.r.....a.......a.....a.a.a.....a.......a.....a.a.a." +
    "....a.......a.h.....a.....a.a.a.."
]
const C9_4: string[] = [
    "..c.....c.......c.......c.........c.....c.........c....." +
    "..c...c.........c.........c.....c.........c.......c....." +
    "..c.......c.......c.....c.........c.......c.....c......." +
    "c.......c.......c.......c........"
]
function remix9(): number {
    return playChart(H9_4, C9_4, [200], 2, 2)
}

