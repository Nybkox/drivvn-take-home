import { describe, expect, test } from "vitest";
import { CardSuit, CardValue } from "../types/cards";
import { getMatch } from "./getMatch";

describe("getMatch", () => {
	test("returns null when either card is null", () => {
		const card = { suit: CardSuit.Heart, value: CardValue.Ace };
		expect(getMatch(null, card)).toBeNull();
		expect(getMatch(card, null)).toBeNull();
		expect(getMatch(null, null)).toBeNull();
	});

	test("returns 'value' when values match", () => {
		const c1 = { suit: CardSuit.Heart, value: CardValue.King };
		const c2 = { suit: CardSuit.Spade, value: CardValue.King };
		expect(getMatch(c1, c2)).toBe("value");
	});

	test("returns 'suit' when suits match", () => {
		const c1 = { suit: CardSuit.Diamond, value: CardValue.Three };
		const c2 = { suit: CardSuit.Diamond, value: CardValue.Ten };
		expect(getMatch(c1, c2)).toBe("suit");
	});

	test("value match takes priority over suit match", () => {
		const c1 = { suit: CardSuit.Club, value: CardValue.Five };
		const c2 = { suit: CardSuit.Club, value: CardValue.Five };
		expect(getMatch(c1, c2)).toBe("value");
	});

	test("returns null when nothing matches", () => {
		const c1 = { suit: CardSuit.Heart, value: CardValue.Two };
		const c2 = { suit: CardSuit.Spade, value: CardValue.Jack };
		expect(getMatch(c1, c2)).toBeNull();
	});
});
