import type { RecognitionEntry } from "../types/recognition"

/**
 * Entry keys shown first, in this order, so the strongest items stay above
 * the fold instead of sinking under newer but lesser entries.
 */
export const RECOGNITION_PINNED_KEYS: string[] = []

/**
 * Awards, certifications, and IP registrations merged into one list, newest
 * first. Date ties keep source order (awards, then certifications, then IP).
 */
export const RECOGNITION_BY_DATE: RecognitionEntry[] = []

/** Home page order: pinned entries first, then the rest newest first. */
export const RECOGNITION: RecognitionEntry[] = []
