import { describe, it, expect } from "vitest";
import { capitalize, slugify, truncate, countWords } from "../strings";

describe("strings", () => {
  describe("capitalize", () => {
    it("should capitalize a normal string", () => {
      // Arrange
      const input = "hello";

      // Act
      const result = capitalize(input);

      // Assert
      expect(result).toBe("Hello");
    });

    it("should return empty string for empty input", () => {
      // Arrange
      const input = "";

      // Act
      const result = capitalize(input);

      // Assert
      expect(result).toBe("");
    });

    it("should handle a single character", () => {
      // Arrange
      const input = "a";

      // Act
      const result = capitalize(input);

      // Assert
      expect(result).toBe("A");
    });
  });

  describe("slugify", () => {
    it("should slugify a normal string", () => {
      // Arrange
      const input = "Hello World";

      // Act
      const result = slugify(input);

      // Assert
      expect(result).toBe("hello-world");
    });

    it("should remove special characters", () => {
      // Arrange
      const input = "hello@ world!";

      // Act
      const result = slugify(input);

      // Assert
      expect(result).toBe("hello-world");
    });

    it("should handle multiple spaces", () => {
      // Arrange
      const input = "hello   world";

      // Act
      const result = slugify(input);

      // Assert
      expect(result).toBe("hello-world");
    });
  });

  describe("truncate", () => {
    it("should return identical string for short string (no truncation)", () => {
      // Arrange
      const input = "Hello";
      const length = 10;

      // Act
      const result = truncate(input, length);

      // Assert
      expect(result).toBe("Hello");
    });

    it("should truncate a long string and append dots", () => {
      // Arrange
      const input = "Hello World";
      const length = 5;

      // Act
      const result = truncate(input, length);

      // Assert
      expect(result).toBe("Hello...");
    });

    it("should handle exact length cleanly", () => {
      // Arrange
      const input = "Hello";
      const length = 5;

      // Act
      const result = truncate(input, length);

      // Assert
      expect(result).toBe("Hello");
    });
  });

  describe("countWords", () => {
    it("should count words in a normal string", () => {
      // Arrange
      const input = "Hello World";

      // Act
      const result = countWords(input);

      // Assert
      expect(result).toBe(2);
    });

    it("should return 0 for an empty string", () => {
      // Arrange
      const input = "";

      // Act
      const result = countWords(input);

      // Assert
      expect(result).toBe(0);
    });

    it("should handle multiple spaces between words", () => {
      // Arrange
      const input = "  Hello   World  ";

      // Act
      const result = countWords(input);

      // Assert
      expect(result).toBe(2);
    });
  });
});
