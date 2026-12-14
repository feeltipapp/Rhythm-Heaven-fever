/* ============================================================
 *  Column 7 (Set 7)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol7(idx: number): string {
    if (idx == 0) {
        return "TAP TROUPE"
    }
    if (idx == 1) {
        return "SHRIMP"
    }
    if (idx == 2) {
        return "CHEER"
    }
    if (idx == 3) {
        return "KARATE MAN"
    }
    return "REMIX 7"
}

function iconCol7(idx: number) {
    if (idx == 0) {
        showPattern(".....", "#####", "#...#", "#####", ".#.#.")
    } else if (idx == 1) {
        showPattern("....#", "#.#.#", ".#.#.", "#.#.#", ".#.#.")
    } else if (idx == 2) {
        showPattern("#...#", "#...#", "#####", ".#.#.", ".#.#.")
    } else if (idx == 3) {
        showPattern("..#..", ".###.", "#.#.#", "..#..", ".###.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol7(idx: number): number {
    if (idx == 0) {
        return tapTroupe()
    }
    if (idx == 1) {
        return shrimpShuffle()
    }
    if (idx == 2) {
        return cheerReaders()
    }
    if (idx == 3) {
        return karateMan()
    }
    return remix7()
}

/* ---------- Tap Troupe ---------- */
const H7_0: string[] = [
    "....a.a.a.a.a.a.a.a...aa..a.a.a.a.a.a.a.."
]
const C7_0: string[] = [
    "..c.................c...c................"
]
function tapTroupe(): number {
    return playChart(H7_0, C7_0, [250], 2, 0)
}

/* ---------- Shrimp Shuffle ---------- */
const H7_1: string[] = [
    "..aaa....aah....aaa..aaa.."
]
const C7_1: string[] = [
    "c......ccc....c....c......"
]
function shrimpShuffle(): number {
    return playChart(H7_1, C7_1, [500], 1, 0)
}

/* ---------- Cheer Readers ---------- */
const H7_2: string[] = [
    "....a...a..Hr..a...a.."
]
const C7_2: string[] = [
    ".ccc.c.c..c...c...c..."
]
function cheerReaders(): number {
    return playChart(H7_2, C7_2, [500], 1, 0)
}

/* ---------- Karate Man ---------- */
const H7_3: string[] = [
    "......a.....a.....a.....a.a.a......a....a...H.r...a.a.."
]
const C7_3: string[] = [
    "....c.....c.....c.....c.........c.....c...c.....c......"
]
function karateMan(): number {
    return playChart(H7_3, C7_3, [231], 2, 4)
}

/* ---------- Remix 7 ---------- */
const H7_4: string[] = [
    "....a.....a.a.a.....a.....a.a.a.a.a.h.....a.a.a.a.a.h..." +
    "....a.....a.a.a.....a.....a.a.a.a.a.a.a.....a...a.a.a.a." +
    "....a.....a.a.a.a.a.a.a.....a.."
]
const C7_4: string[] = [
    "..c.....c.........c.....c...............c..............." +
    "..c.....c.........c.....c.................c...c........." +
    "..c.....c.................c...."
]
function remix7(): number {
    return playChart(H7_4, C7_4, [231], 2, 2)
}

