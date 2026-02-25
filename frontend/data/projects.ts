export type Project = {
    slug: string;
    title: string;
    description: string;
};

export const projects: Project[] = [
  {
    slug: "gtcraft",
    title: "GTCraft Game Engine",
    description: "A homemade game engine created to explore graphics, input handling, and physics."
  },
  {
    slug: "portfolio-site",
    title: "Portfolio Website",
    description: "A Next.js + Tailwind portfolio built from scratch as a learning project."
  },
  {
    slug: "automation-framework",
    title: "UI Automation Testing Framework",
    description: "A Selenium / Playwright-based automation framework built to test web apps."
  }
];