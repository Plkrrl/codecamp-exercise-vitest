import { describe, it, expect } from "vitest";
import { isValidEmail, isStrongPassword, isInRange } from "../validators";

describe("validators", () => {
  describe("isValidEmail", () => {
    it("should return true for valid emails", () => {
      // Arrange
      const email = "test@example.com";

      // Act
      const result = isValidEmail(email);

      // Assert
      expect(result).toBe(true);
    });

    it("should return false for invalid emails (no @)", () => {
      // Arrange
      const email = "testexample.com";

      // Act
      const result = isValidEmail(email);

      // Assert
      expect(result).toBe(false);
    });

    it("should return false for invalid emails (no domain)", () => {
      // Arrange
      const email = "test@";

      // Act
      const result = isValidEmail(email);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe("isStrongPassword", () => {
    it("should return true for strong passwords", () => {
      // Arrange
      const password = "StrongPass1!";

      // Act
      const result = isStrongPassword(password);

      // Assert
      expect(result).toBe(true);
    });

    it("should return false for weak passwords (too short)", () => {
      // Arrange
      const password = "W1!";

      // Act
      const result = isStrongPassword(password);

      // Assert
      expect(result).toBe(false);
    });

    it("should return false for weak passwords (no uppercase)", () => {
      // Arrange
      const password = "weakpass1!";

      // Act
      const result = isStrongPassword(password);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe("isInRange", () => {
    it("should return true if value is within range", () => {
      // Arrange
      const value = 5;
      const min = 1;
      const max = 10;

      // Act
      const result = isInRange(value, min, max);

      // Assert
      expect(result).toBe(true);
    });

    it("should return true if value is at boundaries", () => {
      // Arrange
      const min = 1;
      const max = 10;

      // Act
      const resultMin = isInRange(1, min, max);
      const resultMax = isInRange(10, min, max);

      // Assert
      expect(resultMin).toBe(true);
      expect(resultMax).toBe(true);
    });

    it("should return false if value is outside range", () => {
      // Arrange
      const value = 15;
      const min = 1;
      const max = 10;

      // Act
      const result = isInRange(value, min, max);

      // Assert
      expect(result).toBe(false);
    });
  });
});
