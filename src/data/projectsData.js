export const projectsData = [
  {
    id: "mash-academy",
    title: "Mash Academy – E-Learning & Freelance Services Platform",
    category: "Full-Stack Web Application",
    description:
      "An integrated dual-brand platform combining an Academic E-Learning Portal (Navy Blue identity) and a Freelance Services Portal (Red/Black/White identity) under a unified login, supporting Arabic & English (RTL/LTR) and Light/Dark modes.",
    tags: [
      "PHP",
      "Laravel",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Bunny.net",
      "AI Integration"
    ],
    githubUrl: "https://github.com/Shady2005/Mash-Academy.git",
    featured: true,
    flagship: true,
    featureGroups: [
      {
        title: "Academic Section (Navy Blue Identity)",
        icon: "bi-mortarboard-fill",
        summary: "Gated video curriculum, verifiable certificates, quizzes, bundles & multi-region payments.",
        bullets: [
          "Structured video learning path (direct upload or Bunny.net Stream) requiring 100% completion to unlock the next lesson and 95% to unlock the Final Project & verifiable public certificates.",
          "Course bundles, free/paid consultation booking, Q&A discussions, reviews, timed auto-submitting quizzes, free preview videos, announcements, and creator-scoped promo codes.",
          "Multi-region manual payment verification: Local (InstaPay, Telda, Vodafone/Etisalat Cash, Fawry coming soon) & International (PayPal, Binance Pay, WhatsApp bank transfer request) with receipt upload."
        ]
      },
      {
        title: "Freelance Services Portal (Red/Black/White Identity)",
        icon: "bi-briefcase-fill",
        summary: "Independent rebrandable services storefront with project briefs & step-by-step order tracking.",
        bullets: [
          "Independent brand name and logo manageable from the dashboard for requesting freelance projects (Web, Mobile, UI/UX, Databases, Video, Consulting).",
          "Project brief submission, unified local/international payment & promo code support, and step-by-step order tracking (payment review → execution → delivery)."
        ]
      },
      {
        title: "Admin Dashboard & RBAC (4 Roles)",
        icon: "bi-shield-lock-fill",
        summary: "Super Admin 1, Super Admin 2, Teacher & Customer Support with live chat, AI tools & analytics.",
        bullets: [
          "Role-based access control across 4 roles (Super Admin 1, Super Admin 2, Teacher, Customer Support) with user management & blocking, live support chat, internal notification bell & quick WhatsApp templates.",
          "Built-in AI tools for generating course descriptions and quiz questions, plus a Marketing section for social media analytics.",
          "All 4 roles can manage their own services, pricing, payment methods, and client orders; only Super Admin can change the Services portal branding."
        ]
      }
    ]
  },
  {
    id: "task-db-system",
    title: "Task Database & Schema Management System",
    category: "Web Application",
    description:
      "Backend task management and relational database architecture focused on schema design, query optimization, and structured data flow.",
    tags: ["PHP", "MySQL", "Relational Database", "Data Modeling", "SQL"],
    githubUrl: "https://github.com/Shady2005/Task.git",
    featured: true
  },
  {
    id: "task2-web-engine",
    title: "Full-Stack Task Engine (Task2)",
    category: "Web Application",
    description:
      "Web application backend built with modular components, featuring request handling, data tracking, and dynamic workflow interactions.",
    tags: ["PHP", "MySQL", "REST API", "Bootstrap"],
    githubUrl: "https://github.com/Shady2005/Task2.git",
    featured: true
  },
  {
    id: "the-crew-platform",
    title: "The Crew – Collaborative Web Platform",
    category: "Web Application",
    description:
      "Interactive team workspace and collaborative platform designed for structured member communication, task division, and data synchronization.",
    tags: ["PHP", "MySQL", "HTML5/CSS3", "MVC Architecture"],
    githubUrl: "https://github.com/Shady2005/The-Crew-.git",
    featured: true
  }
];
