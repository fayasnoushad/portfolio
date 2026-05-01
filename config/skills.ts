import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Next.js",
    description:
      "Effortlessly build dynamic apps with routing, layouts, loading UI, and API routes.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "React",
    description:
      "Craft interactive user interfaces using components, state, props, and virtual DOM.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "express.js",
    description:
      "Build web applications and APIs quickly using a fast, unopinionated Node.js framework.",
    rating: 5,
    icon: Icons.express,
  },
  {
    name: "FastAPI",
    description:
      "Create high-performance Python APIs quickly with type hints, async support, and auto docs.",
    rating: 5,
    icon: Icons.fastapi,
  },
  {
    name: "Flask",
    description:
      "Develop lightweight and flexible Python web services with a minimal and extensible framework.",
    rating: 4,
    icon: Icons.flask,
  },
  {
    name: "MongoDB",
    description:
      "Store and retrieve data seamlessly with a flexible and scalable NoSQL database.",
    rating: 5,
    icon: Icons.mongodb,
  },
  {
    name: "Python",
    description:
      "Build scripts, automation, APIs, and scalable applications with a clean and readable language.",
    rating: 5,
    icon: Icons.python,
  },
  {
    name: "Node.js",
    description:
      "Run JavaScript on the server side, enabling dynamic and responsive applications.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "TypeScript",
    description:
      "Enhance JavaScript with static types, making code more understandable and reliable.",
    rating: 5,
    icon: Icons.typescript,
  },
  {
    name: "JavaScript",
    description:
      "Create interactive and dynamic web experiences with the versatile scripting language.",
    rating: 5,
    icon: Icons.javascript,
  },
  {
    name: "REST APIs",
    description:
      "Design and integrate resource-based APIs for reliable communication between services.",
    rating: 5,
    icon: Icons.restapi,
  },
  {
    name: "JWT Authentication",
    description:
      "Secure endpoints using stateless token-based authentication and authorization flows.",
    rating: 5,
    icon: Icons.jwt,
  },
  {
    name: "Git",
    description:
      "Track source code changes efficiently and collaborate safely with distributed version control.",
    rating: 5,
    icon: Icons.git,
  },
  {
    name: "GitHub",
    description:
      "Host repositories, manage collaboration, and automate workflows for modern software delivery.",
    rating: 5,
    icon: Icons.githubMark,
  },
  {
    name: "Web Scraping",
    description:
      "Extract structured data from websites for analysis, automation, and data-driven workflows.",
    rating: 4,
    icon: Icons.webscraping,
  },
  {
    name: "Selenium",
    description:
      "Automate browser actions for robust end-to-end testing and web interaction workflows.",
    rating: 4,
    icon: Icons.selenium,
  },
  {
    name: "HTML 5",
    description:
      "Structure web content beautifully with the latest version of HyperText Markup Language.",
    rating: 4,
    icon: Icons.html5,
  },
  {
    name: "CSS 3",
    description:
      "Style web pages creatively with the latest iteration of Cascading Style Sheets.",
    rating: 4,
    icon: Icons.css3,
  },
  {
    name: "Redux",
    description:
      "Manage app state effectively using a predictable and centralized state container.",
    rating: 3,
    icon: Icons.redux,
  },
  {
    name: "Tailwind CSS",
    description:
      "Design beautiful, modern websites faster with a utility-first CSS framework.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "Bootstrap",
    description:
      "Quickly create responsive and appealing web designs using a popular CSS framework.",
    rating: 3,
    icon: Icons.bootstrap,
  },
  {
    name: "PostgreSQL",
    description:
      "Manage relational data with advanced querying, indexing, and strong data integrity features.",
    rating: 4,
    icon: Icons.postgresql,
  },
  {
    name: "MariaDB",
    description:
      "Handle transactional workloads with an open-source relational database built for performance.",
    rating: 4,
    icon: Icons.mariadb,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
