import { useCallback, type MouseEvent } from "react";

const AMAZON_URL = "https://www.amazon.com/s?k=verona+evans+secret+of+larkin+lake";

function ripple(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget as HTMLElement;
  const r = el.getBoundingClientRect();
  const span = document.createElement("span");
  const size = Math.max(r.width, r.height);
  span.className = "ripple";
  span.style.width = span.style.height = size + "px";
  span.style.left = (e.clientX - r.left - size / 2) + "px";
  span.style.top = (e.clientY - r.top - size / 2) + "px";
  el.appendChild(span);
  setTimeout(() => span.remove(), 700);
}

export function BuyButtons({ large = false }: { large?: boolean }) {
  const cls = "btn" + (large ? " btn-large" : "");
  const onClick = useCallback(ripple, []);
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
      <a
        href={AMAZON_URL}
        target="_blank"
        rel="noreferrer"
        className={ cls + " btn-primary"}
        onClick={onClick}
      >
        🛒 Buy on Amazon
      </a>
      <a href="/read-sample" className={ cls + " btn-secondary"} onClick={onClick}>
        📖 Buy Directly From Author
      </a>
    </div>
  );
}