export type NavItem = {
  title: string;
  href: string;
  description: string;
  badge?: string;
};

export const navItems: NavItem[] = [
  {
    title: "Home",
    href: "/",
    description: "Overview, product entry, and main dashboard",
  },
  {
    title: "Terminal",
    href: "/terminal",
    description: "Command center, realtime status, and market feed",
  },
  {
    title: "Evolution",
    href: "/evolution",
    description: "Memory matrix, personality dimensions, and soul level",
  },
  {
    title: "Marketplace",
    href: "/marketplace",
    description: "Persona assets, prompt showcase, and paid clone flow",
  },
  {
    title: "Pricing",
    href: "/pricing",
    description: "Plans, benefits, and monetization layer",
  },
  {
    title: "Profile",
    href: "/profile",
    description: "Identity, assets, and device mapping",
    badge: "Web3",
  },
  {
    title: "Onboarding",
    href: "/onboarding",
    description: "Login, wallet setup, and companion activation",
    badge: "NEW",
  },
];
