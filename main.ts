function richtigGeantwortet () {
    rundeGewonnen = true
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
    	
    }
})
function falschGeantwortet () {
	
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
let aktion = 0
let SpielerID = 0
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
basic.forever(function () {
	
})
