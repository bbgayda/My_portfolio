export interface Project {
  slug: string;
  title: string;
  category: string;
  filterCategory: string;
  role: string;
  tools: string[];
  period?: string;
  featured: boolean;
  award?: string;
  keyMetric?: string;
  keyMetricLabel?: string;
  brief: string;
  challenge: string;
  process: { step: string; description: string }[];
  result: string;
  insights?: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    slug: "award-winning-films",
    title: "Award-Winning Films",
    category: "Film & Video Production",
    filterCategory: "Film",
    role: "Director, Editor, Cinematographer",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    featured: true,
    award: "Audience Choice Award 2025",
    brief:
      "Directed and produced emotionally resonant short films recognized for cinematic excellence and audience impact.",
    challenge:
      "Creating emotionally resonant narratives within tight budget constraints required innovative approaches to cinematography and storytelling. The goal was to evoke deep emotional responses while maintaining high production quality, demanding creative problem-solving at every stage of production.",
    process: [
      {
        step: "Concept Development",
        description:
          "Developed narratives exploring human emotion through visual metaphor, drawing from personal observations and universal themes.",
      },
      {
        step: "Minimalist Cinematography",
        description:
          "Employed deliberate framing and natural lighting to create intimate, psychologically engaging visuals without expensive equipment.",
      },
      {
        step: "Layered Sound Design",
        description:
          "Crafted multi-layered soundscapes that amplified emotional resonance, using ambient sound and carefully selected music.",
      },
      {
        step: "Post-Production",
        description:
          "Meticulous editing in Premiere Pro and color grading in DaVinci Resolve to achieve a cohesive visual narrative.",
      },
    ],
    result:
      "Won the Audience Choice Award in 2025, achieving significant audience engagement and recognition within the university film community. The films demonstrated that powerful storytelling transcends budget limitations.",
    insights:
      "Each film explores human emotion through visual metaphor. My approach combines minimalist cinematography with layered sound design to create immersive psychological experiences. The constraint of limited resources actually pushed me toward more creative and authentic storytelling.",
    gradient: "from-rose-400 to-pink-600",
  },
  {
    slug: "tiktok-growth-campaign",
    title: "Access Holdings TikTok Growth",
    category: "Social Media Campaign",
    filterCategory: "Social Media",
    role: "Digital Media Specialist, Content Strategist",
    tools: ["TikTok", "Analytics Tools", "Video Editing Suite"],
    period: "August 2024 - September 2024",
    featured: true,
    keyMetric: "100%",
    keyMetricLabel: "Follower Growth in 2 Weeks (3K to 6K+)",
    brief:
      "Developed and executed a data-driven TikTok strategy that doubled Access Holdings' following in just two weeks.",
    challenge:
      "Access Holdings PLC had a TikTok presence with only 3,000 followers and low engagement rates. The platform needed a complete content strategy overhaul to resonate with Nigeria's young professional demographic and establish the financial institution as relevant on a youth-dominated platform.",
    process: [
      {
        step: "Algorithm Analysis",
        description:
          "Conducted deep analysis of TikTok's recommendation algorithm, identifying optimal posting times, content formats, and engagement triggers specific to the Nigerian financial sector.",
      },
      {
        step: "Trending Audio Integration",
        description:
          "Strategically leveraged trending sounds and audio clips, adapting them to align with Access Holdings' brand voice while maintaining authenticity.",
      },
      {
        step: "Authentic Storytelling",
        description:
          "Created behind-the-scenes content and employee spotlights that humanized the corporate brand, making it relatable to young professionals.",
      },
      {
        step: "A/B Testing & Optimization",
        description:
          "Implemented continuous A/B testing of content formats, captions, and posting schedules, using performance data to refine the strategy in real-time.",
      },
    ],
    result:
      "Achieved 100% follower growth in just 2 weeks, growing from 3,000 to over 6,000 followers. Created several viral content pieces that significantly increased platform visibility and engagement rates, establishing a replicable content strategy for the organization.",
    insights:
      "Success came from understanding platform algorithms, leveraging trending audio, and creating authentic stories that resonated with Nigeria's young professionals. The key insight was that even corporate brands can thrive on TikTok when they prioritize authenticity over polish.",
    gradient: "from-violet-400 to-purple-600",
  },
  {
    slug: "brand-campaigns",
    title: "Brand Campaigns",
    category: "Commercial Video Production",
    filterCategory: "Commercial",
    role: "Content Creator, Video Producer",
    tools: ["Adobe Creative Suite", "DaVinci Resolve"],
    featured: true,
    brief:
      "Produced compelling brand video content that drove measurable increases in visibility and audience engagement.",
    challenge:
      "Creating engaging brand content that authentically represents company values while driving measurable conversions and audience engagement. The challenge involved balancing creative vision with brand guidelines and commercial objectives.",
    process: [
      {
        step: "Brand Strategy Research",
        description:
          "Deep-dived into brand identity, target audience demographics, and competitive landscape to inform creative direction.",
      },
      {
        step: "Storyboarding & Pre-Production",
        description:
          "Developed detailed storyboards and shot lists that aligned creative vision with brand messaging and campaign goals.",
      },
      {
        step: "Production",
        description:
          "Executed shoots with attention to brand aesthetics, ensuring consistent visual language across all deliverables.",
      },
      {
        step: "Post-Production & Delivery",
        description:
          "Edited and color-graded footage, optimizing final outputs for multiple platforms and format requirements.",
      },
    ],
    result:
      "Increased brand visibility and audience engagement across multiple platforms. Content pieces consistently outperformed benchmarks for view duration and engagement rates.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    slug: "access-bank-communications",
    title: "Access Bank Communications",
    category: "Corporate Communications",
    filterCategory: "Communications",
    role: "Communications Specialist",
    tools: ["Microsoft Suite", "Social Media Tools"],
    period: "July 2025 - September 2025",
    featured: false,
    brief:
      "Led content creation and media coordination at Access Bank's PGD's Place, maintaining consistent brand voice across all channels.",
    challenge:
      "Maintaining a consistent, authoritative brand voice across multiple communication channels while adapting messaging for different audience segments and media formats in a fast-paced corporate environment.",
    process: [
      {
        step: "Content Strategy",
        description:
          "Developed a cohesive content calendar and messaging framework aligned with organizational objectives.",
      },
      {
        step: "Press Release Development",
        description:
          "Drafted and edited press releases, ensuring accuracy, brand alignment, and media-ready formatting.",
      },
      {
        step: "Social Media Coordination",
        description:
          "Created captions, photo stories, and employee centrals optimized for each platform's unique requirements.",
      },
      {
        step: "Performance Analysis",
        description:
          "Supported data analysis on social media performance, product visibility, and customer engagement to guide strategy.",
      },
    ],
    result:
      "Enhanced brand visibility and media coverage through consistent, high-quality communications. Successfully coordinated cross-functional content initiatives that strengthened internal and external brand perception.",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    slug: "multimedia-storytelling",
    title: "Multimedia Storytelling Projects",
    category: "Cross-Platform Narratives",
    filterCategory: "Multimedia",
    role: "Multimedia Storyteller",
    tools: ["Video", "Photography", "Design", "Animation"],
    featured: false,
    brief:
      "Crafted cohesive cross-platform narratives that engage audiences through video, photography, design, and animation.",
    challenge:
      "Engaging audiences across multiple platforms with cohesive narratives that adapt to each medium's strengths while maintaining a unified story and brand message.",
    process: [
      {
        step: "Cross-Platform Strategy",
        description:
          "Developed platform-specific content strategies that formed a cohesive narrative ecosystem.",
      },
      {
        step: "Content Adaptation",
        description:
          "Adapted core stories for video, photography, graphic design, and animation formats while preserving narrative integrity.",
      },
      {
        step: "Audience Analysis",
        description:
          "Analyzed audience behavior and preferences across platforms to optimize content format and timing.",
      },
      {
        step: "Cohesive Delivery",
        description:
          "Coordinated multi-platform releases to create narrative momentum and cross-platform engagement.",
      },
    ],
    result:
      "Created cohesive narratives with strong engagement across multiple platforms, demonstrating the power of integrated multimedia storytelling.",
    gradient: "from-fuchsia-400 to-pink-500",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectNavigation(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export const filterCategories = [
  "All",
  "Film",
  "Social Media",
  "Commercial",
  "Communications",
  "Multimedia",
];
