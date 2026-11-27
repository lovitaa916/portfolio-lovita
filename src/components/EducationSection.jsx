import { Award, Calendar, ZoomIn } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export default function EducationSection({ onOpenLightbox }) {
  return (
    <section id="pendidikan" className="portfolio-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Riwayat Akademik</span>
          <h2 className="section-title">PENDIDIKAN</h2>
        </div>

        <div className="education-list">
          {EDUCATION_DATA.map((edu, eduIdx) => {
            const galleryItems = edu.photos.map((photo) => ({
              src: photo.src,
              title: edu.institution,
              subtitle: photo.caption,
            }));

            return (
              <article
                key={edu.id}
                className={`editorial-card ${
                  eduIdx % 2 === 1 ? 'editorial-card--pink' : ''
                } education-card`}
              >
                <div className="education-info">
                  <div className="institution-logo-box">
                    <img src={edu.logo} alt={`Logo ${edu.institution}`} />
                  </div>
                  <div>
                    <h3 className="institution-name">{edu.institution}</h3>
                    <p className="institution-major">{edu.major}</p>
                    <div className="badge-row">
                      <span className="pastel-badge">
                        <Calendar size={13} />
                        {edu.period}
                      </span>
                      <span className="pastel-badge pastel-badge--pink">
                        <Award size={13} />
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="doc-grid-2">
                  {edu.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="photo-frame"
                      onClick={() => onOpenLightbox(galleryItems, idx)}
                      aria-label={`Perbesar ${photo.caption}`}
                    >
                      <img src={photo.src} alt={photo.caption} />
                      <span className="photo-zoom-badge">
                        <ZoomIn size={13} /> Lihat
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
