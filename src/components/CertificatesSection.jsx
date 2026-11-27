import { useMemo, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_DATA,
} from '../data/portfolioData';

export default function CertificatesSection({ onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'Semua') return CERTIFICATES_DATA;
    return CERTIFICATES_DATA.filter((cert) => cert.category === selectedCategory);
  }, [selectedCategory]);

  const galleryItems = useMemo(
    () =>
      filteredCertificates.map((cert) => ({
        src: cert.image,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date}`,
      })),
    [filteredCertificates]
  );

  return (
    <section id="sertifikat" className="portfolio-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Pencapaian & Pelatihan</span>
          <h2 className="section-title">SERTIFIKAT</h2>
        </div>

        <div className="cert-filter-bar" role="tablist" aria-label="Filter Sertifikat">
          {CERTIFICATE_CATEGORIES.map((category) => {
            const count =
              category === 'Semua'
                ? CERTIFICATES_DATA.length
                : CERTIFICATES_DATA.filter((c) => c.category === category).length;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="certificates-grid">
          {filteredCertificates.map((cert, idx) => (
            <article
              key={cert.id}
              className={`editorial-card ${
                idx % 2 === 1 ? 'editorial-card--pink' : ''
              } certificate-card`}
            >
              <button
                type="button"
                className="photo-frame"
                onClick={() => onOpenLightbox(galleryItems, idx)}
                aria-label={`Perbesar sertifikat ${cert.title}`}
              >
                <img src={cert.image} alt={cert.title} loading="lazy" />
                <span className="photo-zoom-badge">
                  <ZoomIn size={13} /> Perbesar
                </span>
              </button>

              <div className="certificate-meta">
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-sub">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
