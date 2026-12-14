/* ============================================================
 *  Column 2 (Set 2)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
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

/* ---------- Fork Lifter ---------- */
const H2_0: string[] = [
    "........a...a...a...a...aaaa....a...a...aaa.......a...a." +
    "..a.."
]
const C2_0: string[] = [
    "..c...c...c...c...cccc....c...c...ccc..c....c..cc...c..." +
    "c...."
]
function forkLifter(): number {
    return playChart(H2_0, C2_0, [231], 2, 4)
}

/* ---------- Tambourine ---------- */
const H2_1: string[] = [
    "...........aaaaaaa.............aaaah.h.h...........aaaaa" +
    "aa.............aaaah.h.h.."
]
const C2_1: string[] = [
    "ccccccc...c.........ccccc.c.c.c.........ccccccc...c....." +
    "....ccccc.c.c.c..........."
]
function tambourine(): number {
    return playChart(H2_1, C2_1, [201], 2, 4)
}

/* ---------- Board Meeting ---------- */
const H2_2: string[] = [
    "............................a...................a......." +
    "............a...................a...................a..." +
    "........................a......."
]
const C2_2: string[] = [
    "................c...c...c...........c...c...c..........." +
    "c...c...c...........c...c...c...........c...c...c......." +
    "............c...c...c..........."
]
function boardMeeting(): number {
    return playChart(H2_2, C2_2, [88], 4, 0)
}

/* ---------- Monkey Watch ---------- */
const H2_3: string[] = [
    "....a...a...a...a...a...a...a......a.a..a...a...a......a" +
    ".a..a...a...a.."
]
const C2_3: string[] = [
    "..c.c...c...c...c...c...c...c...cc....c.c...c...c...cc.." +
    "..c.c...c...c.."
]
function monkeyWatch(): number {
    return playChart(H2_3, C2_3, [188], 2, 4)
}

/* ---------- Remix 2 ---------- */
const H2_4: string[] = [
    "..a.aa......a.......a.....a.aa......a...a.a.h.h...a.aa.." +
    "....a.......a...a.a.h.h.....a.....a.aa......a.."
]
const C2_4: string[] = [
    "c..c....c.........c.....c..c......c...c.........c..c...." +
    "c.........c...c...........c.....c..c....c......"
]
function remix2(): number {
    return playChart(H2_4, C2_4, [199], 2, 2)
}

