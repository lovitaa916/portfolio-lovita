import { ZoomIn } from 'lucide-react';
import { ORGANIZATION_DATA } from '../data/portfolioData';

export default function OrganizationSection({ onOpenLightbox }) {
  return (
    <section id="organisasi" className="portfolio-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Himpunan Mahasiswa</span>
          <h2 className="section-title">ORGANISASI</h2>
        </div>

        <div className="organization-grid">
          {ORGANIZATION_DATA.map((org, idx) => {
            const galleryItems = org.photos.map((photo) => ({
              src: photo.src,
              title: `${org.division} — ${org.role}`,
              subtitle: photo.caption,
            }));

            return (
              <article
                key={org.id}
                className={`editorial-card ${
                  idx % 2 === 1 ? 'editorial-card--pink' : ''
                } organization-card`}
              >
                <span className="org-pill-title">{org.division}</span>

                <div className="org-gallery">
                  {org.photos.map((photo, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      className={`photo-frame ${
                        pIdx === 0 ? 'org-gallery-lead' : 'org-gallery-sub'
                      }`}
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

                <div>
                  <h3 className="org-role">{org.role}</h3>
                </div>

                <ul className="org-tasks">
                  {org.tasks.map((task, tIdx) => (
                    <li key={tIdx}>{task}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
