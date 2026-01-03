import { usePatchData } from "../api";
import { MatchRecord, Deck } from "../../types";

export const useMatchUpdate = (
  deck: Deck | { id: string },
  matchId: string,
  onSuccessCallback?: () => void
) => {
  return usePatchData<Partial<MatchRecord>>({
    keys: ["MatchRecords", { deck: deck.id }],
    url: `decks/${deck.id}/matches/${matchId}`,
    onSuccessCallback,
  });
};
