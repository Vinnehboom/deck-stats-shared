import { usePostData } from "../api";
import { SubmitDeck } from "../../types";

export const useDeckCreation = (onSuccessCallback?: () => void) => {
  return usePostData<SubmitDeck>({
    keys: ["Decks"],
    url: "decks",
    onSuccessCallback,
  });
};
