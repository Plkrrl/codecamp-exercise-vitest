import { describe, it, expect } from "vitest";
import { unique, chunk, flatten, groupBy } from "../array-utils";

describe("array-utils", () => {
  describe("unique", () => {
    it("should remove duplicates", () => {
      expect(unique([1, 2, 2, 3])).toEqual([1, 2, 3]);
    });
    it("should work with no duplicates", () => {
      expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
    });
    it("should return empty array for empty input", () => {
      expect(unique([])).toEqual([]);
    });
  });

  describe("chunk", () => {
    it("should handle even split", () => {
      expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
    });
    it("should handle uneven split", () => {
      expect(chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
    });
    it("should handle size > array length", () => {
      expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    });
    it("should throw an error for invalid size", () => {
      expect(() => chunk([1, 2], 0)).toThrow();
    });
  });

  describe("flatten", () => {
    it("should flatten nested arrays", () => {
      expect(flatten([[1, 2], [3, 4]])).toEqual([1, 2, 3, 4]);
    });
    it("should handle already flat arrays", () => {
      expect(flatten([1, 2, 3, 4] as any)).toEqual([1, 2, 3, 4]);
    });
    it("should return empty array for empty input", () => {
      expect(flatten([])).toEqual([]);
    });
  });

  describe("groupBy", () => {
    it("should group objects by a key", () => {
      const array = [
        { id: 1, role: "admin" },
        { id: 2, role: "user" },
        { id: 3, role: "admin" }
      ];
        expect(groupBy(array, "role")).toEqual({
        admin: [{ id: 1, role: "admin" }, { id: 3, role: "admin" }],
        user: [{ id: 2, role: "user" }]
      });
    });
  });
});