let keypadList = document.querySelectorAll(".keypads");

for (let i = 0; i < keypadList.length; i++) {
    keypadList[i].id = `keypad-${i + 1}`;
}

let blackPadList = document.querySelectorAll(".black-pad");

for (let i = 0; i < blackPadList.length; i++) {
    blackPadList[i].id = `black-pad-${i + 1}`
}

// helper-function
// --------------------------------------------------
// keypadList.forEach((_, idx) => {
//     songs.push({
//         padId: `keypad-${idx + 1}`,
//         songURL: './piano_audios/A0.mp3'
//     })
// })

// blackPadList.forEach((_, idx) => {
//     songs.push({
//         padId: `black-pad-${idx + 1}`,
//         songURL: './piano_audios/A0.mp3'
//     })
// })


const songs = [
    {
        padId: 'keypad-1',
        songURL: './piano_audios/A0.mp3'
    },
    {
        padId: 'keypad-2',
        songURL: './piano_audios/A1.mp3'
    },
    {
        padId: 'keypad-3',
        songURL: './piano_audios/A2.mp3'
    },
    {
        padId: 'keypad-4',
        songURL: './piano_audios/A3.mp3'
    },
    {
        padId: 'keypad-5',
        songURL: './piano_audios/A4.mp3'
    },
    {
        padId: 'keypad-6',
        songURL: './piano_audios/A5.mp3'
    },
    {
        padId: 'keypad-7',
        songURL: './piano_audios/A6.mp3'
    },
    {
        padId: 'keypad-8',
        songURL: './piano_audios/A7.mp3'
    },
    {
        padId: 'keypad-9',
        songURL: './piano_audios/C1.mp3'
    },
    {
        padId: 'keypad-10',
        songURL: './piano_audios/C2.mp3'
    },
    {
        padId: 'keypad-11',
        songURL: './piano_audios/C3.mp3'
    },
    {
        padId: 'keypad-12',
        songURL: './piano_audios/C4.mp3'
    },
    {
        padId: 'keypad-13',
        songURL: './piano_audios/C5.mp3'
    },
    {
        padId: 'keypad-14',
        songURL: './piano_audios/C6.mp3'
    },
    {
        padId: 'keypad-15',
        songURL: './piano_audios/C7.mp3'
    },
    {
        padId: 'keypad-16',
        songURL: './piano_audios/C8.mp3'
    },
    {
        padId: 'keypad-17',
        songURL: './piano_audios/Ds1.mp3'
    },
    {
        padId: 'black-pad-1',
        songURL: './piano_audios/Ds2.mp3'
    },
    {
        padId: 'black-pad-2',
        songURL: './piano_audios/Ds3.mp3'
    },
    {
        padId: 'black-pad-3',
        songURL: './piano_audios/Ds4.mp3'
    },
    {
        padId: 'black-pad-4',
        songURL: './piano_audios/Ds5.mp3'
    },
    {
        padId: 'black-pad-5',
        songURL: './piano_audios/Ds6.mp3'
    },
    {
        padId: 'black-pad-6',
        songURL: './piano_audios/Ds7.mp3'
    },
    {
        padId: 'black-pad-7',
        songURL: './piano_audios/Fs1.mp3'
    },
    {
        padId: 'black-pad-8',
        songURL: './piano_audios/Fs2.mp3'
    },
    {
        padId: 'black-pad-9',
        songURL: './piano_audios/Fs3.mp3'
    },
    {
        padId: 'black-pad-10',
        songURL: './piano_audios/Fs4.mp3'
    },
    {
        padId: 'black-pad-11',
        songURL: './piano_audios/Fs5.mp3'
    },
    {
        padId: 'black-pad-12',
        songURL: './piano_audios/Fs6.mp3'
    }
];

let mappedSong = Object.fromEntries(songs.map(value => [value.padId, value.songURL])
);

// console.log(mappedSong);

let piano = document.querySelector(".piano");

piano.addEventListener("click", event => {

    let selectedPad = event.target.id;
    let song = new Audio(mappedSong[selectedPad]);
    song.play();

});