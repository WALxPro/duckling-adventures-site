import { createFileRoute, Link } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { ScrollReveal } from "../components/ScrollReveal";
import { Counter } from "../components/Counter";
import photo1 from "../assets/author-photo.jpg";
import photo2 from "../assets/author-photo-2.jpg";

export const Route = createFileRoute("/about-author")({
  head: () => ({
    meta: [
      { title: "About Verona Evans, Children's Book Author" },
      { name: "description", content: "Verona Evans grew up in a Colorado farming family and now writes warm chapter book adventures for young explorers." },
      { property: "og:title", content: "About Verona Evans" },
      { property: "og:description", content: "The storyteller behind The Secret of Larkin Lake." },
    ],
  }),
  component: AboutAuthor,
});

const MILESTONES: Array<{ target: number | string; label: string; suffix?: string }> = [
  { target: 2, label: "Books Published" },
  { target: 10, label: "Siblings Growing Up" },
  { target: 2026, label: "Latest Release" },
  { target: "Countless", label: "Stories Still to Tell" },
];

const TIMELINE = [
  { title: "Colorado Roots", body: "Raised in a farming community alongside ten siblings." },
  { title: "Family First", body: "A life centered around children and grandchildren." },
  { title: "A Love of Crafting", body: "Writing, quilting, and creativity as lifelong passions." },
  { title: "2023", body: "Debut book, Christmas Magic in the Hills of Virginia, published." },
  { title: "2026", body: "The Secret of Larkin Lake launches the Darby Duck and Friends series." },
];

function AboutAuthor() {
  return (
    <>
      <section className="hero" style={{ minHeight: "70vh" }}>
        <ParticleCanvas density={50} />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-content">
          <div className="hero-eyebrow">The Author</div>
          <h1 className="hero-title" style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)" }}>Verona Evans</h1>
          <p className="hero-tagline">Author of The Secret of Larkin Lake</p>
          <TrailDivider />
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <div className="split">
            <ScrollReveal>
              <div style={{ position: "relative", maxWidth: 460, margin: "0 auto" }}>
                <div className="author-frame" style={{ margin: 0 }}>
                  <img src={photo1} alt="Verona Evans" />
                </div>
                <div className="author-frame" style={{ position: "absolute", right: -30, bottom: -40, width: 200, transform: "rotate(6deg)" }}>
                  <img src={photo2} alt="Verona Evans, second portrait" />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div>
                <div className="eyebrow">Full Bio</div>
                <h2 className="section-title" style={{ margin: "8px 0 20px" }}>A Life of Family and Stories</h2>
                <p className="synopsis-p">Verona Evans was born and raised in a small farming community in Colorado, where she grew up alongside ten siblings. Her early experiences instilled in her a diligent work ethic that has carried through every part of her life.</p>
                <p className="synopsis-p">Ms. Evans values time spent with her children and grandchildren above all else. It is often in these quiet, joyful moments that her stories begin to take shape.</p>
                <p className="synopsis-p">She possesses a passion for writing, crafting, and quilting, while also appreciating outdoor activities and a love of travel. Verona currently makes her home in North Carolina, where she often visits the beach and takes advantage of travel opportunities as they arise.</p>
                <p className="synopsis-p">Her debut work, Christmas Magic in the Hills of Virginia, was published in 2023. The Secret of Larkin Lake, the first adventure in the Darby Duck and Friends series, followed in 2026, a story born from her love of family, nature, and gentle life lessons.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section bg-green">
        <div className="container">
          <ScrollReveal><h2 className="section-title" style={{ textAlign: "center", marginBottom: 40 }}>Milestones Along the Way</h2></ScrollReveal>
          <div className="counters">
            {MILESTONES.map((m, i) => (
              <ScrollReveal key={m.label} delay={i * 100} className="counter-card">
                <div className="counter-num"><Counter target={m.target as number} /></div>
                <div className="counter-label">{m.label}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "linear-gradient(120deg, #FBF3E1, #FEE9B8 50%, #E8F5E8)" }}>
        <ParticleCanvas density={30} />
        <div className="container">
          <div className="split">
            <ScrollReveal>
              <div className="pull-quote" style={{ padding: 20 }}>
                <span className="qmark">“</span>
                <div className="qtext">Every story starts with the people you love most.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="feature-card">
                <div className="eyebrow">Where the Stories Come From</div>
                <h3 style={{ marginTop: 8 }}>Family, Colorado, and Golden Hours</h3>
                <p style={{ marginTop: 12 }}>Verona's Colorado childhood, surrounded by ten siblings and open fields, shaped the way she sees adventure and belonging. Today, her children and grandchildren fill her days, and their laughter, questions, and imaginations echo through every chapter she writes.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">The Journey</div>
              <h2 className="section-title">Writing Journey Timeline</h2>
            </div>
          </ScrollReveal>
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <ScrollReveal key={i} className="timeline-item">
                <div className="timeline-card">
                  <h4>{t.title}</h4>
                  <p>{t.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <ParticleCanvas density={30} />
        <div className="container-narrow" style={{ position: "relative", zIndex: 2 }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: "var(--gold-light)" }}>Stay Connected</div>
            <h2>Follow Verona's Journey</h2>
            <p>Follow Verona for updates on new Darby Duck adventures, behind the scenes stories, and more.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginTop: 20 }}>
              <a href="https://www.facebook.com/verona.evans.35" target="_blank" rel="noreferrer" className="btn btn-primary btn-large">Facebook</a>
              <Link to="/contact" className="btn btn-secondary btn-large">Contact Verona</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}