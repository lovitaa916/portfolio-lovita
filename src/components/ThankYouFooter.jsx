import { ArrowUp, Instagram, Mail, Phone } from 'lucide-react';
import { DiamondCluster } from './Decorations';

export default function ThankYouFooter({ onNavigate }) {
  return (
    <footer className="thankyou-section">
      <div className="container">
        <div className="thankyou-card">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem' }}>
            <DiamondCluster variant="mixed" />
          </div>

          <h2 className="thankyou-title">THANK YOU</h2>

          <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '0.5rem' }}>
            <DiamondCluster variant="mixed" />
          </div>

          <div className="hero-cta-row" style={{ marginTop: '2.25rem' }}>
            <a href="mailto:lovitaa18@gmail.com" className="btn-primary">
              <Mail size={16} />
              <span>lovitaa18@gmail.com</span>
            </a>
            <a
              href="https://instagram.com/lovitaa_1805"
              target="_blank"
              rel="noreferrer"
              className="btn-pastel"
            >
              <Instagram size={16} />
              <span>lovitaa_1805</span>
            </a>
            <a href="tel:085262565503" className="btn-pastel">
              <Phone size={16} />
              <span>085262565503</span>
            </a>
            <button
              type="button"
              className="btn-pastel"
              onClick={() => onNavigate('cover')}
            >
              <ArrowUp size={16} />
              <span>Kembali ke Atas</span>
            </button>
          </div>
        </div>

        <p className="footer-bottom">
          Lovita Raehani Putri · Fresh Graduate Manajemen Informatika
        </p>
      </div>
    </footer>
  );
}
