import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "eocambo",
    companyName: "eOcambo Technology (EOT)",
    companyWebsite: "https://eocambo.com/",
    companyLogo: "/images/companies/eocambo.png",
    location: "Siem Reap, Cambodia",
    locationType: "On-site",
    positions: [
      {
        id: "junior-full-stack-developer",
        title: "Junior Full Stack Developer",
        employmentPeriod: {
          start: "03.2025",
          end: "04.2026",
        },
        employmentType: "Full-time",
        description: `- Developed and maintained backend systems for business applications.
- Designed and implemented RESTful APIs using Laravel and Express.js.
- Designed and optimized database schemas and queries for efficient data management.
- Applied clean code principles and scalable architecture practices.
- Provided system maintenance, troubleshooting, and technical support.
- Collaborated with team members to deliver technical solutions and project requirements.`,
        skills: [
          "Laravel",
          "React",
          "Vue.js",
          "RESTful APIs",
          "MySQL",
          "Database Design",
          "System Maintenance",
          "Technical Support",
        ],
        isExpanded: true,
      },
      {
        id: "backend-developer-intern",
        title: "Backend Developer Intern",
        employmentPeriod: {
          start: "12.2024",
          end: "02.2025",
        },
        employmentType: "Internship",
        description: `- Assisted in developing and maintaining Laravel-based backend systems.
- Supported API development and database management tasks.
- Fixed bugs and performed testing under senior developer supervision.
- Learned and applied MVC architecture and backend best practices.
- Assisted in integrating frontend interfaces with backend APIs.
- Collaborated with frontend developers to ensure proper data flow and UI functionality.`,
        skills: [
          "Laravel",
          "PHP",
          "RESTful APIs",
          "MySQL",
          "Debugging",
          "Quality Assurance",
        ],
        isExpanded: false,
      },
    ],
    isCurrentEmployer: false,
  },
]
