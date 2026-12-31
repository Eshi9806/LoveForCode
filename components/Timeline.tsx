import { TIMELINE } from "@/lib/data";
import { TimelineCalendarBar } from "./CalendarButtons";
import { HelixTimelineMount } from "./HelixTimelineMount";
import type { HelixTimelineEvent } from "./HelixTimeline";
import { PixelStars } from "./PixelArt";
import { Reveal } from "./Reveal";
import { TimelineClock } from "./TimelineClock";

// Pre-cropped 1024x384 WebP textures for the WebGL helix panels (see public/images/helix)
const PHASE_IMAGES = [
  "/images/helix/poster-lfc.webp",
  "/images/helix/theme-time.webp",
  "/images/helix/theme-agents.webp",
  "/images/helix/theme-shadow.webp",
  "/images/helix/about-crowd.webp",
  "/images/helix/about-hall.webp",
];

const HELIX_EVENTS: HelixTimelineEvent[] = TIMELINE.map((item, idx) => ({
  id: item.phase,
  phase: item.phase,
  date: item.date,
  title: item.title,
  desc: item.desc,
  image: PHASE_IMAGES[idx % PHASE_IMAGES.length],
  calendarStart: item.calendarStart,
  calendarEnd: item.calendarEnd,
  allDay: item.allDay,
}));

export function Timeline() {
  return (
    <section
      className="band band-dark timeline-helix-section pixel-section pixel-timeline"
      id="timeline"
    >
      <PixelStars />
      <div className="wrap">
        <div className="timeline-head">
          <Reveal className="timeline-head-left">
            <span className="label pixel-kicker">
              <span className="label-dot" /> 04 — The Countdown
            </span>
            <h2 className="h2 pixel-section-title" style={{ marginTop: 18 }}>
              <span className="px-title-line px-title-gold">The road to</span>{" "}
              <span className="px-title-line px-title-pink">zero hour.</span>
            </h2>
          </Reveal>
          <Reveal className="timeline-head-right" delay={100}>
            <p className="body-copy">
              From first sign-up to the final spotlight at NIT Patna.
            </p>
            <TimelineCalendarBar items={TIMELINE} />
          </Reveal>
        </div>

        {/* 5-Column Vertical-Hairline Live Clock Strip */}
        <TimelineClock />
      </div>

      {/* 3D Cylindrical Helix Ribbon Timeline (lazy-mounted near the viewport) */}
      <HelixTimelineMount events={HELIX_EVENTS} />
    </section>
  );
}
