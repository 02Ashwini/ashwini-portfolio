export const profile = {
  name: "Ashwini Bigha",
  role: "Software Engineer",
  location: "Noida, Uttar Pradesh, India",
  relocation: "Open to relocation worldwide",
  tagline: "Software engineer building React & MERN products for real business workflows.",
  subtext:
    "2+ years shipping enterprise HR and business-ops features, from role-based auth to a deployed full-stack HRMS. M.Tech in Computer Science, Ramanujan Gold Medalist.",
  email: "ashwinibigha@gmail.com",
  linkedin: "https://www.linkedin.com/in/ashwini-bigha-a55522226",
  github: "https://github.com/02Ashwini",
  resumeUrl: "/resume.pdf",
};

export const trustedTech = [
  "React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Tailwind CSS",
];

export const flagshipProject = {
  name: "HRMS-Pro",
  slug: "hrms-pro",
  tagline: "Enterprise Human Resource Management System",
  description:
    "A production-ready, full-stack HRMS built on the MERN stack with secure authentication and role-based access for Admin and Employee portals — covering the full HR workflow from onboarding to payroll.",
  screenshots: [
    { label: "Dashboard", src: "/projects/hrms/dashboard.jpg" },
    { label: "Employees", src: "/projects/hrms/employees.jpg" },
    { label: "Attendance", src: "/projects/hrms/attendance.jpg" },
    { label: "Leave", src: "/projects/hrms/leave.jpg" },
    { label: "Help Desk", src: "/projects/hrms/helpdesk.jpg" },
  ],
  stack: ["React.js", "Node.js", "Express.js", "MongoDB", "MongoDB Atlas", "JWT", "Tailwind CSS"],
  features: [
    "Role-based dashboards for Admin and Employee portals",
    "Employee Management with full CRUD workflows",
    "Attendance Tracking and Leave Management",
    "Payroll processing and Task Management",
    "Holiday Calendar and Helpdesk Ticketing",
    "JWT authentication with authorization middleware on all secure routes",
  ],
  liveUrl: "https://hrms-pro-five.vercel.app",
  githubUrl: "https://github.com/02Ashwini/HRMS-Pro",
  role: "Sole developer: design, build and deployment",
  deployment: "Frontend on Vercel, backend on Render, database on MongoDB Atlas.",
};

export const otherProjects = [
  {
    name: "Intelligent Document Converter",
    slug: "intelligent-document-converter",
    tagline: "PDF-powered document processing platform",
    description:
      "An intelligent document processing platform for keyword search, advanced filtering, editing, annotations, and commenting, built on PDF.js with OTP-based authentication for secure document access.",
    image: null,
    stack: ["React.js", "JavaScript", "PDF.js"],
  },
  {
    name: "BeautIQ.ai",
    slug: "beautiq-ai",
    tagline: "AI-powered skin analysis onboarding",
    description:
      "A facial-scan intake flow for an AI skincare platform — capturing personal details, skin-allergy profiling, and a live camera capture step ahead of an AI-driven skin analysis.",
    image: "/projects/beautiq-cover.jpg",
    stack: ["React.js", "JavaScript", "AI/ML API"],
  },
  {
    name: "LifeVault",
    slug: "lifevault",
    status: "In progress",
    tagline: "Personal document platform with AI",
    description:
      "A document platform in active development. Planned scope: secure storage, metadata and expiry tracking, AI classification, structured extraction, and document-grounded Q&A with source references.",
    image: null,
    note: "Under active development",
    stack: ["React", "TypeScript", "Spring Boot", "FastAPI", "PostgreSQL", "LLM APIs"],
  },
];

export const whatIBuild = [
  "Enterprise Dashboards",
  "Admin Panels",
  "Authentication Systems",
  "REST API Integration",
  "Responsive UI",
  "Reusable Component Libraries",
  "Performance Optimization",
  "Role Based Access",
  "JWT Authentication",
  "MERN Applications",
];

export const experience = [
  {
    company: "Nine A Business Connect Pvt. Ltd.",
    role: "Frontend Developer",
    period: "Jun 2024 — Oct 2026",
    location: "Indore, India (Remote)",
    points: [
      "Delivered React and Redux features for enterprise web applications, covering implementation, API integration, debugging and releases",
      "Built reusable UI components and integrated REST APIs across employee management, attendance, leave, payroll, dashboards, task tracking and helpdesk workflows",
      "Implemented JWT authentication, role-based authorization and protected routes",
      "Cut page load time from roughly 20s to roughly 7s across multiple projects through lazy loading, memoization and leaner state management",
      "Resolved defects with cross-functional teams, supported junior developers and took part in junior/intern technical interviews",
    ],
  },
  {
    company: "Bitsquad Technologies",
    role: "Software Developer Trainee",
    period: "Feb 2024 — Apr 2024",
    location: "Indore, India",
    points: [
      "Developed an Asset Management System using Microsoft Power Apps Canvas",
      "Automated business workflows using Microsoft Power Automate",
      "Worked with Dataverse and SharePoint as backend data sources",
      "Designed interactive Power BI dashboards for business reporting",
    ],
  },
];

export const education = [
  { degree: "M.Tech, Computer Science", school: "Devi Ahilya Vishwavidyalaya (DAVV)", location: "Indore, India", year: "2023" },
  { degree: "M.Sc, Computer Science", school: "Devi Ahilya Vishwavidyalaya (DAVV)", location: "Indore, India", year: "2020" },
  { degree: "B.Sc, Computer Science", school: "Devi Ahilya Vishwavidyalaya (DAVV)", location: "Indore, India", year: "2018" },
];

export const achievement = {
  title: "Ramanujan Gold Medal",
  description:
    "Awarded by the Hon'ble President of India, Smt. Droupadi Murmu, for securing the highest rank in M.Tech (Computer Science).",
};

export const skills = {
  Languages: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Java", "Python"],
  Frontend: ["React.js", "Redux Toolkit", "React Router", "Tailwind CSS", "Material UI", "Bootstrap", "Axios"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Authorization middleware"],
  Database: ["MongoDB", "MySQL", "PostgreSQL"],
  "Tools & Deployment": ["Git & GitHub", "Vite", "Postman", "PDF.js", "Vercel", "Render", "MongoDB Atlas"],
  "Learning (AI)": ["LLM API integration", "Prompt design", "Structured outputs", "RAG", "Embeddings & vector search"],
};

export const currentlyWorking = [
  "Building LifeVault, an AI-assisted document platform",
  "Learning LLM APIs, RAG and vector search",
  "Preparing for international React/MERN roles",
];

export const openTo = [
  "Remote", "Hybrid", "Full-time", "Relocation worldwide", "Dubai", "Germany", "New Zealand",
  "Bangalore", "Hyderabad", "Pune", "Gurgaon", "Lucknow",
];

export const stats = [
  { value: "~65%", label: "Faster page loads, from roughly 20s to roughly 7s" },
  { value: "2+", label: "Years in enterprise frontend" },
  { value: "7", label: "Business modules shipped: employees, attendance, leave, payroll, dashboards, tasks, helpdesk" },
  { value: "Gold", label: "Medal, highest rank in M.Tech, from the President of India" },
];

export const about = {
  photo: "/images/ashwini.webp",
  heading: "The person behind the code.",
  paragraphs: [
    "I'm a software engineer from Noida with 2+ years of experience building React interfaces and the APIs behind them. I like turning busy business workflows, such as leave, attendance and payroll, into clear, reliable screens.",
    "I designed, built and deployed HRMS-Pro on my own, from the database to the UI. Right now I'm building LifeVault and learning LLM APIs, RAG and vector search.",
    "I hold an M.Tech in Computer Science and received the Ramanujan Gold Medal from the President of India. I'm looking for a team where I can keep growing, and I'm open to relocating.",
  ],
};
