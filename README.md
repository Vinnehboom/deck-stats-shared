# @deck-stats/shared

Shared types, hooks, and services for DeckStats TCG applications.

## Installation

```bash
npm install @deck-stats/shared
# or
yarn add @deck-stats/shared
```

## Peer Dependencies

This package requires the following peer dependencies:

```bash
npm install @tanstack/react-query firebase react
# or
yarn add @tanstack/react-query firebase react
```

## Usage

### Configure API Client

Before using any hooks, configure the API client with your base URL:

```typescript
import { configureApiClient } from "@deck-stats/shared";

configureApiClient({
  baseURL: "https://vs-log-api-1.onrender.com",
  timeout: 10000,
});
```

### Provide Game Context

Wrap your app with the GameContext provider:

```typescript
import { GameContext } from "@deck-stats/shared";

function App() {
  return (
    <GameContext.Provider value={{ gameId: "PTCG" }}>
      {/* Your app */}
    </GameContext.Provider>
  );
}
```

### Setup React Query

Ensure your app is wrapped with QueryClientProvider:

```typescript
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Your app */}
    </QueryClientProvider>
  );
}
```

### Using Hooks

```typescript
import { useGetDecks, useDeckCreation, useArchetypes } from "@deck-stats/shared";

function DecksPage() {
  const { data: decks, isLoading } = useGetDecks();
  const createDeck = useDeckCreation(() => console.log("Deck created!"));
  const { data: archetypes } = useArchetypes();

  // ... rest of your component
}
```

## Available Exports

### Types

- `Deck`, `SubmitDeck`, `DeckWithLists`, `ActiveDeck`
- `List`, `SubmitList`, `CardList`, `CardListItem`, `ActiveList`
- `MatchRecord`, `SubmitRecord`, `Game`, `MatchupResult`, `MatchupData`
- `Archetype`, `ArchetypeBase`
- `Card`
- `User`
- `QueryKeys`, `QueryKeysType`

### Hooks

#### API Hooks

- `useFetchData<T>` - Generic GET requests
- `usePostData<T>` - Generic POST requests
- `usePatchData<T>` - Generic PATCH requests
- `useDeleteData<T>` - Generic DELETE requests

#### Deck Hooks

- `useGetDecks(active?: boolean)`
- `useGetDeck(deckId: string)`
- `useDeckCreation(onSuccess?: () => void)`
- `useDeckUpdate(deckId: string, onSuccess?: () => void)`
- `useDeckDeletion(deckId: string, onSuccess?: () => void)`

#### List Hooks

- `useGetDeckLists(deck: Deck, expand?: "cards")`
- `useListCreation(deck: Deck, onSuccess?: () => void)`
- `useListUpdate(deck: Deck, listId: string, onSuccess?: () => void)`
- `useListDeletion(deck: Deck, listId: string, onSuccess?: () => void)`

#### Match Hooks

- `useGetDeckMatches(deck: Deck, params?: object)`
- `useMatchCreation(deck: Deck, onSuccess?: () => void)`
- `useMatchUpdate(deck: Deck, matchId: string, onSuccess?: () => void)`
- `useMatchDeletion(deck: Deck, matchId: string, onSuccess?: () => void)`

#### Archetype Hooks

- `useArchetypes(queryString?: string, enabled?: boolean)`

### Services

- `configureApiClient(config: ApiClientConfig)` - Configure the API client
- `getApiClient()` - Get the configured API client
- `apiService` - Direct API service access

### Contexts

- `GameContext` - Context for current game ID
- `useGameContext()` - Hook to access game context

### Utils

- `useDebounce<T>(value: T, delay?: number)` - Debounce hook

## Firebase Setup

This package uses Firebase Web SDK for authentication. Ensure Firebase is initialized in your app:

```typescript
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  // ... other config
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
```

## License

MIT
