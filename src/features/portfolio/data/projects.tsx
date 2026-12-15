import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "begood-website",
    title: "Be Good Consultancy Website",
    period: {
      start: "2026",
      end: "2026",
    },
    link: "https://begoodconsultancy.com/",
    skills: ["WordPress", "Web Development", "SEO", "Responsive Design"],
    description:
      "Company website for Be Good Consultancy — a strategy, marketing, and AI agency in Siem Reap, Cambodia.",
    isExpanded: false,
  },
  {
    id: "siem-reap-life",
    title: "Siem Reap Life",
    period: {
      start: "2026",
      end: "2026",
    },
    link: "https://siemreaplife.com/",
    skills: ["WordPress", "Web Development", "SEO"],
    description:
      "Local discovery website for Siem Reap — what's on, where to eat, and what matters for people living in and visiting the city.",
    isExpanded: false,
  },
  {
    id: "ebook-cambodia",
    title: "Ebook Cambodia",
    period: {
      start: "2025",
    },
    link: "",
    skills: ["Laravel", "RESTful API", "MySQL"],
    description: `Company project — an audiobook platform serving 50,000+ active users.
- Developed RESTful APIs for audiobook content and subscription features for mobile applications.
- Integrated a secure payment gateway (ABA Bank) for subscription processing.
- Implemented authentication and role-based access control for data security and user privacy.
- Optimized database queries and backend performance, improving API response time and system scalability.
- Performed debugging, testing, and production maintenance to ensure system reliability.`,
    isExpanded: true,
  },
  {
    id: "speed-logistic",
    title: "Speed Logistic Transportation System",
    period: {
      start: "2025",
    },
    link: "",
    skills: ["Laravel", "RESTful API", "MySQL"],
    description: `Company project — a logistics transportation management system.
- Developed backend APIs for shipment tracking, order processing, and delivery management.
- Designed and optimized database structures to support transportation workflows.
- Implemented secure authentication and role-based permission controls for staff and admin users.
- Supported real-time shipment updates, reporting, and workflow automation.
- Assisted in system testing, debugging, and performance optimization.`,
    isExpanded: false,
  },
  {
    id: "internal-systems",
    title: "Internal Systems — Maintenance & Support",
    period: {
      start: "2025",
    },
    link: "",
    skills: ["Laravel", "PHP", "MySQL"],
    description: `- Maintained and supported multiple internal company systems used by staff and departments.
- Diagnosed and resolved bugs while enhancing existing system functionalities.
- Provided technical support for production environments, ensuring minimal downtime.
- Contributed to process documentation and knowledge sharing for internal development practices.`,
    isExpanded: false,
  },
  {
    id: "rent-mee",
    title: "Rent Mee — 2nd Place Winner",
    period: {
      start: "2025",
    },
    link: "",
    skills: ["Laravel", "Vue.js", "RESTful API", "MySQL"],
    description: `Techo Startup Center Competition — 2nd Place Winner.
- Developed a property and tenant management platform using Laravel, Vue.js, and MySQL.
- Built RESTful APIs for tenant management, billing, payment tracking, and property operations.
- Integrated ABA PayWay and Bakong payment gateways for secure online payments.
- Implemented authentication and role-based access control for different user roles.
- Designed responsive user interfaces and optimized backend performance.`,
    isExpanded: false,
  },
]
