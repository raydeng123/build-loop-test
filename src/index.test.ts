import { sum } from "./index.js";

describe("Math functions", () => {
  test("adds 2 + 3 to equal 5", () => {
    expect(sum(2, 3)).toBe(5);
  });
});
