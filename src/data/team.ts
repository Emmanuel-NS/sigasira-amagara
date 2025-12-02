export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  initials: string;
  photo: string;
}

export const initialTeamMembers: TeamMember[] = [
  {
    id: "team-01",
    name: "Dr. Keza Aline",
    role: "Head of Research",
    focus: "Clinical validation for soy nutrition",
    initials: "KA",
    photo: "/assets/team-keza.svg"
  },
  {
    id: "team-02",
    name: "Eric Habimana",
    role: "Supply & Partnerships",
    focus: "Works with farmer co-ops across Rwanda",
    initials: "EH",
    photo: "/assets/team-eric.svg"
  },
  {
    id: "team-03",
    name: "Diane Uwera",
    role: "Customer Delight Lead",
    focus: "Owns the delivery and after-care playbooks",
    initials: "DU",
    photo: "/assets/team-diane.svg"
  }
];
