import { ProfileData } from './types';

export const INITIAL_PROFILE: ProfileData = {
  name: "Basker K",
  title: "MERN Stack Developer & Frontend Engineer",
  tagline: "Crafting exceptional digital experiences with React & AI",
  location: "Chennai, India",
  about: "I am a passionate software engineer with over 8 years of experience in building scalable web applications. My expertise lies in the React ecosystem, TypeScript, and modern UI/UX design. I love solving complex problems and turning ideas into reality through clean, maintainable code. Recently, I've been exploring the intersection of frontend development and Generative AI to create smarter user interfaces.",
  socials: {
    linkedin: "https://www.linkedin.com/in/baskerk",
    github: "https://github.com/Basker-Coder",
    email: "baskerkmmpb@gmail.com"
  },
  skills: [
    "React", "Node.js", "Figma", "Gemini API",
    "MongoDB", "MySQL", "GitHub Desktop", "WAMP", "Postman", 
    "Express.js", "Bootstrap", "HTML", "CSS", "JavaScript"
  ],
  experience: [
    {
      id: "1",
      role: "Senior Frontend Engineer",
      company: "Tech Innovators Inc.",
      period: "2021 - Present",
      description: "Leading the frontend team in rebuilding the core SaaS platform. Improved performance by 40% and established a comprehensive design system.",
      skills: ["React", "Redux", "Webpack"]
    },
    {
      id: "2",
      role: "Software Developer",
      company: "Creative Solutions Ltd.",
      period: "2018 - 2021",
      description: "Developed and maintained multiple client-facing e-commerce applications. Collaborated closely with designers to ensure pixel-perfect implementation.",
      skills: ["Vue.js", "Laravel", "PostgreSQL"]
    },
    {
      id: "3",
      role: "Junior Web Developer",
      company: "StartUp Hub",
      period: "2016 - 2018",
      description: "Assisted in the development of the company's marketing website and internal dashboards.",
      skills: ["HTML/CSS", "JavaScript", "jQuery"]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "AI Resume Parser",
      description: "A tool that uses Large Language Models to extract structured data from unstructured resume text.",
      techStack: ["React", "Gemini API", "Node.js"],
      link: "#",
      github: "#"
    },
    {
      id: "p2",
      title: "E-commerce Dashboard",
      description: "A comprehensive analytics dashboard for online retailers with real-time data visualization.",
      techStack: ["Next.js", "D3.js", "Supabase"],
      link: "#",
      github: "#"
    },
    {
      id: "p3",
      title: "Social Connect",
      description: "A mobile-first social networking web app focusing on privacy and local communities.",
      techStack: ["React Native", "Firebase", "Redux"],
      link: "#",
      github: "#"
    }
  ]
};