import { describe, it, expect } from "vitest";
import { isValidEmail, isStrongPassword, isInRange } from "../validators";

describe("validators", () => {
  describe("isValidEmail", () => {
    it("should return true for valid emails", () => {
      expect(isValidEmail("test@example.com")).toBe(true);
    });
    it("should return false for invalid emails (no @)", () => {
      expect(isValidEmail("testexample.com")).toBe(false);
    });
    it("should return false for invalid emails (no domain)", () => {
      expect(isValidEmail("test@")).toBe(false);
    });
  });

  describe("isStrongPassword", () => {
    it("should return true for strong passwords", () => {
      expect(isStrongPassword("StrongPass1!")).toBe(true);
    });
    it("should return false for weak passwords (too short)", () => {
      expect(isStrongPassword("W1!")).toBe(false);
    });
    it("should return false for weak passwords (no uppercase)", () => {
      expect(isStrongPassword("weakpass1!")).toBe(false);
    });
  });

  describe("isInRange", () => {
    it("should return true if value is within range", () => {
      expect(isInRange(5, 1, 10)).toBe(true);
    });
    it("should return true if value is at boundaries", () => {
      expect(isInRange(1, 1, 10)).toBe(true);
      expect(isInRange(10, 1, 10)).toBe(true);
    });
    it("should return false if value is outside range", () => {
      expect(isInRange(15, 1, 10)).toBe(false);
    });
  });
});
