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
    isExpanded: false,
  },
  {
    id: "puc",
    school: "Paññāsāstra University of Cambodia (PUC)",
    campus: "Siem Reap Campus",
    schoolWebsite: "https://www.puc.edu.kh/",
    schoolLogo: "/images/education/puc.png",
    degree: "English Program Diploma",
    graduated: true,
    period: {
      start: "2023",
      end: "09.2024",
    },
    description:
      "- Emphasis on academic writing, speaking, listening, and professional communication.",
    skills: ["English", "Academic Writing", "Professional Communication"],
    isExpanded: false,
  },
  {
    id: "hun-sen-wat-svay",
    school: "Hun Sen Wat Svay High School",
    schoolWebsite: "https://maps.app.goo.gl/v5LosH9LrnDmjJy57",
    schoolLogo: "/images/education/high-school.png",
    degree: "High School Graduate",
    fieldOfStudy: "General Studies",
    description:
      "Graduated Grade 12 with a focus on general education. Participated in extracurricular activities and developed foundational skills for further studies.",
    skills: ["Teamwork", "Volunteering"],
    isExpanded: false,
  },
  {
    id: "tian-en",
    school: "暹粒吳哥窟天恩佛堂",
    campus: "Siem Reap, Cambodia",
    schoolWebsite: "https://maps.app.goo.gl/zgm7syduQtveXm4W9",
    schoolLogo: "/images/education/tian-en.png",
    degree: "中文语言课程",
    fieldOfStudy: "中文 / 汉语",
    description:
      "在暹粒吳哥窟天恩佛堂学习中文，重点提升中文听、说、读、写能力以及日常沟通能力。通过学习进一步提高中文实际应用能力，并加深对中华语言与文化的了解。",
    skills: [
      "中文写作",
      "沟通能力",
      "跨文化交流",
      "中文学习",
      "中国文化与交流",
    ],
    isExpanded: false,
  },
  {
    id: "anjali-house",
    school: "Anjali House",
    campus: "Siem Reap, Cambodia",
    schoolWebsite: "https://anjali-house.com/",
    schoolLogo: "/images/education/anjali.png",
    degree: "English Language Program",
    fieldOfStudy: "English",
    description:
      "- Studied English at Anjali House for about four years, developing speaking, listening, reading, and writing skills.",
    skills: ["English", "Communication", "Reading & Writing", "Volunteering"],
    isExpanded: false,
  },
  {
    id: "usa-international-school",
    school: "USA International School",
    campus: "Siem Reap, Cambodia",
    schoolWebsite: "https://usainternationalschool.net/",
    schoolLogo: "/images/education/usa-international.png",
    degree: "English Language Program",
    fieldOfStudy: "English",
    description:
      "- Studied English at USA International School for about six months, strengthening practical communication and everyday English skills.",
    skills: ["English", "Communication"],
    isExpanded: false,
  },
]
