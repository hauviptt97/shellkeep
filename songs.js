// The tunes of Shellkeep, read by music.js. Numbers are steps of the scale, ' an octave up, - holds, . rests, | bar.
const SONGS = {
  march: { // sunny lands: a turtle on the march
    bpm: 108, key: 60, sing: 12, swing: .06, lead: ['marimba', 'reed', 'pluck', 'flute'], form: ['I', 'A', 'B', 'A+', 'B+'],
    parts: {
      I: { ch: '1 5', mel: '. . . . . . . . | . . . . . . . .' },
      A: { ch: '1 5 6 3 4 1 2 5', mel: "1' - 5 5 3 - 5 - | 7 - 5 5 2' - 7 - | 1' - 6 6 3 - 6 - | 7 - 5 - 3 - - - | 4 - 6 6 1' - 6 - | 5 - 3 3 1 - 3 - | 4 - 6 - 2' - 1' - | 7 - - - 5 - . ." },
      B: { ch: '4 5 1 6 4 5 1 1', mel: "6 - - 1' 4' - 1' - | 7 - - 2' 5' - 2' - | 3' - - 1' 5 - 1' - | 1' - - 6 3 - 6 - | 4' - 1' - 6 - 1' - | 2' - 7 - 5 - 7 - | 1' - 1' 1' 5 - 3 - | 1' - - - . . . ." },
    },
    comp: { ins: 'pluck', pat: '. . x . . . x x', oct: 0, v: .05 }, bass: { pat: '0 . . . 5 . . .', v: .22, len: 2 }, pad: { ins: 'soft', v: .011 },
    drums: { kick: 'x...x...x...x...', snare: '..o...x...o...xo', shake: 'o.x.o.x.o.x.o.x.' },
  },
  wilds: { // snow, lava, swamp, moon: the far lands
    bpm: 100, key: 62, scale: 'dorian', lead: ['flute', 'bell', 'kalimba', 'reed'], sing: 12, form: ['I', 'A', 'B', 'A+', 'B'],
    parts: {
      I: { ch: '1 4', mel: '. . . . . . . . | . . . . . . . .' },
      A: { ch: '1 4 1 4 3 7 4 1', mel: "1 - 3 - 5 - 3 - | 4 - - 6 1' - 6 - | 5 - - 3 1 - 3 - | 6 - 4 - 6 - - - | 7 - 5 - 3 - 5 - | 7 - - 2' 4' - 2' - | 1' - 6 - 4 - 6 - | 5 - - - . . . ." },
      B: { ch: '7 1 7 1 4 3 4 1', mel: "2' - 7 - 4 - 7 - | 1' - 5 - 3 - 5 - | 2' - 4' - 2' - 7 - | 3' - - - 1' - 5 - | 1' - 6 - 1' - 4' - | 3' - 7 - 5 - 7 - | 6 - - 4 1 - 4 - | 1 - - - . . . ." },
    },
    comp: { ins: 'pluck', pat: '0 2 1 2 3 2 1 2', oct: 0, v: .04, len: 1.4 }, pad: { ins: 'warm', v: .013 }, bass: { pat: '0 . . 0 . . 5 .', v: .22, len: 1.8 },
    drums: { kick: 'x.....x.x.......', snare: '....o.......o...', shake: 'o.o.x.o.o.o.x.oo', block: '..........x.....' },
  },
  boss: { // something large is coming
    bpm: 128, key: 57, scale: 'minor', sing: 12, lead: ['reed', 'square'], form: ['A', 'A+', 'B', 'A'],
    parts: {
      A: { ch: '1 7 6 V 1 7 6 V', mel: "5 - 5 3 1 - 3 - | 4 - 4 2 7, - 2 - | 3 - 3 1 6, - 1 - | 2 - 5 - 7# - - - | 1' - 1' 5 3 - 5 - | 7 - 7 4 2 - 4 - | 6 - 6 3 1 - 3 - | 5 - 7# - 2' - - -" },
      B: { ch: '4 4 1 1 6 6 V V', mel: "4' - 1' - 6 - 1' - | 4' 3' 1' - 6 - 4 - | 3' - 1' - 5 - 1' - | 3' 2' 1' - 5 - 3 - | 3' - 1' - 6 - 1' - | 1' 6 3 - 6 - 1' - | 2' - 7# - 5 - 7# - | 2' 2' 2' . 5' - - ." },
    },
    comp: { ins: 'pizz', pat: 'x . x x . x x .', oct: 0, v: .05 }, bass: { pat: '0 0 . 0 0 . 0 5', v: .21, len: 1, oct: -12 }, pad: { ins: 'warm', v: .01 },
    drums: { kick: 'x..x..x.x..x..x.', snare: '....x.......x..o', hat: 'x.x.x.x.x.x.x.x.', tom: '.............xxx' },
  },
};
