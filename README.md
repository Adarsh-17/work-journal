# work-journal
A lightweight journaling app for tracking daily wins and shipped work.

## Goal
Build a simple, fast, browser-only app to log daily wins and shipped work. 
Currently, all data will be stored in browser storage, with backend sync planned for a future version.

## What to Track
Each daily entry ([Date]) captures five sections:
1. Feature Header & Direct Link
	• [Tasks / Tests / Bugs] – Description of the work done.
2. Reusable Code Added
	• Components, helpers, or custom hooks created.
3. Production Bugs Resolved
	• Fixes shipped to production and their impact.
4. Highlight of the Day
	• Key win, breakthrough, or takeaway from the day.
5. Review
	• Quick end-of-day reflection, blockers, or follow-ups.

## Data Storage
Entries are stored in the browser using IndexedDB (no backend yet).
- **Database:** `work-journal-db` (version 1)
- **Object store:** `entries`
- **Key:** local date as `YYYY-MM-DD` (for example `2026-12-31`)
- **Value:** one `JournalEntry` object per day

One entry per day: saving to an existing date overwrites it (`put`).

```json
"2026-12-31": {
  "features": [
    { "title": "Offline data layer", "link": "https://...",
      "items": [{ "type": "task", "description": "Built write/read" }] }
  ],
  "reusableCode": [{ "kind": "helper", "name": "openDatabaseConnection" }],
  "productionBugs": [],
  "highlight": "...",
  "review": "..."
}
```

The full type definitions are in [`src/types.ts`](src/types.ts).

### Data layer API (`src/data/db.ts`)

- `read(day)`: returns the entry for a date, or `undefined`
- `write(day, entry)`: creates or overwrites the entry for a date
- `readAll()`: returns all entries as `{ [day]: JournalEntry }`


