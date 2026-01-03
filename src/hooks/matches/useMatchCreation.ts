import { usePostData } from "../api";
import { SubmitRecord, Deck } from "../../types";

export const useMatchCreation = (deck: Deck | { id: string }, onSuccessCallback?: () => void) => {
  return usePostData<SubmitRecord>({
    keys: ["MatchRecords", { deck: deck.id }],
    url: `decks/${deck.id}/matches`,
    onSuccessCallback,
  });
};
