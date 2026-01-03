import { useDeleteData } from "../api";
import { Deck } from "../../types";

export const useListDeletion = (
  deck: Deck | { id: string },
  listId: string,
  onSuccessCallback?: () => void
) => {
  return useDeleteData({
    keys: ["Lists", { deck: deck.id }],
    url: `decks/${deck.id}/lists/${listId}`,
    onSuccessCallback,
  });
};
