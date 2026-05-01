import { ValidSkills } from "./constants";

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  companyName: string;
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
}

export const Projects: ProjectInterface[] = [
  {
    id: "fest-management-system",
    companyName: "QR-Based Fest Management System (260+ Users)",
    shortDescription:
      "A comprehensive web application for managing fest registrations, ticketing, and participant verification, built with Next.js, Tailwind CSS, and MongoDB. ",
    websiteLink: "https://texus.skc.edu.in/",
    githubLink: "https://github.com/fayasnoushad/fest-management-website",
    techStack: [
      "Next.js",
      "React",
      "Typescript",
      "Tailwind CSS",
      "Node.js",
      "Vercel",
    ],
    companyLogoImg: "/projects/fest-management-system.png",
    descriptionDetails: {
      paragraphs: [
        "A comprehensive web application for managing fest registrations, ticketing, and participant verification, built with Next.js, Tailwind CSS, and MongoDB.",
      ],
      bullets: [
        "Developed a full-stack event management platform using Next.js",
        "Built user registration, dashboard, and real-time QR-based check-in system",
        "Implemented JWT-based authentication and backend workflows",
        "Successfully handled 260+ users during a live production event",
        "Deployed on Vercel with a custom domain ensuring reliability",
      ],
    },
  },
  {
    id: "career-assistant",
    companyName: "Career Assistant Platform",
    shortDescription:
      "Career Assistant is a web application designed to find courses, roadmaps, and jobs for career development.",
    websiteLink:
      "https://www.linkedin.com/posts/fayasnoushad_opensource-fullstackdevelopment-fastapi-activity-7432709257550131200-laMr",
    githubLink: "https://github.com/fayasnoushad/career-assistant",
    techStack: [
      "Next.js",
      "React",
      "Typescript",
      "Tailwind CSS",
      "Node.js",
      "Vercel",
    ],
    companyLogoImg: "/projects/career-assistant.png",
    descriptionDetails: {
      paragraphs: [
        "Career Assistant is a web application designed to find courses, roadmaps, and jobs for career development.",
        "It leverages AI models like Gemini to provide personalized recommendations based on user inputs. The application also includes web scraping capabilities to fetch the latest job listings from various sources.",
      ],
      bullets: [
        "Built a full-stack platform using Next.js and FastAPI",
        "Designed and implemented RESTful APIs for job aggregation and user features",
        "Integrated AI-powered recommendations using Gemini API",
        "Developed backend scraping pipelines using FastAPI and Selenium for real-time job data",
      ],
    },
  },
  {
    id: "writing-assistant",
    companyName: "Writing Assistant (AI-Powered Writing Assistant)",
    shortDescription:
      "An AI-powered writing assistant that provides grammar correction and writing suggestions, built with React, Node, Express, and MongoDB.",
    githubLink: "https://github.com/fayasnoushad/writing-assistant",
    techStack: ["React", "Node.js", "express.js", "MongoDB", "FastAPI"],
    companyLogoImg: "/projects/writing-assistant.png",
    descriptionDetails: {
      paragraphs: [
        "An AI-powered writing assistant that provides grammar correction and writing suggestions, combining a React frontend with Node/Express backend and MongoDB.",
        "The system uses a FastAPI microservice for AI processing and integrates Gemini Pro for advanced language suggestions.",
      ],
      bullets: [
        "Developed a full-stack application using React.js, Node.js, Express.js, and MongoDB",
        "Built RESTful APIs and implemented secure authentication using JWT",
        "Integrated AI-powered grammar correction and writing suggestions using Gemini Pro",
        "Designed scalable architecture using FastAPI as a microservice for AI processing",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
