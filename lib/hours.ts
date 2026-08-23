export const studioHours = {
  confirmed: false,
  timezone: "America/Los_Angeles",
  openDays: [2, 3, 4, 5, 6] as const,
  openHour: 9,
  closeHour: 18,
  summary: "Tuesday to Saturday, 9–6",
  closedSummary: "Closed Sunday and Monday",
} as const;

export const timeWindows = [
  { id: "morning", label: "Morning (9–12)" },
  { id: "afternoon", label: "Afternoon (12–6)" },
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
