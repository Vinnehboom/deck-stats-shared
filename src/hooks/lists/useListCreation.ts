import { usePostData } from "../api";
import { SubmitList, Deck } from "../../types";

export const useListCreation = (deck: Deck | { id: string }, onSuccessCallback?: () => void) => {
  return usePostData<SubmitList>({
    keys: ["Lists", { deck: deck.id }],
    url: `decks/${deck.id}/lists`,
    onSuccessCallback,
  });
};
