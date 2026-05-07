export const dummyTestimonials = [
  {
    message:
      "This developer is amazing. Highly recommended! They delivered exactly what we needed on time and within budget.",
    image: "/assets/alana.png",
    userName: "John Doe",
    profession: "CEO",
    company: "Tech Corp",
  },
  {
    message:
      "Great work and excellent communication throughout the project. The attention to detail is outstanding.",
    image: "/assets/alana.png",
    userName: "Jane Smith",
    profession: "CTO",
    company: "Startup Inc",
  },
  {
    message:
      "An absolute pleasure to work with. Brought our vision to life beautifully with a clean and scalable codebase.",
    image: "/assets/alana.png",
    userName: "Mike Johnson",
    profession: "Product Manager",
    company: "Innovate Ltd",
  },
];

export const dummyProjects = [
  {
    image: "/assets/alana.png",
    name: "Alana - live data app",
    projectLink: "https://www.hoteliorooms.com",
  },
  {
    image: "/assets/alana.png",
    name: "Portfolio Dashboard",
    projectLink: "#",
  },
  {
    image: "/assets/alana.png",
    name: "E-Commerce Storefront",
    projectLink: "#",
  },
  {
    image: "/assets/alana.png",
    name: "Social Media Platform",
    projectLink: "#",
  },
];

export const dummySkillsTabs = ["Designing", "Frontend", "Backend", "DevOps"];

export const dummySkillsImages = [
  "html.png",
  "css.png",
  "javascript.png",
  "mongodb.png",
  "redis.png",
  "socket.png",
];

export const dummyServices = [
  {
    title: "Project Manager",
    description:
      "I offer innovative and attention-grabbing product design services. From initial ideation to implementation.",
    iconName: "Box",
  },
  {
    title: "Mern Stack Developer",
    description:
      "I offer innovative and attention-grabbing product design services. From initial ideation to implementation.",
    iconName: "Code2",
  },
  {
    title: "Devops Engineer",
    description:
      "A DevOps engineer automates software development, manages infrastructure, ensures CI/CD, enhances collaboration, and improves deployment efficiency.",
    iconName: "FolderCode",
  },
];

export const dummyClients = [
  { id: "cl1", name: "TechCorp", email: "contact@techcorp.com" },
  { id: "cl2", name: "Innovate Ltd", email: "info@innovate.ltd" },
];

export const dummyMessages = [
  {
    id: "m1",
    name: "John Doe",
    email: "john@example.com",
    message: "Hello, I want a website.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "m2",
    name: "Alice",
    email: "alice@example.com",
    message: "Are you available for freelance?",
    createdAt: new Date().toISOString(),
  },
];

export const dummyRoles = [
  {
    id: "r1",
    name: "Admin",
    description: "Full system access",
    permissions: ["MANAGE_USERS", "MANAGE_ROLES", "VIEW_DASHBOARD"],
    _count: { users: 2 },
  },
  {
    id: "r2",
    name: "Editor",
    description: "Can manage content but not users",
    permissions: ["VIEW_DASHBOARD"],
    _count: { users: 5 },
  },
];

export const dummySkills = [
  { id: "s1", name: "ReactJS", level: 90 },
  { id: "s2", name: "NodeJS", level: 85 },
];
