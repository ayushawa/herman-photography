import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, currentIndex, onClose, onChangeIndex }) {
  useEffect(() => {
    if (currentIndex === null || currentIndex < 0) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, images.length, onClose, onChangeIndex]);

  if (currentIndex === null || currentIndex < 0 || !images[currentIndex]) return null;

  const current = images[currentIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery lightbox"
      onClick={onClose}
    >
      <div className="lightbox-top" onClick={(e) => e.stopPropagation()}>
        <span>
          {currentIndex + 1} / {images.length}
        </span>
        <button type="button" className="lightbox-btn" onClick={onClose} aria-label="Close lightbox">
          <X size={20} />
        </button>
      </div>

      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-btn lightbox-arrow prev"
            aria-label="Previous photograph"
            onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <img src={current.url || current.src} alt={current.alt || 'Herman Photography'} />

        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-btn lightbox-arrow next"
            aria-label="Next photograph"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
        {current.caption || 'Herman Photography — Toronto & Destination Weddings'}
      </div>
    </div>
  );
}
