export const profile = {
  name: "Cynthia Onuoha",
  shortName: "Cynthia Onuoha",
  role: "Full-Stack Developer",
  stack: "C# · .NET · PostgreSQL · React",
  location: "Abuja, Nigeria (open to remote, global)",
  email: "cynthiaonuohaa@gmail.com",
  phone: "+234 814 607 2240",
  github: "https://github.com/cynthiaonuoha",
  githubHandle: "cynthiaonuoha",
  linkedin: "https://ng.linkedin.com/in/cynthia-onuoha-072b18201",
  avatar: "https://avatars.githubusercontent.com/u/127599074?v=4",
  tagline:
    "I build full-stack web applications: REST APIs in C# on PostgreSQL, wired to React interfaces, designed around clean MVC boundaries and shipped end to end.",
  summary:
    "Full-Stack Developer and Computer Engineering graduate with hands-on experience building, testing and shipping web applications: REST APIs in C# with PostgreSQL on the server, React and JavaScript interfaces on the client. Currently building services and screens for a travel application at the Nigeria Deposit Insurance Corporation (NDIC) as part of a small cross-functional team. Comfortable working independently, communicating technical progress clearly in writing, and owning features end to end, with a track record of shipping projects from wallet systems to task management platforms.",
} as const;

export const facts = [
  { label: "degree", value: "B.Eng. Computer Engineering" },
  { label: "school", value: "Covenant University, Ota" },
  { label: "cgpa", value: "4.19 / 5.00" },
  { label: "graduated", value: "October 2025" },
];

export const skillGroups = [
  { label: "Languages", items: ["C#", "C", "C++", "JavaScript"] },
  { label: "Backend", items: ["REST APIs", "MVC", "CRUD", ".NET", "Backend Integration"] },
  { label: "Databases", items: ["PostgreSQL", "SQL", "MongoDB", "CouchDB"] },
  { label: "Frontend", items: ["React.js", "HTML", "CSS", "jQuery"] },
  { label: "Testing & QA", items: ["API Testing", "Defect Analysis", "Debugging"] },
  { label: "Tools", items: ["Git", "Postman", "Microsoft Office", "Windows"] },
  { label: "Security", items: ["Cryptography", "DES", "RSA", "Network Security"] },
];

export const experience = [
  {
    role: "Software Engineer (NYSC)",
    org: "Nigeria Deposit Insurance Corporation (NDIC)",
    period: "March 2026 to Present",
    bullets: [
      "Develop and maintain backend APIs in C# as part of a 3-person cross-functional team supporting internal application requirements.",
      "Work with PostgreSQL for backend data management, schema design, and database integration.",
      "Perform API testing to validate functionality and expected responses, catching bugs before they reach production.",
      "Contribute to development of a Travel Application across the stack, collaborating with teammates to troubleshoot issues and ship improvements.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "Wema Bank Plc, Lagos",
    period: "March 2024 to September 2024",
    bullets: [
      "Built WePay, a multi-currency wallet application, and wema_intern_api, a platform of 10+ endpoints used by interns, staff, and administrators, as part of a 3-person development team.",
      "Integrated API endpoints for data retrieval and user interaction; implemented CRUD functionality across 4 internal projects.",
      "Built a task management app in C# and MVC applying clean separation of concerns between models, views, and controllers.",
      "Developed a calculator app, a USSD transaction simulator, and a Tic Tac Toe game with simple AI logic to strengthen core C# and logic design skills.",
    ],
  },
  {
    role: "Project Intern",
    org: "Planet Projects Limited, Lagos",
    period: "August 2023 to September 2023",
    bullets: [
      "Gathered and analyzed data on traffic patterns and road conditions.",
      "Prepared reports summarizing research findings, project progress, and recommendations.",
    ],
  },
  {
    role: "IT Specialist",
    org: "Loveworld Schools, Lagos",
    period: "August 2021 to September 2021",
    bullets: [
      "Delivered technical support for connectivity, OS, PC, and browser configuration issues.",
      "Applied proactive monitoring procedures to identify and prevent recurring technical issues.",
    ],
  },
];

export const projects = [
  {
    name: "WePay",
    kind: "Multi-currency wallet",
    description:
      "A multi-currency wallet application built with a 3-person team at Wema Bank: balance handling, transfers, and currency-aware transaction flows backed by CRUD services.",
    tags: ["C#", ".NET", "REST API", "CRUD"],
  },
  {
    name: "wema_intern_api",
    kind: "Internal API platform",
    description:
      "A platform of 10+ endpoints serving interns, staff, and administrators. Designed the request/response contracts and validated every endpoint with Postman before handoff.",
    tags: ["C#", "REST API", "Postman", "Integration"],
  },
  {
    name: "Task Management App",
    kind: "MVC web app",
    description:
      "Task tracking app written in C# with MVC, applying clean separation of concerns between models, views, and controllers, with full create/read/update/delete coverage.",
    tags: ["C#", "MVC", "CRUD"],
  },
  {
    name: "CyberSafe Nigeria Initiative",
    kind: "Founder · security awareness",
    description:
      "Founded a cybersecurity awareness initiative, hosted a webinar on common cyber threats, and built an interactive password strength analysis tool plus resources on phishing, ransomware, and 2FA.",
    tags: ["Security", "Web", "Education"],
  },
];

export const smallBuilds = [
  "USSD transaction simulator",
  "Tic Tac Toe with AI logic",
  "Calculator app",
];

export const certifications = [
  { name: "CCNAv7: Enterprise Networking, Security, and Automation", org: "Cisco Networking Academy", year: "2024" },
  { name: "CCNAv7: Switching, Routing, and Wireless Essentials", org: "Cisco Networking Academy", year: "2023" },
  { name: "CCNAv7: Introduction to Networks", org: "Cisco Networking Academy", year: "2022" },
  { name: "Object Oriented Data Structures in C++", org: "University of Illinois · Coursera", year: "2021" },
  { name: "The Arduino Platform and C Programming", org: "UC Irvine · Coursera", year: "2021" },
  { name: "Engineering Project Management: Initiating and Planning", org: "Rice University · Coursera", year: "2021" },
];

export const navItems = [
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "certifications", label: "certs" },
  { id: "contact", label: "contact" },
];
