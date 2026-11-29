export const personalData = {
  name: "RAVINDU PRAMUDITHA KALHARA",
  shortName: "KALHARA.DEV",
  initials: "RPK",
  profileImage: "/profile.jpg",
  role: "Software Engineer · Cyber Security Specialist",
  eyebrow: "SOFTWARE ENGINEER · CYBERSECURITY SPECIALIST",
  heroTitle: ["BUILDING", "SCALABLE & SECURE", "DIGITAL SYSTEMS."],
  heroDescription: "I engineer responsive web applications, high-performance mobile platforms, and resilient cloud systems with automated DevOps pipelines and security-first architecture.",
  aboutTag: "About Me",
  aboutHeading: {
    line1: "DESIGN.",
    line2: "DEVELOP.",
    line3: "SECURE."
  },
  aboutParagraphs: [
    "I'm Ravindu Kalhara — a Computer Science undergraduate at the University of Kelaniya specializing in Cyber Security. Having completed my schooling at G/All Saints' College, I work at the intersection of robust software engineering and security architecture.",
    "Alongside my academic studies in network defense, cryptography, and systems, I actively build full-stack web applications, mobile apps, and automated cloud workflows using Docker, Kubernetes, and modern CI/CD pipelines."
  ],
  stats: [
    { target: 3, unit: "+", label: "Years Dev Experience" },
    { target: 20, unit: "+", label: "Projects & Builds" },
    { target: 100, unit: "%", label: "Focus on Security" }
  ],
  badgeTitle: "UOK",
  badgeSubtitle: "CS · Cyber Security",
  contact: {
    email: "ravindukalhara22520@gmail.com",
    whatsapp: "94772211681",
    whatsappDisplay: "+94 77 221 1681",
    linkedin: "https://www.linkedin.com/in/ravindu-pramuditha-kalhara-a30679330/",
    linkedinLabel: "linkedin.com/in/ravindu-pramuditha-kalhara",
    github: "https://github.com/RavinduPK",
    githubLabel: "github.com/RavinduPK"
  },
  cv: {
    title: "DOWNLOAD MY CV.",
    description: "Hands-on experience in full-stack web engineering, mobile app development, automated CI/CD pipelines, and cloud security architecture — packaged into a comprehensive resume.",
    downloadFileName: "Ravindu_Kalhara_CV.pdf",
    meta: ["PDF Format", "Technical Resume", "Updated 2025"]
  }
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Process", href: "#process" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Clicks", href: "#clicks" },
  { label: "Resume", href: "#cv" },
  { label: "Contact", href: "#contact" }
];

export const marqueeRow1 = [
  "WEB DESIGN & DEV",
  "MOBILE APP DEV",
  "DEVOPS & CI/CD",
  "CLOUD INFRASTRUCTURE",
  "CYBERSECURITY",
  "CONTAINERIZATION"
];

export const marqueeRow2 = [
  "REACT & NEXT.JS",
  "FLUTTER & MOBILE",
  "DOCKER & KUBERNETES",
  "AWS & CLOUD",
  "LINUX & HARDENING",
  "CI/CD AUTOMATION"
];

export const skillsData = [
  { num: "01", name: "WEB DESIGN & FULL-STACK", percentage: 95 },
  { num: "02", name: "MOBILE APP DEVELOPMENT", percentage: 90 },
  { num: "03", name: "DEVOPS & CI/CD (DOCKER / K8S)", percentage: 92 },
  { num: "04", name: "CLOUD ARCHITECTURE (AWS / CLOUD)", percentage: 88 },
  { num: "05", name: "CYBERSECURITY & HARDENING", percentage: 86 },
  { num: "06", name: "BACK-END APIS & DATABASES", percentage: 90 }
];

export const worksData = [
  {
    id: 1,
    category: "Web Design · Full-Stack · 2024",
    title: "NEXUS CLOUD DASHBOARD",
    description: "Modern analytics and server management dashboard with intuitive responsive UI design and real-time telemetry.",
    footerName: "Nexus Web Portal",
    bgClass: "wb1",
    patternType: "circles",
    tags: ["React 19", "Next.js", "Node.js", "WebSockets"],
    accent: "cyan",
    highlight: "Real-time Telemetry"
  },
  {
    id: 2,
    category: "Mobile App · Cross-Platform · 2024",
    title: "SENTINEL MOBILE APP",
    description: "Feature-packed mobile application featuring biometric authentication, offline synchronization, and seamless UX.",
    footerName: "Sentinel Mobile App",
    bgClass: "wb2",
    patternType: "dots",
    tags: ["Flutter", "Dart", "Biometrics", "Firebase"],
    accent: "emerald",
    highlight: "Biometric Security"
  },
  {
    id: 3,
    category: "DevOps · Infrastructure & CI/CD · 2023",
    title: "AUTOMATED K8S PIPELINE",
    description: "Enterprise deployment workflow utilizing Docker containerization, Kubernetes orchestration, and zero-downtime rollouts.",
    footerName: "K8s DevOps Pipeline",
    bgClass: "wb3",
    patternType: "hatch",
    tags: ["Docker", "Kubernetes", "Helm", "CI/CD GitOps"],
    accent: "indigo",
    highlight: "Zero-Downtime Rollout"
  },
  {
    id: 4,
    category: "Cloud Security · PenTesting · 2023",
    title: "ZERO-TRUST SECURE GATEWAY",
    description: "Identity access management gateway with encrypted API proxying, policy enforcement, and automated threat detection.",
    footerName: "Zero-Trust Security Gateway",
    bgClass: "wb4",
    patternType: "polygons",
    tags: ["OAuth2 / OIDC", "Cloud Defense", "Linux Hardening", "PenTesting"],
    accent: "amber",
    highlight: "Active Threat Defense"
  }
];

export const processSteps = [
  {
    stepNum: "01",
    phase: "PHASE 01 // ARCHITECTURE",
    tabLabel: "01 · Plan & Design",
    tagline: "System Modeling & Wireframing",
    icon: "🔍",
    title: "PLAN & DESIGN",
    desc: "In-depth system design, threat modeling, and responsive UI wireframing tailored for scalable performance and security.",
    deliverables: ["System Architecture", "Threat Modeling", "Figma Wireframes"],
    metric: "Foundation Stage",
    accent: "cyan"
  },
  {
    stepNum: "02",
    phase: "PHASE 02 // DEVELOPMENT",
    tabLabel: "02 · Develop Apps",
    tagline: "High-Performance Full-Stack",
    icon: "⚡",
    title: "DEVELOP APPS",
    desc: "Writing clean, modular, and maintainable code across full-stack web platforms and cross-platform mobile apps.",
    deliverables: ["Full-Stack Engineering", "Cross-Platform Mobile", "REST & GraphQL APIs"],
    metric: "Core Build Stage",
    accent: "purple"
  },
  {
    stepNum: "03",
    phase: "PHASE 03 // DEVOPS",
    tabLabel: "03 · Automate & DevOps",
    tagline: "Continuous CI/CD Workflows",
    icon: "🔄",
    title: "AUTOMATE & DEVOPS",
    desc: "Containerizing with Docker, orchestrating with Kubernetes, and setting up automated CI/CD testing and build pipelines.",
    deliverables: ["Docker Containers", "Kubernetes Config", "Automated CI/CD"],
    metric: "Pipeline Stage",
    accent: "emerald"
  },
  {
    stepNum: "04",
    phase: "PHASE 04 // SECURITY",
    tabLabel: "04 · Secure & Deploy",
    tagline: "Cloud Hardening & Launch",
    icon: "🛡️",
    title: "SECURE & DEPLOY",
    desc: "Comprehensive vulnerability scanning, SSL/TLS configuration, cloud hardening, and continuous monitoring.",
    deliverables: ["Vulnerability Audit", "Cloud Hardening", "Live Telemetry"],
    metric: "Production Stage",
    accent: "amber"
  }
];

export const roadmapData = [
  {
    id: 1,
    period: "Schooling",
    type: "school",
    category: "School Education",
    title: "Primary & Secondary Education",
    subtitle: "G.C.E. Ordinary Level (O/L) & Advanced Level (A/L)",
    institution: "G/All Saints' College",
    description: "Completed schooling at G/All Saints' College, Galle. Developed strong foundational knowledge in mathematics, physical sciences, analytical logic, and computing.",
    skills: ["Mathematics", "Physics", "Computer Studies", "Analytical Logic"]
  },
  {
    id: 2,
    period: "Undergraduate",
    type: "university",
    category: "Higher Education",
    title: "BSc in Computer Science (Special in Cyber Security)",
    subtitle: "Undergraduate · Reading for Special Degree",
    institution: "University of Kelaniya",
    description: "Currently reading for a Bachelor of Science in Computer Science with a specialization in Cyber Security at the University of Kelaniya. Deepening expertise in network defense, cryptography, systems architecture, cloud infrastructure, and secure coding.",
    skills: ["Cyber Security", "Computer Science", "Network Security", "Cryptography", "Operating Systems", "Cloud Defense"]
  },
  {
    id: 3,
    period: "Present & Active",
    type: "career",
    category: "Practical Engineering",
    title: "Full-Stack, Mobile App & DevOps Projects",
    subtitle: "Web Design, App Dev, DevOps & Security",
    institution: "Hands-on Practical Builds",
    description: "Actively applying academic principles into real-world builds — creating modern responsive web applications, mobile platforms, automated Docker & Kubernetes CI/CD workflows, and exploring security testing.",
    skills: ["React / Next.js", "Mobile App Development", "Docker & Kubernetes", "Cloud Security", "CI/CD GitOps"]
  }
];

export const cvExperience = [
  {
    title: "BSc IN COMPUTER SCIENCE (CYBER SECURITY)",
    company: "University of Kelaniya · Undergraduate",
    year: "Present"
  },
  {
    title: "SECONDARY & HIGH SCHOOL EDUCATION",
    company: "G/All Saints' College · Physical Science",
    year: "Schooling"
  },
  {
    title: "FULL-STACK, APP & DEVOPS BUILDS",
    company: "Independent & Open Source Projects",
    year: "Active"
  }
];

export const cvSkills = [
  "Web Design",
  "React / Next.js",
  "App Development",
  "Docker & K8s",
  "DevOps & CI/CD",
  "AWS / Cloud",
  "Cybersecurity",
  "Node.js / Python",
  "Linux & Bash",
  "API Design"
];

export const careerClicksData = [
  {
    id: 1,
    title: "University of Kelaniya — FCT",
    category: "Campus & Academics",
    date: "2023 — Present",
    image: "/clicks/uok_campus.jpg",
    size: "large", // spans 2 cols, 2 rows
    caption: "Faculty of Computing and Technology, University of Kelaniya — Cyber Security Special."
  },
  {
    id: 2,
    title: "Campus Life & Academic Journey",
    category: "Campus & Academics",
    date: "2023 — Present",
    image: "/clicks/uok_campus_life.jpg",
    size: "tall", // spans 1 col, 2 rows
    caption: "Memories, faculty sessions, and student life across the University of Kelaniya campus."
  },
  {
    id: 3,
    title: "CODESPLASH Hackathon",
    category: "Hackathons",
    date: "2024",
    image: "/clicks/hackathon.jpg",
    size: "standard",
    caption: "Team building, rapid software prototyping, and intense collaborative coding sprint at CODESPLASH."
  },
  {
    id: 4,
    title: "Cyber Security & CTF Challenges",
    category: "Cyber Security",
    date: "2024",
    image: "/clicks/cybersecurity.jpg",
    size: "standard",
    caption: "Hands-on capture-the-flag defense challenges and server hardening experiments."
  },
  {
    id: 5,
    title: "Tech Meetups & Media Sessions",
    category: "Community",
    date: "2024",
    image: "/clicks/meetups.jpg",
    images: [
      "/clicks/meetups.jpg",
      "/clicks/uok_award.jpg",
      "/clicks/uok_delegation.jpg"
    ],
    size: "standard",
    caption: "Panel discussion, university media sessions, and collaborative tech forums with University of Kelaniya Media Unit."
  },
  {
    id: 6,
    title: "DevOps & Cloud Lab Deployments",
    category: "DevOps & Cloud",
    date: "2024",
    image: "/clicks/devops_cloud.jpg",
    size: "wide", // spans 2 cols, 1 row
    caption: "Architecting Kubernetes clusters, Docker containers, and CI/CD pipelines in the lab."
  }
];
