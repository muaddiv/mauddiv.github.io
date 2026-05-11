import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
const FINAL = 'Khitab';

// Seed with random chars so "Khitab" is NEVER shown before the scramble resolves it.
// The curtain covers the hero on load, so these random chars are hidden anyway.
function randomChars(len: number) {
  return Array.from({ length: len }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join('');
}

export default function Hero() {
  const prefersReduced = useReducedMotion();

  // Initialise to random chars — no opacity trick needed, curtain handles visibility.
  const [nameText, setNameText] = useState(() =>
    prefersReduced ? FINAL : randomChars(FINAL.length)
  );

  useEffect(() => {
    if (prefersReduced) {
      setNameText(FINAL);
      return;
    }

    let intervalId: ReturnType<typeof setInterval>;

    // Fire AFTER the curtain has fully cleared the bottom (~2100 ms).
    const timeoutId = setTimeout(() => {
      let frame = 0;
      const totalFrames = Math.round(1600 / 40); // 40 frames @ 40 ms = 1.6 s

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
    }, 2000);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [prefersReduced]);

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
        {/* Khitab — starts as random chars, scrambles to correct word */}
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
