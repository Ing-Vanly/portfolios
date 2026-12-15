import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "eocambo",
    companyName: "eOcambo Technology",
    companyWebsite: "https://www.eocambo.com",
    location: "Siem Reap, Cambodia",
    locationType: "On-site",
    positions: [
      {
        id: "junior-web-developer",
        title: "Junior Web Developer",
        employmentPeriod: {
          start: "2025",
        },
        employmentType: "Full-time",
        description: `- Build and maintain web applications end to end with Laravel, PHP, MySQL, and modern front-end tools.
- Develop responsive interfaces with JavaScript, Vue, React, and Tailwind CSS.
- Work with the team on APIs, database design, deployments, and day-to-day maintenance.`,
        skills: [
          "PHP",
          "Laravel",
          "JavaScript",
          "Vue.js",
          "React",
          "MySQL",
          "Tailwind CSS",
          "REST APIs",
          "Git",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]
