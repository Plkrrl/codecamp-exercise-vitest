import { describe, it, expect, vi } from "vitest";
import { unique, chunk, flatten, groupBy } from "../array-utils";

describe("array-utils", () => {
  describe("unique", () => {
    it("should remove duplicates", () => {
      // Arrange
      const input = [1, 2, 2, 3];

      // Act
      const result = unique(input);

      // Assert
      expect(result).toEqual([1, 2, 3]);
    });

    it("should work with no duplicates", () => {
      // Arrange
      const input = [1, 2, 3];

      // Act
      const result = unique(input);

      // Assert
      expect(result).toEqual([1, 2, 3]);
    });

    it("should return empty array for empty input", () => {
      // Arrange
      const input: number[] = [];

      // Act
      const result = unique(input);

      // Assert
      expect(result).toEqual([]);
    });
  });

  describe("chunk", () => {
    it("should handle even split", () => {
      // Arrange
      const input = [1, 2, 3, 4];
      const size = 2;

      // Act
      const result = chunk(input, size);

      // Assert
      expect(result).toEqual([[1, 2], [3, 4]]);
    });

    it("should handle uneven split", () => {
      // Arrange
      const input = [1, 2, 3];
      const size = 2;

      // Act
      const result = chunk(input, size);

      // Assert
      expect(result).toEqual([[1, 2], [3]]);
    });

    it("should handle size > array length", () => {
      // Arrange
      const input = [1, 2];
      const size = 5;

      // Act
      const result = chunk(input, size);

      // Assert
      expect(result).toEqual([[1, 2]]);
    });

    it("should throw an error for invalid size", () => {
      // Arrange
      const input = [1, 2];
      const size = 0;

      // Act & Assert
      expect(() => chunk(input, size)).toThrow();
    });
  });

  describe("flatten", () => {
    it("should flatten nested arrays", () => {
      // Arrange
      const input = [[1, 2], [3, 4]];

      // Act
      const result = flatten(input);

      // Assert
      expect(result).toEqual([1, 2, 3, 4]);
    });

    it("should handle arrays with different nested lengths", () => {
      // Arrange
      const input: number[][] = [[1], [2, 3, 4]];

      // Act
      const result = flatten(input);

      // Assert
      expect(result).toEqual([1, 2, 3, 4]);
    });

    it("should return empty array for empty input", () => {
      // Arrange
      const input: number[][] = [];

      // Act
      const result = flatten(input);

      // Assert
      expect(result).toEqual([]);
    });
  });

  describe("groupBy", () => {
    it("should group objects by a key", () => {
      // Arrange
      interface Item {
        id: number;
        role: string;
      }
      const array: Item[] = [
        { id: 1, role: "admin" },
        { id: 2, role: "user" },
        { id: 3, role: "admin" }
      ];

      // Act
      const result = groupBy(array, (item: Item) => item.role);

      // Assert
      expect(result).toEqual({
        admin: [
          { id: 1, role: "admin" },
          { id: 3, role: "admin" }
        ],
        user: [
          { id: 2, role: "user" }
        ]
      });
    });

    it("should demonstrate mocking with vi.fn() for module coverage", () => {
      // Arrange
      interface Item {
        id: number;
        role: string;
      }
      const array: Item[] = [{ id: 1, role: "admin" }];
      const mockKeyFn = vi.fn((item: Item) => item.role);

      // Act
      const result = groupBy(array, mockKeyFn);

      // Assert
      expect(mockKeyFn).toHaveBeenCalledTimes(1);
      expect(mockKeyFn).toHaveBeenCalledWith(array[0]);
      expect(result).toEqual({ admin: [{ id: 1, role: "admin" }] });
    });
  });
});
