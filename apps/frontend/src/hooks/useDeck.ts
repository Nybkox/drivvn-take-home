import { useCallback, useRef, useState } from "react";
import { type Card, CardSuit, CardValue } from "../types/cards";
import { shuffleArray } from "../utils/shuffleArray";

const createDeck = (): Card[] => {
	const deck: Card[] = [];
	for (const suit of Object.values(CardSuit)) {
		for (const value of Object.values(CardValue)) {
			deck.push({ suit, value });
		}
	}

	return deck;
};

type UseDeckOptions = {
	shuffle?: boolean;
};
export const useDeck = ({ shuffle }: UseDeckOptions = {}) => {
	const [cards, setCards] = useState(() => {
		const value = createDeck();
		if (!shuffle) return value;

		return shuffleArray(value);
	});

	const deckRef = useRef(cards);

	const draw = useCallback(() => {
		if (deckRef.current.length === 0) return null;
		const next = [...deckRef.current];
		const card = next.pop();
		deckRef.current = next;
		setCards(next);
		return card ?? null;
	}, []);

	return { cards, draw };
};
