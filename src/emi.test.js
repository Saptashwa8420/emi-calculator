import { describe, it, expect } from "vitest";
import { calculateEmi } from "./emi";

describe("calculateEmi", () => {
  it("10L at 10% for 120 months", () => {
    expect(calculateEmi(1000000, 10, 120).emi).toBeCloseTo(13215.07, 1);
  });

  it("12L at 12% for 12 months", () => {
    expect(calculateEmi(1200000, 12, 12).emi).toBeCloseTo(106618.55, 1);
  });

  it("handles 0% interest", () => {
    const res = calculateEmi(100000, 0, 10);
    expect(res.emi).toBe(10000);
    expect(res.totalInterest).toBe(0);
  });

  it("total interest = emi * months - principal", () => {
    const res = calculateEmi(500000, 8, 60);
    expect(res.totalInterest).toBeCloseTo(res.emi * 60 - 500000, 5);
  });
});