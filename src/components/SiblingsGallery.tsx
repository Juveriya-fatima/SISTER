import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ALL_MEMORIES_GALLERY, type PhotoAsset } from '../data/siblings';
import { PhotoFrame } from './PhotoFrame';

export function SiblingsGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto: PhotoAsset | null =
    lightboxIndex !== null ? ALL_MEMORIES_GALLERY[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ALL_MEMORIES_GALLERY.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ALL_MEMORIES_GALLERY.length) %
              ALL_MEMORIES_GALLERY.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#e8dfd3]">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#534568] mb-2">
              Our Memories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#2c2426]">
              Our Memories – Siblings Gallery
            </h2>
          </div>
          <p className="font-serif italic text-base sm:text-lg text-[#65595d]">
            Every moment, celebration, and portrait kept together.
          </p>
        </div>

        {/* Masonry-Style Gallery Arrangement of All Uploaded Photographs */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6">
          {ALL_MEMORIES_GALLERY.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              className="break-inside-avoid mb-6 group bg-[#fdfbf7] rounded-3xl p-3 border border-[#e6dcd0] shadow-[0_12px_30px_-20px_rgba(44,36,38,0.16)] hover:shadow-[0_18px_36px_-18px_rgba(44,36,38,0.22)] transition-shadow duration-200"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative w-full block rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7e444d]"
                aria-label={`View ${photo.title} larger`}
              >
                <PhotoFrame
                  photo={photo}
                  className="rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#fdfbf7]/90 border border-[#e3d8cb] flex items-center justify-center text-[#2c2426] opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
                >
                  <Expand className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </button>
              <figcaption className="pt-3 px-1.5 pb-1 flex items-baseline justify-between gap-2">
                <span className="font-serif italic text-lg font-semibold text-[#2c2426]">
                  {photo.title}
                </span>
                <span className="text-xs text-[#65595d]">{photo.subtitle}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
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
                  className="w-10 h-10 rounded-full bg-[#f2eae0] hover:bg-[#e7dcd0] text-[#2c2426] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl bg-[#f4ede4] p-2">
                {activePhoto.rotate90 ||
                activePhoto.scale ||
                activePhoto.objectPosition ? (
                  <PhotoFrame
                    photo={activePhoto}
                    className={
                      activePhoto.orientation === 'portrait'
                        ? activePhoto.aspectClass === 'aspect-[3/4]'
                          ? 'w-full max-w-[420px]'
                          : 'w-full max-w-[340px]'
                        : 'w-full'
                    }
                    priority
                  />
                ) : (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[66vh] w-auto object-contain rounded-xl"
                  />
                )}
              </div>

              <div className="pt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + ALL_MEMORIES_GALLERY.length) %
                        ALL_MEMORIES_GALLERY.length,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#2c2426] bg-[#f2eae0] hover:bg-[#e7dcd0] rounded-xl transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <span className="text-xs text-[#65595d] tabular-nums">
                  {lightboxIndex + 1} / {ALL_MEMORIES_GALLERY.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % ALL_MEMORIES_GALLERY.length,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#2c2426] bg-[#f2eae0] hover:bg-[#e7dcd0] rounded-xl transition-colors cursor-pointer"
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
