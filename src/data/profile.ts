export const profile = {
  name: "Mohan Karki",
  shortName: "Mohan",
  role: "Full-Stack Web Developer",
  headline: "ICT undergraduate building full-stack web apps with React and TypeScript.",
  intro:
    "I'm an ICT student at Rangsit University in Bangkok. I enjoy turning ideas into clean, scalable web applications, and I'm looking for an internship where I can grow my skills in a team.",
  about: [
    "I'm a motivated ICT undergraduate with hands-on experience in full-stack web development using React, JavaScript and TypeScript. Most of my learning happens by building: I pick an idea, plan the pages and data, and work through it until it runs end to end.",
    "My two featured projects show that path. Furniture Shop is where I practised component structure, nested routing and theming with shadcn/ui. House For All is a much larger app with role-based dashboards, validated forms, a service layer with permission rules, and an automated test suite.",
    "I'm now looking for an internship where I can work with an experienced team, learn how real products are built and shipped, and contribute to them.",
  ],
  location: "Bangkok, Thailand",
  email: "mo10han25karki@gmail.com",
  github: "https://github.com/mo10han25karki-oss",
  githubHandle: "mo10han25karki-oss",
  availability: "Open to internship opportunities",
  objective:
    "Seeking a web development internship where I can contribute to a real product team and grow as a full-stack developer.",
  cvUrl: `${import.meta.env.BASE_URL}Mohan-Karki-CV.pdf`,
  cvFileName: "Mohan-Karki-CV.pdf",
  facts: [
    { label: "Studying", value: "B.Sc. in ICT, Rangsit University" },
    { label: "GPA", value: "3.45" },
    { label: "Graduating", value: "2027 (expected)" },
    { label: "Based in", value: "Bangkok, Thailand" },
  ],
  languages: [
    { name: "Burmese", level: "Native" },
    { name: "English", level: "Upper-intermediate" },
    { name: "Hindi", level: "Upper-intermediate" },
    { name: "Thai", level: "Basic" },
  ],
} as const

export const siteUrl = "https://mo10han25karki-oss.github.io/portfolio/"
