import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
const FINAL = 'Khitab';

function randomChars(len: number) {
  return Array.from({ length: len }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join('');
}

export default function Hero() {
  // Always start with random chars — "Khitab" is NEVER shown statically on load.
  // The curtain covers the hero initially, so random chars are hidden anyway.
  const [nameText, setNameText] = useState(() => randomChars(FINAL.length));

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    // Start scramble at exactly 800ms — the same moment the curtain begins lifting
    // (see App.tsx). By the time the bottom-aligned name scrolls into view (~900ms),
    // the chars are already cycling. Duration 2000ms resolves all letters by ~2800ms.
    const timeoutId = setTimeout(() => {
      let frame = 0;
      const totalFrames = Math.round(2000 / 40); // 50 frames @ 40ms

      intervalId = setInterval(() => {
        let display = '';
        for (let i = 0; i < FINAL.length; i++) {
          const progress = frame / totalFrames;
          const revealAt = i / FINAL.length;
          display += progress > revealAt + 0.1
            ? FINAL[i]
            : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        setNameText(display);
        frame++;
        if (frame > totalFrames) {
          setNameText(FINAL);
          clearInterval(intervalId);
        }
      }, 40);
    }, 800); // matches curtain lift delay in App.tsx

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: 'calc(100vh - 80px)',
        padding: '0 60px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Hero section"
    >
      {/* Eyebrow */}
      <p className="hero-eyebrow">Software Engineer · Los Angeles</p>

      {/* Giant name */}
      <h1 className="hero-name">
        {/* Khitab — random chars on mount, scrambles to correct word */}
        <span className="line">
          <span>{nameText}</span>
        </span>
        {/* Anand — clip-path wipe */}
        <span className="line">
          <span>Anand</span>
        </span>
      </h1>

      {/* Bottom row: description + CTAs */}
      <div className="hero-bottom">
        <p className="hero-desc">
          Building high-performance, immersive digital products at the intersection
          of engineering precision and design intuition.
        </p>
        <div className="hero-cta">
          <a href="#exp-section" className="btn-magnetic btn-filled">
            <span className="btn-label">View Work</span>
          </a>
          <a href="#contact-wrap" className="btn-magnetic btn-outline">
            <span className="btn-label">Contact</span>
          </a>
        </div>
      </div>

      {/* Scroll bug */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-bug" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
