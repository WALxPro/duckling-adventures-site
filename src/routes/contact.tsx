import { createFileRoute } from "@tanstack/react-router";
import { ScrollReveal } from "../components/ScrollReveal";
import { useState, type FormEvent } from "react";
import photo from "../assets/author-photo.jpeg";
import { PageHeroCinematic } from "../components/PageHeroCinematic";
import { ParticleCanvas } from "../components/ParticleCanvas";

import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Verona Evans, Children's Book Author" },
      { name: "description", content: "Reach out to Verona Evans about The Secret of Larkin Lake, school visits, and future books." },
      { property: "og:title", content: "Contact Verona Evans" },
      { property: "og:description", content: "Send Verona a note about the book, a school visit, or a hello." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <>
      <PageHeroCinematic
        variant="contact"
        eyebrow="Say Hello"
        title={<>CONTACT<br />VERONA</>}
        tagline="Young readers, parents, teachers, fellow authors, everyone welcome."
      />

      <section className="section bg-parchment">
        <div className="container">
          <div className="split">
            <ScrollReveal>
              <div className="form-card">
                {sent ? (
                  <div className="form-success">
                    <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
                    Your message is on its way. Thank you for writing.
                  </div>
                ) : (
                  <form onSubmit={onSubmit}>
                    <label className="form-field">
                      <span>Name</span>
                      <input type="text" required placeholder="Your name" />
                    </label>
                    <label className="form-field">
                      <span>Email</span>
                      <input type="email" required placeholder="you@example.com" />
                    </label>
                    <label className="form-field">
                      <span>Subject</span>
                      <input type="text" required placeholder="What is your note about?" />
                    </label>
                    <label className="form-field">
                      <span>Message</span>
                      <textarea required placeholder="Share your message with Verona..." />
                    </label>
                    <button type="submit" className="btn btn-primary btn-large" style={{ width: "100%" }}>Send Message</button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="feature-card">
                <div className="eyebrow">Reach Out</div>
                <h3 style={{ marginTop: 8 }}>Get in Touch</h3>
                <p style={{ margin: "12px 0" }}><strong>Email:</strong> hello@veronaevansbooks.com</p>
                <p style={{ margin: "12px 0" }}><strong>Facebook:</strong> <a href="https://www.facebook.com/verona.evans.35" target="_blank" rel="noreferrer" style={{ color: "var(--terracotta)", fontWeight: 700 }}>Verona Evans</a></p>
                <p style={{ margin: "16px 0" }}>Verona loves hearing from young readers, parents, teachers, and fellow authors.</p>
                <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
                  <img src={photo} alt="Verona Evans" style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "4px solid var(--gold)", boxShadow: "var(--glow-gold)" }} />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-green" style={{ padding: "60px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <ParticleCanvas density={30} />
        <div className="container-narrow" style={{ position: "relative", zIndex: 2 }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: "var(--gold-light)" }}>Stay in Touch</div>
            <h2 className="section-title">Follow the Journey</h2>
            <p style={{ maxWidth: 520, margin: "12px auto 24px" }}>Follow Verona for updates, behind the scenes, and more adventures.</p>
              <div className="social-row">
                  <a href="https://www.facebook.com/profile.php?id=61592760565895" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaFacebookF /></a>
                  <a href="https://www.instagram.com/veronaevanslibrary/" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Facebook"><FaInstagram /></a>
                  <a href="https://x.com/veronaslibrary" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Verona on Twitter"><FaXTwitter /></a>
                </div>
          </ScrollReveal>
        </div>
      </section>

      {toast && <div className="toast" role="status">Message sent, thank you! 🌿</div>}
    </>
  );
}