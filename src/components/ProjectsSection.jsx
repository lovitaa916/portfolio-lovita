import { ZoomIn } from 'lucide-react';
import { PROJECT_GALLERY_DATA } from '../data/portfolioData';

export default function ProjectsSection({ onOpenLightbox }) {
  const galleryItems = PROJECT_GALLERY_DATA.map((project, idx) => ({
    src: project.image,
    title: project.title,
    subtitle: `Galeri Projek #${idx + 1}`,
  }));

  return (
    <section id="projek" className="portfolio-section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-kicker">Galeri Karya</span>
          <h2 className="section-title">PROJEK</h2>
        </div>

        <div className="projects-grid">
          {PROJECT_GALLERY_DATA.map((project, idx) => (
            <article
              key={project.id}
              className={`editorial-card ${
                idx % 2 === 1 ? 'editorial-card--pink' : ''
              } project-card`}
            >
              <button
                type="button"
                className="photo-frame"
                onClick={() => onOpenLightbox(galleryItems, idx)}
                aria-label={`Perbesar gambar ${project.title}`}
              >
                <img src={project.image} alt={project.title} />
                <span className="photo-zoom-badge">
                  <ZoomIn size={13} /> Perbesar
                </span>
              </button>

              <div className="project-card-footer">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-index-pill">Projek #{idx + 1}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
