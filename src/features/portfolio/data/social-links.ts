import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "@ingvanly",
    href: "https://x.com/ingvanly",
    sameAs: true,
  },
  github: {
    title: "GitHub",
    handle: "ingvanly",
    href: "https://github.com/ingvanly",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "ingvanly",
    href: "https://linkedin.com/in/ingvanly",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
