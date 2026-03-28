import { useState } from "react";
import { useDeck } from "../hooks/useDeck";
import { useSynthSound } from "../hooks/useSynthSound";
import type { Card } from "../types/cards";
import { cn } from "../utils/cn";
import { getMatch } from "../utils/getMatch";
import CardOrPlaceholder from "./CardOrPlaceholder";

function Game() {
	const deck = useDeck({ shuffle: true });
	const play = useSynthSound();
	const [leftCard, setLeftCard] = useState<Card | null>(null);
	const [rightCard, setRightCard] = useState<Card | null>(null);
	const [message, setMessage] = useState<string | null>(null);

	const canDraw = !!deck.cards.length;
	const handleDraw = () => {
		const next = deck.draw();
		if (!next) return;

		const match = getMatch(next, leftCard);
		setMessage(match);

		if (match) {
			play({ frequency: 880, duration: 0.25, type: "triangle" });
		} else {
			play({ frequency: 520, duration: 0.1 });
		}

		if (leftCard) setRightCard(leftCard);
		setLeftCard(next);
	};

	return (
		<main className="flex flex-col py-8 items-center gap-8">
			<span className="text-2xl uppercase h-8">
				{message && (
					<span className="inline-block motion-preset-pop motion-duration-300">
						snap {message}!
					</span>
				)}
			</span>
			<div className="flex gap-8 justify-center">
				<div
					key={`left-${leftCard?.suit}-${leftCard?.value}-${deck.cards.length}`}
					className={
						leftCard
							? "motion-scale-in-75 motion-opacity-in-0 motion-rotate-in-[-5deg] motion-duration-300"
							: ""
					}
				>
					<CardOrPlaceholder card={leftCard} />
				</div>
				<div
					key={`right-${rightCard?.suit}-${rightCard?.value}-${deck.cards.length}`}
					className={
						rightCard
							? "motion-translate-x-in-[-50%] motion-opacity-in-0 motion-duration-500"
							: ""
					}
				>
					<CardOrPlaceholder card={rightCard} />
				</div>
			</div>
			<span className="text-center motion-opacity-in-0 motion-duration-500 motion-delay-100">
				Remaining: {deck.cards.length}
			</span>
			<button
				onClick={handleDraw}
				type="button"
				disabled={!canDraw}
				className={cn(
					"btn btn-lg btn-primary w-max motion-scale-in-95 motion-opacity-in-0 motion-duration-500 motion-delay-200",
					!canDraw && "btn-disabled",
				)}
			>
				Draw
			</button>
		</main>
	);
}

export default Game;
