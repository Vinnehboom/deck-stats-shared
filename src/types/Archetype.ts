export type ArchetypeBase = {
  id: number;
  identifier: string;
  name: string;
  icons: string[];
  priority: number;
  cards: {
    name: string;
    count: string;
  }[];
};

export type Archetype = ArchetypeBase & {
  variants: (ArchetypeBase & { icon: string })[];
  generation: number;
};
