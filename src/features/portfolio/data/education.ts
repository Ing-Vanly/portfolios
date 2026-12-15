import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "bbu",
    school: "Build Bright University (BBU)",
    degree: "Bachelor of Information Technology",
    fieldOfStudy: "Information Technology",
    period: {
      start: "2022",
      end: "12.2026",
    },
    description: `- Specialized in software development, focused on building full-stack web applications using Laravel and Vue.js.
- GPA: 3.5 / 4.0.
- Expected graduation: December 2026.`,
    skills: ["Laravel", "Vue.js", "Software Development", "Web Applications"],
    isExpanded: true,
  },
  {
    id: "puc",
    school: "Paññāsāstra University of Cambodia (PUC)",
    degree: "English Program Diploma",
    period: {
      start: "2023",
      end: "09.2024",
    },
    description:
      "- Emphasis on academic writing, speaking, listening, and professional communication.",
    skills: ["English", "Academic Writing", "Professional Communication"],
    isExpanded: false,
  },
]
