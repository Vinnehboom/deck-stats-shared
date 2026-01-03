import { useDeleteData } from "../api";

export const useDeckDeletion = (deckId: string, onSuccessCallback?: () => void) => {
  return useDeleteData({
    keys: ["Decks"],
    url: `decks/${deckId}`,
    onSuccessCallback,
  });
};
