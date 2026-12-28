import Link from "next/link";
import {
  PixelBuilderLeft,
  PixelBuilderRight,
  PixelCat,
  PixelCloud,
  PixelHeart,
  PixelSparkle,
  PixelSprite,
  PixelTree,
} from "./PixelArt";

const GRASS_ROWS = [
  "..#...#....#...",
  ".###.###..###..",
  "#####.#####.####",
  "..##..###...##.",
];

const HERO_LINKS = [
  { label: "Discover the event", href: "#about", active: true },
  { label: "Explore tracks", href: "#tracks", active: false },
  { label: "View prizes", href: "#prizes", active: false },
  { label: "Check timeline", href: "#timeline", active: false },
];

export function PixelHero() {
  return (
    <section className="pixel-hero" id="top" aria-label="Love For Code 2.0 — Zero Hour">
      {/* Sky, clouds, stars & tree */}
      <div className="pixel-hero-sky" aria-hidden="true">
        <PixelCloud className="pixel-cloud pixel-cloud--1" />
        <PixelCloud className="pixel-cloud pixel-cloud--2" flip />
        <PixelCloud className="pixel-cloud pixel-cloud--3" />
        <PixelCloud className="pixel-cloud pixel-cloud--4" flip />
        <PixelCloud className="pixel-cloud pixel-cloud--5" />
        <PixelCloud className="pixel-cloud pixel-cloud--6" flip />
        <PixelCloud className="pixel-cloud pixel-cloud--7" />
        <PixelCloud className="pixel-cloud pixel-cloud--8" flip />

        <PixelSparkle className="pixel-star pixel-star--1" />
        <PixelSparkle className="pixel-star pixel-star--2" />
        <PixelSparkle className="pixel-star pixel-star--3" />
        <PixelSparkle className="pixel-star pixel-star--4" />
        <PixelSparkle className="pixel-star pixel-star--5" />
        <PixelSparkle className="pixel-star pixel-star--6" />
        <PixelSparkle className="pixel-star pixel-star--7" />
        <PixelSparkle className="pixel-star pixel-star--8" />

        <PixelTree className="pixel-tree" />
      </div>

      {/* Center stack */}
      <div className="pixel-hero-inner">
        <div className="pixel-hero-title-wrap">
          <h1 className="pixel-hero-title" aria-label="Love For Code 2.0">
            <span className="pixel-title-line pixel-title-line--gold" aria-hidden="true">
              Love For
            </span>
            <PixelCat className="pixel-hero-cat" />
            <PixelHeart className="pixel-hero-heart" />
            <span className="pixel-title-line pixel-title-line--pink" aria-hidden="true">
              Code 2.0!
            </span>
          </h1>

          <nav className="pixel-hero-links" aria-label="Explore Love For Code">
            {HERO_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`pixel-hero-link${link.active ? " is-active" : ""}`}
              >
                {link.active ? (
                  <span className="pixel-hero-arrow" aria-hidden="true" />
                ) : null}
                {link.label}
              </a>
            ))}
          </nav>

          <Link href="/register" className="pixel-hero-cta" data-primary-cta="hero">
            Register your team
          </Link>
        </div>
      </div>

      {/* Pixel ground */}
      <div className="pixel-hero-ground" aria-hidden="true">
        <span className="pixel-ground-tile pixel-ground-tile--1" />
        <span className="pixel-ground-tile pixel-ground-tile--2" />
        <span className="pixel-ground-tile pixel-ground-tile--3" />
        <PixelSprite
          rows={GRASS_ROWS}
          palette={{ "#": "#6d2a4f" }}
          className="pixel-grass pixel-grass--1"
        />
        <PixelSprite
          rows={GRASS_ROWS}
          palette={{ "#": "#8e3765" }}
          className="pixel-grass pixel-grass--2"
        />
        <PixelSprite
          rows={GRASS_ROWS}
          palette={{ "#": "#5a2042" }}
          className="pixel-grass pixel-grass--3"
        />
        <PixelSprite
          rows={GRASS_ROWS}
          palette={{ "#": "#8e3765" }}
          className="pixel-grass pixel-grass--4"
        />
        <PixelSprite
          rows={GRASS_ROWS}
          palette={{ "#": "#5a2042" }}
          className="pixel-grass pixel-grass--5"
        />
      </div>

      {/* Builders */}
      <PixelBuilderLeft className="pixel-builder pixel-builder--left" />
      <PixelBuilderRight className="pixel-builder pixel-builder--right" />
    </section>
  );
}
