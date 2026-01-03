import { List, Deck } from "../../types";
import { useFetchData } from "../api";

export const useGetDeckLists = (deck: Deck | { id: string }, expand?: "cards") => {
  return useFetchData<List[]>(
    ["Lists", { deck: deck.id }],
    `decks/${deck.id}/lists`,
    { expand },
    !!deck
  );
};
