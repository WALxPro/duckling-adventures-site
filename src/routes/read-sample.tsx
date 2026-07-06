import { createFileRoute } from "@tanstack/react-router";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { TrailDivider } from "../components/TrailDivider";
import { BuyButtons } from "../components/BuyButtons";
import { ScrollReveal } from "../components/ScrollReveal";
import cover from "../assets/bookcover-front.jpg";

export const Route = createFileRoute("/read-sample")({
  head: () => ({
    meta: [
      { title: "Read a Sample Chapter, The Secret of Larkin Lake" },
      { name: "description", content: "Peek inside the first chapter of The Secret of Larkin Lake by Verona Evans." },
      { property: "og:title", content: "Read a Sample Chapter" },
      { property: "og:description", content: "The opening of Verona Evans' Darby Duck adventure." },
    ],
  }),
  component: ReadSample,
});

function ReadSample() {
  return (
    <>
      <section className="hero" style={{ minHeight: "50vh" }}>
        <ParticleCanvas density={40} />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-content">
          <div className="hero-eyebrow">Sneak Peek</div>
          <h1 className="hero-title">Get a Sneak Peek</h1>
          <TrailDivider />
          <p className="hero-tagline">Turn the first page of the adventure.</p>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container">
          <ScrollReveal>
            <div className="sample-page">
              <div className="chapter-label">Chapter One</div>
              <h2>A Whisper of Gold</h2>
              <img src={cover} alt="Book cover thumbnail" className="sample-thumb" />
              <p>The morning sun spilled across the little clearing where Darby Duck stood, hat pulled low over his bright eyes, a folded map fluttering in his wing. Somewhere out past the tall trees, past the whispering ferns and the crooked wooden bridge, there was a place called Larkin Lake, and Darby had heard the stories his whole life.</p>
              <p>"Are you sure this is the right way?" Carl the Cat asked, squinting at the map over Darby's shoulder. His backpack was neatly packed. Everything he owned was labeled. Everything.</p>
              <p>"I'm sure," Darby said. "Mostly sure. Very almost sure."</p>
              <p>From the top of a leaning tree, Melvin the Monkey dropped down with a whoop and landed right between them, upside down and grinning. "Then let's go before I change my mind," he laughed. "I already packed snacks. And a spare torch. And maybe a frog."</p>
              <p>Carl blinked slowly. "Please tell me you did not pack a frog."</p>
              <p>Melvin shrugged. "The frog packed itself."</p>
              <p>Darby smiled and tucked the map into his overalls. He didn't know yet about the cave, or the bear, or the tiny snail waiting somewhere in the dark to change everything. He only knew one thing for certain. Whatever waited at Larkin Lake, the three of them were going to find it together.</p>
            </div>
          </ScrollReveal>
          <div style={{ margin: "60px auto 0", textAlign: "center" }}>
            <TrailDivider />
            <ScrollReveal>
              <h2 className="section-title" style={{ marginTop: 20 }}>Want to Keep Reading?</h2>
              <p style={{ maxWidth: 560, margin: "12px auto 24px", color: "var(--deep-brown)" }}>Bring the whole adventure home in paperback or eBook.</p>
              <div style={{ display: "flex", justifyContent: "center" }}><BuyButtons large /></div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}