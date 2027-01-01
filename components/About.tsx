import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import about1 from "../public/images/about/about-1.png";
import about2 from "../public/images/about/about-2.png";
import about3 from "../public/images/about/about-3.png";
import about4 from "../public/images/about/about-4.png";
import about5 from "../public/images/about/about-5.png";
import about6 from "../public/images/about/about-6.png";
import about7 from "../public/images/about/about-7.png";
import about8 from "../public/images/about/about-8.png";
import about9 from "../public/images/about/about-9.png";
import about10 from "../public/images/about/about-10.png";
import about11 from "../public/images/about/about-11.png";
import { PixelStars } from "./PixelArt";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    index: "01",
    title: "36 Hours",
    desc: "One unbroken sprint from dusk to final demo.",
  },
  {
    index: "02",
    title: "Mentors",
    desc: "Engineers and founders on the floor all night.",
  },
  {
    index: "03",
    title: "The Stage",
    desc: "Ship a working build and pitch it under the lights.",
  },
];

const STATS = [
  { value: "36", unit: "H", label: "Hours non-stop" },
  { value: "06", unit: "", label: "Tracks to conquer" },
  { value: "17K", unit: "", prefix: "₹", label: "Prize pool" },
  { value: "500", unit: "+", label: "Builders in the room" },
];

const MARQUEE_IMAGES: Array<{
  src: StaticImageData;
  alt: string;
  shape: "is-portrait" | "is-square" | "is-wide";
}> = [
  { src: about1, alt: "Love For Code gallery moment 1", shape: "is-square" },
  { src: about2, alt: "Love For Code gallery moment 2", shape: "is-wide" },
  { src: about3, alt: "Love For Code gallery moment 3", shape: "is-square" },
  { src: about4, alt: "Love For Code gallery moment 4", shape: "is-wide" },
  { src: about5, alt: "Love For Code gallery moment 5", shape: "is-wide" },
  { src: about6, alt: "Love For Code gallery moment 6", shape: "is-wide" },
  { src: about7, alt: "Love For Code gallery moment 7", shape: "is-portrait" },
  { src: about8, alt: "Love For Code gallery moment 8", shape: "is-portrait" },
  { src: about9, alt: "Love For Code gallery moment 9", shape: "is-portrait" },
  { src: about10, alt: "Love For Code gallery moment 10", shape: "is-wide" },
  { src: about11, alt: "Love For Code gallery moment 11", shape: "is-wide" },
];

export function About() {
  return (
    <section
      className="band band-dark pixel-section pixel-about"
      id="about"
    >
      <PixelStars />
      <div className="wrap">
        <Reveal className="about-head">
          <span className="label pixel-kicker">
            <span className="label-dot" /> 06 — The Story
          </span>
          <h2 className="h2 pixel-section-title" style={{ marginTop: 18 }}>
            <span className="px-title-line px-title-gold">We come alive</span>{" "}
            <span className="px-title-line px-title-pink">after midnight.</span>
          </h2>
        </Reveal>

        <div className="about-split">
          <Reveal className="about-copy-col" delay={80}>
            <p className="lead">
              Zero Hour is the flagship hackathon by Web &amp; Coding Club, NIT
              Patna.
            </p>
            <p className="body-copy">
              Thirty-six hours of building, breaking and rebuilding until the
              final demo.
            </p>
            <Link href="/register" className="lnk" style={{ alignSelf: "flex-start", marginTop: 6 }}>
              Join the second edition <ArrowUpRight size={16} />
            </Link>

            <div className="about-pillars">
              {PILLARS.map((pillar) => (
                <div className="pillar" key={pillar.index}>
                  <small>{pillar.index}</small>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="about-stats-col" delay={140}>
            <div className="stat-matrix">
              {STATS.map((stat) => (
                <div className="stat-cell" key={stat.label}>
                  <div className="stat-num">
                    {stat.prefix ? <em>{stat.prefix}</em> : null}
                    {stat.value}
                    {stat.unit ? <em>{stat.unit}</em> : null}
                  </div>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed horizontal photo strip marquee (pauses on hover) */}
      <div className="about-marquee-wrap" aria-label="Event atmosphere gallery">
        <div className="about-marquee-track">
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => {
            const isDuplicate = i >= MARQUEE_IMAGES.length;
            return (
              <div
                className={`marquee-tile ${img.shape}`}
                key={`${img.src.src}-${i}`}
                aria-hidden={isDuplicate || undefined}
              >
                <Image
                  src={img.src}
                  alt={isDuplicate ? "" : img.alt}
                  fill
                  placeholder="blur"
                  quality={90}
                  sizes="(max-width: 768px) 85vw, 580px"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
