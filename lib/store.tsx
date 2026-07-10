import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';

interface StoreValue {
  upvotedIds: string[];
  savedIds: string[];
  toggleUpvote: (id: string) => void;
  toggleSave: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function toggleId(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

/** In-memory upvotes and saves. Intentionally not persisted yet. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleUpvote = useCallback((id: string) => setUpvotedIds((prev) => toggleId(prev, id)), []);
  const toggleSave = useCallback((id: string) => setSavedIds((prev) => toggleId(prev, id)), []);

  const value = useMemo(
    () => ({ upvotedIds, savedIds, toggleUpvote, toggleSave }),
    [upvotedIds, savedIds, toggleUpvote, toggleSave],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used within StoreProvider');
  return value;
}
