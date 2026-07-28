export const site = {
  name: "Divyash H",
  role: "Backend Developer & Computer Science Engineering Student",
  email: "hdivyash2@gmail.com",
  phone: "+91 9345353215",
  location: "Chennai, Tamil Nadu",
  github: "https://github.com/divyash2011",
  linkedin:
    "https://www.linkedin.com/in/divyash-h-26ab34331?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  domainPlaceholder: "https://divyash.dev", // placeholder — replace with real domain
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const heroHighlights = ["Java", "Backend Development", "SQL", "Software Engineering"];

export const aboutText =
  "I'm a Computer Science Engineering student who enjoys building software that solves practical problems and improves everyday workflows. Over the past few years, I've worked on Java-based applications that automate manual processes, strengthen my understanding of object-oriented programming, and deepen my experience with databases and backend development. My internship gave me valuable exposure to collaborative software development and real-world project implementation. Right now, I'm focused on improving my skills in data structures, backend development, MongoDB, and Python for data analytics while preparing myself for opportunities as a software engineer.";

export const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "Java", note: null },
      { name: "Python", note: null },
      { name: "SQL", note: null },
      { name: "C", note: "Beginner" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", note: null },
      { name: "MongoDB", note: "In Progress" },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", note: null },
      { name: "JDBC", note: null },
      { name: "Object-Oriented Programming", note: null },
      { name: "Data Structures & Algorithms", note: null },
    ],
  },
  {
    title: "Currently Learning",
    skills: [
      { name: "Data Analytics in Python", note: null },
      { name: "MongoDB", note: null },
    ],
  },
];

export const projects = [
  {
    title: "Student Management System",
    description:
      "A Java-based academic management platform that digitizes student records and streamlines administrative tasks.",
    highlights: [
      "Developed a centralized system using Java, MySQL, and JDBC for student registration, attendance tracking, and academic performance management.",
      "Implemented CRUD operations for real-time data storage and retrieval, replacing paper-based management for 100+ simulated student records.",
      "Built a report generation module that consolidated attendance and grading data, reducing report preparation time by approximately 70%.",
    ],
    tech: ["Java", "MySQL", "JDBC"],
    imageSrc: "/student-management-dashboard.png",
    liveHref: "https://ssmss.netlify.app/", // placeholder — live demo not yet available
    githubHref: "https://github.com/divyash2011/Smart-Student-Management-System",
  },
  {
    title: "Fleet Management System",
    description:
      "A centralized fleet management application designed to simplify vehicle operations and maintenance tracking.",
    highlights: [
      "Built a management system using Java, MySQL, and JDBC to manage vehicles, drivers, maintenance schedules, fuel logs, and trip histories.",
      "Designed a normalized relational database schema with maintenance reminder logic.",
      "Automated fuel usage and trip reporting, reducing report generation time by approximately 60%.",
    ],
    tech: ["Java", "MySQL", "JDBC"],
    imageSrc: "/fleet-management-dashboard.png",
    liveHref: null,
    githubHref: "https://github.com/divyash2011/Fleet-management-sysytem",
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "InternEzy",
    date: "December 2025",
    achievements: [
      "Completed a structured four-week project-based internship delivering two full-stack Java applications.",
      "Applied OOP principles and JDBC for database integration, improving data retrieval efficiency by eliminating manual record-keeping.",
      "Collaborated in a team environment to design, implement, and test software modules while gaining real-world development experience.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Rajalakshmi Engineering College",
    date: "2025–2028 (Expected)",
    detail: "CGPA: 7.77",
  },
  {
    degree: "Higher Secondary",
    institution: "St. Joseph's Higher Secondary School",
    date: "2022–2024",
    detail: "Score: 87.5%",
  },
];

export const certifications = [
  {
    title: "Education for Sustainable Development",
    issuer: "Placeholder — issuer to be confirmed",
    date: "Placeholder — date to be confirmed",
    status: "complete" as const,
  },
  {
    title: "MongoDB for Developers",
    issuer: null,
    date: null,
    status: "in-progress" as const,
  },
  {
    title: "Data Analytics in Python",
    issuer: null,
    date: null,
    status: "in-progress" as const,
  },
];
