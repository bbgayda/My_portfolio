export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlight?: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    company: "Access Bank - PGD's Place",
    role: "Branding, Product & Communications Team",
    period: "July 2025 - September 2025",
    location: "Victoria Island, Lagos",
    achievements: [
      "Developed and edited press releases, social media captions, photo stories, and employee centrals",
      "Collaborated with PR & Media Relations team to distribute press materials and maintain media visibility",
      "Supported data analysis on social media performance, product visibility, and customer engagement metrics",
      "Guided campaign strategy through comprehensive data-driven insights",
    ],
  },
  {
    company: "Access Holdings PLC",
    role: "Digital Media & Communications Team",
    period: "August 2024 - September 2024",
    location: "Victoria Island, Lagos",
    highlight: "100% TikTok Growth in 2 Weeks",
    achievements: [
      "Grew TikTok from 3,000 to 6,000+ followers in 2 weeks (100% growth)",
      "Implemented data-driven digital marketing strategies",
      "Collaborated with digital communications team and cross-functional stakeholders",
      "Created viral content that doubled platform visibility and engagement",
      "Analyzed performance data to continuously optimize content strategy",
    ],
  },
];

export interface CommunityService {
  title: string;
  year: string;
  impact: string;
}

export const communityService: CommunityService[] = [
  {
    title: "Monthly Orphanage Visits",
    year: "2025 - Present",
    impact: "100+ children supported",
  },
  {
    title: "Inter-House Sports Event",
    year: "2024",
    impact: "200+ children participated",
  },
  {
    title: "Donation Campaign",
    year: "2023",
    impact: "100+ families in Ibeju-Lekki & Ikorodu",
  },
  {
    title: "Eleko Beach Cleanup",
    year: "2023",
    impact: "5km coastline cleaned",
  },
  {
    title: "Orie Market Cleanup",
    year: "2021",
    impact: "Market serving 1000+ vendors",
  },
];
