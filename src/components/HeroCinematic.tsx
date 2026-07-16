import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ParticleCanvas } from "./ParticleCanvas";
import { BuyButtons } from "./BuyButtons";
import scene1 from "../assets/hero-scene-1.jpg";
import scene2 from "../assets/hero-scene-2.jpg";
import scene3 from "../assets/hero-scene-3.jpg";
import characters from "../assets/hero-characters.png";
import mapImg from "../assets/hero-map.png";

const SLIDES = [scene1, scene2, scene3];
const SLIDE_DURATIONS = [8000, 6500, 6500];

export function HeroCinematic() {
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const isTouch =
    typeof window !== "undefined" &&
    matchMedia("(pointer: coarse)").matches;

  useEffect(() => {
    const t = setTimeout(
      () => setSlide((s) => (s + 1) % SLIDES.length),
      SLIDE_DURATIONS[slide],
    );
    return () => clearTimeout(t);
  }, [slide]);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (isTouch) return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setMouse({ x, y });
  };
  const onLeave = () => setMouse({ x: 0, y: 0 });

  const px = (d: number) => `translate3d(${mouse.x * d}px, ${mouse.y * d}px, 0)`;

  return (
    <section
      ref={heroRef}
      className="hero-cine"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Sky layer with drifting clouds */}
      <div className="hc-sky" aria-hidden>
        <div className="hc-cloud hc-cloud-1" />
        <div className="hc-cloud hc-cloud-2" />
        <div className="hc-cloud hc-cloud-3" />
      </div>

      {/* Crossfading scene slides */}
      <div className="hc-slides" aria-hidden>
        {SLIDES.map((src, i) => (
          <div
            key={i}
            className={"hc-slide" + (slide === i ? " active" : "")}
            style={{
              backgroundImage: `url(${src})`,
              transform: px(i === 0 ? -12 : -8),
            }}
          />
        ))}
        <div className="hc-vignette" />
      </div>

      {/* Sun rays sweeping */}
      <div className="hc-rays" aria-hidden />

      {/* Waterfall mist glow (right) */}
      <div className="hc-mist" aria-hidden />

      {/* Jungle canopy silhouettes */}
      <div
        className="hc-canopy hc-canopy-left"
        aria-hidden
        style={{ transform: `translate3d(${mouse.x * 20}px, ${mouse.y * 10}px, 0)` }}
      />
      <div
        className="hc-canopy hc-canopy-right"
        aria-hidden
        style={{ transform: `translate3d(${mouse.x * 20}px, ${mouse.y * 10}px, 0)` }}
      />

      {/* Particles */}
      <ParticleCanvas density={120} />

      {/* Foreground characters */}
      <img
        className="hc-characters"
        src={characters}
        alt="Darby Duck, Carl the Cat, and Melvin the Monkey standing together"
        style={{ transform: `translate3d(${mouse.x * 30}px, ${mouse.y * 14}px, 0)` }}
      />

      {/* Text + sign block */}
      <div className="hc-content">
        <div className="hc-eyebrow">Adventures of Darby Duck and Friends</div>

        <div className="hc-sign-wrap">
          <div className="hc-sign">
            <span className="hc-sign-paw" aria-hidden>🐾</span>
            <span className="hc-sign-vine hc-sign-vine-tl" aria-hidden>🌿</span>
            <span className="hc-sign-vine hc-sign-vine-br" aria-hidden>🌿</span>
            <h1 className="hc-title">
              THE SECRET OF<br />LARKIN LAKE
            </h1>
          </div>
          <img className="hc-map" src={mapImg} alt="" aria-hidden />
        </div>

        <p className="hc-tagline">
          "The greatest treasure isn't gold. It's friendship, courage, and the adventures shared along the way."
        </p>
        <div className="hc-author">by VERONA EVANS</div>

        <div className="hc-buttons">
          <BuyButtons large />
        </div>
      </div>

      {/* Slide indicators (compass points) */}
      <div className="hc-dots" aria-hidden>
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={"hc-dot" + (slide === i ? " active" : "")}
            onClick={() => setSlide(i)}
            aria-label={`Scene ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="hc-scroll" aria-hidden>🐾</div>
    </section>
  );
}