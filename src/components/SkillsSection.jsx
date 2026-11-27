import { SKILLS_DATA } from '../data/portfolioData';
import { DotMatrix } from './Decorations';

export default function SkillsSection() {
  return (
    <section id="skill" className="portfolio-section">
      <DotMatrix rows={5} cols={3} style={{ bottom: '2.5rem', right: '1.2rem' }} />

      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Kemampuan & Tools</span>
          <h2 className="section-title">SKILL</h2>
        </div>

        <div className="skills-split">
          <div className="editorial-card skill-panel">
            <h3 className="skill-panel-title">
              SOFTWARE <span>skill</span>
            </h3>
            <div className="software-grid">
              {SKILLS_DATA.software.map((item) => (
                <div key={item.name} className="software-tile">
                  <img src={item.icon} alt={item.name} />
                  <span className="software-tile-label">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-card editorial-card--pink skill-panel">
            <h3 className="skill-panel-title">
              SOFT <span>skill</span>
            </h3>
            <ul className="soft-skill-list">
              {SKILLS_DATA.soft.map((skill) => (
                <li key={skill} className="soft-skill-item">
                  <span className="soft-skill-dot" aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
