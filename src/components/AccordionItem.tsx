import { useState, type ReactNode } from "react";

export function AccordionItem({ q, children }: { q: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={"acc-item" + (open ? " open" : "")}>
      <button className="acc-btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <span className="acc-icon">+</span>
      </button>
      <div className="acc-body">
        <div className="acc-body-inner">{children}</div>
      </div>
    </div>
  );
}