import type { TechStack } from "@/features/portfolio/types/tech-stack"

export const TECH_STACK: TechStack[] = [
  {
    key: "ai",
    title: "Artificial intelligence",
    href: "https://ai.google/",
    icon: <span className="font-mono">AI</span>,
    categories: ["Learning interests"],
  },
  {
    key: "machine-learning",
    title: "Machine learning",
    href: "https://developers.google.com/machine-learning",
    icon: <span className="font-mono">ML</span>,
    categories: ["Learning interests"],
  },
  {
    key: "digital-design",
    title: "Digital design",
    href: "https://www.figma.com/resource-library/",
    icon: <span className="font-mono">UI</span>,
    categories: ["Learning interests"],
  },
]
