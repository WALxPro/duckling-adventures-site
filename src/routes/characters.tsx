import { createFileRoute } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { ScrollReveal } from "../components/ScrollReveal";

export const Route = createFileRoute("/characters")({
  head: () => ({
    meta: [
      { title: "Meet Darby Duck and Friends, The Secret of Larkin Lake" },
      { name: "description", content: "Meet Darby Duck, Carl the Cat, Melvin the Monkey, and Sally the Snail, the heart of the Adventures of Darby Duck and Friends series." },
      { property: "og:title", content: "Meet the Characters" },
      { property: "og:description", content: "The animal companions at the heart of The Secret of Larkin Lake." },
    ],
  }),
  component: Characters,
});

const MAIN = [
  {
    emoji: "🦆",
    name: "Darby Duck",
    role: "The Leader",
    quote: "If we stick together, we can find anything.",
    body: "The yellow hatted, blue overalls leader of the group, always curious and optimistic even when things go wrong.",
    facts: ["Favorite thing: a fresh trail to follow", "Personality: brave, warm, endlessly hopeful", "Funniest moment: leading everyone the wrong way at the fork, then laughing about it"],
  },
  {
    emoji: "🐱",
    name: "Carl the Cat",
    role: "The Planner",
    quote: "According to the map, we go that way.",
    body: "The careful planner with the map and the backpack, calm under pressure and quick to think.",
    facts: ["Favorite thing: a well folded map", "Personality: thoughtful, steady, gently stubborn", "Funniest moment: refusing to swim, then belly flopping in anyway"],
  },
  {
    emoji: "🐵",
    name: "Melvin the Monkey",
    role: "The Free Spirit",
    quote: "Watch this. Actually, don't watch this.",
    body: "Playful and impulsive, often the reason their adventures take an unexpected turn, and always the reason everyone laughs afterward.",
    facts: ["Favorite thing: high branches and snacks", "Personality: silly, brave, big hearted", "Funniest moment: waking a sleeping bear by accident"],
  },
  {
    emoji: "🐌",
    name: "Sally the Snail",
    role: "The New Friend",
    quote: "I go slow, but I don't give up.",
    body: "A small, gentle new friend they rescue in the cave, who teaches them that kindness is the biggest kind of strength.",
    facts: ["Favorite thing: quiet mossy corners", "Personality: shy, kind, quietly wise", "Funniest moment: winning a race against Melvin, sort of"],
  },
];

const OTHERS = [
  { emoji: "🐒", name: "Marcus the Monkey" },
  { emoji: "🦁", name: "Leona Lion" },
  { emoji: "🐊", name: "Albert Alligator" },
  { emoji: "🐊", name: "Alice Alligator" },
];

function Characters() {
  return (
    <>
      <section className="hero" style={{ minHeight: "60vh" }}>
        <ParticleCanvas density={60} />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-content">
          <div className="hero-eyebrow">The Cast</div>
          <h1 className="hero-title">Meet Darby Duck and Friends</h1>
          <TrailDivider />
          <p className="hero-tagline">The little band of explorers at the heart of every adventure.</p>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          {MAIN.map((c, i) => (
            <ScrollReveal key={c.name}>
              <div className={"character-block" + (i % 2 === 1 ? " reverse" : "")}>
                <div style={{ textAlign: "center" }}>
                  <div className="character-emoji">{c.emoji}</div>
                  <div className="character-name">{c.name}</div>
                  <div className="character-role">{c.role}</div>
                </div>
                <div className="character-card">
                  <p className="character-quote">"{c.quote}"</p>
                  <p style={{ color: "var(--deep-brown)", lineHeight: 1.7 }}>{c.body}</p>
                  <ul className="fun-facts">
                    {c.facts.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="section bg-green">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div className="eyebrow">Along the Way</div>
              <h2 className="section-title">Other Friends Along the Way</h2>
            </div>
          </ScrollReveal>
          <div className="mini-friends">
            {OTHERS.map((o, i) => (
              <ScrollReveal key={o.name + i} delay={i * 80} className="mini-friend">
                <div className="emoji">{o.emoji}</div>
                <div className="name">{o.name}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}