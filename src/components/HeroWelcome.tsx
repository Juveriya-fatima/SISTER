import { motion } from 'motion/react';
import { ArrowDown, Images } from 'lucide-react';
import { HERO_GROUP_PHOTO } from '../data/siblings';
import { PhotoFrame } from './PhotoFrame';

interface HeroWelcomeProps {
  onExploreSiblings: () => void;
  onExploreGallery: () => void;
}

export function HeroWelcome({
  onExploreSiblings,
  onExploreGallery,
}: HeroWelcomeProps) {
  return (
    <section
      id="our-family"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Title Spread */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-start"
        >
          {/* Delicate Botanical Line Flourish */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 24"
            className="w-24 h-6 text-[#c98f96] mb-5"
            fill="none"
          >
            <path
              d="M2 12H44M76 12H118"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M60 4C62.5 8 65 10.5 68 12C65 13.5 62.5 16 60 20C57.5 16 55 13.5 52 12C55 10.5 57.5 8 60 4Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="48" cy="12" r="1.5" fill="currentColor" />
            <circle cx="72" cy="12" r="1.5" fill="currentColor" />
          </svg>

          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#7e444d] mb-3">
            Our Family
          </p>

          <h1 className="font-serif text-[clamp(2.55rem,4.5vw,4rem)] leading-[1.07] font-semibold tracking-tight text-[#2c2426] text-balance">
            The Siblings&apos; World
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[#534568] mt-4 leading-snug text-balance">
            &ldquo;Four Hearts. One Beautiful Bond.&rdquo;
          </p>

          <div className="w-16 h-px bg-[#d9cdbf] my-6" />

          <p className="text-[15px] leading-relaxed text-[#65595d] max-w-md">
            A digital family album celebrating three sisters and one brother —
            Juveriya Fatima, Fariya Begum, Rahmath, and Ayesha.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreSiblings}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#fdfbf7] bg-[#7e444d] rounded-xl hover:bg-[#6a363f] transition-colors shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e444d]"
            >
              <span>Meet the Siblings</span>
              <ArrowDown className="w-4 h-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={onExploreGallery}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#2c2426] bg-[#fdfbf7] border border-[#ddd1c3] rounded-xl hover:bg-[#f2eae0] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e444d]"
            >
              <Images className="w-4 h-4 text-[#7e444d]" strokeWidth={1.7} />
              <span>Siblings Gallery</span>
            </button>
          </div>
        </motion.div>

        {/* Right Hero Group Photograph Featuring All Four Siblings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <figure className="bg-[#fdfbf7] p-3 sm:p-4 rounded-3xl border border-[#e5dacb] shadow-[0_18px_45px_-22px_rgba(44,36,38,0.18)]">
            <PhotoFrame
              photo={HERO_GROUP_PHOTO}
              aspectClass="aspect-video"
              fit="cover"
              priority
              className="rounded-2xl"
            />
            <figcaption className="pt-3.5 pb-1 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#65595d]">
              <span className="font-serif italic text-base text-[#2c2426]">
                {HERO_GROUP_PHOTO.title}
              </span>
              <span>{HERO_GROUP_PHOTO.subtitle}</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
