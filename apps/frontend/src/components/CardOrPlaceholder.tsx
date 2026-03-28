import type { Card } from "../types/cards";
import { cn } from "../utils/cn";
import PlayingCard from "./PlayingCard";

type CardOrPlaceholderProps = {
	className?: string;
	card: Card | null;
};

function CardOrPlaceholder({ className, card }: CardOrPlaceholderProps) {
	if (!card) {
		return (
			<div
				className={cn(
					"aspect-[169.075/244.64] w-60 rounded-2xl border-dashed border-2 border-base-300",
					className,
				)}
			/>
		);
	}

	return (
		<PlayingCard
			className={cn("aspect-[169.075/244.64] w-60", className)}
			suit={card.suit}
			value={card.value}
		/>
	);
}

export default CardOrPlaceholder;
