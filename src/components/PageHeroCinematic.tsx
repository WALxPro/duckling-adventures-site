import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ParticleCanvas } from "./ParticleCanvas";
import scene1 from "../assets/hero-scene-1.jpg";
import scene2 from "../assets/hero-scene-2.jpg";
import scene3 from "../assets/hero-scene-3.jpg";
import characters from "../assets/hero-characters.png";
import bookCover from "../assets/bookcover-front.jpeg";
import mapImg from "../assets/hero-map.png";

type Variant = "book" | "cast" | "sample" | "faq" | "contact";

const SCENE_BY_VARIANT: Record<Variant, string[]> = {
  book: [scene1, scene2, scene3],
  cast: [scene3, scene1, scene2],
  sample: [scene2, scene1, scene3],
  faq: [scene1, scene3, scene2],
  contact: [scene2, scene3, scene1],
};

interface Props {
  variant: Variant;
  eyebrow: string;
  title: ReactNode;
  tagline?: string;
  paw?: string;
  children?: ReactNode;
}

export function PageHeroCinematic({ variant, eyebrow, title, tagline, paw = "🐾", children }: Props) {
  const slides = SCENE_BY_VARIANT[variant];
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  const isTouch =
    typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;

  useEffect(() => {
    const t = setTimeout(() => setSlide((s) => (s + 1) % slides.length), 7500);
    return () => clearTimeout(t);
  }, [slide, slides.length]);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (isTouch) return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setM({
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    });
  };
  const onLeave = () => setM({ x: 0, y: 0 });
  const px = (d: number, dy = d) =>
    `translate3d(${m.x * d}px, ${m.y * dy}px, 0)`;

  return (
    <section
      ref={heroRef}
      className={`hero-cine ph-hero ph-${variant}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="hc-sky" aria-hidden>
        <div className="hc-cloud hc-cloud-1" />
        <div className="hc-cloud hc-cloud-2" />
        <div className="hc-cloud hc-cloud-3" />
      </div>

      <div className="hc-slides" aria-hidden>
        {slides.map((src, i) => (
          <div
            key={i}
            className={"hc-slide" + (slide === i ? " active" : "")}
            style={{ backgroundImage: `url(${src})`, transform: px(-10) }}
          />
        ))}
        <div className="hc-vignette" />
      </div>

      <div className="hc-rays" aria-hidden />
      <div className="hc-mist" aria-hidden />
      <div className="hc-canopy hc-canopy-left" aria-hidden style={{ transform: px(20, 10) }} />
      <div className="hc-canopy hc-canopy-right" aria-hidden style={{ transform: px(20, 10) }} />

      <ParticleCanvas density={100} />

      {/* Variant prop */}
      {variant === "book" && (
        <div className="ph-prop ph-prop-book" style={{ transform: px(24, 12) }} aria-hidden>
          <img src={bookCover} alt="" />
          <div className="ph-sparkle ph-sp-1">✦</div>
          <div className="ph-sparkle ph-sp-2">✧</div>
          <div className="ph-sparkle ph-sp-3">✦</div>
        </div>
      )}
      {variant === "cast" && (
        <img
          className="ph-prop ph-prop-cast"
          src={characters}
          alt="Darby Duck, Carl the Cat, and Melvin the Monkey"
          style={{ transform: px(28, 14) }}
        />
      )}
      {variant === "sample" && (
        <div className="ph-prop ph-prop-scroll" style={{ transform: px(20, 10) }} aria-hidden>
          <img src={mapImg} alt="" className="ph-scroll-map" />
          <div className="ph-scroll-page">
            <div className="ph-scroll-lines" />
            <div className="ph-quill">🖋️</div>
          </div>
        </div>
      )}
      {variant === "faq" && (
        <div className="ph-prop ph-prop-faq" aria-hidden>
          <div className="ph-q ph-q-1" style={{ transform: px(30, 18) }}>?</div>
          <div className="ph-q ph-q-2" style={{ transform: px(-24, 14) }}>?</div>
          <div className="ph-q ph-q-3" style={{ transform: px(20, -10) }}>?</div>
          <div className="ph-q ph-q-4" style={{ transform: px(-18, -8) }}>?</div>
        </div>
      )}
      {variant === "contact" && (
        <div className="ph-prop ph-prop-contact" aria-hidden>
          <div className="ph-plane" style={{ transform: px(30, 14) }}>✈</div>
          <div className="ph-letter" style={{ transform: px(-22, 10) }}>
            <span>✉</span>
          </div>
          <div className="ph-heart ph-h-1">❤</div>
          <div className="ph-heart ph-h-2">❤</div>
        </div>
      )}

      <div className="hc-content" style={{ transform: px(-6, -3) }}>
        <div className="hc-eyebrow">{eyebrow}</div>

        <div className="hc-sign-wrap">
          <div className="hc-sign">
            <span className="hc-sign-paw" aria-hidden>{paw}</span>
            <span className="hc-sign-vine hc-sign-vine-tl" aria-hidden>🌿</span>
            <span className="hc-sign-vine hc-sign-vine-br" aria-hidden>🌿</span>
            <h1 className="hc-title">{title}</h1>
          </div>
          <img className="hc-map" src={mapImg} alt="" aria-hidden />
        </div>

        {tagline && <p className="hc-tagline">{tagline}</p>}
        {children && <div className="hc-buttons">{children}</div>}
      </div>

      <div className="hc-scroll" aria-hidden>{paw}</div>
    </section>
  );
}