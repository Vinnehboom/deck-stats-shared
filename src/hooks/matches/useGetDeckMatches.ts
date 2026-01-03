import { MatchRecord, Deck } from "../../types";
import { useFetchData } from "../api";

export const useGetDeckMatches = (
  deck: Deck | { id: string },
  params: {
    expand?: string;
    favorite?: boolean;
    list_id?: string;
    opponent_archetype_id?: number;
    per_page?: number;
    page?: number;
  } = {}
) => {
  return useFetchData<MatchRecord[]>(
    ["MatchRecords", { deck: deck.id }],
    `decks/${deck.id}/matches`,
    params,
    !!deck
  );
};
