import Fuse from "fuse.js";

export interface FuzzySearchOptions {
  threshold?: number;
  ignoreLocation?: boolean;
}

export function createTokenizedFuzzySearch<T>(
  items: readonly T[],
  keys: string[],
  options: FuzzySearchOptions = {},
) {
  return new Fuse([...items], {
    keys,
    useTokenSearch: true,
    tokenMatch: "all",
    threshold: options.threshold ?? 0.3,
    ignoreLocation: options.ignoreLocation ?? true,
  });
}
