import { createFileRoute } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { BuyButtons } from "../components/BuyButtons";
import { Book3DTilt } from "../components/Book3DTilt";
import { PlatformTicker } from "../components/PlatformTicker";
import { ScrollReveal } from "../components/ScrollReveal";
import { HeroCinematic } from "../components/HeroCinematic";
import { Link } from "@tanstack/react-router";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import authorPhoto from "../assets/author-photo.jpeg";

export const Route = createFileRoute("/")({ component: Home });

const FEATURES = [
  { icon: "🗺️", title: "A Real Treasure Hunt", desc: "Follow a map, a cave, and a hidden chest full of surprises." },
  { icon: "🦆", title: "Lovable Animal Friends", desc: "Darby Duck, Carl the Cat, and Melvin the Monkey feel like real companions." },
  { icon: "🐌", title: "A Gentle New Friend", desc: "Sally the Snail teaches kindness and helping others." },
  { icon: "🌲", title: "Exciting but Safe Adventure", desc: "Thrilling moments with a warm, reassuring resolution." },
  { icon: "💛", title: "A Meaningful Lesson", desc: "The real treasure is friendship, courage, and shared memories." },
  { icon: "📖", title: "Perfect Read Aloud Length", desc: "Ten short chapters, ideal for bedtime reading." },
];

const REVIEWS = [
  { text: "My kids ask for this book every single night. The characters feel like old friends.", who: "A Parent Reader" },
  { text: "A perfect blend of adventure and heart. Sally the Snail is my daughter's favorite.", who: "Book Club Parent" },
  { text: "Beautifully illustrated and full of gentle lessons about friendship and courage.", who: "Early Reader Review" },
];

function Home() {
  return (
    <>
      <HeroCinematic />

      {/* BOOK SHOWCASE */}
      <section className="section bg-parchment">
        <div className="container">
          <div className="book-showcase">
            <ScrollReveal><Book3DTilt /></ScrollReveal>
            <ScrollReveal delay={120}>
              <div className="book-info">
                <div className="eyebrow">The Book</div>
                <span className="series-preline">Adventures of Darby Duck and Friends</span>
                <h2>The Secret of Larkin Lake</h2>
                <span className="badge">Book One</span>
                <p className="synopsis-p">Darby Duck, Carl the Cat, and Melvin the Monkey set out for Larkin Lake in search of hidden gold, but what they found was far greater than they ever imagined.</p>
                <div className="pills">
                  <span className="pill">Children's Adventure</span>
                  <span className="pill">Ages 5 to 10</span>
                  <span className="pill">Friendship and Courage</span>
                  <span className="pill">Illustrated Chapter Book</span>
                </div>
                <div className="stars">★★★★★</div>
                <div style={{ marginTop: 20 }}><BuyButtons /></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="section bg-green">
        <div className="container" style={{ textAlign: "center" }}>
          <ScrollReveal>
            <div className="eyebrow">Where to Find</div>
            <h2 className="section-title">Available on Your Favorite Platforms</h2>
            <p className="script" style={{ fontSize: 24, marginTop: 8 }}>Wherever you love to read with your little explorers</p>
          </ScrollReveal>
          <div style={{ marginTop: 40 }}><PlatformTicker /></div>
          <TrailDivider />
          <div className="stats-row">
            {[
              { icon: "📖", num: "10", label: "Chapters" },
              { icon: "🎯", num: "5 to 10", label: "Ideal Ages" },
              { icon: "🎨", num: "Full", label: "Color Illustrations" },
            ].map((s) => (
              <ScrollReveal key={s.label} className="stat-card">
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* AUTHOR PREVIEW */}
      <section className="section bg-parchment">
        <ParticleCanvas density={25} />
        <div className="container">
          <div className="split">
            <ScrollReveal>
              <div className="author-frame"><img src={authorPhoto} alt="Verona Evans, children's book author" /></div>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <div>
                <div className="eyebrow">Meet the Author</div>
                <h2 className="section-title" style={{ margin: "8px 0" }}>Verona Evans</h2>
                <p style={{ fontFamily: "var(--font-ui)", color: "var(--terracotta)", fontWeight: 600, marginBottom: 16 }}>Storyteller, Mother, Grandmother, Dreamer</p>
                <p className="synopsis-p">Verona Evans was born and raised in a small farming community in Colorado, growing up alongside ten siblings. That upbringing instilled a diligent work ethic and a deep love of family that still shapes her writing today.</p>
                <p className="synopsis-p">She now lives in North Carolina, where she treasures time with her children and grandchildren and finds inspiration in travel, crafting, and quilting.</p>
                <div className="social-row">
                  <a href="https://www.facebook.com/profile.php?id=61592760565895" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaFacebookF /></a>
                  <a href="https://www.instagram.com/veronaevanslibrary/" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaInstagram /></a>
                  <a href="https://x.com/veronaslibrary" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Twitter"><FaXTwitter /></a>
                </div>
                <Link to="/about-author" className="btn btn-ghost">Read Full Bio</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SYNOPSIS DEEP DIVE */}
      {/* <section className="section" style={{ background: "linear-gradient(135deg, #FBF3E1, #F5E6C8 40%, #FEE9B8)" }}>
        <div className="container-narrow" style={{ position: "relative" }}>
          <span className="side-label">SYNOPSIS</span>
          <ScrollReveal>
            <div className="pull-quote">
              <span className="qmark">“</span>
              <div className="qtext">Brave hearts share.</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="synopsis-p" style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
              Darby Duck, Carl the Cat, and Melvin the Monkey set out for Larkin Lake in search of hidden gold, but what they found was far greater than they ever imagined. Along the way they encounter a mysterious forest, a startled bear in a dark cave, mischievous alligators in an underground river, and a tiny lost snail named Sally who joins their journey. When they finally reach Larkin Lake, they discover that treasure comes in many forms: golden wheat fields, sparkling gold tinted stones, and memories that last a lifetime.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={180}><Book3DTilt small /></ScrollReveal>
        </div>
      </section> */}

      <section
  className="section"
  style={{ background: "linear-gradient(135deg, #FBF3E1, #F5E6C8 40%, #FEE9B8)" }}
>
  <div
    className="container-narrow"
    style={{
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "60px",
      flexWrap: "wrap",
    }}
  >

    {/* LEFT CONTENT */}
    <div style={{ flex: "1 1 450px" }}>
      <ScrollReveal>
        <div className="pull-quote">
          <span className="qmark">“</span>
          <div className="qtext">Brave hearts share.</div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <p
          className="synopsis-p"
          style={{
            maxWidth: 600,
            textAlign: "left",
            marginTop: "25px",
          }}
        >
          Darby Duck, Carl the Cat, and Melvin the Monkey set out for Larkin
          Lake in search of hidden gold, but what they found was far greater
          than they ever imagined. Along the way they encounter a mysterious
          forest, a startled bear in a dark cave, mischievous alligators in an
          underground river, and a tiny lost snail named Sally who joins their
          journey. When they finally reach Larkin Lake, they discover that
          treasure comes in many forms: golden wheat fields, sparkling gold
          tinted stones, and memories that last a lifetime.
        </p>
      </ScrollReveal>
    </div>


    {/* RIGHT BOOK IMAGE */}
    <div
      style={{
        flex: "1 1 350px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <ScrollReveal delay={180}>
        <Book3DTilt small />
      </ScrollReveal>
    </div>

  </div>
</section>

      {/* WHY KIDS LOVE IT */}
      <section className="section bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">Why It's Loved</div>
              <h2 className="section-title">Why Young Readers Love This Story</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid">
            {FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 80} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section" style={{ background: "linear-gradient(180deg, #FBF3E1, #F5E6C8)" }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="eyebrow">Praise</div>
              <h2 className="section-title">What Readers Are Saying</h2>
            </div>
          </ScrollReveal>
          <div className="card-grid">
            {REVIEWS.map((r, i) => (
              <ScrollReveal key={r.who} delay={i * 100} className="quote-card">
                <p>{r.text}</p>
                <div className="reviewer">{r.who}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <ParticleCanvas density={40} />
        <div className="container-narrow" style={{ position: "relative", zIndex: 2 }}>
          <ScrollReveal>
            <h2>Ready for Your Own Adventure at Larkin Lake?</h2>
            <p>Grab your copy today and join Darby Duck and friends on an unforgettable journey.</p>
            <div style={{ display: "flex", justifyContent: "center" }}><BuyButtons large /></div>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={{ fontFamily: "var(--font-ui)", letterSpacing: "0.2em", textTransform: "uppercase", fontSize: 13 }}>Follow Verona's Journey</div>
               <div className="social-row">
                  <a href="https://www.facebook.com/profile.php?id=61592760565895" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaFacebookF /></a>
                  <a href="https://www.instagram.com/veronaevanslibrary/" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaInstagram /></a>
                  <a href="https://x.com/veronaslibrary" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Twitter"><FaXTwitter /></a>
                </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}