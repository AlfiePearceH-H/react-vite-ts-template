# Reusable search

This folder contains a controlled React search field and a Fuse.js helper for
tokenized fuzzy matching across multiple fields. Copy the folder into a React
application, install `fuse.js`, and import the component and stylesheet from
this folder. React is a peer dependency.

## Connect it to your data

The parent owns the query and the "For me" state. Choose the fields to search
using Fuse.js key paths; every query token must match somewhere in those fields.
The defaults match the dashboard search: tokenized AND matching, a `0.3` fuzzy
threshold, and `ignoreLocation: true`.

```tsx
import { useMemo, useState } from "react";
import Search from "./search/Search";
import { createTokenizedFuzzySearch } from "./search/fuzzySearch";

type RecordItem = {
  name: string;
  email: string;
  address: { city: string };
  owner: string;
};

function RecordList({ records, currentUser }: { records: RecordItem[]; currentUser: string }) {
  const [query, setQuery] = useState("");
  const [forMeOnly, setForMeOnly] = useState(false);

  const fuse = useMemo(
    () => createTokenizedFuzzySearch(records, ["name", "email", "address.city"]),
    [records],
  );
  const results = useMemo(() => {
    const matches = query.trim() ? fuse.search(query).map(({ item }) => item) : records;
    return forMeOnly ? matches.filter((record) => record.owner === currentUser) : matches;
  }, [currentUser, forMeOnly, fuse, query, records]);

  return (
    <>
      <Search
        value={query}
        onChange={setQuery}
        resultCount={results.length}
        totalCount={records.length}
        onForMe={() => setForMeOnly((active) => !active)}
        forMeActive={forMeOnly}
      />
      {/* Render results here. */}
    </>
  );
}
```

`keys` accepts the same string key paths as Fuse.js, so include each field you
want searchable (including nested paths such as `"address.city"`). Keep
application-specific filtering, permissions, and result rendering in the
parent component.

## Clear and "For me"

The clear icon is shown while the query is non-empty and calls `onChange("")`.
The "For me" icon calls `onForMe`; `forMeActive` controls its pressed state.
Implement the ownership rule in the parent and pass the resulting state back to
the component.

## Exact-term actions

Pass `exactTermActions` as a map from a complete search term to a callback. The
callback runs when the full trimmed query equals that term, ignoring letter
case; it does not run for partial matches such as `"reporting"` or
`"monthly report"`. It runs once while the query remains on that term, and can
run again after the query changes and returns to it. `onChange` still receives
the query as usual.

```tsx
<Search
  value={query}
  onChange={setQuery}
  resultCount={results.length}
  totalCount={records.length}
  onForMe={toggleForMe}
  forMeActive={forMeOnly}
  exactTermActions={{
    report: () => navigate("/report"),
  }}
/>
```

The example runs `navigate("/report")` when the user enters exactly `report`
(for example, `Report` also matches). Use a callback to open a view, run a
command, or perform any other application action.
