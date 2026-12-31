"use client";

import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { FAQS } from "@/lib/data";
import { PixelStars } from "./PixelArt";
import { Reveal } from "./Reveal";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="band band-dark pixel-section pixel-faq" id="faq">
      <PixelStars />
      <div className="wrap">
        <div className="faq-head">
          <Reveal className="faq-head-left">
            <span className="label pixel-kicker">
              <span className="label-dot" /> 08 — The FAQ
            </span>
            <h2 className="h2 pixel-section-title" style={{ marginTop: 18 }}>
              <span className="px-title-line px-title-gold">Got questions?</span>{" "}
              <span className="px-title-line px-title-pink">We got answers.</span>
            </h2>
          </Reveal>
          <Reveal className="faq-head-right" delay={100}>
            <p className="body-copy">
              Everything you need to know before the 36-hour clock starts at NIT
              Patna.
            </p>
          </Reveal>
        </div>

        <Reveal delay={110} y={24}>
          <div className="faq-list" role="region" aria-label="Frequently asked questions">
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <article
                  key={item.id}
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                >
                  <h3 className="faq-heading">
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span className="faq-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="faq-q-wrap">
                        <span className="faq-tag">{item.tag}</span>
                        <span className="faq-q">{item.q}</span>
                      </span>
                      <span className="faq-icon" aria-hidden="true">
                        <Plus size={18} strokeWidth={2.5} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-a">{item.a}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={130}>
          <div className="faq-cta">
            <p className="faq-cta-copy">
              Still wondering about something? Drop us a line before zero hour.
            </p>
            <a
              href="mailto:hello@loveforcode.in?subject=Love%20For%20Code%202.0%20Question"
              className="faq-cta-link"
            >
              Ask the team
              <ArrowRight size={15} strokeWidth={2.2} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
