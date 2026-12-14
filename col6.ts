/* ============================================================
 *  Column 6 (Set 6)
 *
 *  Charts are strings: one character per grid step.
 *    .  rest      a  A tap      h  heavy tap (B or A+B)
 *    H  hold      r  release    c  cue tone
 * ============================================================ */
function nameCol6(idx: number): string {
    if (idx == 0) {
        return "LAUNCH"
    }
    if (idx == 1) {
        return "DONK-DONK"
    }
    if (idx == 2) {
        return "BOSSA NOVA"
    }
    if (idx == 3) {
        return "LOVE RAP"
    }
    return "REMIX 6"
}

function iconCol6(idx: number) {
    if (idx == 0) {
        showPattern("..#..", ".###.", ".#.#.", "..#..", ".###.")
    } else if (idx == 1) {
        showPattern("#.#.#", "#.#.#", "..#..", "..#..", "..#..")
    } else if (idx == 2) {
        showPattern(".....", ".###.", "#.#.#", "#####", ".....")
    } else if (idx == 3) {
        showPattern("..#..", ".###.", "..#..", "..#..", ".###.")
    } else {
        showPattern("..#..", "..#..", "#####", ".###.", ".#.#.")
    }
}

function playCol6(idx: number): number {
    if (idx == 0) {
        return launchParty()
    }
    if (idx == 1) {
        return donkDonk()
    }
    if (idx == 2) {
        return bossaNova()
    }
    if (idx == 3) {
        return loveRap()
    }
    return remix6()
}

/* ---------- Launch Party ---------- */
const H6_0: string[] = [
    "..........a...........a...........a.............a......." +
    "..a.."
]
const C6_0: string[] = [
    "....c.c.c.......ccccc.......ccccccc.....c.....c.....c.c." +
    "c...."
]
function launchParty(): number {
    return playChart(H6_0, C6_0, [250], 2, 2)
}

/* ---------- Donk-Donk ---------- */
const H6_1: string[] = [
    "....aa......aa......aa......aaa.....aa......aa.."
]
const C6_1: string[] = [
    "..c.c.....c.c.....c.c.....c.ccc...c.c.....c.c..."
]
function donkDonk(): number {
    return playChart(H6_1, C6_1, [240], 2, 4)
}

/* ---------- Bossa Nova ---------- */
const H6_2: string[] = [
    "....a...a...a...a.......aa..aa..aa......aa.."
]
const C6_2: string[] = [
    "...c...c...c...c....c..c...c...c....c..c...."
]
function bossaNova(): number {
    return playChart(H6_2, C6_2, [273], 2, 4)
}

/* ---------- Love Rap ---------- */
const H6_3: string[] = [
    "........a.........a.........a.......a...........a......." +
    "a.........a.."
]
const C6_3: string[] = [
    "....cc........cc........cc........c.......ccc.......cc.." +
    "......cc....."
]
function loveRap(): number {
    return playChart(H6_3, C6_3, [273], 2, 0)
}

/* ---------- Remix 6 ---------- */
const H6_4: string[] = [
    "....a...aa..aa......a...aa..aa....a.aa......a.........a." +
    "....a.........a.....a.........a.....a.........a.aa..aa.." +
    "......a.aa..aa....a.aa........a...a.aa........a.."
]
const C6_4: string[] = [
    "c.....c...c.....c.....c...c.....c..c....c.......c.c.c..." +
    "c.......c.c.c...c.......c.c.c...c.......c.c.c..c..c....." +
    "c.c.c..c..c.....c..c....c.c.c...c..c....c.c.c...."
]
function remix6(): number {
    return playChart(H6_4, C6_4, [231], 2, 2)
}

