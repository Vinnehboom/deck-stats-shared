import { Archetype } from "../../types";
import { useFetchData } from "../api";

export const useArchetypes = (queryString?: string, enabled: boolean = true) => {
  const params = queryString !== "" ? { name: queryString, identifier: queryString } : {};
  return useFetchData<Archetype[]>(["archetypes", queryString], "archetypes", params, enabled);
};
