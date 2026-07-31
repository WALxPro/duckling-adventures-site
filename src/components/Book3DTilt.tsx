import { useRef, useState, type MouseEvent } from "react";
import cover from "../assets/bookcover-front.jpeg";

export function Book3DTilt({ small = false, alt = "The Secret of Larkin Lake by Verona Evans, front cover" }: { small?: boolean; alt?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<{ transform: string }>({ transform: "rotateX(0) rotateY(0)" });
  const isTouch = typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({ transform: `rotateY(${x * 16}deg) rotateX(${-y * 14}deg) translateZ(6px)` });
  };
  const onLeave = () => setStyle({ transform: "rotateX(0) rotateY(0)" });
  const onTouch = () => setStyle({ transform: "scale(1.04)" });
  const onTouchEnd = () => setStyle({ transform: "scale(1)" });

  return (
    <div className="book-3d-wrap">
      <div
        ref={ref}
        className={"book-3d" + (small ? " book-3d-small" : "")}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onTouchStart={onTouch}
        onTouchEnd={onTouchEnd}
      >
        <img src={cover} alt={alt} />
      </div>
    </div>
  );
}