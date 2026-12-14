/* ============================================================
 *  Column 6 (Set 6)
 *  Launch Party / Donk-Donk / Bossa Nova / Love Rap + Remix 6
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

function drawCol6(idx: number, s: number, base: number) {
    if (idx == 0) {
        launchDraw(s)
    } else if (idx == 1) {
        donkDraw(s)
    } else if (idx == 2) {
        bossaDraw(s)
    } else if (idx == 3) {
        rapDraw(s)
    } else {
        drawRemix(s)
    }
}

/* ---------- Launch Party (120 BPM) ----------
 * Four rockets, four countdowns: red from 3, party popper from 5, bell
 * from 7 and the bowling pin from 1 with a long wait. Launch (A) at 0. */
function launchParty(): number {
    beginPlay(60000 / 120 / 2)
    let base = countIn(2)
    let b = 2
    cueNote(base + b * 2, DING, 40)
    cueNote(base + (b + 1) * 2, DING, 40)
    cueNote(base + (b + 2) * 2, DING, 55)
    note(base + (b + 3) * 2, 1, 0)
    // party popper: five quick counts
    b = 8
    let k = 0
    while (k < 5) {
        cueNote(base + b * 2 + k, DING, 25)
        k += 1
    }
    note(base + (b + 3) * 2, 1, 0)
    // bell rocket: seven quick counts
    b = 14
    k = 0
    while (k < 7) {
        cueNote(base + b * 2 + k, TOCK, 20)
        k += 1
    }
    note(base + (b + 3) * 2, 1, 0)
    // bowling pin: one ding and a long wait
    b = 20
    cueNote(base + b * 2, DING, 60)
    note(base + (b + 4) * 2, 1, 0)
    // a last red rocket
    b = 26
    cueNote(base + b * 2, DING, 40)
    cueNote(base + (b + 1) * 2, DING, 40)
    cueNote(base + (b + 2) * 2, DING, 55)
    note(base + (b + 3) * 2, 1, 0)
    return runScene(base, base + 34 * 2)
}

function launchDraw(s: number) {
    px(2, 3)
    px(1, 4)
    px(3, 4)
    approach(s, 1, 5)
}

/* ---------- Donk-Donk (125 BPM) ----------
 * The alien calls the rhythm: "donk-donk" is two hits (beat, offbeat),
 * "deet-deet-daah" is three. */
function donkDonk(): number {
    beginPlay(60000 / 125 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 3) {
        cueNote(base + b * 2, OOK, 40)
        note(base + b * 2, 1, 0)
        note(base + b * 2 + 1, 1, 0)
        b += 4
        i += 1
    }
    cueNote(base + b * 2, VOICE1, 35)
    cueNote(base + b * 2 + 1, VOICE2, 35)
    cueNote(base + (b + 1) * 2, VOICE3, 45)
    note(base + b * 2, 1, 0)
    note(base + b * 2 + 1, 1, 0)
    note(base + (b + 1) * 2, 1, 0)
    b += 4
    i = 0
    while (i < 2) {
        cueNote(base + b * 2, OOK, 40)
        note(base + b * 2, 1, 0)
        note(base + b * 2 + 1, 1, 0)
        b += 4
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function donkDraw(s: number) {
    px(0, 3)
    px(2, 3)
    px(4, 3)
    approach(s, 1, 4)
}

/* ---------- Bossa Nova (110 BPM) ----------
 * Bump the cube on the left, then the two-ball string on the right
 * (beat plus offbeat) after the "turn" cue. */
function bossaNova(): number {
    beginPlay(60000 / 110 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 4) {
        cueNote(base + b * 2 - 1, HUM, 30)
        note(base + b * 2, 1, 0)
        b += 2
        i += 1
    }
    cueNote(base + b * 2, VOICE3, 45)          // "turn!"
    b += 2
    i = 0
    while (i < 3) {
        cueNote(base + b * 2 - 1, HUM, 30)
        note(base + b * 2, 1, 0)
        note(base + b * 2 + 1, 1, 0)
        b += 2
        i += 1
    }
    cueNote(base + b * 2, VOICE3, 45)          // "spin!"
    b += 2
    note(base + b * 2, 1, 0)
    note(base + b * 2 + 1, 1, 0)
    return runScene(base, base + b * 2 + 4)
}

function bossaDraw(s: number) {
    dots(4, 5)
    px(2, 2)
    approach(s, 2, 4)
}

/* ---------- Love Rap (110 BPM) ----------
 * MC Adore drops a phrase; repeat it back with A one beat later. */
function loveRap(): number {
    beginPlay(60000 / 110 / 2)
    let base = countIn(2)
    let b = 2
    let i = 0
    while (i < 3) {
        cueNote(base + b * 2, VOICE1, 45)
        cueNote(base + b * 2 + 1, VOICE2, 30)
        note(base + (b + 2) * 2, 1, 0)
        b += 5
        i += 1
    }
    // "fo' sho'" (short)
    cueNote(base + b * 2, VOICE2, 30)
    note(base + b * 2 + 2, 1, 0)
    b += 4
    // "all about you" (long)
    cueNote(base + b * 2, VOICE1, 40)
    cueNote(base + b * 2 + 1, VOICE2, 40)
    cueNote(base + (b + 1) * 2, VOICE1, 40)
    note(base + (b + 3) * 2, 1, 0)
    b += 5
    i = 0
    while (i < 2) {
        cueNote(base + b * 2, VOICE1, 45)
        cueNote(base + b * 2 + 1, VOICE2, 30)
        note(base + (b + 2) * 2, 1, 0)
        b += 5
        i += 1
    }
    return runScene(base, base + b * 2 + 2)
}

function rapDraw(s: number) {
    px(4, 3)
    px(4, 1)
    px(3, 2)
    approach(s, 2, 4)
}

/* ---------- Remix 6 (130 BPM) ----------
 * Original order: Love Rap, Donk-Donk, Love Rap, Donk-Donk, Bossa Nova,
 * Love Rap, Launch Party, ... */
function remix6(): number {
    let segs = [K_RAP, K_DONK, K_RAP, K_DONK, K_BOSSA, K_RAP, K_LAUNCH, K_RAP, K_LAUNCH, K_RAP, K_LAUNCH, K_RAP, K_LAUNCH, K_DONK, K_LAUNCH, K_DONK, K_BOSSA, K_LAUNCH, K_BOSSA, K_LAUNCH]
    return runRemix(130, segs, 2)
}
