/* ============================================================
 *  Column 4 (Set 4)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol4(idx: number): string {
    if (idx == 0) {
        return "RINGSIDE"
    }
    if (idx == 1) {
        return "PESTS"
    }
    if (idx == 2) {
        return "MICRO-ROW"
    }
    if (idx == 3) {
        return "SLICE"
    }
    return "REMIX 4"
}

function iconCol4(idx: number) {
    if (idx == 0) {
        showPattern(".###.", "#####", "#.#.#", "#####", ".#.#.")
    } else if (idx == 1) {
        showPattern("#...#", ".#.#.", "..#..", ".#.#.", "#...#")
    } else if (idx == 2) {
        showPattern(".#.#.", "#.#.#", ".#.#.", "#.#.#", ".#.#.")
    } else if (idx == 3) {
        showPattern("....#", "...#.", "..#..", ".#...", "#....")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol4(idx: number): number {
    if (idx == 0) {
        return ringside()
    }
    if (idx == 1) {
        return packingPests()
    }
    if (idx == 2) {
        return microRow()
    }
    if (idx == 3) {
        return samuraiSlice()
    }
    return remix4()
}

/* ---------- Ringside ---------- */
const H4_0: string[] = [
    "......a.....aa....h.....a.....aa....h.....a.....aa....h." +
    "."
]
const C4_0: string[] = [
    "....c.....c.....c.....c.....c.....c.....c.....c.....c..." +
    "."
]
function ringside(): number {
    return playChart(H4_0, C4_0, [240], 2, 1)
}

/* ---------- Packing Pests ---------- */
const H4_1: string[] = [
    "......h..a....h..a....h..a....h..a....ha.a......h..a...." +
    "h..a.."
]
const C4_1: string[] = [
    "....c..c....c..c....c..c....c..c....c.........c..c....c." +
    ".c...."
]
function packingPests(): number {
    return playChart(H4_1, C4_1, [214], 2, 2)
}

/* ---------- Micro-Row ---------- */
const H4_2: string[] = [
    "....a...a...a...a.....a.a.a...a...a...a.."
]
const C4_2: string[] = [
    "..c.c...c...c...c...c.......c.c...c...c.."
]
function microRow(): number {
    return playChart(H4_2, C4_2, [231], 2, 3)
}

/* ---------- Samurai Slice ---------- */
const H4_3: string[] = [
    "......a.....a.....a.....H..r....a...a......H..r.."
]
const C4_3: string[] = [
    ".....c.....c.....c....c........c...c.....c......."
]
function samuraiSlice(): number {
    return playChart(H4_3, C4_3, [214], 2, 4)
}

/* ---------- Remix 4 ---------- */
const H4_4: string[] = [
    "....a.......a.h.....a.......a.h...a.a.a.....ha......a.h." +
    "....ha......a.......a.h.....a.......a.h.....a.......a.h." +
    "....a.....a.a.a.....a.......a.h.....ha......a.h.....ha.." +
    "....a.."
]
const C4_4: string[] = [
    "..c.....c.........c.....c.......c.........c.....c......." +
    "..c.......c.....c.........c.....c.........c.....c......." +
    "..c.....c.........c.....c.........c.....c.........c....." +
    "..c...."
]
function remix4(): number {
    return playChart(H4_4, C4_4, [214], 2, 4)
}

