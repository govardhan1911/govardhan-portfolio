export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  resumePath: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: "cyan" | "emerald" | "amber";
  image: string;
  imageAlt: string;
  frameType: "browser" | "mobile";
  technologies: string[];
  description: string;
  features: string[];
  roleNote: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  type: "Internship" | "Academic Experience";
  duration: string;
  responsibilities: string[];
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  tag: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: string;
  items: SkillItem[];
}

/**
 * All personal details below are sourced directly from Govardhan Ashok Jadhav's
 * uploaded resume. Configure external URLs via environment variables in `.env.local`
 * or replace the fallback empty strings below when ready.
 */
export const siteConfig = {
  brand: "GOVARDHAN.DEV",
  firstName: "Govardhan",
  lastName: "Jadhav",
  fullName: "Govardhan Ashok Jadhav",
  roleTitle: "Full-Stack Java Developer",
  profileImage: "/images/govardhan-profile.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  badge: "Available for Opportunities",
  heroRoles: [
    "Full Stack Java Developer",
    "Software Engineer",
    "Backend Developer",
    "React.js Developer",
  ],
  heroDescription:
    "I'm a Computer Engineering graduate passionate about building scalable backend systems, responsive web applications, and impactful digital experiences. I enjoy transforming ideas into practical software solutions using modern technologies.",
  aboutParagraphs: [
    "I'm Govardhan Ashok Jadhav, a Computer Engineering graduate with hands-on experience in Java, Spring Boot, React.js, MySQL, and REST API development.",
    "I have experience developing full-stack web applications, building backend services, managing databases, and integrating frontend applications with REST APIs.",
    "I enjoy learning new technologies, solving real-world problems, and developing software that provides meaningful solutions.",
  ],
  contactHeading: "Have a Project in Mind? Let's Build Something Amazing.",
  contactDescription:
    "I'm always excited to connect with developers, recruiters, companies, and people who have innovative ideas. Let's discuss opportunities and build something meaningful together.",
  social: {
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/govardhan1911",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/govardhan-jadhav-29862027a/",
    email: "govardhanjadhav1911@gmail.com",
    phone: "+91-7218477539",
    whatsappUrl: "https://wa.me/917218477539",
    resumePath: "/resume/Govardhan_Jadhav_Resume.pdf",
  } satisfies SocialLinks,
};

export const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const aboutInfoCards = [
  { label: "Education", value: "B.E. Computer Engineering", iconKey: "graduation" },
  {
    label: "College",
    value: "Late G. N. Sapkal College of Engineering, Nashik",
    iconKey: "building",
  },
  { label: "CGPA", value: "7.46", iconKey: "award" },
  { label: "Internship", value: "Web Development Intern", iconKey: "briefcase" },
  {
    label: "Internship Duration",
    value: "December 2024 – February 2025",
    iconKey: "calendar",
  },
] as const;

/**
 * Factual summary highlights strictly derived from the resume — no invented metrics.
 */
export const resumeHighlights = [
  { value: "7.46", label: "B.E. CGPA", sublabel: "Computer Engineering" },
  { value: "3", label: "Featured Projects", sublabel: "Web & Android Builds" },
  { value: "6", label: "Skill Domains", sublabel: "Full-Stack & Core CS" },
  { value: "2026", label: "Graduation Year", sublabel: "Nov 2022 – May 2026" },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Foundational languages used across backend, frontend, and database logic.",
    accent: "from-blue-500/20 to-cyan-500/20",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python", note: "Basics" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "RESTful services, ORM persistence, and server-side application architecture.",
    accent: "from-cyan-500/20 to-sky-500/20",
    items: [
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "Hibernate", iconKey: "hibernate" },
      { name: "JDBC", iconKey: "jdbc" },
      { name: "REST APIs", iconKey: "restapi" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive interfaces and dynamic single-page experiences.",
    accent: "from-indigo-500/20 to-cyan-500/20",
    items: [
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "React.js", iconKey: "react" },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational schema design, constraints, and reliable transactional querying.",
    accent: "from-sky-500/20 to-blue-600/20",
    items: [{ name: "MySQL", iconKey: "mysql" }],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Daily engineering workflow for version control, API testing, and mobile dev.",
    accent: "from-cyan-500/20 to-teal-500/20",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Android Studio", iconKey: "androidstudio" },
    ],
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    description: "Strong theoretical foundation supporting clean, scalable software engineering.",
    accent: "from-blue-600/20 to-indigo-500/20",
    items: [
      { name: "Object-Oriented Programming", iconKey: "oop" },
      { name: "Data Structures", iconKey: "dsa" },
      { name: "DBMS", iconKey: "dbms" },
      { name: "Operating Systems", iconKey: "os" },
      { name: "Computer Networks", iconKey: "networks" },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "internship",
    title: "Web Development Intern",
    organization: "Next Level Computech Solution",
    location: "Nashik",
    type: "Internship",
    duration: "December 2024 – February 2025",
    responsibilities: [
      "Developed responsive web interfaces using HTML5, CSS3, and JavaScript for desktop and mobile devices.",
      "Integrated frontend applications with REST APIs to retrieve and display dynamic application data.",
      "Used Git for version control and collaborated with developers during application development.",
    ],
    highlights: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Git"],
  },
  {
    id: "academic-backend",
    title: "Academic Experience – Backend Developer",
    organization: "Final Year Project",
    location: "Late G. N. Sapkal College of Engineering, Nashik",
    type: "Academic Experience",
    duration: "August 2025 – May 2026",
    responsibilities: [
      "Developed backend functionality for an Android application using Java and MySQL.",
      "Managed user accounts, screen-time records, and reward points.",
      "Integrated Android UsageStatsManager API.",
      "Collaborated with the frontend team to integrate backend services with Android XML interfaces.",
    ],
    highlights: ["Java", "MySQL", "UsageStatsManager API", "Android XML"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "reserve-aero",
    title: "ReserveAero – Airline Reservation System",
    subtitle: "Full-Stack Flight Booking Platform",
    status: "Full-Stack Web App",
    statusTone: "cyan",
    image: "/images/reserve-aero.png",
    imageAlt:
      "ReserveAero airline reservation web application showing flight search from Mumbai to Delhi, date picker, and search, seat selection, and boarding pass features.",
    frameType: "browser",
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "REST API",
      "JWT",
    ],
    description:
      "Developed a full-stack airline reservation system that simplifies flight booking with user authentication, flight search, seat selection, ticket booking, and cancellation.",
    features: [
      "User registration and login.",
      "Flight search.",
      "Seat selection.",
      "Ticket booking and cancellation.",
      "JWT-based authentication.",
      "Admin flight management.",
      "REST API integration.",
      "Database constraints and row-level locking to prevent duplicate seat bookings.",
    ],
    roleNote:
      "Built end-to-end across Spring Boot backend services, MySQL concurrency-safe booking constraints, and React.js frontend integration.",
    liveUrl: process.env.NEXT_PUBLIC_RESERVEAERO_LIVE_URL || "",
    githubUrl: process.env.NEXT_PUBLIC_RESERVEAERO_GITHUB_URL || "",
    featured: true,
  },
  {
    id: "social-media-regulation",
    title: "Incentive-Based Social Media Addiction Regulation System",
    subtitle: "Android Digital Wellbeing & Rewards App",
    status: "Final Year Project",
    statusTone: "emerald",
    image: "/images/social-media-regulation.jpg",
    imageAlt:
      "Android dashboard screenshot of the Incentive-Based Social Media Addiction Regulation System displaying 3h 44m daily goal progress and quick actions including AI Insights, Reports, App Comparison, Mood Tracker, Rewards, and SHOPHUB.",
    frameType: "mobile",
    technologies: [
      "Java",
      "Android",
      "XML",
      "MySQL",
      "UsageStatsManager API",
    ],
    description:
      "Developed an Android application to monitor application usage and encourage healthier digital habits through an incentive-based reward mechanism.",
    features: [
      "Application usage tracking.",
      "Screen-time monitoring.",
      "UsageStatsManager API integration.",
      "Gamified reward mechanism.",
      "Redeemable shopping discount credits.",
      "Database integration and reward management.",
    ],
    roleNote:
      "Served as Backend Developer handling user accounts, screen-time records, UsageStatsManager API processing, MySQL persistence, and reward management.",
    liveUrl: process.env.NEXT_PUBLIC_SOCIAL_MEDIA_APP_LIVE_URL || "",
    githubUrl: process.env.NEXT_PUBLIC_SOCIAL_MEDIA_APP_GITHUB_URL || "",
    featured: true,
  },
  {
    id: "sanskriti-bharat",
    title: "Sanskriti Bharat – India's Cultural Portal",
    subtitle: "Interactive Cultural Information Portal",
    status: "Currently Developing",
    statusTone: "amber",
    image: "/images/sanskriti-bharat.png",
    imageAlt:
      "Sanskriti Bharat homepage featuring Hawa Mahal hero banner with navigation for Festivals, Heritage, Food, Tourism, Search, and India Map.",
    frameType: "browser",
    technologies: [
      "28 States & 8 UTs",
      "Cultural Portal",
      "Heritage & Festivals",
      "Tourism & Cuisine",
    ],
    description:
      "Developing a cultural information portal covering all 28 Indian states and 8 Union Territories.",
    features: [
      "Indian traditions and cultures.",
      "Festivals and celebrations.",
      "Regional languages.",
      "Indian cuisines.",
      "Historical information.",
      "Tourist attractions.",
    ],
    roleNote:
      "Active personal build designing structured views to explore India's diverse heritage, festivals, languages, cuisines, history, and landmarks.",
    liveUrl: process.env.NEXT_PUBLIC_SANSKRITI_BHARAT_LIVE_URL || "",
    githubUrl: process.env.NEXT_PUBLIC_SANSKRITI_BHARAT_GITHUB_URL || "",
    featured: true,
  },
];

export const educationList: EducationItem[] = [
  {
    id: "be",
    degree: "Bachelor of Engineering – Computer Engineering",
    institution: "Late G. N. Sapkal College of Engineering, Nashik",
    duration: "November 2022 – May 2026",
    scoreLabel: "CGPA",
    scoreValue: "7.46",
    tag: "Undergraduate",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "MSG College, Malegaon",
    duration: "March 2022",
    scoreLabel: "Percentage",
    scoreValue: "80.50%",
    tag: "Higher Secondary",
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Shri R. V. Shah Vidyalaya, Malegaon",
    duration: "May 2020",
    scoreLabel: "Percentage",
    scoreValue: "90.20%",
    tag: "Secondary School",
  },
];
