import type { SocialProfile } from "@/features/portfolio/types/social-links"

export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "manusharma0000123-tech",
    href: "https://github.com/manusharma0000123-tech",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "mandeep-b007a6338",
    href: "https://www.linkedin.com/in/mandeep-b007a6338/",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
