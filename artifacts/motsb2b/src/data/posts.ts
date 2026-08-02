import { Target, Building2, Calendar, LucideIcon } from "lucide-react";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  icon: LucideIcon;
  image: string;
};

export const posts: Post[] = [
  {
    slug: "b2b-lead-generation-india-manufacturers",
    title: "B2B Lead Generation for Indian Manufacturers: A Practical Guide",
    excerpt: "Most Indian manufacturers rely on referrals and repeat orders. This guide outlines a structured approach to building a consistent, qualified B2B sales pipeline.",
    date: "2026-01-15",
    category: "Lead Generation",
    readTime: "8 min read",
    icon: Target,
    image: "insights-post-1"
  },
  {
    slug: "abm-industrial-b2b-india",
    title: "Account-Based Marketing for Industrial B2B Companies in India",
    excerpt: "ABM is not a software tool. It is a coordinated strategy for identifying the right accounts, mapping buying committees, and executing targeted outreach.",
    date: "2026-02-10",
    category: "ABM",
    readTime: "6 min read",
    icon: Building2,
    image: "insights-post-2"
  },
  {
    slug: "appointment-setting-b2b-sales-cycle",
    title: "How to Improve Appointment Setting in Long B2B Sales Cycles",
    excerpt: "A confirmed meeting is not the end of appointment setting. Here is how to qualify prospects, personalise outreach, and improve conversion from meeting to opportunity.",
    date: "2026-03-05",
    category: "Appointment Setting",
    readTime: "7 min read",
    icon: Calendar,
    image: "insights-post-3"
  }
];
