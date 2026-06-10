'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_IMAGES } from '@/app/lib/constants';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-3 inline-block text-xs tracking-[0.3em] uppercase text-accent">
            Gallery
          </span>
          <h2 className="gradient-text text-3xl font-bold tracking-tight md:text-5xl">
            A Study in Beauty
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Every angle tells a story of performance and luxury.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {GALLERY_IMAGES.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className={`group relative cursor-pointer overflow-hidden rounded-xl ${
                image.span === 'wide' ? 'sm:col-span-2' : ''
              } ${image.span === 'tall' ? 'sm:row-span-2' : ''}`}
              onClick={() => setSelected(image.id)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className={`w-full bg-surface-alt overflow-hidden ${
                  image.span === 'tall' ? 'h-full min-h-[400px]' : 'h-64 md:h-72'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {image.caption}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl cursor-pointer p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const img = GALLERY_IMAGES.find((i) => i.id === selected);
                return img ? (
                  <div className="relative w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full max-h-[80vh] object-contain"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="text-lg font-semibold text-white">
                        {img.caption}
                      </p>
                      <p className="text-sm text-white/60">{img.alt}</p>
                    </div>
                  </div>
                ) : null;
              })()}
            </motion.div>

            {/* Close button */}
            <button
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full glass text-white cursor-pointer"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
