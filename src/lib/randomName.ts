const ADJECTIVES = [
  "Grateful",
  "Proud",
  "Quiet",
  "Golden",
  "Gentle",
  "Radiant",
  "Kindhearted",
  "Cheerful",
  "Humble",
  "Bright",
  "Noble",
  "Joyful",
  "Faithful",
  "Warm",
  "Hopeful",
  "Sincere",
];

const NOUNS = [
  "Falcon",
  "Wildcat",
  "Scholar",
  "Voyager",
  "Comet",
  "Lantern",
  "Phoenix",
  "Compass",
  "Harbor",
  "Maple",
  "River",
  "Sparrow",
  "Beacon",
  "Willow",
  "Summit",
  "Aurora",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Generate a friendly anonymous name like "Grateful Falcon". */
export function randomName(): string {
  return `${pick(ADJECTIVES)} ${pick(NOUNS)}`;
}
