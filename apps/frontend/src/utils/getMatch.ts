import type { Card } from "../types/cards";

export function getMatch(
	c1: Card | null,
	c2: Card | null,
): "suit" | "value" | null {
	if (!c1 || !c2) return null;

	if (c1.value === c2.value) return "value";
	if (c1.suit === c2.suit) return "suit";
	return null;
}
