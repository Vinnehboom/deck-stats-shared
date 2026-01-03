import { Deck } from "../../types";
import { useFetchData } from "../api";

export const useGetDeck = (deckId: string, enabled: boolean = true) => {
  return useFetchData<Deck>(["Deck", { deck: deckId }], `decks/${deckId}`, {}, enabled);
};
