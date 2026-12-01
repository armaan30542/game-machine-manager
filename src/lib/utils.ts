import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Longest location name shown in a table. Some names carry a full street
 * address, which made tables wider than the page; the full name is on the
 * location's own page and in the cell's tooltip.
 */
export const LOCATION_NAME_MAX = 25

/** A name cut to `max` characters, ending in an ellipsis when it was cut. */
export function shortName(
  name: string | null | undefined,
  max: number = LOCATION_NAME_MAX
): string {
  const text = (name ?? "").trim()
  return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text
}

const THIS_YEAR = new Date().getFullYear()

function toDate(iso: string): Date {
  // A bare date is read at midday so it cannot slip a day in any time zone.
  return new Date(iso.length === 10 ? iso + "T12:00:00" : iso)
}

/** "Nov 1"; the year is added ("Nov 1 '25") only when it is not this year. */
export function shortDay(iso: string | null | undefined): string {
  if (!iso) return "–"
  const d = toDate(iso)
  if (Number.isNaN(d.getTime())) return iso
  const text = d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  return d.getFullYear() === THIS_YEAR
    ? text
    : `${text} '${String(d.getFullYear()).slice(-2)}`
}

/** "Nov 1 – Nov 23" */
export function shortPeriod(
  start: string | null | undefined,
  end: string | null | undefined
): string {
  return `${shortDay(start)} – ${shortDay(end)}`
}

/** "Dec 1, 12:45 PM" */
export function shortDateTime(iso: string | null | undefined): string {
  if (!iso) return "–"
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    ...(d.getFullYear() === THIS_YEAR ? {} : { year: "2-digit" }),
  })
}
