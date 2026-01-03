export type QueryKeys = {
  Decks: string;
  Lists: string;
  ActiveDeck: string;
  Deck: string;
  ActiveList: string;
  MatchRecords: string;
  latest: string;
  archetypes: string;
};

export type QueryKeysType =
  | { deck: string }
  | { user: string }
  | { list: string }
  | string
  | undefined;
