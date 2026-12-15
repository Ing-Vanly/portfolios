import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "begood",
    companyName: "BeGoodConsultancy",
    companyWebsite: "https://begoodconsultancy.com/",
    companyLogo: "/images/companies/begood.png",
    location: "Siem Reap, Cambodia",
    locationType: "On-site",
    positions: [
      {
        id: "junior-web-developer",
        title: "Junior Web Developer",
        employmentPeriod: {
          start: "10.2027",
          end: "11.2027",
        },
        employmentType: "Full-time",
        durationLabel: "1m",
        description: `- Develop and maintain WordPress websites and front-end interfaces.
- Build responsive, user-friendly pages and manage content updates.
- Optimize website performance, responsiveness, and on-page SEO.
- Troubleshoot and resolve bugs, content issues, and production fixes.
- Work on the company website [begoodconsultancy.com](https://begoodconsultancy.com/) and [siemreaplife.com](https://siemreaplife.com/).`,
        skills: [
          "WordPress",
          "Front-End Development",
          "Responsive Design",
          "SEO",
        ],
        isExpanded: false,
      },
    ],
    isCurrentEmployer: false,
  },
  {
    id: "eocambo",
    companyName: "eOcambo Technology (EOT)",
    companyWebsite: "https://eocambo.com/",
    companyLogo: "/images/companies/eocambo.png",
    location: "Siem Reap, Cambodia",
    locationType: "On-site",
    positions: [
      {
        id: "laravel-developer-supporter",
        title: "Laravel Developer & Supporter",
        employmentPeriod: {
          start: "02.2025",
          end: "03.2026",
        },
        employmentType: "Full-time",
        description: `- Developed and maintained backend systems for business applications.
- Designed and implemented RESTful APIs using Laravel.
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
        certificateUrl: "/certificates/certificate-eot.png",
        isExpanded: false,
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
        skills: ["Laravel", "PHP", "RESTful APIs", "MySQL", "Debugging"],
        isExpanded: false,
      },
    ],
    isCurrentEmployer: false,
  },
]
