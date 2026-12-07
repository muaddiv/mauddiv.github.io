import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const certs = [
  {
    year: '2026',
    name: 'IBM RAG & Agentic AI',
    issuer: 'Professional Certificate - Coursera',
    description:
      'Built AI agents and multi-agent orchestration workflows using LangChain, LangGraph, CrewAI, AG2, and BeeAI. Engineered multimodal RAG applications with ChromaDB vector databases and hybrid retrieval strategies.',
    delay: '0s',
  },
];

export default function Certification() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  return (
    <div ref={sectionRef} id="cert-section">
      <div className="section">
        <p className="sec-label">Certification</p>
        <div>
          {certs.map((c) => (
            <div
              key={c.name}
              className="cert-item"
              style={{
                display: 'grid',
                gridTemplateColumns: '7.5rem 1fr',
                gap: '1.25rem',
                padding: '2rem 0',
                alignItems: 'baseline',
              }}
            >
              <span className="tl-year">{c.year}</span>
              <div>
                <div className="tl-company">{c.name}</div>
                <div className="tl-role">{c.issuer}</div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  {c.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
