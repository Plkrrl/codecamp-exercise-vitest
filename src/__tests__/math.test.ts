import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../math";

describe("math", () => {
  describe("add", () => {
    it("should add two positive numbers", () => {
      expect(add(2, 3)).toBe(5);
    });
    it("should handle negative numbers", () => {
      expect(add(-1, -2)).toBe(-3);
    });
    it("should handle adding zero", () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe("subtract", () => {
    it("should subtract positive numbers", () => {
      expect(subtract(5, 3)).toBe(2);
    });
    it("should handle negative results", () => {
      expect(subtract(2, 5)).toBe(-3);
    });
    it("should handle subtracting zero", () => {
      expect(subtract(5, 0)).toBe(5);
    });
  });

  describe("multiply", () => {
    it("should multiply two positive numbers", () => {
      expect(multiply(3, 4)).toBe(12);
    });
    it("should multiply by zero", () => {
      expect(multiply(5, 0)).toBe(0);
    });
    it("should handle negative numbers", () => {
      expect(multiply(-2, 3)).toBe(-6);
    });
  });

  describe("divide", () => {
    it("should divide numbers correctly", () => {
      expect(divide(10, 2)).toBe(5);
    });
    it("should handle negative numbers", () => {
      expect(divide(-10, 2)).toBe(-5);
    });
    it("should throw an error when dividing by zero", () => {
      expect(() => divide(5, 0)).toThrow();
    });
  });
});
