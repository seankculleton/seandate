export const INSTAGRAM_URL = 'https://instagram.com/solguud';

export const RESHUFFLE_LINE = "You've seen every Sean. Luckily, there are more Seans.";

const LINES = [
  "Interesting. Here's another Sean.",
  "Not that Sean. Understood. Try this Sean.",
  "Picky. Sean respects that. Here's Sean.",
  "Our records show you have not yet tried this Sean.",
  "Bold. The next person is also Sean.",
  "We checked the whole city. It's Sean again.",
  "You can't hurt his feelings. He has several more of himself.",
  "Swiping left only makes more Seans.",
];
const CYCLE_FROM = 3; // after line 8, loop lines 4 to 8

// n = number of left swipes so far, starting at 1
export function leftSwipeLine(n) {
  if (n <= LINES.length) return LINES[Math.max(1, n) - 1];
  const span = LINES.length - CYCLE_FROM;
  return LINES[CYCLE_FROM + ((n - LINES.length - 1) % span)];
}
