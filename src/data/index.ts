export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubLink: string;
  liveLink?: string;
  featured: boolean;
  category: string;
  challenges: string[];
  image: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frameworks' | 'Tools' | 'Databases';
  level: number;
  icon: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  description: string;
  achievements: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  promotedRole?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  type: 'internship' | 'freelance';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  content: string;
  readTime: string;
}

export const personalInfo = {
  name: "Shivansh Kumar",
  title: "Full-Stack Developer",
  tagline: "Building digital experiences with clean code & creative thinking",
  bio: "I'm a 2nd year Information Technology student at Heritage Institute of Technology, Kolkata. I love building things with React and JavaScript, and I'm always looking for new challenges. Whether it's a fun project with friends or a serious web app, I enjoy the process of turning ideas into reality.",
  email: "shivansh.websolutions@gmail.com",
  github: "https://github.com/Shivansh-HITK",
  linkedin: "https://www.linkedin.com/in/shivansh-kumar-445505298",
  twitter: "https://twitter.com/shivanshkumar",
  location: "Kolkata, India",
  resumeLink: "/resume.pdf",
  avatar: "SK",
};

export const experiences: ExperienceItem[] = [
  {
    id: "logicknots",
    period: "Recent",
    company: "Logicknots",
    role: "Full Stack Development Intern",
    description: "During my time at Logicknots, I focused on building and shipping responsive web modules. I collaborated with senior developers to implement frontend features and worked on improving the overall user experience of our internal tools.",
    highlights: [
      "Assisted in developing frontend components using React and Tailwind CSS",
      "Gained hands-on experience with production-level codebases and Git workflows",
      "Collaborated with the team to debug and optimize web application performance",
      "Participated in daily stand-ups and code reviews to ensure quality code",
    ],
    technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Tailwind CSS", "Git"],
    type: "internship",
  },
  {
    id: "freelance",
    period: "First Internship",
    company: "Freelance",
    role: "Freelance Web Developer",
    description: "Worked as a freelance developer, delivering client projects ranging from landing pages to full web applications. Gained hands-on experience working directly with clients, managing timelines, and shipping quality code independently.",
    highlights: [
      "Delivered multiple client projects end-to-end",
      "Managed client communications and project requirements",
      "Built responsive, performant websites from scratch",
      "Handled complete project lifecycle — from design to deployment",
      "Developed strong self-management and time estimation skills",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Firebase"],
    type: "freelance",
  },
];

export const projects: Project[] = [
  {
    id: "bachelors69-hub",
    title: "Bachelors69 Hub",
    description: "A fun 'flat portfolio' project where every room describes a different member of the group, built for fun with friends.",
    longDescription: "Bachelors69 Hub is a creative and interactive 'flat portfolio' where each room represents a different member of the team. It features fun descriptions, room-based navigation, and a unique way to showcase personalities. Truly a project built for the joy of coding and friendship.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
    githubLink: "https://github.com/Shivansh-HITK/bachelors69-hub.git",
    liveLink: "https://bachelors69-hub.vercel.app/",
    featured: true,
    category: "Full-Stack",
    challenges: [
      "Designing a room-based interactive layout",
      "Managing state for different member profiles",
      "Ensuring smooth transitions between 'rooms'"
    ],
    image: "🏠"
  }
];

export const skills: Skill[] = [
  { name: "JavaScript", category: "Languages", level: 92, icon: "JS" },
  { name: "TypeScript", category: "Languages", level: 88, icon: "TS" },
  { name: "Python", category: "Languages", level: 90, icon: "PY" },
  { name: "C++", category: "Languages", level: 82, icon: "C+" },
  { name: "Java", category: "Languages", level: 78, icon: "JV" },
  { name: "SQL", category: "Languages", level: 85, icon: "SQ" },
  { name: "React", category: "Frameworks", level: 93, icon: "RE" },
  { name: "Next.js", category: "Frameworks", level: 85, icon: "NX" },
  { name: "Node.js", category: "Frameworks", level: 88, icon: "NO" },
  { name: "Express", category: "Frameworks", level: 86, icon: "EX" },
  { name: "FastAPI", category: "Frameworks", level: 80, icon: "FA" },
  { name: "Tailwind CSS", category: "Frameworks", level: 91, icon: "TW" },
  { name: "Git", category: "Tools", level: 90, icon: "GI" },
  { name: "Docker", category: "Tools", level: 82, icon: "DK" },
  { name: "Linux", category: "Tools", level: 85, icon: "LX" },
  { name: "VS Code", category: "Tools", level: 95, icon: "VS" },
  { name: "Figma", category: "Tools", level: 72, icon: "FG" },
  { name: "AWS", category: "Tools", level: 70, icon: "AW" },
  { name: "MongoDB", category: "Databases", level: 86, icon: "MG" },
  { name: "PostgreSQL", category: "Databases", level: 83, icon: "PG" },
  { name: "Redis", category: "Databases", level: 75, icon: "RD" },
  { name: "Firebase", category: "Databases", level: 78, icon: "FB" },
];

export const timeline: TimelineItem[] = [
  {
    year: "2023 — Present",
    title: "B.Tech in Information Technology — 2nd Year",
    institution: "Heritage Institute of Technology, Kolkata",
    description: "Currently pursuing a degree in Information Technology with a strong focus on software development, data structures, and web technologies. Actively participating in college tech communities and building personal projects.",
    achievements: [
      "Completed 2 Internships (Freelance + Logicknots)",
      "Lead Developer — College Tech Fest",
      "Core Member — Google Developer Student Club (GDSC)",
      "Active participant in Hackathons & Coding Competitions",
      "Building real-world projects alongside coursework"
    ]
  },
  {
    year: "2021 — 2023",
    title: "Higher Secondary (Class XII — Army Public School)",
    institution: "Kolkata",
    description: "Completed my 12th grade with a focus on PCM and Computer Science.",
    achievements: [
      "Percentage: 92%",
      "Active participant in school tech events",
      "Strong foundation in Mathematics and Physics"
    ]
  },
  {
    year: "2019 — 2021",
    title: "Secondary Education (Class X — Army Public School)",
    institution: "Kolkata",
    description: "Completed my 10th grade from APS with a strong academic record.",
    achievements: [
      "Percentage: 94%",
      "School sports team participant",
      "Interest in basic coding and logic"
    ]
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "ai-in-daily-life",
    title: "How AI is changing our Daily News",
    excerpt: "Exploring the impact of AI on how we consume news and stay informed in the digital age.",
    date: "2025-01-10",
    tags: ["AI", "News", "Future"],
    readTime: "5 min read",
    content: `Artificial Intelligence is no longer just a futuristic concept; it's actively shaping how news is curated and delivered. From personalized recommendations to automated fact-checking, AI is making information more accessible than ever before.\n\n## The Shift in Consumption\nAlgorithms now determine what we see first, for better or worse. Understanding these systems is key to being a well-informed citizen.\n\n## Benefits and Risks\nWhile speed is a major benefit, the risk of echo chambers is real. We must balance AI convenience with critical thinking.`
  },
  {
    id: "college-life-and-tech",
    title: "Balancing College Life with Tech Passion",
    excerpt: "My journey of managing academics while building fun side projects and exploring new technologies.",
    date: "2024-12-20",
    tags: ["College", "Tech", "Productivity"],
    readTime: "6 min read",
    content: `Being a student at Heritage Institute of Technology has been an amazing experience. Balancing lab reports with building projects like 'Bachelors69 Hub' taught me more about time management than any textbook could.\n\n## Finding Your Passion\nDon't just stick to the curriculum. Explore what interests you outside the classroom.\n\n## Building with Friends\nSome of the best learning happens when you're building fun stuff with your buddies late at night.`
  }
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const categories = ["All", "Full-Stack", "AI/ML", "DevOps", "IoT"];
export const skillCategories = ["Languages", "Frameworks", "Tools", "Databases"] as const;
