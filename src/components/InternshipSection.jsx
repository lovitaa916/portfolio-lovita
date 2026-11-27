import { Calendar, ZoomIn } from 'lucide-react';
import { INTERNSHIP_DATA } from '../data/portfolioData';

export default function InternshipSection({ onOpenLightbox }) {
  return (
    <section id="magang" className="portfolio-section">
      <div className="corner-triangle corner-triangle--tl" aria-hidden="true" />
      <div className="corner-triangle corner-triangle--bl" aria-hidden="true" />

      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Pengalaman Kerja Praktek & PKL</span>
          <h2 className="section-title">MAGANG</h2>
        </div>

        <div className="internship-list">
          {INTERNSHIP_DATA.map((intern, idx) => {
            const galleryItems = intern.photos.map((photo) => ({
              src: photo.src,
              title: intern.company,
              subtitle: photo.caption,
            }));

            return (
              <article
                key={intern.id}
                className={`editorial-card ${
                  idx % 2 === 1 ? 'editorial-card--pink' : ''
                } internship-card`}
              >
                <div>
                  <h3 className="internship-company">{intern.company}</h3>
                  <span className="pastel-badge">
                    <Calendar size={13} />
                    {intern.period}
                  </span>
                  <ul className="internship-tasks">
                    {intern.tasks.map((task, tIdx) => (
                      <li key={tIdx}>{task}</li>
                    ))}
                  </ul>
                </div>

                <div className="doc-grid-2">
                  {intern.photos.map((photo, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      className="photo-frame"
                      onClick={() => onOpenLightbox(galleryItems, pIdx)}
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
