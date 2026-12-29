import { describe, expect, it } from "vitest";
import { pickRounds, quizVerdict } from "./quiz";

describe("quiz", () => {
  it("picks distinct names without changing the input", () => {
    const names = ["a", "b", "c", "d", "e"];
    const rounds = pickRounds(names, 3);
    expect(new Set(rounds).size).toBe(3);
    expect(names).toEqual(["a", "b", "c", "d", "e"]);
  });

  it("never asks more rounds than there are names", () => {
    expect(pickRounds(["a", "b"], 8)).toHaveLength(2);
  });

  it("scales the verdict with the score", () => {
    expect(quizVerdict(8, 8)).toContain("Flawless");
    expect(quizVerdict(0, 8)).not.toBe(quizVerdict(5, 8));
    expect(quizVerdict(0, 0)).toBeTruthy();
  });
});
