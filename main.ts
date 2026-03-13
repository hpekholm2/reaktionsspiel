function richtigGeantwortet () {
    let SiegerID = 0
    rundeGewonnen = true
    if (SiegerID == 1) {
        punkteS1 += 1
    } else if (SiegerID == 2) {
        punkteS2 += 1
    } else if (SiegerID == 3) {
        aktion += 1
    } else {
        punkteS4 += 1
    }
    basic.setLedColor(0x00ff00)
    basic.showString("S")
    basic.showNumber(SiegerID)
    basic.pause(1500)
    radio.sendValue("gewinner", SiegerID)
    basic.pause(1000)
    basic.setLedColor(0x000000)
    basic.clearScreen()
}
function Signal_anzeigen () {
    if (aktuelleAufgabe == 1) {
        basic.setLedColor(0x00ff00)
        basic.showLeds(`
            . . # . .
            . # . # .
            # . . . #
            # # # # #
            # . . . #
            `)
        music.play(music.tonePlayable(880, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else if (aktuelleAufgabe == 2) {
        basic.setLedColor(0xff0000)
        basic.showLeds(`
            # # # . .
            # . . # .
            # # # . .
            # . . # .
            # # # . .
            `)
        music.play(music.tonePlayable(220, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        basic.setLedColor(0x00ffff)
    }
    basic.showLeds(`
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
    music.play(music.tonePlayable(440, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    rundeStarten()
}
radio.onReceivedNumber(function (receivedNumber) {
    if (rundeAktiv == (true && rundeGewonnen == false)) {
        antwortVerarbeiten()
    }
})
function falschGeantwortet () {
    if (SpielerID == 1) {
        punkteS1 += -1
    } else if (SpielerID == 2) {
        punkteS2 += -1
    } else if (SpielerID == 3) {
        punkteS3 += -1
    } else {
        punkteS4 += -1
    }
    radio.sendValue("falsch", SpielerID)
}
function antwortVerarbeiten () {
    SpielerID = Math.idiv(21, 10)
    aktion = 21 % 10
    if (SpielerID > 1 && SpielerID < 4) {
        if (aktion == aktuelleAufgabe) {
            richtigGeantwortet()
        }
    } else {
        falschGeantwortet()
    }
}
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    if (rundeAktiv == false) {
        rundeStarten()
    }
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    if (rundeAktiv == false) {
        punkteVisualisieren()
        basic.pause(3000)
        basic.clearScreen()
    }
})
function rundeStarten () {
    rundeAktiv = true
    rundeGewonnen = false
    aktuelleAufgabe = randint(1, 3)
    radio.sendNumber(aktuelleAufgabe)
    basic.pause(5000)
    if (rundeGewonnen) {
        basic.showString("---")
        basic.setLedColor(0x000000)
    }
    rundeAktiv = false
}
function punkteVisualisieren () {
	
}
let SpielerID = 0
let aktion = 0
let rundeGewonnen = false
let rundeAktiv = false
let aktuelleAufgabe = 0
radio.setGroup(1)
let punkteS1 = 0
let punkteS2 = 0
let punkteS3 = 0
let punkteS4 = 0
aktuelleAufgabe = 0
rundeAktiv = false
rundeGewonnen = false
basic.showLeds(`
    . . . . #
    . . . # .
    # . # . .
    . # . . .
    . . . . .
    `)
basic.forever(function () {
	
})
