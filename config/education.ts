export interface EducationInterface {
  id: string;
  course: string;
  school: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  skills: string[];
  schoolUrl?: string;
  logo?: string;
}

export const educations: EducationInterface[] = [
  {
    id: "bca",
    course: "Bachelor of Computer Applications",
    school: "University of Calicut",
    startDate: new Date("2023-08-01"),
    endDate: new Date("2026-04-01"),
    description: [
      "The Bachelor of Computer Applications (BCA) is a 3-year undergraduate degree focusing on computer applications, programming, and software development",
    ],
    skills: [
      "Fundementals of Programming",
      "Operating Systems",
      "Computer Architecture",
      "Computer Networks",
      "Web Development",
      "Python",
      "Java",
      "System Software",
    ],
    schoolUrl: "https://uoc.ac.in",
    logo: "/education/uoc.png",
  },
];
