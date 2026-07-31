import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ParticleCanvas } from "./ParticleCanvas";
import scene from "../assets/author-hero-scene.jpg";
import portrait from "../assets/author-photo-2.jpg";
import portrait2 from "../assets/author-photo.jpeg";

export function AuthorHeroCinematic() {
  const ref = useRef<HTMLElement | null>(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  const isTouch =
    typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (isTouch) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setM({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  };
  const onLeave = () => setM({ x: 0, y: 0 });
  const tr = (d: number, dy = d) =>
    `translate3d(${m.x * d}px, ${m.y * dy}px, 0)`;

  useEffect(() => {
    document.body.classList.add("has-author-hero");
    return () => document.body.classList.remove("has-author-hero");
  }, []);

  return (
    <section
      ref={ref}
      className="author-hero"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Scene backdrop */}
      <div
        className="ah-scene"
        aria-hidden
        style={{
          backgroundImage: `url(${scene})`,
          transform: tr(-14, -10),
        }}
      />
      {/* Warm lantern glow, pulsing */}
      <div className="ah-lantern-glow" aria-hidden />
      {/* Sun rays through window */}
      <div className="ah-sunbeam" aria-hidden />
      {/* Vignette + warmth */}
      <div className="ah-vignette" aria-hidden />

      {/* Dust motes / sparkles */}
      <ParticleCanvas density={90} />

      {/* Left: floating portrait cluster */}
      <div
        className="ah-portraits"
        style={{ transform: tr(22, 12) }}
        aria-hidden={false}
      >
        <div className="ah-frame ah-frame-main">
          <img src={portrait} alt="Verona Evans, children's book author" />
          <span className="ah-frame-tape ah-tape-tl" aria-hidden />
          <span className="ah-frame-tape ah-tape-br" aria-hidden />
        </div>
        <div className="ah-frame ah-frame-sub">
          <img src={portrait2} alt="Verona Evans, second portrait" />
          <span className="ah-frame-tape ah-tape-tl" aria-hidden />
        </div>
        <div className="ah-stamp" aria-hidden>
          <span>THE<br/>AUTHOR</span>
        </div>
      </div>

      {/* Right: text content on parchment */}
      <div className="ah-content" style={{ transform: tr(-8, -4) }}>
        <div className="ah-eyebrow">
          <span className="ah-eyebrow-star" aria-hidden>✦</span>
          Meet the Storyteller
          <span className="ah-eyebrow-star" aria-hidden>✦</span>
        </div>

        <div className="ah-sign-wrap">
          <div className="ah-sign">
            <span className="ah-sign-vine ah-sign-vine-tl" aria-hidden>🌿</span>
            <span className="ah-sign-vine ah-sign-vine-br" aria-hidden>🌿</span>
            <h1 className="ah-title">
              VERONA<br/>EVANS
            </h1>
            <div className="ah-underline" aria-hidden />
            <div className="ah-subtitle">Author of The Secret of Larkin Lake</div>
          </div>
        </div>

        <p className="ah-quote">
          "Every story starts with the people you love most."
        </p>

        <div className="ah-meta">
          <div className="ah-chip"><span>🏡</span> Colorado Roots</div>
          <div className="ah-chip"><span>🧵</span> Quilter &amp; Crafter</div>
          <div className="ah-chip"><span>📖</span> 2 Books Published</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="ah-scroll" aria-hidden>🐾</div>
    </section>
  );
}