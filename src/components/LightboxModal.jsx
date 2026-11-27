import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function LightboxModal({ state, onClose, onChangeIndex }) {
  useEffect(() => {
    if (!state) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && state.items.length > 1) {
        onChangeIndex((state.index - 1 + state.items.length) % state.items.length);
      } else if (e.key === 'ArrowRight' && state.items.length > 1) {
        onChangeIndex((state.index + 1) % state.items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [state, onClose, onChangeIndex]);

  if (!state || !state.items.length) return null;

  const current = state.items[state.index];
  const hasMultiple = state.items.length > 1;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Pratinjau Gambar'}
    >
      <div
        className="lightbox-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox-topbar">
          <div>
            <h3 className="lightbox-caption">{current.title}</h3>
            {current.subtitle && (
              <p className="lightbox-sub">{current.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Tutup pratinjau"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lightbox-media-wrap">
          <img src={current.src} alt={current.title} />
        </div>

        {hasMultiple && (
          <div className="lightbox-nav">
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() =>
                onChangeIndex(
                  (state.index - 1 + state.items.length) % state.items.length
                )
              }
            >
              <ChevronLeft size={16} />
              <span>Sebelumnya</span>
            </button>
            <span className="lightbox-counter">
              {state.index + 1} / {state.items.length}
            </span>
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() =>
                onChangeIndex((state.index + 1) % state.items.length)
              }
            >
              <span>Berikutnya</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
