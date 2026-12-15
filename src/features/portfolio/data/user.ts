import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Vanly",
  lastName: "Ing",
  displayName: "Ing Vanly",
  username: "ingvanly",
  gender: "male",
  pronouns: "he/him",
  bio: "Designing and building thoughtful digital products.",
  taglines: [
    "Designing and building thoughtful digital products.",
    "Full-stack developer.",
    "Open source contributor.",
    "Always learning something new.",
  ],
  address: "Siem Reap, Cambodia",
  phoneNumberB64: "Kzg1NTk2Nzc3NjU5OQ==", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  emailB64: "aW5ndmFubHlkZXZAZ21haWwuY29t", // base64 encoded
  website: "https://ingvanly.dev",
  jobTitle: "Full-stack Developer",
  jobs: [
    {
      title: "Full-stack Developer",
      // Leave empty to show the role without an employer.
      company: "",
      website: "https://ingvanly.dev",
    },
  ],
  about: `- I’m a Full Stack Developer from Siem Reap, Cambodia.
- I build web applications that are fast, dependable, and easy to use, covering everything from data and APIs to the interface.
- I enjoy building reliable backend systems and clean, responsive interfaces.
- I care about clean code, clear interfaces, and the details users notice.
- I’m currently learning mobile development with Flutter and open source.
`,
  coverImage: "/images/cover.jpg",
  avatar: "/images/avatar-outline.svg",
  avatarOutline: "/images/avatar-outline.svg",
  avatarMonochrome: "/images/avatar-monochrome.svg",
  ogImage: "/images/og.png",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Asia/Phnom_Penh",
  keywords: [
    "ingvanly",
    "ing vanly",
    "vanly",
    "ing",
    "portfolio",
    "full-stack developer",
    "web developer",
    "cambodia",
  ],
  dateCreated: "2026-12-11", // YYYY-MM-DD
}
