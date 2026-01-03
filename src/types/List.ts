import { Card } from "./Card";

export type CardListItem = Card & {
  count: number;
};

export type CardList = CardListItem[];

export type List = {
  name: string;
  id: string;
  deck_id: string;
  cards: CardList;
  active: boolean;
};

export type SubmitList = {
  name: string;
  cards: string[];
  active: boolean;
};

export type ActiveList = Pick<List, "active">;
