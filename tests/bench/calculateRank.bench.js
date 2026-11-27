import { calculateRank } from "../../src/calculateRank.js";
import { it } from "@jest/globals";
import { runAndLogStats } from "./utils.js";

it("calculateRank", async () => {
  await runAndLogStats("calculateRank", () => {
    calculateRank({
      all_commits: false,
      commits: 1300,
      issues: 4500,
    });
  });
});
