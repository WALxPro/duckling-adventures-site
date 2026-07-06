const PLATFORMS: Array<{ name: string; icon: string }> = [
  { name: "Amazon Kindle", icon: "📱" },
  { name: "Barnes and Noble", icon: "📚" },
  { name: "Apple Books", icon: "" },
  { name: "Kobo", icon: "📖" },
  { name: "Google Play Books", icon: "▶" },
  { name: "Paperback Edition", icon: "📕" },
];

export function PlatformTicker() {
  const items = [...PLATFORMS, ...PLATFORMS];
  return (
    <div className="ticker-wrap" aria-label="Where to buy the book">
      <div className="ticker">
        {items.map((p, i) => (
          <div key={i} className="ticker-pill">
            <span className="icon" aria-hidden>{p.icon}</span>
            <span>{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}