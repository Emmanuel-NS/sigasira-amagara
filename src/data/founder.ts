export interface TimelineMilestone {
  year: string;
  title: string;
  detail: string;
}

export const founderProfile = {
  name: "Albine Mwizera Ineza",
  title: "Founder & Managing Director",
  mantra: "Healthy innovation should feel personal, joyful, and within reach for every family.",
  bio:
    "Raised in a family of healthcare professionals, Albine wanted natural, trustworthy alternatives that celebrated African crops. Sigasira Amagara was born from home experiments that later powered community nutrition clubs.",
  highlights: [
    "Certified nutrition coach and natural skin therapeutics formulator",
    "Over a decade mentoring female-led agri-businesses across East Africa",
    "UN Women 2024 fellow for inclusive wellness ventures"
  ],
  milestones: <TimelineMilestone[]>[
    { year: "2016", title: "Kitchen Lab", detail: "First probiotic soy yogurt shared with friends and family." },
    { year: "2019", title: "Mobile Market", detail: "Launched subscription deliveries for plant-based staples." },
    { year: "2023", title: "Skin Care Line", detail: "Introduced shea-free serums suitable for sensitive skin." },
    { year: "2025", title: "Community Health Studio", detail: "Opened Kigali flagship for demos, talks, and coaching." }
  ]
};
