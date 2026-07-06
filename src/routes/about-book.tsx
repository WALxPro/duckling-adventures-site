import { createFileRoute, Link } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { Book3DTilt } from "../components/Book3DTilt";
import { BuyButtons } from "../components/BuyButtons";
import { PlatformTicker } from "../components/PlatformTicker";
import { ScrollReveal } from "../components/ScrollReveal";

export const Route = createFileRoute("/about-book")({
  head: () => ({
    meta: [
      { title: "The Secret of Larkin Lake, Book Details and Themes" },
      { name: "description", content: "Discover the story, characters, and themes of The Secret of Larkin Lake, book one in the Adventures of Darby Duck and Friends series." },
      { property: "og:title", content: "The Secret of Larkin Lake" },
      { property: "og:description", content: "A warm chapter book adventure for ages 5 to 10 by Verona Evans." },
    ],
  }),
  component: AboutBook,
});

const DETAILS = [
  { icon: "📖", label: "Genre", value: "Children's Adventure, Chapter Book" },
  { icon: "🎯", label: "Age Range", value: "5 to 10 years" },
  { icon: "📚", label: "Series", value: "Adventures of Darby Duck and Friends, Book One" },
  { icon: "🌟", label: "Themes", value: "Friendship, Courage, Helping Others, Adventure" },
  { icon: "🗺️", label: "Setting", value: "A magical jungle, hidden caves, and Larkin Lake" },
  { icon: "🎨", label: "Illustrations", value: "Full color throughout" },
];

const CHARS = [
  { name: "Darby Duck", role: "The Leader", quote: "Curious, kind, and always ready for what's next." },
  { name: "Carl the Cat", role: "The Planner", quote: "Keeps the map, keeps his cool." },
  { name: "Melvin the Monkey", role: "The Free Spirit", quote: "Playful, brave, and full of surprises." },
  { name: "Sally the Snail", role: "The New Friend", quote: "Small in size, big in heart." },
];

const THEMES = [
  { icon: "🤝", title: "Friendship and Teamwork", body: "Three unlikely companions learn that they are stronger together." },
  { icon: "💪", title: "Courage in the Unknown", body: "Facing dark caves and startled bears without losing their spark." },
  { icon: "🐌", title: "Kindness to Others", body: "A lost snail becomes a beloved friend when they choose to help." },
  { icon: "🌾", title: "Treasure Beyond Gold", body: "The real reward is the memories they carry home." },
];

const REVIEWS = [
  { text: "My kids ask for this book every single night. The characters feel like old friends.", who: "A Parent Reader" },
  { text: "A perfect blend of adventure and heart. Sally the Snail is my daughter's favorite.", who: "Book Club Parent" },
  { text: "Beautifully illustrated and full of gentle lessons about friendship and courage.", who: "Early Reader Review" },
  { text: "The perfect chapter book length for our bedtime reading routine.", who: "Grandparent Reader" },
];

function AboutBook() {
  return (
    <>
      <section className="hero">
        <ParticleCanvas density={70} />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        <div className="hero-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <div className="hero-eyebrow">Adventures of Darby Duck and Friends</div>
          <Book3DTilt />
          <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)", margin: 0 }}>The Secret of Larkin Lake</h1>
          <TrailDivider />
          <BuyButtons large />
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <div className="book-showcase">
            <ScrollReveal>
              <div>
                <div className="pills">
                  <span className="pill">Children's Adventure</span>
                  <span className="pill">Ages 5 to 10</span>
                  <span className="pill">Chapter Book</span>
                  <span className="pill">Illustrated</span>
                </div>
                <h2 className="section-title">Full Synopsis</h2>
                <p className="synopsis-p">Darby Duck, Carl the Cat, and Melvin the Monkey set out for Larkin Lake in search of hidden gold, but what they found was far greater than they ever imagined. Along the way they encounter a mysterious forest, a startled bear in a dark cave, mischievous alligators in an underground river, and a tiny lost snail named Sally who joins their journey.</p>
                <p className="synopsis-p">When they finally reach Larkin Lake, they discover that treasure comes in many forms: golden wheat fields, sparkling gold tinted stones, and memories that last a lifetime. The greatest treasure of all, they learn, is friendship, courage, and the adventures shared along the way.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}><Book3DTilt /></ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section bg-green">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">The Details</div>
              <h2 className="section-title">Book Details</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid">
            {DETAILS.map((d, i) => (
              <ScrollReveal key={d.label} delay={i * 70} className="feature-card">
                <div className="feature-icon">{d.icon}</div>
                <h3>{d.label}</h3>
                <p>{d.value}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">The Cast</div>
              <h2 className="section-title">Meet the Adventurers</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid-2">
            {CHARS.map((c, i) => (
              <ScrollReveal key={c.name} delay={i * 80} className="feature-card">
                <h3 style={{ fontSize: 26 }}>{c.name}</h3>
                <div className="character-role">{c.role}</div>
                <p className="character-quote" style={{ marginTop: 12 }}>"{c.quote}"</p>
              </ScrollReveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link to="/characters" className="btn btn-secondary">Meet Every Character</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "linear-gradient(135deg, #FBF3E1, #FEE9B8)" }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">Themes</div>
              <h2 className="section-title">Lessons Worth Learning</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid-2">
            {THEMES.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 100} className="feature-card">
                <div className="feature-icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">Reader Praise</div>
              <h2 className="section-title">Reader Reviews</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid-2">
            {REVIEWS.map((r, i) => (
              <ScrollReveal key={r.who + i} delay={i * 80} className="quote-card">
                <p>{r.text}</p>
                <div className="reviewer">{r.who}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-green">
        <div className="container" style={{ textAlign: "center" }}>
          <ScrollReveal>
            <div className="eyebrow">Get It Now</div>
            <h2 className="section-title">Get Your Copy Today</h2>
          </ScrollReveal>
          <div style={{ marginTop: 32 }}><PlatformTicker /></div>
          <TrailDivider />
          <div style={{ display: "flex", justifyContent: "center" }}><BuyButtons large /></div>
          <p style={{ marginTop: 20, opacity: 0.85 }}>Available in paperback and eBook formats</p>
        </div>
      </section>
    </>
  );
}