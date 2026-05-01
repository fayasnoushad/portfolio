import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fayas N | Full Stack Developer",
    short_name: "Fayas",
    description:
      "Fayas - Full-stack developer specializing in React.js, Next.js, FastAPI, and Express.js, experienced in building scalable web applications and RESTful APIs",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "64x64",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: [
      "portfolio",
      "software engineering",
      "developer",
      "web development",
      "full stack developer",
      "backend developer",
    ],
    lang: "en",
    dir: "ltr",
    scope: "/",
  };
}
