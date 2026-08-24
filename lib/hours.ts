export const studioHours = {
  confirmed: false,
  timezone: "America/Los_Angeles",
  openDays: [2, 3, 4, 5, 6] as const,
  openHour: 10,
  closeHour: 17.5,
  summary: "Tuesday to Saturday, 10–5:30",
  closedSummary: "Closed Sunday and Monday",
} as const;

/** Start times she actually runs. The last start is 5:30 pm. */
export const timeWindows = [
  { id: "10-00", label: "10:00 am" },
  { id: "12-00", label: "12:00 pm" },
  { id: "13-30", label: "1:30 pm" },
  { id: "14-00", label: "2:00 pm" },
  { id: "15-00", label: "3:00 pm" },
  { id: "16-00", label: "4:00 pm" },
  { id: "16-30", label: "4:30 pm" },
  { id: "17-30", label: "5:30 pm" },
] as const;

export type TimeWindowId = (typeof timeWindows)[number]["id"];

export function todayInStudio(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: studioHours.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function weekdayOfIsoDate(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay();
}

export function isOpenDay(isoDate: string): boolean {
  const weekday = weekdayOfIsoDate(isoDate);
  return (studioHours.openDays as readonly number[]).includes(weekday);
}

export function closedDayMessage(): string {
  const confirmation = studioHours.confirmed
    ? ""
    : " Hours are awaiting confirmation.";
  return `The studio is closed Sunday and Monday. Open ${studioHours.summary}.${confirmation}`;
}
