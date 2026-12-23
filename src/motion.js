// J and Z are drawn in the air, so their handshape alone isn't enough. This
// follows the fingertip that draws the letter and checks the path it takes.
//
// x and y are measured in hand sizes. The camera faces the signer, so x grows
// toward the signer's left. Left hands are flipped, like in normalize.js, so
// one check covers both hands.

const WINDOW_MS = 3000; // how long someone has to draw the letter

const TRACED = {
  J: { tip: 20, knuckle: 18, drawn: drewJ }, // pinky
  Z: { tip: 8, knuckle: 6, drawn: drewZ }, // index finger
};

export function needsMotion(letter) {
  return letter in TRACED;
}

// Turns a HandLandmarker result into the points the tracker needs.
export function motionFrame(result, width, height, time) {
  const hand = result.landmarks[0];
  if (!hand) return { time, points: null };
  const flip = result.handedness?.[0]?.[0]?.categoryName === "Left" ? -1 : 1;
  return {
    time,
    points: hand.map((p) => ({ x: p.x * width * flip, y: p.y * height, z: p.z * width })),
  };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

// Average each point with its neighbors to calm camera jitter.
function smooth(path) {
  return path.map((_, i) => {
    const near = path.slice(Math.max(0, i - 1), i + 2);
    return {
      x: near.reduce((s, p) => s + p.x, 0) / near.length,
      y: near.reduce((s, p) => s + p.y, 0) / near.length,
    };
  });
}

// Down, then a hook toward the signer's left.
function drewJ(path) {
  const end = path[path.length - 1];
  for (let s = 0; s < path.length - 3; s++) {
    const start = path[s];
    const bottom = Math.max(...path.slice(s).map((p) => p.y));
    const drop = bottom - start.y;
    if (drop < 0.5) continue;
    const h = path.findIndex((p, i) => i >= s && p.y - start.y >= drop / 2);
    const half = path[h];
    // How far the first half of the drop strays sideways.
    const xs = path.slice(s, h + 1).map((p) => p.x);
    const early = Math.max(...xs) - Math.min(...xs);
    const hook = end.x - half.x;
    // The hook comes after the drop, so a straight slanted line fails.
    // Ending back up near the start is a wave, not a J.
    if (hook >= 0.3 && hook > early * 1.6 && end.y - start.y >= drop * 0.3) return true;
  }
  return false;
}

// The points where the finger turned around sideways.
function turns(path, min) {
  const out = [path[0]];
  let far = path[0];
  let dir = 0;
  for (const p of path) {
    if (dir === 0) {
      if (Math.abs(p.x - out[0].x) >= min) {
        dir = Math.sign(p.x - out[0].x);
        far = p;
      }
    } else if ((p.x - far.x) * dir >= 0) {
      far = p;
    } else if ((far.x - p.x) * dir >= min) {
      out.push(far);
      dir = -dir;
      far = p;
    }
  }
  if (dir !== 0) out.push(far);
  return out;
}

// Across to the signer's right, down and back to the left, across again.
function drewZ(path) {
  const t = turns(path, 0.35);
  if (t.length < 4) return false;
  const [a, b, c, d] = t.slice(-4);
  const slant = c.y - b.y;
  return (
    b.x < a.x &&
    c.x > b.x &&
    d.x < c.x &&
    slant >= 0.3 &&
    Math.abs(b.y - a.y) < slant * 0.8 &&
    Math.abs(d.y - c.y) < slant * 0.8
  );
}

export function makeMotionTracker(letter) {
  const { tip, knuckle, drawn } = TRACED[letter];
  let frames = [];
  return {
    // Add a frame. Returns true once the letter has been drawn.
    push({ time, points }) {
      if (!points) return false;
      frames.push({
        time,
        x: points[tip].x,
        y: points[tip].y,
        size: dist(points[0], points[9]),
        out: dist(points[tip], points[0]) > dist(points[knuckle], points[0]),
      });
      frames = frames.filter((f) => time - f.time <= WINDOW_MS);
      if (frames.length < 5) return false;
      // The drawing finger has to stay out for most of the motion.
      if (frames.filter((f) => f.out).length < frames.length * 0.6) return false;
      // The hand looks smaller as it turns, so use its usual size.
      const sizes = frames.map((f) => f.size).sort((a, b) => a - b);
      const size = sizes[Math.floor(sizes.length / 2)] || 1;
      return drawn(smooth(frames.map((f) => ({ x: f.x / size, y: f.y / size }))));
    },
  };
}
