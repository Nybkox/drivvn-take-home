export const CardSuit = {
	Club: "club",
	Diamond: "diamond",
	Heart: "heart",
	Spade: "spade",
} as const;

export type CardSuit = (typeof CardSuit)[keyof typeof CardSuit];

export const CardValue = {
	Ace: "A",
	Two: "2",
	Three: "3",
	Four: "4",
	Five: "5",
	Six: "6",
	Seven: "7",
	Eight: "8",
	Nine: "9",
	Ten: "10",
	Jack: "J",
	Queen: "Q",
	King: "K",
} as const;

export type CardValue = (typeof CardValue)[keyof typeof CardValue];

export type Card = {
	value: CardValue;
	suit: CardSuit;
};
