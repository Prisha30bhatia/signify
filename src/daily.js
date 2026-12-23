export const DAILY_NAMES = [
  "ADAM", "ALICE", "AMARA", "BRUNO", "CARLOS", "CHLOE", "DIEGO", "ELENA",
  "FATIMA", "GRACE", "HANA", "HUGO", "IVAN", "JASMINE", "JULIA", "KEVIN",
  "LAURA", "LUCAS", "MARCUS", "MEI", "NADIA", "NOAH", "OLIVER", "QUINN",
  "RAVI", "ROSA", "SIMON", "TARIQ", "VICTOR", "ZOE",
];

// Same name all day, a new one at local midnight.
export function nameOfTheDay() {
  const day = new Date().toLocaleDateString("en-CA");
  let h = 0;
  for (const c of day) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return DAILY_NAMES[h % DAILY_NAMES.length];
}
