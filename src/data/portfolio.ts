export interface Project {
  id: string;
  title: string;
  url: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  screenshot: string;
  mobileScreenshot?: string;
  embeddable: boolean;
}

export const projects: Project[] = [
  {
    id: "smash-brothers",
    title: "Smash Brothers Florida",
    url: "https://smashbrothersflorida.vercel.app/",
    category: "Restaurant Website",
    status: "Redesign Concept",
    description: "Restaurant website redesign concept with premium presentation, online ordering opportunity and AI website assistance.",
    tags: ["Restaurant", "Redesign", "Concept"],
    screenshot: "/portfolio/smash-brothers/home-photo.jpg",
    embeddable: true,
  },
  {
    id: "restaurant-system",
    title: "Neoteric Restaurant System",
    url: "https://restaurant-system-by-neoteric.vercel.app/",
    category: "Restaurant Technology",
    status: "Internal Product",
    description: "Complete restaurant management platform with customer website, admin dashboard, POS, KDS and AI integration.",
    tags: ["POS", "Restaurant", "Software"],
    screenshot: "/portfolio/restaurant-system/screenshot.jpg",
    embeddable: true,
  },
  {
    id: "momma-seasoned",
    title: "Momma Seasoned",
    url: "https://mommaseasoned.vercel.app/",
    category: "Business Website",
    status: "Website Project",
    description: "Business website for a catering company with menu showcase and online presence.",
    tags: ["Catering", "Business", "Website"],
    screenshot: "/portfolio/momma-seasoned/screenshot.jpg",
    embeddable: true,
  },
  {
    id: "megagrace",
    title: "MegaGrace Assembly",
    url: "https://megagrace-assembly.vercel.app/",
    category: "Church Website",
    status: "Church Digital Project",
    description: "Church website and digital platform for community engagement and online presence.",
    tags: ["Church", "Website", "Community"],
    screenshot: "/portfolio/megagrace/screenshot.jpg",
    embeddable: true,
  },
  {
    id: "church-connect",
    title: "Church Connect",
    url: "https://churchconnect-neoteric.vercel.app/",
    category: "Mobile Application",
    status: "Application Project",
    description: "Church-focused mobile application with community, events and engagement features.",
    tags: ["Mobile App", "Church", "Technology"],
    screenshot: "/portfolio/church-connect/screenshot.jpg",
    embeddable: true,
  },
  {
    id: "checkscam",
    title: "CheckScam",
    url: "https://checkscam-three.vercel.app/",
    category: "Web Application",
    status: "Internal Product",
    description: "Online safety web application for scam detection and verification.",
    tags: ["Safety", "Web App", "Technology"],
    screenshot: "/portfolio/checkscam/screenshot.jpg",
    embeddable: true,
  },
];
