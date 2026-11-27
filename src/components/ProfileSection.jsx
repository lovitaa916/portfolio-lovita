import { useState } from 'react';
import { Check, Copy, Instagram, Mail, Phone, ZoomIn } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { DotMatrix } from './Decorations';

const ICON_MAP = {
  email: Mail,
  instagram: Instagram,
  phone: Phone,
};

export default function ProfileSection({ onOpenLightbox }) {
  const [copiedValue, setCopiedValue] = useState(null);

  const handleCopy = async (e, value) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      setTimeout(() => setCopiedValue(null), 1800);
    } catch {
      setCopiedValue(null);
    }
  };

  return (
    <section id="profil" className="portfolio-section">
      <DotMatrix rows={3} cols={5} style={{ top: '2.2rem', right: '1.5rem' }} />
      <DotMatrix rows={3} cols={10} style={{ bottom: '1.8rem', left: '1.5rem' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Tentang Saya</span>
          <h2 className="section-title section-title--serif">PROFIL</h2>
        </div>

        <div className="profile-grid">
          <div className="editorial-card editorial-card--pink profile-bio-card">
            <p className="profile-bio-text">{PROFILE_DATA.bio}</p>
          </div>

          <div className="profile-aside">
            <button
              type="button"
              className="photo-frame profile-photo-frame"
              onClick={() =>
                onOpenLightbox(
                  [
                    {
                      src: PROFILE_DATA.photo,
                      title: 'Lovita Raehani Putri',
                      subtitle: 'Profil Wisuda',
                    },
                  ],
                  0
                )
              }
              aria-label="Perbesar foto profil"
            >
              <img src={PROFILE_DATA.photo} alt="Lovita Raehani Putri" />
              <span className="photo-zoom-badge">
                <ZoomIn size={13} /> Perbesar
              </span>
            </button>

            <div className="contact-list">
              {PROFILE_DATA.contacts.map((contact) => {
                const Icon = ICON_MAP[contact.type];
                const isExternal = contact.type === 'instagram';
                const isCopied = copiedValue === contact.value;

                return (
                  <div key={contact.type} className="contact-chip">
                    <a
                      href={contact.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="contact-chip-main"
                    >
                      <span className="contact-icon-box">
                        <Icon size={17} />
                      </span>
                      <span className="contact-value">{contact.value}</span>
                    </a>

                    {contact.copyable && (
                      <button
                        type="button"
                        className="copy-mini-btn"
                        onClick={(e) => handleCopy(e, contact.value)}
                      >
                        {isCopied ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <Check size={12} /> Tersalin
                          </span>
                        ) : (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <Copy size={12} /> Salin
                          </span>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
