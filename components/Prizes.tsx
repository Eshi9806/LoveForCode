"use client";

import { useState } from "react";
import { PixelIcon, PixelStars } from "./PixelArt";
import { Reveal } from "./Reveal";

type PrizeItem = {
  rank: string;
  place: string;
  amount: string;
  note: string;
  winner: boolean;
  tone: "crimson" | "gold" | "paper";
};

const PODIUM: PrizeItem[] = [
  {
    rank: "02",
    place: "First Runner-Up",
    amount: "₹5,000",
    note: "A breath behind the champion.",
    winner: false,
    tone: "crimson",
  },
  {
    rank: "01",
    place: "Champion",
    amount: "₹7,000",
    note: "The last team standing.",
    winner: true,
    tone: "gold",
  },
  {
    rank: "03",
    place: "Second Runner-Up",
    amount: "₹3,000",
    note: "On the podium, under the lights.",
    winner: false,
    tone: "paper",
  },
];

// Display Champion first when stacked on mobile
const MOBILE_ORDER = [PODIUM[1], PODIUM[0], PODIUM[2]];

export function Prizes() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="band band-dark pixel-section pixel-prizes" id="prizes">
      <PixelStars />
      <div className="wrap">
        <div className="prizes-head">
          <Reveal className="prizes-head-left">
            <span className="label pixel-kicker">
              <span className="label-dot" /> 03 — The Spoils
            </span>
            <h2 className="h2 pixel-section-title" style={{ marginTop: 18 }}>
              <span className="px-title-line px-title-gold">The night</span>{" "}
              <span className="px-title-line px-title-pink">pays off.</span>
            </h2>
          </Reveal>
          <Reveal className="prizes-total" delay={100}>
            <div className="prizes-total-num">
              <em>₹</em>17,000
            </div>
            <span className="pixel-prizes-total-label">
              <PixelIcon name="trophy" className="pixel-prizes-total-icon" />
              Total prize pool
            </span>
          </Reveal>
        </div>

        {/* Desktop: Pixel podium blocks */}
        <Reveal delay={100} y={28}>
          <div
            className="pixel-podium"
            role="list"
            aria-label="Hackathon podium prizes"
            onMouseLeave={() => setHovered(null)}
          >
            {PODIUM.map((prize) => {
              const isActive = hovered === prize.rank;
              return (
                <article
                  key={prize.rank}
                  role="listitem"
                  data-rank={prize.rank}
                  className={`pixel-prize-card prize-tone--${prize.tone} ${
                    prize.winner ? "is-winner" : ""
                  } ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setHovered(prize.rank)}
                >
                  <div className="pixel-prize-top">
                    <span className="pixel-prize-rank">Rank / {prize.rank}</span>
                    {prize.winner ? (
                      <span className="pixel-prize-badge">Champion</span>
                    ) : null}
                  </div>
                  <p className="pixel-prize-place">{prize.place}</p>
                  <p className="pixel-prize-amount">{prize.amount}</p>
                  <p className="pixel-prize-note">{prize.note}</p>
                </article>
              );
            })}
          </div>

          {/* Mobile: Stacked pixel podium */}
          <div className="pixel-prize-stack" aria-label="Hackathon podium prizes">
            {MOBILE_ORDER.map((prize) => (
              <article
                key={prize.rank}
                data-rank={prize.rank}
                className={`pixel-prize-card pixel-prize-card--stack prize-tone--${prize.tone} ${
                  prize.winner ? "is-winner" : ""
                }`}
              >
                <div className="pixel-prize-top">
                  <span className="pixel-prize-rank">Rank / {prize.rank}</span>
                  {prize.winner ? (
                    <span className="pixel-prize-badge">Champion</span>
                  ) : null}
                </div>
                <p className="pixel-prize-place">{prize.place}</p>
                <p className="pixel-prize-amount">{prize.amount}</p>
                <p className="pixel-prize-note">{prize.note}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="pixel-prize-best">
            <div>
              <span className="label pixel-kicker">Special award</span>
              <h3 className="h3 pixel-prize-best-title">Best 1st Year Team</h3>
            </div>
            <p className="pixel-prize-best-amount">₹2,000</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
