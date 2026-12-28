import Link from "next/link";
import { PixelCat, PixelCloud, PixelHeart, PixelSparkle } from "@/components/PixelArt";

export default function NotFound() {
  return (
    <main className="register-page pixel-register">
      <div className="px-register-bg" aria-hidden="true">
        <PixelCloud className="px-register-cloud px-register-cloud--1" />
        <PixelCloud className="px-register-cloud px-register-cloud--2" flip />
        <PixelHeart className="px-register-heart" />
        <PixelSparkle className="px-register-spark px-register-spark--1" />
        <PixelSparkle className="px-register-spark px-register-spark--3" />
      </div>
      <div className="wrap px-register-inner">
        <div className="px-notfound">
          <span className="label px-register-kicker">
            <span className="label-dot" /> 404 · Lost signal
          </span>
          <h1 className="h1 px-register-title">
            <span className="px-register-title-line px-register-title-line--gold">
              Lost in
            </span>
            <span className="px-register-title-line px-register-title-line--pink">
              the dark.
            </span>
            <PixelCat className="px-register-cat" />
          </h1>
          <p className="body-copy px-register-lead">
            This page doesn&apos;t exist — but your next build still can. Head
            back to the landing page or grab your team&apos;s spot.
          </p>
          <div className="px-notfound-actions">
            <Link href="/" className="pixel-hero-cta">
              Back to home
              <span className="pixel-btn-arrow" aria-hidden="true" />
            </Link>
            <Link href="/register" className="px-notfound-ghost">
              Register your team
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
