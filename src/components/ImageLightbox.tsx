import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AssetSpec } from '../data/portfolioData';
import { CINEMA_EASE } from '../utils/motion';
import { CloseIcon } from './Icons';

export interface LightboxItem {
  src: string;
  asset: AssetSpec;
}

interface ImageLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function ImageLightbox({ item, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: CINEMA_EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.asset.caption}
        >
          <motion.div
            className="lightbox-frame"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.32, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-frame__bar">
              <div className="lightbox-frame__meta">
                <span className="mono-label mono-label--red">Inspection View</span>
                <span className="lightbox-frame__caption">{item.asset.caption}</span>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={onClose}
                aria-label="Close image inspection view"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="lightbox-frame__media">
              <img src={item.src} alt={item.asset.alt} className="lightbox-frame__img" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
