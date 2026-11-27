import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, type PhotoAsset } from '../data/sisters';
import { PhotoFrame } from './PhotoFrame';

export function FamilyGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto: PhotoAsset | null =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const portraitPhotos = GALLERY_PHOTOS.filter(
    (p) => p.orientation === 'portrait',
  );
  const landscapePhoto = GALLERY_PHOTOS.find(
    (p) => p.orientation === 'landscape-rotated',
  );

  return (
    <section id="gallery" className="py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#e8dfd3]">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#534568] mb-2">
              Together Always
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#2c2426]">
              Sisters Gallery
            </h2>
          </div>
          <p className="text-sm text-[#65595d] max-w-sm">
            Shared moments captured together — every photograph preserved in
            full so no sister and no smile is left out.
          </p>
        </div>

        {/* 3 Portrait Memories Row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {portraitPhotos.map((photo, idx) => {
            const fullIdx = GALLERY_PHOTOS.findIndex((p) => p.id === photo.id);
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#fdfbf7] rounded-3xl p-3.5 border border-[#e6dcd0] shadow-[0_12px_30px_-20px_rgba(44,36,38,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(fullIdx)}
                  className="relative w-full block rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7e444d]"
                  aria-label={`Open ${photo.title} in fullscreen viewer`}
                >
                  <PhotoFrame
                    photo={photo}
                    aspectClass="aspect-[9/16]"
                    fit="contain"
                    className="rounded-2xl transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#fdfbf7]/90 border border-[#e3d8cb] flex items-center justify-center text-[#2c2426] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                  >
                    <Expand className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                </button>
                <figcaption className="pt-3.5 px-1.5 pb-1">
                  <p className="font-serif italic text-xl font-semibold text-[#2c2426]">
                    {photo.title}
                  </p>
                  <p className="text-xs text-[#65595d] mt-0.5">
                    {photo.subtitle}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        {/* Wide Landscape Shared Memory Centerpiece */}
        {landscapePhoto && (
          <motion.figure
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 group bg-[#fdfbf7] rounded-3xl p-4 sm:p-5 border border-[#e6dcd0] shadow-[0_12px_30px_-20px_rgba(44,36,38,0.16)]"
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  GALLERY_PHOTOS.findIndex((p) => p.id === landscapePhoto.id),
                )
              }
              className="relative w-full block rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7e444d]"
              aria-label={`Open ${landscapePhoto.title} in fullscreen viewer`}
            >
              <PhotoFrame
                photo={landscapePhoto}
                aspectClass="aspect-video"
                className="rounded-2xl transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#fdfbf7]/90 border border-[#e3d8cb] flex items-center justify-center text-[#2c2426] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
              >
                <Expand className="w-4 h-4" strokeWidth={1.75} />
              </span>
            </button>
            <figcaption className="pt-4 px-2 pb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif italic text-xl sm:text-2xl font-semibold text-[#2c2426]">
                {landscapePhoto.title}
              </span>
              <span className="text-xs sm:text-sm text-[#65595d]">
                {landscapePhoto.subtitle}
              </span>
            </figcaption>
          </motion.figure>
        )}
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#2c2426]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#fdfbf7] rounded-3xl p-4 sm:p-6 shadow-2xl border border-[#e6dcd0]"
            >
              <div className="flex items-center justify-between gap-4 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2c2426]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs text-[#65595d]">
                    {activePhoto.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 rounded-full bg-[#f3ece2] hover:bg-[#e7dcd0] text-[#2c2426] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl bg-[#f5efe6]">
                {activePhoto.rotate90 ? (
                  <PhotoFrame
                    photo={activePhoto}
                    aspectClass="aspect-video"
                    className="w-full max-h-[68vh]"
                  />
                ) : (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[68vh] w-auto object-contain rounded-xl"
                  />
                )}
              </div>

              <div className="pt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#2c2426] bg-[#f3ece2] hover:bg-[#e7dcd0] rounded-xl transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <span className="text-xs text-[#65595d] tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % GALLERY_PHOTOS.length,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#2c2426] bg-[#f3ece2] hover:bg-[#e7dcd0] rounded-xl transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
