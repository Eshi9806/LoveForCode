"use client";

import { CalendarPlus, Download } from "lucide-react";
import {
  buildGoogleCalendarUrl,
  downloadIcsBundle,
  downloadIcsEvent,
  type CalendarEventInput,
} from "@/lib/calendar";
import type { TimelineItem } from "@/lib/data";

function toCalendarEvent(item: TimelineItem): CalendarEventInput {
  return {
    title: `Love For Code 2.0 — ${item.title}`,
    description: `${item.phase}: ${item.desc}`,
    start: item.calendarStart,
    end: item.calendarEnd,
    allDay: item.allDay,
  };
}

export function TimelineCalendarBar({ items }: { items: TimelineItem[] }) {
  const calendarEvents = items.map(toCalendarEvent);
  const hackathon = items.find((i) => i.phase === "Phase 04") ?? items[0];
  const googleUrl = buildGoogleCalendarUrl(toCalendarEvent(hackathon));

  return (
    <div className="timeline-cal-bar">
      <a
        href={googleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="timeline-cal-btn is-primary"
      >
        <CalendarPlus size={14} strokeWidth={2.2} aria-hidden="true" />
        Add to Google Cal
      </a>
      <button
        type="button"
        className="timeline-cal-btn"
        onClick={() => downloadIcsBundle(calendarEvents)}
      >
        <Download size={14} strokeWidth={2.2} aria-hidden="true" />
        Save all dates (.ics)
      </button>
    </div>
  );
}

export function PhaseCalendarButtons({
  event,
  compact = false,
}: {
  event: {
    phase: string;
    title: string;
    desc: string;
    calendarStart?: string;
    calendarEnd?: string;
    allDay?: boolean;
  };
  compact?: boolean;
}) {
  if (!event.calendarStart || !event.calendarEnd) return null;

  const calEvent: CalendarEventInput = {
    title: `Love For Code 2.0 — ${event.title}`,
    description: `${event.phase}: ${event.desc}`,
    start: event.calendarStart,
    end: event.calendarEnd,
    allDay: event.allDay,
  };

  return (
    <div className={`helix-cal-actions${compact ? " is-compact" : ""}`}>
      <a
        href={buildGoogleCalendarUrl(calEvent)}
        target="_blank"
        rel="noopener noreferrer"
        className="helix-cal-btn"
      >
        <CalendarPlus size={12} strokeWidth={2.2} aria-hidden="true" />
        Google Cal
      </a>
      <button
        type="button"
        className="helix-cal-btn"
        onClick={() => downloadIcsEvent(calEvent)}
      >
        <Download size={12} strokeWidth={2.2} aria-hidden="true" />
        .ics
      </button>
    </div>
  );
}
