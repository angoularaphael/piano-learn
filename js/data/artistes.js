// Les artistes a jouer au piano.
// Chaque entree donne un morceau ORIGINAL ecrit pour le site, dans l'esprit de l'artiste
// (ce n'est pas une transcription), et quelques vraies chansons a travailler ensuite sur partition.
//
//   a, a2, b, b2 : main droite, quatre mesures chacune
//   accords      : un accord par mesure, dans le meme ordre
//   jeu          : facon de jouer l'accord a la main gauche (voir JEUX)
//   Forme jouee  : A A2 B B2, deux fois

import { lang } from '../i18n.js';

const EN = lang() === 'en';
const de = (nom) => (/^[AEIOUYÉ]/.test(nom) && !nom.startsWith('Ya') ? `d’${nom}` : `de ${nom}`);

const ACCORDS = {
  C: 'C3 E3 G3', Am: 'A2 C3 E3', F: 'F2 A2 C3', G: 'G2 B2 D3', Dm: 'D3 F3 A3', Em: 'E3 G3 B3',
  Bb: 'Bb2 D3 F3', Gm: 'G2 Bb2 D3', D: 'D3 F#3 A3', Bm: 'B2 D3 F#3', A: 'A2 C#3 E3',
};

const JEUX = {
  blocs: (r, m, t) => `${r}+${m}+${t}:2 ${r}+${m}+${t}:2`,
  noires: (r, m, t) => `${r}:1 ${m}+${t}:1 ${r}:1 ${m}+${t}:1`,
  vagues: (r, m, t) => `${r}:0.5 ${t}:0.5 ${m}:0.5 ${t}:0.5 ${r}:0.5 ${t}:0.5 ${m}:0.5 ${t}:0.5`,
  syncope: (r, m, t) => `${r}:1.5 ${m}+${t}:0.5 ${r}:1 ${m}+${t}:1`,
  marteau: (r, m, t) => `${r}+${t}:1.5 ${r}+${t}:0.5 ${r}+${t}:2`,
  valse: (r, m, t) => `${r}:1 ${m}+${t}:1 ${m}+${t}:1`,
  berceau: (r, m, t) => `${r}:0.5 ${m}:0.5 ${t}:0.5 ${r}:0.5 ${m}:0.5 ${t}:0.5`,
};

export const ARTISTES = [
  {
    nom: 'Adele', chansons: ['Someone Like You', 'Easy on Me', 'Hello'],
    id: 'style-adele', titre: 'Rue mouillée', palier: 7, niveau: 3, tempo: 68, mesure: '4/4', jeu: 'vagues',
    accords: 'Am F C G  Am F C G  F G Am C  F G Am Am',
    a: 'E4:1 A4:1.5 B4:0.5 C5:1 | C5:1.5 A4:0.5 F4:2 | G4:1 E4:0.5 G4:0.5 C5:2 | B4:1.5 A4:0.5 G4:2',
    a2: 'E4:1 A4:1.5 B4:0.5 C5:1 | D5:1.5 C5:0.5 A4:2 | G4:0.5 A4:0.5 C5:1 E5:2 | D5:1 B4:1 G4:2',
    b: 'A4:0.5 C5:0.5 F5:2 E5:1 | D5:1.5 E5:0.5 D5:1 B4:1 | C5:1 E5:1 A5:1.5 G5:0.5 | E5:3 D5:1',
    b2: 'A4:0.5 C5:0.5 F5:1 E5:1 C5:1 | D5:1.5 B4:0.5 G4:2 | A4:1 B4:1 C5:0.5 B4:1.5 | A4:4',
    conseil: 'La main gauche roule sans s’arrêter, très doux. Garde ta force pour le milieu, quand la mélodie monte au la.',
    en: { titre: 'Wet Street', conseil: 'The left hand keeps rolling, very soft. Save your strength for the middle, when the tune climbs to A.' },
  },
  {
    nom: 'Alicia Keys', chansons: ['If I Ain’t Got You', 'Fallin’', 'No One'],
    id: 'style-alicia-keys', titre: 'Minuit au clavier', palier: 8, niveau: 4, tempo: 84, mesure: '4/4', jeu: 'syncope',
    accords: 'Em C Am Bm  Em C Am Em  C D Em G  C D Em Em',
    a: 'B4:0.5 E5:1 D5:0.5 B4:0.5 A4:0.5 G4:1 | -:0.5 G4:0.5 A4:0.5 B4:0.5 G4:0.5 E4:1.5 | C5:1 B4:0.5 A4:1 G4:0.5 A4:1 | B4:3 -:1',
    a2: 'B4:0.5 E5:1 D5:0.5 B4:0.5 A4:0.5 G4:1 | -:0.5 G4:0.5 A4:0.5 B4:0.5 D5:0.5 E5:1.5 | C5:1 B4:0.5 A4:1 G4:0.5 F#4:1 | E4:3 -:1',
    b: 'G5:1.5 F#5:0.5 E5:1 C5:1 | D5:1.5 E5:0.5 F#5:1 A4:1 | G4:0.5 B4:0.5 E5:1 D5:0.5 B4:1.5 | D5:3 -:1',
    b2: 'G5:1 F#5:0.5 E5:1 C5:0.5 E5:1 | D5:1 A4:0.5 D5:1 F#5:0.5 A5:1 | G5:0.5 E5:1 D5:0.5 B4:1 G4:1 | E4:4',
    conseil: 'Beaucoup de notes tombent entre les temps. Tape du pied et compte à voix haute avant d’accélérer.',
    en: { titre: 'Midnight at the Keys', conseil: 'Many notes fall between the beats. Tap your foot and count out loud before you speed up.' },
  },
  {
    nom: 'John Legend', chansons: ['All of Me', 'Ordinary People', 'So High'],
    id: 'style-john-legend', titre: 'La lampe du salon', palier: 7, niveau: 3, tempo: 66, mesure: '4/4', jeu: 'noires',
    accords: 'F Dm Bb C  F Am Bb F  Bb C Am Dm  Bb C F F',
    a: 'C5:1.5 A4:0.5 G4:0.5 F4:1.5 | A4:1 F4:0.5 A4:0.5 D5:2 | D5:0.5 C5:0.5 Bb4:1 F4:1 G4:1 | G4:3 C4:1',
    a2: 'C5:1.5 A4:0.5 C5:0.5 F5:1.5 | E5:1 D5:0.5 C5:0.5 A4:2 | Bb4:1 D5:1 C5:0.5 Bb4:0.5 G4:1 | F4:4',
    b: 'D5:1 F5:1.5 D5:0.5 Bb4:1 | C5:1 E5:1 G5:2 | E5:1 C5:0.5 A4:0.5 E5:2 | F5:1.5 E5:0.5 D5:2',
    b2: 'D5:0.5 C5:0.5 D5:1 F5:1 D5:1 | C5:1.5 Bb4:0.5 G4:2 | A4:0.5 G4:0.5 F4:1 C4:1 G4:1 | F4:4',
    conseil: 'Joue-le comme si tu chantais : respire à la fin de chaque ligne. Attention au si bémol.',
    en: { titre: 'The Living Room Lamp', conseil: 'Play it as if you were singing: breathe at the end of each line. Watch out for the B flat.' },
  },
  {
    nom: 'Ed Sheeran', chansons: ['Perfect', 'Photograph', 'Thinking Out Loud'],
    id: 'style-ed-sheeran', titre: 'Trois rues plus loin', palier: 6, niveau: 2, tempo: 92, mesure: '4/4', jeu: 'blocs',
    accords: 'G Em C D  G Em C G  Em C G D  Em C D G',
    a: 'D4:0.5 G4:0.5 A4:0.5 B4:1 A4:0.5 G4:1 | B4:0.5 A4:0.5 G4:1 E4:2 | E4:0.5 G4:0.5 C5:1 B4:0.5 G4:1.5 | A4:3 -:1',
    a2: 'D4:0.5 G4:0.5 A4:0.5 B4:1 A4:0.5 G4:1 | B4:0.5 D5:0.5 B4:1 G4:2 | E4:0.5 G4:0.5 C5:1 B4:0.5 A4:1.5 | G4:3 -:1',
    b: 'G4:0.5 B4:0.5 E5:1.5 D5:0.5 B4:1 | C5:1 E5:0.5 D5:0.5 C5:1 G4:1 | B4:0.5 D5:1.5 B4:0.5 G4:1.5 | A4:1 F#4:1 D4:2',
    b2: 'G4:0.5 B4:0.5 E5:1 G5:1 E5:1 | D5:0.5 C5:0.5 E5:1 C5:2 | A4:0.5 B4:0.5 C5:1 A4:1 F#4:1 | G4:4',
    conseil: 'Quatre accords qui tournent, deux par mesure. Apprends-les d’abord tout seuls, la mélodie viendra après.',
    en: { titre: 'Three Streets Away', conseil: 'Four chords going round, two per bar. Learn them on their own first, the tune comes after.' },
  },
  {
    nom: 'Imagine Dragons', chansons: ['Demons', 'Believer', 'Radioactive'],
    id: 'style-imagine-dragons', titre: 'Les murs tremblent', palier: 6, niveau: 3, tempo: 96, mesure: '4/4', jeu: 'marteau',
    accords: 'Dm Bb F C  Dm Bb F C  Dm Bb F C  Dm Bb C Dm',
    a: 'D4:0.5 D4:0.5 F4:0.5 A4:1.5 G4:1 | F4:0.5 F4:0.5 D4:1 -:2 | C4:0.5 F4:0.5 A4:0.5 C5:1.5 A4:1 | G4:1 E4:1 C4:2',
    a2: 'D4:0.5 D4:0.5 F4:0.5 A4:1.5 C5:1 | D5:1 Bb4:1 F4:2 | A4:0.5 A4:0.5 C5:0.5 F5:1.5 C5:1 | E5:2 G5:2',
    b: 'A5:1.5 G5:0.5 F5:1 D5:1 | F5:0.5 F5:0.5 D5:1 Bb4:2 | A5:1.5 G5:0.5 F5:1 C5:1 | E5:1 D5:1 C5:2',
    b2: 'A5:1.5 G5:0.5 F5:0.5 D5:1.5 | F5:1 D5:1 Bb4:1 D5:1 | E5:1 C5:1 G4:1 E5:1 | D5:4',
    conseil: 'La main gauche fait la grosse caisse : long, court, long. Couplet retenu, puis tu lâches tout au refrain.',
    en: { titre: 'The Walls Are Shaking', conseil: 'The left hand is the bass drum: long, short, long. Hold back in the verse, then let go in the chorus.' },
  },
  {
    nom: 'Coldplay', chansons: ['The Scientist', 'Clocks', 'Trouble'],
    id: 'style-coldplay', titre: 'Ciel orange', palier: 8, niveau: 3, tempo: 120, mesure: '4/4', jeu: 'vagues',
    accords: 'D A Bm G  D A Bm G  G A Bm D  G A D D',
    a: 'F#5:2 E5:1 D5:1 | E5:2 C#5:2 | D5:1 F#5:1 B4:2 | B4:1 D5:1 G4:2',
    a2: 'F#5:2 A5:1 F#5:1 | E5:3 C#5:1 | D5:1 B4:1 F#5:2 | G5:1 F#5:1 D5:2',
    b: 'B5:1.5 A5:0.5 G5:2 | A5:1.5 G5:0.5 E5:2 | F#5:1 D5:1 B4:1 D5:1 | F#5:4',
    b2: 'B5:1 G5:1 D5:2 | C#5:1 E5:1 A5:2 | F#5:1.5 E5:0.5 D5:2 | D5:4',
    conseil: 'Les croches de la main gauche doivent être toutes pareilles. Commence à 60 % de la vitesse.',
    en: { titre: 'Orange Sky', conseil: 'The left-hand quavers must all sound the same. Start at 60% speed.' },
  },
  {
    nom: 'Billie Eilish', chansons: ['What Was I Made For?', 'everything i wanted', 'when the party’s over'],
    id: 'style-billie-eilish', titre: 'Chambre bleue', palier: 6, niveau: 2, tempo: 76, mesure: '3/4', jeu: 'valse',
    accords: 'Am C Em F  Am C Em Am  F G Am Em  F G Am Am',
    a: 'A4:1.5 C5:0.5 B4:1 | G4:2 E4:1 | G4:0.5 B4:0.5 E4:2 | F4:1 A4:2',
    a2: 'A4:1.5 C5:0.5 E5:1 | D5:0.5 C5:0.5 G4:2 | B4:1 G4:1 E4:1 | A4:3',
    b: 'C5:1 F5:2 | D5:1 B4:2 | C5:0.5 B4:0.5 A4:1 E5:1 | B4:3',
    b2: 'C5:1 A4:1 F5:1 | E5:0.5 D5:0.5 B4:2 | C5:1 B4:1 E4:1 | A4:3',
    conseil: 'Presque un murmure. Trois temps, sans te presser, et que des touches blanches.',
    en: { titre: 'Blue Room', conseil: 'Almost a whisper. Three beats, no rush, and only white keys.' },
  },
  {
    nom: 'Lewis Capaldi', chansons: ['Someone You Loved', 'Before You Go', 'Bruises'],
    id: 'style-lewis-capaldi', titre: 'Le dernier message', palier: 7, niveau: 2, tempo: 72, mesure: '4/4', jeu: 'blocs',
    accords: 'C Em Am F  C Em Am F  Am F C G  Am F G C',
    a: 'G4:0.5 C5:0.5 D5:0.5 E5:1.5 C5:1 | B4:1 G4:1 E4:2 | C5:0.5 C5:0.5 D5:0.5 C5:0.5 A4:2 | A4:1 G4:1 F4:1 A4:1',
    a2: 'G4:0.5 C5:0.5 D5:0.5 E5:1.5 G5:1 | E5:1 D5:1 B4:2 | C5:0.5 B4:0.5 A4:1 E5:2 | D5:1 C5:1 A4:2',
    b: 'E5:1 A5:1.5 G5:0.5 E5:1 | F5:1 C5:1 A4:2 | G4:0.5 C5:0.5 E5:1.5 D5:0.5 C5:1 | D5:4',
    b2: 'E5:1 A5:1 G5:1 E5:1 | F5:1.5 E5:0.5 C5:2 | D5:1 B4:1 G4:1 D5:1 | C5:4',
    conseil: 'Pose bien les accords et laisse-les sonner. Le refrain se joue plus fort, pas plus vite.',
    en: { titre: 'The Last Message', conseil: 'Place the chords well and let them ring. The chorus is louder, not faster.' },
  },
  {
    nom: 'Sam Smith', chansons: ['Stay With Me', 'Lay Me Down', 'Too Good at Goodbyes'],
    id: 'style-sam-smith', titre: 'À voix basse', palier: 7, niveau: 3, tempo: 80, mesure: '6/8', jeu: 'berceau',
    accords: 'F Dm Gm C  F Dm C F  Bb F Gm C  Bb F C F',
    a: 'A4:1.5 C5:1 A4:0.5 | F4:1.5 D4:1.5 | G4:0.5 A4:0.5 Bb4:0.5 D5:1.5 | C5:1 Bb4:0.5 G4:1.5',
    a2: 'A4:1.5 C5:1 F5:0.5 | E5:0.5 D5:1 A4:1.5 | Bb4:1 A4:0.5 G4:1 E4:0.5 | F4:3',
    b: 'D5:1.5 F5:1 D5:0.5 | C5:1.5 A4:1.5 | Bb4:0.5 D5:0.5 G5:0.5 F5:1 D5:0.5 | E5:1.5 C5:1.5',
    b2: 'D5:1 F5:0.5 Bb5:1 F5:0.5 | A5:1.5 F5:1.5 | G5:0.5 E5:0.5 C5:0.5 Bb4:1 G4:0.5 | F4:3',
    conseil: 'Ça se balance : un-deux-trois, quatre-cinq-six. Appuie un peu sur le un et sur le quatre.',
    en: { titre: 'In a Low Voice', conseil: 'It sways: one-two-three, four-five-six. Lean a little on one and on four.' },
  },
  {
    nom: 'Elton John', chansons: ['Your Song', 'Tiny Dancer', 'Rocket Man'],
    id: 'style-elton-john', titre: 'Lunettes à paillettes', palier: 8, niveau: 4, tempo: 108, mesure: '4/4', jeu: 'syncope',
    accords: 'G C G D  G C D G  Em Bm C D  Em C D G',
    a: 'B4:0.5 D5:0.5 G5:1 E5:0.5 D5:1.5 | E5:0.5 C5:0.5 G4:1 C5:0.5 E5:1.5 | D5:1 B4:0.5 G4:0.5 A4:0.5 B4:1.5 | A4:1 D5:1 F#4:2',
    a2: 'B4:0.5 D5:0.5 G5:1 E5:0.5 D5:1.5 | E5:0.5 G5:0.5 E5:1 C5:2 | A4:1 C5:0.5 B4:0.5 A4:1 F#4:1 | G4:4',
    b: 'E5:1.5 G5:0.5 B5:1 G5:1 | F#5:1.5 D5:0.5 B4:2 | C5:0.5 E5:0.5 G5:1 E5:0.5 C5:1.5 | D5:1 E5:1 F#5:2',
    b2: 'G5:1 E5:0.5 G5:0.5 B5:2 | A5:0.5 G5:0.5 E5:1 C5:2 | D5:1 F#5:1 A5:1 F#5:1 | G5:4',
    conseil: 'Du rebond à gauche, de la lumière à droite. Celui-là se joue avec le sourire.',
    en: { titre: 'Glitter Glasses', conseil: 'Bounce on the left, light on the right. Play this one with a smile.' },
  },
  {
    nom: 'Ludovico Einaudi', chansons: ['Nuvole Bianche', 'Una Mattina', 'I Giorni'],
    id: 'style-einaudi', titre: 'Matin de givre', palier: 7, niveau: 3, tempo: 100, mesure: '4/4', jeu: 'vagues',
    accords: 'Am Em F C  Am Em F C  F G Am Em  F G Am Am',
    a: 'E5:0.5 C5:0.5 E5:0.5 C5:0.5 B4:2 | D5:0.5 B4:0.5 D5:0.5 B4:0.5 G4:2 | C5:0.5 A4:0.5 C5:0.5 A4:0.5 F4:2 | E4:1 G4:1 C5:2',
    a2: 'E5:0.5 C5:0.5 E5:0.5 C5:0.5 A5:2 | G5:0.5 E5:0.5 D5:0.5 B4:0.5 G5:2 | F5:0.5 C5:0.5 F5:0.5 C5:0.5 A4:2 | G4:1 C5:1 E5:2',
    b: 'A5:2 F5:2 | G5:2 D5:2 | E5:1 C5:1 A4:2 | B4:4',
    b2: 'A5:1 G5:1 F5:2 | D5:1 E5:1 G5:2 | E5:0.5 C5:0.5 E5:0.5 C5:0.5 B4:2 | A4:4',
    conseil: 'Que des touches blanches. Tout se joue dans la régularité : doux au début, plus large au milieu.',
    en: { titre: 'Frosty Morning', conseil: 'Only white keys. It is all about being even: soft at first, wider in the middle.' },
  },
  {
    nom: 'Yann Tiersen', chansons: ['Comptine d’un autre été', 'La Valse d’Amélie', 'La Dispute'],
    id: 'style-yann-tiersen', titre: 'La petite cour', palier: 8, niveau: 3, tempo: 132, mesure: '3/4', jeu: 'valse',
    accords: 'Em Bm C G  Em Bm Am Em  C D G Em  C D Em Em',
    a: 'E4:0.5 G4:0.5 B4:1 G4:1 | F#4:0.5 B4:0.5 D5:1 B4:1 | E5:1 D5:0.5 C5:0.5 G4:1 | B4:2 D5:1',
    a2: 'E5:0.5 D5:0.5 B4:1 G4:1 | F#4:0.5 B4:0.5 D5:1 F#5:1 | E5:1 C5:1 A4:1 | B4:3',
    b: 'G5:1 E5:0.5 G5:0.5 C5:1 | F#5:1 D5:0.5 F#5:0.5 A4:1 | B4:0.5 D5:0.5 G5:1 D5:1 | E5:2 B4:1',
    b2: 'G5:1 E5:1 C5:1 | A4:0.5 D5:0.5 F#5:1 D5:1 | B4:0.5 A4:0.5 G4:1 F#4:1 | E4:3',
    conseil: 'Une valse qui tourne vite. La basse sur le un, les deux petits accords légers derrière.',
    en: { titre: 'The Little Courtyard', conseil: 'A waltz that spins fast. Bass on one, two light little chords behind.' },
  },
];

export const MORCEAUX_STYLE = ARTISTES.map((x) => {
  const gauche = x.accords.trim().split(/\s+/).map((n) => JEUX[x.jeu](...ACCORDS[n].split(' ')));
  const titres = x.chansons.map((c) => (EN ? `“${c}”` : `« ${c} »`)).join(', ');
  return {
    id: x.id, palier: x.palier, niveau: x.niveau, tempo: x.tempo, mesure: x.mesure, libre: true, style: x.nom,
    titre: EN ? x.en.titre : x.titre,
    compositeur: EN ? `In the style of ${x.nom}` : `Dans le style ${de(x.nom)}`,
    origine: EN ? 'Original piece by Piano Learn' : 'Morceau original de Piano Learn',
    droite: [x.a, x.a2, x.b, x.b2, x.a, x.a2, x.b, x.b2].join(' | '),
    gauche: [...gauche, ...gauche].join(' | '),
    intro: EN ? x.en.conseil : x.conseil,
    histoire: EN
      ? `Written for this site, in the spirit of ${x.nom}. To go on with the real songs, look for the sheet music of ${titres}.`
      : `Écrit pour le site, dans l’esprit ${de(x.nom)}. Pour continuer avec les vraies chansons, cherche les partitions de ${titres}.`,
  };
});
