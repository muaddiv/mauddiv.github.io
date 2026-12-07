import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  return (
    <div id="about-section" ref={sectionRef}>
      <div className="section">
        <p className="sec-label" data-wipe>About</p>

        <div>
          <p className="about-body" data-fade>
            Software Engineer with 3+ years at Walmart Global Tech building responsive,
            accessible interfaces and scalable component systems with React and TypeScript.
            IBM-certified in RAG and Agentic AI.
          </p>
        </div>
      </div>
    </div>
  );
}
