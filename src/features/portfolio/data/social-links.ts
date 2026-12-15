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
    handle: "Ing-Vanly",
    href: "https://github.com/Ing-Vanly",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "ingvanly",
    href: "https://www.linkedin.com/in/ing-vanly-8802392b8/",
    sameAs: true,
  },
  facebook: {
    title: "Facebook",
    handle: "ingvanly.dev",
    href: "https://www.facebook.com/ingvanly.dev/",
    sameAs: true,
  },
  instagram: {
    title: "Instagram",
    handle: "ingvanly.dev",
    href: "https://www.instagram.com/ingvanly.dev/",
    sameAs: true,
  },
  tiktok: {
    title: "TikTok",
    handle: "@ingvanly",
    href: "https://www.tiktok.com/@ingvanly",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
