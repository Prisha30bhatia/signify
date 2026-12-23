// Shapes that also count for a letter. J starts from the I handshape and Z
// from a pointing finger that is easily read as D. Both letters also have to
// be drawn in the air (see motion.js), so the shape can be looser here.
// I stays strict, so a tilted J never counts as I.
const ALSO_ACCEPTED = {
  J: ["I"],
  Z: ["D"],
};

export function matches(target, guess) {
  if (!guess) return false;
  return guess === target || (ALSO_ACCEPTED[target] || []).includes(guess);
}
