export const skillsData = [
  { id: 1, name: "HTML5", category: "Frontend" },
  { id: 2, name: "CSS3 / Tailwind / Bootstrap", category: "Frontend" },
  { id: 3, name: "JavaScript (ES6+)", category: "Frontend" },
  { id: 4, name: "React + Vite", category: "Frontend" },
  { id: 5, name: "Flutter", category: "Mobile" },
  { id: 6, name: "Python", category: "Backend" },
  { id: 7, name: "Java", category: "Backend" },
  { id: 8, name: "MySQL", category: "Database" },
  { id: 9, name: "OutSystems", category: "Low-Code" },
  { id: 10, name: "UI/UX & Canva Prototyping", category: "Design" },
];

export const projectsData = [
  {
    id: "wespend",
    title: "WeSpend",
    category: "Low-Code / Enterprise",
    shortDesc:
      "An expense reimbursement system streamlining receipt uploads, manager approvals, and audit-ready finance tracking.",
    howItWasDone:
      "Built in OutSystems using role-based workflows for employees, managers, and finance teams. Designed relational entities for expense claims, receipt attachments, and multi-stage approval status tracking.",
    tech: ["OutSystems", "Relational DB", "Workflow Logic"],
    type: "carousel",