import { Deck } from "../../types";
import { useFetchData } from "../api";

export const useGetDecks = (active?: boolean) => {
  const params = active !== undefined ? { active } : {};
  return useFetchData<Deck[]>(["Decks"], "decks", params);
};
