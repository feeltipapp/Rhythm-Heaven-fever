/* ============================================================
 *  Column 10 (Set 10)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol10(idx: number): string {
    if (idx == 0) {
        return "FIGHT 2"
    }
    if (idx == 1) {
        return "MICRO 2"
    }
    if (idx == 2) {
        return "PESTS 2"
    }
    if (idx == 3) {
        return "KARATE 2"
    }
    return "REMIX 10"
}

function iconCol10(idx: number) {
    if (idx == 0) {
        showPattern("..#..", "#####", "#.#.#", "#####", "#.#.#")
    } else if (idx == 1) {
        showPattern("#.#.#", ".#.#.", "#.#.#", ".#.#.", "#.#.#")
    } else if (idx == 2) {
        showPattern("#...#", "#.#.#", "..#..", "#.#.#", "#...#")
    } else if (idx == 3) {
        showPattern("..#..", ".###.", "#####", "..#..", ".###.")
    } else {
        showPattern("#####", "#.#.#", "#.#.#", "#.#.#", "#####")
    }
}

function playCol10(idx: number): number {
    if (idx == 0) {
        return figureFighter2()
    }
    if (idx == 1) {
        return microRow2()
    }
    if (idx == 2) {
        return packingPests2()
    }
    if (idx == 3) {
        return karateMan2()
    }
    return remix10()
}

/* ---------- Figure Fighter 2 ---------- */
const H10_0: string[] = [
    "..a.....aa......aa......aaa........a......aa......aaa.."
]
const C10_0: string[] = [
    "c.....c.......c.......c.........c.......c.......c......"
]
function figureFighter2(): number {
    return playChart(H10_0, C10_0, [200], 2, 0)
}

/* ---------- Micro-Row 2 ---------- */
const H10_1: string[] = [
    "....a...a.....aa....a.....a.a.a...a.....aa....a.."
]
const C10_1: string[] = [
    "..c...c.....c.....c.....c.......c.....c.....c...."
]
function microRow2(): number {
    return playChart(H10_1, C10_1, [214], 2, 2)
}

/* ---------- Packing Pests 2 ---------- */
const H10_2: string[] = [
    ".....ha....ha....ha....ha....ha.a....ha....ha....ha.."
]
const C10_2: string[] = [
    "....c.....c.....c.....c.....c.......c.....c.....c...."
]
function packingPests2(): number {
    return playChart(H10_2, C10_2, [200], 2, 2)
}

/* ---------- Karate Man 2 ---------- */
const H10_3: string[] = [
    "......a......a....a.....a.a.a........a......a.......H.r." +
    "..a.....a..a.."
]
const C10_3: string[] = [
    "....c.....c.....c.....c...........c.......c.......c....." +
    "c.....c..c...."
]
function karateMan2(): number {
    return playChart(H10_3, C10_3, [250], 2, 4)
}

/* ---------- Remix 10 ---------- */
const H10_4: string[] = [
    "....ha..a.a.h.......a.....a.a.a.....a...aa..aa......a..." +
    "..a...a.....a.......aa......a...a.a.H.r...a.h.h.....H.r." +
    "..a.aa......a.......a.....a.aa......a.......a.........a." +
    "....a...a.a.h.h.a.a.a.a.a.a.a.....a.a.a.......a.....a.h." +
    "..a.h.....a.a.a.....ha.."
]
const C10_4: string[] = [
    "..c...c...........c.....c.........c...c...c.....c......." +
    "c...c.....c.......c.......c...c.........c.........c....." +
    "c..c......c.....c.......c..c....c.c.....c.......c.c.c..." +
    "c.....c.........................c.......c.c.c...c......." +
    "c.......c.........c....."
]
function remix10(): number {
    return playChart(H10_4, C10_4, [188], 2, 2)
}

