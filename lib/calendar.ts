export type CalendarEventInput = {
  title: string;
  description: string;
  location?: string;
  start: string; // YYYY-MM-DD (all-day) or ISO timestamp with offset
  end: string;   // YYYY-MM-DD (exclusive all-day) or ISO timestamp with offset
  allDay?: boolean;
};

const DEFAULT_LOCATION = "NIT Patna, Ashok Rajpath, Patna, Bihar 800005";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toUtcCompact(iso: string): string {
  const d = new Date(iso);
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

function toDateCompact(ymd: string): string {
  return ymd.replaceAll("-", "");
}

function escapeIcsText(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replace(/\r?\n/g, "\\n");
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "event"
  );
}

function buildVEvent(event: CalendarEventInput, uidSuffix: string): string {
  const stamp = toUtcCompact(new Date().toISOString());
  const dtStart = event.allDay
    ? `DTSTART;VALUE=DATE:${toDateCompact(event.start)}`
    : `DTSTART:${toUtcCompact(event.start)}`;
  const dtEnd = event.allDay
    ? `DTEND;VALUE=DATE:${toDateCompact(event.end)}`
    : `DTEND:${toUtcCompact(event.end)}`;

  return [
    "BEGIN:VEVENT",
    `UID:${uidSuffix}@loveforcode.in`,
    `DTSTAMP:${stamp}`,
    dtStart,
    dtEnd,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location ?? DEFAULT_LOCATION)}`,
    "END:VEVENT",
  ].join("\r\n");
}

function triggerDownload(filename: string, contents: string) {
  const blob = new Blob([contents], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const dates = event.allDay
    ? `${toDateCompact(event.start)}/${toDateCompact(event.end)}`
    : `${toUtcCompact(event.start)}/${toUtcCompact(event.end)}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates,
    details: event.description,
    location: event.location ?? DEFAULT_LOCATION,
    ctz: "Asia/Kolkata",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsEvent(event: CalendarEventInput, filename?: string) {
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Love For Code 2.0//Zero Hour NIT Patna//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    buildVEvent(event, slugify(event.title)),
    "END:VCALENDAR",
  ].join("\r\n");

  triggerDownload(filename ?? `${slugify(event.title)}.ics`, `${body}\r\n`);
}

export function downloadIcsBundle(
  events: CalendarEventInput[],
  filename = "love-for-code-2-0-schedule.ics"
) {
  const vevents = events.map((ev, idx) =>
    buildVEvent(ev, `${idx + 1}-${slugify(ev.title)}`)
  );
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Love For Code 2.0//Zero Hour NIT Patna//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Love For Code 2.0 — Zero Hour",
    "X-WR-TIMEZONE:Asia/Kolkata",
    ...vevents,
    "END:VCALENDAR",
  ].join("\r\n");

  triggerDownload(filename, `${body}\r\n`);
}
