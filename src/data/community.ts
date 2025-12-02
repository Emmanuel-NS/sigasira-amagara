export interface CommunityStory {
  id: string;
  title: string;
  summary: string;
  impact: string;
  location: string;
  date: string;
  partners: string[];
  volunteers: number;
  mediaUrl?: string;
}

export interface CommunityVideo {
  id: string;
  youtubeId: string;
  title: string;
  theme: string;
  duration: string;
  description: string;
}

export const initialCommunityStories: CommunityStory[] = [
  {
    id: "story-001",
    title: "Diabetes-friendly cooking classes",
    summary: "Clinic demos powered by our soybean pantry for smart carb counting.",
    impact: "120 households onboarded with weekly WhatsApp coaching.",
    location: "Kigali, Rwanda",
    date: "Aug 2025",
    partners: ["RBC", "Amahoro Clinic"],
    volunteers: 16,
    mediaUrl: "/assets/community-class.svg"
  },
  {
    id: "story-002",
    title: "Maternal wellness pop-up",
    summary: "Prenatal skincare and teas distributed with midwife Q&A circles.",
    impact: "85 first-time mothers equipped with calming kits.",
    location: "Gisenyi, Rwanda",
    date: "May 2025",
    partners: ["UNFPA", "local cooperatives"],
    volunteers: 11,
    mediaUrl: "/assets/community-moms.svg"
  }
];

export const initialCommunityVideos: CommunityVideo[] = [
  {
    id: "vid-1",
    youtubeId: "dQw4w9WgXcQ",
    title: "Building healthier breakfast rituals",
    theme: "Healthy Eating",
    duration: "6:41",
    description: "Chef-led millet porridge demo filmed inside the Kigali flagship studio."
  },
  {
    id: "vid-2",
    youtubeId: "V-_O7nl0Ii0",
    title: "Skincare that honors African botanicals",
    theme: "Skin Care",
    duration: "5:05",
    description: "Behind the scenes of the skin lab with formulation tips for acne-prone clients."
  },
  {
    id: "vid-3",
    youtubeId: "eBGIQ7ZuuiU",
    title: "Hydration habits for busy founders",
    theme: "Mindful Living",
    duration: "7:20",
    description: "Coach Albine shares midday reset routines for entrepreneurs on the move."
  }
];
