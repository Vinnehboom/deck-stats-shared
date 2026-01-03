import { List } from "./List";
import { ArchetypeBase } from "./Archetype";

export type Deck = {
  id: string;
  name: string;
  user_id: string;
  active: boolean;
  game_id: string;
  archetype: ArchetypeBase;
};

export type SubmitDeck = {
  name: string;
  user_id: string;
  archetype_id: ArchetypeBase["id"];
};

export type DeckWithLists = Deck & {
  lists: [] | List[];
};

export type ActiveDeck = Pick<Deck, "active">;
