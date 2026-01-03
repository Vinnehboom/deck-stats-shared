import { createContext, useContext } from "react";

type GameContextType = {
  gameId: string;
};

export const GameContext = createContext<GameContextType>({
  gameId: "PTCG",
});

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameContext must be used within GameContext.Provider");
  }
  return context;
};
