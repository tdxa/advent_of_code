import { solveOne, solveTwo } from "./day1";

const sampleInput = "1\n1\n1\n2\n2\n3\n4\n5";

describe("solveOne", () => {
  it("multiplies the values of the 3 most frequent IDs", () => {
    expect(solveOne(sampleInput)).toBe(6);
  });

  it("throws when fewer than 3 distinct IDs are present", () => {
    expect(() => solveOne("1\n1\n2")).toThrow(
      "Expected at least 3 distinct IDs in input.",
    );
  });
});

describe("solveTwo", () => {
  it("multiplies the values of the 3 least frequent IDs", () => {
    expect(solveTwo(sampleInput)).toBe(60);
  });

  it("throws when fewer than 3 distinct IDs are present", () => {
    expect(() => solveTwo("1\n1\n2")).toThrow(
      "Expected at least 3 distinct IDs in input.",
    );
  });
});
