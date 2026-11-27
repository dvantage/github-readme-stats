import "@testing-library/jest-dom";
import { calculateRank } from "../src/calculateRank.js";
import { expect, it, describe } from "@jest/globals";

describe("Test calculateRank", () => {
  it("new user gets C rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 0,
        issues: 0,
      }),
    ).toStrictEqual({ level: "C", percentile: 100 });
  });

  it("beginner user gets B- rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 125,
        issues: 10,
      }),
    ).toStrictEqual({ level: "B-", percentile: 72.40239485427647 });
  });

  it("median user gets B+ rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 250,
        issues: 25,
      }),
    ).toStrictEqual({ level: "B+", percentile: 50 });
  });

  it("average user gets B+ rank (include_all_commits)", () => {
    expect(
      calculateRank({
        all_commits: true,
        commits: 1000,
        issues: 25,
      }),
    ).toStrictEqual({ level: "B+", percentile: 50 });
  });

  it("advanced user gets A rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 500,
        issues: 50,
      }),
    ).toStrictEqual({ level: "A", percentile: 25 });
  });

  it("expert user gets A+ rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 1000,
        issues: 100,
      }),
    ).toStrictEqual({ level: "A+", percentile: 6.25 });
  });

  it("sindresorhus gets A+ rank", () => {
    expect(
      calculateRank({
        all_commits: false,
        commits: 1300,
        issues: 4500,
      }),
    ).toStrictEqual({ level: "A+", percentile: 1.8136470068669142 });
  });
});
