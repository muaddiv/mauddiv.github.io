import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { experience } from '../../data/experience';

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  return (
    <div ref={sectionRef} id="exp-section">
      <div className="section">
        <p className="sec-label">Work</p>

        <div>
          <div className="timeline">
            {experience.map((item, i) => (
              <div
                key={item.id}
                className="timeline-item"
                data-fade
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="tl-year">{item.startDate} - {item.endDate}</span>
                <div>
                  <div className="tl-company">{item.role} · {item.company}</div>
                  <p className="tl-desc">{item.bullets[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
