import { twJoin, twMerge } from "tailwind-merge";

export function cn(...inputs: Array<string | false | null | undefined>) {
	return twMerge(twJoin(...inputs));
}
