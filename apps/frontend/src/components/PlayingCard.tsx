import cardsSpriteUrl from "svg-cards/svg-cards.svg?url";
import { CardSuit, CardValue } from "../types/cards";
import { cn } from "../utils/cn";

type PlayingCardProps = {
	className?: string;
	suit: CardSuit;
	value: CardValue;
};

const CARD_VIEW_BOX = "0 0 169.075 244.64";
const HOVER_ZONES = [
	"top-left",
	"top-center",
	"top-right",
	"middle-left",
	"middle-right",
	"bottom-left",
	"bottom-center",
	"bottom-right",
] as const;

const valueIdMap: Record<CardValue, string> = {
	[CardValue.Ace]: "1",
	[CardValue.Two]: "2",
	[CardValue.Three]: "3",
	[CardValue.Four]: "4",
	[CardValue.Five]: "5",
	[CardValue.Six]: "6",
	[CardValue.Seven]: "7",
	[CardValue.Eight]: "8",
	[CardValue.Nine]: "9",
	[CardValue.Ten]: "10",
	[CardValue.Jack]: "jack",
	[CardValue.Queen]: "queen",
	[CardValue.King]: "king",
};

const valueLabelMap: Record<CardValue, string> = {
	[CardValue.Ace]: "Ace",
	[CardValue.Two]: "Two",
	[CardValue.Three]: "Three",
	[CardValue.Four]: "Four",
	[CardValue.Five]: "Five",
	[CardValue.Six]: "Six",
	[CardValue.Seven]: "Seven",
	[CardValue.Eight]: "Eight",
	[CardValue.Nine]: "Nine",
	[CardValue.Ten]: "Ten",
	[CardValue.Jack]: "Jack",
	[CardValue.Queen]: "Queen",
	[CardValue.King]: "King",
};

const suitLabelMap: Record<CardSuit, string> = {
	[CardSuit.Club]: "Clubs",
	[CardSuit.Diamond]: "Diamonds",
	[CardSuit.Heart]: "Hearts",
	[CardSuit.Spade]: "Spades",
};

function PlayingCard({ className, suit, value }: PlayingCardProps) {
	const cardId = `${suit}_${valueIdMap[value]}`;
	const cardName = `${valueLabelMap[value]} of ${suitLabelMap[suit]}`;

	return (
		<div className={cn("hover-3d w-full max-w-sm", className)}>
			<figure className="rounded-2xl">
				<svg
					viewBox={CARD_VIEW_BOX}
					role="img"
					aria-label={cardName}
					className="aspect-[169.075/244.64] w-full drop-shadow-sm"
				>
					<title>{cardName}</title>
					<use href={`${cardsSpriteUrl}#${cardId}`} />
				</svg>
			</figure>

			{HOVER_ZONES.map((zone) => (
				<div key={zone} />
			))}
		</div>
	);
}

export default PlayingCard;
