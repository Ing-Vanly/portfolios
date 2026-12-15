import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "bbu",
    school: "Build Bright University (BBU)",
    campus: "Siem Reap Campus",
    schoolWebsite: "https://bbu.edu.kh/",
    schoolLogo: "/images/education/bbu.png",
    degree: "Bachelor of Information Technology",
    fieldOfStudy: "Information Technology",
    period: {
      start: "2022",
    },
    description: `- Built a strong foundation in Information Technology across software development, databases, networking, cybersecurity, and AI.
- Focused on full-stack web development with Laravel, PHP, and MySQL.
- Built cross-platform mobile apps with Flutter.
- GPA: 3.60 / 4.0.
- Expected graduation: April 2027.`,
    skills: [
      "AI and Machine Learning",
      "Python",
      "Laravel, PHP & MySQL",
      "ASP.NET & SQL Server",
      "Network Administration in Linux",
      "Network Administration",
      "Blockchain Technology",
      "HTML, CSS, Java & JavaScript",
      "Internetworking I & II",
      "Cybersecurity",
      "Flutter",
      "Web Application Development",
      "Oracle Database",
      "Database Design",
      "C & C#",
      "English for Business",
    ],
    isExpanded: true,
  },
  {
    id: "puc",
    school: "Paññāsāstra University of Cambodia (PUC)",
    schoolWebsite: "https://www.puc.edu.kh/",
    schoolLogo: "/images/education/puc.png",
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
