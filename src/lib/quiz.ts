export const QUIZ_ROUNDS = 8;

/** Picks `count` distinct names in random order (Fisher–Yates on a copy). */
export function pickRounds(names: string[], count = QUIZ_ROUNDS, random: () => number = Math.random): string[] {
  const pool = [...names];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export function quizVerdict(score: number, rounds: number): string {
  const ratio = rounds ? score / rounds : 0;
  if (ratio === 1) return "Flawless. You know every corner!";
  if (ratio >= 0.7) return "Impressive map sense!";
  if (ratio >= 0.4) return "Good start. Go again?";
  return "Explore the map a little, then try again.";
}
