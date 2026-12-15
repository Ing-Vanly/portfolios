import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "khmermart",
    title: "KhmerMart",
    period: {
      start: "2025",
    },
    link: "https://github.com/Ing-Vanly/khmermart",
    skills: ["JavaScript", "Web App"],
    description: "Online store web application.",
    isExpanded: false,
  },
  {
    id: "logistics",
    title: "Logistics Management",
    period: {
      start: "2025",
    },
    link: "https://github.com/Ing-Vanly/logistics",
    skills: ["Laravel", "Blade", "PHP", "MySQL"],
    description: "Logistics management system built with Laravel Blade.",
    isExpanded: false,
  },
  {
    id: "store-dashboard",
    title: "Store Dashboard",
    period: {
      start: "2025",
    },
    link: "https://github.com/Ing-Vanly/dashboard",
    skills: ["Vue.js", "JavaScript", "Dashboard"],
    description: "Admin dashboard interface built with Vue.",
    isExpanded: false,
  },
  {
    id: "portfolio-astro",
    title: "Portfolio",
    period: {
      start: "2024",
    },
    link: "https://github.com/Ing-Vanly/Portfolio",
    skills: ["Astro", "TypeScript", "Tailwind CSS"],
    description: "Personal portfolio site built with Astro.",
    isExpanded: false,
  },
]
