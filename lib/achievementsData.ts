export interface Achievement {
  title: string;
  year: string;
  category: "Academic" | "Creative" | "Sports" | "Professional";
}

export const achievements: Achievement[] = [
  { title: "Audience Choice Award for Film", year: "2025", category: "Creative" },
  { title: "Valedictorian", year: "2022", category: "Academic" },
  { title: "Best Debater", year: "2022 & 2024", category: "Academic" },
  { title: "Intellectual Property Certificate", year: "2025", category: "Professional" },
  { title: "Artistic Excellence Award", year: "2017", category: "Creative" },
  { title: "Basketball Championship Medal", year: "2025", category: "Sports" },
  { title: "Most Valuable Player (MVP)", year: "2023", category: "Sports" },
  { title: "Long Jump - First Place", year: "2017", category: "Sports" },
  { title: "Basketball Africa League Entrepreneurship Program", year: "2025", category: "Professional" },
  { title: "Commonwealth Program Participant", year: "2017", category: "Professional" },
];

export const achievementCategories = ["All", "Academic", "Creative", "Sports", "Professional"];
