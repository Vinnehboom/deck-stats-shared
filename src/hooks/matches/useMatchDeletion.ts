import { useDeleteData } from "../api";
import { Deck } from "../../types";

export const useMatchDeletion = (
  deck: Deck | { id: string },
  matchId: string,
  onSuccessCallback?: () => void
) => {
  return useDeleteData({
    keys: ["MatchRecords", { deck: deck.id }],
    url: `decks/${deck.id}/matches/${matchId}`,
    onSuccessCallback,
  });
};
