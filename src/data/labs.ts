export interface LabsEntry {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  date: string;
  type: string;
  typeLabel: string;
  status?: string;
  statusLabel?: string;
  image?: string;
  externalUrl?: string;
}

export const labsEntries: LabsEntry[] = [
  {
    id: "checkscam",
    title: "CheckScam",
    description: "Online scam-awareness and detection platform that helps users identify and verify potential scams.",
    category: "security",
    categoryLabel: "Security & Digital Safety",
    date: "2026",
    type: "product",
    typeLabel: "Product",
    status: "available",
    statusLabel: "Available",
    image: "/portfolio/checkscam/screenshot.jpg",
    externalUrl: "https://checkscam-three.vercel.app/",
  },
];

export const labsCategories = [
  { id: "products", label: "Products & Applications" },
  { id: "security", label: "Security & Digital Safety" },
  { id: "updates", label: "Product Updates" },
  { id: "research", label: "Research & Experiments" },
];
