import { usePatchData } from "../api";
import { Deck } from "../../types";

export const useDeckUpdate = (deckId: string, onSuccessCallback?: () => void) => {
  return usePatchData<Partial<Deck>>({
    keys: ["Deck", { deck: deckId }],
    url: `decks/${deckId}`,
    onSuccessCallback,
  });
};
