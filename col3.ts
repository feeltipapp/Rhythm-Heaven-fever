/* ============================================================
 *  Column 3 (Set 3)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol3(idx: number): string {
    if (idx == 0) {
        return "DOUGH"
    }
    if (idx == 1) {
        return "BUILT TO SCALE"
    }
    if (idx == 2) {
        return "AIR RALLY"
    }
    if (idx == 3) {
        return "FIGHTER"
    }
    return "REMIX 3"
}

function iconCol3(idx: number) {
    if (idx == 0) {
        showPattern(".###.", "#...#", "#####", "#.#.#", ".#.#.")
    } else if (idx == 1) {
        showPattern(".....", ".#.#.", "#####", ".#.#.", "..#..")
    } else if (idx == 2) {
        showPattern("..#..", "#####", ".###.", "..#..", "#...#")
    } else if (idx == 3) {
        showPattern(".###.", "#####", ".#.#.", "#####", ".#.#.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol3(idx: number): number {
    if (idx == 0) {
        return workingDough()
    }
    if (idx == 1) {
        return builtToScale()
    }
    if (idx == 2) {
        return airRally()
    }
    if (idx == 3) {
        return figureFighter()
    }
    return remix3()
}

/* ---------- Working Dough ---------- */
const H3_0: string[] = [
    "a.a.a.a.............a.a.a.a.h...........aaaaaa.........." +
    "....a.a.h.a.a.h.h..."
]
const C3_0: string[] = [
    ".c.c.c.............c.c.c.c.c...........cccccc..........." +
    "...c.c.c.c.c.c.c...c"
]
function workingDough(): number {
    return playChart(H3_0, C3_0, [240], 2, 4)
}

/* ---------- Built to Scale ---------- */
const H3_1: string[] = [
    "..aa.h............a.h.............aa.h..",
    "..a.h.............aa.h..........................",
]
const C3_1: string[] = [
    "c...............c...............c.......",
    "c...............c...............................",
]
function builtToScale(): number {
    return playChart(H3_1, C3_1, [214, 300], 2, 4)
}

/* ---------- Air Rally ---------- */
const H3_2: string[] = [
    "...a.a.a.a.a.a.a.a.......a..a.a.a.a.."
]
const C3_2: string[] = [
    "..c.c.c.c.c.c.c.c...ccc....c.c.c.c..."
]
function airRally(): number {
    return playChart(H3_2, C3_2, [522], 1, 3)
}

/* ---------- Figure Fighter ---------- */
const H3_3: string[] = [
    "..a.....a.....a.....aa........aaa.........a.....aa......" +
    "a.."
]
const C3_3: string[] = [
    "c.....c.....c.....c.........c...........c.....c.......c." +
    "..."
]
function figureFighter(): number {
    return playChart(H3_3, C3_3, [214], 2, 0)
}

/* ---------- Remix 3 ---------- */
const H3_4: string[] = [
    "..a.h.......aa....a.h.h...a.h.......aa....a.h.h.....aa.." +
    "..a...a.....aa....a...a.....aa....a...a.....aa....a...a." +
    "..a.h.....a.h.h...a.h.......aa....a.h.h.....aa....a...a." +
    "....aa....a...a.....aa....a...a...a.h.......aa....a.h.h." +
    "."
]
const C3_4: string[] = [
    "c.........c.....c.......c.........c.....c.........c....." +
    "c...c.....c.....c...c.....c.....c...c.....c.....c...c..." +
    "c.......c.......c.........c.....c.........c.....c...c..." +
    "..c.....c...c.....c.....c...c...c.........c.....c......." +
    "."
]
function remix3(): number {
    return playChart(H3_4, C3_4, [231], 2, 0)
}

