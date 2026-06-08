import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
    // featuredDescription: string;
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Fayas - Home",
      description: "Fayas's portfolio website.",
    },
  },
  skills: {
    title: "Skills",
    description: "Key skills that define my professional identity.",
    metadata: {
      title: "Fayas - Skills",
      description: "Fayas's key skills that define his professional identity.",
    },
  },
  projects: {
    title: "Projects",
    description: "Showcasing impactful projects and technical achievements.",
    metadata: {
      title: "Fayas - Projects",
      description: "Fayas's projects in building web applications.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's connect and explore collaborations.",
    metadata: {
      title: "Fayas - Contact",
      description: "Contact Fayas.",
    },
  },
  resume: {
    title: "Resume",
    description: "Fayas's resume.",
    metadata: {
      title: "Fayas - Resume",
      description: "Fayas's resume.",
    },
  },
  education: {
    title: "Education",
    description: "Academic background, certifications, and learning journey.",
    metadata: {
      title: "Fayas - Education",
      description: "Fayas's academic background and education timeline.",
    },
  },
};
