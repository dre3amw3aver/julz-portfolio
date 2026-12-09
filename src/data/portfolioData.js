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
    slides: [
      {
        image: "https://placehold.co/900x500/f5ebe0/3d352e?text=WeSpend+Employee+Dashboard",
        caption: "Employee Dashboard — Submit expenses and upload digital receipts.",
      },
      {
        image: "https://placehold.co/900x500/e3d5ca/3d352e?text=WeSpend+Manager+Approval+Queue",
        caption: "Manager Review — Validate claims with full compliance visibility.",
      },
      {
        image: "https://placehold.co/900x500/d5bdaf/3d352e?text=WeSpend+Finance+Audit+Log",
        caption: "Finance & Audit Trail — Transparent reimbursement status and records.",
      },
    ],
    coverImage: "https://placehold.co/600x400/f5ebe0/3d352e?text=WeSpend+(OutSystems)",
  },
  {
    id: "curator-tailwind",
    title: "Curator (Tailwind & React)",
    category: "React / UI-UX",
    shortDesc:
      "An interactive creative portfolio platform transformed from a Canva UI/UX prototype into a component-based React web app.",
    howItWasDone:
      "Engineered with React (Vite) and Tailwind CSS across 7 reusable components and a structured data file. Implemented props destructuring, dynamic .map() rendering, and interactive state controls.",
    tech: ["React", "Vite", "Tailwind CSS", "UI/UX"],
    type: "link",
    liveUrl: "https://dre3amw3aver.github.io/webprog-userdes/",
    coverImage: "https://i.pinimg.com/736x/bf/e3/ef/bfe3effbb748e23b910e8fccae606c42.jpg",
  },
  {
    id: "curator-bootstrap",
    title: "Curator (Bootstrap Ver.)",
    category: "Web Design",
    shortDesc:
      "A responsive creative showcase template built with Bootstrap 5, letting users customize skins and organize creative works.",
    howItWasDone:
      "Translated my static USERDES Canva prototype into a responsive multi-section layout utilizing 7 core Bootstrap components, custom typography, and grid alignment.",
    tech: ["HTML5", "Bootstrap 5", "CSS3", "USERDES"],
    type: "link",
    liveUrl: "https://dre3amw3aver.github.io/WEBPROG-ACTS/Curator/landpage.html",
    coverImage: "https://i.pinimg.com/736x/92/be/0b/92be0bc2df58ff48677f3c33be7e810b.jpg",
  },
  {
    id: "expense-tracker",
    title: "Mini Expense Tracker",
    category: "JavaScript",
    shortDesc:
      "A lightweight daily expense tracker featuring live category filtering, input validation, and real-time total calculation.",
    howItWasDone:
      "Built as a 2-file Vanilla JavaScript app using ES6+ tools: spread operator for immutable state updates, object destructuring, .filter(), .map(), and .reduce() for dynamic totals.",
    tech: ["HTML5", "Vanilla JS (ES6+)", "DOM Manipulation"],
    type: "link",
    liveUrl: "https://dre3amw3aver.github.io/WEBPROG-ACTS/ExpenseTracker/index.html",
    coverImage: "https://i.pinimg.com/736x/02/f6/66/02f666ed7ca46ae826c65a1fda55d8aa.jpg",
  },
  {
    id: "blog-site",
    title: "Curator Editorial Blog",
    category: "Web Design",
    shortDesc:
      "An editorial blog dedicated to Curator, celebrating creatives across IT, History, Art, Photography, and Baking.",
    howItWasDone:
      "Crafted with semantic HTML5 and custom CSS3 layouts, focusing on visual hierarchy, readable editorial spacing, and cohesive warm aesthetics.",
    tech: ["HTML5", "CSS3", "Editorial Layout"],
    type: "link",
    liveUrl: "https://dre3amw3aver.github.io/WEBPROG-ACTS/Blog/landpage.html",
    coverImage: "https://i.pinimg.com/736x/b0/99/42/b0994214357a3a4b405094c6b55185bc.jpg",
  },
  {
    id: "profile-page",
    title: "Personal Profile Page",
    category: "Web Design",
    shortDesc:
      "My foundational web profile introducing my background, technical skills, daily habits, and creative interests.",
    howItWasDone:
      "Developed from scratch using clean HTML, custom CSS styling, and interactive Vanilla JavaScript enhancements.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    type: "link",
    liveUrl: "https://dre3amw3aver.github.io/WEBPROG-ACTS/Activity2CSS/act2.html",
    coverImage: "https://i.pinimg.com/736x/94/de/01/94de01649179af01eb36fceec4057661.jpg",
  },
];