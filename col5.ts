/* ============================================================
 *  Column 5 (Set 5)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol5(idx: number): string {
    if (idx == 0) {
        return "CATCH"
    }
    if (idx == 1) {
        return "FLIPPER-FLOP"
    }
    if (idx == 2) {
        return "BATTER"
    }
    if (idx == 3) {
        return "FLOCK STEP"
    }
    return "REMIX 5"
}

function iconCol5(idx: number) {
    if (idx == 0) {
        showPattern("....#", ".###.", "#.#.#", ".###.", ".....")
    } else if (idx == 1) {
        showPattern(".....", ".###.", "#####", ".#.#.", ".....")
    } else if (idx == 2) {
        showPattern(".....", ".#...", "###..", ".#...", "#####")
    } else if (idx == 3) {
        showPattern(".#.#.", "#.#..", ".#.#.", "#.#..", ".#.#.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol5(idx: number): number {
    if (idx == 0) {
        return catchOfDay()
    }
    if (idx == 1) {
        return flipperFlop()
    }
    if (idx == 2) {
        return exhibitionMatch()
    }
    if (idx == 3) {
        return flockStep()
    }
    return remix5()
}

/* ---------- Catch of the Day ---------- */
const H5_0: string[] = [
    "..........a...........a.......a..............a........a." +
    "..........a.."
]
const C5_0: string[] = [
    "......c.c.......ccc.......c.c.......cccc...c......c.c..." +
    "....ccc......"
]
function catchOfDay(): number {
    return playChart(H5_0, C5_0, [273], 2, 4)
}

/* ---------- Flipper-Flop ---------- */
const H5_1: string[] = [
    "..aaaaaaaa..aaa.hhh.aaaaaaaa.."
]
const C5_1: string[] = [
    "c.........c....c...c.........."
]
function flipperFlop(): number {
    return playChart(H5_1, C5_1, [500], 1, 0)
}

/* ---------- Exhibition Match ---------- */
const H5_2: string[] = [
    ".......a......a......a......a......a.."
]
const C5_2: string[] = [
    "..c..c...c..c...c..c...c..c...c..c...."
]
function exhibitionMatch(): number {
    return playChart(H5_2, C5_2, [545], 1, 4)
}

/* ---------- Flock Step ---------- */
const H5_3: string[] = [
    "..aaaaaa...Hraaaaaa...Hraaaa.."
]
const C5_3: string[] = [
    "c........cc.........cc........"
]
function flockStep(): number {
    return playChart(H5_3, C5_3, [500], 1, 0)
}

/* ---------- Remix 5 ---------- */
const H5_4: string[] = [
    "....a.......a.......a...a.a.H.r.....a.......a...a.a.a..." +
    "a.a.H.r.....a.......a...a.a.a...a.a.H.r.....a.."
]
const C5_4: string[] = [
    "c.c.....c.......c.c...c.........c.c.....c.....c.......c." +
    "........c.......c.c...c.......c.........c.c...."
]
function remix5(): number {
    return playChart(H5_4, C5_4, [240], 2, 4)
}

