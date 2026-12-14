/* ============================================================
 *  Rhythm Heaven Fever - micro:bit demake
 *  screens.ts - boot, menu, results and dispatch
 *
 *  Menu:   A = next, B = back, A+B = choose, shake = up a level
 *  Column screen -> game screen -> play -> rank screen
 * ============================================================ */

const COLS = 10         // columns shipped so far (bumped per commit)
const PER_COL = 5       // 4 games + the column's Remix

let selCol = 0
let selIdx = 0
let menuMode = 0        // 0 = column picker, 1 = game picker
let menuCursor = 0
let shakeFlag = 0

/* ---------- 5x5 pattern helpers ---------- */

function showPattern(a: string, b: string, c: string, d: string, e: string) {
    basic.clearScreen()
    drawRow(0, a)
    drawRow(1, b)
    drawRow(2, c)
    drawRow(3, d)
    drawRow(4, e)
}

function drawRow(y: number, r: string) {
    let i = 0
    while (i < 5 && i < r.length) {
        if (r.charAt(i) == "#") {
            led.plot(i, y)
        }
        i += 1
    }
}

/* ---------- dispatch ---------- */

function entryName(col: number, idx: number): string {
    if (col == 0) {
        return nameCol1(idx)
    }
    if (col == 1) {
        return nameCol2(idx)
    }
    if (col == 2) {
        return nameCol3(idx)
    }
    if (col == 3) {
        return nameCol4(idx)
    }
    if (col == 4) {
        return nameCol5(idx)
    }
    if (col == 5) {
        return nameCol6(idx)
    }
    if (col == 6) {
        return nameCol7(idx)
    }
    if (col == 7) {
        return nameCol8(idx)
    }
    if (col == 8) {
        return nameCol9(idx)
    }
    if (col == 9) {
        return nameCol10(idx)
    }
    return "?"
}

function entryIcon(col: number, idx: number) {
    if (col == 0) {
        iconCol1(idx)
        return
    }
    if (col == 1) {
        iconCol2(idx)
        return
    }
    if (col == 2) {
        iconCol3(idx)
        return
    }
    if (col == 3) {
        iconCol4(idx)
        return
    }
    if (col == 4) {
        iconCol5(idx)
        return
    }
    if (col == 5) {
        iconCol6(idx)
        return
    }
    if (col == 6) {
        iconCol7(idx)
        return
    }
    if (col == 7) {
        iconCol8(idx)
        return
    }
    if (col == 8) {
        iconCol9(idx)
        return
    }
    if (col == 9) {
        iconCol10(idx)
        return
    }
    showPattern("#####", "#...#", "#...#", "#...#", "#####")
}

function playEntry(col: number, idx: number): number {
    curGame = col * PER_COL + idx
    if (col == 0) {
        return playCol1(idx)
    }
    if (col == 1) {
        return playCol2(idx)
    }
    if (col == 2) {
        return playCol3(idx)
    }
    if (col == 3) {
        return playCol4(idx)
    }
    if (col == 4) {
        return playCol5(idx)
    }
    if (col == 5) {
        return playCol6(idx)
    }
    if (col == 6) {
        return playCol7(idx)
    }
    if (col == 7) {
        return playCol8(idx)
    }
    if (col == 8) {
        return playCol9(idx)
    }
    if (col == 9) {
        return playCol10(idx)
    }
    return 0
}

/* Called by runScene() for every step of the running chart. */
function drawScene(s: number, base: number) {
    let col = Math.floor(curGame / PER_COL)
    let idx = curGame % PER_COL
    if (col == 0) {
        drawCol1(idx, s, base)
        return
    }
    if (col == 1) {
        drawCol2(idx, s, base)
        return
    }
    if (col == 2) {
        drawCol3(idx, s, base)
        return
    }
    if (col == 3) {
        drawCol4(idx, s, base)
        return
    }
    if (col == 4) {
        drawCol5(idx, s, base)
        return
    }
    if (col == 5) {
        drawCol6(idx, s, base)
        return
    }
    if (col == 6) {
        drawCol7(idx, s, base)
        return
    }
    if (col == 7) {
        drawCol8(idx, s, base)
        return
    }
    if (col == 8) {
        drawCol9(idx, s, base)
        return
    }
    if (col == 9) {
        drawCol10(idx, s, base)
        return
    }
    basic.clearScreen()
}

/* ---------- input for the menu ---------- */

function waitMenu(): number {
    resetInput()
    menuCursor = 0
    let choice = -1
    while (choice < 0) {
        basic.pause(20)
        classifyPressed(input.runningTime() - 55)
        while (menuCursor < prM.length) {
            let m = prM[menuCursor]
            menuCursor += 1
            if (m == 3) {
                choice = 3
            } else if (m == 1) {
                choice = 1
            } else if (m == 2) {
                choice = 2
            }
            if (choice >= 0) {
                break
            }
        }
        if (shakeFlag == 1) {
            shakeFlag = 0
            choice = 9
        }
    }
    basic.pause(140)
    return choice
}

/* ---------- screens ---------- */

function showColumnScreen() {
    shakeFlag = 0
    basic.showString("COL " + (selCol + 1))
    clr()
    let i = 0
    while (i <= selCol) {
        px(i % 5, 1 + Math.floor(i / 5) * 2)
        i += 1
    }
}

function showEntryScreen() {
    shakeFlag = 0
    entryIcon(selCol, selIdx)
    basic.pause(260)
    basic.showString(entryName(selCol, selIdx))
    basic.showString("" + (selIdx + 1) + "/" + PER_COL)
}

function showResult(score: number) {
    if (score >= 90) {
        showPattern("..#..", ".###.", "#####", ".###.", "..#..")
        basic.showString("SUPERB")
    } else if (score >= 70) {
        showPattern("#...#", "#...#", ".....", "#...#", ".###.")
        basic.showString("OK")
    } else {
        showPattern("#...#", ".#.#.", "..#..", ".#.#.", "#...#")
        basic.showString("TRY AGAIN")
    }
    basic.showString("" + score)
    basic.pause(600)
}

function main() {
    music.setVolume(150)
    installInput()
    input.onGesture(Gesture.Shake, function () {
        shakeFlag = 1
    })
    showPattern("#####", ".#.#.", "..#..", ".#.#.", "#####")
    basic.pause(300)
    selCol = 0
    selIdx = 0
    while (true) {
        if (menuMode == 0) {
            showColumnScreen()
        } else {
            showEntryScreen()
        }
        let c = waitMenu()
        if (menuMode == 0) {
            if (c == 1) {
                selCol = (selCol + 1) % COLS
            } else if (c == 2) {
                selCol = (selCol + COLS - 1) % COLS
            } else if (c == 3) {
                menuMode = 1
                selIdx = 0
            }
        } else {
            if (c == 1) {
                selIdx = (selIdx + 1) % PER_COL
            } else if (c == 2) {
                selIdx = (selIdx + PER_COL - 1) % PER_COL
            } else if (c == 9) {
                menuMode = 0
            } else if (c == 3) {
                let score = playEntry(selCol, selIdx)
                showResult(score)
                if (selIdx < PER_COL - 1) {
                    selIdx += 1
                } else {
                    selCol = (selCol + 1) % COLS
                    selIdx = 0
                }
            }
        }
    }
}
