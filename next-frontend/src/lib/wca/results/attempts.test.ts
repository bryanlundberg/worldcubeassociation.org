import { describe, expect, test } from "vitest";
import { average } from "./attempts";

describe("average", () => {
  test("rounds a mean under 10 minutes to the nearest centisecond", () => {
    expect(average([1000, 1001, 1001], "333")).toBe(1001);
    expect(average([1000, 1000, 1001], "333")).toBe(1000);
  });

  test("rounds a mean over 10 minutes to the nearest second once", () => {
    expect(average([59949, 60100, 60100], "333")).toBe(60000);
    expect(average([59951, 60100, 60100], "333")).toBe(60100);
  });

  test("rounds an average of 5 over 10 minutes to the nearest second once", () => {
    expect(average([59000, 59949, 60100, 60100, 70000], "333")).toBe(60000);
  });

  test("keeps DNF averages", () => {
    expect(average([60100, -1, 60100], "333")).toBe(-1);
  });

  test("rounds an FMC mean to the nearest hundredth of a move", () => {
    expect(average([20, 21, 21], "333fm")).toBe(2067);
  });
});
