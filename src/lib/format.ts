const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })

/** 816000 → "816K", 1000000 → "1M". */
export const formatViews = (views: number): string => compact.format(views)

/** "2026-12-09" → "9 Dec 2026". Parsed as UTC so the day never shifts with the viewer's timezone. */
export const formatDate = (isoDate: string): string =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
