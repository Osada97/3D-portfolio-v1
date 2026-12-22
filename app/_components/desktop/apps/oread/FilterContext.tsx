"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ALL_TOPICS } from "./topics";

type Filter = {
  topic: string;
  search: string;
  setTopic: (topic: string) => void;
  setSearch: (text: string) => void;
};

const FilterContext = createContext<Filter | null>(null);

/** Shares the topic and the search text between the top bar and the feed. */
export function FilterProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState(ALL_TOPICS);
  const [search, setSearch] = useState("");
  const value = useMemo(
    () => ({ topic, search, setTopic, setSearch }),
    [topic, search],
  );

  return <FilterContext value={value}>{children}</FilterContext>;
}

export function useFilter() {
  const filter = useContext(FilterContext);
  if (!filter)
    throw new Error("useFilter must be used inside <FilterProvider>");
  return filter;
}
