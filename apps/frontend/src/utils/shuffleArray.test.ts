import { describe, expect, test } from "vitest";
import { shuffleArray } from "./shuffleArray";

describe("shuffleArray", () => {
	test("returns a new array", () => {
		const input = [1, 2, 3];
		const result = shuffleArray(input);
		expect(result).not.toBe(input);
	});

	test("preserves length", () => {
		expect(shuffleArray([1, 2, 3, 4, 5])).toHaveLength(5);
	});

	test("preserves elements", () => {
		const input = [1, 2, 3, 4, 5];
		expect(shuffleArray(input).sort()).toEqual([1, 2, 3, 4, 5]);
	});

	test("handles empty array", () => {
		expect(shuffleArray([])).toEqual([]);
	});

	test("handles single element", () => {
		expect(shuffleArray([42])).toEqual([42]);
	});

	test("does not mutate input", () => {
		const input = [1, 2, 3];
		shuffleArray(input);
		expect(input).toEqual([1, 2, 3]);
	});
});
