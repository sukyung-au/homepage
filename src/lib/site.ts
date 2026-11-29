export interface SiteLink {
  id: string;
  label: string;
  /** Pages without a route yet render as inert labels */
  href?: string;
  /** Hidden from navigation and the page itself returns 404 (set false to restore) */
  hidden?: boolean;
}

const ALL_LINKS: SiteLink[] = [
  { id: "journey", label: "Journey", href: "/" },
  { id: "technology", label: "Petroleum Technology", href: "/technology" },
  { id: "ai", label: "AI Technology", href: "/ai-technology" },
  { id: "beyond", label: "Beyond the Field", href: "/beyond-the-field", hidden: true },
];

export const SITE_LINKS: SiteLink[] = ALL_LINKS.filter((l) => !l.hidden);

export const isHidden = (id: string) => ALL_LINKS.some((l) => l.id === id && l.hidden);
