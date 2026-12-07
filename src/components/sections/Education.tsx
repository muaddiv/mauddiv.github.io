import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const education = [
  { year: 'In progress', school: 'Westcliff University',           degree: 'MBA',                        delay: '0s'   },
  { year: '2021',        school: 'Cal State Northridge',           degree: 'M.S., Computer Science',     delay: '0.1s' },
  { year: '2017',        school: 'Gujarat Technological University', degree: 'B.E., Electrical Engineering', delay: '0.2s' },
];

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef);

  return (
    <div ref={sectionRef} id="edu-section">
      <div className="section">
        <p className="sec-label">Education</p>

        <div className="edu-list">
          {education.map((e) => (
            <div key={e.school} className="edu-item">
              <span className="tl-year">{e.year}</span>
              <span className="edu-line">{e.degree} · {e.school}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
