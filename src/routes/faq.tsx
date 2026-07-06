import { createFileRoute, Link } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { ScrollReveal } from "../components/ScrollReveal";
import { AccordionItem } from "../components/AccordionItem";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ, Verona Evans and The Secret of Larkin Lake" },
      { name: "description", content: "Answers about the book, the series, school visits, formats, and more." },
      { property: "og:title", content: "Frequently Asked Questions" },
      { property: "og:description", content: "Everything readers ask about The Secret of Larkin Lake." },
    ],
  }),
  component: FAQ,
});

const FAQS = [
  { q: "Where can I buy the book?", a: "The Secret of Larkin Lake is available on Amazon and other major retailers in both paperback and eBook formats." },
  { q: "What age group is this book for?", a: "The story is written for young readers ages 5 to 10, and works beautifully as a bedtime read aloud for younger listeners as well." },
  { q: "Is this part of a series?", a: "Yes. The Secret of Larkin Lake is Book One in the Adventures of Darby Duck and Friends series." },
  { q: "Will there be a Book Two?", a: "More Darby Duck adventures are being written. Follow Verona on Facebook to hear the news first." },
  { q: "Is the book available in paperback?", a: "Yes. Both a paperback edition and eBook editions are available." },
  { q: "Can I request Verona for a school visit or reading?", a: "Verona loves connecting with young readers. Reach out through the Contact page with a few details about your school or event." },
  { q: "Is there an audiobook version?", a: "An audiobook is not available yet, but it is something we are exploring. Watch this space." },
  { q: "Where can I leave a review?", a: "Reviews on Amazon and other retailers are the biggest help, and reading them makes Verona's day." },
  { q: "Are the illustrations in color?", a: "Yes. The book features full color illustrations throughout, bringing every character and scene to life." },
  { q: "How can I stay updated on new releases?", a: "Follow Verona on Facebook or send a note through the Contact page to be first to hear about upcoming books." },
];

function FAQ() {
  return (
    <>
      <section className="hero" style={{ minHeight: "50vh" }}>
        <ParticleCanvas density={40} />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-content">
          <div className="hero-eyebrow">Questions</div>
          <h1 className="hero-title">Frequently Asked Questions</h1>
          <TrailDivider />
          <p className="hero-tagline">Everything you might want to know about the book and the adventures.</p>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-narrow">
          <div className="accordion">
            {FAQS.map((f, i) => (
              <ScrollReveal key={f.q} delay={i * 40}>
                <AccordionItem q={f.q}>{f.a}</AccordionItem>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ marginTop: 60 }}>
            <ScrollReveal className="feature-card" style={{ textAlign: "center" }}>
              <h3>Still have questions?</h3>
              <p style={{ margin: "8px 0 20px" }}>Reach out directly, Verona loves hearing from readers.</p>
              <Link to="/contact" className="btn btn-primary">Contact Verona</Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}