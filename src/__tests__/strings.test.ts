import { describe, it, expect } from "vitest";
import { capitalize, slugify, truncate, countWords } from "../strings";

describe("strings", () => {
  describe("capitalize", () => {
    it("should capitalize a normal string", () => {
      expect(capitalize("hello")).toBe("Hello");
    });
    it("should return empty string for empty input", () => {
      expect(capitalize("")).toBe("");
    });
    it("should handle a single character", () => {
      expect(capitalize("a")).toBe("A");
    });
  });

  describe("slugify", () => {
    it("should slugify a normal string", () => {
      expect(slugify("Hello World")).toBe("hello-world");
    });
    it("should remove special characters", () => {
      expect(slugify("hello@ world!")).toBe("hello-world");
    });
    it("should handle multiple spaces", () => {
      expect(slugify("hello   world")).toBe("hello-world");
    });
  });

  describe("truncate", () => {
    it("should return identical string for short string (no truncation)", () => {
      expect(truncate("Hello", 10)).toBe("Hello");
    });
    it("should truncate a long string and append dots", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
    });
    it("should handle exact length cleanly", () => {
      expect(truncate("Hello", 5)).toBe("Hello");
    });
  });

  describe("countWords", () => {
    it("should count words in a normal string", () => {
      expect(countWords("Hello World")).toBe(2);
    });
    it("should return 0 for an empty string", () => {
      expect(countWords("")).toBe(0);
    });
    it("should handle multiple spaces between words", () => {
      expect(countWords("  Hello   World  ")).toBe(2);
    });
  });
});
