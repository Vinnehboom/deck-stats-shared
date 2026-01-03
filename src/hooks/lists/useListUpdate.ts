import { usePatchData } from "../api";
import { List, Deck } from "../../types";

export const useListUpdate = (
  deck: Deck | { id: string },
  listId: string,
  onSuccessCallback?: () => void
) => {
  return usePatchData<Partial<List>>({
    keys: ["Lists", { deck: deck.id }],
    url: `decks/${deck.id}/lists/${listId}`,
    onSuccessCallback,
  });
};
