/* ============================================================
 *  Rhythm Heaven Fever - micro:bit demake
 *  screens.ts - boot, menu, results and dispatch
 *
 *  Menu:  A = next, B = go, A+B = also go / back, shake = back
 *  Nothing scrolls in the menu: every screen is drawn at once.
 * ============================================================ */

const COLS = 10         // columns shipped so far (bumped per commit)
const PER_COL = 5       // 4 games + the column's Remix

let selCol = 0
let selIdx = 0
let menuMode = 0        // 0 = column picker, 1 = game picker
let menuCursor = 0
let shakeFlag = 0

/* Letters used by the legend (3x5, after the digits 0-9). */
const LED_A = 10
const LED_B = 11

/* ---------- 5x5 pattern helpers ---------- */

function showPattern(a: string, b: string, c: string, d: string, e: string) {
    basic.clearScreen()
    drawRowAt(0, 0, a)
    drawRowAt(0, 1, b)
    drawRowAt(0, 2, c)
    drawRowAt(0, 3, d)
    drawRowAt(0, 4, e)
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

/* ---------- input for the menu ---------- */

function waitMenu(): number {
    resetInput()
    menuCursor = 0
    let choice = -1
    while (choice < 0) {
        basic.pause(15)
        classifyPressed(input.runningTime() - 60)
        while (menuCursor < prM.length) {
            let m = prM[menuCursor]
            menuCursor += 1
            if (m == 1) {
                choice = 1
            } else if (m == 2) {
                choice = 2
            } else {
                choice = 3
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
    basic.pause(120)
    return choice
}

/* ---------- screens ---------- */

/* Column 1..10 as digits, with a bar on the right showing the way
 * through all ten columns. */
function colScreen() {
    clr()
    if (selCol < 9) {
        drawNumber(1, selCol + 1)
    } else {
        drawNumber(0, 10)
    }
    let k = Math.round((selCol + 1) * 5 / COLS)
    let i = 0
    while (i < k) {
        px(4, 4 - i)
        i += 1
    }
}

/* The game itself: its 5x5 icon, with 1..5 dots on the bottom row
 * showing which game of the column it is. */
function gameScreen() {
    entryIcon(selCol, selIdx)
    let i = 0
    while (i < 5) {
        upx(i, 4)
        i += 1
    }
    dots(4, selIdx + 1)
}

function showResult(score: number) {
    clr()
    if (score >= 90) {
        showPattern("..#..", ".###.", "#####", ".###.", "..#..")
        music.playTone(VOICES[0], 70)
        music.playTone(VOICES[2], 70)
        music.playTone(DING, 160)
    } else if (score >= 70) {
        showPattern("....#", "...#.", "#.#..", ".#...", ".....")
        music.playTone(VOICES[0], 80)
        music.playTone(VOICES[1], 120)
    } else {
        showPattern("#...#", ".#.#.", "..#..", ".#.#.", "#...#")
        music.playTone(MISS_TONE, 120)
        music.playTone(MISS_TONE - 40, 160)
    }
    basic.pause(900)
    clr()
    let tens = Math.round(score / 10)
    if (tens > 10) {
        tens = 10
    }
    if (tens < 0) {
        tens = 0
    }
    if (tens < 10) {
        drawNumber(1, tens)
    } else {
        drawNumber(0, 10)
    }
    basic.pause(1400)
}

/* Two quick legend screens: a dot is A, a tall bar is B. */
function boot() {
    showPattern("#####", ".#.#.", "..#..", ".#.#.", "#####")
    basic.pause(600)
    clr()
    drawDigit(0, 0, LED_A)
    px(4, 2)
    music.playTone(VOICES[0], 70)
    basic.pause(700)
    clr()
    drawDigit(0, 0, LED_B)
    px(4, 1)
    px(4, 2)
    music.playTone(HEAVY_CUE, 110)
    basic.pause(700)
    basic.showString("A NEXT B GO")
}

function main() {
    music.setVolume(120)
    installInput()
    input.onGesture(Gesture.Shake, function () {
        shakeFlag = 1
    })
    boot()
    selCol = 0
    selIdx = 0
    menuMode = 0
    while (true) {
        if (menuMode == 0) {
            colScreen()
        } else {
            gameScreen()
        }
        let c = waitMenu()
        if (menuMode == 0) {
            if (c == 1) {
                selCol = (selCol + 1) % COLS
            } else if (c == 2 || c == 3) {
                menuMode = 1
                selIdx = 0
            }
        } else {
            if (c == 1) {
                selIdx = (selIdx + 1) % PER_COL
            } else if (c == 9) {
                menuMode = 0
            } else if (c == 3) {
                menuMode = 0
            } else if (c == 2) {
                clr()
                entryIcon(selCol, selIdx)
                basic.pause(450)
                let score = playEntry(selCol, selIdx)
                showResult(score)
                if (selIdx < PER_COL - 1) {
                    selIdx += 1
                } else {
                    selIdx = 0
                    selCol = (selCol + 1) % COLS
                }
            }
        }
    }
}
