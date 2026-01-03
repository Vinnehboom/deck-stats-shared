import { ArchetypeBase } from "./Archetype";
import { Deck } from "./Deck";
import { TimeStamped } from "./TimeStamped";
import { List } from "./List";

export const bo1ResultOptions = ["W", "L", "T", "ID"];
export const allResultOptions = [
  ...bo1ResultOptions,
  "WL",
  "LW",
  "WW",
  "LL",
  "WLL",
  "LWW",
  "LWL",
  "WLW",
];

export type Bo1Result = "W" | "L" | "T" | string;
export type Bo3Result = "WL" | "LW" | "WW" | "WLL" | "WLW" | "LL" | "LWW" | "LWL" | string;
export type Result = Bo1Result | Bo3Result | "ID";

export type SubmitGame = {
  started?: boolean;
  result: Result;
};

export type Game = SubmitGame & {
  id: string;
  match_id: MatchRecord["id"];
  started?: boolean;
};

export type GamesStarted = { [index: number]: boolean };

export interface SubmitRecord extends MatchRecord {
  gamesStarted: GamesStarted;
  match_games_attributes: Game[];
}

export type MatchRecord = TimeStamped & {
  id: string;
  deck_id: Deck["id"];
  list_id: List["id"];
  archetype_id: ArchetypeBase["id"];
  opponent_archetype_id: ArchetypeBase["id"];
  opponent_archetype?: ArchetypeBase;
  coinflip_won?: boolean;
  match_games: Game[];
  bo3: boolean;
  favorite?: boolean;
  result?: Result;
  remarks: string;
};

export type MatchupResult = {
  wins?: number;
  ties?: number;
  losses?: number;
  total: number;
  winrate: string;
};

export type ArchetypeMatchupData = { [identifier: string]: MatchupData };

export type MatchupData = {
  coinflip_won?: MatchupResult;
  coinflip_lost?: MatchupResult;
  first?: MatchupResult;
  second?: MatchupResult;
};

export type MatchupDataResponse = {
  archetypes: ArchetypeBase[];
  data: MatchupData[];
};
