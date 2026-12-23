export function normalize(landmarks) {
  const wrist = landmarks[0];
  const middleBase = landmarks[9];
  const size =
    Math.hypot(
      middleBase.x - wrist.x,
      middleBase.y - wrist.y,
      middleBase.z - wrist.z
    ) || 1;

  return landmarks.flatMap((p) => [
    (p.x - wrist.x) / size,
    (p.y - wrist.y) / size,
    (p.z - wrist.z) / size,
  ]);
}

// The recorded samples are all right-handed. A left hand is the mirror image
// of a right one, so flip it before comparing. Takes a HandLandmarker result
// that has at least one hand in it.
export function handVector(result) {
  const v = normalize(result.landmarks[0]);
  const isLeft = result.handedness?.[0]?.[0]?.categoryName === "Left";
  return isLeft ? v.map((n, i) => (i % 3 === 0 ? -n : n)) : v;
}
