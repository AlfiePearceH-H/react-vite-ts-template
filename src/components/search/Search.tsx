import { useId, useRef } from "react";
import type { ChangeEvent } from "react";
import "./search.css";

export interface SearchProps {
  value: string;
  resultCount: number;
  totalCount: number;
  onChange: (value: string) => void;
  onForMe: () => void;
  forMeActive: boolean;
  exactTermActions?: Record<string, () => void>;
  id?: string;
  searchLabel?: string;
  placeholder?: string;
  helpText?: string;
}

function normalizeExactTerm(value: string) {
  return value.trim().toLocaleLowerCase();
}

export default function Search({
  value,
  resultCount,
  totalCount,
  onChange,
  onForMe,
  forMeActive,
  exactTermActions,
  id,
  searchLabel = "Search",
  placeholder = "Search...",
  helpText = "Search across the available fields.",
}: SearchProps) {
  const generatedId = useId();
  const inputId = id ?? `reusable-search-${generatedId}`;
  const helpId = `${inputId}-help`;
  const lastExactTerm = useRef<string | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;
    onChange(nextValue);

    const normalizedValue = normalizeExactTerm(nextValue);
    const matchingEntry = Object.entries(exactTermActions ?? {}).find(
      ([term]) => normalizeExactTerm(term) === normalizedValue,
    );

    if (!matchingEntry) {
      lastExactTerm.current = null;
      return;
    }

    if (lastExactTerm.current !== normalizedValue) {
      lastExactTerm.current = normalizedValue;
      matchingEntry[1]();
    }
  }

  return (
    <div className="reusable-search">
      <label className="reusable-search-label" htmlFor={inputId}>
        {searchLabel}
      </label>
      <div className="reusable-search-input-wrap">
        <input
          id={inputId}
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          aria-describedby={helpId}
        />
        <div className="reusable-search-actions">
          {value && (
            <button
              type="button"
              className="reusable-search-icon-button"
              onClick={() => {
                lastExactTerm.current = null;
                onChange("");
              }}
              aria-label="Clear search"
              title="Clear search"
            >
              <svg className="reusable-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="reusable-search-icon-button"
            onClick={onForMe}
            aria-pressed={forMeActive}
            aria-label="For me"
            title="For me"
          >
            <svg className="reusable-search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </button>
        </div>
      </div>
      <p className="reusable-search-help" id={helpId}>
        {helpText}
      </p>
      <p className="reusable-search-count" aria-live="polite">
        {resultCount} of {totalCount} results
      </p>
    </div>
  );
}
