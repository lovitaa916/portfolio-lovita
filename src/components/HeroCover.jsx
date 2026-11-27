import { ArrowDown, Mail, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

export default function HeroCover({ onNavigate }) {
  return (
    <section id="cover" className="hero-section">
      <div className="corner-triangle corner-triangle--bl" aria-hidden="true" />
      <div className="corner-triangle corner-triangle--br" aria-hidden="true" />

      <div className="container">
        <div className="hero-stage">
          <div className="hero-meta-row">
            <div className="hero-subtitle-block">
              <div>{HERO_DATA.eyebrowLine1}</div>
              <div>{HERO_DATA.eyebrowLine2}</div>
            </div>

            <div className="hero-name-badge">
              <Sparkles size={16} />
              <span>{HERO_DATA.name}</span>
            </div>
          </div>

          <div className="hero-visual-composition">
            <h1 className="hero-wordmark" aria-label="Portofolio">
              <span className="hero-wordmark-solid">POR</span>
              <span className="hero-wordmark-outline">TOF</span>
              <span className="hero-wordmark-solid">OLIO</span>
            </h1>

            <img
              src={HERO_DATA.portrait}
              alt={HERO_DATA.name}
              className="hero-portrait"
            />
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate('profil')}
            >
              <span>Jelajahi Profil</span>
              <ArrowDown size={16} />
            </button>
            <button
              type="button"
              className="btn-pastel"
              onClick={() => onNavigate('projek')}
            >
              <span>Lihat Galeri Projek</span>
            </button>
            <a href="mailto:lovitaa18@gmail.com" className="btn-pastel">
              <Mail size={16} />
              <span>Hubungi Saya</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
