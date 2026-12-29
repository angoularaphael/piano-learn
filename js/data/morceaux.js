// Bibliotheque. "lecon" = lecon du parcours ; "demo" = version piano jouable depuis cette page.
export const MORCEAUX = [
  {
    id: 'industry-baby',
    titre: 'Industry Baby',
    auteur: 'Lil Nas X, Jack Harlow',
    palier: 3,
    type: 'actuel',
    libre: true,
    lecon: null,
    // Le morceau tourne a 150 BPM, mais cette transcription est notee en demi-temps :
    // 75 ici redonne la vraie vitesse (refrain : environ une note toutes les 0,8 temps a 150).
    tempo: 75,
    texte: 'Industry Baby à sa vraie vitesse, en mi bémol mineur comme l\'original. Riff, refrain, couplet, refrain. Main droite, suis-moi jusqu\'au bout.',
    demo: industryBabyDemo(),
  },

  {
    id: 'rush-e',
    titre: 'Rush E',
    auteur: 'Andrew Wrangell / Sheet Music Boss',
    palier: 8,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 156,
    texte: 'Rush E, la version jouable. C\'est en la mineur, pas en mi : le gag, c\'est d\'enfoncer le mi encore et encore, puis le thème. Je joue au tempo du morceau.',
    demo: rushEDemo(),
  },
  {
    id: 'axel-f',
    titre: 'Axel F',
    auteur: 'Crazy Frog / Harold Faltermeyer',
    palier: 4,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 138,
    texte: 'Axel F, version Crazy Frog, en ré mineur à 138 BPM. Le riff : ré... fa, ré ré sol ré do. Puis ré... la, ré ré si bémol la fa. Et la fin qui monte au ré aigu.',
    demo: axelFDemo(),
  },
  {
    id: 'someone-like-you',
    titre: 'Someone Like You',
    auteur: 'Adele',
    palier: 6,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 68,
    texte: 'Someone Like You, en la majeur. Le riff d\'arpèges d\'Adele, puis le refrain « Never mind, I\'ll find someone like you ». Main droite, en douceur.',
    demo: someoneLikeYouDemo(),
  },
  {
    id: 'all-of-me',
    titre: 'All of Me',
    auteur: 'John Legend',
    palier: 7,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 63,
    texte: 'All of Me, le refrain de John Legend. « Cause all of me loves all of you ». Piano-ballade lente, prends ton temps sur chaque note.',
    demo: allOfMeDemo(),
  },
  {
    id: 'perfect-ed-sheeran',
    titre: 'Perfect',
    auteur: 'Ed Sheeran',
    palier: 6,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 95,
    texte: 'Perfect, en sol majeur. La valse d\'Ed Sheeran, trois temps par mesure : « I found a love for me ». Compte un-deux-trois.',
    demo: perfectDemo(),
  },
  {
    id: 'thinking-out-loud',
    titre: 'Thinking Out Loud',
    auteur: 'Ed Sheeran',
    palier: 6,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 79,
    texte: 'Thinking Out Loud, en ré majeur. La ballade d\'Ed Sheeran, groovy et lente. « When your legs don\'t work like they used to before ».',
    demo: thinkingOutLoudDemo(),
  },
  {
    id: 'believer',
    titre: 'Believer',
    auteur: 'Imagine Dragons',
    palier: 5,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 125,
    texte: 'Believer, en la mineur. Le refrain qui tape : « Pain ! You made me a, you made me a believer ». Le « Pain ! » saute haut, accroche-toi.',
    demo: believerDemo(),
  },
  {
    id: 'if-i-aint-got-you',
    titre: 'If I Ain\'t Got You',
    auteur: 'Alicia Keys',
    palier: 7,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 72,
    texte: 'If I Ain\'t Got You, en mi bémol majeur. La ballade soul d\'Alicia Keys. Le refrain « Some people want it all »… toute la mélodie.',
    demo: ifIAintGotYouDemo(),
  },
  {
    id: 'demons',
    titre: 'Demons',
    auteur: 'Imagine Dragons',
    palier: 5,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 90,
    texte: 'Demons, en do majeur. Le refrain « When you feel my heat, look into my eyes ». Lent et posé, main droite.',
    demo: demonsDemo(),
  },
  {
    id: 'enemy',
    titre: 'Enemy',
    auteur: 'Imagine Dragons, JID',
    palier: 5,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 154,
    texte: 'Enemy (Arcane), en si mineur, à 154 BPM. Le refrain « Oh, the misery, everybody wants to be my enemy ». Main droite.',
    demo: enemyDemo(),
  },
  {
    id: 'photograph',
    titre: 'Photograph',
    auteur: 'Ed Sheeran',
    palier: 6,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 108,
    texte: 'Photograph, en mi majeur. La ballade d\'Ed Sheeran, le refrain « Loving can hurt, loving can hurt sometimes ». Main droite.',
    demo: photographDemo(),
  },
  {
    id: 'hello-adele',
    titre: 'Hello',
    auteur: 'Adele',
    palier: 7,
    type: 'actuel',
    libre: true,
    lecon: null,
    tempo: 79,
    texte: 'Hello, en fa mineur. Le refrain qui monte d\'Adele : « Hello from the other side ». Chante dans ta tête en jouant.',
    demo: helloAdeleDemo(),
  },
  { id: 'clair-de-lune', titre: 'Au clair de la lune', auteur: 'Traditionnel', palier: 1, type: 'classique', lecon: '1-7' },
  { id: 'ah-vous-dirai-je', titre: 'Ah ! vous dirai-je, maman', auteur: 'Traditionnel', palier: 2, type: 'classique', lecon: '2-3' },
  { id: 'frere-jacques', titre: 'Frère Jacques', auteur: 'Traditionnel', palier: 2, type: 'classique', lecon: '2-6' },
  { id: 'ode-joie', titre: 'Ode à la joie', auteur: 'Beethoven', palier: 3, type: 'classique' },
  { id: 'jingle-bells', titre: 'Jingle Bells', auteur: 'J. Pierpont', palier: 5, type: 'classique' },
  { id: 'lettre-elise', titre: 'Lettre à Élise', auteur: 'Beethoven', palier: 6, type: 'classique' },
  { id: 'canon', titre: 'Canon en ré', auteur: 'Pachelbel', palier: 7, type: 'classique' },
  { id: 'gymnopedie', titre: 'Gymnopédie n°1', auteur: 'Satie', palier: 8, type: 'classique' },
].filter((m) => !m.brouillon);

// D# mineur, 150 BPM. Riff + refrains + couplet Jack + outro.
function industryBabyDemo() {
  const riff = (n) => [
    [n, 0.75], [n, 0.25], [n, 0.5], [n, 0.25], [n, 0.5], [n, 0.75],
  ];
  const baby = [
    [70, 0.25], [68, 0.25], [70, 0.5], [66, 1],
    [70, 0.25], [68, 0.25], [70, 0.5], [66, 1],
    [70, 0.25], [68, 0.25], [70, 0.25], [68, 0.25], [66, 0.25], [66, 0.75],
    [70, 0.25], [68, 0.25], [70, 0.5], [66, 1],
  ];
  const industry = [
    [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [75, 1],
    [70, 0.5], [66, 0.5], [68, 0.25], [66, 0.25], [65, 1],
    [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [75, 1],
    [70, 1.5],
    [75, 0.25], [75, 0.25], [77, 0.25], [77, 0.25], [78, 0.25], [77, 0.25], [75, 0.25], [73, 0.25], [75, 1],
    [70, 0.5], [66, 0.5], [68, 0.25], [66, 0.25], [65, 1],
    [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [70, 0.25], [75, 1],
    [70, 2],
  ];
  const couplet = [
    [63, 0.5], [65, 0.5], [66, 0.5], [70, 0.25], [68, 0.25], [66, 1],
    [68, 0.25], [66, 0.25], [65, 1],
    [65, 0.25], [65, 0.25], [65, 0.25], [65, 0.25], [66, 0.25], [65, 0.25], [63, 1],
    [63, 0.5], [65, 0.5], [66, 0.5], [70, 0.25], [68, 0.25], [66, 1],
    [68, 0.25], [66, 0.25], [65, 1],
    [65, 0.25], [65, 0.25], [65, 0.25], [65, 0.25], [65, 0.25], [66, 0.25], [65, 0.25], [63, 1],
    [70, 0.25], [70, 0.25], [70, 0.25], [68, 0.25], [68, 0.25], [66, 0.25],
    [68, 0.25], [66, 0.25], [68, 0.25], [66, 0.25], [68, 0.25], [66, 0.25], [63, 1],
    [70, 0.25], [70, 0.25], [70, 0.25], [68, 0.25], [68, 0.25], [66, 0.25],
    [68, 0.25], [66, 0.25], [68, 0.25], [66, 0.25], [68, 0.25], [70, 0.5], [70, 1],
    [63, 0.5], [65, 0.5], [66, 0.5], [70, 0.25], [68, 0.25], [66, 1],
    [68, 0.25], [66, 0.25], [65, 1],
    [65, 0.25], [65, 0.25], [65, 0.25], [65, 0.25], [65, 0.25], [66, 0.25], [65, 0.25], [63, 1.5],
    [61, 0.25], [63, 0.5], [68, 0.5], [66, 1],
    [68, 0.25], [66, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.5],
    [68, 0.25], [66, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [63, 0.5],
    [68, 0.25], [66, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [63, 0.5],
    [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [63, 0.5],
    [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [70, 0.25], [66, 0.25], [68, 1],
    [70, 0.25], [70, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [63, 0.5],
    [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [68, 0.25], [70, 0.25], [68, 0.25], [63, 1],
    [63, 0.25], [66, 0.25], [66, 0.25], [65, 0.25], [66, 0.25], [66, 0.25], [66, 0.25], [66, 0.25],
    [70, 0.25], [68, 0.25], [63, 0.5], [63, 0.5], [63, 0.5], [63, 1],
    [63, 0.25], [63, 0.25], [68, 1], [65, 1],
    [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25],
    [68, 0.5], [65, 1],
    [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25], [63, 0.25], [61, 0.25],
    [68, 0.5], [65, 1],
    [63, 0.5], [61, 0.25], [63, 0.5], [63, 0.25], [61, 0.25], [63, 0.5],
  ];
  return [
    ...riff(63), ...riff(70), ...riff(75), [75, 2],
    ...riff(63), ...riff(70), ...riff(75), [75, 1],
    ...baby, ...baby,
    ...industry,
    ...baby, ...baby,
    ...couplet,
    ...industry,
    ...baby, ...baby,
    ...riff(63), ...riff(70), ...riff(75), [75, 2],
  ];
}

function rushEDemo() {
  const acc = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  const parse = (str) => str.trim().split(/\s+/).flatMap((tok) => {
    const m = tok.match(/^([A-G]#?)(\d)(?:\*(\d+))?(?::([\d.]+))?$/);
    const midi = 12 * (+m[2] + 1) + acc[m[1]];
    const times = +(m[3] || 1);
    const dur = m[4] ? +m[4] : 0.25;
    return Array.from({ length: times }, () => [midi, dur]);
  });
  // Version jouable (A mineur, 156 BPM) : mi marteles, theme, montee, milieu, modulation sib.
  const theme = parse(`
    E4*21 F4 E4 D#4 E4:0.75
    A4:0.5 C5:0.5 D5*5 C5 B4 D5 C5*5 B4 A4 C5 B4*4
    F#4:0.5 B4:0.5 G#4:1
  `);
  const montee = parse(`
    E4*18 F4 E4 D#4 E4:0.5
    A4 C5 E5 A5 C6 D6 C6 B5 D6 C6 B5 A5 C6 B5 A5 G#5 B5 A5
    E5 C5 A4 F4 E4 D4 C4 B3 A3 G#3 B3 A3:1
  `);
  const milieu = parse(`
    D4 C#4 D4 E4 F4 E4 D4 F4 E4 D4 C4 D4 E4:0.5
    C4 B3 A#3 B3 C4 D4 C4 B3 D4 C4 A3 C4 E4 A4 E4 C4 A3
    D4 C#4 D4 E4 F4 E4 D4 F4 E4 D4 C4 D4 E4 A4
    D4 F4 E4 C4 D4 B3 A3 E4 A4:1
  `);
  const sib = parse(`
    F4*22 F#4 F4 E4 F4:0.75
    A#4:0.5 C#5:0.5 D#5*5 C#5 C5 D#5 C#5*5 C5 A#4 C#5 C5*4
    G4:0.5 C5:0.5 A4:1
    F4*16 F#4 F4 E4 F4:0.5
    A#4 C#5 F5 A#5 C#6 D#6 C#6 C6 D#6 C#6 C6 A#5 C#6 C6 A#5 A5 C6 A#5
    F5 C#5 A#4 F#4 F4 D#4 C#4 C4 A#3 A3 C4 A#3:1
  `);
  return [...theme, ...montee, ...milieu, ...theme, ...montee, ...sib];
}

function axelFDemo() {
  // Re mineur (gamme : re mi fa sol la sib do), pour coller au backing. Noire = 1 temps.
  const D = 62, D5 = 74, F = 65, G = 67, A = 69, Bb = 70, C = 60, A3 = 57;
  const riff = [
    // Phrase 1 : re ... fa re, re sol re do   (= F Ab F, F Bb F Eb de l'original)
    [D, 1], [F, 0.5], [D, 0.5], [D, 0.5], [G, 0.5], [D, 0.5], [C, 0.5],
    // Phrase 2 : re ... la re, re sib la fa    (= F C F, F Db C Ab)
    [D, 1], [A, 0.5], [D, 0.5], [D, 0.5], [Bb, 0.5], [A, 0.5], [F, 0.5],
    // Phrase 3 : re re(aigu) re do, re do la re
    [D, 0.5], [D5, 0.5], [D, 0.5], [C, 0.5], [D, 0.5], [C, 0.5], [A3, 0.5], [D, 0.5],
    // Phrase 4 : re tenu
    [D, 2],
  ];
  // Reprise une octave plus haut, comme le synthe dans la version Crazy Frog
  const haut = riff.map(([m, d]) => [m + 12, d]);
  return [...riff, ...riff, ...haut, ...riff];
}

// La majeur. Arpeges du riff mythique puis la melodie du refrain.
function someoneLikeYouDemo() {
  const arp = (bass, top1, top2) => [
    [bass, 0.5], [top1, 0.5], [top2, 0.5], [top1, 0.5],
    [bass, 0.5], [top1, 0.5], [top2, 0.5], [top1, 0.5],
  ];
  // A - C#m/G# - F#m - F#m/E... simplifie : A, G#m, F#m, E
  const riff = [
    ...arp(69, 73, 76),
    ...arp(68, 73, 76),
    ...arp(66, 73, 78),
    ...arp(64, 73, 76),
  ];
  // "Never mind I'll find someone like you"
  const refrain = [
    [73, 0.5], [73, 0.5], [71, 0.5], [69, 0.5],
    [76, 0.5], [76, 0.5], [74, 0.5], [73, 0.5],
    [71, 0.5], [69, 2],
    [73, 0.5], [73, 0.5], [71, 0.5], [69, 0.5],
    [76, 0.5], [76, 0.5], [74, 0.5], [73, 0.5],
    [71, 0.5], [69, 2],
  ];
  return [...riff, ...riff, ...refrain, ...riff];
}

// La bemol majeur (simplifie en sol). Couplet puis refrain.
function allOfMeDemo() {
  // "What would I do without your smart mouth"
  const couplet = [
    [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [69, 0.5], [71, 1],
    [71, 0.5], [71, 0.5], [71, 0.5], [71, 0.5], [71, 0.5], [71, 0.5], [69, 0.5], [67, 1],
    [66, 0.5], [66, 0.5], [66, 0.5], [66, 0.5], [66, 0.5], [67, 0.5], [69, 0.5], [67, 1],
    [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [66, 1.5],
  ];
  // "Cause all of me loves all of you"
  const refrain = [
    [75, 0.5], [77, 0.5], [75, 1], [74, 0.5], [72, 0.5], [74, 1],
    [75, 0.5], [77, 0.5], [75, 1], [74, 0.5], [72, 0.5], [70, 1],
    [70, 0.5], [72, 0.5], [74, 0.5], [75, 0.5], [74, 1], [72, 1],
    [70, 0.5], [67, 0.5], [67, 2],
    // "Love your curves and all your edges"
    [75, 0.5], [77, 0.5], [75, 1], [74, 0.5], [72, 0.5], [74, 1],
    [75, 0.5], [77, 0.5], [75, 1], [74, 0.5], [72, 0.5], [70, 1],
    [70, 0.5], [72, 0.5], [74, 0.5], [75, 0.5], [74, 1], [72, 0.5], [70, 0.5],
    [67, 3],
  ];
  return [...couplet, ...refrain];
}

// Sol majeur, 3/4 (valse).
function perfectDemo() {
  // "I found a love, for me"
  const couplet = [
    [67, 1], [67, 1], [71, 1],
    [74, 1], [71, 1], [67, 1],
    [67, 1], [71, 1], [74, 1],
    [76, 2], [74, 1],
    [67, 1], [67, 1], [71, 1],
    [74, 1], [71, 1], [67, 1],
    [69, 1], [67, 1], [66, 1],
    [67, 3],
  ];
  // "Baby I'm dancing in the dark"
  const refrain = [
    [71, 0.5], [71, 0.5], [74, 1], [74, 1],
    [74, 0.5], [72, 0.5], [71, 0.5], [67, 0.5], [67, 1],
    [67, 0.5], [67, 0.5], [71, 1], [74, 1],
    [74, 0.5], [72, 0.5], [71, 0.5], [67, 0.5], [67, 1],
    [71, 0.5], [71, 0.5], [74, 1], [76, 1],
    [76, 0.5], [74, 0.5], [71, 0.5], [67, 0.5], [67, 1],
    [67, 0.5], [67, 0.5], [71, 1], [74, 1],
    [74, 0.5], [72, 0.5], [71, 0.5], [69, 0.5], [67, 2],
  ];
  return [...couplet, ...refrain];
}

// Re majeur, groove lent.
function thinkingOutLoudDemo() {
  // "When your legs don't work like they used to before"
  const couplet = [
    [66, 0.5], [66, 0.5], [69, 0.5], [71, 0.5], [71, 1],
    [71, 0.5], [69, 0.5], [71, 0.5], [73, 0.5], [71, 1],
    [66, 0.5], [66, 0.5], [69, 0.5], [71, 0.5], [71, 1],
    [71, 0.5], [69, 0.5], [71, 0.5], [73, 0.5], [71, 1],
  ];
  // "So honey now take me into your loving arms"
  const refrain = [
    [69, 0.5], [71, 0.5], [73, 1], [74, 0.5], [73, 0.5], [71, 1],
    [69, 0.5], [71, 0.5], [73, 1], [74, 0.5], [73, 0.5], [69, 1],
    [73, 0.5], [73, 0.5], [74, 1], [76, 0.5], [74, 0.5], [73, 1],
    [71, 0.5], [69, 0.5], [66, 2],
  ];
  return [...couplet, ...refrain];
}

function believerDemo() {
  // La mineur (transcription noobnotes "key of A", notes reelles).
  // Couplet "First things first, I'ma say all the words inside my head"
  const couplet = [
    [69, 0.5], [77, 0.5], [74, 1],                                                      // First things first
    [74, 0.5], [72, 0.5], [74, 0.5], [74, 0.5], [76, 0.5], [74, 0.5], [72, 0.5], [69, 0.5], [67, 0.5], [69, 0.5],
    [76, 0.5], [74, 0.5], [74, 0.5], [72, 0.5], [74, 1],
    [74, 0.5], [76, 0.5], [74, 0.5], [72, 0.5], [69, 0.5], [67, 0.5], [69, 0.5],
    [72, 1], [69, 1],                                                                   // Oh ooh
    [76, 0.5], [74, 0.5], [72, 0.5], [69, 0.5], [67, 0.5], [69, 0.5],
    [72, 1], [68, 1],                                                                   // Oh ooh
  ];
  // Refrain "Pain! You made me a, you made me a believer, believer"
  const refrain = [
    [81, 2],                                                                            // Pain !
    [76, 0.5], [84, 0.5], [84, 0.5], [83, 0.5], [69, 0.5], [84, 0.5], [84, 0.5], [83, 0.5], // you made me a, you made me a
    [81, 0.5], [81, 0.5], [84, 0.5], [84, 0.5], [83, 0.5], [80, 1.5],                   // be-lie-ver, be-lie-ver
    [81, 2],                                                                            // Pain !
    [76, 0.5], [84, 0.5], [84, 0.5], [83, 0.5], [81, 0.5], [84, 0.5], [84, 0.5], [83, 0.5],
    [81, 0.5], [81, 0.5], [84, 0.5], [84, 0.5], [83, 0.5], [80, 1.5],
  ];
  return [...couplet, ...refrain, ...refrain];
}

// Si mineur. Melodie transcrite depuis la tablature pianoletternotes (notes reelles).
function enemyDemo() {
  return [
    [74, 0.75], [71, 0.75], [74, 3], [73, 1], [70, 0.75], [73, 3], [71, 0.75], [74, 0.75], [74, 1], [74, 0.5], [74, 0.25], [71, 1.5], [71, 0.5], [71, 0.25], [74, 0.75], [74, 0.75], [74, 0.5], [74, 0.25], [71, 1.75], [71, 0.5], [71, 0.25], [73, 0.75], [73, 0.75], [73, 0.5], [73, 0.25], [70, 1.5], [70, 0.5], [70, 0.25], [73, 1], [73, 0.75], [73, 0.5], [73, 0.25], [70, 1.5], [70, 0.75], [74, 0.75], [74, 0.75], [74, 0.5], [74, 0.25], [71, 1.75], [71, 0.75], [74, 0.75], [74, 0.75], [74, 0.5], [74, 0.25], [71, 1.5], [71, 0.5], [71, 0.5], [73, 0.75], [73, 0.75], [73, 0.5], [73, 0.25], [70, 1.5], [70, 0.5], [70, 0.25], [73, 0.75], [73, 0.75], [73, 0.75], [73, 0.25], [70, 2.25], [83, 1.5], [81, 1.5], [79, 1.75], [76, 0.75], [78, 3], [76, 3], [83, 0.75], [83, 1.5], [81, 1.5], [79, 1.5], [76, 1], [78, 3], [82, 3], [76, 1.25], [78, 0.25], [76, 0.5], [74, 0.25], [71, 2.5], [76, 0.5], [74, 0.25], [76, 0.5], [74, 0.25], [76, 0.5], [74, 0.25], [76, 0.5], [74, 0.25], [76, 0.5], [74, 0.25], [83, 3], [76, 1.25], [78, 0.25], [76, 0.5], [74, 0.25], [71, 2.25], [76, 0.5], [74, 0.25], [76, 0.75], [74, 0.25], [76, 0.5], [74, 0.25], [83, 2], [71, 0.25], [71, 0.5], [71, 0.25], [74, 0.75], [86, 0.75], [83, 1], [86, 1.5], [86, 1.25], [86, 0.25], [86, 0.5], [86, 0.25], [86, 0.5], [86, 0.25], [85, 0.75], [82, 0.75], [85, 3], [71, 0.25], [71, 0.5], [71, 0.25], [74, 0.75], [86, 0.75], [83, 0.75], [86, 1.75], [86, 1.25], [86, 0.25], [86, 0.5], [86, 0.25], [86, 0.5], [86, 0.25], [85, 1],
  ];
}

// Mi bemol majeur.
function ifIAintGotYouDemo() {
  // "Some people want it all"
  const couplet = [
    [75, 0.5], [75, 0.5], [75, 0.5], [75, 0.5], [77, 0.5], [75, 1],
    [73, 0.5], [73, 0.5], [73, 0.5], [73, 0.5], [75, 0.5], [73, 1],
    [72, 0.5], [72, 0.5], [72, 0.5], [75, 0.5], [73, 0.5], [72, 1],
    [70, 0.5], [70, 0.5], [70, 0.5], [68, 0.5], [70, 1.5],
  ];
  // "Some people want it all, but I don't want nothing at all"
  const refrain = [
    [75, 0.5], [75, 0.5], [75, 0.5], [77, 0.5], [75, 1],
    [73, 0.5], [73, 0.5], [73, 0.5], [75, 0.5], [73, 1],
    [72, 0.5], [75, 0.5], [73, 0.5], [72, 0.5], [70, 1],
    [70, 0.5], [68, 0.5], [67, 2],
    // "If it ain't you baby"
    [75, 0.5], [77, 0.5], [79, 1], [77, 0.5], [75, 0.5],
    [73, 0.5], [75, 0.5], [73, 1], [72, 0.5], [70, 0.5],
    [68, 0.5], [70, 0.5], [68, 0.5], [67, 0.5], [68, 2],
  ];
  return [...couplet, ...refrain];
}

// Do majeur.
function demonsDemo() {
  // "When you feel my heat, look into my eyes"
  const couplet = [
    [64, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [69, 0.5], [67, 1],
    [64, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [65, 0.5], [64, 1],
    [64, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [69, 0.5], [67, 1],
    [67, 0.5], [65, 0.5], [64, 0.5], [62, 0.5], [60, 2],
  ];
  // "Don't get too close, it's dark inside"
  const refrain = [
    [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [69, 0.5], [67, 1],
    [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [65, 0.5], [64, 1],
    [67, 0.5], [67, 0.5], [67, 0.5], [67, 0.5], [69, 0.5], [71, 0.5], [72, 1],
    [72, 0.5], [71, 0.5], [69, 0.5], [67, 0.5], [65, 2],
  ];
  return [...couplet, ...refrain];
}

// Mi majeur.
function photographDemo() {
  // "Loving can hurt, loving can hurt sometimes"
  const refrain = [
    [68, 0.5], [71, 0.5], [73, 0.5], [73, 1],
    [71, 0.5], [68, 0.5], [68, 0.5], [71, 0.5], [73, 0.5], [73, 1],
    [73, 0.5], [73, 0.5], [71, 0.5], [68, 0.5], [73, 0.5], [71, 1],
    [71, 0.5], [68, 0.5], [68, 2],
    // "But it's the only thing that makes us feel alive"
    [68, 0.5], [71, 0.5], [73, 0.5], [73, 0.5], [73, 0.5], [71, 0.5], [68, 1],
    [68, 0.5], [71, 0.5], [73, 0.5], [73, 0.5], [73, 0.5], [71, 0.5], [68, 0.5], [71, 0.5], [73, 1],
    [73, 0.5], [71, 0.5], [68, 0.5], [68, 2],
  ];
  // "So you can keep me inside the pocket of your ripped jeans"
  const pont = [
    [73, 0.5], [73, 0.5], [71, 0.5], [68, 0.5], [68, 0.5], [68, 0.5], [71, 0.5], [73, 1],
    [73, 0.5], [73, 0.5], [71, 0.5], [68, 0.5], [68, 0.5], [68, 0.5], [71, 0.5], [73, 0.5], [71, 1],
    [71, 0.5], [68, 0.5], [68, 2],
  ];
  return [...refrain, ...pont];
}

// Fa mineur (en fa min : fa sol lab sib do reb mib).
function helloAdeleDemo() {
  // "Hello, it's me" - fa min
  const intro = [
    [65, 1], [65, 1], [68, 0.5], [70, 0.5], [68, 1],
    [63, 0.5], [65, 0.5], [68, 1], [70, 1],
    [65, 1], [65, 1], [68, 0.5], [70, 0.5], [68, 1],
    [63, 0.5], [65, 0.5], [63, 1], [65, 2],
  ];
  // "Hello from the other side"
  const refrain = [
    [75, 0.5], [75, 0.5], [73, 1], [70, 0.5], [68, 0.5], [70, 1],
    [68, 0.5], [68, 0.5], [70, 0.5], [68, 0.5], [65, 1], [65, 1],
    [75, 0.5], [75, 0.5], [73, 1], [70, 0.5], [68, 0.5], [70, 1],
    [73, 0.5], [73, 0.5], [70, 0.5], [68, 0.5], [68, 1], [65, 1],
    // "I must have called a thousand times"
    [75, 0.5], [77, 0.5], [75, 1], [73, 0.5], [70, 0.5], [68, 1],
    [73, 0.5], [73, 0.5], [70, 0.5], [68, 0.5], [68, 1], [65, 2],
  ];
  return [...intro, ...refrain];
}
