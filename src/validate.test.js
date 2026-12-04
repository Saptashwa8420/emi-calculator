import { describe, it, expect } from "vitest";
import { validate } from "./validate";

const good = { amount: "1000000", rate: "10", tenure: "10", unit: "years" };

describe("validate", () => {
  it("accepts valid input", () => {
    expect(validate(good)).toEqual({});
  });
  it("rejects empty amount", () => {
    expect(validate({ ...good, amount: "" }).amount).toBeDefined();
  });
  it("rejects negative amount", () => {
    expect(validate({ ...good, amount: "-5" }).amount).toBeDefined();
  });
  it("rejects exponent notation", () => {
    expect(validate({ ...good, amount: "1e5" }).amount).toBeDefined();
  });
  it("rejects rate above 50", () => {
    expect(validate({ ...good, rate: "60" }).rate).toBeDefined();
  });
  it("accepts 0% rate", () => {
    expect(validate({ ...good, rate: "0" }).rate).toBeUndefined();
  });
  it("rejects tenure over 30 years", () => {
    expect(validate({ ...good, tenure: "31" }).tenure).toBeDefined();
  });
  it("rejects decimal tenure", () => {
    expect(validate({ ...good, tenure: "2.5" }).tenure).toBeDefined();
  });
});