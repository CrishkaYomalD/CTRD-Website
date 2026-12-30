import {
  Network,
  Leaf,
  Users,
  Workflow,
  HandCoins,
  GraduationCap,
  Mic,
  type LucideIcon,
} from "lucide-react";

export type NavChild = { id: string; label: string };
export type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  children?: NavChild[];
};

export const navItems: NavItem[] = [
  { id: "nitmp", label: "NITMP", icon: Network },
  {
    id: "haritha",
    label: "Haritha Sariya",
    icon: Leaf,
    children: [
      { id: "haritha-1", label: "Concept 1" },
      { id: "haritha-2", label: "Concept 2" },
    ],
  },
  { id: "transport-together", label: "Transport Together", icon: Users },
  {
    id: "r2i",
    label: "Research to Implementation Facilitation",
    icon: Workflow,
    children: [
      { id: "r2i-research", label: "Research" },
      { id: "r2i-innovation", label: "Innovation" },
    ],
  },
  {
    id: "grants",
    label: "Research Collaboration & Grants",
    icon: HandCoins,
    children: [
      { id: "grants-collaboration", label: "Collaboration" },
      { id: "grants-internal", label: "Internal" },
      { id: "grants-external", label: "External" },
    ],
  },
  {
    id: "knowledge",
    label: "Transport Knowledge Dissemination",
    icon: GraduationCap,
    children: [
      { id: "knowledge-workshops", label: "Workshops" },
      { id: "knowledge-thursday", label: "Transport Thursday (Online)" },
    ],
  },
  { id: "conference", label: "National Transport Conference", icon: Mic },
];

export function parentOf(id: string): string | null {
  for (const item of navItems) {
    if (item.children?.some((c) => c.id === id)) return item.id;
  }
  return null;
}