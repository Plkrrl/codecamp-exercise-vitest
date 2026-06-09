import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../math";

describe("math", () => {
  describe("add", () => {
    it("should add two positive numbers", () => {
      // Arrange
      const a = 2;
      const b = 3;

      // Act
      const result = add(a, b);

      // Assert
      expect(result).toBe(5);
    });

    it("should handle negative numbers", () => {
      // Arrange
      const a = -1;
      const b = -2;

      // Act
      const result = add(a, b);

      // Assert
      expect(result).toBe(-3);
    });

    it("should handle adding zero", () => {
      // Arrange
      const a = 5;
      const b = 0;

      // Act
      const result = add(a, b);

      // Assert
      expect(result).toBe(5);
    });
  });

  describe("subtract", () => {
    it("should subtract positive numbers", () => {
      // Arrange
      const a = 5;
      const b = 3;

      // Act
      const result = subtract(a, b);

      // Assert
      expect(result).toBe(2);
    });

    it("should handle negative results", () => {
      // Arrange
      const a = 2;
      const b = 5;

      // Act
      const result = subtract(a, b);

      // Assert
      expect(result).toBe(-3);
    });

    it("should handle subtracting zero", () => {
      // Arrange
      const a = 5;
      const b = 0;

      // Act
      const result = subtract(a, b);

      // Assert
      expect(result).toBe(5);
    });
  });

  describe("multiply", () => {
    it("should multiply two positive numbers", () => {
      // Arrange
      const a = 3;
      const b = 4;

      // Act
      const result = multiply(a, b);

      // Assert
      expect(result).toBe(12);
    });

    it("should multiply by zero", () => {
      // Arrange
      const a = 5;
      const b = 0;

      // Act
      const result = multiply(a, b);

      // Assert
      expect(result).toBe(0);
    });

    it("should handle negative numbers", () => {
      // Arrange
      const a = -2;
      const b = 3;

      // Act
      const result = multiply(a, b);

      // Assert
      expect(result).toBe(-6);
    });
  });

  describe("divide", () => {
    it("should divide numbers correctly", () => {
      // Arrange
      const a = 10;
      const b = 2;

      // Act
      const result = divide(a, b);

      // Assert
      expect(result).toBe(5);
    });

    it("should handle negative numbers", () => {
      // Arrange
      const a = -10;
      const b = 2;

      // Act
      const result = divide(a, b);

      // Assert
      expect(result).toBe(-5);
    });

    it("should throw an error when dividing by zero", () => {
      // Arrange
      const a = 5;
      const b = 0;

      // Act & Assert
      expect(() => divide(a, b)).toThrow();
    });
  });
});
