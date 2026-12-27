export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://instagram.com/neotericcreativehaus",
    icon: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="17.5" x2="17.51" y2="17.5"></line>
      </svg>
    `,
  },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://facebook.com/neotericcreativehaus",
    icon: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    `,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://linkedin.com/company/neoteric-creative-haus",
    icon: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    `,
  },
  {
    id: "x",
    label: "X",
    url: "https://x.com/neotericcreativehaus",
    icon: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    `,
  },
  {
    id: "pinterest",
    label: "Pinterest",
    url: "https://pinterest.com/neotericcreativehaus",
    icon: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22"></line>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12c0-1.1.5-2.15 1.36-2.83a1 1 0 0 1 1.42 0l2.72 2.72A4 4 0 0 0 7.24 21c-2.33 0-4.3-1.64-4.93-3.84a1 1 0 0 1 .16-1.05c.3-.59.78-1 .78-1a3 3 0 0 1 3.86 2.79c.58 0 .93-.33 1.02-.78a1 1 0 0 1 1.12-.12c.49-.13.88-.55.88-1.07 0-.24-.05-.47-.14-.69a2 2 0 0 0 2-2c-1.13 0-2.07.7-2.36 1.64a1 1 0 0 1 .34.25c.68-.39 1.17-1.03 1.17-1.88 0-1.11-.77-2-1.73-2a1 1 0 0 0-1 1c0 .93.64 1.69 1.44 1.96 1.78.58 3.39 1.63 4.33 2.94a1 1 0 0 1 .05 1.64c-.62 1.4-1.71 2.27-3.06 2.27a4 4 0 0 1-4-4c0-.88.29-1.71.8-2.36a5 5 0 0 1 1.42-.6c-.13-.33-.21-.67-.21-1.04 0-.66.36-1.24.93-1.61a1.5 1.5 0 0 1 2-.28c.36.27.58.75.58 1.32 0 .69-.42 1.29-.97 1.58a3 3 0 0 0-.15-.05z"></path>
      </svg>
    `,
  },
];
