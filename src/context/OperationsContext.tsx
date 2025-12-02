import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { initialCategories, initialProducts, Product, ProductCategory } from "@/data/products";
import {
  CommunityStory,
  CommunityVideo,
  initialCommunityStories,
  initialCommunityVideos
} from "@/data/community";
import { initialTeamMembers, TeamMember } from "@/data/team";

export type ProductInput = Omit<Product, "id">;
export type CategoryInput = Omit<ProductCategory, "id">;
export type StoryInput = Omit<CommunityStory, "id">;
export type VideoInput = Omit<CommunityVideo, "id">;
export type TeamMemberInput = Omit<TeamMember, "id" | "initials"> & { initials?: string };
export type TeamMemberUpdateInput = Partial<Omit<TeamMember, "id" | "initials">> & { initials?: string };

type OperationsContextValue = {
  categories: ProductCategory[];
  products: Product[];
  communityStories: CommunityStory[];
  communityVideos: CommunityVideo[];
  teamMembers: TeamMember[];
  addCategory: (category: CategoryInput) => void;
  addProduct: (product: ProductInput) => void;
  addCommunityStory: (story: StoryInput) => void;
  addCommunityVideo: (video: VideoInput) => void;
  addTeamMember: (member: TeamMemberInput) => void;
  updateTeamMember: (id: string, updates: TeamMemberUpdateInput) => void;
  removeTeamMember: (id: string) => void;
  getCategoryTitle: (categoryId: string) => string;
};

const OperationsContext = createContext<OperationsContextValue | undefined>(undefined);

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function OperationsProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<ProductCategory[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [communityStories, setCommunityStories] = useState<CommunityStory[]>(initialCommunityStories);
  const [communityVideos, setCommunityVideos] = useState<CommunityVideo[]>(initialCommunityVideos);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);

  function addCategory(payload: CategoryInput) {
    setCategories((prev) => [...prev, { ...payload, id: createId() }]);
  }

  function addProduct(payload: ProductInput) {
    setProducts((prev) => [...prev, { ...payload, id: createId() }]);
  }

  function addCommunityStory(payload: StoryInput) {
    setCommunityStories((prev) => [...prev, { ...payload, id: createId() }]);
  }

  function addCommunityVideo(payload: VideoInput) {
    setCommunityVideos((prev) => [...prev, { ...payload, id: createId() }]);
  }

  const deriveInitials = (name: string, fallback = "XX") => {
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");
    return initials || fallback;
  };

  function addTeamMember(payload: TeamMemberInput) {
    setTeamMembers((prev) => [
      ...prev,
      {
        ...payload,
        id: createId(),
        initials: payload.initials?.trim() || deriveInitials(payload.name)
      }
    ]);
  }

  function updateTeamMember(id: string, updates: TeamMemberUpdateInput) {
    setTeamMembers((prev) =>
      prev.map((member) => {
        if (member.id !== id) return member;
        const nextName = updates.name?.trim() || member.name;
        const nextInitials = updates.initials?.trim() || (updates.name ? deriveInitials(nextName) : member.initials);
        return {
          ...member,
          ...updates,
          name: nextName,
          initials: nextInitials
        };
      })
    );
  }

  function removeTeamMember(id: string) {
    setTeamMembers((prev) => prev.filter((member) => member.id !== id));
  }

  const value = useMemo<OperationsContextValue>(
    () => ({
      categories,
      products,
      communityStories,
      communityVideos,
      teamMembers,
      addCategory,
      addProduct,
      addCommunityStory,
      addCommunityVideo,
      addTeamMember,
      updateTeamMember,
      removeTeamMember,
      getCategoryTitle: (categoryId: string) =>
        categories.find((category) => category.id === categoryId)?.title ?? "Uncategorized"
    }),
    [categories, products, communityStories, communityVideos, teamMembers]
  );

  return <OperationsContext.Provider value={value}>{children}</OperationsContext.Provider>;
}

export function useOperations() {
  const context = useContext(OperationsContext);
  if (!context) {
    throw new Error("useOperations must be used inside OperationsProvider");
  }
  return context;
}
