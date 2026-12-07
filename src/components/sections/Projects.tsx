import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { projects } from '../../data/projects';

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  return (
    <div ref={sectionRef} id="proj-section">
      <div className="section">
        <p className="sec-label">Projects</p>

        <div>
        <div className="proj-list">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.liveUrl ?? p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-item"
              data-fade
              style={{ transitionDelay: `${i * 0.08}s` }}
              aria-label={`${p.title} — ${p.description.slice(0, 60)}…`}
            >
              <span className="tl-year">{p.date}</span>
              <div>
                <div className="proj-title">{p.title}</div>
                <p className="proj-desc">{p.description}</p>
                <div className="proj-tags">
                  {p.technologies.map((t) => (
                    <span key={t} className="ptag">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
