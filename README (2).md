# TUF Wall Calendar — SWE Summer Intern Task

> Submission for the **takeUforward SWE Summer Intern 2026** evaluation task.  
> Reviewed, debugged, and improved a Wall Calendar component built in vanilla JS and React/TypeScript.

---

## Demo

<!-- Replace this URL with your actual video link after uploading -->
[![Watch the demo](https://img.shields.io/badge/Watch%20Demo-Google%20Drive%20%2F%20YouTube-blue?style=for-the-badge)](YOUR_VIDEO_LINK_HERE)

> **Video walkthrough:** Navigation tour → 5 bug explanations → live fixes demonstrated  
> Length: ~2:30 min

---

## What's in this repo

```
├── wall-calendar-fixed.html   # Standalone vanilla JS calendar — all bugs patched
├── src/
│   ├── components/
│   │   ├── Calendar.tsx       # Fixed: weekday headers, range conflict, out-of-month dimming
│   │   ├── NotesPanel.tsx     # Fixed: per-date localStorage keys
│   │   └── Hero.tsx           # Fixed: props, lazy loading, error fallback
│   └── lib/
│       └── date-utils.ts      # Fixed: locale-aware weekStartsOn option
└── README.md
```

---

## Bugs found and fixed

### Bug 1 — Keyboard navigation fires inside the notes textarea `[HIGH]`

**File:** `wall-calendar-fixed.html` / `Calendar.tsx`

The `keydown` event listener was attached to `document` with no guard. Pressing
the left or right arrow key while typing in the notes textarea would flip the
month — discarding the note in progress.

```js
// Before
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") navigate(-1);
  if (e.key === "ArrowRight") navigate(1);
});

// After — single guard line
document.addEventListener("keydown", e => {
  if (e.target.tagName === "TEXTAREA") return; // fix
  if (e.key === "ArrowLeft") navigate(-1);
  if (e.key === "ArrowRight") navigate(1);
});
```

---

### Bug 2 — Missing weekday header row `[HIGH]`

**File:** `Calendar.tsx`

The 7-column grid rendered day numbers with zero day-of-week labels.
Users had no way to tell which column was Monday vs Sunday.

```tsx
// Added above the days grid
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

<div className="grid grid-cols-7 gap-2 mb-1">
  {WEEKDAYS.map((wd) => (
    <div key={wd} className="text-center text-xs font-medium text-white/40 py-1">
      {wd}
    </div>
  ))}
</div>
```

---

### Bug 3 — Range highlight style conflict `[HIGH]`

**File:** `Calendar.tsx`

`isWithinInterval` from date-fns **includes** the start and end dates.
This caused the start/end cells to receive both `bg-blue-500` (solid) and
`bg-blue-500/30` (tint) simultaneously — the range tint washed out the solid endpoint colour.

```tsx
// Before — endpoints included in range, causing style conflict
const isInRange = startDate && endDate &&
  isWithinInterval(day, { start: startDate, end: endDate });

// After — endpoints explicitly excluded
const isInRange = startDate && endDate &&
  !isSameDay(day, startDate) &&
  !isSameDay(day, endDate) &&
  isWithinInterval(day, { start: startDate, end: endDate });
```

---

### Bug 4 — Out-of-month padding days not distinguished `[HIGH]`

**File:** `Calendar.tsx`

`generateCalendarDays` pads the grid with prev/next month days. These rendered
identically to current-month days — users could click them and get confused.

```tsx
// Added isSameMonth check
const isCurrentMonth = isSameMonth(day, currentDate);

// Applied to each cell
className={!isCurrentMonth ? "text-white/20 cursor-default pointer-events-none" : "cursor-pointer"}
```

---

### Bug 5 — Notes not stored per date `[MEDIUM]`

**File:** `NotesPanel.tsx`

The localStorage key was hardcoded as `"calendar-note"`. Every date selection
read from and wrote to the same slot — the component was completely disconnected
from the calendar's date selection state.

```tsx
// Before — one global key for every date
const key = "calendar-note";

// After — per-date key using format() from date-fns
const storageKey = selectedDate
  ? `calendar-note-${format(selectedDate, "yyyy-MM-dd")}`
  : "calendar-note-global";
```

---

## Improvements added (beyond bug fixes)

| Improvement | File | Detail |
|---|---|---|
| Today button | `Calendar.tsx` | Jumps back to current month — standard calendar UX |
| Hover guard | `Calendar.tsx` | `hover:scale-105` only applied to current-month, non-selected cells |
| Locale-aware week start | `date-utils.ts` | `weekStartsOn` option added (0=Sun, 1=Mon) for i18n |
| Lazy image loading | `Hero.tsx` | Added `loading="lazy"` and `onError` fallback |
| Props on Hero | `Hero.tsx` | `imageUrl`, `title`, `subtitle` props with defaults — component is now reusable |
| rAF hover debounce | `wall-calendar-fixed.html` | Hover re-renders batched via `requestAnimationFrame` |

---

## Navigation features (wall-calendar.html)

| Action | How |
|---|---|
| Next month | Click `›` button |
| Previous month | Click `‹` button |
| Jump to today | Click `Today` button |
| Keyboard navigate | `←` / `→` arrow keys |
| Clear selection | `Escape` key or `✕` button |
| Select single day | Click any date |
| Select date range | Click start date → click end date |
| Add note | Select a day/range → click "Add Note" → Save |
| Dark mode | Click `☽ Dark` / `☀ Light` toggle |

---

## How to run

### Vanilla JS version
```bash
# Just open it in your browser — zero dependencies
open wall-calendar-fixed.html
```

### React version
```bash
npm install
npm run dev
```

Requires Node.js 18+. Uses `date-fns` for date utilities and Tailwind CSS for styling.

---

## Submitted by

**Barkunta Srinivas**  
barkuntasrinivas2025@gmail.com  
[LinkedIn](YOUR_LINKEDIN_HERE) · [Portfolio](YOUR_PORTFOLIO_HERE)
