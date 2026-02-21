export interface Skill {
  name: string;
  category: "Creative" | "Design" | "Technical" | "Leadership";
  level: "Expert" | "Advanced" | "Proficient";
}

export const skills: Skill[] = [
  { name: "Video Editing (Premiere Pro, DaVinci)", category: "Creative", level: "Expert" },
  { name: "Content Creation", category: "Creative", level: "Expert" },
  { name: "Multimedia Storytelling", category: "Creative", level: "Expert" },
  { name: "Digital Media Proficiency", category: "Creative", level: "Expert" },
  { name: "Social Media Strategy", category: "Creative", level: "Expert" },
  { name: "Video Production", category: "Creative", level: "Expert" },
  { name: "Film Direction", category: "Creative", level: "Expert" },
  { name: "UI/UX Design", category: "Design", level: "Advanced" },
  { name: "Product Design", category: "Design", level: "Advanced" },
  { name: "Visual Communication", category: "Design", level: "Advanced" },
  { name: "Digital Branding & Identity", category: "Design", level: "Advanced" },
  { name: "Drawing & Animation", category: "Design", level: "Advanced" },
  { name: "Microsoft Suite", category: "Technical", level: "Proficient" },
  { name: "Digital Marketing", category: "Technical", level: "Proficient" },
  { name: "Data Analysis", category: "Technical", level: "Proficient" },
  { name: "Multimedia Writing & Editing", category: "Technical", level: "Proficient" },
  { name: "Social Media Analytics", category: "Technical", level: "Proficient" },
  { name: "Project Management", category: "Leadership", level: "Expert" },
  { name: "Strategic Planning", category: "Leadership", level: "Expert" },
  { name: "Team Leadership", category: "Leadership", level: "Expert" },
  { name: "Brand Strategy", category: "Leadership", level: "Expert" },
  { name: "Cross-Cultural Communication", category: "Leadership", level: "Expert" },
  { name: "Problem Solving", category: "Leadership", level: "Expert" },
];

export const skillCategories = ["All", "Creative", "Design", "Technical", "Leadership"];
