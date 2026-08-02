import { LucideIcon, Briefcase, Factory, Wrench, Megaphone, Shield } from "lucide-react";

export type ImageManifestEntry = {
  id: string;
  path: string;
  alt: string;
  icon?: LucideIcon;
};

export const images: Record<string, ImageManifestEntry> = {
  "hero-poster": {
    id: "hero-poster",
    path: "/images/hero-poster.webp",
    alt: "Business professionals in a commercial meeting",
    icon: Briefcase,
  },
  "case-epc": {
    id: "case-epc",
    path: "/images/case-epc.webp",
    alt: "EPC Company Case Study",
    icon: Factory,
  },
  "case-precision": {
    id: "case-precision",
    path: "/images/case-precision.webp",
    alt: "Precision Component Manufacturing Case Study",
    icon: Wrench,
  },
  "case-automation": {
    id: "case-automation",
    path: "/images/case-automation.webp",
    alt: "Premium Automation Company Case Study",
    icon: Shield,
  },
  "insights-post-1": {
    id: "insights-post-1",
    path: "/images/insights-post-1.webp",
    alt: "B2B Lead Generation for Indian Manufacturers",
    icon: Megaphone,
  },
  "insights-post-2": {
    id: "insights-post-2",
    path: "/images/insights-post-2.webp",
    alt: "Account-Based Marketing for Industrial B2B Companies",
    icon: Briefcase,
  },
  "insights-post-3": {
    id: "insights-post-3",
    path: "/images/insights-post-3.webp",
    alt: "Appointment Setting in Long B2B Sales Cycles",
    icon: Briefcase,
  },
  "og-image": {
    id: "og-image",
    path: "/images/og-image.webp",
    alt: "MOTSB2B Social Image",
  }
};
