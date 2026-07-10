import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { TOPICS, type Topic } from '@/data/cards';

const TOPICS_STORAGE_KEY = 'fikr.topics';

interface StoreValue {
  upvotedIds: string[];
  savedIds: string[];
  /** Ideas the user has seen in the reader (for Profile stats). */
  readIds: string[];
  toggleUpvote: (id: string) => void;
  toggleSave: (id: string) => void;
  markRead: (id: string) => void;
  /** Topics the user wants in the library. Persisted to AsyncStorage. */
  selectedTopics: Topic[];
  /** True once the user has completed topic selection at least once. */
  onboarded: boolean;
  setSelectedTopics: (topics: Topic[]) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function toggleId(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  // Upvotes, saves, and read-marks are intentionally in-memory only for now.
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopicsState] = useState<Topic[]>([]);
  const [onboarded, setOnboarded] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(TOPICS_STORAGE_KEY)
      .then((raw) => {
        if (raw !== null) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setSelectedTopicsState(parsed.filter((t): t is Topic => TOPICS.includes(t as Topic)));
            setOnboarded(true);
          }
        }
      })
      .catch(() => {})
      .finally(() => setHydrated(true));
  }, []);

  const toggleUpvote = useCallback((id: string) => setUpvotedIds((prev) => toggleId(prev, id)), []);
  const toggleSave = useCallback((id: string) => setSavedIds((prev) => toggleId(prev, id)), []);
  const markRead = useCallback(
    (id: string) => setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [],
  );

  const setSelectedTopics = useCallback((topics: Topic[]) => {
    setSelectedTopicsState(topics);
    setOnboarded(true);
    AsyncStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(topics)).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({
      upvotedIds,
      savedIds,
      readIds,
      toggleUpvote,
      toggleSave,
      markRead,
      selectedTopics,
      onboarded,
      setSelectedTopics,
    }),
    [upvotedIds, savedIds, readIds, toggleUpvote, toggleSave, markRead, selectedTopics, onboarded, setSelectedTopics],
  );

  if (!hydrated) return null;

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used within StoreProvider');
  return value;
}
