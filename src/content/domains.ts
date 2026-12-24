import { units, vocab } from "./seed-data";

/** Domain tracks that actually have content. Options without content are not offered. */
export const AVAILABLE_DOMAINS: string[] = [...new Set([...vocab.map((v) => v.domain), ...units.map((u) => u.domain)].filter((d): d is string => !!d))];
