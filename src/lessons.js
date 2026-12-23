export const TIPS = {
  A: "Make a fist with your thumb resting along the side of your index finger.",
  B: "Hold your fingers straight up and together, with your thumb folded across your palm.",
  C: "Curve your fingers and thumb into the shape of a C.",
  D: "Point your index finger up and curl the other fingers to touch your thumb.",
  E: "Curl your fingertips down, with your thumb tucked underneath them.",
  F: "Touch your thumb and index finger together, and keep the other three fingers up.",
  G: "Point your index finger and thumb sideways, parallel to each other.",
  H: "Point your index and middle fingers sideways, held together.",
  I: "Make a fist and raise your pinky finger.",
  J: "Start with the I handshape, then draw a J in the air with your pinky: down, then hook inward.",
  K: "Raise your index and middle fingers apart, with your thumb touching the base of the middle finger.",
  L: "Make an L with your thumb and index finger.",
  M: "Tuck your thumb under your first three fingers.",
  N: "Tuck your thumb under your first two fingers.",
  O: "Touch all your fingertips to your thumb to make an O.",
  P: "Make the K handshape and point it downward.",
  Q: "Point your index finger and thumb downward, like a pinch.",
  R: "Cross your middle finger over your index finger.",
  S: "Make a fist with your thumb across the front of your fingers.",
  T: "Make a fist with your thumb tucked between your index and middle fingers.",
  U: "Raise your index and middle fingers together.",
  V: "Raise your index and middle fingers apart, like a peace sign.",
  W: "Raise your index, middle, and ring fingers apart.",
  X: "Make a fist and bend your index finger into a hook.",
  Y: "Stretch out your thumb and pinky, with the other fingers curled in.",
  Z: "Point your index finger and draw a Z in the air: across, slant down, across again.",
};

// Each group ends with a name or a place that uses only letters learned so far.
const LETTER_GROUPS = [
  ["ABC", "CAB"],
  ["DEF", "DEB"],
  ["GHI", "HEIDI"],
  ["JKL", "JAKE"],
  ["MNO", "NAOMI"],
  ["PQR", "PARKER"],
  ["STU", "AUSTIN"],
  ["VWX", "XAVIER"],
  ["YZ", "SUZY"],
];

// The "words" and "sentences" keys are kept so saved progress still works.
const WORD_LESSONS = [
  { title: "Short names", words: ["SAM", "ANA", "LEO"] },
  { title: "Everyday names", words: ["MAYA", "OMAR", "JACK"] },
  { title: "Longer names", words: ["PRIYA", "DANIEL", "SOPHIA"] },
];

const SENTENCE_LESSONS = [
  { title: "Towns", sentences: ["TULSA", "BOISE"] },
  { title: "Two-part towns", sentences: ["SANTA FE", "EL PASO"] },
  { title: "Streets", sentences: ["MAPLE ST", "PARK AVE"] },
];

const letterLessons = LETTER_GROUPS.map(([g, useIt], n) => ({
  id: n + 1,
  pathway: "letters",
  kind: "letters",
  title: g.split("").join(" · "),
  letters: g.split(""),
  useIt,
}));

const wordLessons = WORD_LESSONS.map((l, n) => ({
  id: letterLessons.length + n + 1,
  pathway: "words",
  kind: "words",
  ...l,
}));

const sentenceLessons = SENTENCE_LESSONS.map((l, n) => ({
  id: letterLessons.length + wordLessons.length + n + 1,
  pathway: "sentences",
  kind: "sentences",
  ...l,
}));

export const PATHWAYS = [
  { id: "letters", title: "Letters" },
  { id: "words", title: "Names" },
  { id: "sentences", title: "Places" },
];

export const LESSONS = [...letterLessons, ...wordLessons, ...sentenceLessons];