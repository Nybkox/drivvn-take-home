import { useCallback, useEffect, useRef } from "react";

type SynthOptions = {
	frequency?: number;
	duration?: number;
	type?: OscillatorType;
};

function useSynthSound() {
	const ctxRef = useRef<AudioContext | null>(null);

	const play = useCallback(
		({
			frequency = 440,
			duration = 0.12,
			type = "sine",
		}: SynthOptions = {}) => {
			const getLazyCtx = () => {
				if (!ctxRef.current) ctxRef.current = new AudioContext();
				return ctxRef.current;
			};

			const ctx = getLazyCtx();
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();

			osc.type = type;
			osc.frequency.setValueAtTime(frequency, ctx.currentTime);

			gain.gain.setValueAtTime(0.3, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

			osc.connect(gain);
			gain.connect(ctx.destination);

			osc.start(ctx.currentTime);
			osc.stop(ctx.currentTime + duration);
		},
		[],
	);

	useEffect(() => {
		return () => {
			ctxRef.current?.close();
			ctxRef.current = null;
		};
	}, []);

	return play;
}

export { useSynthSound };
